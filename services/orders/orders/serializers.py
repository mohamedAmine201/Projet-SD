from decimal import Decimal
from django.db import transaction
from rest_framework import serializers

from .models import Order, OrderItem


class OrderItemSerializer(serializers.ModelSerializer):
    class Meta:
        model = OrderItem
        fields = ("id", "product_id", "product_name", "unit_price", "quantity")


class OrderSerializer(serializers.ModelSerializer):
    items = OrderItemSerializer(many=True)

    class Meta:
        model = Order
        fields = ("id", "user_id", "status", "total_amount", "items", "created_at", "updated_at")
        read_only_fields = ("id", "user_id", "status", "total_amount", "created_at", "updated_at")

    def validate_items(self, value):
        if not value:
            raise serializers.ValidationError("An order must contain at least one item.")
        return value

    def create(self, validated_data):
        items_data = validated_data.pop("items")
        user_id = self.context["user_id"]

        total = sum(
            (Decimal(str(item["unit_price"])) * item["quantity"] for item in items_data),
            Decimal("0.00"),
        )

        # Atomic transaction ensures Order and OrderItems succeed or fail together
        with transaction.atomic():
            order = Order.objects.create(
                user_id=user_id,
                total_amount=total,
                status=Order.Status.PENDING,
            )
            OrderItem.objects.bulk_create(
                [OrderItem(order=order, **item) for item in items_data]
            )
        return order