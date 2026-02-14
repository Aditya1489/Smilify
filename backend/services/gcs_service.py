from google.cloud import storage
import os
from datetime import timedelta

def upload_to_gcs(local_path, destination_blob_name):
    """Uploads a file to the GCS bucket."""
    bucket_name = os.getenv("GCS_BUCKET_NAME")
    if not bucket_name:
        print("WARNING: GCS_BUCKET_NAME not set. Skipping upload.")
        return None

    try:
        storage_client = storage.Client()
        bucket = storage_client.bucket(bucket_name)
        blob = bucket.blob(destination_blob_name)

        blob.upload_from_filename(local_path)
        print(f"File {local_path} uploaded to {destination_blob_name} in bucket {bucket_name}.")
        
        # Return a signed URL so it's accessible without making the bucket public
        return generate_signed_url(destination_blob_name)
    except Exception as e:
        print(f"ERROR uploading to GCS: {e}")
        return None

def generate_signed_url(blob_name):
    """Generates a v4 signed URL for downloading a blob."""
    bucket_name = os.getenv("GCS_BUCKET_NAME")
    if not bucket_name:
        return None

    try:
        storage_client = storage.Client()
        bucket = storage_client.bucket(bucket_name)
        blob = bucket.blob(blob_name)

        url = blob.generate_signed_url(
            version="v4",
            expiration=timedelta(minutes=15),
            method="GET",
        )
        return url
    except Exception as e:
        print(f"ERROR generating signed URL: {e}")
        return None
