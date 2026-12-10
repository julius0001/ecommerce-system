
from pathlib import PurePosixPath
from uuid import uuid4

from django.core.files.storage import Storage
from cloudinary import uploader
from cloudinary.utils import cloudinary_url


class CloudinaryMediaStorage(Storage):
    """
    Django storage backend that uploads media files to Cloudinary.
    """

    def _save(self, name, content):
        original_name = PurePosixPath(name)
        folder = str(original_name.parent)

        if folder == ".":
            folder = ""

        filename = original_name.stem.replace(" ", "_")
        unique_name = f"{filename}_{uuid4().hex}"

        public_id = (
            f"{folder}/{unique_name}"
            if folder
            else unique_name
        )

        content.seek(0)

        result = uploader.upload(
            content,
            public_id=public_id,
            resource_type="image",
            overwrite=False,
        )

        return result["public_id"]

    def _open(self, name, mode="rb"):
        raise NotImplementedError(
            "Cloudinary files are accessed through their URLs."
        )

    def delete(self, name):
        if name:
            uploader.destroy(
                name,
                resource_type="image",
            )

    def exists(self, name):
        # Every upload receives a unique public ID.
        return False

    def url(self, name):
        return cloudinary_url(
            name,
            secure=True,
        )[0]
