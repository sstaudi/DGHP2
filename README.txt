DGHP-Claude – VARIANTE 2 (alternative Startseite)
====================================================

Das ist die zweite Variante deiner Website: Inhalte, Logo, Farbgebung,
PDFs, Vorstand, Kliniken-Liste usw. sind identisch mit der ersten
Variante (dghp-claude-fertiggestellt.zip) – der einzige Unterschied ist
die Startseite (index.html). Sie folgt jetzt dem Aufbau deiner
hochgeladenen Vorlage (dghphomestandalone.html): Hero mit Kurzvorstellung
und zwei Buttons, Hinweis-Banner zur nächsten Jahrestagung, der bekannte
Willkommenstext, eine Statistik-Leiste, die Verfahrens-Übersicht, eine
"Auf einen Blick"-Kartenübersicht zu allen Hauptbereichen und ein
Mitglied-werden-Banner. Header, Navigation und Footer sind unverändert
dieselben wie in Variante 1; alle 17 Unterseiten sind 1:1 identisch.

Zu den Zahlen in der Statistik-Leiste: "1999" (Beginn der
wissenschaftlichen Zusammenarbeit) und "111 Mitglieder" / "40+ Kliniken"
sind dieselben Werte, die auch sonst auf der Website verwendet werden
("Herzlich willkommen"-Text bzw. Mitglieder-/Kliniken-Seite). Die in
deiner Vorlage enthaltenen Werte "2010 gegründet" und "14
Forschungszentren" habe ich NICHT übernommen, da sie mir nicht
bestätigt vorlagen und ich nichts Unbelegtes auf die Seite setzen wollte
– sag Bescheid, falls die stattdessen (oder zusätzlich) rein sollen.
Ebenso wurde "Fachgesellschaft" aus dem Eyebrow-Text und den
Kartentexten der Vorlage entfernt bzw. durch die auf dieser Website
sonst verwendeten Formulierungen ersetzt, und "Österreich" aus dem
Vorlagentext gestrichen, da die Kliniken-Liste nur Deutschland und die
Schweiz abdeckt.

========================================================================

Dies ist dein Entwurf aus github.com/sstaudi/DGHP-Claude, jetzt lauffähig:
die 18 HTML-Seiten waren bereits vorhanden, es fehlten css/style.css,
js/main.js und die referenzierten Bilder/Dateien. Diese wurden ergänzt,
ohne die bestehende HTML-Struktur oder CSS-Klassennamen zu verändern.

INSTALLATION / ANSICHT
-----------------------
Kein Server nötig – einfach index.html im Browser öffnen. Alle Links sind
relativ und funktionieren direkt aus dem entpackten Ordner heraus.

Falls du das Ganze auf ein echtes Webhosting legst, einfach den gesamten
Ordnerinhalt per FTP/SFTP hochladen.

WAS WURDE ERGÄNZT
-------------------
* css/style.css – vollständiges Stylesheet für alle in den HTML-Dateien
  bereits verwendeten Klassen und CSS-Variablen (--primary, --accent, …).
  Aktuelles Farbschema: #a4a481 (Olivgrün) als Haupt-, #5f6063 (Dunkelgrau)
  als zweite Grundfarbe, Orange (#e74215) als Akzentfarbe – exakt aus dem
  echten Logo abgetastet.
* js/main.js – Mobile-Navigation (Hamburger-Menü) inkl. Untermenüs für
  Über uns / Lehre / Forschung.
* img/dghp-logo-website.png – das aktuelle, von dir hochgeladene
  Logo (horizontale Wortmarke: Hirn-Schleife mit orangem Pfeil neben
  "Deutsche Gesellschaft für Hirnstimulation in der Psychiatrie e.V.").
  Ersetzt die vorherige gestapelte Logo-Version. Höhe im Header auf
  52px (Desktop) bzw. 36px (Mobilgeräte) angepasst, damit die breitere
  Wortmarke nicht umbricht oder überläuft.
* img/mri-brain.jpg – eine eigens erstellte, abstrakte Illustration
  (stilisiertes neuronales Netzwerk in den Markenfarben statt eines
  echten MRT-Bildes, um keine echte medizinische Aufnahme vorzutäuschen).
  Der Alt-Text auf der Startseite wurde entsprechend angepasst. Wer ein
  echtes (lizenziertes) Hirnbild einsetzen möchte, kann die Datei unter
  gleichem Namen/Pfad ersetzen.
* downloads/DGHP_Satzung.pdf – das echte, von dir hochgeladene
  Satzungsdokument (Fassung vom 8. Juli 2011), verlinkt auf der Seite
  "Ziele & Satzung". Kein Platzhalter mehr.
* downloads/DGHP_Mitgliedsantrag.pdf – das echte, von dir hochgeladene
  Antragsformular, als Download-Button auf der Seite "Mitglied werden".
* downloads/DGHP_NIBS-Zertifikat_Kriterien.pdf – die echten Vergabe­
  kriterien für das NIBS-Zertifikat, als Download-Button auf der Seite
  "NIBS-Zertifikat".

KORREKTUREN (auf Rückmeldung von dir)
---------------------------------------
* "Fachgesellschaft" entfernt: Die DGHP ist keine Fachgesellschaft. Alle
  Stellen, die die DGHP selbst so bezeichnet haben (Startseite, Über uns,
  Mitglied werden, Footer auf 9 Seiten), wurden zu neutralen Formulierungen
  wie "wissenschaftlicher Zusammenschluss" bzw. "Gesellschaft" geändert.
  Auf der Kooperationen-Seite bezeichnet der Begriff weiterhin andere
  Partnerorganisationen (z. B. DGPPN, DGN) – das wurde bewusst so belassen.
* Startseite: neuer Abschnitt "Herzlich willkommen auf der Website der
  DGHP" mit einer Zusammenfassung des entsprechenden Textes von
  dghp-online.de (Zielgruppe, Entstehung 1999, Verfahrensspektrum, Ziele,
  Unterschrift Prof. Langguth).
* 16. Jahrestagung: Datum und Ort korrigiert auf 28.–30.04.2027, Schloss
  Reisensburg (Wissenschaftszentrum der Universität Ulm, Günzburg) – auf
  Startseite und Tagungen-Seite. Der Platzhaltertext "Dies ist ein Test"
  wurde durch eine echte Kurzbeschreibung ersetzt.
* Mitgliedsbeitrag: einheitlich auf 20 € pro Jahr korrigiert (vorher
  60 €/20 € je nach Kategorie).
* Kliniken-Seite komplett neu aufgebaut: Die vorherige Liste zeigte
  14 fiktive "DGHP-Mitgliedszentren" (Platzhalterdaten). Ersetzt durch die
  echte Kliniken-Übersicht von dghp-online.de – 42 Einrichtungen in
  Deutschland und 7 in der Schweiz, die Hirnstimulationsverfahren anbieten
  (keine DGHP-Mitglieder, sondern eine Serviceliste für Ratsuchende, alle
  mit erteiltem Einverständnis zur Listung), inkl. Adresse, Kontakt,
  Indikationen, Versorgungsform, Verfahren und NIBS-Zertifizierungsstatus.
  Der zugehörige Hinweistext auf der Startseite ("Forschungszentren"-Karte)
  wurde entsprechend angepasst. Der Hinweis "nicht zertifiziert" bei
  nicht-NIBS-zertifizierten Kliniken wurde auf deinen Wunsch entfernt
  (Spalte zeigt jetzt nur noch bei zertifizierten Kliniken ein Badge,
  sonst einen Gedankenstrich).
* Echte Dokumente ergänzt: Satzung, Mitgliedsantrag und die
  NIBS-Zertifikat-Vergabekriterien stehen jetzt als Downloads bereit
  (siehe "WAS WURDE ERGÄNZT" oben).
* Farbschema geändert: Haupt-Hintergrundfarbe (Navigation, Buttons,
  Tabellenköpfe) von Marineblau (#1c3f5e) auf Olivgrün (#a4a481),
  zweite Grundfarbe (Footer, Verläufe) von Dunkelblau (#122a40) auf
  Dunkelgrau (#5f6063).

* Vorstand: vollständig mit den von dir genannten Personen ergänzt –
  1. Vorsitzender (Prof. Langguth), 2 stellvertretende Vorsitzende
  (PD Dr. Ullrich, Dr. Vogelmann), Schatzmeister (Prof. Palm; "Kassenwart"
  wie gewünscht in "Schatzmeister" umbenannt), Schriftführer und
  Beauftragter für Öffentlichkeitsarbeit (Prof. Schönfeldt-Lecuona),
  2 Beisitzer (Dr. Licht, PD Dr. Goya-Maldonado). Der Platzhalter-Hinweis
  auf der Seite wurde entfernt.
* Eingetragener Verein: Ergänzt, dass die DGHP seit dem 2. November 2011
  als e.V. im Vereinsregister eingetragen ist (Willkommens-Text +
  Über-uns-Seite, zusätzlich als eigene Statistik-Kachel "2011" auf
  dieser Startseite).
* Vergangene Tagungen: Orte ergänzt (2025 Mainz, 2024 Göttingen, 2023
  Regensburg). Spaltenüberschrift "Tagungsthema" wie gewünscht in
  "Tagungsprogramm zum Download" geändert. Da mir noch keine
  Tagungsprogramm-PDFs vorliegen, zeigt die Spalte aktuell "PDF folgt".

VERBLEIBENDE INHALTLICHE PLATZHALTER IM URSPRÜNGLICHEN ENTWURF
-----------------------------------------------------------------------------
* Kooperationen: "Weitere Fachgesellschaften/Partner – Angaben folgen".

Diese Punkte sind bewusst unverändert gelassen, da sie im Original-Entwurf
schon als Platzhalter angelegt waren – ich wollte nicht in deine/eure
inhaltliche Entscheidung eingreifen. Sag Bescheid, wenn ich sie mit echten
Daten (z. B. aus meiner vorherigen WordPress-Fassung) auffüllen soll.
