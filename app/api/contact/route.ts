import { saveInquiry } from "../../../db/inquiries";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const notificationEndpoint =
  "https://formsubmit.co/ajax/orsiniphotograph@gmail.com";
const siteOrigin =
  "https://riccardo-orsini-photography.giamma-antonacci.chatgpt.site";

function clean(value: unknown, maxLength: number) {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

async function sendEmailNotification(inquiry: {
  name: string;
  email: string;
  phone: string;
  project: string;
  preferredDate: string;
  location: string;
  message: string;
}) {
  const response = await fetch(notificationEndpoint, {
    method: "POST",
    headers: {
      accept: "application/json",
      "content-type": "application/json",
      origin: siteOrigin,
      referer: `${siteOrigin}/brochure`,
    },
    body: JSON.stringify({
      _subject: "Nuova richiesta dal sito Riccardo Orsini Photography",
      _template: "table",
      _captcha: "false",
      _url: `${siteOrigin}/brochure`,
      nome: inquiry.name,
      email: inquiry.email,
      telefono: inquiry.phone || "Non indicato",
      progetto: inquiry.project,
      data_indicativa: inquiry.preferredDate || "Non indicata",
      luogo: inquiry.location || "Non indicato",
      messaggio: inquiry.message,
    }),
  });

  const result = (await response.json().catch(() => null)) as {
    success?: boolean | string;
    message?: string;
  } | null;

  if (
    !response.ok ||
    (result?.success !== true && result?.success !== "true")
  ) {
    throw new Error(`Email notification failed with status ${response.status}`);
  }
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Record<string, unknown>;
    if (clean(body.website, 100)) {
      return Response.json({ ok: true });
    }

    const inquiry = {
      id: crypto.randomUUID(),
      name: clean(body.name, 120),
      email: clean(body.email, 180).toLowerCase(),
      phone: clean(body.phone, 60),
      project: clean(body.project, 80),
      preferredDate: clean(body.date, 20),
      location: clean(body.location, 160),
      message: clean(body.message, 3000),
      privacyAccepted: body.privacy === "accepted",
      createdAt: new Date().toISOString(),
    };

    if (
      !inquiry.name ||
      !emailPattern.test(inquiry.email) ||
      !inquiry.project ||
      !inquiry.message ||
      !inquiry.privacyAccepted
    ) {
      return Response.json({ ok: false, error: "Dati non validi" }, { status: 400 });
    }

    await saveInquiry(inquiry);
    try {
      await sendEmailNotification(inquiry);
    } catch (error) {
      console.error("Unable to send contact email notification", error);
    }

    return Response.json({ ok: true }, { status: 201 });
  } catch (error) {
    console.error("Unable to save contact inquiry", error);
    return Response.json({ ok: false, error: "Invio non riuscito" }, { status: 500 });
  }
}
