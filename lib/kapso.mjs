const PLATFORM_BASE = "https://api.kapso.ai/platform/v1";
const META_BASE = "https://api.kapso.ai/meta/whatsapp/v24.0";
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/**
 * Kapso's Meta proxy for sending, and the platform API for reading a thread.
 * Auth is the project API key in X-API-Key.
 */
export function createKapsoClient({
  apiKey,
  phoneNumberId,
  fetchImpl = fetch,
  platformBase = PLATFORM_BASE,
  metaBase = META_BASE,
} = {}) {
  return {
    async listRecent(identity) {
      const params = new URLSearchParams({
        phone_number_id: phoneNumberId,
        limit: "30",
      });
      if (identity.conversationId && UUID.test(identity.conversationId)) {
        params.set("conversation_id", identity.conversationId);
      } else if (identity.phone) {
        params.set("phone_number", identity.phone);
      } else if (identity.bsuid) {
        params.set("business_scoped_user_id", identity.bsuid);
      }
      const response = await fetchImpl(`${platformBase}/whatsapp/messages?${params}`, {
        headers: { "X-API-Key": apiKey },
        signal: AbortSignal.timeout(15000),
      });
      if (!response.ok) throw new Error(`kapso list ${response.status}`);
      const payload = await response.json();
      return Array.isArray(payload?.data) ? payload.data : [];
    },

    async sendText({ to, recipient, body, contextMessageId }) {
      const message = {
        messaging_product: "whatsapp",
        recipient_type: "individual",
        type: "text",
        text: { preview_url: false, body },
      };
      if (to) message.to = to;
      else if (recipient) message.recipient = recipient;
      else throw new Error("kapso send missing recipient");
      if (contextMessageId) {
        message.context = { message_id: contextMessageId };
        if (contextMessageId.length <= 512) message.biz_opaque_callback_data = contextMessageId;
      }
      const response = await fetchImpl(`${metaBase}/${encodeURIComponent(phoneNumberId)}/messages`, {
        method: "POST",
        headers: {
          "X-API-Key": apiKey,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(message),
        signal: AbortSignal.timeout(15000),
      });
      if (!response.ok) throw new Error(`kapso send ${response.status}`);
      return response.json().catch(() => ({}));
    },
  };
}
