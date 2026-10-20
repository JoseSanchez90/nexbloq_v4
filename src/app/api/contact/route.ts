import { sendContact } from "@/lib/contact-api";

export async function POST(request: Request) {
  return sendContact(request);
}
