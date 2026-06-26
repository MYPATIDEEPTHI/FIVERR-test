import "server-only";

import { DeleteObjectCommand, PutObjectCommand, S3Client } from "@aws-sdk/client-s3";
import { randomUUID } from "crypto";

function getAwsConfig() {
  const accessKeyId = process.env.VITE_AWS_ACCESS_KEY_ID;
  const secretAccessKey = process.env.VITE_AWS_SECRET_ACCESS_KEY;
  const region = process.env.VITE_AWS_REGION;
  const bucket = process.env.VITE_S3_BUCKET_NAME;
  if (!accessKeyId || !secretAccessKey || !region || !bucket) {
    throw new Error("AWS S3 is not configured. Add the VITE_AWS_* and VITE_S3_BUCKET_NAME env vars.");
  }

  return {
    accessKeyId,
    secretAccessKey,
    region,
    bucket,
  };
}

function getMaxFileSizeBytes(): number {
  const parsed = Number(process.env.VITE_MAX_FILE_SIZE);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : 2097152;
}

function getS3Client() {
  const config = getAwsConfig();

  return new S3Client({
    region: config.region,
    requestChecksumCalculation: "WHEN_REQUIRED",
    credentials: {
      accessKeyId: config.accessKeyId,
      secretAccessKey: config.secretAccessKey,
    },
  });
}

function getS3BaseUrl() {
  const { bucket, region } = getAwsConfig();
  return `https://${bucket}.s3.${region}.amazonaws.com/`;
}

function sanitizeFileName(fileName: string): string {
  return fileName.replace(/[^a-zA-Z0-9._-]/g, "-");
}

export async function uploadFileToS3(file: File, folder = "talents") {
  const { bucket } = getAwsConfig();
  const maxFileSize = getMaxFileSizeBytes();

  if (file.size > maxFileSize) {
    const maxMb = (maxFileSize / (1024 * 1024)).toFixed(1);
    throw new Error(`File is too large. Upload an image up to ${maxMb} MB.`);
  }

  const key = `${folder}/${randomUUID()}-${sanitizeFileName(file.name)}`;
  const s3Client = getS3Client();
  const bytes = Buffer.from(await file.arrayBuffer());

  await s3Client.send(
    new PutObjectCommand({
      Bucket: bucket,
      Key: key,
      Body: bytes,
      ContentType: file.type || "application/octet-stream",
    })
  );

  return `${getS3BaseUrl()}${key}`;
}

export async function deleteFileFromS3ByUrl(url: string) {
  const { bucket } = getAwsConfig();
  const baseUrl = getS3BaseUrl();
  if (!url.startsWith(baseUrl)) return;

  const key = url.slice(baseUrl.length);
  if (!key) return;

  const s3Client = getS3Client();
  await s3Client.send(
    new DeleteObjectCommand({
      Bucket: bucket,
      Key: key,
    })
  );
}
