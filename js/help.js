// Einführung beim ersten Öffnen und Hilfeseite zum Nachschlagen (beide hinter dem „?“ oben).
const touch = () => window.matchMedia('(pointer: coarse)').matches;
// "Tippe" am Handy, "Klicke" am Rechner
const verb = (cap) => (touch() ? (cap ? 'Tippe' : 'tippe') : (cap ? 'Klicke' : 'klicke'));

// ---------------------------------------------------------------- Bilder der Einführung
const ART_BASE = `<rect class="ia-land" width="320" height="150"/>
  <path class="ia-water" d="M0 122c40-8 70 6 110-2s70-14 110-6 70 10 100 4v32H0z"/>
  <path class="ia-road" d="M-10 40C60 52 120 20 190 34s110 4 140-6M70 160C90 110 80 60 120-10M210 160c-6-40 20-80 10-170"/>`;
const pin = (x, y, end) => `<circle class="ia-casing-dot" cx="${x}" cy="${y}" r="9"/><circle class="${end ? 'ia-pin-end' : 'ia-pin'}" cx="${x}" cy="${y}" r="6.5"/>`;
const routeLine = (d) => `<path class="ia-casing" d="${d}"/><path class="ia-route" d="${d}"/>`;
const windArrow = (x, y) => `<path class="ia-wind" d="M${x} ${y}h30m-8-6 8 6-8 6"/>`;

const ART = [
  // Start und Ziel setzen: Strecke von A nach B, Tipp aufs Ziel
  `${ART_BASE}${routeLine('M62 104c30-6 36-42 74-44s46 26 78 8 30-28 48-30')}${pin(62, 104)}${pin(262, 38, true)}
   <circle class="ia-tap" cx="262" cy="38" r="17"/><circle class="ia-tap" cx="262" cy="38" r="26"/>`,
  // Rundtour: geschlossene Runde, Rückenwind auf dem Heimweg
  `${ART_BASE}${routeLine('M96 112c-40-6-46-58-8-74s92-22 124-6 34 54 4 70-80 16-120 10z')}${pin(96, 112)}
   ${windArrow(214, 26)}${windArrow(244, 42)}${windArrow(196, 50)}`,
  // Wetter, Wind und Watt: Wolke, Wind, Anzeige für die Leistung
  `${ART_BASE}${routeLine('M30 110c40-10 60-40 100-44s60 18 90 10')}
   <path class="ia-cloud" d="M58 52a14 14 0 0 1 4-27 20 20 0 0 1 37-4 13 13 0 0 1 9 25z"/>
   ${windArrow(118, 28)}${windArrow(136, 46)}
   <path class="ia-gauge-bg" d="M232 104a40 40 0 0 1 80 0"/><path class="ia-gauge" d="M232 104a40 40 0 0 1 58-35.6"/>
   <path class="ia-needle" d="M272 104l18-30"/><circle class="ia-pin" cx="272" cy="104" r="5"/>
   <text class="ia-label" x="272" y="130" text-anchor="middle">W</text>`,
  // Tour mitnehmen: Handy und Radcomputer
  `<rect class="ia-land" width="320" height="150"/>
   <rect class="ia-device" x="52" y="14" width="70" height="122" rx="12"/><rect class="ia-screen" x="60" y="26" width="54" height="96" rx="4"/>
   ${routeLine('M72 108c4-22 30-14 28-38s-20-20-14-34')}
   <path class="ia-move" d="M140 75h48"/><path class="ia-move-head" d="M182 66l10 9-10 9"/>
   <rect class="ia-device" x="210" y="30" width="72" height="92" rx="14"/><rect class="ia-screen" x="220" y="42" width="52" height="56" rx="4"/>
   ${routeLine('M230 88c6-16 22-6 22-24s8-12 12-14')}<rect class="ia-btn" x="236" y="106" width="20" height="6" rx="3"/>`,
];

function steps() {
  const tl = verb(false);
  return [
    { title: 'Start und Ziel setzen', text: `Wähle oben dein Rad oder „Wandern“. Dann ${tl} auf die Karte: Der erste Punkt ist der Start, der zweite das Ziel. Punkte lassen sich verschieben, die Route rechnet sich sofort neu.` },
    { title: 'Rundtour mit Wunschlänge', text: `Unter „Rundtour erstellen“ gibst du Start und Länge vor, die App schlägt passende Runden vor, auf Wunsch mit Rückenwind auf dem Heimweg. Bekannte Strecken wie den Donauradweg findest du im Reiter „Routen“.` },
    { title: 'Wetter, Wind und Watt', text: `Im Reiter „Wetter“ siehst du Regen, Temperatur und Wind entlang der Strecke zu deiner Abfahrtszeit. Dort rechnet die App auch aus, wie viel Watt du für deinen Schnitt brauchst.` },
    { title: 'Tour mitnehmen', text: `Im Reiter „Tour“ speicherst du die Tour, lädst sie als GPX herunter oder schickst sie mit „Teilen“ an Garmin Connect. Unter „Meine“ machst du sie offline verfügbar.${touch() ? ' Unterwegs führt dich die Navigation.' : ''} Mehr steht jederzeit in der Hilfe unter „?“ oben.` },
  ];
}

// ---------------------------------------------------------------- Inhalt der Hilfe
function helpHtml() {
  const T = verb(true);
  return `
<nav class="help-toc" aria-label="Inhalt">
  <a href="#h-start">Erste Schritte</a><a href="#h-plan">Planen</a><a href="#h-routen">Routen</a><a href="#h-tour">Tour</a>
  <a href="#h-wetter">Wetter</a><a href="#h-stopps">Stopps</a><a href="#h-meine">Meine Touren</a><a href="#h-nav">Navigation</a>
  <a href="#h-ablauf">Typische Abläufe</a><a href="#h-fragen">Fragen</a>
</nav>

<section id="h-start">
  <h3>Erste Schritte</h3>
  <ul>
    <li><b>Radtyp wählen:</b> Oben im Reiter „Planen“ stehen Rennrad, Gravel, Alltag und Wandern. Jeder Typ sucht andere Wege aus und hat eigene Optionen.</li>
    <li><b>Punkte setzen:</b> ${T} auf die Karte, zuerst für den Start, dann für das Ziel. Sind beide gesetzt, öffnet ein weiteres ${touch() ? 'Tippen' : 'Klicken'} ein kleines Menü: als Start, als Zwischenziel, als Ziel oder „Hier sperren“.</li>
    <li><b>Orte suchen:</b> In die Felder für Start und Ziel kannst du auch einen Ort oder eine Adresse schreiben. „Mein Standort“ steht oben in der Vorschlagsliste.</li>
    <li><b>Punkte verschieben:</b> Ziehe einen Punkt auf der Karte an eine andere Stelle. Die Route rechnet sich neu.</li>
    <li><b>Karte:</b> Oben links wählst du den Kartenstil (z. B. Radkarte, Topo oder Satellit), markierte Rad- und Wanderwege und das Regenradar. Darunter liegen „Mein Standort“ und „Rückgängig“.</li>
    <li><b>Rückgängig:</b> Der Pfeil unter den Kartenknöpfen nimmt den letzten Schritt zurück${touch() ? '' : ', ebenso ⌘Z am Mac oder Strg+Z am PC'}.</li>
  </ul>
</section>

<section id="h-plan">
  <h3>Planen</h3>
  <p>Oben wählst du zwischen „Route planen“ (von A nach B) und „Rundtour erstellen“.</p>
  <ul>
    <li><b>Route planen:</b> „Hin und zurück“ führt am Ende zum Start zurück. „Wegpunkt hinzufügen“ fügt einen Zwischenhalt ein, „Richtung umkehren“ tauscht Start und Ziel. Mit „Wunschlänge“ und „Umweg vorschlagen“ verlängert die App die Strecke auf die gewünschten Kilometer.</li>
    <li><b>Rundtour erstellen:</b> Start setzen, Länge wählen, auf Wunsch eine Richtung, einen Punkt, über den die Runde führen soll („Über“), und wie viele Höhenmeter. Mit „Wind berücksichtigen“ legt die App die Runde so, dass du auf dem Heimweg möglichst Rückenwind hast. Dann „Rundtour vorschlagen“ und einen der Vorschläge antippen.</li>
    <li><b>Optionen:</b> Hier stellst du ein, wie viel Autoverkehr du duldest, ob Höhenmeter eher gemieden werden, ob Schotter erlaubt ist und vieles mehr. Die Auswahl gilt je Radtyp.</li>
    <li><b>Sperrzonen:</b> ${T} auf die Karte und wähle „Hier sperren“. Die Route fährt dann um diesen Bereich herum. Größe und Lage stellst du unter „Sperrzonen“ ein.</li>
  </ul>
</section>

<section id="h-routen">
  <h3>Routen</h3>
  <p>Hier findest du eingetragene Rad-, MTB- und Wanderrouten im Kartenausschnitt, vom Donauradweg bis zum örtlichen Rundweg.</p>
  <ul>
    <li><b>Suchen und filtern:</b> „Routen im Kartenausschnitt suchen“, dann zwischen Rad, MTB und Wandern umschalten, die Länge begrenzen oder nur Rundwege zeigen. Alle Treffer erscheinen farbig auf der Karte.</li>
    <li><b>Route öffnen:</b> ${T} auf einen Eintrag oder auf eine Linie auf der Karte. Wähle dann „Ganze Route“, einen „Abschnitt“ oder bei Strecken eine „Runde“ mit Wunschlänge.</li>
    <li><b>Abschnitt wählen:</b> ${T} auf die Linie und wähle „Abschnitt beginnt hier“ und „Abschnitt endet hier“.</li>
    <li><b>Dein Start:</b> Mit „Anfahrt vom Start“ und „Zurück zum Start“ fährt die Tour von zu Hause zur Route und wieder heim. „Als Tour übernehmen“ macht daraus deine Tour.</li>
  </ul>
</section>

<section id="h-tour">
  <h3>Tour</h3>
  <ul>
    <li><b>Höhenprofil:</b> Die Farben zeigen die Steigung. Mit „Bereich wählen“ markierst du einen Teil, die Karte zoomt dorthin. „Legende“ erklärt die Farben.</li>
    <li><b>Anstiege und Untergrund:</b> Im Reiter „Tour“ stehen die Anstiege der Strecke und wie viel davon Asphalt, Schotter oder Pfad ist.</li>
    <li><b>Speichern und weitergeben:</b> „Tour speichern“ legt sie unter „Meine“ ab. „GPX herunterladen“ liefert die Datei für Radcomputer und andere Apps, „Teilen“ schickt sie direkt an eine App wie Garmin Connect, „Link teilen“ erzeugt einen Link, der die ganze Tour enthält.</li>
  </ul>
</section>

<section id="h-wetter">
  <h3>Wetter</h3>
  <ul>
    <li><b>Abfahrt und Tempo:</b> Stelle Tag, Uhrzeit und dein Tempo ein. Die App zeigt Regen, Temperatur und Wind dort, wo du zu der Zeit gerade bist, und schlägt bei Bedarf eine bessere Startzeit vor.</li>
    <li><b>Wind:</b> Im Höhenprofil siehst du, wo du Gegen- oder Rückenwind hast. „Wind auf der Karte zeigen“ färbt die Strecke entsprechend.</li>
    <li><b>Watt und Tempo:</b> Gib deinen Schnitt vor und erfahre, wie viel Watt du brauchst, oder umgekehrt. Gerechnet wird mit Steigungen, Untergrund, Radtyp, deinem Gewicht und dem Wind.</li>
  </ul>
</section>

<section id="h-stopps">
  <h3>Stopps</h3>
  <p>Wähle aus, was du unterwegs brauchst: Trinkwasser, Café, Einkehr, Supermarkt, Übernachtung, Parkplätze, Bahnhöfe und Haltestellen, Sehenswertes und Radläden. Der Umkreis bestimmt, wie weit neben der Strecke gesucht wird. ${T} auf einen Stopp für Öffnungszeiten, Webseite oder „Als Wegpunkt einfügen“.</p>
</section>

<section id="h-meine">
  <h3>Meine Touren und offline</h3>
  <ul>
    <li><b>Gespeicherte Touren</b> liegen nur in diesem Browser auf diesem Gerät. ${T} auf eine Tour, um sie zu öffnen.</li>
    <li><b>Offline verfügbar machen</b> lädt Karte und Daten rund um die Tour herunter. Dann funktionieren Karte, Höhenprofil und Navigation auch ohne Netz.</li>
    <li><b>GPX importieren</b> baut eine Strecke aus einer GPX-Datei nach, zum Beispiel aus Komoot oder Strava.</li>
  </ul>
</section>

<section id="h-nav">
  <h3>Navigation</h3>
  <p>Am Handy und Tablet erscheint unten „Navigation starten“. Die Karte dreht sich in Fahrtrichtung, oben steht der nächste Abzweig, und der Bildschirm bleibt an. Kommst du von der Strecke ab, rechnet die App neu, ohne Netz zeigt ein Pfeil zurück zur Route. Am Rechner gibt es keine Navigation.</p>
</section>

<section id="h-ablauf">
  <h3>Typische Abläufe</h3>
  <h4>Feierabendrunde mit Rückenwind</h4>
  <ol>
    <li>Im Reiter „Planen“ den Radtyp und „Rundtour erstellen“ wählen.</li>
    <li>Als Start „Mein Standort“ nehmen und die Länge einstellen, etwa 50 km.</li>
    <li>„Wind berücksichtigen“ einschalten und „Rundtour vorschlagen“.</li>
    <li>Einen Vorschlag antippen und im Reiter „Wetter“ die Abfahrtszeit prüfen.</li>
  </ol>
  <h4>Eine Etappe auf dem Donauradweg</h4>
  <ol>
    <li>Die Karte auf die Gegend schieben, Reiter „Routen“, dann suchen.</li>
    <li>„Donauradweg“ in der Liste oder auf der Karte antippen und „Abschnitt“ wählen.</li>
    <li>Auf der Linie Anfang und Ende des Abschnitts setzen.</li>
    <li>Auf Wunsch „Dein Start“ mit Anfahrt und Rückweg, dann „Als Tour übernehmen“.</li>
  </ol>
  <h4>Tour auf den Garmin</h4>
  <ol>
    <li>Am iPhone im Reiter „Tour“ auf „Teilen“ tippen und Garmin Connect wählen.</li>
    <li>Am Rechner „GPX herunterladen“ und die Datei in Garmin Connect als Strecke importieren.</li>
    <li>In Garmin Connect die Strecke an den Edge senden.</li>
  </ol>
</section>

<section id="h-fragen">
  <h3>Fragen</h3>
  <details><summary>Warum dauert die Suche unter „Routen“ manchmal lange?</summary>
    <p>Die Routen kommen von öffentlichen Servern von OpenStreetMap, die abends oft ausgelastet sind. Näher heranzoomen hilft. Eine einmal geöffnete Route bleibt 30 Tage auf dem Gerät und ist dann sofort da.</p></details>
  <details><summary>Wo werden meine Touren gespeichert?</summary>
    <p>Nur in diesem Browser auf diesem Gerät, es gibt kein Konto. Zum Berechnen schickt die App die Punkte der Strecke an die Dienste für Routing, Suche und Wetter, aber keinen Namen. Auf ein anderes Gerät bringst du eine Tour mit „Link teilen“ oder als GPX-Datei.</p></details>
  <details><summary>Wie genau ist die Fahrzeit?</summary>
    <p>Sie rechnet mit deinem Tempo in der Ebene und den Steigungen. Genauer wird es im Reiter „Wetter“ unter „Watt und Tempo“, wo auch Wind und Gewicht zählen.</p></details>
  <details><summary>Geht die App ohne Internet?</summary>
    <p>Touren, die du unter „Meine“ offline verfügbar gemacht hast, ja: mit Karte, Höhenprofil und Navigation. Neue Routen, Wetter und Stopps brauchen Internet.</p></details>
  <details><summary>Wie lege ich die App auf den Home-Bildschirm?</summary>
    <p>Am iPhone und iPad in Safari auf „Teilen“ und dann „Zum Home-Bildschirm“. Danach öffnet sie sich wie eine eigene App.</p></details>
  <details><summary>Was bedeuten T1 bis T6 beim Wandern?</summary>
    <p>Das ist die Wanderskala des Schweizer Alpen-Clubs: T1 Wandern, T2 Bergwandern, T3 anspruchsvolles Bergwandern, T4 Alpinwandern, T5 anspruchsvolles und T6 schwieriges Alpinwandern. Unter „Optionen“ legst du fest, bis zu welcher Stufe die Route gehen darf.</p></details>
  <details><summary>Woher kommen Karten und Daten?</summary>
    <p>Wege, Orte und Stopps stammen aus OpenStreetMap, die Routen rechnet BRouter, das Wetter kommt von Open-Meteo. Die vollständigen Angaben stehen unten im Reiter „Meine“.</p></details>
</section>`;
}

// ---------------------------------------------------------------- Aufbau
let intro, help, step = 0, onSeen = () => {};

function renderStep() {
  const all = steps(), s = all[step];
  intro.querySelector('.intro-art').innerHTML = `<svg viewBox="0 0 320 150" class="ia" aria-hidden="true">${ART[step]}</svg>`;
  intro.querySelector('#introCount').textContent = `${step + 1} von ${all.length}`;
  intro.querySelector('#introTitle').textContent = s.title;
  intro.querySelector('#introText').textContent = s.text;
  intro.querySelectorAll('.intro-dots button').forEach((b, i) => { if (i === step) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current'); });
  const last = step === all.length - 1;
  intro.querySelector('#introNext').textContent = last ? 'Los geht’s' : 'Weiter';
  intro.querySelector('#introBack').hidden = step === 0;
  intro.querySelector('#introSkip').hidden = last;
}
function go(i) { step = Math.max(0, Math.min(ART.length - 1, i)); renderStep(); }

/** Einführung zeigen (erster Start oder über die Hilfe) */
export function openIntro() {
  if (help.open) help.close();
  step = 0;
  renderStep();
  intro.showModal();
  intro.querySelector('#introNext').focus();
}

/** Hilfe öffnen */
export function openHelp() {
  help.querySelector('.help-body').innerHTML = helpHtml(); // neu, damit "tippe"/"klicke" zum Gerät passt
  help.showModal();
  help.querySelector('.help-body').scrollTop = 0;
  help.querySelector('.help-close').focus();
}

export function initHelp(seen) {
  onSeen = seen;
  intro = document.getElementById('intro');
  help = document.getElementById('help');
  intro.querySelector('.intro-dots').append(...ART.map((_, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.setAttribute('aria-label', `Schritt ${i + 1}`);
    b.addEventListener('click', () => go(i));
    return b;
  }));
  intro.querySelector('#introNext').addEventListener('click', () => (step === ART.length - 1 ? intro.close() : go(step + 1)));
  intro.querySelector('#introBack').addEventListener('click', () => go(step - 1));
  intro.querySelector('#introSkip').addEventListener('click', () => intro.close());
  intro.querySelector('#introHelp').addEventListener('click', () => { intro.close(); openHelp(); });
  intro.addEventListener('close', () => onSeen());
  intro.addEventListener('keydown', (ev) => {
    if (ev.key === 'ArrowRight') go(step + 1);
    else if (ev.key === 'ArrowLeft') go(step - 1);
  });
  // Wischen am Handy
  let x0 = null;
  intro.addEventListener('touchstart', (ev) => { x0 = ev.touches[0].clientX; }, { passive: true });
  intro.addEventListener('touchend', (ev) => {
    if (x0 == null) return;
    const dx = ev.changedTouches[0].clientX - x0;
    x0 = null;
    if (Math.abs(dx) > 50) go(step + (dx < 0 ? 1 : -1));
  });
  // Klick neben das Fenster schließt
  for (const d of [intro, help]) d.addEventListener('click', (ev) => { if (ev.target === d) d.close(); });

  help.querySelector('.help-close').addEventListener('click', () => help.close());
  help.querySelector('#helpIntro').addEventListener('click', openIntro);
  // Inhaltsverzeichnis: innerhalb des Fensters springen
  help.addEventListener('click', (ev) => {
    const a = ev.target.closest('.help-toc a');
    if (!a) return;
    ev.preventDefault();
    const target = help.querySelector(a.getAttribute('href'));
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
  document.getElementById('btnHelp').addEventListener('click', openHelp);
}
