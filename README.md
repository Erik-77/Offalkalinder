# Ôffalkalinder voor Home Assistant

Welke container moet vanavond aan de weg? **Ôffalkalinder** toont de volgende inzameling, telt de dagen af en zet alle bekende ophaaldagen in je Home Assistant-agenda. De integratie leest het persoonlijke kalenderabonnement van [offalkalinder.nl](https://offalkalinder.nl/wanneer). Eén abonnement levert **één kalender, elf sensoren en een interactieve dashboardkaart** op.

[Installeren](#installeren) · [Kalender koppelen](#kalender-koppelen) · [Dashboard](#dashboard) · [Herinnering](#herinnering) · [Entiteiten](#entiteiten) · [Problemen oplossen](#problemen-oplossen) · [Versiegeschiedenis](CHANGELOG.md)

![Lichte desktopweergave met de eerstvolgende groene container, een lijst per afvalsoort en de interactieve maandkalender](docs/afbeeldingen/dashboard.png)

*Home Assistant met fictieve ophaaldatums. [Bekijk de compacte kaart in de donkere modus](docs/afbeeldingen/mobiel.png).*

## Past dit bij mijn adres?

Open [Ôffalkalinder → Wanneer](https://offalkalinder.nl/wanneer). Kun je daar voor je adres via **Zet in eigen agenda** een persoonlijke link kopiëren? Dan kun je deze integratie proberen. De kalender is bedoeld voor Noardeast-Fryslân en Dantumadiel. De beschikbare link voor je adres is bepalend voor de werking.

| Onderdeel | Wat je nodig hebt |
| --- | --- |
| Home Assistant | Core 2026.12.0 of hoger. Versie 2.1.0 is getest met 2026.12.4. |
| Installatie | Beheerdersrechten. Voor Marketplace via een eigen repository heb je een GitHub-verbinding nodig. |
| Gegevensbron | Een persoonlijke HTTPS-link van `offalkalinder.nl` en internet voor het ophalen van wijzigingen. |
| Taal | Configuratie en entiteitsnamen in het Nederlands en Engels. De kaart toont Nederlandse tekst en datums. |
| Tijdzone | Controleer de Home Assistant-tijdzone. Voor Nederland is dat `Europe/Amsterdam`. |

Dit is een onafhankelijk hobbyproject. Het wordt niet uitgegeven of ondersteund door de gemeenten, Omrin of het Home Assistant-project. Je hebt geen afval-app, Omrin-account, Afvalbeheer of losse kaartmodule nodig.

## Installeren

**De twee links hebben elk een eigen bestemming.** In Marketplace gebruik je de openbare GitHub-link. In de configuratiewizard gebruik je de persoonlijke kalenderlink. Houd die tweede link privé.

### Via Marketplace

[![Open Ôffalkalinder in de Home Assistant Marketplace](https://my.home-assistant.io/badges/marketplace_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=Erik-77&repository=Offalkalinder&category=integration)

Via de knop open je de repository in je eigen Home Assistant. Je bevestigt de installatie zelf. Je kunt de repository ook handmatig toevoegen.

1. Open **Instellingen → Marketplace → Toevoegen via link** (*Add from link*).
2. Verbind je GitHub-account als Home Assistant daarom vraagt.
3. Plak de onderstaande repositorylink. Kies als type **Integratie** als de keuze verschijnt.

   ```text
   https://github.com/Erik-77/Offalkalinder
   ```

4. Kies **Toevoegen** en open **Ôffalkalinder**. Controleer de bron en versie. Kies **Installeren** en bevestig.
5. Herstart Home Assistant als daarom wordt gevraagd. Ga verder met [Kalender koppelen](#kalender-koppelen). Ververs na het toevoegen van de integratie ook je browser om de kaart te laden.

De repository kan via de link worden toegevoegd zonder dat hij in de algemene zoekresultaten staat. Marketplace installeert de integratie inclusief de kaart. De voorbeelden in deze README kun je daarna zelf aan je dashboard of automatiseringen toevoegen.

### Handmatig installeren

1. Maak een back-up. Open [Releases](https://github.com/Erik-77/Offalkalinder/releases) en download **Source code (zip)** van de gewenste versie. Als er nog geen release is, kun je in GitHub **Code → Download ZIP** gebruiken voor de huidige hoofdbranch.
2. Pak het archief uit. Zoek daarin de map `custom_components/offalkalinder`. Kopieer alleen de map `offalkalinder` met de volledige inhoud naar `custom_components` in de map met `configuration.yaml`. Maak de bovenliggende map zo nodig aan.
3. Controleer het pad. Op Home Assistant OS hoort het manifest op `/config/custom_components/offalkalinder/manifest.json` te staan. In dezelfde map staan onder meer `__init__.py`, `kaart.js` en de map `translations`.
4. Herstart Home Assistant volledig. Ga verder met de configuratie.

## Kalender koppelen

1. Voer op [offalkalinder.nl](https://offalkalinder.nl/wanneer) je postcode, huisnummer en eventuele toevoeging in. Controleer het gevonden adres.
2. Open **Wanneer → Zet in eigen agenda** en kopieer de abonnementslink. Het formaat is `https://offalkalinder.nl/ical/` gevolgd door **precies 16 cijfers**. Behoud eventuele voorloopnullen. Een gedownload ICS-bestand of de link naar de uitlegpagina werkt hier niet.
3. Open na installatie de onderstaande knop, of ga naar **Instellingen → Apparaten en diensten → Integratie toevoegen** en zoek naar **Ôffalkalinder**.

   [![Start de configuratie van Ôffalkalinder](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=offalkalinder)

4. Plak de link in **Persoonlijke kalenderlink** en bevestig. De wizard controleert of er minstens één inzameling voor vandaag of later is. Dezelfde link kun je maar één keer toevoegen.
5. Open **Agenda** en vergelijk de eerstvolgende twee datums met de website. Controleer bij de integratie of **Status** op *Actueel* staat.

**Meerdere adressen** worden ondersteund. Voeg iedere andere link apart toe en controleer per adres de entiteits-ID’s. Maak voor elk adres een kaart met de bijbehorende kalender en sensoren.

## Dashboard

Open een bewerkbaar dashboard, kies **Kaart toevoegen → Handmatig** en plak dit voorbeeld. De integratie laadt de JavaScript-module voor je. Je hoeft geen extra dashboardbron aan te maken.

```yaml
type: custom:offalkalinder-kaart
entity: calendar.afval_kalender
status: sensor.afval_status
update: sensor.afval_laatste_update
```

| Optie | Functie |
| --- | --- |
| `entity` | Verplichte kalender. Hieruit haalt de kaart de afspraken. |
| `status` | Sensor die aangeeft of de planning actueel is of uit de lokale kopie komt. Aanbevolen voor waarschuwingen. |
| `update` | Tijdstempelsensor voor de tekst *Bijgewerkt om …*. |

De voorbeelden gebruiken de Nederlandse standaard-ID’s. Bij een anderstalige installatie, een tweede adres of een bestaande naam kunnen ze afwijken. Controleer de werkelijke ID’s via **Instellingen → Apparaten en diensten → Entiteiten** en pas zo nodig alle drie de regels aan.

### Zo gebruik je de kaart

- Bovenaan zie je **Vandaag**, **Morgen** of **Over … dagen**. Zijn er meerdere ophalingen op dezelfde dag, dan staan de namen samen bovenaan.
- Tik bij **Per afvalsoort** op een regel om naar de eerstvolgende datum van die soort te springen. Alleen soorten met een komende datum verschijnen in deze lijst.
- De maand opent bij de huidige maand. Blader met de pijlen, tik op een datum om de inzamelingen te zien of kies **Vandaag** om terug te springen.
- De kleuren helpen bij het herkennen van de soorten. De blauwe container staat voor papier, de groene voor gft en de grijze voor restafval. Een oranje markering geeft de kerstbomeninzameling aan.

Voor de brede indeling uit de afbeelding maak je een **nieuwe paneelweergave** met één kaart. Vanaf 850 pixels kaartbreedte staan de lijst en de maand naast elkaar. Op smallere schermen staan ze onder elkaar.

| Voorbeeld | Waar plak je de inhoud? |
| --- | --- |
| [Interactieve kaart](voorbeelden/dashboard.yaml) | In de code-editor van één kaart. |
| [Volledige paneelweergave](voorbeelden/weergave.yaml) | In de YAML-editor van één nieuwe weergave. Bewaar bestaande weergaven. |
| [Eenvoudige kaart](voorbeelden/dashboard_basis.yaml) | In de code-editor van één kaart. Gebruikt de standaardkaarten Markdown en Entiteiten. |

## Herinnering

Met [herinnering.yaml](voorbeelden/herinnering.yaml) krijg je om **19.00 uur** één melding in Home Assistant als er morgen iets wordt opgehaald. Als de planning uit de lokale kopie komt, staat daar een waarschuwing bij. De automatisering is optioneel.

1. Open **Instellingen → Automatiseringen en scènes** en maak een lege automatisering.
2. Kies in het menu met de drie puntjes **Bewerken in YAML**. Plak de volledige inhoud van [het voorbeeld](voorbeelden/herinnering.yaml).
3. Controleer de ID’s voor `sensor.afval_morgen` en `sensor.afval_status`. Pas desgewenst `19:00:00` aan en sla op.
4. Controleer op een avond vóór een inzameling of de melding bij **Notificaties** verschijnt.

Voor een **pushmelding op je telefoon** kun je in de visuele editor een meldingsactie van de Home Assistant Companion-app toevoegen. Gebruik bijvoorbeeld de volgende berichttekst. De bestaande actie levert alleen een melding binnen Home Assistant.

```jinja
Morgen wordt het volgende opgehaald: {{ states('sensor.afval_morgen') }}.
{% if not is_state('sensor.afval_status', 'live') %}
Controleer de planning op Ôffalkalinder. De gegevens zijn mogelijk verouderd.
{% endif %}
```

Gebruik je uitsluitend de ingebouwde [Remote Calendar](https://www.home-assistant.io/integrations/remote_calendar/)? Dan is [zonder_bestanden.yaml](voorbeelden/zonder_bestanden.yaml) een afzonderlijk alternatief voor de herinnering. Vervang daarin beide vermeldingen van `calendar.afval` door je kalender-ID. Activeer één van de twee voorbeelden om dubbele meldingen te voorkomen. Alleen Remote Calendar installeren levert de eigen kaart en de elf sensoren niet op.

## Entiteiten

De kalender toont alle ophaaldagen uit de laatst ingelezen planning. De sensoren kijken vanaf vandaag vooruit. Een inzameling blijft de hele ophaaldag meetellen, omdat de bron geen ophaaltijd doorgeeft.

| Entiteits-ID | Waarde |
| --- | --- |
| `calendar.afval_kalender` | Eén dagafspraak per datum en afvalsoort. |
| `sensor.afval_volgende` | Alle afvalsoorten van de eerstvolgende inzameldag. |
| `sensor.afval_datum` | Eerstvolgende inzameldatum. |
| `sensor.afval_dagen` | Dagen tot de inzameling. Vandaag is `0` en morgen is `1`. |
| `sensor.afval_vandaag` | Afvalsoorten voor vandaag, of `Geen` binnen de bekende planning. |
| `sensor.afval_morgen` | Afvalsoorten voor morgen, of `Geen` binnen de bekende planning. |
| `sensor.afval_gft` | Volgende datum voor *Groene container / Biobak*. |
| `sensor.afval_restafval` | Volgende datum voor *Grijze container / Sortibak*. |
| `sensor.afval_papier` | Volgende datum voor *Oud papier*. |
| `sensor.afval_kerstbomen` | Volgende datum voor *Kerstbomeninzameling*, indien gepland. |
| `sensor.afval_status` | Kwaliteit en herkomst van de planning. |
| `sensor.afval_laatste_update` | Tijdstip van de laatste geslaagde synchronisatie. |

Een datumsensor blijft **onbekend** als er voor die soort geen volgende datum is gepubliceerd. Dat is bijvoorbeeld normaal voor kerstbomen buiten het seizoen. Andere titels uit de kalender kunnen wel in de agenda en op de kaart verschijnen zonder een eigen datumsensor.

## Synchronisatie en lokale opslag

De integratie haalt het abonnement op bij het laden en daarna ongeveer elke zes uur. Om middernacht worden de sensoren opnieuw berekend in de tijdzone van Home Assistant. De kaart leest de kalender via Home Assistant. Er is geen constante verbinding met de afvaldienst nodig.

| Status in de interface | Waarde voor automatiseringen | Betekenis |
| --- | --- | --- |
| Actueel | `live` | De laatste synchronisatie is gelukt en er zijn komende datums. |
| Lokale kopie | `cache` | Ophalen is mislukt. Er staan nog komende datums in de laatst bewaarde planning. |
| Lokale kopie verlopen | `expired` | Ook de laatste bewaarde datum is verstreken. Controleer de bron. |
| Geen toekomstige datums | `empty` | In de ingelezen planning zijn geen komende inzamelingen meer. |

Bij de statussensor staan de attributen `uit_cache`, `aantal_ophaalmomenten` en `laatste_ophaaldatum`. Een mislukte synchronisatie verandert de laatste geslaagde update niet. De integratie berekent geen datums buiten de gepubliceerde planning.

De koppeling verwerkt losse afspraken van één hele dag. Geannuleerde afspraken worden overgeslagen en dubbele combinaties van datum en titel worden samengevoegd. Een volledig lege download zonder afspraken, een onleesbaar bestand of een niet-ondersteund formaat zoals een herhaalregel kan leiden tot gebruik van de lokale kopie.

## Bijwerken en verwijderen

- **Marketplace** biedt beschikbare updates aan onder **Instellingen → Updates**. Laat de GitHub-verbinding actief voor updates van een handmatig toegevoegde repository. Volg na installatie de aanwijzingen voor een herstart.
- **Handmatige installatie** vraagt om een nieuwe kopie van de map `custom_components/offalkalinder`. Maak eerst een back-up. Werk de map als geheel bij, herstart Home Assistant en vernieuw de browser.
- **Van 2.0 naar 2.1** behoud je de bestaande configuratie. Vervang de oude dashboardkaart door [het nieuwe voorbeeld](voorbeelden/dashboard.yaml). De versie uit 2.0 blijft beschikbaar als [basiskaart](voorbeelden/dashboard_basis.yaml).
- **Verwijderen** begint bij de kaart en eventuele automatiseringen. Verwijder daarna het abonnement onder **Apparaten en diensten**. Dit wist de lokale kalenderkopie van dat abonnement. Verwijder desgewenst vervolgens de integratiebestanden via Marketplace of de handmatig geplaatste map. Herstart Home Assistant.

## Problemen oplossen

| Wat zie je? | Wat kun je controleren? |
| --- | --- |
| Ôffalkalinder verschijnt niet in Marketplace | Gebruik **Toevoegen via link**, kies **Integratie** en controleer je GitHub-verbinding. |
| De configuratiewizard ontbreekt | Controleer de Core-versie en of de installatie voltooid is. Herstart Home Assistant en vernieuw de browser. |
| Ongeldige link | Kopieer opnieuw de HTTPS-abonnementslink. Het adres moet eindigen op 16 cijfers, zonder extra parameters of een slash. |
| Geen toekomstige ophaalmomenten | Kijk of de website voor je adres al een volgende datum toont. De eerste configuratie vereist minstens één bruikbare afspraak. |
| `Custom element doesn't exist: offalkalinder-kaart` | Controleer of de integratie geladen is en `kaart.js` naast `manifest.json` staat. Herstart, druk op Ctrl+F5 of open de app opnieuw. |
| De agenda werkt, maar de kaart is leeg | Controleer de kalender-ID bij `entity`. Gebruik de ID van hetzelfde adres als bij `status` en `update`. |
| Datums lijken één dag verschoven | Controleer de tijdzone van Home Assistant en vergelijk de datum in de agenda met de bron. |
| De lijst blijft op een oude planning staan | Bekijk de statussensor en de laatste update. Herlaad de integratie en controleer de internetverbinding en Ôffalkalinder. |

## Privacy en hulp

Home Assistant bewaart de persoonlijke URL in de configuratie. De lokale kalenderkopie bevat de datums, titels en het tijdstip van de laatste geslaagde synchronisatie. Back-ups kunnen deze informatie bevatten. De integratie gebruikt de link voor verzoeken aan `offalkalinder.nl`. De dashboardkaart leest de gegevens binnen Home Assistant.

**Houd je kalenderlink privé.** Plaats geen adresgegevens, abonnementen, ICS-bestanden, volledige logboeken of back-ups in een openbaar issue. Verwijder ook herkenbare afspraken en namen uit screenshots.

Heb je een reproduceerbaar probleem? [Bekijk bestaande meldingen of open een issue](https://github.com/Erik-77/Offalkalinder/issues). Vermeld de versies van Home Assistant en Ôffalkalinder, de installatiemethode, de stappen en wat je verwachtte. Gebruik bij voorkeur fictieve datums.

## Projectinformatie

- [Wijzigingen per versie](CHANGELOG.md) en [GitHub-releases](https://github.com/Erik-77/Offalkalinder/releases)
- [Handleiding voor beheerders en ontwikkelaars](docs/PUBLICEREN.md) met de mappenstructuur, tests en publicatiestappen
- [Uitleg van Ôffalkalinder over abonnementen](https://offalkalinder.nl/kalender-in-eigen-agenda) en [Home Assistant Marketplace](https://www.home-assistant.io/integrations/marketplace/)

De integratie en de kaart zijn getest in een afzonderlijke Home Assistant Core 2026.12.4-omgeving. De installatie via een gepubliceerde GitHub-release en het gebruik op fysieke Home Assistant Green-hardware zijn nog niet geverifieerd.
