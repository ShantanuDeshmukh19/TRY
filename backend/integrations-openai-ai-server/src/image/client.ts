import fs from "node:fs";
import OpenAI, { toFile } from "openai";
import { Buffer } from "node:buffer";

const baseURL = process.env.GROQ_BASE_URL || process.env.AI_INTEGRATIONS_OPENAI_BASE_URL || "https://api.groq.com/openai/v1";
const apiKey = process.env.GROQ_API_KEY || process.env.AI_INTEGRATIONS_OPENAI_API_KEY;

if (!apiKey) {
  throw new Error(
    "GROQ_API_KEY must be set (or AI_INTEGRATIONS_OPENAI_API_KEY for backward compatibility).",
  );
}

export const openai = new OpenAI({
  apiKey,
  baseURL,
});

export async function generateImageBuffer(
  prompt: string,
  size: "1024x1024" | "512x512" | "256x256" = "1024x1024"
): Promise<Buffer> {
  const response = await openai.images.generate({
    model: "gpt-image-1",
    prompt,
    size,
  });
  const first = response.data?.[0];
  const base64 = first?.b64_json ?? "";
  if (!base64) {
    throw new Error("Image generation returned no image data.");
  }
  return Buffer.from(base64, "base64");
}

export async function editImages(
  imageFiles: string[],
  prompt: string,
  outputPath?: string
): Promise<Buffer> {
  const images = await Promise.all(
    imageFiles.map((file) =>
      toFile(fs.createReadStream(file), file, {
        type: "image/png",
      })
    )
  );

  const response = await openai.images.edit({
    model: "gpt-image-1",
    image: images,
    prompt,
  });

  const first = response.data?.[0];
  const imageBase64 = first?.b64_json ?? "";
  if (!imageBase64) {
    throw new Error("Image edit returned no image data.");
  }
  const imageBytes = Buffer.from(imageBase64, "base64");

  if (outputPath) {
    fs.writeFileSync(outputPath, imageBytes);
  }

  return imageBytes;
}
