from rest_framework import generics, permissions, status
from rest_framework.response import Response
from rest_framework.views import APIView

from .models import Payment
from .serializers import PaymentSerializer, ProcessPaymentSerializer


class ProcessPaymentView(APIView):
    """
    INTERNAL endpoint — called by Orders Service over the internal network.
    """
    permission_classes = (permissions.AllowAny,)

    def post(self, request):
        serializer = ProcessPaymentSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        data = serializer.validated_data

        # Idempotency check: if we already processed this key, return the existing record
        existing = Payment.objects.filter(idempotency_key=data["idempotency_key"]).first()
        if existing:
            return Response(PaymentSerializer(existing).data, status=status.HTTP_200_OK)

        # Simulate payment processing
        payment_status = (
            Payment.Status.FAILED if data["simulate_failure"] else Payment.Status.SUCCEEDED
        )

        payment = Payment.objects.create(
            order_id=data["order_id"],
            user_id=data["user_id"],
            amount=data["amount"],
            idempotency_key=data["idempotency_key"],
            status=payment_status,
        )

        response_status = (
            status.HTTP_201_CREATED
            if payment_status == Payment.Status.SUCCEEDED
            else status.HTTP_402_PAYMENT_REQUIRED
        )
        return Response(PaymentSerializer(payment).data, status=response_status)


class PaymentListView(generics.ListAPIView):
    """PUBLIC endpoint — user views their own payment history."""
    permission_classes = (permissions.IsAuthenticated,)
    serializer_class = PaymentSerializer

    def get_queryset(self):
        return Payment.objects.filter(user_id=self.request.user.id).order_by("-created_at")


class PaymentByOrderView(generics.RetrieveAPIView):
    """PUBLIC endpoint — user checks payment status for a specific order."""
    permission_classes = (permissions.IsAuthenticated,)
    serializer_class = PaymentSerializer
    lookup_field = "order_id"

    def get_queryset(self):
        return Payment.objects.filter(user_id=self.request.user.id)