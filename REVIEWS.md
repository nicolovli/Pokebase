# Review Summary: IT2810-H25-T01

_Generated on 2025-10-14_

---

## REST API

**Feilhåndtering og mer informative feilmeldinger**

Feilhåndteringen i API-laget fungerer på et grunnleggende nivå (for eksempel bruk av response.ok), men flere anmeldere påpeker at den kunne vært mer robust og gi mer informative meldinger ved nettverksfeil eller uventede responser. Dette gjelder hovedsakelig i src/api/pokeApi.ts der fetch-kallene håndteres, og svake feilmeldinger kan gjøre det vanskeligere å forstå og håndtere feil for både utviklere og sluttbrukere. Ved å fange opp nettverksfeil eksplisitt, gi tydeligere feilmeldinger og eventuelt logge detaljer, vil brukeropplevelsen og feilsøking forbedres. Å legge til standardiserte feilmeldinger og eventuelt retry-logikk vil også gjøre applikasjonen mer robust ved ustabile nettverk.

Reviewer(s): [Felix8](#rest-api-felix8), [West19](#rest-api-west19)

**Bedre utnyttelse av TanStack Query (caching, retries og kansellering)**

Gruppen bruker allerede TanStack Query for henting og caching, men det er forslag om å utnytte flere av bibliotekets funksjoner for en mer helhetlig løsning, spesielt når det gjelder caching-strategier, retries og kansellering av forespørsler. Dette gjelder hvordan søk, type-filtrering og detaljvisning konfigureres, og forbedringer her kan redusere unødvendige kall og håndtere avbrutte eller mislykkede forespørsler mer elegant. Ved å justere cacheTime/staleTime, legge til intelligente retry-regler og utnytte kanselleringsmuligheter kan responsiviteten og påliteligheten øke ytterligere. Slike endringer vil bygge videre på den gode grunnstrukturen dere allerede har og gi mer konsistent oppførsel under varierende nettverksforhold.

Reviewer(s): [Zander12](#rest-api-zander12)

**Sentralisere fetch-logikk for mindre duplikasjon**

Det foreslås å introdusere en felles apifetch.ts som håndterer selve fetch-logikken, slik at pokeApi.ts kan bruke denne i stedet for å gjenta lignende fetch-kode flere steder. Dette ville gjøre src/api/pokeApi.ts ryddigere og enklere å vedlikeholde, særlig hvis flere endepunkter eller felles innstillinger (headers, timeouts, error parsing) legges til senere. For et lite prosjekt fungerer dagens løsning greit, men en sentralisert fetch-funksjon vil redusere duplikasjon og gjøre det enklere å implementere forbedringer som standard feilhåndtering eller retry-policy på ett sted. Å lage en slik wrapper vil også gjøre testing enklere ved å kunne mocke én felles fetch-funksjon.

Reviewer(s): [Alice7](#rest-api-alice7)

---

## HTML, CSS, Typescript

**Tilgjengelighet og ARIA‑konsistens**

Prosjektet viser god bruk av semantiske HTML‑elementer og ARIA der det er hensiktsmessig, men det finnes likevel enkelte komponenter som mangler ARIA‑attributter. Flere gjennomganger nevner god tilgjengelighet generelt (beskrivende tags og aria‑labels på mange komponenter), mens enkelte komponenter som BackButton er pekt ut som eksempler hvor ekstra ARIA‑attributter kunne styrket tilgjengeligheten. Ujevn bruk av ARIA kan føre til inkonsistent brukeropplevelse for skjermlesere og andre hjelpemidler, og det er derfor lurt å gå gjennom komponentene og legge til nødvendige ARIA‑attributter der de mangler. En kort tilgjengelighetsrevisjon og enhetstester for skjermlesere vil hjelpe med å identifisere og fikse disse hullene.

Reviewer(s): [Rosa](#html--css--typescript-rosa), [Zander12](#html--css--typescript-zander12), [Harper](#html--css--typescript-harper), [West19](#html--css--typescript-west19)

**CSS‑konsistens (enheter og variabler)**

Det brukes moderne CSS‑teknikker som flexbox, grid og media queries, og noen filer benytter også CSS‑variabler, men det er rapportert inkonsistens i valg av enheter (rem vs px) og i hvor konsekvent variabler er tatt i bruk. Ujevn bruk av enheter og variabler kan gjøre vedlikehold og skalering vanskeligere, særlig når flere utviklere endrer layout eller typografi. For å redusere teknisk gjeld og gjøre styling mer forutsigbar anbefales en konsistent stilguide for CSS, for eksempel å standardisere på rem for typografi og å adoptere CSS‑variabler der det gir gjenbruk og enklere tematisering. En enkel linting‑regel eller en kort stilguide i repoet vil bidra til konsekvens.

Reviewer(s): [Felix8](#html--css--typescript-felix8), [Harper](#html--css--typescript-harper)

**TypeScript‑abstraksjoner og plassering av datahenting**

TypeScript‑koden er generelt ryddig og godt typed, men det er bekymring knyttet til enkelte abstraksjoner og hvor data hentes. En reviewer peker på at useSessionStorage‑hooken virker overkomplisert og vanskelig å få overblikk over, og at noen API‑kall gjøres i list container‑komponenter i stedet for på sidene, noe som kan blande ansvar mellom innkapsling og datahenting. Slike arkitekturvalg kan gjøre komponenter tyngre å teste og gjenbruke, og kan føre til at dataflyten blir mindre tydelig for nye utviklere. En løsning er å forenkle sessionStorage‑abstraksjonen (eller dokumentere dens formål tydelig) og flytte datahenting opp til side‑nivå eller egne hooks/queries, slik at containerkomponenter kun mottar og viser data.

Reviewer(s): [Harper](#html--css--typescript-harper)

**Mangler kommentarer og dokumentasjon i koden**

Koden er godt strukturert og typed, men det savnes flere forklarende kommentarer og noe dokumentasjon som kan gjøre samarbeid enklere. Uten tilstrekkelige kommentarer kan nye utviklere eller bidragsytere bruke lengre tid på å forstå intensjonen bak visse komponenter og hooks, spesielt for abstrakte løsninger. Enkel forbedring som å legge inn korte forklarende kommentarer ved ikke‑selvforklarende hooks, komponenter eller komplekse logikkstykker, samt en kort README‑seksjon for viktige interne hooks, vil øke lesbarheten og redusere onboarding‑kostnaden. Det vil også gjøre vedlikehold og code review prosessen mer effektiv.

Reviewer(s): [Rosa](#html--css--typescript-rosa)

**Feil ved oppdatering på Pokémon‑side (refresh‑crash)**

Det er rapportert en konkret bug: når man er inne på en Pokémon‑side og trykker refresh, kommer det opp en feilmelding og siden krasjer. Denne typen runtime‑feil påvirker brukbarheten direkte og kan hindre brukere fra å navigere eller dele linker til individuelle sider. For å rette dette bør dere reprodusere feilen lokalt, sjekke hvordan routing og data‑henting håndteres ved initial last (særlig ved reload) og sikre at alle asynkrone kall og avhengigheter håndteres robust (f.eks. med React Query‑feilhåndtering eller sikrere nullsjekker). Å legge til en fallback‑tilstand og bedre feilmeldinger vil også forbedre brukeropplevelsen mens feilen rettes.

Reviewer(s): [Rosa](#html--css--typescript-rosa)

---

## Dokumentasjon

**Manglende oppstart- og installasjonsinstruksjoner**

README-filen mangler en tydelig "Kom i gang"-seksjon som beskriver hvordan man installerer og starter prosjektet, inkludert hvilke dependencies som kreves og konkrete oppstartskommander. Dette gjelder spesielt for nye utviklere eller brukere som vil kjøre applikasjonen lokalt, og uten slik veiledning kan det være vanskelig å komme i gang raskt. Flere anmeldere foreslår at dokumentasjonen utvides med en enkel og trinnvis installasjonsguide og en egen del for oppsett. Å legge inn eksempler på kommandoer, nødvendige versjoner og eventuelle miljøvariabler vil gjøre prosjektet mer tilgjengelig og redusere spørsmål ved oppstart.

Reviewer(s): [Felix8](#dokumentasjon-felix8), [Rosa](#dokumentasjon-rosa), [Zander12](#dokumentasjon-zander12)

**Manglende innholdsfortegnelse i README**

Dersom README-en vokser med mer informasjon kan det bli tungt å navigere uten en innholdsfortegnelse, og en klikbar TOC ville gjort det enklere å hoppe til relevante seksjoner. Dette ble påpekt som en naturlig forbedring når flere detaljer legges til i dokumentasjonen. En synlig, lenkbar innholdsfortegnelse øker lesbarheten og hjelper brukere og utviklere å finne nødvendig informasjon raskere. Det er enkelt å implementere i Markdown ved bruk av interne lenker til seksjonsoverskrifter.

Reviewer(s): [Diana](#dokumentasjon-diana)

**Manglende oppsummering av manuell testing for responsivt design**

Det finnes god beskriving av funksjonalitet og testing generelt, men dokumentasjonen mangler en kort oppsummering av manuell testing av responsivt design som viser hvordan applikasjonen fungerer på ulike skjermstørrelser. Uten en slik oppsummering er det vanskelig for lesere å vurdere om mobil- og nettbrettopplevelsen er verifisert mot reell brukeropplevelse. Anbefalingen er å legge inn en kort seksjon som beskriver hvilke enheter og verktøy som ble brukt, hvilke scenarier som ble testet, og eventuelle funn eller begrensninger. Dette vil gi bedre innsikt i brukeropplevelsen på tvers av enheter.

Reviewer(s): [West19](#dokumentasjon-west19)

**Uklart hvor API-kall foregår**

Det er uklart for noen gjennomgangere hvor i koden eller i arkitekturen API-kallene skjer, noe som gjør det vanskelig å forstå integrasjonspunktene og dataflyten i applikasjonen. Manglende spesifisering av dette i README eller en arkitekturoversikt kan hindre raske code reviews og videreutvikling. En kort beskrivelse i dokumentasjonen som peker til filer, komponenter eller endepunkter hvor API-kall håndteres vil gjøre det enklere for andre utviklere å navigere koden. Å inkludere eksempel-API-kall og hvilke deler av applikasjonen som gjør dem vil øke forståelsen og vedlikeholdbarheten.

Reviewer(s): [Harper](#dokumentasjon-harper)

---

## Responsivt design

**Mangler hopp-knapp for side-navigasjon**

Nettsiden kan bli tung å navigere når det blir mange sider å scrolle mellom, spesielt på mobil hvor man må bla mye for å komme til begynnelsen eller slutten. Dette gjør at brukeren bruker mer tid enn nødvendig på å finne innholdet og reduserer effektiviteten i bruk av applikasjonen. Anbefalingen er å legge inn en knapp eller lenke som hopper direkte til side 1 eller siste side, eventuelt sideindikatorer eller hurtigvalg for å gjøre navigasjonen raskere og mer brukervennlig. En slik løsning vil gi flere navigasjonsmuligheter enn kun scrolling og forbedre brukeropplevelsen betydelig.

Reviewer(s): [Rosa](#responsivt-design-rosa)

**Ujevn justering ved vindusstørrelses-endring**

Når man justerer størrelsen på nettleserfanen merker brukeren at antallet bokser som vises kan oppføre seg litt "glitchy" før layouten stabiliserer seg, noe Rosa observerte. Dette kan oppleves som visuelt ubehagelig og gi inntrykk av at responsiviteten ikke er helt robust ved dynamiske endringer i vindusstørrelse. Forbedring kan oppnås ved å sikre jevnere beregning ved endring av bredden, for eksempel ved bedre bruk av CSS-funksjoner, finjustering av breakpoints eller ved å debouncere resize-hendelser slik at layouten oppdateres færre, mer stabile ganger. Å teste og finjustere overgangene mellom kolonneantall vil redusere "glitch" og gi en jevnere opplevelse.

Reviewer(s): [Rosa](#responsivt-design-rosa)

**Popup for filtrering mangler litt padding i bunnen**

Filtrerings-popupen som vises ved smalere skjermbredder har god funksjonalitet, men mangler litt padding i bunnen ifølge West19, noe som gir et trangere og mindre polert visuelt uttrykk. Dette påvirker ikke funksjonaliteten direkte, men svekker det visuelle helhetsinntrykket og kan gjøre elementer vanskeligere å lese eller trykke på nær kanten. Løsningen er å legge til passende bottom-padding eller margin i popupens CSS, samt å gjennomgå innvendig spacing for å sikre konsekvent og brukervennlig avstand mellom elementer. Små justeringer i styling vil gjøre popupen mer estetisk og brukervennlig uten store endringer i logikken.

Reviewer(s): [West19](#responsivt-design-west19)

---

## Utforming og stiling

**Manglende Pokémon-bilder og manglende fallback/hover-respons**

Noen Pokémon-bilder er utilgjengelige, noe som opptrer der enkelte kort eller sider prøver å laste inn bilder som mangler. Dette kan få brukeren til å tro at siden ikke laster eller at det er en feil på deres enhet, og svekker tilliten til applikasjonen. Det ble foreslått å legge inn et generisk "not available"-bilde som fallback slik at det alltid vises noe, og å implementere en responsiv tilbakemelding ved hover over Pokémon på samme måte som for kategoriene for å gjøre manglende innhold tydeligere. En slik løsning vil forbedre brukeropplevelsen og gjøre feilsituasjoner enklere å forstå for brukeren.

Reviewer(s): [Rosa](#utforming-og-stiling-rosa)

**Duplikat tittel på mobil**

På mobil vises tittelen "Pokebase" to ganger, noe som ble opplevd som overflødig og visuelt unødvendig. Dette skjer i mobilvisningen og skaper litt unødvendig støy i toppen av siden, selv om øvrig styling og bakgrunn ble rost. En enkel løsning er å fjerne den doble tittelen eller skjule den ene versjonen i mobilformat, slik at layouten fremstår mer ryddig og profesjonell. Dette vil gi et renere førsteinntrykk uten å endre de godt likte designelementene.

Reviewer(s): [Alice7](#utforming-og-stiling-alice7)

**Type-filter vanskelig å lese på PC**

På PC-visning kan type-filterene bli vanskelige å lese fordi de er gjennomsiktige mot en grå bakgrunn, spesielt typen "Normal" som til tider blir nesten skjult. Dette påvirker brukervennligheten ved at brukeren kan slite med å se og aktivere riktige filtere, og svekker tydeligheten i grensesnittet. Forbedringer kan være å øke kontrasten ved å fjerne eller redusere gjennomsiktigheten, legge til en tydelig kant, eller justere bakgrunnsfargen slik at tekst og knapprekkefølge blir lettere å avlese. Små justeringer i farge og kontrast vil gjøre filterne langt mer tilgjengelige på stor skjerm.

Reviewer(s): [Harper](#utforming-og-stiling-harper)

**Design virker hentet fra eksisterende PokeDex**

Det framgår av dokumentasjonen og ble påpekt at stilingen er hentet fra et PokeDex-design av Ray, noe som gjør at designen oppleves mindre original. Dette gjelder den overordnede estetiske retningen og påvirker hvordan prosjektet oppfattes kreativt, siden det kan gi inntrykk av at lite egenutvikling er gjort. Anbefalingen var å utvikle et eget design basert på egne valg og idéer dersom målet er å vise originalitet og kreativ innsats. Å iterere videre på unike visuelle elementer og typografi vil gi prosjektet et sterkere, mer selvstendig uttrykk.

Reviewer(s): [Diana](#utforming-og-stiling-diana)

---

## Web storage API

**Uavklart lagring av favoritter (localStorage vs sessionStorage)**

Flere reviewers gir motstridende beskrivelser av hvor favorittene blir lagret: Felix8 skriver at sessionStorage brukes for favoritter og foreslår å bruke localStorage for å gjøre dem permanente, mens Diana, Rosa, Zander12 og West19 uttrykkelig påpeker at favoritter ligger i localStorage (f.eks. favorites.ts) og at dette er riktig valg for vedvarende data. Denne uklarheten kan skape forvirring om persistens og forventet oppførsel — for eksempel om favoritter bevares ved lukking av nettleseren eller ikke — og kan føre til feilantakelser hos brukere eller utviklere. For å unngå misforståelser bør dere verifisere aktuell implementasjon, sikre at favoritter faktisk bruker localStorage hvis de skal være permanente, og tydelig dokumentere eller justere koden slik at observasjoner og implementasjon stemmer overens.

Reviewer(s): [Felix8](#web-storage-api-felix8), [Diana](#web-storage-api-diana), [Rosa](#web-storage-api-rosa), [Zander12](#web-storage-api-zander12), [West19](#web-storage-api-west19)

**Utvidelse av hva som lagres i nettleserlagring**

Noen reviewers foreslår å lagre flere typer brukerdata i nettleserlagring for å forbedre brukeropplevelsen: Felix8 nevner at localStorage eller sessionStorage kan brukes for siste søk, filtervalg eller visningsinnstillinger, mens Rosa foreslår å bruke sessionStorage til å lagre søkehistorikk i løpet av samme økt. Å huske slike valg og historikk kan gjøre applikasjonen mer brukervennlig ved reload eller ved navigasjon innen en økt, og gjøre opplevelsen mer forutsigbar. Dere bør ta stilling til hvilke data som skal være øyeblikkelige og fane‑spesifikke (sessionStorage) kontra hvilke som skal være permanente mellom økter (localStorage), og implementere lagring av siste søk, filtre, visningsvalg eller søkehistorikk der det gir mest verdi.

Reviewer(s): [Felix8](#web-storage-api-felix8), [Rosa](#web-storage-api-rosa)

**Tidligere kritikk av implementasjonen av sessionStorage**

Harper påpeker at kravene er dekket, men viser til at det tidligere er gitt kritikk av hvordan sessionStorage er implementert og anbefaler en gjennomgang av disse kommentarene. Dette gjelder implementasjonen av sessionStorage-bruken (blant annet useSessionStorage-hooken) og kan påvirke pålitelighet eller forventet oppførsel i en fane hvis det finnes feil eller suboptimal logikk. For å sikre at sessionStorage fungerer som tiltenkt bør dere gå tilbake til de tidligere kommentarene, revidere implementasjonen av hooken og rette eventuelle problemer eller uklarheter som ble nevnt tidligere.

Reviewer(s): [Harper](#web-storage-api-harper)

---

## Bruk av git

**Utdypende og mer spissede issue-beskrivelser**

Flere vurderere påpeker at enkelte issues kunne vært mer utfyllende eller mer spissede for å redusere volumet og øke klarheten i oppgavedelingen. Alice7 nevnte at beskrivelser kunne vært mer utfyllende, og Felix8 foreslo å spisse enkelte issues for å redusere antall og gjøre dem mer målbare. Når issues er for generelle kan det føre til uklarheter om hva som skal gjøres og gjøre arbeidsfordeling og oppfølging mindre effektiv. Forbedringer kan være å legge til mer kontekst og akseptansekriterier i hvert issue og bryte opp brede oppgaver i mindre, konkrete oppgaver.

Reviewer(s): [Alice7](#bruk-av-git-alice7), [Felix8](#bruk-av-git-felix8)

**Konsistent bruk av labels og prioriteringsgrad**

Noen vurderere foreslår en mer konsekvent og aktiv bruk av labels, særlig for å synliggjøre hva hvert issue handler om og hvor kritisk det er. Alice7 anbefalte at hvert issue bør ha beskrivende labels og en grad for kritikalitet, og Rosa påpekte at enkelte issues mangler labels. Ufullstendig eller inkonsekvent merking kan gjøre prioritering og samarbeid mindre effektivt og gjøre det vanskeligere å raskt vurdere hva som haster. Tiltak kan være å standardisere label-settet, sikre at nye issues alltid får relevante labels, og bruke en tydelig "priority"-grad for kritikalitet.

Reviewer(s): [Alice7](#bruk-av-git-alice7), [Rosa](#bruk-av-git-rosa)

**Manglende tildeling av ansvarlige på noen issues**

Det ble observert at enkelte issues ikke er tildelt en ansvarlig person, noe som kan skape uklarhet i oppfølging. Rosa bemerket at noen issues ikke hadde noen assignee ved gjennomgang av commit-historikken og PR-ene. Når eierskap mangler kan det føre til forsinkelser i arbeid, uklare ansvarsforhold og at viktige oppgaver blir oversett. For å rette opp dette kan gruppen innføre en rutine der alle nye issues tildeles en ansvarlig umiddelbart, eller bruke automatisering/regler for å tildele eierskap basert på label eller komponent.

Reviewer(s): [Rosa](#bruk-av-git-rosa)

---

## Utforming og interaksjon

**Manglende tom‑tilstand og irrelevante kategorier**

Når man trykker på "Sort by favorite" uten å ha lagt til noe favoritter, vises bare en tom side uten forklaring, noe som kan forvirre brukere og gi inntrykk av feil i applikasjonen. Dette skjer på favorittvisningen og gjør det uklart hvordan man legger til favoritter eller hvorfor innhold mangler. Forslaget fra gjennomgangen er å vise en tydelig melding som forklarer at ingen favoritter er lagt til og hvordan man kan legge til dem (for eksempel ved å trykke på hjerteknappen), samt å fjerne eller skjule kategorier som ikke har noen Pokémon tilknyttet (for eksempel "Stellar" og "Unknown"). Å legge inn slike tom‑tilstands‑meldinger og rydde opp i ubrukte kategorier vil forbedre brukeropplevelsen og redusere forvirring.

Reviewer(s): [Rosa](#utforming-og-interaksjon-rosa)

---

**Mulighet for å velge flere enn to typer i filteret**

Typefilteret tillater for tiden at brukeren velger mer enn to typer, selv om en Pokémon maksimalt kan ha to typer, noe som gir urealistiske filterkombinasjoner og kan føre til tomme eller misvisende resultater. Dette oppføres i filtreringsdelen av applikasjonen og påvirker nøyaktigheten og troverdigheten til søk/filtrering. En enkel løsning som ble foreslått er å begrense antall valgte typer til maksimum to eller gi en klar advarsel/validering når brukeren forsøker å velge flere enn det som er gyldig. Å implementere en slik begrensning vil gjøre filtreringslogikken mer konsistent med Pokémon‑dataene og forbedre treffkvaliteten.

Reviewer(s): [Zander12](#utforming-og-interaksjon-zander12)

---

**Ingen justering av lydnivå**

Det påpekes at applikasjonen ikke har mulighet for å justere lydnivå, noe som kan være en ulempe for brukere som ønsker å dempe eller endre volumet ved interaksjon med lyd. Dette gjelder lydfunksjonaliteten generelt og påvirker tilgjengelighet og brukskomfort, spesielt i miljøer hvor lyd kan være forstyrrende. Anbefalingen er å legge til en enkel volumkontroll eller mute‑knapp, for eksempel en glidebryter eller ikon i grensesnittet, slik at brukerne kan styre lydnivået etter behov. En slik tillegg vil gjøre appen mer brukervennlig og tilgjengelig i flere situasjoner.

Reviewer(s): [Rosa](#utforming-og-interaksjon-rosa)

---

---

## React

**Dokumentasjon av egendefinerte hooks og useSessionStorage**

Det er et behov for bedre dokumentasjon og kommentarer rundt egne hooks, spesielt useSessionStorage i /src/lib, slik at det blir tydelig hva de gjør og hvordan de skal brukes. Manglende kommentarer gjør det vanskeligere for nye utviklere å forstå returverdier, sideeffekter og forventet bruksmønster, og reduserer gjenbrukbarheten. En enkel forbedring er å legge til JSDoc- eller TypeScript-kommentarer som beskriver input, output og eksempler på bruk, eventuelt også små enhetstester for å vise forventet oppførsel. Dette vil øke lesbarheten og gjøre det enklere å vedlikeholde og gjenbruke hookene i prosjektet.

Reviewer(s): [Felix8](#react-felix8), [Harper](#react-harper)

**Komponenter kan deles opp i mindre, mer gjenbrukbare enheter**

Noen komponenter kunne vært delt opp i mindre enheter for å øke gjenbruk, isolert testbarhet og oversikt, slik Felix8 påpeker. I praksis betyr dette å ekstraktere presentasjonslogikk fra containerlogikk og lage små, fokuserte komponenter som gjør én ting hver. Mindre komponenter gjør også unit-testing enklere og gjør det tydeligere hvilke props som trengs og hvilke som eies av foreldrekomponenten. Vurder å identifisere komponenter med flere ansvar og refaktorisere disse til flere små komponenter med klare grensesnitt.

Reviewer(s): [Felix8](#react-felix8)

**Produksjonsruting mangler SPA-fallback (404 ved direkte lasting)**

I produksjon på Apache-serveren oppstår 404 når man laster en Pokémon-side direkte eller gjør en sideoppdatering, fordi serveren ikke har konfigurert SPA-fallback slik dev-serveren gjør automatisk. Dette bryter forventet navigasjon for brukere og gjør at deler av appen ikke er tilgjengelig uten ekstra serverkonfigurasjon. Løsningen er å legge til riktige rewrite-regler på serveren (for eksempel serve index.html for alle ikke-API-ruter) eller konfigurere en statisk-server med SPA-støtte, slik at direkte innlasting fungerer i produksjon. Å fikse dette vil gjøre deployene mer robuste og brukervennlige.

Reviewer(s): [Zander12](#react-zander12)

**Tilgjengelighet, feilhåndtering ved API-kall og navnekonvensjoner**

Det finnes forbedringsmuligheter knyttet til tilgjengelighet, robust feilhåndtering og konsistente filnavn i prosjektet, som West19 nevner. Spesifikt kan flere ARIA-attributter legges til for bedre skjermleser-støtte og navigasjon, og API-kallene kunne hatt mer robuste feilhåndteringsmekanismer som gir brukeren klare feilmeldinger (for eksempel via en egen hook eller sentralisert error-boundary). I tillegg bør filnavngivning standardiseres (enten PascalCase eller camelCase) for å bedre konsistens og lesbarhet i repoet. Å ta tak i disse punktene vil forbedre brukeropplevelsen, feilobservabilitet og kodevedlikehold.

Reviewer(s): [West19](#react-west19)

**Forslag om egen mappe for hooks for bedre organisering**

Det er et forslag om å vurdere en egen hooks-mappe for å gjøre gjenbrukslogikk enklere å finne, selv om det ikke anses som kritisk for prosjektets nåværende størrelse (kommentert av Zander12). Når custom hooks øker i antall kan en dedikert /src/hooks-mappe gjøre prosjektstrukturen mer intuitiv og forbedre navigerbarheten. Å flytte eller duplisere eksisterende hooks dit vil være en enkel organisatorisk endring som hjelper nye bidragsytere å finne gjenbrukbar logikk raskere. Vurder dette som en framtidig forbedring etter hvert som antallet hooks vokser.

Reviewer(s): [Zander12](#react-zander12)

---

## Testing

**Responsivitet — manglende automatiske tester og dokumentasjon**

Det er få eller ingen automatiske tester som verifiserer responsivt design ved resizing av vindu, og det mangler også eksplisitt dokumentasjon på om og hvordan responsivitet er testet manuelt i prosjektet. Flere vurderere påpeker at dette ikke fremkommer i README eller i testmappene, noe som gjør det uklart hvordan UI oppfører seg på ulike skjermstørrelser. Fraværet av slike tester og dokumentasjon kan skjule layout- eller brukervennlighetsproblemer på mobile enheter eller ved ulike vindusstørrelser, og svekker sporbarheten for hva som er sjekket. Forbedringer kan være å legge til enkle automatiserte tester som simulerer ulike viewport-størrelser eller å skrive kortfattet testnotat/README-seksjon som beskriver manuell responsivitetstesting og eventuelle verktøy eller steg som ble brukt.

Reviewer(s): [Felix8](#testing-felix8), [Diana](#testing-diana), [Rosa](#testing-rosa), [West19](#testing-west19)

---

**Mangler tester for produksjonsspesifikke feil (for eksempel reload som gir 404)**

Det er foreslått at prosjektet bør ha tester som dekker produksjonsspesifikke scenarier, slik som at en sideoppdatering (reload) kan føre til 404-feil i produksjonsmiljøet hvis routing ikke er konfigurert riktig. Dette gjelder særlig ved deploy til statiske hoster eller når klient-side routing ikke er støttet av serverkonfigurasjonen. Manglende dekning av slike tilfeller kan føre til feilbrukeropplevelser ved utrulling, selv om lokal og utviklings-testing ser bra ut. En mulig løsning er å legge til end-to-end- eller integrasjonstester som simulerer reload i produksjonsbygget, samt å inkludere deploytester eller sjekker av serverkonfigurasjon for å sikre riktig håndtering av ruter ved reload.

Reviewer(s): [Zander12](#testing-zander12)

---

---

# Original Feedback

## REST API

<a id="rest-api-alice7"></a>
**Reviewer Alice7:**

> pokeApi.ts er ryddig og oversiktlig og fungerer godt for dette prosjektet. Eneste eventuelt jeg har å tilføye er om det er mulig å lage en apifetch.ts som håndterer fetchingen slik at dette igjen kan brukes i pokeApi.ts. Da slipper man flere gjentagende linjer i pokeApi.ts, og den blir ryddigere. Likvel synes jeg det absolutt fungerer godt slik det er gjort nå, mtp. størrelsen på prosjektet. Opplever ingen problemer med oppførselen av APIet.

<a id="rest-api-felix8"></a>
**Reviewer Felix8:**

> All API-håndtering er samlet i src/api/pokeApi.ts, noe som gir god oversikt og gjør det enkelt å vedlikeholde og utvide API-funksjonaliteten. Det brukes asynkrone funksjoner og fetch for å hente data fra PokéAPI, og det er god bruk av TypeScript-typer for å sikre at dataene har riktig format.
> Feilhåndteringen kunne imidlertid vært mer robust – det kan være nyttig å legge til mer eksplisitt håndtering av nettverksfeil og uventede responser, slik at brukeren får tydelige meldinger hvis noe går galt.

<a id="rest-api-diana"></a>
**Reviewer Diana:**

> API-kallene er lagt i egne funksjoner, eksempelvis fetchPokemonByTypeName, som gir god separasjon mellom de ulike kallene og gjør det enkelt å kunne endre på dette senere. Gruppen bruker TanStack Query for å hente og cache data fra pokeapi-et, og dette gir en effektiv håndtering av data. Dette kommer også frem i nettleseren, som fremstår som rask. Når et PokeCard ikke umiddelbart vises, kommer loading... istedet, og dette er en god løsning som en midlertidig placeholder.
> Gruppen bruker også paginering, og ved at innholdet er delt opp i flere sider, hentes kun et begrenset antall Pokemon fra API-et, slik at det er et kall for hver side brukeren blar til. Dette er en god løsning som gjør nettsiden rask og responsiv.
>
> Har ingen forbedringsforslag her.

<a id="rest-api-west19"></a>
**Reviewer West19:**

> Koden for api håndtering viser god struktur og ryddig bruk av REST API med klare funksjoner for å hente Pokemon. HTTP-metodene brukes korrekt, og det er grunnleggende feilhåndtering med response.ok. For å gjøre koden enda bedre kan feilmeldingene gjøres enda mer infomative.

<a id="rest-api-rosa"></a>
**Reviewer Rosa:**

> Fin implementasjon av TanStack Query for håndtering av API-kall, caching og state management. Det viser sterk kompentanse og er en smart løsning. Ved bruk av utviklerverktøy så viser det for eksempel at caching funger, dette ble testet ved å scrolle frem og tilbake ulike pokemons. Resulatet ble at bildet og andre info ble ikke kalt på nytt, men gjenbrukt fra cachen. Dette gjør at det blir mye mindre unødvendige API- calls.

<a id="rest-api-zander12"></a>
**Reviewer Zander12:**

> Integrasjonen av REST API'et er ryddig utført. Gruppen har et eget API-lag og bruker TanStack Query i søk, type-filtrering og detaljvisning, med fornuftig valg som debounce og langtids-cache i søk.
>
> Generelt sett så har gruppen en solid grunnstruktur med effektiv innlasting, men har også litt forbedringspotensiale når det kommer til å utnytte TanStack Queries for en mer helhetlig caching, retries og kansellering.

<a id="rest-api-harper"></a>
**Reviewer Harper:**

> Dere dekker kravene fint. Jeg fant ingen duplikate kall i networking og dere bruker TanStack useQuery\(\)

---

## HTML, CSS, Typescript

<a id="html--css--typescript-alice7"></a>
**Reviewer Alice7:**

> Veldig vanskelig å gi konstruktive tilbakemeldinger når prosjektet er så godt skrevet haha! Det er ryddig at CSS filene ligger nærme de gjeldende filene, og jeg ser også at dere har en index.css for global styling.
>
> Typescript har blitt brukt godt, og types.ts under "lib" mappen er et godt tilskudd for å sikre type-sikkerhet og sørger for enklere vedlikehold.
>
> Dere har også en index.html fil i roten av prosjektet som fungerer godt som inngangsfilen for hele prosjektet. Denpeker også tydelig på main.tsx som ligger inne i "src".
>
> Jevnt over har dere veldig god bruk av HTML, CSS og TypeScript i prosjektet deres.

<a id="html--css--typescript-felix8"></a>
**Reviewer Felix8:**

> HTML: Koden er ryddig og semantisk, med god bruk av komponenter som Header, PokeCard, Pagination osv. Dette gir god struktur og høy grad av gjenbrukbarhet.
>
> CSS: Det er god bruk av moderne CSS, inkludert variabler, grid, flexbox og media queries for responsivitet. CSS-filene er delt opp per komponent, noe som gir oversikt og gjør det lettere å vedlikeholde.
>
> Typescript: Koden er godt typed, med bruk av egne typer og interfaces \(se f.eks. lib/types.ts\). Props til komponenter er tydelig definert, noe som gir færre feil og bedre utvikleropplevelse. Det er også god bruk av hooks og context \(FavoritesContext\), som sikrer ryddig state management.

<a id="html--css--typescript-diana"></a>
**Reviewer Diana:**

> Gruppen har gjennomgående god bruk av HTML, med semantiske HTML-elementer. D Det er en tydelig struktur i hvordan det er stylet, med CSS filer tilhørende typescript filene, som gir god oversikt og struktur i arbeidet. Prosjektet er godt strukturert som gjør det enkelt å skjønne hvordan filer henger sammen. App.tsx inneholder så lite som mulig, som er god kodepraksis. Logikken blir linket sammen i ulike pages som hentes i App med routes. Det fremstår som at gruppen har god kontroll på HTML, CSS og Typescript og har anvendt det på en bra måte.

<a id="html--css--typescript-west19"></a>
**Reviewer West19:**

> Gruppa har brukt beskrivende HTML tags, som fyller tilgjengelighetskravene. CSS og types er dyttet inn i egne filer som gjør at koden er ryddig og lett å forstå.

<a id="html--css--typescript-rosa"></a>
**Reviewer Rosa:**

> TypeScript koden er ryddig og godt gjennomført, med props-typer som TypeButtonProps som eksempel. Dette sikrer en konsistent struktur i koden. Typesikkerheten i komponenter som BackButton og FilterButton viser en solid og gjennomtenkt løsning. I main.tsx ser vi i tillegg bruken av React Query, som er implementert på en korrekt måte.
>
> HTML koden følger semantiske prinsipper, for eksempel gjennom bruken av <header> og <section> på riktige steder, i stedet for å bruke <div> overalt. Dette gir koden bedre struktur og lesbarhet.
>
> CSS koden er godt separert og strukturert i egne filer, noe som reduserer risikoen for merge-konflikter og gjør prosjektet mer oversiktlig. Det er også smart bruk av flexbox for layout.
>
> I flere komponenter, som BackButton.tsx, burde det brukes ARIA-attributter for å styrke tilgjengeligheten. I tillegg kunne prosjektet hatt flere kommentarer i koden, noe som ville gjort samarbeid enklere og hjulpet andre utviklere som skal lese og forstå løsningen.
>
> En bug jeg fant i tillegg er når man er inni på en pokemon side og velger "refresh", så kommer det opp en feil melding og nettsiden crasher

<a id="html--css--typescript-zander12"></a>
**Reviewer Zander12:**

> Godt skrevet HTML, CSS, og Typescript. Gruppen har en god og oversitklig struktur med en egen CSS-fil for alle Typescript-filer hvor det er nødvendig, noe som gjør det oversiktlig og enkelt å finne frem. ARIA-labels er implementert der det virker hensiktsmessig, som aria-label for søkebaren. Det er også implementert god bruk av CSS-funksjoner som flexbox og clamp\(\), som viser en god forståelse

<a id="html--css--typescript-harper"></a>
**Reviewer Harper:**

> HTML:
>
> - Veldig hyppig bruk av semantic tags
> - aria label på så å si alle komponentene
> - Strukturert, har ikke sett noen åpenbare feil \(<p> i en <p> eller <button> i en <a> e.l.\)
>
> CSS:
>
> - Dere har valgt å strukturere i CSS-filer uten noe inline styling
> - Filene er enkelt identifiserbare og er lokale til sin TSX-fil \(SearchBar.tsx har searchbar.css\)
> - Dere har en klar naming scheme for klasser som dere følger godt
>
> Småpirk:
>
> - Jeg fant at dere ikke er helt konsekvente på bruk av rem og px
> - Dere bruker ikke CSS-variabler, som er smak og behag
>
> Typescript:
>
> - Veldig oversiktlig filstruktur
> - Det virker som dere er gode i bruken av React hooks \(bruker ikke unødvendig mange useEffect/useState\)
> - Jeg skjønte ikke helt koden for session storage \(/src/lib/useSessionStorage\), da sessionStorage er tilgjengelig fra DOM, og er greit å bruke uten noen lokale abstraksjonslag. I hvertfall fra min forståelse er komponenten veldig overkomplisert, og vanskelig å få overblikk over.
> - Noe jeg ikke liker så godt er at dere gjør API-kall fra list container-komponenten og ikke fra siden. Man vil gjerne tro at en container bare innkapsler data og ikke henter
>
> Generelt sett veldig bra typescript kode!

---

## Dokumentasjon

<a id="dokumentasjon-alice7"></a>
**Reviewer Alice7:**

> Dokumentasjonen er lett å lese, da den har tydelige overskrifter, og punkter der det er nødvendig. Den er svært relevant for prosjektet og forklarer godt hva prosjektet tilbyr og hva en bruker kan gjøre. Readme er forståelig, og krever lite forkunnskaper. Veldig oversiktlig at linken ligger øverst.

<a id="dokumentasjon-felix8"></a>
**Reviewer Felix8:**

> Dokumentasjonen er skrevet på et klart og forståelig norsk, med god struktur og oversiktlige avsnitt. Bruken av punktlister og seksjonsoverskrifter gjør det enkelt å finne frem til relevant informasjon. README-filen gir en god oversikt over prosjektets formål, funksjonalitet, teknologivalg, arkitektur, testing og kvalitetssikring. Det er tydelig hvordan applikasjonen fungerer for brukeren, og hvordan ulike valg er implementert.
>
> Det kan vurderes å legge til en egen seksjon med “Kom i gang” som beskriver installasjon og oppstart for nye utviklere.

<a id="dokumentasjon-diana"></a>
**Reviewer Diana:**

> Dokumentasjonen av prosjektet er svært god. Det er en oversiktlig README fil, inndelt i logiske deler som gjør innholdet forståelig. Prosjektet er grundig beskrevet og gir en god pekepinn på hva som møter når man åpner nettsiden.
>
> README filen inneholder mye informasjon, og om det legges til noe mer informasjon kunne det vært hensiktsmessig med en innholdsfortegnelse man kunne trykke seg mellom i.

<a id="dokumentasjon-west19"></a>
**Reviewer West19:**

> Dokumentasjonen er grundig, godt strukturert og lett å lese, med tydelige beskrivelser av applikasjonens funksjonalitet, teknologivalg, arkitektur og testing. Eneste som kunne manglet er en kort oppsummering av manuell testing av responsivt design for å vise samsvar med faktiske brukeropplevelsen.

<a id="dokumentasjon-rosa"></a>
**Reviewer Rosa:**

> Dokumentasjonen er oversiktlig og ryddig i høy grad. Den er i tillegg både relevant og lett å forstå. Det er godt forklart hvordan testingen ble gjennomført, hvilke teknologier som ble brukt, hvordan koden ble kvalitetssikret, samt bruken av KI.
>
> Det ble også tatt opp hvilke utfordringer som oppstod, noe som er nyttig å formidle til brukerne når applikasjonen fortsatt er under utvikling.
>
> Det som mangler, er enkelte punkter som med fordel kunne vært inkludert i README filen. For eksempel hvilke dependencies som kreves for å kjøre applikasjonen, samt en egen del om oppsett, der det forklares hvordan man starter prosjektet.

<a id="dokumentasjon-zander12"></a>
**Reviewer Zander12:**

> README-filen er godt strukturert og er gjort lesbar, oversiktlig, relevant og forståelig. Noe som mangler er en enkel installasjonsguide.

<a id="dokumentasjon-harper"></a>
**Reviewer Harper:**

> Jeg syns det var både lesbart, oversiktlig, relevant og forståelig. Det eneste jeg savnet hva hvor API-kallene skjedde, men det er det bare jeg som raskt skal reviewe som trenger. Veldig ryddig og komplett.

---

## Responsivt design

<a id="responsivt-design-alice7"></a>
**Reviewer Alice7:**

> Nettsiden er svært responsiv. Jeg fikk åpnet den på iPhone, og synes også her at siden er oversiktlig, uten overflødig informasjon. Det er også tydelig i stylingen deres at dere bevisst har sørget for et godt responsivt design, eksempelvis index.css.

<a id="responsivt-design-felix8"></a>
**Reviewer Felix8:**

> Appen tilpasser seg ulike skjermstørrelser, og knappene for sortering samles i en ryddig hamburgermeny når siden blir liten nok. Alt fungerer også godt på mobil. Alt i alt veldig godt jobbet!

<a id="responsivt-design-diana"></a>
**Reviewer Diana:**

> Siden har et svært responsivt design og er utformet på en god måte i forhold til desktop vs. mobil enhet. Gruppen sier selv at de har hatt en mobil-til-laptop tankegang og dette vises med en logisk utforming på mobil i forhold til innholdet som blir presentert på desktop. Det er fint hvordan det er en tydelig overgang fra 3 PokeCards til 2, og så til 1 på mobil.
> Ingenting å utsette på dette.

<a id="responsivt-design-west19"></a>
**Reviewer West19:**

> Applikasjonen har et bra responsivt design, hvor filtrering av Pokemon typer blir en egen popup når bredden på skjermen blir mindre. I tillegg endrer antall pokemon vist per rad på bredden på skjermen. Små pirk: Popup mangler litt padding på bunnen.

<a id="responsivt-design-rosa"></a>
**Reviewer Rosa:**

> Responsiviteten på nettsiden er veldig godt implementert. Gruppen har sørget for at formatet endrer seg når man går fra desktop til telefonformat. Kategorifiltere blir til en knapp som passer bedre for telefon. Det er god bruk av flexbox-løsninger i CSS koden. Dette gjør at boksene for Pokemon tilpasser seg skjermformatet avhengig av skjermstørrelsen.
>
> Det kan fort bli mange sider å scrolle frem og tilbake mellom. Det kunne derfor vært nyttig med en knapp som hopper direkte til side 1 eller til den siste siden, slik at man har flere navigasjonsmuligheter enn bare å scrolle. Dette ville gitt raskere og mer effektiv navigasjon. Hvis man justerer størrelsen på tab-en, blir justeringen av hvor mange bokser som vises litt "glitchy". Det ordner seg til slutt, men det er rom for forbedring som kan øke responsiviteten

<a id="responsivt-design-zander12"></a>
**Reviewer Zander12:**

> Responsiviteten er generelt sett godt implementert med gjennomtenkte løsninger. På desktop vises type-kategoriene som knapper, mens disse blir skjult på mobile hvor man kan finne de i en dropdown-meny - dette er en god tilpasning som gjør siden mer oversiktlig. Gruppen tar godt i bruk CSS flexbox for enkel responsivitet samt mer moderne CSS funksjoner som clamp\(\) for fleksible kolonnebredder basert på skjermstørrelse. På hjemmesiden endres også layouten fra en horisontal listing til en vertikal listing på mobile enheter.

<a id="responsivt-design-harper"></a>
**Reviewer Harper:**

> Siden virker godt tilgjengelig på alle realistiske skjermstørrelser, både mobil og PC. Dere bruker mye grid og flex samt media queries. Jeg fant ingenting å klage på her.

---

## Utforming og stiling

<a id="utforming-og-stiling-alice7"></a>
**Reviewer Alice7:**

> Stylingen var superbra! Eneste jeg kan pirke på er at det ble litt overflødig med to titler for "Pokebase" på mobil. Jeg likte godt bakgrunnen, at den gikk igjen bak kortene, hvor dette vistes godt helt på bunnen av siden. I tillegg likte jeg godt at sidetall ble inkludert helt nederst på siden, for å gi et innblikk i hvor mye det er å bla gjennom.

<a id="utforming-og-stiling-felix8"></a>
**Reviewer Felix8:**

> Gruppen har laget et stilig og moderne design som følger de generelle kravene og litt mer enn det. Appens design gjør det veldig intuitivt å forstå hva man skal gjøre videre. Det er enkelt å navigere frem og tilbake og finne favorittene sine. Veldig bra!

<a id="utforming-og-stiling-diana"></a>
**Reviewer Diana:**

> Siden har en svært estetisk og ryddig utforming. Det er tydelig lagt ned innsats i hvordan nettsiden skal fremstå, og det er en tydelig presentasjon av innholdet.
> Som det kommer frem i dokumentasjonen, ser man at stilingen er tatt fra et PokeDex design av Ray og det er etter denne siden er laget.
> Et fint resultat som ser veldig bra ut, men det hadde vært stiligere om man hadde utviklet et design selv og gått ut i fra det.

<a id="utforming-og-stiling-west19"></a>
**Reviewer West19:**

> Applikasjonen er ryddig, lett å bruke og navigere. Ved hjelp av foslags-menyen, farge og bilde bruk blir applikasjonen veldig lett å bruke.

<a id="utforming-og-stiling-rosa"></a>
**Reviewer Rosa:**

> Stilen er ryddig, og temaet flyter godt gjennom de ulike delene av nettsiden. Det er fint at kategoriene lyser opp når man holder musepekeren over dem, for å vise at de ikke er aktivert enda.
>
> Noen bilder av ulike Pokemon er utilgjengelige. Dette kan forbedres ved å legge inn et generisk "not available" bilde, slik at brukeren forstår at det ikke finnes et bilde der, i stedet for å tro at siden ikke laster eller at feilen ligger hos dem selv. Det kunne også vært implementert en lignende løsning som på kategoriene, hvor det skjer en responsiv tilbakemelding når man "hover" over en Pokemon.

<a id="utforming-og-stiling-zander12"></a>
**Reviewer Zander12:**

> Designet er godt gjennomført med et lyst tema som passer til en Pokémon-applikasjon. Fargene på type-knappene ser bra ut, og passer godt overens med "fasit". Hover-effektene på knappene gir en god brukeropplevelse og får siden til å "poppe" litt mer, da fargene blir sterkere. Bildene for alle Pokémons er også godt implementert som gjør det enkelt for brukeren å gjenkjenne hvilken Pokémon man ser på.

<a id="utforming-og-stiling-harper"></a>
**Reviewer Harper:**

> Det er tydelig at dere har brukt mye innsats i stilingen til siden. Den er i stil med Pokémon-temaet og er fargerik men clean. Custom font gjør også siden mer unik til dere.
>
> Det eneste bittelille pirket jeg har er at på PC-visning kan type-filteret bli vanskelig å lese siden de blir gjennomsiktige på en grå bakgrunn. Dette gjelder hovedsaklig typen "Normal" som til tider kan bli skjult.

---

## Web storage API

<a id="web-storage-api-alice7"></a>
**Reviewer Alice7:**

> Dere har hensiktsmessig bruk av sessionstorage. Sessionstorage er knyttet til én nettleserfane. Dvs. to faner med samme app kan ha ulik state uten å forstyrre hverandre, noe som er hensikitsmessig i deres prosjekt hvor man beholder midlertidige states som filtervalg, søk og sidetall i en fane. Og likevel kan ha en annen fane med egne states. Har egentlig ikke så mange nye forslag å komme med her.

<a id="web-storage-api-felix8"></a>
**Reviewer Felix8:**

> Applikasjonen bruker en egendefinert hook, useSessionStorage \(i src/lib/useSessionStorage.ts\), for å lagre og hente data fra sessionStorage. SessionStorage brukes til å lagre brukerens favoritter, slik at de bevares gjennom hele økten, men nullstilles når nettleseren lukkes. Dette er hensiktsmessig for midlertidige brukerpreferanser.
> For å gjøre favorittene mer permanente kunne man vurdert å bruke localStorage, slik at de bevares også etter at nettleseren lukkes. Andre mulige anvendelser av localStorage eller sessionStorage kan være å lagre brukerens siste søk, filtervalg eller visningsinnstillinger, slik at applikasjonen husker disse mellom økter eller sideoppdateringer.

<a id="web-storage-api-diana"></a>
**Reviewer Diana:**

> Gruppen har laget en hook useSessionStorage som gir en god måte å hente og lagre data fra sessionStorage. SessionStorage brukes til å lagre brukerens filtervalg, søkefeltet, pagineringen og visningen av favoritter. Det gir en god brukeropplevelse fordi brukerens valg huskes så lenge fanen er åpen. LocalStorage brukes i favorites.ts, slik at valgene huskes når nettsiden lukkes og åpnes igjen. Gruppen har en god fordeling av hva som skal lagres mellom sessionStorage som lagrer midlertidige data, mens localStorage lagrer når fanen lukkes. Det gir en god brukeropplevelse og sørger for at kravene blir oppfyllt.
>
> Jeg kommer ikke på noen andre anvendelser av disse.

<a id="web-storage-api-west19"></a>
**Reviewer West19:**

> Localstorage og sessionstorage er blitt brukt på en god måtte hvor local har blitt brukt på listen av favoriserte pokemon, siden man ikke vill glemme denne listen. Mens session storage har blitt brukt på siden for å vise favoriserte Pokemon og filtrering, osv. Altså på tilstander ved applikasjonen som er midlertidlige.

<a id="web-storage-api-rosa"></a>
**Reviewer Rosa:**

> Det er brukt localStorage for å lagre favoritter. I dette tilfellet er det riktig å bruke localStorage fremfor sessionStorage, ettersom favorittene bør lagres lokalt og ikke slettes etter økten er ferdig. Implementasjonen er korrekt, hvis man laster inn siden på nytt, blir favorittene fortsatt lagret.
>
> SessionStorage kunne derimot vært implementert for å lagre søkehistorikk, slik at brukeren har mulighet til å se tilbake på tidligere søk i løpet av samme økt.

<a id="web-storage-api-zander12"></a>
**Reviewer Zander12:**

> Gruppen viser god forståelse ved bruk av local- og session-storage. Favoritter blir lagret i localStorage, mens søk og type-filttrering lagres i sessionStorage som gjenopprettes ved reload. Dette gir en god og forutsigbar opplevelse som møter kravet om at siden skal huske brukerens valg.

<a id="web-storage-api-harper"></a>
**Reviewer Harper:**

> Dere dekker kravene fint. Dere bruker både local storage og session storage. Jeg har allerede nevnt kritikk ved hvordan session storage er implementert.

---

## Bruk av git

<a id="bruk-av-git-alice7"></a>
**Reviewer Alice7:**

> Bruken av issues og commits er gode. Alle commits er skrevet forståelig, og det står tydelig hva hver commit gjelder, eksempelvis "chore", "fix", "docs" osv. Dere har slettet branches som er ferdige, noe som gjør det ryddig i aktive branches, og jeg liker at dere har en dev branch i tillegg til main branchen deres.
>
> Alle issues er lukket, og de har en oversiktlig og lett forståelig tittel. Kunne muligens ha vært noe mer utfyllende beskrivelser for hvert issue. Som forbedring på issues kunne dere også ha brukt labels mer aktivt, slik at hvert issue ble tildelt ulike labels, og muligens flere. Jeg ser at de fleste issues har labels og at noen også har grad for hvor kritisk det er, så forslaget er derfor å tilføre dette slik at hvert issue blir tildelt beskrivende labels og får tildelt en grad \(altså hvor kritisk de er\). Dette er bare småpirk, og jevnt over har dere en veldig oversiktlig github, som viser en god utviklingsprosess.

<a id="bruk-av-git-felix8"></a>
**Reviewer Felix8:**

> Det er veldig flittig bruk av issues. Enkelte kunne imidlertid vært spisset litt mer for å redusere volumet av issues.
> Det er også veldig positivt med god bruk av labels for prioritering og merking av issues.

<a id="bruk-av-git-diana"></a>
**Reviewer Diana:**

> Git er godt tatt i bruk av gruppen. De har laget egne tags til issues, og har eksempelvis skilt mellom høy og lav prioritet og frontend vs. backend. Issues er assigned til gruppemedlemmer og det virker som dette gir en god arbeidsfordeling. Det er mange issues underveis, og dette vitner om en god utviklingsprosess. Det er brukt pull requests med code reviews i henhold til kravene som ble satt for prosjektet.

<a id="bruk-av-git-west19"></a>
**Reviewer West19:**

> Git-historikken viser en god utviklingsprosess med hyppige commits, tydelige meldinger som følger konvesjonene feat, fix, refactor og docs, og bruk av pull request for samarbeid. Issuene er små og konsise, og er markert bra med beskrivende labels og gode titler.

<a id="bruk-av-git-rosa"></a>
**Reviewer Rosa:**

> Ved å lese gjennom commit-historikken og pull requests ser jeg tydelig navngiving og struktur. Det er en strukturert bruk av tags med konsistente navn som "feat, fix, config...". Jeg la merke til at det ble publisert i dev-branchen, men at problemet senere ble avklart i dokumentasjonen.
>
> Issues fremstår veldig ryddige, men det mangler labels, og noen er ikke tildelt noen ansvarlig. Dette er bare småpirk.

<a id="bruk-av-git-zander12"></a>
**Reviewer Zander12:**

> Git issues og commits tyder på en god utviklingsprosesss. Issues har konsistente prefixer som "feat", "fix", og "refactor". Gruppen viser en god bruk av tags som "bug", "test", og "priority" low-high. Spesielt "priority"-taggen er nyttig for godt samarbeid. Det er tydelig at gruppen har brukt issues for å styre og fordele utviklingsoppgaver.

<a id="bruk-av-git-harper"></a>
**Reviewer Harper:**

> Dere bruker issues med conventional commits naming convention, og det samme for PR-er som dere squasher i main. Virker som en veldig god og oversiktlig utviklingsprossess.

---

## Utforming og interaksjon

<a id="utforming-og-interaksjon-alice7"></a>
**Reviewer Alice7:**

> Nettsiden er veldig oversiktlig og presenterer ressursene godt. Den er lett å navigere og jeg likte at selv om det bare er én side, så er det veldig intuitivt hvordan man finner sine favoritter. Søkefeltet er også svert godt laget, hvor man får opp forslag når man begynner å skrive. Dette gjør det lettvint for meg å finne ønskede pokemon, selv om jeg ikke husker hva de heter med en gang. Tror ærlig ikke jeg har noe negativt å si om presentasjonen av ressursene. Alle knapper er intuitive, og godt designet.

<a id="utforming-og-interaksjon-felix8"></a>
**Reviewer Felix8:**

> Appen presenterer ressursene på en veldig god og strukturert måte, med mulighet til å trykke seg inn på hver Pokémon og se mer informasjon. Det er også mulig å sortere på type og favoritt, samtidig som man kan søke etter spesifikke Pokémon. Valgene huskes etter at siden lastes inn på nytt, noe som er veldig bra. Det er lett å favorisere, og siden følger kravene til responsivt design. Appen er også estetisk ryddig, med et fint og praktisk design. Veldig godt jobbet.

<a id="utforming-og-interaksjon-diana"></a>
**Reviewer Diana:**

> Når en går inn på nettsiden får en presentert et utvalg av ressurser med Pokemon-figurer. Det er mulig å hoppe til en spesifikk ressurs ved å søke eller ved å trykke på "learn more" knappen. Søket påvirker utvalget av det som presenteres, samt at man kan velge ut ifra en liste med egenskaper som sorterer utvalget på skjermen etter dette. Dette huskes selv om siden reloades, og løsningen innfrir godt kravene.
> Man har muligheten til å velge favoritter som man enkelt henter frem ved å trykke på "sort by favorite" knappen. Dette er intuitivt og en god måte å hente det frem på. Når man avslutter nettleseren blir valget husket.
>
> Gruppen har fulgt kravene og implementert gode løsninger for ressursene på nettsiden.

<a id="utforming-og-interaksjon-west19"></a>
**Reviewer West19:**

> Applikasjonen presenterer ressursene hentet fra REST-APIet på en fin og ryddig måtte. Det er lett å hoppe til en spesifikk Pokemon gjennom søke funksjonen, spesielt ved hjelp av forslagsmenyen. Man kan også bla gjennom Pokemons ved hjelp av piler inne på infosiden til en Pokemoon. Det er også lett å laste inn en liste med de neste Pokemons med navigasjons baren på bunnen av hovedsiden.

<a id="utforming-og-interaksjon-rosa"></a>
**Reviewer Rosa:**

> Nettsiden er presentert med fine farger som passer til temaet. Den har en "Pokemon" estetikk, samt en fin logo som til og med vises som et "tab icon". Det er mulig å vise en og en ressurs etter at man trykker på en Pokemon. Navigasjonen gjennom nettsiden er enkel og intuitiv. Det er implementert en "favoritt" funksjon som fungerer selv etter at man refresher siden. Søkeresultatene gir gode og relevante forslag basert på det man søker etter. Kategorifiltreringen fungerer som den skal.
>
> Hvis man trykker på "Sort by favorite" uten å ha lagt noe til i favoritter, vises bare en tom side. Det burde kanskje stå en melding som forklarer at ingenting er lagt til favoritter, og at man kan trykke på hjerteknappen for å legge noe til. Det finnes også noen kategorier som er ikke koblet noen Pokemon, som kunne blitt fjernet. \(Stellar, Unknown\). I tillegg kunne det vært mulighet for justering av lyd-nivå

<a id="utforming-og-interaksjon-zander12"></a>
**Reviewer Zander12:**

> Gruppen har på en god måte løst kravet om å presentere Pokémon og Pokémon-informasjon. Brukere kan enkelt bla seg gjennom ressurser i visningen, og det er implementert enkel navigasjon gjennom søkefunksjonen, type-filtrering og favoritt-funksjonen. Auto-complete i søekfeltet er et godt og nyttig tillegg som gir en betraktelig bedre brukeropplevelse. Filtreringsmuligheten etter type fungerer nokså godt, men applikasjonen tillater valg av mer enn 2 typer - noe som ikke bør gå inn ettersim en Pokémon maksimalt kan ha 2 typer. Overgangene mellom de ulike visningene \(hjem, søkeresultater og detaljer\) gir en sømløs opplevelse.

<a id="utforming-og-interaksjon-harper"></a>
**Reviewer Harper:**

> Når man går inn på siden får man en god oversikt over alle Pokémonene. Du kan enkelt filtrere med både søk og type. Det er tydelig hvordan du kan gå inn på enkeltsiden til en Pokémon og se mer informasjon. Det er også enkelt å legge til Pokémonen som favoritt, både i listen og på enkeltsiden.

---

## React

<a id="react-alice7"></a>
**Reviewer Alice7:**

> Alle komponenter og sider har stor forbokstav og er hensiktsmessig lagt inn i "pages" og "components" mapper i "src". God bruk av React sine states, props og hooks. Dette ser vi for eksempel i SearchBar.tsx. Generelt god mappestruktur i prosjektet, noe som gjorde det enkelt å sette seg inn i.

<a id="react-felix8"></a>
**Reviewer Felix8:**

> State håndteres fornuftig med Reacts innebygde hooks \(useState, useEffect\), og det er god bruk av props for å sende data mellom komponenter. Props-typene er tydelig definert med TypeScript, noe som gir bedre forutsigbarhet og færre feil.
>
> Egendefinerte hooks, som useSessionStorage, gir gjenbrukbar og ryddig kode for lagring i sessionStorage. Det er god bruk av Reacts standard hooks for sideeffekter og state. Det kan være nyttig å kommentere egne hooks litt mer, slik at det blir tydelig hva de gjør og hvordan de skal brukes.
>
> Komponentene er delt opp i egne filer under src/components, noe som gir god oversikt og gjør det enkelt å finne frem. Hver komponent har en tilhørende CSS-fil, som sikrer god separation of concerns. Det finnes egne mapper for pages, lib \(hjelpefunksjoner/hooks\), context og api, noe som gir en ryddig prosjektstruktur. Testene ligger i en egen _tests_-mappe, som gjør det enkelt å holde oversikt over testdekningen.
>
> Noen komponenter kunne imidlertid vært delt opp i enda mindre enheter for å gjøre dem mer gjenbrukbare og lettere å teste isolert.

<a id="react-diana"></a>
**Reviewer Diana:**

> Gruppen følger moderne React-praksis med god bruk av hooks, props og struktur når det kommer til komponenter. Gruppa bruker useState og useSessionStorage for å håndtere state. Disse brukes i HomePage og sendes som props til underkomponenter, som gir god kontroll på dataflyten. Props brukes tydelig. Komponentene er små, og rettet mot en oppgave, som gir både god mulighet for testing men også god oversikt over koden. Komponentene er lagt under components/, mens sider er lagt under pages/.

<a id="react-west19"></a>
**Reviewer West19:**

> Prosjektet viser god bruk av React med både state hooks som useState og useEffect, samt props for å sende data mellom komponenter.

<a id="react-rosa"></a>
**Reviewer Rosa:**

> Mappestrukturen er ryddig og lett å forstå. Hver komponent har egne CSS-filer, noe som bidrar til å minimere konflikter. Inndelingen i components er logisk, og prosjektet har egne filer for testing, samt lib og API... som er beste praksis.
>
> Props er i tillegg definert med TypeScript typer som HeartIconProp... Dette gjør koden bedre og gjenbrukbar.
>
> Komponenter som Pagination, FilterButton viser god bruk av props for å håndtere tilstand eksternt, i stedet for å blande logikk og UI. State-håndteringen er lagt på foreldrenivå eller i context, noe som gir tydelig eierskap over dataflyten og reduserer prop-drilling. Det kan vi se i FavoriteProvider \(main.tsx\) hvor context brukes til å håndtere global state for favoritter på en skalerbar måte
>
> React Query er brukt i main.tsx som gir effektiv statehåndtering ved API kall. Vi finner også useNavigate som brukes i for eksempel BackButton.txs, der det er hensiktsmessig.
>
> Et forbedringspunkt er tilgjengelighet: det kunne med fordel vært brukt flere ARIA-attributter for bedre tilrettelegging og navigasjon. I tillegg kunne API-bruken hatt mer robuste mekanismer for feilhåndtering, gjerne i form av en egen hook som gir brukeren en tydelig feilmelding dersom noe går galt. Navngiving av filene burde ha samme struktur, noen har PascalCase mens andre har camelCase.

<a id="react-zander12"></a>
**Reviewer Zander12:**

> Fin og ryddig bruk av React. Mappestrukturen er oversiktlig og navigerbar, kunne eventuelt hatt en egen hooks-folder, men er nok ikke nødvendig her.
> God bruk av state, props og hooks.
>
> Det er likevel en vesentlig svakhet i rutingen - ved direkte lasting av en Pokémon/reloading av siden når jeg er inne på Pokémon-informasjon, så returneres 404 \(Not found\). Dette skjer ikke lokalt i dev-serveren, fordi den håndterer SPA-fallback automatisk, mens prod-serveren \(Apache på VM\) ikke gjør det.

<a id="react-harper"></a>
**Reviewer Harper:**

> - God bruk av hooks
> - Dere dekker kravene fint
> - Organiseringen av komponentene er oversiktlig, slik som jeg var innom i forrige boks
> - Igjen, kritikken er koden for session storage \(/src/lib/useSessionStorage\) som jeg var innom i forrige boks
>
> Ellers ser det bra ut!

---

## Testing

<a id="testing-alice7"></a>
**Reviewer Alice7:**

> Testingen deres beskrives godt i readme. Jeg kjørte "npm test" i terminalen, og fikk at alle testene var suksessfulle. Det er skrevet mange tester, for flere av komponentene, en for apiet og testing av sessionstorage, og det er tydelig bruk av snapshots. Det er også utført testing for å sjekke favoritter. Alle testene er i en felles mappe kalt "_tests_", noe som også fører til en ryddig struktur. De har også mocket, for å forhindre henting av ekte data.

<a id="testing-felix8"></a>
**Reviewer Felix8:**

> Prosjektet bruker snapshot-testing, noe som vises i mappen _tests_/**snapshots**. Dette er bra for å sikre at UI-komponenter ikke endrer seg utilsiktet.
> Det finnes mange separate testfiler for ulike komponenter, for eksempel Header.test.tsx, HeartIcon.test.tsx, Pagination.test.tsx, PokemonListContainer.test.tsx osv. Dette viser at gruppen har fokus på å teste enkeltkomponenter isolert.
> Det finnes også en egen _mock_-mappe med mock-filer som fetchPokemonTypes.ts og pokeApi.ts. Dette tyder på at gruppen mocker API-kall i testene, slik at testene ikke er avhengige av eksterne tjenester. Dette er god praksis og gir raske og stabile tester.
> Det er derimot ikke eksplisitt dokumentert i testmappene at responsivt design er testet manuelt. For å styrke dokumentasjonen kunne gruppen lagt til en kort beskrivelse i README eller egne testnotater om hvordan responsivt design er testet manuelt.

<a id="testing-diana"></a>
**Reviewer Diana:**

> Prosjektet bruker snapshot-testing, og har flere tester for sentrale komponenter som PokeCard, PokeInfo og SearchBar. Gruppen har laget mange tester, og de har med gode eksempler på komponenttesting. Det testes både visning, at state oppdateres som forventet og interaksjon, som at i FilterButton.tsx hentes onToggle ved klikk.
> Det brukes mocking for å unngå API kall, gruppen har både fetchPokemonTypes.tsx og pokeApi.tsx for å mocke kall.
>
> Jeg finner ingen dokumentasjon for testing av applikasjonen manuelt for responsivt design, så dette kunne vært nevnt i README.
>
> Det ser ut til at applikasjonen er grundig testet for både funksjonalitet og det visuelle, som samsvarer med utprøving.

<a id="testing-west19"></a>
**Reviewer West19:**

> Testing viser en grundig tilnærming med både funksjonelle tester og strategisk bruk av snapshot-tester på utvalgte komponenter. Localstorage- og sessionstorage-funksjonalitet er testet, og det er også gjennomført tester mot PokeAPI. Det fremkommer imidlertid ikke om det er utført manuell testing av responsivt design på ulike enheter for å sikre at brukeropplevelsen fungerer som forventet.

<a id="testing-rosa"></a>
**Reviewer Rosa:**

> Det er laget flere snapshots for å teste BackButton, HomePage... Disse er korrekt brukt på statiske eller loading states, veldig gode tester. Det er i tillegg gode eksempler på komponenttesing som til FilterButton, TypeButton osv... Det blir testet på interaktive komponenter, sider og jeg syns det er høy relevans på testene.
>
> Videre har gruppen mock'et API-kall systematisk, for eksempel SeatchBar mock'er fetchPokemonList, noe som gjør at testene blir raske og konsistent. I tillegg ble det testet på error states i for eksempel TypesButtonContainer.
>
> Jeg fant ingen tester som sjekker responsivitet med resizing av window eller noe manuelt, så dette kan være et forbedringspunkt til neste gang. Da jeg kjørte testene så funket de som forventet, og alt var sjekket bortsett fra responsivitet

<a id="testing-zander12"></a>
**Reviewer Zander12:**

> Gruppen har mange gode tester med bruk av snapshots og mocking, som tester de fleste komponentene i prosjektet. Testene kombinerer snapshots, interaksjonstester og mocking av API-kall for å unngå faktiske REST API-kall når testene kjøres. I tillegg bør prod-spesifikke forhold testes \(for eksempel at reload av side gir 404 error i prod-miljø\). Generelt sett så er testene solide og godt gjennomført.

<a id="testing-harper"></a>
**Reviewer Harper:**

> Dere viser mye bruk av snapshots. Dere har komponenttester som virker omfattende. Dere mocker og bruker ikke faktiske API kall. Det er også tydelig at de har gjort mye eksplorativ testing på siden, mtp. responsivt design. Virker som de har gjort en veldig god jobb.

---
