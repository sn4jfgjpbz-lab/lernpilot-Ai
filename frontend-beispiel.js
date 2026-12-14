// Frontend-Beispiel – in den vorhandenen Chat-Sendehandler integrieren.
// Ersetze die Platzhalter-URL erst, nachdem ein Elternteil den Worker deployed hat.
const LERNPILOT_AI_ENDPOINT = "https://DEIN-WORKER.workers.dev/api/chat";

async function lernPilotKIFragen(frage, fach, verlauf = []) {
  const response = await fetch(LERNPILOT_AI_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      message: frage,
      subject: fach,
      history: verlauf.slice(-8)
    })
  });

  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.error || "Die KI ist gerade nicht erreichbar.");
  }
  return data.answer;
}
