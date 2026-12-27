import requests
from django.conf import settings
from rest_framework import generics, permissions, status
from rest_framework.response import Response
from rest_framework.views import APIView

from .models import Order
from .serializers import OrderSerializer


class OrderListCreateView(generics.ListCreateAPIView):
    permission_classes = (permissions.IsAuthenticated,)
    serializer_class = OrderSerializer

    def get_queryset(self):
        return Order.objects.filter(user_id=self.request.user.id).prefetch_related("items").order_by("-created_at")

    def get_serializer_context(self):
        context = super().get_serializer_context()
        context["user_id"] = self.request.user.id
        return context

    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        order = serializer.save()

        # Call Payments Service synchronously with a timeout and idempotency key
        payload = {
            "order_id": order.id,
            "user_id": order.user_id,
            "amount": str(order.total_amount),
            "idempotency_key": f"order-{order.id}",
            "simulate_failure": bool(request.data.get("simulate_failure", False)),
        }

        try:
            resp = requests.post(
                settings.PAYMENTS_SERVICE_URL,
                json=payload,
                timeout=5,
            )
            if resp.status_code in (200, 201):
                order.status = Order.Status.CONFIRMED
            else:
                order.status = Order.Status.PAYMENT_FAILED
        except requests.RequestException:
            # Payments service is unreachable or timed out
            order.status = Order.Status.PAYMENT_FAILED

        order.save(update_fields=["status", "updated_at"])
        return Response(OrderSerializer(order).data, status=status.HTTP_201_CREATED)


class OrderDetailView(generics.RetrieveAPIView):
    permission_classes = (permissions.IsAuthenticated,)
    serializer_class = OrderSerializer

    def get_queryset(self):
        # Users can only view their own orders
        return Order.objects.filter(user_id=self.request.user.id).prefetch_related("items")


class OrderCancelView(APIView):
    permission_classes = (permissions.IsAuthenticated,)

    def patch(self, request, pk):
        try:
            order = Order.objects.get(pk=pk, user_id=request.user.id)
        except Order.DoesNotExist:
            return Response({"detail": "Order not found."}, status=status.HTTP_404_NOT_FOUND)

        if order.status not in (Order.Status.PENDING, Order.Status.PAYMENT_FAILED):
            return Response(
                {"detail": f"Cannot cancel an order with status {order.status}."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        order.status = Order.Status.CANCELLED
        order.save(update_fields=["status", "updated_at"])
        return Response(OrderSerializer(order).data, status=status.HTTP_200_OK)