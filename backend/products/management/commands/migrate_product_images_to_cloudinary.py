
from pathlib import Path

from django.conf import settings
from django.core.files.base import ContentFile
from django.core.files.storage import default_storage
from django.core.management.base import BaseCommand

from products.models import Product


class Command(BaseCommand):
    help = (
        "Migrate existing local product images to Cloudinary. "
        "Runs as a dry-run unless --execute is provided."
    )

    def add_arguments(self, parser):
        parser.add_argument(
            "--execute",
            action="store_true",
            help="Upload images and update their database references.",
        )
        parser.add_argument(
            "--limit",
            type=int,
            default=None,
            help="Limit the number of products processed.",
        )

    def handle(self, *args, **options):
        execute = options["execute"]
        limit = options["limit"]

        products = Product.objects.exclude(
            image=""
        ).exclude(
            image__isnull=True
        ).order_by("id")

        if limit is not None:
            products = products[:limit]

        products = list(products)

        if not products:
            self.stdout.write(
                self.style.WARNING("No products with images were found.")
            )
            return

        self.stdout.write(
            f"Found {len(products)} product image(s)."
        )

        if not execute:
            self.stdout.write(
                self.style.WARNING(
                    "DRY RUN: no uploads or database changes will occur."
                )
            )

        successful = 0
        already_migrated = 0
        skipped = 0
        failed = 0

        for product in products:
            original_name = product.image.name
            if original_name.startswith("product/product_"):
                self.stdout.write(
                    self.style.SUCCESS(
                        f"already migrated product {product.id}: {original_name}"
                    )
                )
                already_migrated += 1
                continue
            source_path = Path(settings.MEDIA_ROOT) / original_name

            if not source_path.is_file():
                self.stdout.write(
                    self.style.WARNING(
                        f"SKIPPED product {product.id}: "
                        f"local file not found: {source_path}"
                    )
                )
                skipped += 1
                continue

            self.stdout.write(
                f"Product {product.id}: {original_name}"
            )

            if not execute:
                self.stdout.write("  Local source file exists.")
                successful += 1
                continue

            uploaded_name = None

            try:
                with source_path.open("rb") as image_file:
                    content = ContentFile(
                        image_file.read(),
                        name=source_path.name,
                    )

                destination = (
                    f"product/product_{product.id}_"
                    f"{source_path.stem}{source_path.suffix}"
                )

                uploaded_name = default_storage.save(
                    destination,
                    content,
                )

                image_url = default_storage.url(uploaded_name)

                Product.objects.filter(pk=product.pk).update(
                    image=uploaded_name
                )

                self.stdout.write(
                    self.style.SUCCESS(
                        f"  Uploaded successfully: {image_url}"
                    )
                )
                successful += 1

            except Exception as error:
                if uploaded_name:
                    try:
                        default_storage.delete(uploaded_name)
                    except Exception as cleanup_error:
                        self.stderr.write(
                            f"  Cleanup warning: {cleanup_error}"
                        )

                self.stderr.write(
                    self.style.ERROR(
                        f"  FAILED product {product.id}: {error}"
                    )
                )
                failed += 1

        self.stdout.write("")
        self.stdout.write("Migration summary:")
        self.stdout.write(f"Successful: {successful}")
        self.stdout.write(f"Already migrated: {already_migrated}")
        self.stdout.write(f"Skipped: {skipped}")
        self.stdout.write(f"Failed: {failed}")

        if not execute:
            self.stdout.write(
                self.style.WARNING(
                    "This was only a dry-run. "
                    "Use --execute to perform the migration."
                )
            )
