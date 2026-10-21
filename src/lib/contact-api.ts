import { getCountryCallingCode, parsePhoneNumberFromString, type CountryCode } from "libphonenumber-js/max";
import nodemailer from "nodemailer";
import { Resend } from "resend";
import { plans, type Plan } from "@/features/home/data/plans";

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

function row(label: string, content: string) {
  return `<table width="100%" cellpadding="0" cellspacing="0"><tr><td style="padding:6px 0">
    <table width="100%" cellpadding="0" cellspacing="0">
      <tr><td style="font-size:11px;color:#999;padding-bottom:2px">${escapeHtml(label)}</td></tr>
      <tr><td style="font-size:14px;font-weight:600;color:#1a1a1a">${escapeHtml(content)}</td></tr>
    </table></td></tr></table>`;
}

function emailFrame(title: string, content: string, footer: string, accent = "#4f46e5") {
  return `<!DOCTYPE html>
<html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(title)}</title></head>
<body style="margin:0;padding:0;background-color:#f5f5f5;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif">
<table width="100%" cellpadding="0" cellspacing="0" style="background-color:#f5f5f5;padding:40px 16px">
<tr><td align="center"><table width="100%" cellpadding="0" cellspacing="0" style="max-width:600px">
<tr><td bgcolor="${accent}" style="background-color:${accent};padding:32px 40px;border-radius:12px 12px 0 0">
  <div style="font-size:24px;font-weight:700;color:#fff">Nexbloq</div>
  <div style="font-size:14px;color:rgba(255,255,255,.85);padding-top:4px">${escapeHtml(title)}</div>
</td></tr>
<tr><td style="background:#fff;padding:32px 40px">${content}</td></tr>
<tr><td style="background:#fff;border-top:1px solid #eee;padding:20px 40px;border-radius:0 0 12px 12px;text-align:center">${footer}</td></tr>
</table></td></tr></table></body></html>`;
}

function messageBlock(label: string, message: string, muted = false) {
  return `<div style="font-size:11px;font-weight:600;text-transform:uppercase;letter-spacing:.08em;color:${muted ? "#999" : "#4f46e5"};padding-bottom:8px">${escapeHtml(label)}</div>
  <div style="font-size:14px;color:#444;line-height:1.6;background:#fafafa;border-radius:8px;padding:16px;white-space:pre-wrap">${escapeHtml(message)}</div>`;
}

function notificationHtml(data: { name: string; email: string; phone: string; message: string }) {
  return emailFrame("Nuevo mensaje de contacto", `
    <div style="font-size:11px;font-weight:600;text-transform:uppercase;letter-spacing:.08em;color:#4f46e5;padding-bottom:12px">Datos del cliente</div>
    ${row("Nombre", data.name)}
    ${row("Correo electrónico", data.email)}
    ${row("WhatsApp", data.phone)}
    <div style="height:24px"></div>
    ${messageBlock("Mensaje", data.message)}`,
    `<div style="font-size:12px;color:#999">Enviado desde el formulario de contacto de nexbloq.com</div>`);
}

function confirmationHtml(data: { name: string; message: string }) {
  return emailFrame("Hemos recibido tu mensaje", `
    <div style="font-size:20px;font-weight:700;color:#1a1a1a">¡Gracias por contactarme, ${escapeHtml(data.name)}!</div>
    <div style="font-size:14px;color:#666;line-height:1.6;padding-top:12px">Recibí tu mensaje y te responderé lo antes posible. Este es el resumen de tu consulta:</div>
    <div style="height:24px;border-bottom:1px solid #eee"></div><div style="height:24px"></div>
    ${messageBlock("Tu mensaje", data.message, true)}`,
    `<div style="font-size:12px;color:#999">Si necesitas añadir información, responde directamente a este correo.</div>
    <div style="font-size:13px;font-weight:600;color:#4f46e5;padding-top:8px">Nexbloq — Desarrollo Web Profesional</div>`);
}

function planFeaturesHtml(plan: Plan) {
  return `<div style="padding:20px 0 6px;font-size:11px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#777">Qué incluye</div>
    <table width="100%" cellpadding="0" cellspacing="0">${plan.features.map((feature) =>
      `<tr><td width="22" valign="top" style="padding:5px 0;color:#111;font-weight:700">✓</td><td style="padding:5px 0;color:#333;font-size:14px">${escapeHtml(feature)}</td></tr>`,
    ).join("")}</table>`;
}

function proposalNotificationHtml(data: { name: string; email: string; phone: string; message: string; plan: Plan }) {
  return emailFrame("Nueva solicitud de propuesta", `
    <div style="font-size:20px;font-weight:700;color:#111">${escapeHtml(data.plan.name)}</div>
    <div style="padding-top:6px;color:#666;font-size:14px">${escapeHtml(data.plan.subtitle)}</div>
    ${planFeaturesHtml(data.plan)}
    <div style="height:24px;border-bottom:1px solid #eee"></div><div style="height:24px"></div>
    ${row("Nombre", data.name)}
    ${row("Correo electrónico", data.email)}
    ${row("WhatsApp", data.phone)}
    <div style="height:24px"></div>
    ${messageBlock("Detalles del proyecto", data.message, true)}`,
    `<div style="font-size:12px;color:#777">Solicitud enviada desde los planes de nexbloq.com. Responde directamente a este correo en un máximo de 48 horas.</div>`,
    "#111111");
}

function proposalConfirmationHtml(data: { name: string; message: string; plan: Plan }) {
  return emailFrame("Recibimos tu solicitud de propuesta", `
    <div style="font-size:20px;font-weight:700;color:#111">¡Gracias, ${escapeHtml(data.name)}!</div>
    <div style="padding-top:12px;color:#555;font-size:14px;line-height:1.6">Recibimos tu solicitud para <strong>${escapeHtml(data.plan.name)}</strong>. Revisaremos lo que necesitas y te responderemos en un plazo máximo de <strong>48 horas</strong>.</div>
    <div style="margin-top:24px;padding:18px;border:1px solid #e5e5e5;border-radius:12px;background:#fafafa">
      <div style="font-size:16px;font-weight:700;color:#111">${escapeHtml(data.plan.name)}</div>
      <div style="padding-top:4px;font-size:13px;color:#666">${escapeHtml(data.plan.subtitle)}</div>
      ${planFeaturesHtml(data.plan)}
    </div>
    <div style="height:24px"></div>
    ${messageBlock("Lo que nos contaste", data.message, true)}`,
    `<div style="font-size:12px;color:#777">Si quieres añadir detalles, responde a este correo.</div>
    <div style="padding-top:8px;font-size:13px;font-weight:700;color:#111">Nexbloq — Diseño y desarrollo web</div>`,
    "#111111");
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
    const planRequested = payload.plan !== undefined;
    const plan = typeof payload.plan === "string"
      ? plans.find((item) => item.name === payload.plan)
      : undefined;
    const phone = allowedCountries.has(country) && /^\d{1,15}$/.test(whatsapp)
      ? parsePhoneNumberFromString(whatsapp, country)
      : undefined;

    if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
      !message || !phone?.isValid() || phone.country !== country || (planRequested && !plan)) {
      return Response.json({ ok: false, message: "Revisa los datos del formulario." }, { status: 400 });
    }

    const recipient = process.env.CONTACT_TO_EMAIL ?? "nexbloq@gmail.com";
    const formattedPhone = `+${getCountryCallingCode(country)} ${whatsapp}`;
    const ownerHtml = plan
      ? proposalNotificationHtml({ name, email, phone: formattedPhone, message, plan })
      : notificationHtml({ name, email, phone: formattedPhone, message });
    const customerHtml = plan
      ? proposalConfirmationHtml({ name, message, plan })
      : confirmationHtml({ name, message });
    const planSummary = plan ? `\nPlan: ${plan.name}\nIncluye: ${plan.features.join(", ")}\nPlazo de respuesta: máximo 48 horas\n` : "";
    const ownerText = `${plan ? "Nueva solicitud de propuesta" : "Nuevo mensaje de contacto"}\n\nNombre: ${name}\nCorreo electrónico: ${email}\nWhatsApp: ${formattedPhone}${planSummary}\nMensaje:\n${message}`;
    const customerText = plan
      ? `¡Gracias, ${name}!\n\nRecibimos tu solicitud de propuesta para ${plan.name}. Te responderemos en un plazo máximo de 48 horas.\n\nIncluye: ${plan.features.join(", ")}\n\nLo que nos contaste:\n${message}\n\nSi quieres añadir detalles, responde a este correo.\nNexbloq — Diseño y desarrollo web`
      : `¡Gracias por contactarme, ${name}!\n\nRecibí tu mensaje y te responderé lo antes posible.\n\nTu mensaje:\n${message}\n\nSi necesitas añadir información, responde directamente a este correo.\nNexbloq — Desarrollo Web Profesional`;
    const subject = plan
      ? `Nueva propuesta: ${plan.name} — ${name.replace(/[\r\n]+/g, " ")}`
      : `Nueva consulta web de ${name.replace(/[\r\n]+/g, " ")}`;
    const customerSubject = plan
      ? "Recibimos tu solicitud de propuesta — Nexbloq"
      : "Hemos recibido tu mensaje — Nexbloq";

    if (process.env.RESEND_API_KEY) {
      const resend = new Resend(process.env.RESEND_API_KEY);
      const sender = process.env.CONTACT_FROM_EMAIL ?? "Nexbloq Web <onboarding@resend.dev>";
      const { error } = await resend.emails.send({
        from: sender,
        to: recipient,
        replyTo: email,
        subject,
        html: ownerHtml,
        text: ownerText,
      });
      if (error) throw error;

      try {
        const confirmation = await resend.emails.send({
          from: sender,
          to: email,
          replyTo: recipient,
          subject: customerSubject,
          html: customerHtml,
          text: customerText,
        });
        if (confirmation.error) throw confirmation.error;
      } catch (confirmationError) {
        console.error("Contact confirmation email failed:", confirmationError);
      }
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
        html: ownerHtml,
        text: ownerText,
      });
      try {
        await transporter.sendMail({
          from: `"Nexbloq" <${process.env.EMAIL_USER}>`,
          to: email,
          replyTo: recipient,
          subject: customerSubject,
          html: customerHtml,
          text: customerText,
        });
      } catch (error) {
        console.error("Contact confirmation email failed:", error);
      }
    } else {
      return Response.json({ ok: false, message: "El servicio de correo aún no está configurado." }, { status: 503 });
    }

    return Response.json({ ok: true, message: plan ? "Solicitud enviada correctamente." : "Mensaje enviado correctamente." });
  } catch (error) {
    console.error("Contact API error:", error);
    return Response.json({ ok: false, message: "No fue posible enviar el mensaje. Inténtalo de nuevo." }, { status: 502 });
  }
}
