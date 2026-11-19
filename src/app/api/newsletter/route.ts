import { NextRequest, NextResponse } from "next/server";
import { newsletterFormSchema } from "@/lib/validations/newsletter";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const validatedData = newsletterFormSchema.parse(body);

    // In production, integrate email provider (Mailchimp, ConvertKit, Resend) here.
    return NextResponse.json(
      {
        success: true,
        message: "Subscribed successfully.",
        email: validatedData.email,
      },
      { status: 200 }
    );
  } catch (error: unknown) {
    if (error && typeof error === "object" && "issues" in error) {
      return NextResponse.json(
        { error: "Invalid email address", details: error },
        { status: 400 }
      );
    }
    return NextResponse.json(
      { error: "An unexpected error occurred." },
      { status: 500 }
    );
  }
}
