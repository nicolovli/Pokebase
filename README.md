# PokéBase

Nettsiden: http://it2810-01.idi.ntnu.no/project1

PokéBase er en React-basert applikasjon som viser informasjon om alle Pokémon, denne informasjonen lastes dynamisk fra et [RestAPI](https://pokeapi.co/).
Brukeren blir møtt med en hjemmeside hvor man blir presentert med ulike Pokémon som man kan velge i en liste bestående av 3x3 Pokémon i hvert sitt komponentkort.

![Homepage_laptop](/public/Homepage_laptop.png)

I hjemmesiden kan brukeren gjøre flere ulike valg:

- Sortere etter favoritter
- Søke etter Pokémon
- Filtrere etter Pokémon-type
- Bytte side nederst for å endre listen av pokémons som vises på siden

Basert på valgene en bruker tar, vil ulike Pokémon bli presentert. Valgene blir også husket når siden reloades ved hjelp av SessionStorage. Dette innebærer følgende valg:

- Å velge pokémontyper for filtrering
- Å søke i søkefeltet
- Å bytte side for listen av pokémons
- Å filtrere på favoritter

I tillegg kan en bruker favorisere en Pokémon ved å klikke på et hjerte, og valget vil bli husket selv om nettleseren avsluttes og startes igjen ved hjelp av LocalStorage.

Ved å klikke på en spesifikk Pokémon, blir brukeren tatt med videre til en informasjonsside hvor informasjonen om Pokémon'en presenteres.

- Brukeren kan bla seg frem og tilbake ved hjelp av pilene til høyre.
- Man kan hoppe tilbake til hjemmesiden.
- Brukeren kan også favorisere og klikke på lydknappen.

Nettsiden er bygget med et responsivt design, med mobil-til-laptop tankegang.

Nettsiden er inspirert av Figma-designet til Ray: [figma link](https://www.figma.com/community/file/1408359114495724061), men vi har tilpasset designet for å dekke kravene for faget.

## Teknologier

- React – for å lage komponentbasert UI
- TypeScript – for type-sikkerhet
- Vite – som byggverktøy for rask utvikling
- Vitest – for enkle enhetstester
- TanStack Query – for effektiv datahåndtering, caching og API-kall

## Arkitektur og valg

- **TanStack Query**: Valgt for enkel håndtering av asynkrone API-kall, caching og state management knyttet til serverdata.
- **Responsiv design**: Bruk av CSS Flex, Grid og media queries for at komponentene skal tilpasse seg skjermstørrelse. Dette er slik at komponetene alltid ligger riktig uavhengig av enhet.
- **Gjenbrukbare komponenter**: Alle UI-elementer som knapper, piler, kort og typeknapper er egne komponenter for enklere vedlikehold og gjenbruk.
- **LocalStorage for favoritter**: Valgene brukeren gjør (favoritter) blir husket ved reload ved hjelp av LocalStorage.
- **SessionStorage for hele hjemmesiden**: Hva enn brukeren gjør på hjemmesiden, vil bli husket når den reloades.

## Testing

Vitest brukes som test-rammeverk. Testene ligger i `__tests__`-mappen.

- **ArrowLeft**: Tester at komponentet renderer riktig og navigerer til riktig id når trykket på.
- **ArrowRight**: Tester at komponentet renderer riktig og navigerer til riktig id når trykket på.
- **BackButton**: Tester at knappen renderer riktig og at den redirecter tilbake til hjemmesiden når den klikkes på.
- **Favoritter**: Tester at favoritter lagres og hentes korrekt fra LocalStorage.
- **FilterButton**: Tester at knappen renderer riktig og at klikk kaller på onToggle.
- **Header**: Tester at headeren renderer logoen riktig.
- **Header-komponent**: Testet at navigasjonselementene fungerer og renderes riktig.
- **HeartIcon**: Testet at hjertet kan toggles og oppdaterer favorittstatus riktig.
- **Homepage**: Testet at Pokémon-kort rendres riktig, at filtrering og søk fungerer.
- **Informationpage**: Tester om siden renderer komponenentene (PokeInfo, BackButton, ArrowLeft og ArrowRight). At BackButton redirecter tilbake til hjemmesiden når den blir trykket på.
- **Pagination**: Tester at pagination komponentet renderer riktig med knapper og tekst. Tester at man blir sendt til neste eller forrige side når knappene blir trykket på og at knappene disables i ulike scenarioer.
- **PokeAPI**: Testet at API-kall returnerer forventet data, og fallback fungerer ved feilmelding.
- **PokeInfo**: Testet at alle felter vises korrekt, og at api kall fungerer.
- **PokeCard**: Tester at kortene renderer riktig, at å favoritisere på kortet fungerer som det skal og at å klikke på 'learn more' knappen fungerer.
- **PokeListContainer**: Tester om containeren renderer med listen av pokémons riktig både som default, under filtrering og når man vil se listen av favoritter. I tillegg tester den at en loading message kommer under filtrering.
- **Searchbar**: Testet at søk filtrerer listen korrekt.
- **TypeButton**: Testet at filtrering basert på type fungerer som forventet.
- **TypesButtonsContainer**: Testet at containeren renderer riktig og håndterer flere typevalg.
- **useSessionStorage**: Tester at SessionStorage fungerer.

Vi har også benyttet snapshot-testing, men ikke på alle komponenter. Etter diskusjoner med ChatGPT og studass, har vi valgt å snapshot-teste utvalgte komponenter fremfor alle. Å teste alt kan føre til mange falske positive feilmeldinger ved små, ikke-funksjonelle endringer, og gjør vedlikeholdet mer tungvint. Snapshot-tester bør heller ikke brukes på komponenter der utseendet eller strukturen er kritisk for funksjonaliteten, mens mindre eller dekorative komponenter kan testes med enklere interaksjonstester. Dette gir mer robuste og meningsfulle tester som faktisk fanger reelle problemer. Før vi tok denne beslutningen, testet vi eksempelvis BackButton, ArrowRight og ArrowLeft, og har derfor besluttet å ikke teste komponenter som HeartIcon og andre små elementer.

## Kvalitetssikring av kode:

Gruppa har implementert en rekke metoder for å kunne kvalitetssikre koden i prosjektet løpende under utvikling. Dette innebærer at alle medlemmene blir automatisk satt som reviewer når en pull-request blir lagd. Grunnen til dette er fordi vi mener alle medlemmene i gruppa har kunnskapen til å gi gode og krtitiske vurderinger av andres kode. I kombinasjon med dette har vi lagt til en rule i github repoen slik at endringer ikke kan merges inn i dev-branchen uten å ha hatt en reviewer approvet den.

Andre metoder vi har brukt for å kvalitetsikre koden er bruk av en CI pipeline. Denne CI pipelinen er for å sjekke at koden kan installere dependencies, builder, at testene kjører gjennom og at både linting og prettier checks går igjennom. Dette er for å sikre kvaliteten på koden alltid er opp til våre standarder. Pipelinen bruker runners som kjører på gruppas virtuelle maskin.

## Bruk av KI:

I prosjektet har vi brukt kunstig intelligens gjennom ChatGPT til flere formål, blant annet for å ta stilling til valg: slik som det å forklare hvordan vi benytter TanStack Query, og illustrere hvordan vi bruker snapshots. Vi har kvalitetssikret informasjonen og forslagene fra ChatGPT ved å dobbeltsjekke dokumentasjon for teknologiene vi bruker, samt gjennomført research og diskutert med foreleser og studass. Ved å bruke ChatGPT på en strukturert og gjennomtenkt måte har vi kunnet lære mye, samtidig som vi har skrevet kode som fungerer godt og gir et profesjonelt og ryddig resultat i prosjektet. I tillegg er code review essensielt, da det sikrer at koden følger standarder satt i gruppen.

## Andre relevante informasjon

---

Vi ønsker å presisere at vår opprinnelige plan var å utvikle koden i dev-branchen, og deretter overføre ferdigstilt kode til main. For å støtte denne arbeidsflyten satte vi derfor dev som default.

Siden vi startet prosjektet før gruppene i emnet ble formelt etablert, fikk vi tilgang til et eksisterende repository tidlig i løpet. Da prosjektet offisielt ble startet, ble main satt som standard- og protected branch. Dette skjedde imidlertid etter at vi allerede hadde startet arbeidet i dev. Dette er grunnen til at hoveddelen av prosjektet vårt ligger i dev-branchen.

Vi har avklart dette med emneansvarlig, og valgt å beholde strukturen slik for å unngå konflikter ved endring. I prosjekt 2 vil vi derfor bruke main som default, og forgreine oss videre fra en egen dev-branch.

### Projektet er utviklet av:

---

- Sylvia Suet Wai Yung, <sylvia.yung@ntnu.no>
- Jennica Duong, <jennica.duong@ntnu.no>
- Gustav Skrefsrud, <gustaskr@stud.ntnu.no>
- Nicolay Emil Fremstad Løvlie, <nelovlie@stud.ntnu.no>
