import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const file = formData.get("file") as File;

    if (!file) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 });
    }

    if (!process.env.HF_TOKEN) {
      return NextResponse.json(
        { error: "Hugging Face token not configured" },
        { status: 500 }
      );
    }

    // Convert file to buffer
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    console.log("Processing image:", {
      fileName: file.name,
      fileType: file.type,
      fileSize: file.size,
    });

    // Use Hugging Face Inference API directly (updated endpoint)
    const response = await fetch(
      "https://api-inference.huggingface.co/models/Salesforce/blip-image-captioning-base",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.HF_TOKEN}`,
        },
        body: buffer,
      }
    );

    if (!response.ok) {
      const errorText = await response.text();
      console.error("HF API Error:", errorText);
      return NextResponse.json(
        { error: `Hugging Face API error: ${errorText}` },
        { status: 500 }
      );
    }

    const result = await response.json();
    console.log("HF Result:", result);

    const text = result[0]?.generated_text || "No analysis available";

    return NextResponse.json({ text });
  } catch (error) {
    console.error("Error processing image:", error);
    const errorMessage =
      error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json(
      { error: "Failed to process image: " + errorMessage },
      { status: 500 }
    );
  }
}
