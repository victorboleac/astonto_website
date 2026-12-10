import { NextResponse } from "next/server";
import { parseEnquiry } from "@lib/enquiry";

/**
 * Server-side validation for the audit and contact forms.
 * The enquiry itself is stored by Netlify Forms. Nothing personal is written to the logs here.
 */
export async function POST(request: Request) {
  try {
    let body: Record<string, unknown> = {};
    const contentType = request.headers.get("content-type") || "";

    if (contentType.includes("application/json")) {
      body = await request.json();
    } else if (contentType.includes("application/x-www-form-urlencoded")) {
      body = Object.fromEntries(new URLSearchParams(await request.text()));
    } else {
      const formData = await request.formData();
      formData.forEach((value, key) => {
        body[key] = value.toString();
      });
    }

    // Honeypot: a filled hidden field means a bot. Answer as if it worked and keep nothing.
    if (body["bot-field"]) {
      return NextResponse.json({ success: true });
    }

    const result = parseEnquiry(body);
    if (!result.ok) {
      return NextResponse.json({ error: "Please check the highlighted fields.", errors: result.errors }, { status: 400 });
    }

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      { error: "The form could not be sent. Please try again, or call +44 7845 580266." },
      { status: 500 }
    );
  }
}
