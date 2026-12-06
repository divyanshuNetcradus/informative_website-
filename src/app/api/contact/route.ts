import { NextRequest, NextResponse } from "next/server";
import { contactFormSchema } from "@/lib/validations/contact";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const validatedData = contactFormSchema.parse(body);

    const fullPhone = validatedData.phone.startsWith("+")
      ? validatedData.phone
      : `${validatedData.countryCode} ${validatedData.phone}`;

    // In production, integrate email service (SendGrid, Resend, Nodemailer) or CRM here.
    return NextResponse.json(
      {
        success: true,
        message: "Message received successfully.",
        data: {
          name: `${validatedData.firstName} ${validatedData.lastName}`,
          email: validatedData.email,
          phone: fullPhone,
          company: validatedData.company,
          enquiryType: validatedData.enquiryType,
        },
      },
      { status: 200 }
    );
  } catch (error: unknown) {
    if (error && typeof error === "object" && "issues" in error) {
      return NextResponse.json(
        { error: "Validation failed", details: error },
        { status: 400 }
      );
    }
    return NextResponse.json(
      { error: "An unexpected error occurred." },
      { status: 500 }
    );
  }
}
