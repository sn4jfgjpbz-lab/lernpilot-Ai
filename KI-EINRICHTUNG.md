# LernPilot AI – KI-Anbindung (Eltern-Einrichtung)

Dieses Paket ist ein **technischer Startpunkt**, noch keine fertige Aktivierung.
Es verbindet den LernPilot-Chat über einen Cloudflare Worker mit Cloudflare Workers AI.
Der geheime Cloudflare-Zugang bleibt auf dem Server und gehört NICHT in GitHub oder in `index.html`.

## Kosten und Grenzen
Cloudflare Workers AI nennt derzeit ein kostenloses Kontingent von **10.000 Neurons pro Tag**. Das ist begrenzt, nicht unbegrenzt; nach Verbrauch können Anfragen bis zum Reset fehlschlagen. Mehr Nutzung kann kostenpflichtig sein. Vor dem Einrichten bitte die aktuellen Konditionen und Alters-/Kontobedingungen gemeinsam mit einem Elternteil prüfen:
- https://developers.cloudflare.com/workers-ai/platform/pricing/
- https://developers.cloudflare.com/workers-ai/

Ein Elternteil sollte das Konto verwalten und Zahlungsfunktionen deaktiviert lassen, sofern keine bewusste Zustimmung zu möglichen Kosten vorliegt.

## Teil A – Worker im Cloudflare-Dashboard
1. Ein Elternteil meldet sich bei Cloudflare an und erstellt einen Worker.
2. Im Worker-Code den Inhalt von `worker.js` einfügen und speichern/deployen.
3. In den Worker-Einstellungen unter **Bindings** ein AI-Binding hinzufügen:
   - Variable name: `AI`
   - Produkt: **Workers AI**
4. In den Variablen/Secrets `ALLOWED_ORIGIN` auf die exakte GitHub-Pages-Adresse setzen, z. B. `https://BENUTZER.github.io`.
   Nicht `*` verwenden, sobald die echte Website-Adresse bekannt ist.
5. Die Worker-Adresse notieren, z. B. `https://NAME.SUBDOMAIN.workers.dev`.
6. Im Cloudflare-Dashboard Nutzung und Limits kontrollieren. Keine Zahlungsoption aktivieren, ohne dass der Elternteil das ausdrücklich möchte.

## Teil B – Frontend verbinden
In der bestehenden `index.html` muss der Chat beim Senden eine POST-Anfrage an
`https://DEIN-WORKER.workers.dev/api/chat` senden. Beispiel:

```js
const AI_ENDPOINT = "https://DEIN-WORKER.workers.dev/api/chat";

async function askLernPilot(message, subject, history = []) {
  const response = await fetch(AI_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ message, subject, history })
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.error || "KI-Anfrage fehlgeschlagen");
  return data.answer;
}
```

Die URL ist öffentlich und darf im Frontend stehen. **Cloudflare API-Tokens, Passwörter oder andere Geheimnisse dürfen dort niemals stehen.**

## Datenschutz
- Keine echten Namen, Adressen, Schulnamen, Passwörter oder persönlichen Daten in den Chat schreiben.
- Keine persönlichen Daten oder Chatverläufe dauerhaft speichern, solange kein klares Datenschutzkonzept eingerichtet ist.
- Die Website ist öffentlich; jeder, der die Adresse kennt, kann sie aufrufen. Ein öffentlicher Chat-Endpunkt braucht zusätzliche Missbrauchsbegrenzung, bevor er breit geteilt wird.
- Diese Vorlage enthält einfache Eingabegrenzen, aber noch keine belastbare Nutzer-Authentifizierung oder individuelle Tageslimits. Eltern sollten sie vor öffentlicher Nutzung prüfen.

## Wichtig
Das Paket schaltet die KI nicht automatisch frei. Der Worker muss von einem Erwachsenen eingerichtet und die Frontend-Datei anschließend mit der Worker-Adresse verbunden werden. Es gibt keine Garantie für unbegrenzte oder dauerhaft kostenlose Nutzung.
