import { getCountryCallingCode, parsePhoneNumberFromString, type CountryCode } from "libphonenumber-js/max";
import nodemailer from "nodemailer";
import { Resend } from "resend";

const allowedCountries = new Set<CountryCode>([
  "AR", "BO", "BR", "CA", "CL", "CO", "EC", "GY", "MX", "PE", "PY", "SR", "US", "UY", "VE",
]);

function value(input: unknown, maxLength: number) {
  return typeof input === "string" ? input.trim().slice(0, maxLength) : "";
}

function escapeHtml(input: string) {
  return input.replaceAll("&", "&amp;").replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#039;");
}

export async function sendContact(request: Request) {
  try {
    const payload = await request.json() as Record<string, unknown>;
    if (value(payload.website, 100)) return Response.json({ ok: true });

    const name = value(payload.name, 80);
    const email = value(payload.email, 254);
    const country = value(payload.country, 2).toUpperCase() as CountryCode;
    const whatsapp = value(payload.whatsapp, 15);
    const message = value(payload.message, 2000);
    const phone = allowedCountries.has(country) && /^\d{1,15}$/.test(whatsapp)
      ? parsePhoneNumberFromString(whatsapp, country)
      : undefined;

    if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
      !message || !phone?.isValid() || phone.country !== country) {
      return Response.json({ ok: false, message: "Revisa los datos del formulario." }, { status: 400 });
    }

    const recipient = process.env.CONTACT_TO_EMAIL ?? "nexbloq@gmail.com";
    const html = `<div style="font-family:Arial,sans-serif;color:#111;line-height:1.6">
      <h1>Nuevo mensaje desde Nexbloq</h1>
      <p><strong>Nombre:</strong> ${escapeHtml(name)}</p>
      <p><strong>Correo:</strong> ${escapeHtml(email)}</p>
      <p><strong>WhatsApp:</strong> +${getCountryCallingCode(country)} ${escapeHtml(whatsapp)}</p>
      <h2>Mensaje</h2><p style="white-space:pre-wrap">${escapeHtml(message)}</p>
    </div>`;
    const subject = `Nueva consulta web de ${name}`;

    if (process.env.RESEND_API_KEY) {
      const resend = new Resend(process.env.RESEND_API_KEY);
      const { error } = await resend.emails.send({
        from: process.env.CONTACT_FROM_EMAIL ?? "Nexbloq Web <onboarding@resend.dev>",
        to: recipient,
        replyTo: email,
        subject,
        html,
      });
      if (error) throw error;
    } else if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
      const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS },
      });
      await transporter.sendMail({
        from: `"Nexbloq" <${process.env.EMAIL_USER}>`,
        to: recipient,
        replyTo: email,
        subject,
        html,
      });
      try {
        await transporter.sendMail({
          from: `"Nexbloq" <${process.env.EMAIL_USER}>`,
          to: email,
          replyTo: recipient,
          subject: `Hemos recibido tu mensaje — Nexbloq`,
          html: `<div style="font-family:Arial,sans-serif;color:#111;line-height:1.6">
            <h1>¡Gracias por contactarme, ${escapeHtml(name)}!</h1>
            <p>Recibí tu mensaje y te responderé lo antes posible.</p>
            <p style="white-space:pre-wrap">${escapeHtml(message)}</p>
          </div>`,
        });
      } catch (error) {
        console.error("Contact confirmation email failed:", error);
      }
    } else {
      return Response.json({ ok: false, message: "El servicio de correo aún no está configurado." }, { status: 503 });
    }

    return Response.json({ ok: true, message: "Mensaje enviado correctamente." });
  } catch (error) {
    console.error("Contact API error:", error);
    return Response.json({ ok: false, message: "No fue posible enviar el mensaje. Inténtalo de nuevo." }, { status: 502 });
  }
}
