from rest_framework import serializers

from .models import Payment


class PaymentSerializer(serializers.ModelSerializer):
    class Meta:
        model = Payment
        fields = ("id", "order_id", "user_id", "amount", "status", "idempotency_key", "created_at")
        read_only_fields = fields


class ProcessPaymentSerializer(serializers.Serializer):
    order_id = serializers.IntegerField()
    user_id = serializers.IntegerField()
    amount = serializers.DecimalField(max_digits=10, decimal_places=2)
    idempotency_key = serializers.CharField(max_length=128)
    # Optional flag so you can easily simulate failures during testing
    simulate_failure = serializers.BooleanField(required=False, default=False)