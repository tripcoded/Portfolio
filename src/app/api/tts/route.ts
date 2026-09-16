import { NextResponse } from "next/server";

const VOICE_ID = "EXAVITQu4vr4xnSDxMaL";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const text = searchParams.get("text");

    if (!text) {
      return NextResponse.json(
        { error: "Text is required." },
        { status: 400 }
      );
    }

    const cleanText = text
      .replace(/https?:\/\/\S+/gi, "")
      .replace(/\bgithub\.com\/\S+/gi, "")
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, 1000);

    if (!cleanText) {
      return NextResponse.json(
        { error: "No usable text provided." },
        { status: 400 }
      );
    }

    const response = await fetch(
      `https://api.elevenlabs.io/v1/text-to-speech/${VOICE_ID}/stream?output_format=mp3_22050_32`,
      {
        method: "POST",
        headers: {
          "xi-api-key": process.env.ELEVENLABS_API_KEY ?? "",
          "Content-Type": "application/json",
          Accept: "audio/mpeg",
        },
        body: JSON.stringify({
          text: cleanText,
          model_id: "eleven_flash_v2_5",
          voice_settings: {
            stability: 0.42,
            similarity_boost: 0.78,
            style: 0.25,
            use_speaker_boost: true,
          },
        }),
      }
    );

    if (!response.ok || !response.body) {
      const errorText = await response.text();
      console.error("ElevenLabs error:", errorText);

      return NextResponse.json(
        { error: "Voice generation failed." },
        { status: response.status }
      );
    }

    return new Response(response.body, {
      status: 200,
      headers: {
        "Content-Type": "audio/mpeg",
        "Cache-Control": "no-cache",
      },
    });
  } catch (error) {
    console.error("TTS error:", error);

    return NextResponse.json(
      { error: "Unable to generate voice." },
      { status: 500 }
    );
  }
}