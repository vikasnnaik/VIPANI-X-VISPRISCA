import { NextRequest, NextResponse } from "next/server";

function escapeHtml(input: string): string {
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function POST(req: NextRequest) {
  try {
    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        {
          error:
            "Our online form is temporarily unavailable. Please email us directly at contact@visprisca.com and we'll get back to you within one business day.",
        },
        { status: 500 }
      );
    }

    const body = await req.json();
    const kind = body.kind === "newsletter" ? "newsletter" : "contact";

    const email = typeof body.email === "string" ? body.email.trim() : "";
    if (!email || !isValidEmail(email)) {
      return NextResponse.json(
        { error: "Please provide a valid work email address." },
        { status: 400 }
      );
    }

    const fromAddress = process.env.RESEND_FROM_EMAIL || "Vipani Advisory <onboarding@resend.dev>";
    const rawTo = process.env.RESEND_TO_EMAIL || "vikasnnaik201@gmail.com,finance@visprisca.com";
    const recipients = rawTo
      .split(",")
      .map((addr) => addr.trim())
      .filter((addr) => isValidEmail(addr));

    if (recipients.length === 0) {
      return NextResponse.json(
        { error: "No valid recipient addresses configured." },
        { status: 500 }
      );
    }

    let subject = "";
    let html = "";
    let text = "";

    if (kind === "newsletter") {
      const focus = typeof body.focus === "string" ? body.focus.trim() : "General";
      subject = `[Vipani Dispatches] New Subscriber: ${email}`;
      html = `
        <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; color: #101114; max-width: 600px; padding: 24px; border: 1px solid #E5E6EB; border-radius: 12px;">
          <p style="font-size: 11px; text-transform: uppercase; letter-spacing: 0.14em; color: #666872; margin: 0 0 8px;">Vipani Dispatches · Newsletter</p>
          <h2 style="margin: 0 0 16px; font-size: 20px;">New Newsletter Subscription</h2>
          <p style="margin: 6px 0;"><strong>Email:</strong> ${escapeHtml(email)}</p>
          <p style="margin: 6px 0;"><strong>Focus Area:</strong> ${escapeHtml(focus)}</p>
        </div>
      `;
      text = `New Vipani Dispatches Subscriber\nEmail: ${email}\nFocus Area: ${focus}`;
    } else {
      const name = typeof body.name === "string" ? body.name.trim() : "";
      const company = typeof body.company === "string" ? body.company.trim() : "Not provided";
      const service = typeof body.service === "string" ? body.service.trim() : "General Inquiry";
      const budgetOrTimeline =
        typeof body.budget === "string" && body.budget.trim()
          ? `Budget: ${body.budget.trim()}`
          : typeof body.timeline === "string" && body.timeline.trim()
          ? `Timeline: ${body.timeline.trim()}`
          : "Not specified";
      const message = typeof body.message === "string" ? body.message.trim() : "";
      const source = typeof body.source === "string" ? body.source.trim() : "Website Form";

      if (!name) {
        return NextResponse.json(
          { error: "Please enter your name." },
          { status: 400 }
        );
      }

      if (!message && source === "Contact Page") {
        return NextResponse.json(
          { error: "Please include a brief description of your operational requirements." },
          { status: 400 }
        );
      }

      subject = `[Vipani Inquiry] ${service} — ${name}${company && company !== "Not provided" ? ` (${company})` : ""}`;
      html = `
        <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; color: #101114; max-width: 640px; padding: 24px; border: 1px solid #E5E6EB; border-radius: 12px;">
          <p style="font-size: 11px; text-transform: uppercase; letter-spacing: 0.14em; color: #2563EB; font-weight: 600; margin: 0 0 8px;">Vipani Business Technology · ${escapeHtml(source)}</p>
          <h2 style="margin: 0 0 18px; font-size: 20px;">New Consultation Inquiry</h2>
          <table style="width: 100%; border-collapse: collapse; font-size: 14px; margin-bottom: 18px;">
            <tr><td style="padding: 8px 0; color: #666872; width: 140px;">Name</td><td style="padding: 8px 0; font-weight: 600;">${escapeHtml(name)}</td></tr>
            <tr><td style="padding: 8px 0; color: #666872;">Work Email</td><td style="padding: 8px 0;"><a href="mailto:${escapeHtml(email)}" style="color: #2563EB;">${escapeHtml(email)}</a></td></tr>
            <tr><td style="padding: 8px 0; color: #666872;">Company</td><td style="padding: 8px 0;">${escapeHtml(company || "Not provided")}</td></tr>
            <tr><td style="padding: 8px 0; color: #666872;">Service Area</td><td style="padding: 8px 0; font-weight: 600;">${escapeHtml(service)}</td></tr>
            <tr><td style="padding: 8px 0; color: #666872;">Scope Note</td><td style="padding: 8px 0;">${escapeHtml(budgetOrTimeline)}</td></tr>
          </table>
          <div style="background: #F7F7F5; padding: 16px; border-radius: 8px; border: 1px solid #E5E6EB;">
            <div style="font-size: 11px; text-transform: uppercase; letter-spacing: 0.1em; color: #666872; margin-bottom: 6px;">Project Details</div>
            <p style="margin: 0; font-size: 14px; line-height: 1.6; white-space: pre-wrap;">${escapeHtml(message || "No additional project overview provided.")}</p>
          </div>
        </div>
      `;
      text = `New Vipani Consultation Inquiry (${source})\n\nName: ${name}\nEmail: ${email}\nCompany: ${company}\nService: ${service}\n${budgetOrTimeline}\n\nProject Details:\n${message || "None provided"}`;
    }

    const sendToResend = async (toList: string[], noteHtml = "", noteText = "") => {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromAddress,
          to: toList,
          reply_to: email,
          subject,
          html: noteHtml ? `${html}${noteHtml}` : html,
          text: noteText ? `${text}\n\n${noteText}` : text,
        }),
      });
      return { res, data: await res.json() };
    };

    const primary = await sendToResend(recipients);

    if (primary.res.ok) {
      return NextResponse.json({
        success: true,
        id: primary.data.id,
        deliveredTo: recipients,
      });
    }

    // If Resend rejects external recipients because onboarding@resend.dev is in sandbox mode,
    // fall back to the verified Resend account owner address if included in recipients.
    const msg: string = primary.data?.message || "";
    const match = msg.match(/own email address \(([^)]+)\)/i);
    if (primary.res.status === 403 && match) {
      const verifiedOwner = match[1].trim();
      const unverifiedOthers = recipients.filter(
        (r) => r.toLowerCase() !== verifiedOwner.toLowerCase()
      );
      if (recipients.some((r) => r.toLowerCase() === verifiedOwner.toLowerCase())) {
        const noteText = `[Pending Resend Domain Verification] Also intended for: ${unverifiedOthers.join(", ")}. Verify visprisca.com at resend.com/domains and update RESEND_FROM_EMAIL to enable delivery to all recipients.`;
        const noteHtml = `<p style="margin-top:16px;font-size:12px;color:#666872;"><strong>Note:</strong> Pending Resend domain verification for <code>${escapeHtml(unverifiedOthers.join(", "))}</code>. Verify your domain at resend.com/domains and set <code>RESEND_FROM_EMAIL</code> to send to all addresses.</p>`;
        const fallback = await sendToResend([verifiedOwner], noteHtml, noteText);
        if (fallback.res.ok) {
          return NextResponse.json({
            success: true,
            id: fallback.data.id,
            deliveredTo: [verifiedOwner],
            pendingDomainVerificationFor: unverifiedOthers,
          });
        }
      }
    }

    return NextResponse.json(
      {
        error: msg || "Unable to send inquiry right now. Please email us directly.",
      },
      { status: primary.res.status }
    );
  } catch (err) {
    console.error("Resend contact handler error:", err);
    return NextResponse.json(
      { error: "Unexpected error submitting inquiry. Please try again." },
      { status: 500 }
    );
  }
}
