from rest_framework import serializers

from .models import Product


class ProductSerializer(serializers.ModelSerializer):
    MAX_IMAGE_SIZE = 5 * 1024 * 1024
    ALLOWED_IMAGE_FORMATS = {"JPEG", "PNG", "WEBP"}

    class Meta:
        model = Product
        fields = [
            "id",
            "name",
            "description",
            "category",
            "price",
            "stock",
            "image",
            "created_at",
            "updated_at",
        ]
        read_only_fields = [
            "id",
            "created_at",
            "updated_at",
        ]

    def validate_name(self, value):

        if not value.strip():
            raise serializers.ValidationError(
                "Product name cannot be empty." 
            )

        return value

    def validate_stock(self, value):

        if value < 0:
            raise serializers.ValidationError(
                "Stock cannot be negative."
            )

        return value

    def validate_price(self, value):
        if value <= 0:
            raise serializers.ValidationError(
                "Price must be greater than zero."
            )

        return value

    def validate_image(self, value):
        if value.size > self.MAX_IMAGE_SIZE:
            raise serializers.ValidationError(
                "Image must be 5 MB or smaller."
            )

        image_format = getattr(
            getattr(value, "image", None),
            "format",
            None,
        )
        if image_format not in self.ALLOWED_IMAGE_FORMATS:
            raise serializers.ValidationError(
                "Upload a JPEG, PNG, or WebP image."
            )

        return value