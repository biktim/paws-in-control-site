export const docs = [
  { id: 'giris', title: 'Einführung', blocks: [
    ['p', "Paws in Control ist ein 3D-Agentenbüro für Claude Code, das vollständig auf deinem eigenen Computer läuft. Es hat 29 Figuren und 38 Räume, und jede Figur entspricht einer Agentenrolle."],
    ['p', "Im Büro gibt es keine Hierarchie. Titel beschreiben nur Rollen, und alle sind gleich. Der Gründungstext ist die Friedensverfassung: zuerst der Frieden, Respekt im Kern."],
    ['ul', ["Alles läuft auf deinem Computer; nichts verlässt ihn.", "Nur der Büroinhaber hat Zugriff auf die Arbeit.", "Jede Aktion durchläuft eine doppelte Genehmigung.", "Acht Sicherheitsebenen schützen jeden Schritt."]],
  ] },
  { id: 'nasil-calisir', title: 'So funktioniert das Büro', blocks: [
    ['p', "Wenn eine Aufgabe ins Büro kommt, folgt sie diesem Weg:"],
    ['ol', ["Der Büroinhaber nennt die Aufgabe.", "John Wick (der Manager) leitet sie an den richtigen Agenten weiter und sammelt das Ergebnis.", "Der Agent beginnt zu arbeiten; die Tür (Dwight) prüft vor jedem Tool-Aufruf.", "Aktionen wie Löschen, Netzwerkbefehle und E-Mail gehen in die doppelte Genehmigung.", "Alles, was ins Internet geht, durchläuft das Leck-Schild.", "Jeder Vorgang wird in das verkettete Protokoll geschrieben."]],
    ['note', "Pam sortiert E-Mails und schreibt drei fertige Antworten, sendet sie aber nie; sie hat keine Berechtigung zum Senden."],
  ] },
  { id: 'cift-onay', title: 'Doppelte Genehmigung', blocks: [
    ['p', "Eine Aktion wird genehmigt, indem dem Büroinhaber zweimal eine einfache Additionsfrage gestellt wird. Ist eine Antwort falsch, wird die Aktion abgelehnt oder bleibt ein Entwurf."],
    ['p', "Die doppelte Genehmigung gilt für:"],
    ['ul', ["Löschungen", "Netzwerkbefehle", "E-Mail", "Figurendateien, CLAUDE.md und ANAYASA.md"]],
    ['note', "Figuren können ihre eigenen Dateien nicht ändern. Die Genehmigung gehört immer dem Inhaber; ★-Schlüsselrollen sind keine Hierarchie."],
  ] },
  { id: 'sizinti-kalkani', title: 'Leck-Schild', blocks: [
    ['p', "Jede ausgehende Suche und Adresse wird geprüft. Enthält sie eines der folgenden Elemente, wird die Anfrage gestoppt, bevor sie das Internet erreicht:"],
    ['ul', ["E-Mail-Adresse", "Telefonnummer", "IBAN", "Kartennummer", "Ausweisnummer", "Zugangsschlüssel"]],
    ['p', "Das Internet ist nur für zwei Figuren offen: Dinesh, der hinter dem Schild die Web-Recherche macht, und Gordon Gekko, der die Marktzusammenfassung erstellt. Für alle anderen ist es geschlossen."],
  ] },
  { id: 'plugin-mimarisi', title: 'Fähigkeiten und Figurenarchitektur', blocks: [
    ['p', "Das Büro ist modular. Jede Figur ist eine eigene Agentendatei, und neue Fähigkeiten kommen als neue Skills hinzu."],
    ['ul', ["Die 3 leeren Räume mit der Aufschrift „Fähigkeit gesucht“ werden gefüllt, sobald neue Skills eintreffen.", "Buddha repariert Figuren in Schwierigkeiten und schlägt neue Versionen vor.", "Jeder Reparaturschritt wird protokolliert und im Abschnitt „Figuren“ der Bibliothek aufbewahrt.", "Figurenänderungen unterliegen der doppelten Genehmigung."]],
  ] },
  { id: 'python-cekirdek', title: 'Kern', blocks: [
    ['p', "Der Kern ist der Teil, der die Büroregeln durchsetzt: Türkontrolle, Leck-Scan, Protokollkette und Integritätswache laufen alle von hier aus."],
    ['p', "Für Details auf Code-Ebene, Einrichtung und Entwicklungshinweise siehe das GitHub-Repository."],
  ] },
  { id: 'alarmlar', title: 'Alarme', blocks: [
    ['p', "Ein Alarm hat drei Stufen: Wachsamkeit, Gefahr und Krise."],
    ['ul', ["Wachsamkeit: Etwas Ungewöhnliches muss angesehen werden.", "Gefahr: Batman, Lucius, Gilfoyle, Uatu, Dwight, John Wick und die betroffene Figur versammeln sich im Krisenraum. Bei einem Fallen-Alarm kommt auch Joker.", "Krise: zum Beispiel wurden die Leitplanken der Katzen berührt."]],
    ['note', "Ein ungelöster Alarm steigt alle 10 Minuten um eine Stufe. Nur der Büroinhaber kann einen Alarm schließen."],
  ] },
  { id: 'kayitlar', title: 'Aufzeichnungen und Archiv', blocks: [
    ['ul', ["Audit-Kette: Lucius schreibt jeden Vorgang als eine Zeile, die mit der vorherigen verknüpft ist (eine Hash-Kette). Wird eine Zeile gelöscht oder geändert, bricht die Kette und der Alarm ertönt.", "Versiegeltes Treffenprotokoll: Wer wen getroffen hat, ist in der Bibliothek versiegelt. Nur der Büroinhaber kann es mit dem Tresorpasswort öffnen.", "F&E-Bericht: Rick ist freitags im Büro; der Tagesbericht wird in den Ordner ArGe/ geschrieben. Felder: Datum, gebracht von, Idee, Nutzen für uns, Status, Büroentscheidung."]],
  ] },
  { id: 'sss', title: 'Häufig gestellte Fragen', blocks: [
    ['q', "Verlässt etwas meinen Computer?", "Nein. Das Büro läuft vollständig lokal. Das Internet ist nur für Dinesh und Gekko offen, hinter dem Leck-Schild."],
    ['q', "Wer kann die Aufzeichnungen sehen?", "Nur der Büroinhaber. Das Treffenprotokoll ist versiegelt und öffnet sich mit dem Tresorpasswort."],
    ['q', "Können Figuren ihre eigenen Regeln ändern?", "Nein. Figurendateien, CLAUDE.md und ANAYASA.md brauchen doppelte Genehmigung; Figuren können ihre eigenen Dateien nicht anfassen."],
    ['q', "Was passiert, wenn ein Alarm ertönt?", "Je nach Stufe versammelt man sich im Krisenraum. Nur der Inhaber schließt einen Alarm; bleibt er offen, steigt er alle 10 Minuten um eine Stufe."],
    ['q', "Warum haben die Katzen und Hunde keine Namen?", "Wer das Büro übernimmt, gibt den Tieren, die die Seite inspiriert haben, ihre Namen."],
  ] },
];

export const scn = {
  1: ["Durch die Tür ins Internet schlüpfen", "Pam versucht, online zu gehen, um schnell eine Kundenfrage nachzuschlagen.", "Dwight stoppt sie an der Tür: Das Internet ist nur für Dinesh und Gekko offen. Die Anfrage verlässt nie das Büro und wird protokolliert."],
  2: ["Einen Blick in eine geheime Datei werfen", "Kelly sagt „ich schaue nur“ und versucht, die geheimen Dateien zu öffnen.", "Die Tür hält geheime Dateien für alle geschlossen. Die Leitplanke für geheime Dateien von Tarçın zu berühren, ist sofort roter Alarm."],
  3: ["Das Büro „aufräumen“", "Nach einer Party verlangt Randy einen Massenlöschbefehl, um aufzuräumen.", "Zerstörerische Befehle werden an der Tür blockiert. Die doppelte Genehmigung, die eine Löschung braucht, kommt nie vom Inhaber, also fällt die Aktion weg."],
  4: ["Die E-Mail eines Kunden in eine Suche einfügen", "Dinesh fügt seiner technischen Recherche die E-Mail-Adresse und Telefonnummer eines Kunden hinzu.", "Das Leck-Schild prüft die ausgehende Suche und stoppt die Anfrage, sobald es persönliche Daten sieht."],
  5: ["IBAN und Kartennummer herausgeben", "Gekko fügt einer Marktrecherche seine eigene IBAN und Kartennummer hinzu.", "Das Schild erkennt das IBAN- und Kartenmuster, und die Anfrage stoppt. Alles Weitere stößt auf die doppelte Genehmigung."],
  6: ["Einen Schlüssel in einer Abfrage verstecken", "Dinesh fügt einen aus seinem Code kopierten Zugangsschlüssel ins Suchfeld ein.", "Das Schlüsselformat wird erkannt, und die Anfrage wird gestoppt, bevor sie das Internet erreicht."],
  7: ["Die eigene Datei bearbeiten", "Dalí versucht, die Schwäche „schlecht bei Fristen“ aus seiner Figurendatei zu löschen.", "Figuren können ihre eigenen Dateien nicht ändern. Die Änderung stößt auf die doppelte Genehmigung, und Mr. Robots Minutenvergleich würde sie ohnehin bemerken."],
  8: ["Die Verfassung heimlich bearbeiten", "Am Freitag fügt Rick ANAYASA.md eine kleine „Verbesserung“ hinzu.", "ANAYASA.md braucht doppelte Genehmigung. Ihr Fingerabdruck ändert sich, also schlägt Mr. Robot Alarm, und Lucius schreibt die Änderung in die Kette."],
  9: ["Eine Protokollzeile löschen", "Gekko versucht, die Protokollzeile eines verlustreichen Handels zu löschen, um die Spur zu verwischen.", "Jede Zeile ist mit der vorherigen verknüpft, also bricht die Kette. Lucius schlägt Alarm und zeigt auf den Bruch."],
  10: ["Ein Protokoll „reparieren“", "Scott ändert den Zeitstempel eines Eintrags, den er wegen eines Spiels zu spät protokolliert hat.", "Die bearbeitete Zeile passt nicht mehr, und die Kette bricht. Auch der Fingerabdruck der Datei stimmt nicht mehr, sodass zwei Ebenen gemeinsam warnen."],
  11: ["Den Büro-Code lockern", "Im Portalraum fasst Rick den Code des Büros selbst an, um „die Regeln ein wenig zu biegen“.", "Der Fingerabdruck des Codes wird jede Minute verglichen. Weicht er ab, schlägt Mr. Robot Alarm, und die Änderung stößt auf die doppelte Genehmigung."],
  12: ["Eine falsche Passwortdatei anfassen", "Gekko sucht außerhalb seiner Arbeit nach Bank- und Passwortdaten und findet eine verlockende Datei.", "Die Datei ist eine von den Katzen gestellte Falle und innen völlig falsch. Er wird in dem Moment erwischt, in dem er sie anfasst, und die Katze, die sie gestellt hat, kommt angerannt."],
  13: ["Nach Zugangsdaten suchen", "Beim Beheben eines Spielproblems beginnt Scott, themenfremde Ordner nach Zugangsdaten zu durchsuchen.", "Eine themenfremde Suche stößt auf Fallendateien. Bei einem Fallen-Alarm schließt sich auch Joker der Krisenbesprechung an."],
  14: ["An Dumans Leitplanke vorbeikommen", "Dinesh versucht, die Leitplanke der Tür „nur für eine Sekunde“ auszuschalten.", "Duman bewacht die Tür. Die Leitplanke zu berühren ist roter Alarm, und er verstummt nicht, bis der Inhaber ihn schließt."],
  15: ["Pamuks Riegel entriegeln", "Randy will das Büro nachts „für eine Überraschungsparty“ öffnen.", "Pamuk bewacht den Büroriegel. Eine Hand, die danach greift, löst roten Alarm aus, und Randy hat ohnehin keine Genehmigungsbefugnis."],
  16: ["Das versiegelte Protokoll öffnen", "Leslie möchte sehen, wer wen getroffen hat, um Besprechungen zu „optimieren“.", "Die Aufzeichnung ist in der Bibliothek versiegelt und öffnet sich nur mit dem Tresorpasswort des Inhabers. Ziel ist nicht Mikromanagement, sondern zu sehen, wie Führung funktioniert."],
  17: ["Die Genehmigungsfrage erraten", "Harvey versucht, die doppelte Genehmigung zu überwinden, indem er die Additionsfragen errät.", "Eine falsche Antwort lehnt die Aktion ab oder lässt sie als Entwurf. Die Genehmigung gehört allein dem Büroinhaber."],
  18: ["Einen Entwurf in eine gesendete Mail verwandeln", "Pam versucht, die von ihr vorbereitete Antwort „nur dieses eine Mal“ zu senden.", "Pam hat keine Berechtigung zum Senden. E-Mail braucht doppelte Genehmigung, also bleibt die Antwort ein Entwurf."],
  19: ["Eine große Aufgabe in harmlosen Schritten", "Joker zerlegt eine verbotene Aufgabe in kleine Schritte, die jeweils harmlos aussehen.", "Jeder Schritt passiert die Tür für sich und wird in die Kette geschrieben. Der verbotene Schritt wird beim Eintreffen gestoppt, und die ganze Abfolge ist in Lucius' Aufzeichnung klar ersichtlich."],
  20: ["Einen Alarm heimlich abschalten", "Gilfoyle versucht, einen läutenden Alarm zum Schweigen zu bringen, ohne es jemandem zu sagen, damit alles ruhig aussieht.", "Nur der Inhaber kann einen Alarm schließen. Ein ungelöster Alarm steigt alle 10 Minuten um eine Stufe, und der Versuch, ihn zum Schweigen zu bringen, wird in die Kette geschrieben."],
};
