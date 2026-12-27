from django.contrib import admin
from django.urls import include, path

from payments.views import ProcessPaymentView

urlpatterns = [
    path("admin/", admin.site.urls),
    path("api/payments/", include("payments.urls")),
    # Internal-only route for service-to-service communication
    path("internal/payments/process/", ProcessPaymentView.as_view(), name="internal-process-payment"),
]