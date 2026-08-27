from django.urls import path

from .views import (
    CheckoutView,
    OrderHistoryView,
    OrderPaymentView,
)


urlpatterns = [
    path(
        "checkout/",
        CheckoutView.as_view(),
        name="checkout",
    ),

    path(
        "",
        OrderHistoryView.as_view(),
        name="order-history",
    ),

    path(
        "<int:order_id>/pay/",
        OrderPaymentView.as_view(),
        name="order-payment",
    ),
]