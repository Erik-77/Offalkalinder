# Ôffalkalinder publiceren op GitHub

Deze handleiding is voor de beheerder van **Erik-77/Offalkalinder**. Wil je alleen de integratie installeren? Ga dan naar [de README](../README.md#installeren).

Het pakket bevat de volledige broncode, documentatie en voorbeelden voor versie **2.1.0**. De dashboardkaart reist mee met de integratie. Je beheert dus één repository en één release per versie.

## 1. Maak de repository aan

1. Open [github.com/new](https://github.com/new) en selecteer **Erik-77** als eigenaar.
2. Gebruik de naam **Offalkalinder** zonder accent. Kies **Public** om installatie via de eigen GitHub-link in Marketplace mogelijk te maken.
3. Gebruik bijvoorbeeld deze beschrijving.

   ```text
   Afvalkalender voor Home Assistant met een interactieve dashboardkaart, elf sensoren en herinneringen voor gebruikers van offalkalinder.nl.
   ```

4. Laat het aanmaken van een README en een .gitignore uit. Beide zitten al in het pakket. Er is geen licentie voor je gekozen. Bepaal zelf of en onder welke licentie je de code wilt aanbieden.
5. Kies **Create repository**. Bestaat de repository al? Controleer de bestaande bestanden en werk bij voorkeur op een aparte branch als daar al werk in staat.

**Optionele onderwerpen** voor het veld *Topics* op GitHub zijn `home-assistant`, `home-assistant-custom-component`, `afvalkalender`, `offalkalinder`, `icalendar` en `friesland`.

## 2. Upload de uitgepakte inhoud

1. Kies in Windows Verkenner **Alles uitpakken**. Open de uitgepakte map totdat je `README.md` en `hacs.json` rechtstreeks ziet.
2. Open de lege repository op GitHub en klik op **uploading an existing file**. Bij een bestaande repository vind je **Add file → Upload files** boven de bestandenlijst.
3. Selecteer in Verkenner de inhoud van de map. Sleep de bestanden en submappen samen naar de uploadpagina. De oorspronkelijke ZIP hoeft niet mee.
4. Controleer de paden in het overzicht vóór je de wijzigingen opslaat. Het bestand `custom_components/offalkalinder/manifest.json` moet precies op dat pad staan. Een extra hoofdmap boven `custom_components` verhindert herkenning door Marketplace.
5. Gebruik bijvoorbeeld `Ôffalkalinder 2.1.0 voor Home Assistant` als commitbericht en kies **Commit changes**. Zorg dat de bestanden op de standaardbranch staan voordat je een release maakt.

Controleer na de upload ook de bestanden met een punt aan het begin. Sommige uploadmethodes slaan ze over. Ontbreken ze, gebruik dan GitHub Desktop of **Add file → Create new file** met het volledige relatieve pad. De puntbestanden ondersteunen de ontwikkeling en het melden van fouten. Ze zijn geen onderdeel van de geïnstalleerde integratie.

| Pad in de repository | Functie |
| --- | --- |
| `README.md` | Hoofdpagina, installatiestappen en configuratievoorbeelden |
| `hacs.json` | Naam, land en minimale Home Assistant-versie voor de distributie |
| `custom_components/offalkalinder/` | Alles wat Marketplace installeert, inclusief `kaart.js` en vertalingen |
| `docs/afbeeldingen/` | Schermafbeeldingen met fictieve ophaaldatums |
| `docs/PUBLICEREN.md` | Deze beheerdershandleiding |
| `voorbeelden/` | Kopieerbare YAML voor kaarten, weergave en automatiseringen |
| `tests/` | Tests met fictieve gegevens |
| `CHANGELOG.md` | Wijzigingen per versie |
| `.github/ISSUE_TEMPLATE/foutmelding.yml` | Nederlandstalig formulier voor foutmeldingen |
| `.gitignore` | Uitsluitingen voor lokaal Git-gebruik |

**Privacycontrole.** Upload alleen het meegeleverde project. Houd je persoonlijke kalenderlink, bestanden uit `.storage`, Home Assistant-back-ups, logboeken en persoonlijke screenshots buiten de repository. De meegeleverde .gitignore controleert geen uploads via de website. Controleer daarom zelf de bestandenlijst. De twee meegeleverde screenshots gebruiken fictieve gegevens.

## 3. Controleer de openbare pagina

- Open [de repository](https://github.com/Erik-77/Offalkalinder) in een privévenster zonder GitHub-aanmelding. Bekijk de README, de afbeelding, de link naar de mobiele weergave en een YAML-voorbeeld.
- Controleer of **Issues** is ingeschakeld. De link voor foutmeldingen in het manifest verwijst naar [GitHub Issues](https://github.com/Erik-77/Offalkalinder/issues).
- Controleer de eerste regels van [manifest.json](../custom_components/offalkalinder/manifest.json). Het domein is `offalkalinder`, de beheerder is `@Erik-77` en de versie is `2.1.0`.
- De repositoryknop in de README opent Marketplace. De tweede knop start de configuratie van een al geïnstalleerde integratie.

## 4. Publiceer release 2.1.0

Open **Releases → Create a new release** of **Draft a new release**. Gebruik [de pagina voor een nieuwe release](https://github.com/Erik-77/Offalkalinder/releases/new) als je al bij GitHub bent aangemeld.

| Veld | Invulling |
| --- | --- |
| Tag | `2.1.0`, exact zoals in het manifest |
| Target | De branch of commit met de gecontroleerde bestanden |
| Titel | `Ôffalkalinder 2.1.0 – Interactieve afvalkalender` |
| Release notes | Onderstaande tekst of de betreffende sectie van [CHANGELOG.md](../CHANGELOG.md) |
| Pre-release | Uit voor een stabiele versie |
| Latest | Aan voor de nieuwste stabiele versie |

Voorbeeldtekst om te plakken in de beschrijving van de release:

```markdown
## Ôffalkalinder 2.1.0

Gebruik je 2.0? Behoud de bestaande configuratie. Werk de integratie bij, herstart Home Assistant en vernieuw de browser. Vervang de oude dashboardkaart door het voorbeeld in de README.

- Interactieve maandkalender met gekleurde containers en Nederlandse datums.
- Aftelling per afvalsoort en details per inzameldag.
- Brede en compacte indeling met ondersteuning voor de donkere modus.
- Eén kalender, elf sensoren en een lokale kopie van de planning.

Vereist Home Assistant Core 2026.12.0 of hoger en een persoonlijk abonnement van offalkalinder.nl.
```

Kies **Publish release**. De standaardstructuur in deze repository gebruikt het bronarchief dat GitHub aanmaakt. Laat het veld voor bijlagen leeg. De ZIP die je voor de eerste upload hebt uitgepakt is een projectpakket en bevat ook documentatie. Marketplace haalt alleen de integratiemap uit de repository.

Zonder gepubliceerde release gebruikt Marketplace de laatste commit van de standaardbranch. Alleen een tag aanmaken geeft gebruikers nog geen releaseversie.

## 5. Test de installatie via de openbare link

Test bij voorkeur in een aparte Home Assistant-installatie met een actuele back-up. Zo blijft de bestaande configuratie op je Green ongemoeid.

1. Open **Instellingen → Marketplace → Toevoegen via link** en verbind GitHub als dat wordt gevraagd.
2. Plak `https://github.com/Erik-77/Offalkalinder`. Kies zo nodig **Integratie**.
3. Controleer de naam, bron en versie. Installeer en volg eventuele instructies voor een herstart.
4. Voeg **Ôffalkalinder** toe onder **Apparaten en diensten**. Vul de persoonlijke link uitsluitend in de wizard in.
5. Controleer de kalender, alle elf sensoren en het weergegeven tijdstip van de laatste update. Vergelijk twee ophaalmomenten met de bron.
6. Voeg [de dashboardkaart](../voorbeelden/dashboard.yaml) toe. Probeer de maandpijlen, een ophaaldag en **Vandaag**. Controleer op een smal scherm of de maand onder de lijst komt.
7. Test de [optionele herinnering](../voorbeelden/herinnering.yaml) op een dag dat er morgen een inzameling is. Controleer ook een dag zonder inzameling. Houd rekening met bestaande automatiseringen.
8. Test beide knoppen uit de README en pas na een geslaagde test de vermelding van het testbereik in de README aan.

Via een openbare link kunnen gebruikers deze repository zelf toevoegen. Opname in de algemene zoekcatalogus is een apart proces. Zie [Get into the catalog](https://contributors.home-assistant.io/marketplace/guides/catalog/).

## 6. Wijzigingen controleren

De volgende PowerShell-commando’s zijn optioneel en bedoeld voor ontwikkelaars. Voer ze vanuit de hoofdmap van de uitgepakte broncode uit. Voor de kaarttests volstaat Node.js met Nederlandse datumondersteuning.

```powershell
node --check custom_components/offalkalinder/kaart.js
node tests/test_kaart.cjs
```

Voor de Python-tests is een ontwikkelomgeving met Home Assistant Core en de bibliotheek `ical` nodig. De geteste combinatie is Python 3.14.2, Home Assistant Core 2026.12.4 en `ical==14.3.1`. Gebruik daarvoor een afzonderlijke ontwikkelomgeving, bijvoorbeeld onder Linux of WSL. De tests gebruiken fictieve agenda-afspraken.

```bash
python -m unittest discover -s tests -v
```

## 7. Volgende versies

- Pas de versienummering in `custom_components/offalkalinder/manifest.json` aan. Behoud het domein en de unieke entiteits-ID’s bij compatibele updates.
- Verander bij een gewijzigde kaart ook de versie in de module-URL in `__init__.py` en de versievermelding in `kaart.js`. Daarmee krijgen browsers een nieuw pad voor de kaart.
- Werk zo nodig de minimumversie in `hacs.json` bij. Houd de README, voorbeelden en versiegeschiedenis gelijk aan de code.
- Controleer vóór publicatie de tests en de bestandenlijst. Publiceer een nieuwe release met een nieuwe, overeenkomende tag. Laat eerdere versies beschikbaar.
- Bij een verhuizing van de repository moeten ook de eigenaar, documentatie- en issuelinks in het manifest en de GitHub-links in de documentatie worden aangepast.

## Officiële documentatie

- [Bestanden en mappen uploaden op GitHub](https://docs.github.com/en/repositories/working-with-files/managing-files/adding-a-file-to-a-repository)
- [Releases beheren op GitHub](https://docs.github.com/en/repositories/releasing-projects-on-github/managing-releases-in-a-repository)
- [Integraties publiceren in Marketplace](https://contributors.home-assistant.io/marketplace/guides/integrations/)
- [Repositorystructuur](https://contributors.home-assistant.io/marketplace/reference/repository-structure/) en [hacs.json](https://contributors.home-assistant.io/marketplace/reference/hacs-json/)
- [Releases en updates in Marketplace](https://contributors.home-assistant.io/marketplace/guides/releases/)
