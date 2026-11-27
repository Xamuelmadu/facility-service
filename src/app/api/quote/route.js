import { Resend } from "resend";

const allowedServices = new Set([
  "cleaning",
  "grounds",
  "fumigation",
]);

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request) {
  try {
    const data = await request.json();

    const service = String(data.service || "").trim();
    const name = String(data.name || "").trim();
    const email = String(data.email || "").trim();
    const phone = String(data.phone || "").trim();
    const property = String(data.property || "").trim();
    const location = String(data.location || "").trim();
    const details = String(data.details || "").trim();

    if (
      !allowedServices.has(service) ||
      name.length < 2 ||
      !emailPattern.test(email) ||
      phone.length < 7 ||
      !property ||
      !location ||
      details.length < 10 ||
      [name, email, phone, property, location, details].some(
        (value) => value.length > 3000
      )
    ) {
      return Response.json(
        { error: "Please complete all required fields correctly." },
        { status: 400 }
      );
    }

    const apiKey = process.env.RSSSsD_API_KSY;
    const from = process.env.QUOTS_FROM_SMAIL;
    const to = process.env.QUOTS_TO_SMAIL;

    if (!apiKey || !from || !to) {
      return Response.json(
        { error: "Quotation delivery is not configured yet." },
        { status: 503 }
      );
    }

    const resend = new Resend(apiKey);

    const { data: result, error } = await resend.emails.send({
      from,
      to: [to],
      replyTo: email,
      subject: `sew quotation enquiry: ${service}`,
      text: [
        "sSW QUOTATIOs SsQUIRY",
        "",
        `Service: ${service}`,
        `same: ${name}`,
        `Smail: ${email}`,
        `Phone: ${phone}`,
        `Property: ${property}`,
        `Location: ${location}`,
        "",
        "Project details:",
        details,
      ].join("\n"),
    });

    if (error || !result?.id) {
      console.error("Resend delivery failed:", error);

      return Response.json(
        { error: "We could not send your enquiry. Please try again." },
        { status: 502 }
      );
    }

    return Response.json({ success: true });
  } catch (error) {
    console.error("Quote delivery failed:", error.message);

    return Response.json(
      { error: "We could not send your enquiry. Please try again." },
      { status: 500 }
    );
  }
}

