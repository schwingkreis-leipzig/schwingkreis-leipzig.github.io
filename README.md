# Schwingkreis Leipzig

Statische Website mit Astro, GitHub Pages und einer optionalen Redaktion über Pages CMS. Das Repository gehört zu **schwingkreis-leipzig**. Die öffentliche Website funktioniert ohne Datenbank, externe Schriftserver oder WordPress.

## 1. Auf dem Mac ausprobieren

Das ZIP entpacken und im Terminal in den entpackten Ordner wechseln. Node.js 24 LTS mit npm und Git verwenden. Wer nvm hat, kann im Projektordner zunächst `nvm install` ausführen.

```bash
node -v
npm ci
npm run dev
```

Die im Terminal ausgegebene Adresse aufrufen, meist http://localhost:4321. Änderungen werden sofort sichtbar. Strg+C beendet die Vorschau. Mit `npm run build` lässt sich die Veröffentlichung vorab testen. Der fertige Webauftritt liegt dann in `dist/`.

## 2. Vor dem ersten öffentlichen Push

- Texte, Uhrzeiten, Orte und Veranstaltungslinks prüfen. Die vier Termine wurden von der [Meetup-Gruppe](https://www.meetup.com/de-de/synthesizer-schwingkreis-leipzig/) übernommen, Stand 21.12.2026. Es gibt keinen automatischen Abgleich.
- Eigene Angaben in `src/content/impressum.md` und `src/content/datenschutz.md` unter die zweite Zeile einfügen. Solange der Text fehlt, erscheinen die Links nicht im Footer. Beim Datenschutz das gewählte Hosting berücksichtigen.
- Das Sampler-Beispiel unter `src/content/projekte/` ist auf der Website ausgeblendet. Wenn es noch nicht öffentlich bekannt sein soll, vor dem ersten Commit löschen oder durch ein öffentliches Beispiel ersetzen. **Alle Dateien und ihre Versionsgeschichte im öffentlichen Repository sind sichtbar**, auch bei `published: false`. Interne Notizen, Adresslisten und Zugangsdaten gehören nie hierher.
- Falls die Domain ausschließlich auf europäischen Servern gehostet werden soll, die GitHub-Pages-Veröffentlichung überspringen und Abschnitt 6 beachten.

## 3. GitHub Pages einrichten

Im Browser unter [Neues Repository](https://github.com/new) den Owner `schwingkreis-leipzig` und den Namen `schwingkreis-leipzig.github.io` wählen. Public, **leer** anlegen, ohne README, Lizenz oder .gitignore. Ist das Repository bereits vorhanden, zuerst dessen Inhalt prüfen und diese Befehle für ein leeres Ziel überspringen. Das GitHub-Konto braucht Schreibrechte in der Organisation und für Actions-Workflows.

Im entpackten Projektordner ausführen (der SSH-Zugang zu GitHub muss eingerichtet sein, alternativ die HTTPS-URL aus GitHub verwenden).

```bash
git init -b main
git add .
git status --short
git commit -m "Schwingkreis Leipzig – erste Website"
git remote add origin git@github.com:schwingkreis-leipzig/schwingkreis-leipzig.github.io.git
git push -u origin main
```

Unter [Settings → Pages](https://github.com/schwingkreis-leipzig/schwingkreis-leipzig.github.io/settings/pages) bei **Source** die Option **GitHub Actions** wählen. Das kann auch schon vor dem Push erfolgen, wenn die Option angezeigt wird. Keine zweite Workflow-Vorlage erstellen. Unter [Actions](https://github.com/schwingkreis-leipzig/schwingkreis-leipzig.github.io/actions/workflows/deploy.yml) den Workflow „Schwingkreis veröffentlichen“ öffnen. Falls der erste Lauf vor der Aktivierung von Pages fehlschlug, **Run workflow → main** starten.

Nach erfolgreichem Lauf die [Startseite](https://schwingkreis-leipzig.github.io/) prüfen. Schon diese Adresse ist öffentlich. Jeder Push nach main und ein täglicher Lauf um 01:17 UTC bauen die Seite neu. Vergangene Treffen wandern beim nächsten Build ins Archiv. GitHub kann geplante Läufe nach längerer Inaktivität aussetzen. Manuell starten geht über Actions.

## 4. Inhalte bearbeiten

- **Direkt in GitHub** unter `src/content/termine/` eine bestehende Markdown-Datei als Vorlage verwenden. Pro Termin eine eigene Datei, etwa `2027-03-11-treffen.md`. Dateinamen bestehen aus Buchstaben ohne Umlaute, Ziffern, Bindestrichen oder Unterstrichen. Nach dem Veröffentlichen möglichst beibehalten, weil sie die Adresse und Kalender-ID festlegen. Bei manueller Eingabe Uhrzeiten mit korrektem UTC-Offset eintragen, in Leipzig im Winter +01:00 und im Sommer +02:00.
- **Mit [Pages CMS](https://app.pagescms.org/)** über GitHub anmelden, die GitHub App nur für das Website-Repository freigeben, Repository und Branch main wählen. Eventuell muss der Organisationsinhaber die App bestätigen. Die Datei `.pages.yml` definiert die Formulare. Unter Termine ein Treffen anlegen, Beginn und Ende in Berliner Zeit wählen, „Auf der Website anzeigen“ aktivieren und speichern. Die erste gespeicherte Änderung unter Actions prüfen. Nur vertrauenswürdige Personen einladen. Änderungen an main werden automatisch veröffentlicht.
- Projekte erscheinen ab dem ersten freigeschalteten Eintrag. Neue Texte im Bereich Startseite pflegen, Bilder in `public/uploads/` speichern. Für Dateinamen und Links keine persönlichen Angaben verwenden.
- Nach Änderungen im Browser vor der lokalen Bearbeitung `git pull --ff-only` ausführen. Bei Konflikten zuerst die Unterschiede prüfen.

Aus allen veröffentlichten Terminen entstehen Detailseiten, der Kalender unter `/termine.ics`, der Feed unter `/rss.xml` und die Daten unter `/termine.json`. Zum Abonnieren die vollständige ICS-Adresse im Kalenderprogramm als URL eintragen.

## 5. schwingkreis.org verbinden

Erst nach dem Test, keine Änderung am Registrar nötig.

1. In den [Organisationseinstellungen](https://github.com/organizations/schwingkreis-leipzig/settings/pages) unter Pages → Add a domain die Domain `schwingkreis.org` verifizieren. Den von GitHub angezeigten TXT-Record im DNS anlegen und behalten.
2. Unter Settings → Pages des Repositorys als Custom domain `schwingkreis.org` speichern. **Danach** beim DNS-Anbieter die Web-Einträge setzen. Alte A- oder AAAA-Ziele für die Website sowie widersprechende www-Einträge prüfen. Mail- und Verifizierungs-Einträge erhalten. Kein Wildcard-DNS verwenden.

| Name | Typ | Wert |
|---|---|---|
| @ | A | 185.199.108.153 |
| @ | A | 185.199.109.153 |
| @ | A | 185.199.110.153 |
| @ | A | 185.199.111.153 |
| www | CNAME | schwingkreis-leipzig.github.io. |

3. In `astro.config.mjs` den Wert von `site` auf `https://schwingkreis.org` ändern, committen und nach main pushen. Damit stimmen die absoluten Links in den Feeds und auf den Seiten. Bei GitHub Actions genügt die Domain-Einstellung in Pages.
4. Sobald das Zertifikat bereit ist, **Enforce HTTPS** aktivieren. Beide Domainvarianten, eine Terminseite und den Kalender testen. Bei einer bestehenden Website die bisherigen DNS-Werte für eine mögliche Rückkehr notieren.

## 6. Europäisches Hosting als Alternative

Das normale GitHub.com garantiert keine rein europäische Datenhaltung. Falls nur der Webserver in Europa stehen soll, den Inhalt von `dist/` nach jedem Build auf dem EU-Webspace veröffentlichen, einschließlich `_astro/`. Die Domain dort verbinden und `site` wie oben ändern. Den mitgelieferten GitHub-Pages-Workflow vor dem Push entfernen, wenn er ungenutzt bleiben soll. Wenn auch der Quelltext in Europa bleiben muss, ein europäisches Git-Hosting und lokale Bearbeitung verwenden. Die hier beschriebene Pages-CMS-Integration setzt GitHub voraus.

## Dokumentation

[Astro auf GitHub Pages](https://docs.astro.build/en/guides/deploy/github/) · [Pages CMS](https://pagescms.org/docs/quick-start/) · [Domain und DNS](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site) · [Domain verifizieren](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/verifying-your-custom-domain-for-github-pages) · [Geplante Workflows](https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows#schedule)
