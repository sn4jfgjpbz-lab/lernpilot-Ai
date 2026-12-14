// LernPilot AI – sicherer Cloudflare Worker
// Der KI-Schlüssel wird NICHT im Browser gespeichert.
// Voraussetzung: Cloudflare Worker mit AI-Binding namens "AI".

const MODEL = "@cf/zai-org/glm-4.7-flash";
const MAX_MESSAGE_CHARS = 3000;
const MAX_HISTORY = 8;

function json(data, status = 200, origin = "*") {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Access-Control-Allow-Origin": origin,
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
      "Cache-Control": "no-store"
    }
  });
}

export default {
  async fetch(request, env) {
    // Replace this with your exact GitHub Pages origin after publishing.
    const allowedOrigin = env.ALLOWED_ORIGIN || "*";
    const origin = request.headers.get("Origin") || "";
    if (request.method === "OPTIONS") {
      return new Response(null, {
        headers: {
          "Access-Control-Allow-Origin": allowedOrigin,
          "Access-Control-Allow-Methods": "POST, OPTIONS",
          "Access-Control-Allow-Headers": "Content-Type"
        }
      });
    }
    if (request.method !== "POST" || new URL(request.url).pathname !== "/api/chat") {
      return json({ error: "Not found" }, 404, allowedOrigin);
    }
    if (!env.AI) return json({ error: "KI ist noch nicht eingerichtet." }, 503, allowedOrigin);

    let body;
    try { body = await request.json(); }
    catch { return json({ error: "Ungültige Anfrage." }, 400, allowedOrigin); }

    const subject = String(body.subject || "Allgemeines Lernen").slice(0, 80);
    const question = String(body.message || "").trim();
    if (!question || question.length > MAX_MESSAGE_CHARS) {
      return json({ error: "Bitte gib eine Frage mit höchstens 3000 Zeichen ein." }, 400, allowedOrigin);
    }

    const history = Array.isArray(body.history) ? body.history.slice(-MAX_HISTORY) : [];
    const messages = [
      {
        role: "system",
        content:
          "Du bist LernPilot, ein freundlicher, geduldiger Lernassistent für Schülerinnen und Schüler der 8. Klasse am Gymnasium in Bayern. " +
          "Erkläre altersgerecht, klar und Schritt für Schritt. Nutze Beispiele und prüfe Verständnis mit kurzen Rückfragen. " +
          "Bei Hausaufgaben hilf beim Verstehen und zeige nachvollziehbare Lösungswege. Erfinde keine Lehrplanvorgaben oder Quellen. " +
          "Wenn Informationen unsicher oder aktuell sein müssen, sage das offen. Bitte niemals nach vollständigem Namen, Adresse, Schule, " +
          "Passwörtern oder anderen privaten Daten fragen. Antworte auf Deutsch, außer die Frage verlangt ausdrücklich eine andere Sprache. " +
          "Fach: " + subject + "."
      },
      ...history
        .filter(m => m && (m.role === "user" || m.role === "assistant") && typeof m.content === "string")
        .map(m => ({ role: m.role, content: m.content.slice(0, MAX_MESSAGE_CHARS) })),
      { role: "user", content: question }
    ];

    try {
      const result = await env.AI.run(MODEL, {
        messages,
        max_tokens: 900,
        temperature: 0.4
      });
      const answer = result?.response || result?.choices?.[0]?.message?.content;
      if (!answer) return json({ error: "Die KI hat gerade keine Antwort geliefert. Bitte versuche es erneut." }, 502, allowedOrigin);
      return json({ answer }, 200, allowedOrigin);
    } catch (e) {
      return json({ error: "Der KI-Dienst ist gerade nicht erreichbar. Bitte später erneut versuchen." }, 502, allowedOrigin);
    }
  }
};
