import { Resend } from "resend";

const serviceNames = {
  cleaning: "Industrial & Domestic Cleaning",
  grounds: "Commercial Grounds Maintenance",
  fumigation: "Fumigation & Pest Control",
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function clean(value) {
  return typeof value === "string" ? value.trim() : "";
}

export async function POST(request) {
  try {
    let data;

    try {
      data = await request.json();
    } catch {
      return Response.json(
        { error: "Invalid quotation request." },
        { status: 400 }
      );
    }

    if (!data || typeof data !== "object" || Array.isArray(data)) {
      return Response.json(
        { error: "Invalid quotation request." },
        { status: 400 }
      );
    }

    // Support the new services array and the previous service field.
    const requestedServices = Array.isArray(data.services)
      ? data.services
      : [data.service];

    const validServices =
      requestedServices.length > 0 &&
      requestedServices.every(
        (service) =>
          typeof service === "string" &&
          Object.hasOwn(serviceNames, service)
      );

    const services = validServices
      ? [...new Set(requestedServices)]
      : [];

    const name = clean(data.name);
    const email = clean(data.email);
    const phone = clean(data.phone);
    const property = clean(data.property);
    const location = clean(data.location);
    const details = clean(data.details);

    if (
      services.length === 0 ||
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

    const apiKey = process.env.RESEND_API_KEY;
    const from = process.env.QUOTE_FROM_EMAIL;
    const to = process.env.QUOTE_TO_EMAIL;

    if (!apiKey || !from || !to) {
      console.error("Quotation email configuration is missing.");

      return Response.json(
        { error: "Quotation delivery is not configured yet." },
        { status: 503 }
      );
    }

    const selectedNames = services.map(
      (service) => serviceNames[service]
    );

    const resend = new Resend(apiKey);

    const { data: result, error } = await resend.emails.send({
      from,
      to: [to],
      replyTo: email,
      subject: `New Nexara quotation enquiry (${services.length} service${
        services.length === 1 ? "" : "s"
      })`,
      text: [
        "NEW NEXARA QUOTATION ENQUIRY",
        "",
        "Services requested:",
        ...selectedNames.map((service) => `- ${service}`),
        "",
        `Name: ${name}`,
        `Email: ${email}`,
        `Phone: ${phone}`,
        `Property: ${property}`,
        `Location: ${location}`,
        "",
        "Project details:",
        details,
      ].join("\n"),
    });

    if (error || !result?.id) {
      console.error("Resend quotation delivery failed:", error);

      return Response.json(
        { error: "We could not send your enquiry. Please try again." },
        { status: 502 }
      );
    }

    return Response.json({ success: true });
  } catch (error) {
    console.error("Quotation delivery failed:", error);

    return Response.json(
      { error: "We could not send your enquiry. Please try again." },
      { status: 500 }
    );
  }
}