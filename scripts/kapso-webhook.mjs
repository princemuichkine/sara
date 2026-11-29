import { signKapsoBody } from "../lib/whatsapp.mjs";

const secret = process.env.KAPSO_WEBHOOK_SECRET || "test-secret";
const payload = {
  message: {
    id: "wamid.local-test",
    timestamp: "1730092800",
    type: "text",
    from: "22247477447",
    text: { body: "bonjour" },
    kapso: {
      direction: "inbound",
      status: "received",
      processing_status: "pending",
      origin: "cloud_api",
      has_media: false,
      content: "bonjour",
    },
  },
  conversation: {
    id: "c63ced48-1283-4d55-8c8d-930f525aa0e5",
    phone_number: "22247477447",
    phone_number_id: process.env.KAPSO_PHONE_NUMBER_ID || "phone-number-id",
    status: "active",
  },
  is_new_conversation: false,
  phone_number_id: process.env.KAPSO_PHONE_NUMBER_ID || "phone-number-id",
};
const raw = JSON.stringify(payload);
const signature = signKapsoBody(raw, secret);
const headers = {
  "Content-Type": "application/json",
  "X-Webhook-Event": "whatsapp.message.received",
  "X-Webhook-Signature": signature,
  "X-Webhook-Payload-Version": "v2",
};
const url = process.argv[2];

if (!url) {
  console.log(
    JSON.stringify(
      {
        note: process.env.KAPSO_WEBHOOK_SECRET
          ? "Signed with KAPSO_WEBHOOK_SECRET."
          : "KAPSO_WEBHOOK_SECRET was unset. Signed with test-secret.",
        url: "/api/whatsapp",
        headers,
        signature,
        raw,
      },
      null,
      2,
    ),
  );
} else {
  const response = await fetch(url, { method: "POST", headers, body: raw });
  console.log(response.status, await response.text());
}
