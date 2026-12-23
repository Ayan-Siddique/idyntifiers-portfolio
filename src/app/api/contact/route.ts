import { NextResponse } from "next/server";

type ContactPayload = {
  services?: unknown;
  message?: unknown;
  name?: unknown;
  email?: unknown;
  company?: unknown;
  consent?: unknown;
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  let body: ContactPayload;
  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON request body." },
      { status: 400 },
    );
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const company = typeof body.company === "string" ? body.company.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";
  const consent = body.consent === true;
  const services = Array.isArray(body.services)
    ? body.services.filter(
        (item): item is string =>
          typeof item === "string" && item.trim().length > 0,
      )
    : [];

  if (services.length === 0) {
    return NextResponse.json(
      { error: "Please select at least one service you need." },
      { status: 400 },
    );
  }
  if (!message || message.length < 10) {
    return NextResponse.json(
      { error: "Please describe your project (at least 10 characters)." },
      { status: 400 },
    );
  }
  if (!name) {
    return NextResponse.json(
      { error: "Please enter your name." },
      { status: 400 },
    );
  }
  if (!email || !EMAIL_PATTERN.test(email)) {
    return NextResponse.json(
      { error: "Please enter a valid work email address." },
      { status: 400 },
    );
  }
  if (!consent) {
    return NextResponse.json(
      { error: "Please accept the privacy consent to submit your inquiry." },
      { status: 400 },
    );
  }

  const resendApiKey = process.env.RESEND_API_KEY;
  const webhookUrl = process.env.CONTACT_WEBHOOK_URL;
  const toEmail = process.env.CONTACT_TO_EMAIL || "hello@idyntyfiers.com";
  const fromEmail =
    process.env.CONTACT_FROM_EMAIL || "Idyntifiers <onboarding@resend.dev>";

  if (resendApiKey) {
    const emailText = [
      `New project inquiry from ${name}`,
      `Email: ${email}`,
      company ? `Company: ${company}` : null,
      `Services: ${services.join(", ")}`,
      "",
      "Project Details:",
      message,
    ]
      .filter(Boolean)
      .join("\n");

    const resendRes = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: email,
        subject: `New Inquiry: ${services.slice(0, 2).join(", ")} — ${name}`,
        text: emailText,
      }),
    });

    if (!resendRes.ok) {
      return NextResponse.json(
        {
          error:
            "Unable to deliver your message right now. Please email hello@idyntyfiers.com directly.",
        },
        { status: 502 },
      );
    }

    return NextResponse.json({ ok: true }, { status: 200 });
  }

  if (webhookUrl) {
    const webhookRes = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name,
        email,
        company,
        services,
        message,
        submittedAt: new Date().toISOString(),
      }),
    });

    if (!webhookRes.ok) {
      return NextResponse.json(
        {
          error:
            "Unable to deliver your message right now. Please email hello@idyntyfiers.com directly.",
        },
        { status: 502 },
      );
    }

    return NextResponse.json({ ok: true }, { status: 200 });
  }

  return NextResponse.json(
    {
      error:
        "Online form delivery is not configured yet. Please send your inquiry directly to hello@idyntyfiers.com.",
    },
    { status: 503 },
  );
}
