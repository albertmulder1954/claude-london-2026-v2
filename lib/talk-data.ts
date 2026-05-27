export type TrackId = "intro" | "claude-code" | "platform" | "prompting" | "agents" | "engineering" | "cloud";

export interface QuizVraag {
  vraag: string;
  opties: string[];
  correct: number;
  uitleg: string;
}

export interface Talk {
  id: number;
  titel: string;
  ondertitel: string;
  youtubeId: string;
  duur: string;
  track: TrackId;
  niveau: "Beginner" | "Gemiddeld" | "Gevorderd";
  leerdoelen: string[];
  samenvatting: string;
  quiz: QuizVraag[];
}

export interface Track {
  id: TrackId;
  label: string;
  kleur: string;
  badge: string;
  bg: string;
  border: string;
}

export const tracks: Track[] = [
  { id: "intro",       label: "Introductie",        kleur: "text-emerald-700", badge: "bg-emerald-600", bg: "bg-emerald-50", border: "border-emerald-200" },
  { id: "claude-code", label: "Claude Code",         kleur: "text-blue-700",    badge: "bg-blue-600",    bg: "bg-blue-50",    border: "border-blue-200" },
  { id: "platform",    label: "Platform & Modellen", kleur: "text-violet-700",  badge: "bg-violet-600",  bg: "bg-violet-50",  border: "border-violet-200" },
  { id: "prompting",   label: "Prompting & Design",  kleur: "text-amber-700",   badge: "bg-amber-600",   bg: "bg-amber-50",   border: "border-amber-200" },
  { id: "agents",      label: "Agents",              kleur: "text-rose-700",    badge: "bg-rose-600",    bg: "bg-rose-50",    border: "border-rose-200" },
  { id: "engineering", label: "Engineering & Scale", kleur: "text-cyan-700",    badge: "bg-cyan-600",    bg: "bg-cyan-50",    border: "border-cyan-200" },
  { id: "cloud",       label: "Cloud & Enterprise",  kleur: "text-slate-700",   badge: "bg-slate-600",   bg: "bg-slate-50",   border: "border-slate-200" },
];

export const niveauKleur: Record<string, string> = {
  Beginner:  "bg-green-100 text-green-700",
  Gemiddeld: "bg-amber-100 text-amber-700",
  Gevorderd: "bg-red-100 text-red-700",
};

export const talks: Talk[] = [
  {
    id: 1,
    titel: "Opening Keynote",
    ondertitel: "Introductie van het 'Code with Claude 2026' evenement in London en de visie van Anthropic op AI-native software development",
    youtubeId: "6amLO7I9xdg",
    duur: "46:27",
    track: "intro",
    niveau: "Beginner",
    leerdoelen: [
      "Begrijpen wat Anthropic's visie is op AI-native software development",
      "De grote lijnen kennen van Claude's huidige en toekomstige mogelijkheden",
      "Weten welke thema's aan bod komen tijdens de Code with Claude 2026 conferentie",
      "De context snappen van hoe Claude Code past in de bredere AI-ontwikkelstrategie",
    ],
    samenvatting: `## De visie achter Code with Claude 2026

De Opening Keynote van de Code with Claude 2026-conferentie in London zet de toon voor wat Anthropic beschouwt als een fundamentele verschuiving in hoe software wordt gebouwd. De centrale boodschap is duidelijk: we bevinden ons niet in een tijdperk van AI als hulpmiddel, maar in het begin van AI als infrastructuur voor de volledige software-engineering workflow.

Anthropic positioneert Claude Code niet als een geavanceerde autocomplete-tool, maar als een volwaardige engineering-partner. Het verschil is fundamenteel: een autocomplete-tool suggesteert regels code; een engineering-partner begrijpt architectuurkeuzes, stelt vragen bij onduidelijke requirements, voert tests uit en itereert op basis van feedback — alles binnen één sessie.

## Wat AI-native development werkelijk betekent

De keynote maakt een scherp onderscheid tussen organisaties die AI 'gebruiken' en organisaties die AI-native zijn. Bij traditionele AI-adoptie wordt een LLM-chatbot naast de bestaande werkwijze geplaatst: een engineer schrijft code, vraagt soms aan Claude wat iets betekent, en continueert. Bij AI-native development is de verhouding omgekeerd: Claude voert de implementatietaken uit, terwijl de engineer stuurt, beoordeelt en architecturale beslissingen neemt.

Dit heeft verstrekkende gevolgen voor teamstructuur, processen en de definitie van senioriteit. Een senior engineer in een AI-native organisatie is niet per se iemand die snel code schrijft, maar iemand die excelleert in het formuleren van complexe problemen, het beoordelen van AI-output op correctheid en het bewaken van architecturale integriteit.

> De productiviteitswinst bij AI-native teams ligt niet in '10x sneller coderen' maar in het elimineren van de cognitieve overhead rond routinetaken — waardoor engineers meer mentale ruimte hebben voor de moeilijke problemen.

## De huidige stand van Claude Code

Tijdens de keynote wordt de stand van Claude Code per medio 2026 geschetst. Claude Code is inmiddels in staat tot:

- **Autonome multi-file refactoring**: Claude Code analyseert afhankelijkheden tussen bestanden en voert consistente refactors uit over de hele codebase, inclusief het bijwerken van tests.
- **Proactieve debugging**: In plaats van te wachten op een specifieke foutmelding, detecteert Claude Code potentiële problemen tijdens code review en stelt fixes voor.
- **Context-bewuste architectuuradviezen**: Met voldoende projectcontext via CLAUDE.md geeft Claude Code adviezen die passen bij de bestaande codebase-conventies, niet generieke best practices.
- **Sub-agent orkestratie**: Claude Code kan deeltaken delegeren aan gespecialiseerde sub-agents, waardoor parallel werk mogelijk wordt binnen één workflow.

## De rol van Anthropic's veiligheidsonderzoek

Een belangrijk element van de keynote is de uitleg van hoe Anthropic's veiligheidsonderzoek direct van invloed is op Claude Code's mogelijkheden. Antropic's Constitutional AI-aanpak en het werk aan interpretabiliteit zijn niet losgekoppeld van de productfuncties — ze zijn de fundering. Claude Code is ontworpen om betrouwbaar, voorspelbaar en eerlijk te zijn in zijn handelen, ook wanneer het autonome taken uitvoert.

Dit is relevant voor engineering-teams die Claude Code inzetten voor taken met directe productie-impact: de betrouwbaarheid van de agent is niet alleen een kwestie van technische nauwkeurigheid, maar ook van gedragszekerheid.

## De conferentie-agenda als strategische roadmap

De keynote schetst de thema's van de 24 talks als een coherente roadmap voor AI-native development:

- **Claude Code & agentic workflows**: De technische kern van wat mogelijk is
- **Platform & modellen**: Hoe je de juiste tools en modellen kiest
- **Prompting & design**: De kunst van effectieve AI-sturing
- **Agents**: Van simpele agents naar complexe, autonome systemen
- **Engineering & scale**: Hoe teams en organisaties meegroeien
- **Cloud & enterprise**: Deployment in gereguleerde, grootschalige omgevingen

## Praktische implicaties voor IT-professionals

Voor een senior developer of architect die de conferentie bijwoont, zijn de key takeaways van de Opening Keynote:

- **Herdefinieer je definitie van productiviteit**: Het gaat niet meer om regels code per dag, maar om features per sprint en architecturale beslissingen per kwartaal.
- **Investeer in prompten als vaardigheid**: De kwaliteit van je Claude-interacties is direct gerelateerd aan de kwaliteit van je instructies. Dit is een leerbare vaardigheid.
- **Begin met CLAUDE.md**: Het opzetten van een goede projectcontextdocumentatie is de hoogste-ROI eerste stap voor elke engineering-team.
- **Plan voor versnellende capabilities**: De modellen van volgend jaar zullen significant beter zijn dan die van vandaag. Ontwerp je architectuur en processen zo dat je van die verbetering direct kunt profiteren.

De Opening Keynote is meer een strategisch manifest dan een technische presentatie — het zet het kader waarbinnen alle andere talks betekenis krijgen.`,
    quiz: [
      { vraag: "Wat is het centrale thema van de 'Code with Claude 2026' conferentie in London?", opties: ["Het verbeteren van chatbots", "AI-native software development met Claude", "De lancering van een nieuw taalmodel", "Cloud-migratie met AI-tools"], correct: 1, uitleg: "De conferentie focust op AI-native development: hoe teams Claude inzetten om software sneller en slimmer te bouwen." },
      { vraag: "Welk bedrijf organiseert de Code with Claude 2026 conferentie?", opties: ["OpenAI", "Google DeepMind", "Anthropic", "Microsoft"], correct: 2, uitleg: "Anthropic, de maker van Claude, organiseert deze developer-conferentie." },
      { vraag: "Wat onderscheidt 'AI-native' development van traditioneel software ontwikkelen?", opties: ["AI schrijft alle code zonder menselijke input", "AI-tools zijn geïntegreerd in elk deel van de development workflow", "Je gebruikt uitsluitend Python", "Deployment gebeurt automatisch zonder CI/CD"], correct: 1, uitleg: "AI-native betekent dat AI-tools structureel zijn ingebed in de ontwikkelworkflow — van design tot deployment." },
      { vraag: "Voor welk type professional is de Code with Claude 2026 conferentie primair bedoeld?", opties: ["Alleen voor data scientists", "Marketingprofessionals die AI willen gebruiken", "Developers, engineers en teams die Claude inzetten voor softwareontwikkeling", "Alleen voor Anthropic-medewerkers"], correct: 2, uitleg: "De conferentie richt zich op developers en engineering teams die Claude praktisch inzetten in hun werk." },
      { vraag: "Wat is de verwachte impact van Claude Code op software development teams?", opties: ["Minder samenwerking tussen engineers", "Hogere productiviteit en nieuwe mogelijkheden voor teams van elke omvang", "Vervanging van alle junior developers", "Alleen nuttig voor grote enterprise teams"], correct: 1, uitleg: "Claude Code verhoogt de productiviteit en stelt teams — groot én klein — in staat meer te doen met minder handmatig werk." },
    ],
  },
  {
    id: 2,
    titel: "Beyond the basics with Claude Code",
    ondertitel: "Geavanceerde technieken voor Claude Code: van eenvoudige taken naar complexe, meerstaps workflows",
    youtubeId: "tuY2ChJIx48",
    duur: "47:20",
    track: "claude-code",
    niveau: "Gemiddeld",
    leerdoelen: [
      "Geavanceerde Claude Code-patronen toepassen voor complexe ontwikkeltaken",
      "Meerstaps workflows opzetten die verder gaan dan simpele code-generatie",
      "Leren hoe je Claude Code effectief stuurt met context en instructies",
      "Best practices toepassen voor productief gebruik van Claude Code in een team",
    ],
    samenvatting: `## Van basisgebruik naar geavanceerde Claude Code-workflows

Deze talk richt zich op engineers die al bekend zijn met Claude Code maar verder willen gaan dan eenvoudige code-generatie. De spreker — een ervaren engineer die Claude Code dagelijks in productie gebruikt — deelt de patronen en technieken die het verschil maken tussen occasioneel gebruik en structureel verhoogde productiviteit.

## CLAUDE.md als fundament

Het meest impactvolle element van gevorderd Claude Code-gebruik is een goed onderhouden CLAUDE.md-bestand. Dit bestand fungeert als het geheugen en de context die Claude meekrijgt bij elke sessie. De talk bespreekt de anatomie van een effectieve CLAUDE.md in detail:

- **Projectoverzicht**: Een beknopte beschrijving van wat het systeem doet, de doelgroep en de kern-architectuur
- **Tech stack en conventies**: Welke frameworks, libraries en codeerstandaarden worden gebruikt
- **Veelgemaakte fouten**: Expliciete waarschuwingen voor patronen die Claude moet vermijden in dit specifieke project
- **Workflow-instructies**: Hoe Claude tests moet uitvoeren, hoe de deployment-pipeline werkt, welke linters actief zijn
- **Kritieke bestanden**: Welke bestanden de architecturale kern vormen en altijd in ogenschouw genomen moeten worden

> Een CLAUDE.md die in 10 minuten is geschreven levert direct merkbaar betere output dan geen CLAUDE.md. Besteed echter tijd aan iteratieve verbetering: voeg toe wat je mist, verwijder wat contraproductief blijkt.

## Plan Mode: denken vóór doen

Een van de meest krachtige, maar onderbenutte functies van Claude Code is Plan Mode. Voordat Claude begint met het schrijven van code, maakt het eerst een gedetailleerd plan van aanpak. Dit is met name waardevol bij:

- Complexe refactors die meerdere bestanden raken
- Nieuwe features met onduidelijke architecturale implicaties
- Bug-fixes waarbij de root cause niet meteen duidelijk is

Het plan bevat typisch: welke bestanden worden gewijzigd, in welke volgorde, wat de risico's zijn en hoe getest wordt. De engineer kan het plan beoordelen en bijsturen voordat er één regel code is aangepast. Dit vermindert herbouw-cycli drastisch.

## Context window management

Een veelgemaakte fout bij gevorderd Claude Code-gebruik is het negeren van context window-gebruik. Naarmate een sessie vordert en meer bestanden worden geladen, stijgt het tokengebruik. Wanneer het context window te vol raakt, daalt de kwaliteit van de output merkbaar — Claude 'vergeet' eerder gegeven instructies of maakt inconsistente keuzes.

De aanbevolen aanpak:
- Gebruik \`/compact\` proactief, rond 50% context window gebruik — niet pas wanneer de kwaliteit al zichtbaar daalt
- Begin lange, complexe taken als nieuwe sessie met de relevante context opnieuw geladen
- Gebruik sub-agents voor geïsoleerde deeltaken zodat de hoofd-sessie schoon blijft

## Meerstaps workflows met sub-agents

De talk demonstreert hoe je Claude Code kunt configureren om complexe taken te delegeren aan sub-agents. Een praktisch voorbeeld: bij het refactoren van een grote module kan Claude Code een sub-agent aanwijzen voor het schrijven van unit tests, terwijl de hoofd-agent de implementatie aanpast. Beide werken parallel, waarna de resultaten worden geïntegreerd.

Deze architectuur vereist een duidelijke taakdefinitie per sub-agent: welke tools mogen ze gebruiken, welke bestanden mogen ze aanpassen en wat is hun exacte opdracht. Te veel autonomie per sub-agent leidt tot conflicterende wijzigingen; te weinig leidt tot inefficiëntie.

## Geavanceerde shell-integratie

Gevorderd gebruik van Claude Code gaat verder dan tekstuele instructies. De talk bespreekt hoe je Claude Code integreert met:

- **Pre-commit hooks**: Claude Code kan automatisch worden aangeroepen bij commits om code-kwaliteitschecks uit te voeren
- **CI/CD-integratie**: Claude Code als stap in de pipeline die failing tests analyseert en fixsuggesties genereert
- **Geautomatiseerde codereviews**: Claude Code als eerste reviewer die standaard issues afvangt zodat menselijke reviewers zich focussen op architectuur

## Team-standaardisering

De spreker besteedt aandacht aan hoe je Claude Code-gebruik standaardiseert over een heel engineering-team. Kernpunten:

- Sla CLAUDE.md op in version control zodat alle teamleden dezelfde context hebben
- Documenteer team-specifieke Claude Code-workflows in een gedeeld runbook
- Organiseer regelmatige sessies waar teamleden succesvolle prompts en workflows delen
- Definieer team-normen: wanneer gebruik je Plan Mode, hoe lang mag een sessie duren, wanneer start je opnieuw

De ROI van team-standaardisering is hoog: de kennis van de beste Claude Code-gebruiker in het team wordt beschikbaar voor iedereen, zonder dat iedereen zelf alles hoeft uit te vinden.

## Conclusie

De kern van deze talk is dat Claude Code een multiplicator is die schaalt met de kwaliteit van je input. Een senior engineer die Claude Code goed stuurt — met goede CLAUDE.md, tactisch gebruik van Plan Mode en doordachte sub-agent-architectuur — levert consistent betere resultaten dan iemand die ad-hoc prompts gooit naar een leeg project. De investering in het leren van geavanceerde technieken betaalt zich direct terug in reproduceerbare kwaliteitswinst.`,
    quiz: [
      { vraag: "Wat bedoelt de spreker met 'beyond the basics' in Claude Code?", opties: ["Gebruik van betaalde API-functies", "Complexe, meerstaps workflows en geavanceerde sturing van Claude", "Integratie met externe databases", "Gebruik van oudere Claude-versies"], correct: 1, uitleg: "Beyond the basics gaat over hoe je Claude Code inzet voor complexe workflows, niet alleen voor eenvoudige code-completie." },
      { vraag: "Welk element is het meest cruciaal voor effectieve Claude Code-sessies?", opties: ["De snelheid van je internetverbinding", "Een goed gevuld CLAUDE.md met projectcontext", "Het gebruik van de nieuwste IDE", "Het aantal bestanden in je project"], correct: 1, uitleg: "CLAUDE.md geeft Claude projectspecifieke context en instructies, wat de kwaliteit van de output sterk verbetert." },
      { vraag: "Hoe kun je Claude Code het best sturen bij complexe taken?", opties: ["Door alles in één lange prompt te zetten", "Door Plan Mode te gebruiken vóór uitvoering", "Door de taak te splitsen over meerdere sessies zonder context", "Door alleen codebestanden open te laten"], correct: 1, uitleg: "Plan Mode laat Claude eerst de aanpak uitstippelen voordat er code wordt geschreven, wat fouten en herbouwcycli voorkomt." },
      { vraag: "Wat is een van de grootste valkuilen bij gevorderd Claude Code-gebruik?", opties: ["Te weinig tokens gebruiken", "Context window vol laten lopen zonder tussentijds te comprimeren", "Geen gebruik maken van shortcuts", "Te snel naar de volgende taak gaan"], correct: 1, uitleg: "Een vol context window leidt tot kwaliteitsverlies. Gebruik /compact proactief rond 50% gebruik." },
      { vraag: "Hoe schaal je Claude Code-gebruik effectief naar een heel engineering team?", opties: ["Elke developer werkt volledig zelfstandig met eigen instellingen", "Door gedeelde CLAUDE.md bestanden en gestandaardiseerde workflows in het team", "Door één persoon alle Claude Code-sessies te laten uitvoeren", "Door Claude Code alleen te gebruiken voor code reviews"], correct: 1, uitleg: "Gedeelde CLAUDE.md-bestanden en teamafspraken over workflows zorgen voor consistentie en efficiëntie op teamniveau." },
    ],
  },
  {
    id: 3,
    titel: "Running an AI-native engineering org",
    ondertitel: "Hoe je een engineering-organisatie opbouwt die AI als kern heeft, niet als add-on",
    youtubeId: "IA5LWIGqnyM",
    duur: "26:38",
    track: "engineering",
    niveau: "Gemiddeld",
    leerdoelen: [
      "Begrijpen wat het verschil is tussen een AI-native org en een traditionele org die AI gebruikt",
      "Leren hoe je processen en cultuur aanpast voor AI-native werken",
      "Inzien welke rollen en verantwoordelijkheden veranderen in een AI-native organisatie",
      "Praktische stappen kennen om de transitie naar AI-native te maken",
    ],
    samenvatting: `## AI-native engineering: meer dan tools

Het verschil tussen een organisatie die AI-tools gebruikt en een AI-native organisatie is structureel, niet gradueel. Deze talk — gegeven vanuit de praktijkervaring van een engineering-leider bij een scale-up die de transitie heeft doorgemaakt — beschrijft wat AI-native echt betekent op organisatieniveau en hoe je de transitie realiseert.

## De kern van het onderscheid

Een traditionele engineering-org die AI adopteert, plaatst AI-tools naast de bestaande workflow. Engineers gebruiken GitHub Copilot voor autocomplete, vragen Claude soms om uitleg en gebruiken ChatGPT voor het schrijven van documentatie. AI is een optioneel hulpmiddel, vergelijkbaar met een zoekmachine.

Een AI-native engineering-org heeft AI structureel ingebed in elke stap van de development lifecycle:

- **Requirements**: Claude analyseert user stories en signaleert ambiguïteiten
- **Design**: Claude genereert architectuurvarianten op basis van requirements
- **Implementatie**: Claude Code schrijft implementaties op basis van gedetailleerde specs
- **Testing**: Claude genereert testcases inclusief edge cases die mensen over het hoofd zien
- **Review**: Claude voert een eerste kwaliteitscheck uit voordat menselijke reviewers het oppakken
- **Documentatie**: Claude schrijft en onderhoudt technische documentatie automatisch

> Het onderscheid is niet hoeveel AI je gebruikt, maar of AI wegvalt als je het uitzet. In een AI-native org valt de productiviteit dramatisch terug zonder AI — dat is het bewijs dat het structureel verweven is.

## Culturele transformatie: het moeilijkste deel

De technische transitie naar AI-native is relatief eenvoudig. De culturele transformatie is de echte uitdaging. De talk beschrijft drie weerstanden die vrijwel elke organisatie tegenkomt:

**1. "AI doet mijn werk niet goed genoeg"**
Dit is vaak een kalibratie-probleem: engineers die AI-output vergelijken met hun eigen beste werk, in plaats van met de output die ze zonder AI in dezelfde tijd zouden produceren. De juiste vergelijking is: wat kan ik in een uur produceren zonder Claude versus met Claude?

**2. "Ik verleer mijn vaardigheden"**
Een legitieme zorg, maar verkeerd geformuleerd. De vaardigheid die je 'verliest' (snel routinecode typen) is minder waardevol dan de vaardigheid die je opbouwt (complexe systemen sturen en beoordelen). Senior engineers die AI-native werken, worden beter in architectuur en probleemformulering.

**3. "Wie is verantwoordelijk voor AI-gegenereerde code?"**
Dezelfde persoon die het reviewed en accepteerde. AI-native development vereist dat engineers AI-output net zo kritisch beoordelen als code van een collega — misschien kritischer, want Claude maakt specifieke soorten fouten die mensen anders maken.

## Rolveranderingen in de AI-native org

De talk beschrijft concrete verschuivingen per rol:

**Junior engineers**: Minder tijd aan boilerplate, meer aan review en begrip van wat Claude genereert. Dit versnelt hun groei paradoxaal: door meer code te zien en te beoordelen, leren ze sneller dan door zelf langzaam te schrijven.

**Mid-level engineers**: Worden de primaire Claude Code-operators. Hun waarde ligt in het formuleren van complexe taken, het bewaken van kwaliteit en het detecteren van subtiele fouten in AI-output.

**Senior engineers / architects**: Focussen op systeem-ontwerp, het definiëren van architecturale grenzen en het beoordelen van AI-strategische keuzes. Minder handmatige implementatie, meer richting geven.

**Engineering managers**: Moeten leren hoe AI-productiviteit te meten — niet in regels code of uren gewerkt, maar in business value geleverd per periode.

## Praktische transitiestappen

De spreker presenteert een gefaseerde aanpak:

**Fase 1 – Pilot (4-8 weken)**: Selecteer 2-3 enthousiaste engineers, geef hen vrije ruimte om Claude Code te integreren in hun dagelijkse werk, meet productivity-delta en verzamel learnings.

**Fase 2 – Standaardisering (2-3 maanden)**: Op basis van pilot-learnings: schrijf team-CLAUDE.md, documenteer workflows, train het bredere team en stel duidelijke verwachtingen.

**Fase 3 – Verankering (ongoing)**: Maak AI-gebruik onderdeel van definities van done, code review-criteria en onboarding. Evalueer maandelijks wat werkt en pas aan.

## Meetbare resultaten

De talk sluit af met concrete resultaten die de spreker heeft gemeten bij organisaties die de volledige transitie hebben gemaakt:

- 40-60% verkorting van feature-delivery-cycli
- Significante verbetering van testdekking (Claude schrijft tests systematischer dan mensen)
- Snellere onboarding van nieuwe engineers door gestandaardiseerde AI-workflows
- Hogere engineer-tevredenheid door minder repetitief werk

De conclusie: AI-native is geen eindbestemming maar een continuüm. Organisaties die nu investeren in de culturele en procesmatige transitie, bouwen een compounding voordeel op dat moeilijk in te halen is.`,
    quiz: [
      { vraag: "Wat maakt een engineering org 'AI-native' in plaats van gewoon 'AI-gebruikend'?", opties: ["Ze hebben een AI-afdeling", "AI is geïntegreerd in elk aspect van de workflow, niet als los hulpmiddel", "Ze gebruiken uitsluitend AI voor code-reviews", "Ze hebben geen handmatige processen meer"], correct: 1, uitleg: "AI-native betekent dat AI structureel verweven is in alle processen, van planning tot deployment — niet als optionele extra." },
      { vraag: "Welke culturele verschuiving is nodig bij een AI-native organisatie?", opties: ["Engineers hoeven geen code meer te schrijven", "Van 'AI als hulpmiddel' naar 'AI als teamlid'", "Minder communicatie tussen teamleden", "Volledige automatisering van alle beslissingen"], correct: 1, uitleg: "De mindset verschuift: AI is niet een tool die je af en toe pakt, maar een constante partner in het werk." },
      { vraag: "Hoe verandert de rol van een software engineer in een AI-native org?", opties: ["Engineers worden overbodig", "Engineers focussen meer op sturing, review en architectuur dan op handmatig coderen", "Engineers schrijven meer boilerplate code", "De rol blijft volledig hetzelfde"], correct: 1, uitleg: "Engineers richten zich meer op hogere-orde taken: richting geven, output beoordelen en architecturale beslissingen nemen." },
      { vraag: "Wat is een van de eerste stappen om een org AI-native te maken?", opties: ["Alle bestaande tools vervangen", "Beginnen met kleine pilots en successen opschalen", "De hele codebase herschrijven met AI", "Iedereen verplichten Claude te gebruiken"], correct: 1, uitleg: "Begin klein: pilots geven inzicht in wat werkt, waarna je succesvolle patterns kunt opschalen naar het hele team." },
      { vraag: "Welke maatstaf is het meest waardevol om AI-native succes te meten?", opties: ["Aantal AI-suggesties geaccepteerd", "Snelheid van feature delivery en kwaliteit van output", "Kosten van AI-abonnementen", "Aantal regels AI-gegenereerde code"], correct: 1, uitleg: "Uiteindelijk gaat het om deliverysnelheid en outputkwaliteit — niet om hoeveel AI-suggesties engineers accepteren." },
    ],
  },
  {
    id: 4,
    titel: "Getting more out of the Claude Platform",
    ondertitel: "Diepgaand inzicht in de Claude API, SDK en platform-features voor ontwikkelaars",
    youtubeId: "QIriO1-vHYw",
    duur: "26:41",
    track: "platform",
    niveau: "Gemiddeld",
    leerdoelen: [
      "Overzicht krijgen van de volledige Claude Platform mogelijkheden voor developers",
      "Weten hoe je de Claude API en SDK optimaal inzet in je applicaties",
      "Platform-specifieke features begrijpen zoals caching, batching en streaming",
      "Leren hoe je kosten en latency optimaliseert bij platform-gebruik",
    ],
    samenvatting: `## Het Claude Platform: meer dan een API

Veel developers beginnen met Claude via een eenvoudige API-call: stuur een prompt, ontvang een response. De Claude Platform heeft echter een rijke set features die essentieel worden naarmate je applicaties schalen. Deze talk — gegeven door een Anthropic solutions engineer — biedt een systematisch overzicht van alle platform-features en wanneer je welke inzet.

## Prompt Caching: de meest onderbenutte feature

Prompt caching is waarschijnlijk de meest impactvolle platform-feature voor applicaties met herhaalde, gedeeltelijk identieke prompts. Het mechanisme: je markeert een deel van je prompt als cacheable (typisch de system prompt of een grote kennisbase), en de API onthoudt dit deel voor volgende requests.

Concrete impact:
- **Kostenreductie**: Gecachede tokens kosten significant minder dan niet-gecachede tokens
- **Latency-verbetering**: De first-token-latency daalt sterk voor requests die profiteren van de cache
- **Ideale use cases**: Applicaties met een vaste system prompt, RAG-systemen die dezelfde documenten herhaaldelijk meesturen, code-analyse tools die steeds dezelfde codebase context meegeven

\`\`\`typescript
// Voorbeeld: cacheable system prompt markeren
const response = await anthropic.messages.create({
  model: "claude-opus-4-5",
  max_tokens: 1024,
  system: [
    {
      type: "text",
      text: jeGroteSystemPrompt,
      cache_control: { type: "ephemeral" }
    }
  ],
  messages: [{ role: "user", content: userMessage }]
});
\`\`\`

> Prompt caching heeft een TTL van 5 minuten. Bij applicaties met minder dan 1 request per 5 minuten per gebruiker is de cache-hit rate laag. Plan je architectuur hier rekening mee houdend.

## Streaming: voor betere gebruikerservaring

Streaming is de standaard voor elke applicatie waarbij een gebruiker wacht op een response. In plaats van te wachten tot Claude de volledige response heeft gegenereerd, ontvang je tokens zodra ze worden gegenereerd.

Implementatiepatroon:

\`\`\`typescript
const stream = await anthropic.messages.stream({
  model: "claude-sonnet-4-5",
  max_tokens: 2048,
  messages: [{ role: "user", content: prompt }]
});

for await (const chunk of stream) {
  if (chunk.type === "content_block_delta") {
    process.stdout.write(chunk.delta.text);
  }
}
\`\`\`

De talk bespreekt ook het omgaan met streaming in browser-applicaties via Server-Sent Events (SSE), en hoe je streaming combineert met tool use — een complexer scenario waarbij streaming deels stopt tijdens tool execution.

## Batch API: voor asynchrone bulk-verwerking

De Batch API is ontworpen voor workloads die geen real-time response vereisen maar grote volumes verwerken: het analyseren van duizenden documenten, het genereren van samenvattingen voor een volledige kennisbase, of het uitvoeren van nightly evaluatie-runs.

Voordelen:
- Lagere prijs per token vergeleken met synchrone requests
- Geen rate-limit overhead bij grote volumes
- Resultaten worden asynchroon opgehaald wanneer gereed

De talk demonstreert een volledig workflow: het aanmaken van een batch-job, het pollen op voltooiing en het verwerken van resultaten — inclusief het omgaan met partieel gefaalde requests in een batch.

## Tokenbeheer en kostenstrategie

Een belangrijk deel van de talk gaat over kostenoptimalisatie. De kernprincipes:

**Model routing op taakcomplexiteit**: Gebruik Claude Haiku voor classificatietaken, eenvoudige extractie en korte Q&A; Sonnet voor de meeste productie-taken; Opus alleen voor complexe redeneer-taken. Het kostenverhouding tussen modellen maakt dit een significante besparing.

**Output-lengte beheren**: \`max_tokens\` is je eerste verdedigingslinie tegen runaway kosten. Stel het altijd in op een realistisch maximum voor jouw use case, niet op het absolute model-maximum.

**Context window efficiëntie**: Overmatige context verhoogt kosten lineair. Gebruik RAG om alleen de relevante context mee te sturen in plaats van de volledige kennisbase.

## Tool Use en structured outputs

De talk sluit af met een overzicht van tool use — de mechanisme waarmee Claude externe functies kan aanroepen. Dit is de basis voor agent-architecturen:

\`\`\`typescript
const tools = [{
  name: "get_weather",
  description: "Geeft het huidige weer voor een locatie",
  input_schema: {
    type: "object",
    properties: {
      location: { type: "string", description: "Stad of locatie" }
    },
    required: ["location"]
  }
}];
\`\`\`

Gecombineerd met structured outputs (JSON-schema-validated responses) biedt het Claude Platform een volledige toolkit voor het bouwen van betrouwbare, kostenefficiënte AI-applicaties op elke schaal.`,
    quiz: [
      { vraag: "Welke API-feature helpt bij het verlagen van latency bij herhaalde gelijksoortige requests?", opties: ["Streaming", "Prompt caching", "Batch processing", "Webhooks"], correct: 1, uitleg: "Prompt caching slaat vaste delen van de prompt op, waardoor herhaalde requests sneller en goedkoper zijn." },
      { vraag: "Wat is het voordeel van streaming responses bij de Claude API?", opties: ["Lagere kosten per token", "De gebruiker ziet de output direct terwijl Claude nog genereert", "Betere nauwkeurigheid van antwoorden", "Minder context window gebruik"], correct: 1, uitleg: "Streaming geeft een betere gebruikerservaring: tekst verschijnt direct, zonder te wachten tot de volledige response klaar is." },
      { vraag: "Voor welk gebruik geval is de Batch API het meest geschikt?", opties: ["Real-time chatbots", "Grote hoeveelheden verzoeken die geen directe response vereisen", "Video-transcriptie", "Live code-aanvulling"], correct: 1, uitleg: "Batch API verwerkt grote aantallen verzoeken asynchroon tegen lagere kosten — ideaal voor bulk-verwerking." },
      { vraag: "Hoe optimaliseer je de kosten bij gebruik van de Claude Platform API?", opties: ["Altijd het grootste model kiezen", "Caching, juiste modelkeuze per taak en batching combineren", "Zo weinig mogelijk requests sturen", "Tokens handmatig afkappen"], correct: 1, uitleg: "Kostenoptimalisatie vraagt een combinatie: caching voor herhaalde content, het juiste model per taak, en batching voor bulk-werk." },
      { vraag: "Wat is het verschil tussen de Claude API en Claude Code voor developers?", opties: ["De API is voor chatbots, Claude Code is voor webapps", "De API integreert Claude in je eigen applicaties; Claude Code is een CLI-tool voor development workflows", "Ze zijn volledig identiek", "De API vereist meer technische kennis dan Claude Code"], correct: 1, uitleg: "De API bouwt Claude in je producten in; Claude Code is een lokale CLI-tool die Claude inzet als development assistent." },
    ],
  },
  {
    id: 5,
    titel: "The prompting playbook",
    ondertitel: "Bewezen strategieën en technieken voor effectieve prompts in productie-omgevingen",
    youtubeId: "G2B0YWuJUgI",
    duur: "33:49",
    track: "prompting",
    niveau: "Beginner",
    leerdoelen: [
      "Leren welke prompting-technieken het best werken voor complexe taken",
      "Begrijpen hoe je prompts structureert voor consistente, voorspelbare output",
      "Few-shot, chain-of-thought en andere geavanceerde prompting-methoden kennen",
      "Weten hoe je prompts itereert en verbetert op basis van resultaten",
    ],
    samenvatting: `## De prompting playbook: van ad-hoc naar systematisch

Effectief prompting is een ingenieursvaardigheid, geen kunst. Deze talk presenteert een systematisch raamwerk voor het schrijven, testen en verbeteren van prompts in productie-omgevingen. De spreker — een prompt engineer met jarenlange ervaring bij het bouwen van LLM-producten — deelt concrete technieken met voorbeelden uit de praktijk.

## De anatomie van een effectieve prompt

Een productie-prompt is meer dan een vraag of instructie. De spreker beschrijft de vijf componenten die samen een robuuste prompt vormen:

**1. Rol en context**: Wie is Claude in deze context? Een juridisch analist? Een code reviewer? Een klantenservice-medewerker? Het definiëren van de rol stel Claude in staat om de juiste toon, het juiste kennisniveau en de juiste prioriteiten te hanteren.

**2. Taakdefinitie**: Wat moet er precies gebeuren? Vage instructies ("analyseer dit document") leiden tot vage output. Specifieke instructies ("identificeer de drie belangrijkste risicofactoren en rangschik ze op financiële impact") leiden tot bruikbare output.

**3. Context en constraints**: Wat weet Claude al en wat moet het weten? Welke beperkingen gelden? (Niet meer dan 500 woorden, alleen op basis van meegestuurde documenten, geen juridisch advies geven.)

**4. Output-formaat**: Hoe moet de output eruitzien? JSON? Bulletpoints? Een gestructureerd rapport? Expliciete format-instructies zijn essentieel voor productie-integratie.

**5. Randgevallen**: Wat moet Claude doen als de input niet voldoet aan verwachtingen? Ontbreekt cruciale informatie? Is de vraag buiten scope?

## Few-shot prompting in productie

Few-shot prompting — het meegeven van voorbeelden van gewenste input-output paren — is een van de meest betrouwbare technieken om consistente output te krijgen. De spreker bespreekt wanneer few-shot effectief is en wanneer niet:

**Effectief bij**:
- Specifieke output-formaten die moeilijk te beschrijven zijn maar makkelijk te illustreren
- Domein-specifiek jargon of classificaties
- Taken waarbij de toon of schrijfstijl belangrijk is

**Minder effectief bij**:
- Taken die redenering vereisen (chain-of-thought is dan beter)
- Situaties waarbij voorbeelden de bias van Claude versterken in plaats van sturen

> Een goede vuistregel: als je moeite hebt om in woorden te beschrijven wat je wilt, gebruik dan voorbeelden. Als je het makkelijk kunt beschrijven, schrijf dan een expliciete instructie.

## Chain-of-thought voor complexe redenering

Chain-of-thought prompting vraagt Claude zijn redenering stap voor stap te tonen. Dit is geen cosmetische feature — het leidt aantoonbaar tot nauwkeurigere antwoorden bij complexe problemen omdat het Claude dwingt zijn redenering te externaliseren en zo inconsistenties te detecteren.

Implementatie-varianten:

\`\`\`
# Variant 1: Open chain-of-thought
"Denk stap voor stap na voordat je antwoord geeft."

# Variant 2: Gestructureerde chain-of-thought
"Analyseer het probleem in de volgende stappen:
1. Identificeer de kernvraag
2. Identificeer relevante feiten
3. Redeneer naar een conclusie
4. Check je redenering op inconsistenties"

# Variant 3: XML-gestructureerde thinking
"Gebruik <thinking> tags voor je redenering, <answer> voor je eindantwoord."
\`\`\`

De laatste variant is bijzonder waardevol in productie omdat je de denk-stappen programmatisch kunt extraheren en afzonderlijk kunt loggen of verbergen voor eindgebruikers.

## Prompt-iteratie als ingenieursdiscipline

De talk besteedt uitgebreid aandacht aan de methodologie van prompt-verbetering. De spreker benadrukt dat prompt engineering een iteratief proces is dat systematisch moet worden aangepakt:

**Stap 1: Definieer testcases**: Voordat je een prompt schrijft, definieer je wat 'goed' betekent. Stel concrete testcases op — inclusief edge cases en verwachte outputs.

**Stap 2: Schrijf een baseline-prompt**: Begin simpel. Een uitgebreide prompt is niet altijd beter dan een eenvoudige.

**Stap 3: Evalueer systematisch**: Test elke testcase en categoriseer fouten: verkeerd formaat, verkeerde redenering, ontbrekende informatie, hallucination.

**Stap 4: Targeteer verbeteringen**: Pas de prompt aan op de meest voorkomende categorie fouten. Wijzig één ding tegelijk.

**Stap 5: Regressie-test**: Controleer na elke wijziging of eerder werkende testcases nog steeds werken.

## Structured outputs voor productie-integratie

Voor productie-integratie wil je betrouwbare, parseerbare output. De meest effectieve technieken:

\`\`\`
# JSON-output afdwingen
"Geef je antwoord UITSLUITEND als geldig JSON in het volgende formaat:
{
  "categorie": string,
  "confidence": number (0-1),
  "redenering": string,
  "aanbeveling": string
}
Geef geen tekst buiten de JSON."
\`\`\`

De spreker demonstreert ook hoe je Claude API's native JSON-mode gebruikt voor maximale betrouwbaarheid bij gestructureerde outputs.

## Productie-robuustheid: de eindtoets

Een prompt is productie-klaar als hij robuust is bij:
- Onverwachte input (lege strings, andere taal, te lange tekst)
- Adversariale input (prompt injection-pogingen)
- Randgevallen die je gebruikers daadwerkelijk produceren

De spreker sluit af met een concrete checklist voor prompt review — een praktisch instrument dat teams kunnen gebruiken als onderdeel van hun code review-proces voor prompts.`,
    quiz: [
      { vraag: "Wat is het doel van 'few-shot prompting'?", opties: ["Minder tokens gebruiken", "Claude voorbeelden geven zodat het patroon duidelijk is", "Snellere responses krijgen", "Kosten verlagen"], correct: 1, uitleg: "Few-shot prompting geeft Claude concrete voorbeelden van gewenste input-output paren, wat de output consistenter maakt." },
      { vraag: "Wat bedoelt men met 'chain-of-thought' prompting?", opties: ["Meerdere prompts achter elkaar sturen", "Claude expliciet vragen zijn redenering stap voor stap te tonen", "Gebruik van meerdere modellen tegelijk", "Prompts koppelen aan externe data"], correct: 1, uitleg: "Chain-of-thought vraagt Claude zijn denkstappen te expliciteren, wat leidt tot nauwkeurigere antwoorden bij complexe problemen." },
      { vraag: "Hoe maak je een prompt robuust voor productie-gebruik?", opties: ["Zo kort mogelijk houden", "Randgevallen specificeren, output-format vastleggen en edge cases beschrijven", "Alleen vragen stellen, geen instructies geven", "Altijd de temperatuur op 0 zetten"], correct: 1, uitleg: "Productie-prompts moeten randgevallen dekken, een helder output-formaat specificeren en duidelijke instructies geven voor uitzonderingen." },
      { vraag: "Wat is een effectieve aanpak om een slechte prompt te verbeteren?", opties: ["Het model wisselen", "Iteratief testen met concrete testcases en de prompt aanpassen op basis van resultaten", "De prompt langer maken", "Meer context weghalen"], correct: 1, uitleg: "Prompt-iteratie vraagt concrete testcases: zorg dat je weet wat 'goed' is, test systematisch en pas aan op basis van waarnemingen." },
      { vraag: "Welke techniek helpt bij het krijgen van gestructureerde output (bijv. JSON)?", opties: ["De prompt in JSON schrijven", "Expliciet het gewenste formaat specificeren met een voorbeeld in de prompt", "Altijd een korte prompt gebruiken", "De temperatuur verhogen"], correct: 1, uitleg: "Door het gewenste formaat expliciet te specificeren en een voorbeeld te geven, levert Claude consistente gestructureerde output." },
    ],
  },
  {
    id: 6,
    titel: "The capability curve",
    ondertitel: "Hoe Claude's mogelijkheden zich ontwikkelen en wat dat betekent voor developers en producten",
    youtubeId: "DNRddIEoH3c",
    duur: "26:26",
    track: "platform",
    niveau: "Beginner",
    leerdoelen: [
      "Begrijpen hoe AI-capabilities zich historisch hebben ontwikkeld",
      "Leren hoe je anticipeert op toekomstige model-verbeteringen in je product",
      "Weten welke taken nu al betrouwbaar werken en welke nog in ontwikkeling zijn",
      "De impact van capability-verbeteringen op softwarearchitectuur begrijpen",
    ],
    samenvatting: `## De capability curve: bouwen op een bewegend fundament

Een van de meest strategische uitdagingen voor engineering-teams die met AI bouwen, is dat het fundament waarop ze bouwen voortdurend verandert. Claude vandaag is significant beter dan Claude een jaar geleden, en Claude volgend jaar zal significant beter zijn dan nu. Deze talk analyseert de implicaties van die versnellende verbetering voor product- en architectuurbeslissingen.

## Wat de capability curve beschrijft

De capability curve is de grafische weergave van hoe AI-modellen verbeteren over tijd. Het patroon is niet lineair maar exponentieel accelererend op specifieke dimensies:

- **Redeneer-capaciteit**: De kwaliteit van multi-step redenering verbetert het snelst
- **Codeergeneratiekwaliteit**: Van basis autocomplete naar volledige module-implementatie
- **Context window**: Van enkele duizenden naar honderdduizenden tokens
- **Instruction following**: Betrouwbaarheid bij complexe, meerstaps instructies
- **Tool use**: Van eenvoudige function calling naar complexe agent-orkestratie

> Het meest importante inzicht: taken die vandaag onbetrouwbaar zijn voor AI, worden snel betrouwbaar. Bouw je architectuur zo dat je van die verbetering direct profiteert zonder grote aanpassingen.

## Twee soorten engineering-teams

De spreker beschrijft twee fundamenteel verschillende houdingen tegenover de capability curve:

**Statische teams** ontwerpen hun AI-integratie op de huidige capabilities. Ze handhaven hoge menselijke oversight voor alles wat nu onbetrouwbaar is, en bouwen hun processen rond de beperkingen van het model. Wanneer het model verbetert, moeten ze hun architectuur aanpassen — wat traag en kostbaar is.

**Dynamische teams** ontwerpen hun AI-integratie op de verwachte capabilities van het model over 12-18 maanden. Ze bouwen infrastructuur die menselijke oversight gradueel kan verminderen naarmate de agent-betrouwbaarheid stijgt. Ze experimenteren al met taken die nu nog inconsistent werken, zodat ze klaar zijn om die taken naar productie te brengen zodra het model er klaar voor is.

## Welke taken zijn nu betrouwbaar?

De talk biedt een praktische classificatie van taak-betrouwbaarheid per medio 2026:

**Hoog betrouwbaar (>95% correctie-vrij in productie)**:
- Code generatie voor geïsoleerde functies met duidelijke specificaties
- Tekst-extractie en -classificatie bij heldere definities
- Vertaling van technische documentatie
- Unit test generatie voor bestaande functies

**Gemiddeld betrouwbaar (70-95%, menselijke review aanbevolen)**:
- Architectuurbeslissingen bij grote codebases
- Bug-diagnose in complexe, gedistribueerde systemen
- Samenvatten van lange juridische of technische documenten
- Code-refactoring over meerdere bestanden

**Laag betrouwbaar (<70%, menselijk toezicht vereist)**:
- Volledig autonome feature-ontwikkeling van spec tot deployment
- Complexe wiskundige bewijzen
- Medische diagnose zonder verificatie
- Juridisch redeneren in specifieke jurisdicties

## Architectuurpatronen voor een bewegend fundament

De spreker beschrijft drie architectuurpatronen die goed omgaan met verbeterende capabilities:

**Patroon 1: Confidence-gebaseerde escalatie**
De agent voert taken uit en retourneert een confidence score. Onder een drempel wordt de taak geëscaleerd naar menselijke review. Naarmate het model betrouwbaarder wordt, daalt de drempel — meer taken worden autonoom afgehandeld zonder architectuurwijziging.

**Patroon 2: Shadow mode deployment**
Nieuwe agent-capabilities draaien parallel aan het bestaande systeem zonder effecten te produceren. De output wordt vergeleken met het bestaande systeem (of met menselijke beslissingen). Zodra de agent consistent goed presteert, wordt de switch gemaakt.

**Patroon 3: Progressief permissie-model**
Agents beginnen met read-only rechten. Wanneer ze betrouwbaarheid bewijzen, worden schrijfrechten in beperkte scope gegeven. Vervolgens bredere scope. Dit model schaalt mee met verbeterende capabilities zonder redesign.

## Strategische implicaties

De conclusie van de talk is strategisch van aard: de engineering-teams die nu de juiste architectuur bouwen om te profiteren van verbeterende AI, zullen over 18 maanden een significante competitieve voorsprong hebben. De teams die nu te conservatief zijn — die wachten tot AI 'goed genoeg' is — zullen die voorsprong moeilijk kunnen inhalen.

Het advies: bouw vandaag op huidige capabilities, maar ontwerp je systemen voor de capabilities van morgen.`,
    quiz: [
      { vraag: "Wat beschrijft de 'capability curve' in de context van AI-modellen?", opties: ["De leercurve van nieuwe developers", "De versnellende verbetering van AI-mogelijkheden over tijd", "De prijsontwikkeling van API-kosten", "De snelheid van code-generatie"], correct: 1, uitleg: "De capability curve beschrijft hoe AI-modellen steeds sneller verbeteren, met implicaties voor wat je vandaag en morgen kunt bouwen." },
      { vraag: "Hoe beïnvloedt de capability curve de keuze van softwarearchitectuur?", opties: ["Je bouwt altijd dezelfde architectuur", "Je ontwerpt systemen die profiteren van verbeterende AI zonder grote herbouw", "Architectuur wordt minder belangrijk naarmate AI beter wordt", "Je wacht met bouwen tot AI perfect is"], correct: 1, uitleg: "Slimme architectuur anticipeert op verbetering: bouw flexibel zodat betere modellen direct meer waarde leveren zonder grote aanpassingen." },
      { vraag: "Welke taken zijn momenteel het meest betrouwbaar voor AI-modellen zoals Claude?", opties: ["Creatief schrijven en feitelijke redenering in alle domeinen", "Gestructureerde taken met duidelijke criteria en goede context", "Taken zonder enige menselijke supervisie", "Complexe wiskundige bewijzen zonder fouten"], correct: 1, uitleg: "AI presteert het best bij goed-gedefinieerde taken met duidelijke criteria, goede context en mogelijkheid tot verificatie." },
      { vraag: "Wat is de aanbevolen strategie voor productteams bij snel verbeterende AI?", opties: ["Wachten tot de AI perfect is", "Bouwen op huidige capabilities en architectuur voorbereiden op verbeteringen", "Alleen bewezen stabiele features gebruiken", "Elke zes maanden de volledige stack herbouwen"], correct: 1, uitleg: "Bouw nu op huidige krachten, maar ontwerp je systeem zo dat verbeterende AI direct meer waarde kan leveren." },
      { vraag: "Hoe verandert de verhouding mens-AI naarmate capabilities toenemen?", opties: ["Mensen worden volledig overbodig", "AI neemt meer routinetaken over, mensen focussen op hoger-orde beslissingen", "De verhouding blijft stabiel", "Mensen moeten meer technische kennis opdoen om AI te gebruiken"], correct: 1, uitleg: "Bij betere capabilities neemt AI meer routine en implementatietaken over, terwijl mensen meer richten op richting en beoordeling." },
    ],
  },
  {
    id: 7,
    titel: "Designing with Claude: From prompt to production",
    ondertitel: "Hoe je Claude inzet in het design-proces, van eerste prompt tot werkend product",
    youtubeId: "Uvl-tRga98g",
    duur: "28:00",
    track: "prompting",
    niveau: "Gemiddeld",
    leerdoelen: [
      "Leren hoe je Claude effectief inzet in de design-fase van een product",
      "Begrijpen hoe je van een initiële prompt naar productiewaardige output gaat",
      "Technieken kennen voor iteratief design met Claude",
      "Weten hoe je UI/UX-feedback vertaalt naar effectieve prompts",
    ],
    samenvatting: `## Van prompt naar productie: Claude in het designproces

Design is traditioneel een iteratief, menselijk proces waarbij intuïtie, gebruikersinzicht en esthetisch oordeel centraal staan. Claude verandert niet de aard van dit proces, maar versnelt het dramatisch en maakt nieuwe vormen van iteratie mogelijk. Deze talk — gegeven door een product designer met een technische achtergrond — beschrijft hoe Claude structureel is geïntegreerd in het designproces, van eerste schets tot productie-ready component.

## Claude als iteratieve designpartner

De fundamentele verschuiving die de talk beschrijft: Claude is geen vervanger van de designer, maar een uitbreidingsorgaan. Waar een designer normaal één variant kan uitwerken per uur, kan Claude met goede prompts in diezelfde tijd tientallen varianten genereren. De designer's waarde verschuift naar het beoordelen, curereren en synthetiseren van die varianten.

Dit vereist een andere manier van werken. De designer moet leren:
- Designbriefs te schrijven die gedetailleerd genoeg zijn voor Claude om mee te werken
- Designvarianten kritisch te evalueren op criteria die verder gaan dan esthetiek
- Feedback te formuleren die Claude kan vertalen naar de volgende iteratie

> Het verschil tussen een mediocre Claude-designinteractie en een uitstekende is bijna altijd de kwaliteit van de brief. Investeer 20 minuten in een goede brief en bespaar uren aan iteratieronden.

## De anatomie van een effectieve designbrief

De talk loopt door een praktisch template voor designbriefs aan Claude:

**Contextlaag**: Wat is het product, wie zijn de gebruikers, wat is de use case van dit specifieke scherm of component?

**Functionele vereisten**: Welke acties moet de gebruiker kunnen uitvoeren? Welke informatie moet zichtbaar zijn? Welke hiërarchie is er in de content?

**Designsysteem-context**: Welke kleuren, typografie en spacing-schaal worden gebruikt? Zijn er bestaande componenten waarop voortgebouwd moet worden?

**Stijlprincipes**: Professioneel en minimalistisch? Speels en energiek? Warme B2C-toon? Enterprise-functioneel?

**Technische constraints**: Responsive? Mobile-first? Welk framework (Tailwind, Material, etc.)?

**Voorbeeld-referenties**: Noem bestaande producten die qua stijl in de richting gaan van wat je zoekt.

## Iteratieve verfijning: de workflow in de praktijk

De talk demonstreert een end-to-end designworkflow voor een dashboard-component:

**Ronde 1**: Brede verkenning. Claude genereert 3-4 fundamenteel verschillende layoutvarianten op basis van de brief. De designer selecteert de meest veelbelovende richting.

**Ronde 2**: Verdieping. Claude werkt de gekozen richting uit met meer detail — exacte spacing, typografische hiërarchie, color states (hover, active, disabled).

**Ronde 3**: Edge cases. Claude genereert varianten voor edge cases: wat als de data leeg is? Wat bij heel lange teksten? Wat op een smal scherm?

**Ronde 4**: Productie-ready. Claude genereert de uiteindelijke implementatie in het gewenste framework, inclusief accessibility-attributen en responsive breakpoints.

## Gebruikersfeedback vertalen naar prompts

Een cruciale vaardigheid is het vertalen van gebruikersfeedback — vaak vaag en subjectief — naar concrete prompt-instructies. De talk geeft praktische voorbeelden:

| Gebruikersfeedback | Prompt-instructie |
|---|---|
| "Het voelt te druk" | "Vergroot de witruimte rondom elk element met 50%. Verwijder de achtergrondkleur van de secundaire sectie." |
| "Het is niet duidelijk wat ik moet doen" | "Maak de primaire call-to-action 2x groter. Voeg een korte instructieve subtitle toe onder de pagina-titel." |
| "Het ziet er niet professioneel uit" | "Vervang de border-radius van 16px door 4px. Gebruik een meer neutrale kleurpallet. Verwijder decoratieve elementen." |

## Van design naar implementatie

De talk sluit af met het sluiten van de gap tussen design en implementatie. Claude kan niet alleen designconcepten genereren, maar ook direct de implementatie in React/Tailwind/Next.js schrijven op basis van een goedgekeurd design. Dit elimineert de traditionele 'handoff' fase — het vertalen van Figma-designs naar code — en versnelt de time-to-production dramatisch.

De spreker demonstreert live hoe een goedgekeurde designvariant wordt omgezet naar een productie-ready React component met correcte TypeScript types, accessibility-attributen en responsive gedrag.`,
    quiz: [
      { vraag: "Wat is de meest effectieve manier om Claude in te zetten voor UI/UX design?", opties: ["Alleen voor het genereren van copy", "Als iteratieve samenwerkingspartner die varianten genereert op basis van gedetailleerde briefings", "Voor het vervangen van de designer", "Alleen voor het documenteren van bestaande designs"], correct: 1, uitleg: "Claude werkt het best als iteratieve partner: geef een gedetailleerde briefing, beoordeel varianten en stuur bij met feedback." },
      { vraag: "Hoe zorg je dat Claude consistente designs genereert die bij je merk passen?", opties: ["Vraag Claude altijd om 'mooie' designs", "Geef brand guidelines, kleurschema's en voorbeelden mee in de prompt", "Gebruik altijd hetzelfde model", "Laat Claude zelf de stijl bepalen"], correct: 1, uitleg: "Consistentie komt van duidelijke brand guidelines in de prompt: kleuren, typografie, stijlprincipes en concrete voorbeelden." },
      { vraag: "Wat is de meest effectieve workflow van prompt naar productie?", opties: ["Één perfecte prompt schrijven en direct deployen", "Itereren: ruwe output → verfijning → beoordeling → productie-ready versie", "Altijd handmatig de AI-output herschrijven", "Meerdere modellen parallel gebruiken en de beste kiezen"], correct: 1, uitleg: "Iteratie is key: begin met een ruwe versie, verfijn op basis van feedback en beoordeling, totdat de output productierijp is." },
      { vraag: "Hoe verwerk je gebruikersfeedback effectief in Claude-prompts?", opties: ["Negeer gebruikersfeedback — Claude weet beter", "Vertaal concrete feedback naar specifieke prompt-aanpassingen", "Vraag Claude zelf de feedback te interpreteren zonder context", "Gebruik feedback alleen voor de volgende versie, niet voor lopende iteraties"], correct: 1, uitleg: "Concrete feedback vertalen naar prompt-aanpassingen is essentieel: hoe specifieker de instructie, hoe beter Claude aansluit op wensen." },
      { vraag: "Welke informatie helpt Claude het meest bij het genereren van productie-waardige UI?", opties: ["Alleen de naam van het product", "Target audience, use case, technische constraints en stijlrichtlijnen", "Een lijst van gewenste features", "De bestaande codebase zonder uitleg"], correct: 1, uitleg: "Claude heeft context nodig: wie gebruikt het, waarvoor, welke technische beperkingen zijn er en wat is de gewenste look-and-feel." },
    ],
  },
  {
    id: 8,
    titel: "Building with Claude on Google Cloud",
    ondertitel: "Claude integreren in Google Cloud-infrastructuur: Vertex AI, GKE en serverless oplossingen",
    youtubeId: "l8fxVYIP4HQ",
    duur: "24:38",
    track: "cloud",
    niveau: "Gemiddeld",
    leerdoelen: [
      "Weten hoe je Claude toegankelijk maakt via Google Cloud Vertex AI",
      "Leren hoe je Claude-gebaseerde applicaties deployet op Google Cloud infrastructuur",
      "Begrijpen hoe Google Cloud services samengaan met Claude voor enterprise-toepassingen",
      "Best practices kennen voor veiligheid en compliance bij Claude op Google Cloud",
    ],
    samenvatting: `## Claude op Google Cloud: enterprise-grade AI-integratie

Google Cloud en Anthropic hebben een strategisch partnerschap dat Claude beschikbaar maakt via Google Cloud Vertex AI — het platform voor enterprise AI-workloads. Deze talk, gegeven door een Google Cloud solutions architect samen met een Anthropic-engineer, behandelt de volledige technische stack voor het bouwen van productie-Claude-applicaties op GCP.

## Vertex AI als toegangspoort

Claude is via Vertex AI beschikbaar als fully managed model — je hoeft geen eigen inference-infrastructuur te beheren. De integratie verloopt via de Vertex AI SDK, die een vertrouwde interface biedt voor teams die al werken met Google Cloud.

\`\`\`python
import anthropic

# Claude via Vertex AI initialiseren
client = anthropic.AnthropicVertex(
    region="us-east5",
    project_id="jouw-project-id"
)

message = client.messages.create(
    model="claude-opus-4-5@20241022",
    max_tokens=1024,
    messages=[{"role": "user", "content": "Analyseer dit rapport."}]
)
\`\`\`

Het voordeel van deze aanpak: authenticatie verloopt via Google's IAM-systeem, niet via een aparte Anthropic API-sleutel. Dit vereenvoudigt het credential-beheer significant in enterprise-omgevingen waar IAM al volledig is ingericht.

## Enterprise security via GCP-native tooling

Een van de grootste voordelen van Claude via Vertex AI is de integratie met GCP's enterprise-beveiligingsinfrastructuur:

**VPC Service Controls**: Begrens Claude-API-aanroepen tot je VPC-perimeter. Externe aanroepen naar de Vertex AI API worden geblokkeerd voor resources buiten je perimeter — cruciaal voor data-soevereiniteit.

**Cloud Audit Logs**: Elke API-aanroep naar Claude via Vertex AI wordt gelogd in Cloud Audit Logs. Dit geeft volledige auditability — wie heeft wat gevraagd, wanneer en met welke response.

**IAM Fine-grained Access**: Beheer wie in jouw organisatie Claude-aanroepen mag doen via IAM-rollen en -policies. Je kunt teams beperken tot specifieke Claude-versies of request-types.

**CMEK**: Customer-managed encryption keys bieden volledige controle over data-encryptie — vereist in veel gereguleerde sectoren.

> Voor organisaties in gereguleerde sectoren (financiën, zorg, overheid) is de GCP-native compliance-infrastructuur een fundamenteel voordeel. SOC 2, ISO 27001, HIPAA-eligibility en meer zijn standaard beschikbaar via Vertex AI.

## Deployment-architecturen op GCP

De talk bespreekt drie deployment-architecturen voor Claude-gebaseerde applicaties:

**Architectuur 1: Serverless met Cloud Run**
Voor API-backends die Claude-aanroepen orkestreren. Cloud Run schalt automatisch op basis van load en betaalt per request — ideaal voor workloads met variabele traffic.

\`\`\`yaml
# Cloud Run service configuratie
apiVersion: serving.knative.dev/v1
kind: Service
metadata:
  name: claude-api-backend
spec:
  template:
    spec:
      containers:
      - image: gcr.io/jouw-project/claude-backend
        env:
        - name: GOOGLE_CLOUD_PROJECT
          value: "jouw-project-id"
\`\`\`

**Architectuur 2: GKE voor agent-workloads**
Voor langlopende agent-workflows is Kubernetes via GKE de betere keuze. Agents draaien als pods, kunnen horizontaal schalen en profiteren van GKE's workload identity voor veilige Vertex AI-aanroepen.

**Architectuur 3: Cloud Functions voor event-driven integraties**
Voor triggers op basis van Cloud Storage events, Pub/Sub-berichten of HTTP-triggers. Ideaal voor asynchroon verwerken van documenten, berichten of events.

## Secrets en credential management

De talk besteedt uitgebreid aandacht aan veilig credential-beheer:

- **Secret Manager**: De standaard voor het opslaan van gevoelige configuratie. Automatische rotatie, auditlogging en fine-grained access control.
- **Workload Identity**: Elimineert API-sleutels volledig. GKE-pods en Cloud Run-services authenticeren direct via hun service account identity, zonder expliciete credentials.

## Monitoring en kostenbeheersing

Een productie-Claude-deployment op GCP verdient een volledige monitoring-setup:

- **Cloud Monitoring**: Latency, error rates en token-gebruik per model en per service
- **Cloud Logging**: Structured logs van alle Claude-interacties voor debugging
- **Cloud Billing alerts**: Kostenalarmen op basis van dagelijks of maandelijks Claude-token-gebruik
- **Quotum-management**: Vertex AI quota per model voorkomen onverwachte pieken

De talk sluit af met een praktische checklist voor het opzetten van een productie-ready Claude-deployment op GCP, inclusief de vaak vergeten maar cruciale stap van disaster recovery: wat gebeurt er als Vertex AI tijdelijk niet beschikbaar is, en hoe bouw je graceful degradation in?`,
    quiz: [
      { vraag: "Via welk Google Cloud-platform is Claude beschikbaar voor enterprise-gebruik?", opties: ["Google AI Studio", "Vertex AI", "BigQuery ML", "Google Colab Enterprise"], correct: 1, uitleg: "Claude is beschikbaar via Google Cloud Vertex AI, waarmee enterprise-teams Claude kunnen integreren met bestaande GCP-infrastructuur." },
      { vraag: "Welk voordeel biedt het hosten van Claude via Google Cloud ten opzichte van directe API-aanroepen?", opties: ["Lagere tokenprijzen", "Integratie met GCP IAM, VPC en compliance-tools voor enterprise security", "Hogere response snelheid", "Toegang tot exclusieve Claude-versies"], correct: 1, uitleg: "Via GCP krijg je enterprise-grade security: VPC-integratie, IAM-toegangsbeheer en compliance-certificeringen." },
      { vraag: "Welk GCP-product is het meest geschikt voor het draaien van een Claude-gebaseerde API-backend?", opties: ["Google Sheets API", "Cloud Run of GKE voor containerized workloads", "Google Slides", "Firebase Hosting"], correct: 1, uitleg: "Cloud Run (serverless) of GKE (Kubernetes) zijn ideaal voor het draaien van Claude-gebaseerde API-backends op GCP." },
      { vraag: "Hoe handel je authenticatie af bij Claude-aanroepen vanuit Google Cloud?", opties: ["API-sleutels hardcoden in de broncode", "Service accounts en Secret Manager voor veilig beheer van credentials", "Publieke endpoints zonder authenticatie", "OAuth 2.0 voor elke afzonderlijke API-call"], correct: 1, uitleg: "Best practice: gebruik GCP Service Accounts en Secret Manager — geen hardgecodeerde sleutels, wel gecontroleerde toegang." },
      { vraag: "Welke GCP-dienst helpt bij het monitoren van Claude-API-gebruik en kosten?", opties: ["Google Analytics", "Cloud Monitoring en Cloud Billing met quota-alerts", "Google Search Console", "Firebase Performance Monitoring"], correct: 1, uitleg: "Cloud Monitoring voor latency/errors en Cloud Billing met alerts voor kostenbeheersing zijn essentieel bij productie-gebruik." },
    ],
  },
  {
    id: 9,
    titel: "Building signals that trade themselves",
    ondertitel: "Hoe Claude wordt ingezet voor autonome trading-agents die marktsignalen genereren en uitvoeren",
    youtubeId: "EOg4gY0Yln0",
    duur: "20:45",
    track: "agents",
    niveau: "Gevorderd",
    leerdoelen: [
      "Begrijpen hoe autonome trading-agents worden gebouwd met Claude",
      "Leren hoe je betrouwbare marktdata-signalen genereert met AI",
      "Inzien welke veiligheidsmaatregelen nodig zijn bij autonome financiële agents",
      "De architectuur kennen van een end-to-end AI trading workflow",
    ],
    samenvatting: `## Autonome trading-agents met Claude: architectuur en veiligheid

Deze talk presenteert een van de meest technisch uitdagende agent-toepassingen op de conferentie: volledig autonome trading-agents die marktsignalen genereren, interpreteren en uitvoeren zonder menselijke tussenkomst bij elke trade. De spreker — een quantitative developer die Claude integreert in een productie-trading-systeem — deelt de volledige architectuur inclusief de kritieke veiligheidslaag.

## Het concept: signalen die zichzelf uitvoeren

Traditionele algoritmische trading bestaat uit een vaste pipeline: data inlezen → regels toepassen → signaal genereren → trade uitvoeren. De regels zijn hardgecodeerd en kunnen niet flexibel reageren op contextuele informatie.

Het systeem dat in deze talk wordt beschreven, vervangt de rigide regellaag door Claude als redeneer-engine. Claude ontvangt:
- Real-time marktdata (koersen, volume, orderbook)
- Kwantitatieve indicatoren (RSI, MACD, Bollinger Bands, etc.)
- Nieuws-sentiment voor relevante assets
- Macro-economische context (centrale bank-signalen, earnings, events)

Claude analyseert al deze bronnen samen en genereert een gestructureerd signaal:

\`\`\`json
{
  "asset": "EURUSD",
  "richting": "long",
  "confidence": 0.73,
  "positiegrootte": "normaal",
  "stoploss": 1.0821,
  "reasoning": "ECB-persbericht suggereert hawkish toon terwijl markt dovish prijst. RSI toont oververkoop op 4u chart. Verwacht correctie van 40-60 pips.",
  "risico_factoren": ["NFP morgen", "Lage liquiditeit pre-market"]
}
\`\`\`

> Het cruciale onderscheid: Claude genereert gestructureerde beslissingen met expliciete redenering. Een aparte executie-laag voert die beslissingen uit. Claude heeft geen directe marktaccess — dit is een fundamentele veiligheidsgrens.

## De veiligheidsarchitectuur

Het veiligheidsontwerp van het systeem is hiërarchisch en redundant:

**Laag 1: Claude's eigen redenering**
Claude is geïnstrueerd om bij hoge onzekerheid conservatief te zijn. De confidence score is een harde filter: onder 0.65 wordt geen signaal gegenereerd.

**Laag 2: Regelgebaseerde guards**
De executie-laag heeft hardgecodeerde limieten die Claude niet kan overschrijven:
- Maximale positiegrootte per trade (percentage van portfolio)
- Maximaal dagelijks verlies (kill switch bij -X%)
- Verboden assets of tijdvensters (bijv. geen trades 30 minuten voor data-releases)
- Maximale dagelijkse exposure per sector

**Laag 3: Real-time monitoring**
Een apart monitoringsysteem controleert elk gegenereerd signaal op anomalieën: afwijkt het significant van historische patterns? Is de positiegrootte ongebruikelijk? Zo ja: automatische menselijke escalatie.

**Laag 4: Dead man's switch**
Als het systeem 30 minuten geen gezond heartbeat ontvangt (netwerk, API-fout, onverwachte state), worden alle open posities automatisch gesloten.

## Data-architectuur en signaalverwerking

De talk beschrijft de data-pipeline in detail:

**Real-time data**: WebSocket-verbindingen naar market data providers (Reuters, Bloomberg) voor tick-data. Verwerkt in een stream-processing pipeline (Apache Kafka of Google Pub/Sub) die data normaliseert en verrijkt.

**Feature engineering**: Kwantitatieve features worden berekend door een aparte service — Claude doet dit niet zelf. Door features te pre-berekenen en als gestructureerde input aan Claude te geven, verminder je latency en vergroot je reproduceerbaarheid.

**Nieuws-integratie**: Nieuws-feeds worden gescoord op relevantie voor het portfolio (entity recognition, sentiment) voordat ze aan Claude worden aangeboden. Ongefilterde nieuws-feeds zouden het context window overspoelen.

## Backtesting en validatiemethodologie

Voordat het systeem live ging, heeft het een streng validatieproces doorlopen:

**Backtesting**: Historische marktdata van 5 jaar, met simulatie van real-time conditions (inclusief slippage, spread, liquiditeitsbeperkingen). Resultaat: performance metrics die statistisch significant beter zijn dan benchmark.

**Paper trading**: 3 maanden real-time paper trading naast het live systeem. Vergelijking van gegenereerde signalen met marktuitkomsten zonder daadwerkelijk kapitaal te riskeren.

**Gefaseerde live introductie**: Start met 5% van het beschikbare kapitaal. Na 4 weken stabiele werking: 25%. Na 3 maanden: volledig kapitaal.

## Conclusie en beperkingen

De spreker is expliciet over de beperkingen. Dit systeem werkt goed in liquid, data-rijke markten (forex, large-cap equities). Het is minder geschikt voor illiquide markten of situaties met fundamentele regime-shifts die buiten de trainingsdata vallen. Menselijk toezicht blijft noodzakelijk — dit is geen 'fire and forget' systeem maar een krachtige multiplicator voor een competent trading-team.`,
    quiz: [
      { vraag: "Wat is het kernconcept van 'signals that trade themselves'?", opties: ["Handmatig trading-algoritmen schrijven", "Autonome AI-agents die marktsignalen identificeren en zelfstandig uitvoeren", "Geautomatiseerde rapportages over markttrades", "Claude als chatbot voor beleggers"], correct: 1, uitleg: "Het concept gaat over volledig autonome agents die de hele cyclus doorlopen: dataverzameling → signaaldetectie → uitvoering." },
      { vraag: "Welke veiligheidsmaatregel is cruciaal bij autonome financiële agents?", opties: ["Snelheid boven alles", "Duidelijke limieten, kill-switches en menselijke goedkeuring voor grote transacties", "Volledig autonome uitvoering zonder menselijke interventie", "Gebruik van publieke data zonder validatie"], correct: 1, uitleg: "Veiligheid vraagt harde grenzen: maximale transactiegroottes, kill-switches en escalatieregels voor menselijk toezicht." },
      { vraag: "Welke data-bronnen zijn het meest waardevol voor AI-trading-signalen?", opties: ["Alleen historische koersdata", "Combinatie van marktdata, nieuws, alternatieve data en sentiment-analyse", "Alleen social media-posts", "Uitsluitend overheidsstatistieken"], correct: 1, uitleg: "De sterkste signalen komen uit gecombineerde bronnen: marktdata, nieuws, alternatieve data en sentimentanalyse samen." },
      { vraag: "Hoe valideert je een AI-trading-agent vóór live deployment?", opties: ["Direct live gaan en real-time monitoren", "Backtesting op historische data, paper trading en gefaseerde live-introductie", "De agent zichzelf laten valideren", "Validatie is niet nodig bij AI-agents"], correct: 1, uitleg: "Validatie gaat stapsgewijs: backtesting op historische data, paper trading met real-time data, en pas daarna gefaseerd live." },
      { vraag: "Wat is de rol van Claude in een trading-agent-workflow?", opties: ["Als enige beslisser voor alle trades", "Als redeneer-engine die signalen interpreteert en gestructureerde outputs geeft voor executie", "Alleen voor documentatie", "Als database voor marktdata"], correct: 1, uitleg: "Claude fungeert als redeneer-engine: het interpreteert complexe marktdata en genereert gestructureerde beslissingen die een executielaag uitvoert." },
    ],
  },
  {
    id: 10,
    titel: "Picking the right model",
    ondertitel: "Hoe je het juiste Claude-model kiest voor elke taak op basis van kosten, snelheid en kwaliteit",
    youtubeId: "P0uMXS6emHA",
    duur: "31:40",
    track: "platform",
    niveau: "Beginner",
    leerdoelen: [
      "De verschillen begrijpen tussen Claude Haiku, Sonnet en Opus",
      "Weten hoe je de juiste trade-off maakt tussen kosten, snelheid en kwaliteit",
      "Leren hoe je model-selectie integreert in je applicatiearchitectuur",
      "Best practices kennen voor het testen van modelkeuzes in productie",
    ],
    samenvatting: `## Het juiste Claude-model kiezen: een framework voor engineers

Een van de meest praktische en direct toepasbare talks op de conferentie. De spreker — een Anthropic engineer — geeft een systematisch framework voor het kiezen tussen Claude Haiku, Sonnet en Opus op basis van de specifieke kenmerken van de taak. De talk is gespekt met concrete use cases, performance benchmarks en kostenberekeningen.

## De drie modellen: positionering en karakter

**Claude Haiku**
Geoptimaliseerd voor snelheid en efficiëntie. Haiku is het snelste model in de Claude-familie, met de laagste latency en de laagste prijs per token. Het is ontworpen voor taken die:
- Een hoge request-frequentie hebben (duizenden per uur)
- Eenvoudige redenering vereisen
- Lage tolerantie hebben voor latency (interactieve toepassingen)
- Budget-gevoelig zijn

Typische use cases: classificatie van klantvragen, eenvoudige extractie van gestructureerde data, spelling- en grammaticacontrole, routing van berichten naar de juiste afdeling.

**Claude Sonnet**
Het workpaard voor de meeste productietoepassingen. Sonnet biedt de beste balans tussen kwaliteit, snelheid en kosten. Het is substantieel capabeler dan Haiku bij complexe taken, terwijl het significant goedkoper en sneller is dan Opus.

Typische use cases: code-generatie en -review, het samenvatten van lange documenten, complexe Q&A-toepassingen, gestructureerde data-analyse, chatbots die genuanceerde gesprekken voeren.

**Claude Opus**
Het krachtigste model voor de meest complexe taken. Opus is significant duurder en langzamer dan Sonnet, maar levert duidelijk betere resultaten bij taken die diepe redenering, nuance en creativiteit vereisen.

Typische use cases: complexe technische analyses, uitgebreide code-architectuurreviews, juridische documentanalyse, wetenschappelijke redenering, creatieve taken die hoge kwaliteit vereisen.

> De meest voorkomende fout: Opus gebruiken voor taken waarvoor Sonnet voldoende is. Het kostenverhouding tussen Opus en Haiku is typisch 30-50x. Een applicatie die Opus gebruikt voor classificatietaken betaalt 30-50x te veel.

## Het beslissingsframework

De spreker presenteert een praktisch beslisboom:

**Stap 1: Wat is de taak-complexiteit?**
- Eenvoudig (classificatie, extractie, routing) → Haiku
- Gemiddeld (samenvatting, generatie, analyse) → Sonnet als startpunt
- Complex (diep redeneren, nuanceerde creativiteit, architectuuranalyse) → Opus

**Stap 2: Wat zijn de latency-vereisten?**
- <500ms first token → Haiku of Sonnet
- <2s first token → Sonnet of Opus
- Asynchroon (geen real-time) → Alle modellen mogelijk, Batch API overwegen

**Stap 3: Wat is het volume?**
- >1000 requests/uur → Kosten zijn kritiek; begin met Haiku of Sonnet
- <100 requests/uur → Kwaliteit kan domineren over kosten; Sonnet of Opus

**Stap 4: Test met echte data**
Nooit model-selectie baseren op intuïtie alleen. Test de top 2 kandidaten op representatieve voorbeelden uit je daadwerkelijke productie-data.

## Model routing in de architectuur

De talk beschrijft hoe je model routing implementeert in een productiesysteem — het dynamisch kiezen van het juiste model per request op basis van taakkenmerken:

\`\`\`python
def kies_model(taak_type: str, document_lengte: int, urgentie: str) -> str:
    if taak_type == "classificatie":
        return "claude-haiku-4-5"
    elif taak_type == "samenvatting" and document_lengte > 50000:
        return "claude-opus-4-5"  # Lang document vereist meer context-handling
    elif urgentie == "hoog":
        return "claude-haiku-4-5"  # Snelheid prioriteit
    else:
        return "claude-sonnet-4-5"  # Standaard workpaard
\`\`\`

Dit patroon — model routing — is standaard in productiesystemen. Het stelt je in staat om per request de beste kosten-kwaliteits-verhouding te bereiken.

## Evaluatiemethodologie

Een belangrijk deel van de talk gaat over hoe je modelkeuzes evalueert:

**Kwantitatieve metrics**: Nauwkeurigheidsscores op heldere taken (classificatie-accuracy, BLEU/ROUGE voor samenvatting), latency percentiles (p50, p95, p99), en kosten per succesvolle output.

**Kwalitatieve evaluatie**: Voor open-ended taken (code-generatie, creatief schrijven) is menselijke evaluatie onvermijdelijk. Gebruik een rubric met duidelijke criteria zodat evaluatie consistent en herhaalbaar is.

**A/B-testen in productie**: Stuur een percentage van echte productie-traffic naar het kandidaat-model, meet de business-metrics (gebruikerstevredenheid, conversie) en maak op basis daarvan de definitieve keuze.

## Context window en modelkeuze

De spreker besteedt aandacht aan context window als factor in modelkeuze. Grotere context windows zijn niet altijd beter — ze zijn ook duurder. Bij lange documenten is het soms efficiënter om RAG te gebruiken (alleen relevante fragmenten meesturen) dan het volledige document aan een groot-context-model te geven.

De conclusie: modelkeuze is een empirische discipline. Begin met het beslissingsframework, test grondig en reviseer op basis van data.`,
    quiz: [
      { vraag: "Welk Claude-model is het meest geschikt voor eenvoudige, snelle taken met lage latency?", opties: ["Claude Opus", "Claude Sonnet", "Claude Haiku", "Ze zijn allemaal even snel"], correct: 2, uitleg: "Claude Haiku is geoptimaliseerd voor snelheid en efficiëntie — ideaal voor eenvoudige taken waar latency belangrijk is." },
      { vraag: "Wanneer kies je voor Claude Opus boven Sonnet of Haiku?", opties: ["Altijd, omdat het het beste model is", "Bij complexe redeneer-taken, nuanceerde analyse of creatieve taken die maximale kwaliteit vereisen", "Bij taken met een strak tijdsbudget", "Bij grote hoeveelheden eenvoudige verzoeken"], correct: 1, uitleg: "Opus is voor de zwaarste taken: complexe analyse, nuanceerde redenering of creativiteit waarbij kwaliteit boven snelheid gaat." },
      { vraag: "Hoe test je welk model het beste werkt voor jouw specifieke use case?", opties: ["Altijd het duurste model kiezen", "A/B testen met representatieve voorbeelden en kwaliteitsmetrics meten", "Het model kiezen op basis van naam", "Alleen op prijs selecteren"], correct: 1, uitleg: "Test met echte use-case voorbeelden: meet kwaliteit, latency en kosten, en kies het model dat de beste balans biedt." },
      { vraag: "Wat is een veelgebruikte strategie voor kostenoptimalisatie bij model-gebruik?", opties: ["Altijd het goedkoopste model gebruiken", "Routing: eenvoudige taken naar Haiku, complexe naar Sonnet of Opus", "Eén model voor alles gebruiken om consistentie te waarborgen", "Modellen combineren in één request"], correct: 1, uitleg: "Model routing stuurt taken naar het meest efficiënte model: Haiku voor simpel, Sonnet voor gemiddeld, Opus voor complex." },
      { vraag: "Hoe beïnvloedt de context-window grootte de modelkeuze?", opties: ["Alle modellen hebben dezelfde context-window", "Bij grote documenten of lange conversaties moet je rekening houden met het context-window per model", "Context-window is niet relevant voor modelkeuze", "Grotere context-windows zijn altijd beter"], correct: 1, uitleg: "Verschillende modellen hebben verschillende context-windows. Bij lange documenten of conversaties is dit een relevante factor in je keuze." },
    ],
  },
  {
    id: 11,
    titel: "Memory and dreaming for self learning agents",
    ondertitel: "Hoe agents geheugen opbouwen en zelflerend worden door gesimuleerde 'droom'-cycli",
    youtubeId: "IGo225tfF2I",
    duur: "21:34",
    track: "agents",
    niveau: "Gevorderd",
    leerdoelen: [
      "Begrijpen hoe langetermijngeheugen werkt in AI-agents",
      "Leren wat 'dreaming' betekent als mechanisme voor agent-leren",
      "Architectuurpatronen kennen voor geheugenopslag en -retrieval in agents",
      "Inzien hoe agents zichzelf kunnen verbeteren door ervaringsopbouw",
    ],
    samenvatting: `## Geheugen en zelfleren in AI-agents

Een van de fundamentele beperkingen van standaard LLM-gebaseerde agents is hun gebrek aan persistente geheugen. Elke conversatie begint met een leeg geheugen; de agent weet niets van eerdere interacties, gemaakte fouten of opgebouwde domeinkennis. Deze talk beschrijft architectuurpatronen die dit probleem oplossen en agents in staat stellen te leren van ervaring.

## Het geheugenprobleem van LLM-agents

Claude's context window is groot maar niet onbeperkt, en het is vluchtig: zodra de sessie eindigt, verdwijnt de context. Voor agents die langetermijntaken uitvoeren of over lange perioden opereren, is dit fundamenteel ontoereikend.

De talk beschrijft vier categorieën agent-geheugen:

**1. In-context geheugen**: De informatie in het huidige context window. Snel, direct beschikbaar, maar vluchtig en begrensd.

**2. Extern kortetermijngeheugen**: Een database (Redis, DynamoDB) die de sessie-state bijhoudt. Persistent over API-calls, maar typisch alleen relevant voor de huidige taak of gebruikersinteractie.

**3. Extern langetermijngeheugen**: Een vectordatabase (Pinecone, Weaviate, ChromaDB) die semantisch doorzoekbare kennis opslaat. Dit is de kern van lerende agents: ervaringen worden opgeslagen en teruggehaald op basis van relevantie.

**4. Parametrisch geheugen**: Kennis baked in het model zelf via fine-tuning. Meest robuust maar ook meest kostbaar om bij te werken.

> De meeste productie-agents die zelfleren implementeren, gebruiken externe langetermijngeheugen via een vectordatabase. Dit biedt de beste balans tussen flexibiliteit, kosten en relevantie-kwaliteit.

## De vectordatabase als agent-geheugen

De talk gaat diep in op hoe een vectordatabase als langetermijngeheugen functioneert voor agents:

**Opslaan van ervaringen**:
Wanneer een agent een taak voltooit, slaat hij een samenvatting op van de taak, zijn aanpak en het resultaat:

\`\`\`python
# Ervaring opslaan na taakvoltooiing
ervaring = {
    "taak_beschrijving": "Analyseer sentiment van klantenreviews",
    "aanpak": "Grouped per product, filtered op verified purchase",
    "resultaat": "Accuracy 94% op test set",
    "lessen": ["Verified reviews betrouwbaarder dan unverified", "Lange reviews hebben rijkere sentiment-signalen"],
    "timestamp": datetime.now().isoformat()
}
vectordb.upsert(id=uuid4(), vector=embed(ervaring), metadata=ervaring)
\`\`\`

**Ophalen van relevante ervaringen**:
Bij een nieuwe taak zoekt de agent semantisch naar vergelijkbare eerdere ervaringen:

\`\`\`python
nieuwe_taak = "Classificeer klantencommentaren op urgentie"
relevante_ervaringen = vectordb.query(
    vector=embed(nieuwe_taak),
    top_k=3,
    filter={"resultaat_kwaliteit": {"$gte": 0.85}}
)
# Relevante ervaringen worden meegegeven als context aan Claude
\`\`\`

## Het 'dreaming' concept: offline verwerking

Het meest innovatieve concept in deze talk is 'dreaming' — een term die bewust is geleend van neurowetenschappelijk onderzoek naar hoe de menselijke hersenen geheugen consolideren tijdens slaap.

Bij agents is dreaming een **offline verwerkingsfase** die los staat van actieve taakuitvoering:

1. **Ervaringsverzameling**: De agent heeft 100 taken uitgevoerd. Al deze ervaringen zijn opgeslagen in de vectordatabase.

2. **Patroonextractie**: In de dreaming-fase analyseert Claude de verzamelde ervaringen op patronen: welke aanpakken werken consistent goed? Welke fouten worden herhaald? Welke taakomstandigheden leiden tot slechtere resultaten?

3. **Kennisconsolidatie**: De gevonden patronen worden opgeslagen als hogere-orde kennis — niet als individuele ervaringen maar als algemene lessen:
   - "Bij taken met weinig context altijd verduidelijkende vragen stellen"
   - "Tool X faalt frequent bij inputs >10MB; gebruik tool Y als alternatief"
   - "Gebruikers in segment B verwachten beknoptere antwoorden"

4. **Gedragsaanpassing**: Bij volgende taken raadpleegt de agent niet alleen individuele ervaringen maar ook de geconsolideerde kennis uit dreaming-sessies.

## Architectuurconsideraties

De talk beschrijft de technische architectuur voor een volledig zelflerende agent:

- **Asynchroon dreaming**: Dreaming-sessies draaien als achtergrondprocessen (cron-jobs of event-triggered), zodat ze actieve taakuitvoering niet vertragen.
- **Versioning van kennis**: Elke dreaming-sessie produceert een versioned kennisbestand. Dit maakt rollback mogelijk als een dreaming-sessie verkeerde conclusies trekt.
- **Evaluatie van geleerde kennis**: Nieuwe kennis wordt geëvalueerd op een heldset van bekende goede antwoorden voordat hij in productie gaat.

## Praktische toepassingen

De spreker sluit af met concrete toepassingsgebieden waar zelflerend agent-geheugen de grootste waarde biedt:

- **Klantenservice-agents**: Leren welke antwoorden voor welk type klant het best werken
- **Code-review-agents**: Accumuleren van project-specifieke kwaliteitsnormen en common patterns
- **Research-agents**: Bouwen van een domein-specifieke kennisbase die over tijd rijker wordt
- **Monitoring-agents**: Leren wat 'normaal' is voor een systeem en anomaliedetectie verbeteren`,
    quiz: [
      { vraag: "Wat bedoelt men met 'dreaming' voor AI-agents?", opties: ["Agents die creatieve verhalen genereren", "Een offline fase waarin agents eerdere ervaringen verwerken om toekomstige prestaties te verbeteren", "Random gedrag buiten werktijden", "Slaapstand voor energiebesparing"], correct: 1, uitleg: "Dreaming is een offline verwerkingsfase: de agent analyseert eerdere ervaringen, destilleert lessen en verbetert zijn aanpak." },
      { vraag: "Welk type geheugen is het meest geschikt voor een agent die honderden taken uitvoert?", opties: ["Alle data in het context window bewaren", "Een vectordatabase voor semantisch doorzoekbaar langetermijngeheugen", "Een hardgecodeerde kennisbase", "Elk gesprek volledig herstarten"], correct: 1, uitleg: "Vectordatabases laten agents semantisch relevant geheugen ophalen zonder het volledige context window te vullen." },
      { vraag: "Hoe leert een self-learning agent van eerdere fouten?", opties: ["Door altijd dezelfde aanpak te herhalen", "Door ervaringen op te slaan, te analyseren en aanpakken aan te passen op basis van uitkomsten", "Door menselijke feedback handmatig in te voeren", "Agents kunnen niet leren van fouten"], correct: 1, uitleg: "Self-learning agents slaan ervaringen op, analyseren successen en mislukkingen, en passen hun strategie iteratief aan." },
      { vraag: "Wat is een uitdaging bij langetermijngeheugen in agents?", opties: ["Te weinig data opslaan", "Relevante herinneringen selecteren zonder irrelevante ruis te introduceren", "Geheugen te snel wissen", "Alle herinneringen even zwaar wegen"], correct: 1, uitleg: "De uitdaging is relevantie: het agent moet de meest relevante herinneringen ophalen en niet overspoeld worden door irrelevante data." },
      { vraag: "Welke architectuur maakt het makkelijkst om agents te laten leren van collectieve ervaringen?", opties: ["Geïsoleerde agents zonder data-deling", "Gedeeld geheugen of kennis-distillatie waarbij agents van elkaars ervaringen leren", "Agents die alleen op hun eigen context draaien", "Handmatige kennisoverdracht door mensen"], correct: 1, uitleg: "Gedeeld geheugen of kennisdistillatie laat agents profiteren van collectieve ervaringen, wat het leren versnelt." },
    ],
  },
  {
    id: 12,
    titel: "What legal agents inherit from coding agents: Lessons from Legora",
    ondertitel: "Hoe ervaringen uit coding-agents direct toepasbaar zijn op juridische AI-agents bij Legora",
    youtubeId: "nho1YAEPuwA",
    duur: "28:43",
    track: "agents",
    niveau: "Gemiddeld",
    leerdoelen: [
      "Leren welke agent-principes universeel toepasbaar zijn over domeinen heen",
      "Begrijpen hoe Legora juridische agents bouwt op basis van coding-agent-patronen",
      "Inzien welke unieke uitdagingen juridische agents stellen aan nauwkeurigheid en betrouwbaarheid",
      "Best practices kennen voor het overstappen van één agent-domein naar een ander",
    ],
    samenvatting: `## Van coding-agents naar juridische agents: lessen van Legora

Legora is een juridisch AI-platform dat advocatenkantoren ondersteunt bij legal research, documentanalyse en het opstellen van juridische documenten. In deze talk deelt de technische founder van Legora hoe de architect van juridische AI-agents vrijwel identiek is aan die van coding-agents — en waar de fundamentele verschillen liggen die alles moeilijker maken.

## De transfereerbare kern

De spreker begint met een verrassende stelling: 80% van de agent-architectuur die werkt voor coding-agents, werkt direct voor juridische agents. De transfereerbare principes:

**Iteratieve taakdecomposition**: Complexe taken (schrijf een contractanalyse) worden gedecomponeerd in subtaken (identificeer partijen → identificeer verplichtingen → identificeer risicoclausules → synthesiseer). Dit is identiek aan hoe coding-agents grote refactors aanpakken.

**Plan-before-execute**: De meest effectieve juridische agents plannen eerst hun onderzoeksaanpak — welke bronnen te raadplegen, in welke volgorde, welke criteria gehanteerd worden — voordat ze beginnen met uitvoering. Identiek aan Plan Mode in Claude Code.

**Tool-gebaseerde informatieopvraging**: Juridische agents roepen tools aan om wetgeving op te zoeken, jurisprudentie te doorzoeken of contractdatabases te bevragen. Structureel identiek aan hoe coding-agents bestanden lezen, tests uitvoeren en APIs aanroepen.

**Menselijk toezicht bij kritieke beslissingen**: Beide domeinen vereisen escalatie naar een mens bij hoge onzekerheid of hoogrisicobeslissingen.

> Het meest waardevolle inzicht uit deze talk: als je coding-agents bouwt, bouw je tegelijkertijd de conceptuele fundamenten voor agents in elk andere domein. De patronen zijn universeel.

## Waar juridische agents fundamenteel moeilijker zijn

Het resterende 20% is echter cruciaal — en het is precies daar waar juridische agents structureel complexer zijn:

**Geen automatische verificatie**
Bij coding-agents heb je de compiler en de tests. Code compileert of niet. Tests slagen of niet. Je kunt de output van een coding-agent snel en automatisch verifiëren.

Bij juridische agents bestaat dit niet. Een juridische redenering kan plausibel klinken maar fundamenteel incorrect zijn — gebaseerd op verkeerd begrepen wetgeving, verouderde jurisprudentie of een argumentatielogica die niet standhoudt voor een rechter. Verificatie vereist een expert-jurist.

**Nul-tolerantie voor hallucination**
In coding-agents zijn hallucinaties vervelend maar herstelbaar: de code compileert niet, de test faalt, je debugt. In juridisch werk kan een gehallucide jurisprudentie-verwijzing een zaak kosten. Legora heeft specifieke architectuurlagen gebouwd om hallucination te minimaliseren en te detecteren.

**Jurisdictie-specificiteit**
Juridische kennis is niet universeel — ze is sterk gebonden aan jurisdictie, tijdstip en sectorspecifieke regelgeving. Een agent die uitstekend presteert op Nederlands contractrecht kan volledig falen op Engels of Belgisch recht. Dit vereist domein-specifieke kennisbronnen en calibratie per jurisdictie.

## Legora's architectuur voor betrouwbaarheid

De talk beschrijft de concrete maatregelen die Legora heeft genomen om betrouwbaarheid te waarborgen:

**Citation grounding**: Elke claim van de agent moet worden ondersteund door een expliciete bronverwijzing naar een primaire rechtsbron (wet, jurisprudentie, verdrag). Niet-geciteerde claims worden gemarkeerd als onzeker.

**Multi-agent verificatie**: Een apart verificatie-agent controleert de output van de primaire agent — vergelijkbaar met code review — en markeert inconsistenties of niet-ondersteunde claims.

**Confidence scoring per claim**: In plaats van één algehele confidence score, krijgt elke individuele claim in het juridisch advies een eigen score op basis van de kwaliteit en directheid van de onderbouwing.

**Expliciete uncertainty disclosure**: Wanneer de agent onzeker is — door beperkte jurisprudentie, tegenstrijdige wetgeving of jurisdictionele ambiguïteit — communiceert het dit expliciet. Valse zekerheid is in juridisch werk gevaarlijker dan erkende onzekerheid.

## De UI/UX van juridische AI

Een interessant deel van de talk gaat over hoe juridische AI-output gepresenteerd moet worden aan advocaten. Advocaten zijn getraind om bronnen kritisch te evalueren. Ze willen:

- Directe links naar primaire bronnen
- Duidelijke onderscheid tussen feit (wet zegt X) en interpretatie (dit betekent waarschijnlijk Y)
- De mogelijkheid om de redenering van de agent te doorlopen, niet alleen de conclusie
- Versionering: als de wetgeving verandert, welke versie heeft de agent gebruikt?

Dit stelt fundamenteel andere UI-eisen dan typische chat-interfaces.

## Lessen voor agent-builders in andere domeinen

De spreker sluit af met lessen die toepasbaar zijn op elke professional die agents bouwt in een domein met hoge nauwkeurigheidsvereisten (zorg, financiën, compliance):

- Investeer vroeg in domein-specifieke evaluatie-infrastructuur
- Bouw verificatiemechanismen in de architectuur, niet als afterthought
- Werk van meet af aan samen met domeinexperts — juridische AI vereist juristen in het ontwikkelteam
- Wees expliciet over beperkingen; vertrouwen bij professionals bouw je op met eerlijkheid over wat het systeem niet kan`,
    quiz: [
      { vraag: "Welk principe erven juridische agents direct van coding-agents?", opties: ["Syntaxcontrole", "Iteratieve taakuitvoering met verificatiestappen en menselijk toezicht", "Code-compilatie", "Snelheid boven nauwkeurigheid"], correct: 1, uitleg: "De kern — iteratieve uitvoering, verificatie en menselijk toezicht — werkt in elk domein, ook het juridische." },
      { vraag: "Wat maakt juridische agents uitdagender dan coding-agents?", opties: ["Juridische taal is eenvoudiger", "Hogere eisen aan nauwkeurigheid en het ontbreken van automatische verificatiemethodes", "Juridische agents hebben minder context nodig", "Juridische taken zijn eenvoudiger af te bakenen"], correct: 1, uitleg: "Juridisch werk heeft nul tolerantie voor fouten en mist de automatische verificatie die bij code (compileren, testen) standaard is." },
      { vraag: "Hoe waarborgt Legora de betrouwbaarheid van zijn juridische agents?", opties: ["Volledig autonome agents zonder controle", "Combinatie van AI-output met menselijke review en duidelijke bronvermelding", "Alleen historische precedenten gebruiken", "Uitsluitend wetten letterlijk citeren"], correct: 1, uitleg: "Legora combineert AI-analyse met menselijke review en transparante bronvermelding — essentieel in een domein waar fouten grote gevolgen hebben." },
      { vraag: "Welke les uit coding-agents is het waardevolst voor juridische agents?", opties: ["Deployment-snelheid", "Plan Mode: eerst de aanpak uitstippelen vóór uitvoering", "Code-style conventies", "Automatisch testen van edge cases"], correct: 1, uitleg: "Plan Mode — eerst een aanpak formuleren vóór je handelt — is even waardevol in juridisch werk als in software development." },
      { vraag: "Hoe past Legora agent-output aan de behoeften van juristen aan?", opties: ["Door ruwe AI-output direct aan juristen te geven", "Door output te structureren met bronverwijzingen, confidence scores en duidelijke onzekerheden", "Door alle onzekerheden te verbergen", "Door alleen bevindingen te tonen zonder uitleg"], correct: 1, uitleg: "Juristen hebben gestructureerde output nodig: duidelijke bronnen, confidence scores en expliciete onzekerheden om goed te kunnen beoordelen." },
    ],
  },
  {
    id: 13,
    titel: "How to get to production faster with Claude Managed Agents",
    ondertitel: "Versnelde deployment van agents met Claude Managed Agents: minder infrastructuur, meer focus op logica",
    youtubeId: "zenIB7XLZxQ",
    duur: "29:04",
    track: "agents",
    niveau: "Gemiddeld",
    leerdoelen: [
      "Begrijpen wat Claude Managed Agents zijn en hoe ze deployment vereenvoudigen",
      "Leren hoe je infrastructuurcomplexiteit reduceert met Managed Agents",
      "Weten hoe je sneller van prototype naar productie gaat met Managed Agents",
      "De trade-offs kennen tussen Managed Agents en zelf-gehoste agent-infrastructuur",
    ],
    samenvatting: `## Claude Managed Agents: sneller naar productie

Het bouwen van productie-klare AI-agents is notoir tijdrovend — niet vanwege de AI-logica, maar vanwege de infrastructuur eromheen: state management, tool-orkestratie, error handling, retry-logica, logging, monitoring. Claude Managed Agents is Anthropic's antwoord: een beheerde infrastructuurlaag die dit plumbing van teams overneemt, zodat ze zich kunnen focussen op de business-logica van hun agent.

## Wat Managed Agents precies oplost

De talk begint met een eerlijke inventarisatie van wat het kost om een robuste agent zonder Managed Agents te bouwen. Een engineer bij een middelgroot bedrijf dat de overgang maakte schat dat de infrastructuurcomponenten 60-70% van de initiële engineering-investering vertegenwoordigden:

- **State management**: Bijhouden van de agent-state over meerdere tool-calls en mogelijk meerdere sessies
- **Tool execution framework**: Veilig en gecontroleerd aanroepen van externe tools
- **Error handling en retries**: Wat te doen als een tool faalt, een API een timeout geeft of Claude een onverwacht antwoord geeft
- **Conversation management**: Bijhouden van de conversatiehistorie, samenvatten van lange sessies, beheren van context window
- **Observability**: Loggen van elke stap zodat je bij problemen kunt reconstrueren wat er is gebeurd

> Managed Agents neemt al deze componenten over. Het team schrijft de business-logica (welke tools, welke instructies, welke flow) en Managed Agents zorgt voor de rest.

## De architectuur van Managed Agents

De talk beschrijft hoe Managed Agents technisch werkt:

**Agent definitie**: Je definieert je agent als een configuratie-object: welk model, welke system prompt, welke tools zijn beschikbaar, welke limieten gelden (max tokens per stap, max aantal stappen, max run-tijd).

**Execution engine**: Managed Agents' execution engine beheert de run-loop: aanroepen van Claude, verwerken van tool-aanroepen, uitvoeren van tools, terugkoppelen van resultaten. Dit is de meest complexe en foutgevoelige component — en hij is volledig door Anthropic beheerd.

**State persistentie**: De conversatiehistorie en agent-state worden automatisch persistent opgeslagen. Als een agent halfway faalt, kan hij worden hervat zonder de volledige run opnieuw te starten.

**Built-in retry logica**: Bij tijdelijke fouten (netwerk, rate limits, tool-timeouts) probeert de engine automatisch opnieuw met exponential backoff.

## Van prototype naar productie: concrete tijdswinst

De spreker presenteert een vergelijking van typische development-tijden:

| Component | Zelf bouwen | Met Managed Agents |
|-----------|------------|---------------------|
| State management | 2-3 weken | 0 (ingebouwd) |
| Tool execution | 1-2 weken | 0 (ingebouwd) |
| Error handling | 1-2 weken | 0 (ingebouwd) |
| Observability | 1-2 weken | 0 (ingebouwd) |
| Business logica | 2-4 weken | 2-4 weken |
| **Totaal** | **7-13 weken** | **2-4 weken** |

De besparing is significant — maar er zijn trade-offs.

## Wanneer Managed Agents niet de juiste keuze is

De talk is eerlijk over de beperkingen:

**Maximale controle vereist**: Als je compliance-vereisten hebt die dicteren dat elke agent-stap gelogd wordt in een intern systeem dat je zelf beheert, biedt Managed Agents minder flexibiliteit dan een zelf-gebouwde oplossing.

**Unieke executie-requirements**: Als je agent gebruik maakt van exotische tool-types, real-time bi-directionele communicatie of zeer specifieke retry-semantiek die niet overeenkomen met de ingebouwde logica.

**On-premise deployment**: Managed Agents is een cloud-dienst. Als je agent volledig on-premise moet draaien (data mag de eigen infrastructuur niet verlaten), is Managed Agents geen optie.

**Kostenstructuur**: Voor zeer hoog-volume applicaties kan de Managed Agents-pricing minder aantrekkelijk zijn dan een zelf-geoptimaliseerde infrastructuur.

## Testing en staging met Managed Agents

Een waardevol deel van de talk gaat over het testen van agents voor productie. Het aanbevolen patroon:

**Lokale mock-omgeving**: Alle tools worden gemocked zodat je deterministisch kunt testen zonder externe dependencies. Claude's responses worden ook gemocked met pre-bepaalde antwoorden voor specifieke inputs.

**Staging met echte integraties**: In staging draaien alle echte tool-integraties maar met test-data en test-systemen. Hier test je de echte interacties — timeouts, rate limits, onverwachte data.

**Canary deployment**: Nieuwe versies worden eerst naar een kleine percentage van productie-traffic gestuurd. Metrics worden vergeleken met de baseline voor een go/no-go beslissing.

De talk sluit af met de conclusie dat Managed Agents niet voor alle use cases de juiste keuze is, maar voor de meerderheid van engineering-teams die productie-agents willen bouwen een dramatische versnelling biedt.`,
    quiz: [
      { vraag: "Wat is het grootste voordeel van Claude Managed Agents voor development teams?", opties: ["Lagere AI-kosten", "Minder infrastructuur-overhead: teams focussen op business-logica in plaats van agent-plumbing", "Hogere model-kwaliteit", "Betere code-completion in IDE"], correct: 1, uitleg: "Managed Agents nemen infrastructuurtaken over (orkestratie, state, toolbeheer), zodat teams zich kunnen focussen op wat hun agent doet." },
      { vraag: "Hoe versnellen Managed Agents het pad naar productie?", opties: ["Door code automatisch te genereren", "Door standaard infrastructuurcomponenten te bieden die je anders zelf zou bouwen", "Door de agent sneller te laten redeneren", "Door testing automatisch uit te voeren"], correct: 1, uitleg: "Managed Agents bieden kant-en-klare infrastructuur: state management, tool-aanroepen, error handling — dingen die normaal weken kosten om te bouwen." },
      { vraag: "Wanneer is zelf-gehoste agent-infrastructuur beter dan Managed Agents?", opties: ["Nooit — Managed Agents zijn altijd beter", "Bij zeer specifieke compliance-vereisten, volledige controle over data of unieke infrastructuur-integraties", "Bij kleine agents", "Bij agents met weinig tools"], correct: 1, uitleg: "Zelf-hosten biedt meer controle — relevant bij strikte compliance-vereisten, data-soevereiniteit of unieke infrastructuur-integraties." },
      { vraag: "Welke functie van Managed Agents is het meest waardevol voor productie-stabiliteit?", opties: ["Automatische prompt-optimalisatie", "Ingebouwde error handling, retry-logica en state-persistentie", "Snellere GPU-toegang", "Automatische model-upgrades"], correct: 1, uitleg: "Productie-stabiliteit vraagt foutafhandeling en herstart-mogelijkheden. Managed Agents hebben dit ingebouwd, zonder dat je het zelf hoeft te bouwen." },
      { vraag: "Hoe test je een agent gebouwd met Claude Managed Agents vóór productie?", opties: ["Direct live gaan en problemen oplossen als ze optreden", "Lokaal met gemockte tools, daarna staging-omgeving met echte integraties", "Alleen unit tests schrijven voor de prompt", "Vertrouwen op Anthropic's eigen tests"], correct: 1, uitleg: "Test gelaagd: begin lokaal met mocks, daarna in een staging-omgeving met echte integraties — zo vind je problemen vóór productie." },
    ],
  },
  {
    id: 14,
    titel: "Build a production-ready agent with Claude Managed Agents",
    ondertitel: "Stap-voor-stap een robuuste, productie-waardige agent bouwen met Claude Managed Agents",
    youtubeId: "jWWsLe4Gh5Y",
    duur: "27:23",
    track: "agents",
    niveau: "Gevorderd",
    leerdoelen: [
      "Een volledig productie-waardige agent opzetten met Claude Managed Agents",
      "Tools, geheugen en orkestratie correct configureren",
      "Leren hoe je monitoring en observability inricht voor een productie-agent",
      "Best practices kennen voor veiligheid en foutafhandeling in productie-agents",
    ],
    samenvatting: `## Een productie-waardige agent stap voor stap bouwen

Dit is de meest hands-on technische talk op de conferentie. De spreker bouwt live een volledig productie-waardige agent met Claude Managed Agents: een intelligent document-verwerkingssysteem dat juridische contracten analyseert, risico's identificeert en gestructureerde rapporten genereert. De talk is zorgvuldig opgebouwd van fundament naar volledige productie-deployment.

## De agent-specificatie

Voordat er één regel code wordt geschreven, definieert de spreker de agent volledig op papier:

**Functie**: Analyseer een juridisch contract en genereer een risicosanalyse-rapport.

**Input**: Een PDF of tekstdocument met het te analyseren contract.

**Output**: Een gestructureerd JSON-rapport met geïdentificeerde risicoclausules, ernst-classificatie, aanbevelingen en bronverwijzingen.

**Tools**:
- \`extract_text\`: Extraheert tekst uit PDF
- \`search_legal_database\`: Zoekt relevante wetgeving en jurisprudentie
- \`validate_clause\`: Valideert een specifieke clausule tegen standaard juridische templates
- \`format_report\`: Formatteert de finale output als gestructureerd JSON

**Constraints**: Maximaal 10 tool-aanroepen per analyse, maximale run-tijd 5 minuten, kosten-ceiling per analyse.

## Tool-definitie en schema-ontwerp

De talk besteedt veel aandacht aan het correct definiëren van tools — dit is de meest bepalende factor voor agent-kwaliteit:

\`\`\`python
tools = [
    {
        "name": "search_legal_database",
        "description": """Zoekt de juridische database op relevante wetgeving,
        jurisprudentie en standaarddefinities. Gebruik dit tool wanneer je
        een clausule moet interpreteren in juridische context of wil
        controleren of een clausule standaard is in de sector.
        Retourneert maximaal 5 relevante resultaten met bronverwijzingen.""",
        "input_schema": {
            "type": "object",
            "properties": {
                "zoekterm": {
                    "type": "string",
                    "description": "De juridische term of clausule om te zoeken"
                },
                "jurisdictie": {
                    "type": "string",
                    "enum": ["NL", "BE", "EN"],
                    "description": "De toepasselijke jurisdictie"
                },
                "max_resultaten": {
                    "type": "integer",
                    "default": 3
                }
            },
            "required": ["zoekterm", "jurisdictie"]
        }
    }
]
\`\`\`

> De tool-beschrijving is het meest kritieke element. Claude besluit op basis van de beschrijving wanneer en hoe een tool te gebruiken. Vage beschrijvingen leiden tot suboptimaal tool-gebruik.

## Foutafhandeling op productieniveau

De talk demonstreert uitgebreid hoe foutafhandeling werkt in een productie-agent:

**Tool-fout classificatie**:
\`\`\`python
class ToolFout(Exception):
    pass

class HerstelbareFout(ToolFout):
    """Tijdelijke fout die opnieuw geprobeerd kan worden"""
    pass

class FataleFout(ToolFout):
    """Fout die handmatige interventie vereist"""
    pass

def zoek_juridische_database(zoekterm: str, jurisdictie: str) -> dict:
    try:
        resultaat = database_api.search(zoekterm, jurisdictie)
        return resultaat
    except requests.Timeout:
        raise HerstelbareFout("Database timeout — probeer opnieuw")
    except requests.ConnectionError:
        raise HerstelbareFout("Verbindingsfout — probeer opnieuw")
    except PermissionError:
        raise FataleFout("Onvoldoende rechten voor database-toegang")
\`\`\`

De Managed Agents execution engine handelt herstelbare fouten automatisch af met retry-logica. Fatale fouten worden geëscaleerd en de run wordt gestopt met een duidelijke error-message.

## Observability: weten wat er gebeurt

Een productie-agent zonder goede observability is een black box. De talk demonstreert het opzetten van volledige observability:

**Gestructureerde logging** per stap:
\`\`\`python
logger.info("agent_stap", extra={
    "run_id": run_id,
    "stap_nummer": stap,
    "tool_naam": tool_naam,
    "input_tokens": input_tokens,
    "output_tokens": output_tokens,
    "latency_ms": latency,
    "resultaat": "succes" | "fout"
})
\`\`\`

**Business metrics**:
- Percentage analyses voltooid zonder fout
- Gemiddelde run-duur per contract-type
- Gemiddelde kosten per analyse
- Distributie van geïdentificeerde risico-niveaus

**Alerting**:
- Error-rate > 5% in afgelopen 10 minuten → PagerDuty alert
- Gemiddelde kosten per analyse > drempel → Slack notificatie
- Run-duur > 4 minuten → Monitoring alert (approach ing limiet)

## Van staging naar productie

De talk sluit af met de deployment-strategie:

1. **Intern testen**: 50 echte contracten verwerken in staging, output handmatig reviewen door een jurist
2. **Beta met 5% traffic**: Nieuwe contracten gaan voor 5% naar de nieuwe agent-versie
3. **Vergelijking met baseline**: Metrics van beta vs. bestaand systeem (of menselijke analyse) vergelijken
4. **Volledige rollout**: Na 2 weken stabiele beta, volledige switch

De key-takeaway: de investering in foutafhandeling, observability en gefaseerde deployment betaalt zich terug in de vorm van een agent die betrouwbaar draait in productie zonder constant menselijke aandacht.`,
    quiz: [
      { vraag: "Wat zijn de drie kernelementen van een productie-waardige agent?", opties: ["Snelheid, kosten, populariteit", "Betrouwbare tool-integratie, robuuste foutafhandeling en observability", "Mooie UI, snelle responses, lage kosten", "Veel tools, grote context, hoge kwaliteit prompts"], correct: 1, uitleg: "Productie-agents vereisen: tools die betrouwbaar werken, foutafhandeling die graceful degradeert, en observability om problemen te detecteren." },
      { vraag: "Hoe configureer je tools correct in Claude Managed Agents?", opties: ["Tools hoeven niet geconfigureerd te worden", "Door tool-schema's met duidelijke beschrijvingen te definiëren en foutgevallen te specificeren", "Door alle tools tegelijk aan te roepen", "Door tools in de prompt te beschrijven"], correct: 1, uitleg: "Goed geconfigureerde tools hebben duidelijke schema's en beschrijvingen, zodat Claude begrijpt wanneer en hoe ze te gebruiken." },
      { vraag: "Welke monitoring is essentieel voor een productie-agent?", opties: ["Alleen error logs", "Latency, succesratio, tool-gebruik, kosten en gebruikersgedrag in combinatie", "Alleen kostenbewaking", "Alleen het bijhouden van het aantal requests"], correct: 1, uitleg: "Volledige observability vraagt meerdere metrics: latency, succesratio's, tool-aanroepen, kosten en gebruikspatronen." },
      { vraag: "Hoe zorg je dat een agent gracefully faalt bij een tool-fout?", opties: ["De agent laten crashen en herstarten", "Retry-logica met exponential backoff en fallback-gedrag zonder de gebruiker te blokkeren", "De fout altijd aan de gebruiker tonen", "Alle tools uitschakelen bij een fout"], correct: 1, uitleg: "Graceful degradation: probeer opnieuw met backoff, val terug op alternatieven en communiceer duidelijk met de gebruiker als het mislukt." },
      { vraag: "Hoe valideer je dat je agent correct gedraagt in productie?", opties: ["Vertrouwen op gebruikersmeldingen van problemen", "Geautomatiseerde monitoring met alerts, periodieke shadow tests en regelmatige output-reviews", "Alleen bij grote updates testen", "Eén keer testen vóór launch is voldoende"], correct: 1, uitleg: "Continu valideren: geautomatiseerde alerts voor afwijkingen, shadow tests om gedrag te controleren en regelmatige output-reviews." },
    ],
  },
  {
    id: 15,
    titel: "The thinking lever",
    ondertitel: "Hoe uitgebreide redeneerkapaciteit (extended thinking) van Claude te benutten voor complexe problemen",
    youtubeId: "T7KqH7kYnE4",
    duur: "21:18",
    track: "claude-code",
    niveau: "Gemiddeld",
    leerdoelen: [
      "Begrijpen wat 'extended thinking' is en wanneer je het inzet",
      "Leren hoe je de thinking-capaciteit van Claude activeert en stuurt",
      "Weten voor welke types problemen extended thinking de grootste meerwaarde biedt",
      "De trade-offs kennen tussen thinking-diepte, kosten en latency",
    ],
    samenvatting: `## Extended Thinking: de thinking lever

Claude's extended thinking is een van de meest significante capability-uitbreidingen van de afgelopen modelgeneratie. Het stelt Claude in staat om complex, meerstaps redeneerwerk expliciet te externaliseren voordat het een antwoord geeft — vergelijkbaar met hoe een ervaren engineer op papier denkt voordat hij code schrijft. Deze talk analyseert wanneer extended thinking de moeite waard is, hoe je het technisch inzet en welke valkuilen je moet vermijden.

## Wat extended thinking fundamenteel anders maakt

Standaard Claude verwerkt een prompt en genereert direct een antwoord. Het redeneerproces is impliciet en niet zichtbaar. Bij extended thinking wordt het redeneerproces geëxternaliseerd als een aparte 'thinking' blok die aan het antwoord voorafgaat.

Dit heeft drie belangrijke gevolgen:

**1. Aantoonbaar betere resultaten bij complexe problemen**
Wanneer Claude zijn redenering expliciet maakt, detecteert het inconsistenties in zijn eigen redenering die het anders zou missen. Dit leidt tot meetbaar hogere nauwkeurigheid bij wiskundige problemen, logische puzzels, complexe planningsvraagstukken en meerstaps analyses.

**2. Transparantie voor debugging**
Als het antwoord van Claude onjuist is, kun je de thinking-blok analyseren om te begrijpen waar de redenering misging. Dit versnelt het verbeteren van prompts enorm.

**3. Hogere kosten en latency**
Extended thinking genereert extra tokens — de thinking-tokens worden ook in rekening gebracht. Bij complexe taken kan de thinking-blok duizenden tokens bevatten.

## API-integratie

Extended thinking wordt ingeschakeld via een API-parameter:

\`\`\`python
import anthropic

client = anthropic.Anthropic()

response = client.messages.create(
    model="claude-opus-4-5",
    max_tokens=16000,
    thinking={
        "type": "enabled",
        "budget_tokens": 10000  # Maximaal aantal thinking-tokens
    },
    messages=[{
        "role": "user",
        "content": "Analyseer de architecturale trade-offs van een microservices vs. monolithische architectuur voor een fintech-startup die 10x wil schalen in 18 maanden."
    }]
)

# Thinking-blok en antwoord-blok zijn apart toegankelijk
for blok in response.content:
    if blok.type == "thinking":
        print("THINKING:", blok.thinking)
    elif blok.type == "text":
        print("ANTWOORD:", blok.text)
\`\`\`

De \`budget_tokens\` parameter bepaalt hoeveel tokens Claude maximaal mag besteden aan thinking. Hogere budget = diepere redenering = hogere kosten en latency.

> Je kunt de thinking-blok tonen aan eindgebruikers (transparantie) of verbergen (cleaner UX). In productie verberg je de thinking-blok typisch, maar log je hem voor debugging.

## Wanneer extended thinking de moeite waard is

De spreker presenteert een categorisering van taaktypen op basis van de meerwaarde van extended thinking:

**Hoge meerwaarde** (sterk aanbevolen):
- Multi-constraint optimalisatieproblemen (planning met tientallen afhankelijkheden)
- Wiskundige en logische bewijzen
- Complexe architectuurbeslissingen met meerdere trade-offs
- Juridische of ethische analyses met nuanceerde afwegingen
- Debugging van complexe bugs waarbij oorzaak-gevolg-chains lang zijn

**Gemiddelde meerwaarde** (situationeel nuttig):
- Uitgebreide technische analyses waarbij diepgang varieert
- Creatieve taken waarbij het denkproces het resultaat zichtbaar beïnvloedt
- Complexe Q&A waarbij het antwoord sterk afhangt van interpretatie

**Lage meerwaarde** (gebruik standard Claude):
- Eenvoudige feitenopzoekvragen
- Classificatietaken
- Samenvatten van goed-gestructureerde teksten
- Standaard code-generatie voor bekende patronen

## Budget-tokens optimalisering

Een cruciaal implementatie-detail: de juiste \`budget_tokens\` instelling bepaalt de kwaliteit-kosten-verhouding.

Te laag budget → Claude stopt het redeneren voordat het probleem volledig is doorgedacht → suboptimale antwoorden.

Te hoog budget → Claude genereert onnodige thinking-tokens → hogere kosten zonder kwaliteitswinst.

De aanbevolen aanpak: begin met een ruim budget (10.000-16.000 tokens), analyseer de daadwerkelijk gebruikte thinking-tokens over een steekproef van requests, en pas het budget aan op het 95e percentiel van gebruik.

## Extended thinking in agent-workflows

De talk beschrijft hoe extended thinking integreert in agent-architecturen. Een patroon dat bijzonder krachtig blijkt: gebruik extended thinking voor de planning-stap van een agent-run, en standaard Claude voor de uitvoering-stappen.

Dit geeft de voordelen van diep redeneren bij het formuleren van het plan (hoog ROI), zonder de kosten van extended thinking bij elke tool-aanroep (laag ROI).

De conclusie: extended thinking is een precisiemiddel, geen standaard-instelling. Ingezet op de juiste taken — complex, hoog-stakes, veel afhankelijkheden — is het een significante kwaliteitsverbetering. Ingezet overal — overkill die kosten verhoogt zonder proportioneel voordeel.`,
    quiz: [
      { vraag: "Wat is 'extended thinking' in Claude?", opties: ["Langere response-tijden", "Een modus waarbij Claude expliciet redeneert en zijn denkstappen toont vóór het antwoord", "Gebruik van een groter model", "Meerdere agents tegelijk inzetten"], correct: 1, uitleg: "Extended thinking laat Claude expliciet redeneren — de denkstappen zijn zichtbaar en leiden tot nauwkeurigere antwoorden op complexe problemen." },
      { vraag: "Voor welk type probleem levert extended thinking de meeste meerwaarde?", opties: ["Eenvoudige feitenopzoekvragen", "Complexe meerstappe problemen die diepgaande redenering vereisen", "Snelle code-aanvulling", "Korte samenvattingen van tekst"], correct: 1, uitleg: "Extended thinking schittert bij complexe problemen: wiskundig redeneren, planningsvraagstukken of situaties met meerdere afwegingen." },
      { vraag: "Wat is het nadeel van extended thinking vergeleken met standaard Claude-gebruik?", opties: ["Lagere kwaliteit", "Hogere kosten en meer latency door de extra redeneer-tokens", "Minder accurate antwoorden", "Werkt alleen in code-omgevingen"], correct: 1, uitleg: "Extended thinking genereert extra redeneer-tokens, wat hogere kosten en meer latency betekent — acceptabel voor complexe taken, niet voor eenvoudige." },
      { vraag: "Hoe activeer je extended thinking via de Claude API?", opties: ["Door 'think harder' in de prompt te zetten", "Via een specifieke API-parameter die extended thinking inschakelt", "Door een groter model te kiezen", "Extended thinking is altijd actief"], correct: 1, uitleg: "Extended thinking wordt ingeschakeld via een API-parameter — zo kun je per request kiezen wanneer de extra redeneerdiepte de kosten waard is." },
      { vraag: "Hoe gebruik je extended thinking het meest efficiënt in productie?", opties: ["Altijd inschakelen voor alle requests", "Selectief inzetten voor complexe beslissingen en standaard Claude voor eenvoudige taken", "Nooit gebruiken vanwege de kosten", "Alleen gebruiken in development, niet in productie"], correct: 1, uitleg: "Efficiënt gebruik = selectief: schakel extended thinking in waar complexiteit het rechtvaardigt, gebruik standaard Claude voor de rest." },
    ],
  },
  {
    id: 16,
    titel: "How Lovable vibecodes production software at scale",
    ondertitel: "Hoe Lovable op grote schaal AI-native software bouwt met vibe coding principes",
    youtubeId: "mhW-XXnDFSU",
    duur: "31:11",
    track: "engineering",
    niveau: "Gemiddeld",
    leerdoelen: [
      "Begrijpen wat 'vibe coding' op productieschaal betekent bij Lovable",
      "Leren hoe Lovable kwaliteits- en schaalbaarheidsuitdagingen aanpakt bij AI-gegenereerde code",
      "Inzien welke processen en tooling nodig zijn voor AI-native software in productie",
      "Best practices kennen voor het handhaven van codekwaliteit bij vibe coding",
    ],
    samenvatting: `## Lovable: vibe coding op productieschaal

Lovable is een platform waarmee niet-technische gebruikers via natuurlijke taal volledige web-applicaties bouwen — een van de meest vergaande implementaties van vibe coding in productie. In deze talk deelt de CTO van Lovable hoe zij AI-gegenereerde code op schaal beheersen: van kwaliteitscontrole tot architecturale consistentie tot het omgaan met de inherente onvoorspelbaarheid van LLM-output.

## De context: wat Lovable doet

Lovable stelt gebruikers in staat om via conversatie volledige React/Next.js applicaties te bouwen, inclusief database-integraties, authenticatie en deployment. De AI — aangedreven door Claude — schrijft letterlijk alle code. Er is geen handmatig codeerstap.

Dit plaatst Lovable in een unieke positie: zij draaien vibe coding niet als experiment of intern productiviteitstool, maar als de kern van een producten dat miljoenen mensen gebruiken om serieuze applicaties te bouwen.

> De uitdaging is fundamenteel anders dan bij interne AI-tools. Bij interne tools kun je fouten accepteren en snel herstellen. Bij een product dat gebruikers in productie draaien, zijn de gevolgen van slechte AI-output direct zichtbaar en kostbaar.

## Kwaliteitsarchitectuur: meerdere lagen

De talk beschrijft Lovable's meerdere-lagen aanpak voor kwaliteitsborging:

**Laag 1: Prompt engineering**
De system prompt die Claude's code-generatie stuurt, is na honderden iteraties geoptimaliseerd. Hij beschrijft architectuurpatronen die gevolgd moeten worden, anti-patterns die vermeden moeten worden, en expliciete instructies voor veelgemaakte fouten.

**Laag 2: Statische analyse**
Gegenereerde code wordt direct geanalyseerd door een combinatie van:
- TypeScript-compilatie (type-errors worden direct gedetecteerd)
- ESLint voor code-stijl en common issues
- Custom regels voor Lovable-specifieke patronen

**Laag 3: Semantic code review**
Een separate Claude-instantie reviewt de gegenereerde code op:
- Veiligheidsrisico's (SQL injection, XSS, exposed credentials)
- Architecturale consistentie met het bestaande project
- Performance anti-patterns

**Laag 4: Runtime verificatie**
De gegenereerde applicatie wordt in een sandbox uitgevoerd en basale functionaliteit wordt getest voor de gebruiker de wijziging ziet.

## Het schaalprobleem: consistentie over een grote codebase

Een van de moeilijkste uitdagingen die de spreker beschrijft: naarmate een gebruiker's project groeit, wordt het steeds moeilijker voor Claude om architecturaal consistent te blijven.

Een button-component die in sessie 1 op één manier is geïmplementeerd, kan in sessie 50 anders zijn geïmplementeerd — subtiel inconsistent maar voldoende om onderhoudsproblemen te veroorzaken.

Lovable's oplossing: een automatisch bijgehouden architectuurmodel dat per project de gebruikte patronen, componentstructuren en naamgevingsconventies bijhoudt. Dit model wordt meegegeven als context bij elke nieuwe generatie-request.

\`\`\`typescript
// Automatisch geëxtraheerde projectarchitectuur
interface ProjectArchitectuur {
  componentPatronen: Record<string, ComponentDefinitie>;
  stijlConventies: StijlRegels;
  dataFetchingPatroon: "react-query" | "swr" | "fetch" | "axios";
  authPatroon: AuthConfiguratie;
  routingConventie: RoutingRegels;
}
\`\`\`

## De rol van menselijke engineers bij Lovable

Ondanks dat Claude alle gebruikerscode schrijft, heeft Lovable een sterk engineering-team. Wat doen zij?

**Platformcode**: De code die de AI-generatie-pipeline zelf aanstuurt — dat schrijven mensen. Dit is de meest kritieke code en vereist de hoogste kwaliteit.

**Prompt-engineering**: Het verbeteren van de system prompt op basis van kwaliteitsanalyse van output over miljoenen generaties. Dit is een volwaardige engineering-discipline.

**Kwaliteitsinfrastructuur**: Het bouwen en onderhouden van de statische analyse, semantic review en sandbox-uitvoeringslaag.

**Architectuurbewaking**: Het bewaken van lange-termijn architecturale trends in gegenereerde code en ingrijpen wanneer systematische problemen optreden.

## Wat werkt en wat niet bij vibe coding op schaal

De spreker is openhartig over de lessen:

**Wat goed werkt**:
- Componentgebaseerde UI-generatie — Claude is uitstekend in het bouwen van React-componenten
- CRUD-operaties op databases — consistent hoge kwaliteit
- Standaard authenticatie-flows — betrouwbaar

**Wat moeilijk blijft**:
- Complexe state management over veel componenten
- Performance optimalisatie van gegenereerde code
- Veilig omgaan met gebruikersdata en permissies

De talk sluit af met een eerlijke constatering: vibe coding op schaal is haalbaar, maar vereist substantiële engineering-investering in de kwaliteitsinfrastructuur. Het is geen 'AI doet het werk terwijl wij koffie drinken' — het is 'AI doet het implementatiewerk terwijl wij de kwaliteitsomgeving bouwen en bewaken.'`,
    quiz: [
      { vraag: "Wat onderscheidt Lovable's aanpak van standaard vibe coding?", opties: ["Ze gebruiken geen AI", "Ze passen vibe coding toe op productieschaal met kwaliteitsprocessen en geautomatiseerde checks", "Ze schrijven alle code handmatig na AI-generatie", "Ze gebruiken uitsluitend open-source modellen"], correct: 1, uitleg: "Lovable schaalt vibe coding naar productie door kwaliteitsprocessen, geautomatiseerde tests en menselijke review te combineren met AI-generatie." },
      { vraag: "Hoe handhaaft Lovable codekwaliteit bij grootschalig AI-gegenereerde code?", opties: ["Door alleen kleine stukken code te genereren", "Automatische linting, testing, code reviews en architecturale guardrails", "Door AI-code nooit te reviewen — vertrouwen is sleutel", "Door elk bestand handmatig te herschrijven"], correct: 1, uitleg: "Kwaliteitshandhaving vereist meerdere lagen: automatische checks, gestandaardiseerde reviews en architecturale grenzen die AI niet mag overschrijden." },
      { vraag: "Wat is de grootste technische uitdaging bij vibe coding op schaal?", opties: ["Te veel code genereren", "Consistentie en onderhoudbaarheid van AI-gegenereerde code over een groeiende codebase", "Te weinig features beschikbaar in de modellen", "De hoge kosten van API-aanroepen"], correct: 1, uitleg: "Op schaal wordt consistentie de uitdaging: hoe zorg je dat AI-gegenereerde code over honderden modules onderhoudsbaar blijft?" },
      { vraag: "Welke rol speelt menselijke review bij Lovable's vibe coding workflow?", opties: ["Geen — AI is volledig autonoom", "Architecturale beslissingen, kwaliteitsbeoordeling en goedkeuring van kritieke wijzigingen", "Alleen voor design, niet voor code", "Alleen voor documentatie"], correct: 1, uitleg: "Mensen focussen op wat AI niet goed kan: architecturale afwegingen, beoordeling van kritieke beslissingen en kwaliteitszorg op hoog niveau." },
      { vraag: "Hoe schaalt Lovable de development capaciteit met AI?", opties: ["Door minder engineers aan te nemen", "Door AI in te zetten voor implementatie zodat engineers zich richten op architectuur en productrichting", "Door engineers te vervangen door AI", "Door alle features naar klanten te outsourcen"], correct: 1, uitleg: "AI neemt implementatiewerk over, waardoor engineers meer kunnen richten op architectuur, productrichting en kwaliteitszorg — de multiplier-factor." },
    ],
  },
  {
    id: 17,
    titel: "Building AI-native at enterprise scale",
    ondertitel: "Hoe monday.com, Doctolib en Delivery Hero AI-native bouwen op enterprise schaal",
    youtubeId: "XFaeIbL-lvE",
    duur: "29:11",
    track: "engineering",
    niveau: "Gevorderd",
    leerdoelen: [
      "Leren hoe grote enterprise-bedrijven AI-native adopteren bij schaal",
      "Begrijpen welke governance en compliance-uitdagingen enterprise AI-adoptie stelt",
      "Inzien hoe monday.com, Doctolib en Delivery Hero hun AI-strategie uitvoeren",
      "Best practices kennen voor enterprise-brede AI-rollout bij honderden engineers",
    ],
    samenvatting: `## AI-native bouwen op enterprise schaal: lessen van monday.com, Doctolib en Delivery Hero

Deze talk is een panelgesprek met engineering-leiders van drie grote Europese technologiebedrijven die elk hun eigen traject hebben doorlopen bij het adopteren van Claude op organisatieschaal. De drie perspectieven vullen elkaar aan en samen vormen ze een rijkgeschakeerd beeld van wat enterprise AI-adoptie in de praktijk betekent.

## monday.com: van pilot naar 500 engineers

monday.com — het werk management platform met honderden miljoenen gebruikers wereldwijd — rolde Claude Code uit naar meer dan 500 engineers in minder dan zes maanden. De engineering-leider beschrijft dit als de meest impactvolle maar ook meest complexe technologische verandering die het bedrijf heeft doorgevoerd.

**De aanpak**:
monday.com begon met een intern experiment waarbij 20 vrijwilligers (engineers die enthousiast waren over AI) gedurende 4 weken intensief Claude Code gebruikten. Resultaten werden gedetailleerd gemeten: delivery-snelheid, bug-dichtheid, developer-tevredenheid.

De resultaten waren overtuigend genoeg om een brede rollout te rechtvaardigen. Maar de eigenlijke uitdaging begon pas: hoe zorg je dat 480 engineers (die niet in het pilotteam zaten) Claude Code effectief adopteren?

**De oplossing**: AI-champions-programma. Uit elk engineering-squad werd één enthousiasteling aangewezen als AI-champion. Deze champions kregen verdiepingstraining, toegang tot een intern kennisdeelplatform en werden verantwoordelijk voor de adoptie en kennisdeling binnen hun squad.

> De AI-champion-aanpak is misschien de meest overdraagbare les van deze talk. Het erkent dat adoptie niet top-down kan worden opgelegd — het groeit organisch wanneer enthousiastelingen dichtbij hun collega's kennis delen.

**Resultaten na 6 maanden**:
- 85% actief gebruik van Claude Code in wekelijkse standaard (niet occasioneel)
- Gemiddeld 35% snellere feature-delivery gemeten over alle squads
- Significante verbetering in test-coverage (Claude schrijft tests systematischer)
- Verbeterde developer-tevredenheidsscores

## Doctolib: navigeren door compliance in de zorg

Doctolib — het dominante digitale gezondheidsplatform in Europa met tientallen miljoenen patiënten — opereert in een van de zwaarst gereguleerde domeinen: medische data. De CTO beschrijft hoe zij AI-adoptie mogelijk maakten zonder concessies te doen aan patiëntveiligheid en privacy.

**Het compliance-vraagstuk**:
Patiëntendata mag onder GDPR en aanvullende medische regelgeving niet buiten de EU verwerkt worden. API-calls naar externe AI-diensten zijn daarom potentieel problematisch als de data patiëntgerelateerde informatie bevat.

**De oplossing**: Strikte data-segregatie. Engineers mogen Claude volledig gebruiken voor:
- Code schrijven (geen patiëntendata)
- Test-data genereren (synthetisch, niet echt)
- Documentatie schrijven
- Architectuuranalyse

Claude wordt niet gebruikt voor verwerking van echte patiëntendata in productie.

**Governance-structuur**: Een AI-governance-comité bestaande uit engineers, juridische experts en compliance-officers beoordeelt elk nieuw Claude-use-case voordat het in productie gaat. Dit voelt traag, maar de CTO verdedigt het: "In de zorg is vertrouwen het fundament. Één ernstige privacy-incident zou tientallen jaren vertrouwen vernietigen. De vertraging is de moeite waard."

## Delivery Hero: schaalvoordeel bij 1000+ engineers

Delivery Hero — het internationale food delivery platform actief in 70+ landen — heeft de schaaluitdaging het meest extreem. Met meer dan 1000 software engineers verspreid over meerdere continenten en tijdzones.

**Het standaardisatieprobleem**:
Bij een team van 1000 engineers is standaardisatie van AI-gebruik een enorme uitdaging. Zonder coördinatie zou elk team zijn eigen CLAUDE.md-formaten, workflows en best practices ontwikkelen — wat de waarde van kennisdeling elimineert.

Delivery Hero's aanpak: een centraal AI-platform-team van 8 engineers dat:
- Een gestandaardiseerde CLAUDE.md-template onderhoudt die teams als startpunt gebruiken
- Een intern 'AI-cookbook' bijhoudt met bewezen workflows per use case
- Maandelijks 'AI-clinic' sessies organiseert waar teams successen en leerpunten delen
- Metrics bijhoudt op organisatieniveau om te zien welke teams het best presteren en van wie anderen kunnen leren

**ROI-meting**:
Delivery Hero meet AI-impact aan de hand van DORA-metrics op teamniveau. Teams die Claude Code actief gebruiken, tonen consistent betere DORA-scores — hogere deployment-frequentie, kortere lead time, lagere change failure rate.

## Gemeenschappelijke lessen

De drie sprekers sluiten af met de lessen die universeel bleken:

- Governance en adoptie zijn even belangrijk als technologie
- Top-down mandaten werken niet; organische adoptie via champions werkt wel
- Meet in business-termen, niet in AI-metrics
- Betrek compliance en juridische teams vroeg — liever trage adoptie dan een crisis`,
    quiz: [
      { vraag: "Wat is de grootste uitdaging bij enterprise-brede AI-adoptie?", opties: ["Technische integratie", "Governance, compliance en het managen van organisatorische verandering op grote schaal", "Te weinig AI-tools beschikbaar", "Kosten van API-gebruik"], correct: 1, uitleg: "Bij enterprise gaat het zelden om technologie alleen — governance, compliance en change management zijn de echte uitdagingen." },
      { vraag: "Welke aanpak kiezen enterprise-bedrijven voor een gecontroleerde AI-rollout?", opties: ["Direct alle engineers AI-tools geven zonder beleid", "Gefaseerde rollout met pilots, duidelijke richtlijnen en training", "Wachten tot concurrenten beginnen", "Alleen extern inhuren van AI-specialisten"], correct: 1, uitleg: "Gecontroleerde rollout: begin met pilots, leer wat werkt, stel duidelijke richtlijnen op en schaal op met training en governance." },
      { vraag: "Hoe gaan bedrijven zoals Doctolib (zorg) om met compliance bij AI-gebruik?", opties: ["Compliance negeren en snel innoveren", "Strikte data-governance, privacy-by-design en samenwerking met compliance-teams", "Uitsluitend on-premise AI gebruiken", "AI alleen in niet-productie omgevingen inzetten"], correct: 1, uitleg: "In gereguleerde sectoren is compliance geen afterthought: privacy-by-design, data-governance en vroege betrokkenheid van compliance zijn essentieel." },
      { vraag: "Wat is de ROI-maatstaf die enterprise-bedrijven gebruiken voor AI-adoptie?", opties: ["Aantal AI-gegenereerde regels code", "Delivery snelheid, bug-reductie, developer-tevredenheid en time-to-market verbetering", "Hoeveel engineers AI dagelijks gebruiken", "Kostenbesparing op externe contractors"], correct: 1, uitleg: "Enterprise ROI wordt gemeten aan output: snellere delivery, minder bugs, hogere developer-tevredenheid en kortere time-to-market." },
      { vraag: "Welke interne rol is cruciaal voor succesvolle enterprise AI-adoptie?", opties: ["Een AI-dictator die alle beslissingen neemt", "AI-champions per team die adoption faciliteren en kennis delen", "Extern consultancybureau dat alles regelt", "De CEO die persoonlijk alle AI-tools goedkeurt"], correct: 1, uitleg: "AI-champions per team — engineers die enthousiast zijn, kennis delen en collega's helpen — zijn de sleutel tot organische adoptie op schaal." },
    ],
  },
  {
    id: 18,
    titel: "From one person to 80: Scaling a hypergrowth engineering org with Claude Code",
    ondertitel: "Hoe een snel groeiend bedrijf van 1 naar 80 engineers schaalde met Claude Code als kern",
    youtubeId: "VueeyKcquoA",
    duur: "23:59",
    track: "engineering",
    niveau: "Gemiddeld",
    leerdoelen: [
      "Leren hoe je engineering-processen schaalt terwijl je Claude Code centraal houdt",
      "Begrijpen welke uitdagingen hypergrowth stelt aan AI-native development",
      "Inzien hoe je kennisdeling en standaardisering behoudt bij snelle groei",
      "Best practices kennen voor onboarding van engineers in een AI-native omgeving",
    ],
    samenvatting: `## Van 1 naar 80 engineers: hypergrowth met Claude Code als kern

Dit is een van de meest praktische en persoonlijke talks op de conferentie. De spreker — de founding engineer van een SaaS-scale-up die in twee jaar groeide van 1 naar 80 engineers — deelt zijn directe ervaring met het schalen van een engineering-organisatie waarbij Claude Code van dag één centraal stond.

## De beginnersfase: 1-5 engineers

In de beginnersfase was Claude Code meer een persoonlijk productiviteitstools dan een organisatorisch fenomeen. Als founding engineer bespaarde de spreker naar eigen schatting 4-6 uur per dag door Claude Code te gebruiken voor implementatietaken, testgeneratie en documentatie.

De cruciale beslissing in deze fase: alles documenteren. Elk patroon dat werkte, elke CLAUDE.md-configuratie die goed bleek, elke workflow die tijdbesparend was — gedocumenteerd in een intern kennisbestand. Op dat moment leek dit overdreven. Achteraf was het een van de meest waardevolle investeringen.

> "Documenteer alsof je morgen ziek wordt en een complete vreemde jouw werk overneemt. In een hypergrowth-bedrijf is die vreemde bijna letterlijk de nieuwe engineer die volgende maand start."

## De groeifase: 5-25 engineers

De eerste grote uitdaging kwam bij het aannemen van de eerste engineers. Zij hadden geen context van de codebase, de conventies of de AI-workflows. De spreker beschrijft drie lessen uit deze fase:

**Les 1: Onboarding moet CLAUDE.md-first zijn**
Nieuwe engineers leerden niet alleen de codebase kennen — ze leerden ook de CLAUDE.md kennen en begrijpen. De CLAUDE.md was niet alleen instructies voor Claude, maar ook documentatie van de architectuurprincipes en conventies voor mensen.

**Les 2: Pair programming met Claude Code**
Nieuwe engineers besteedden de eerste week aan intensieve pair-programming-sessies met Claude Code, begeleid door een senior engineer. Het doel: leren hoe je Claude Code effectief stuurt in de context van dit specifieke project.

**Les 3: Gedeeld CLAUDE.md in version control**
De CLAUDE.md was niet lokaal op de laptop van de founding engineer — het was in de Git-repository. Elke engineer had dezelfde context. Verbeteringen werden via pull requests ingediend en gereviewd.

## De schaalfase: 25-80 engineers

Tussen 25 en 80 engineers veranderde de organisatie fundamenteel. Meerdere teams, meerdere producten, meerdere services. De uitdagingen werden organisatorischer:

**Divergentie van CLAUDE.md**
Elk team begon kleine aanpassingen te maken aan zijn CLAUDE.md voor service-specifieke context. Dit is goed — het is precies de bedoeling. Maar het vereist governance: hoe voorkom je dat teams fundamenteel inconsistente patronen ontwikkelen?

De oplossing: een twee-laags CLAUDE.md-structuur:
- Root \`CLAUDE.md\`: organisatie-brede standaarden die alle teams volgen
- Service-specifiek \`CLAUDE.md\`: team-specifieke context, bouwen op de root

\`\`\`
project/
├── CLAUDE.md           # Organisatie-breed (beheerd door platform-team)
├── services/
│   ├── auth-service/
│   │   └── CLAUDE.md   # Auth-team specifiek
│   ├── payment-service/
│   │   └── CLAUDE.md   # Payment-team specifiek
│   └── api-gateway/
│       └── CLAUDE.md   # Gateway-team specifiek
\`\`\`

**Kennisdeling op schaal**
Met 80 engineers is het onmogelijk voor iedereen om bij te houden wat anderen ontdekken in hun Claude Code-gebruik. De oplossing: een wekelijkse 'AI-win' — een intern Slack-kanaal waar iedereen korte berichten deelt over een Claude Code-workflow die deze week tijd bespaarde.

Dit is laagdrempelig (1-2 zinnen, geen formele documentatie) maar levert enorm waardevolle kennisdeling op. De populairste AI-wins worden maandelijks samengevat en toegevoegd aan het officiële kennisbestand.

## De rol van de founding engineer bij 80 personen

De spreker reflecteert eerlijk op hoe zijn eigen rol veranderde. Bij 1 engineer was hij de sole contributor. Bij 5 engineers was hij primair engineer met wat mentoringverantwoordelijkheid. Bij 25 engineers was hij architect en tech lead. Bij 80 engineers was hij bijna volledig gericht op architectuur, standaarden en het bewaken van technische cultuur.

Zijn dagelijkse gebruik van Claude Code verschoof ook. Minder directe implementatie, meer architectuurreviews ('bekijk deze service en identificeer architecturale technical debt'), documentatie-generatie en het schrijven van technische specs die engineers als basis gebruiken.

## Conclusie: standaardisering als competitief voordeel

De centrale conclusie van de talk: vroege investering in standaardisering van AI-workflows is een compounding voordeel. Elke engineer die aan boord komt, profiteert direct van de gecumuleerde kennis van alle voorgaande engineers. In een traditionele org groeit kennis lineair; in een goed gedocumenteerde AI-native org groeit de effectiviteit van nieuwe engineers sneller dan lineair.`,
    quiz: [
      { vraag: "Wat is de grootste uitdaging bij het schalen van een AI-native engineering org?", opties: ["Het aanschaffen van meer GPU's", "Consistentie en kennisdeling bewaren terwijl de teamgrootte snel toeneemt", "Het vinden van engineers die geen AI kennen", "De kosten van Claude Code-licenties"], correct: 1, uitleg: "Bij hypergrowth dreigt kennisversnippering: je moet actief investeren in standaarden, documentatie en kennisdeling om consistent te blijven." },
      { vraag: "Hoe zorg je voor effectieve onboarding van nieuwe engineers in een AI-native org?", opties: ["Nieuwe engineers zelf laten uitvogelen hoe AI-tools werken", "Gestructureerde AI-tooling onboarding met CLAUDE.md templates, workflows en buddy-systeem", "Alleen senior engineers AI-tools laten gebruiken", "Onboarding overslaan — Claude Code is intuïtief genoeg"], correct: 1, uitleg: "Goede onboarding in een AI-native org omvat: AI-tool-training, gestandaardiseerde CLAUDE.md-bestanden en een buddy die AI-werkwijzen overbrengt." },
      { vraag: "Welk fundament is het meest waardevol bij groei van 1 naar 80 engineers?", opties: ["Veel engineers inhuren die AI sceptisch zijn", "Sterke standaarden, gedeelde tooling en gedocumenteerde AI-workflows vanaf het begin", "Elke engineer zelf laten beslissen hoe ze AI inzetten", "Geen standaarden — flexibiliteit is sleutel bij groei"], correct: 1, uitleg: "Vroeg investeren in standaarden en documentatie betaalt zich terug: elke nieuwe engineer kan snel productief zijn zonder ad-hoc uitleg." },
      { vraag: "Hoe verandert de rol van de founding engineer als het team groeit van 1 naar 80?", opties: ["Ze blijven hetzelfde doen", "Van hoofduitvoerder naar architect, cultuurdrager en kennisverspreider", "Ze verlaten het bedrijf", "Ze worden puur manager zonder technische rol"], correct: 1, uitleg: "De founding engineer evolueert van uitvoerder naar architect en cultuurdrager — ze zetten de standaarden die het groeiende team volgt." },
      { vraag: "Hoe behoud je de voordelen van Claude Code bij een groot team?", opties: ["Iedereen dezelfde prompts laten gebruiken", "Gedeelde CLAUDE.md bestanden, peer reviews van AI-gebruik en regelmatige best-practice-sessies", "Claude Code beperken tot senior engineers", "Één centrale person alle Claude Code-sessies laten uitvoeren"], correct: 1, uitleg: "Gedeelde standards (CLAUDE.md), peer learning en regelmatige kennissessies houden het team collectief scherp in AI-gebruik." },
    ],
  },
  {
    id: 19,
    titel: "Build a proactive agent workflow with Claude Code",
    ondertitel: "Een Claude Code-gebaseerde agent bouwen die proactief taken initieert in plaats van alleen te reageren",
    youtubeId: "eSP7PLTXNy8",
    duur: "22:04",
    track: "claude-code",
    niveau: "Gevorderd",
    leerdoelen: [
      "Begrijpen wat het verschil is tussen reactieve en proactieve agent-workflows",
      "Leren hoe je Claude Code inzet als kern van een proactieve taak-agent",
      "Een werkende proactieve agent-workflow ontwerpen en implementeren",
      "Veiligheidsoverwegingen kennen voor proactieve agents die zelfstandig handelen",
    ],
    samenvatting: `## Proactieve agent-workflows met Claude Code

De meeste AI-agents zijn reactief: ze wachten op een gebruikersvraag, verwerken die, geven een antwoord en stoppen. Proactieve agents zijn fundamenteel anders: ze monitoren hun omgeving, detecteren situaties die actie vereisen en handelen zelfstandig — zonder te wachten op expliciete instructie. Deze talk beschrijft hoe je proactieve agent-workflows bouwt met Claude Code als redeneer-engine.

## Reactief vs. proactief: het fundamentele verschil

**Reactieve agent**:
- Wordt aangeroepen door een gebruiker of systeem
- Verwerkt de input, voert actie uit, retourneert output
- Staat stil wanneer niet aangeroepen

**Proactieve agent**:
- Draait continu (of op geplande intervallen)
- Monitort relevante bronnen (code repositories, logbestanden, metrics, nieuwsfeeds, etc.)
- Detecteert situaties die actie vereisen op basis van vooraf gedefinieerde criteria
- Handelt zelfstandig binnen gedefinieerde scope
- Rapporteert uitgevoerde acties en bevindingen

Het verschil is vergelijkbaar met het verschil tussen een helpdesk-medewerker (reageert op tickets) en een NOC-engineer (monitort actief en grijpt in voordat gebruikers klagen).

> Het bouwen van een betrouwbare proactieve agent is significant complexer dan een reactieve agent. De agent heeft autonomie — en autonomie zonder goede veiligheidsarchitectuur is gevaarlijk.

## Architectuur van een proactieve Claude Code agent

De talk demonstreert een proactieve agent die GitHub-repositories monitort en autonome code-kwaliteitsacties uitvoert:

**Trigger-laag**:
\`\`\`python
import schedule
import time

def check_repositories():
    """Wordt elke 15 minuten aangeroepen"""
    repos = github_client.list_monitored_repos()
    for repo in repos:
        nieuwe_commits = repo.get_commits_since(laatste_check[repo.id])
        if nieuwe_commits:
            agent.verwerk_nieuwe_commits(repo, nieuwe_commits)

schedule.every(15).minutes.do(check_repositories)
\`\`\`

**Analyse-laag (Claude Code)**:
Claude Code ontvangt de nieuwe commits en analyseert:
- Zijn er potentiële bugs geïntroduceerd?
- Zijn er security-kwetsbaarheden?
- Zijn er test-coverage-gaps?
- Zijn er stijlafwijkingen van de team-conventies?

**Actie-laag**:
Op basis van de analyse voert de agent zelfstandig acties uit:
- Opent GitHub Issues voor gedetecteerde problemen
- Voegt reviewcomments toe aan pull requests
- Stuurt Slack-berichten bij kritieke bevindingen
- Bij lage-ernst issues: automatisch een fix-PR aanmaken

## Scope-definitie: de meest kritieke stap

De spreker besteedt de meeste tijd aan scope-definitie — het nauwkeurig definiëren van wat de agent WEL en NIET mag doen:

\`\`\`python
AGENT_SCOPE = {
    # Lezen: altijd toegestaan
    "lezen": ["code", "commits", "issues", "metrics", "logs"],

    # Schrijven: alleen met validatie
    "schrijven_met_validatie": [
        "github_issue_aanmaken",    # Altijd toegestaan
        "pr_comment_toevoegen",     # Altijd toegestaan
        "slack_notificatie_sturen"  # Altijd toegestaan
    ],

    # Schrijven: vereist hoge confidence
    "schrijven_hoge_confidence": [
        "fix_pr_aanmaken",          # Alleen bij confidence > 0.85
        "issue_sluiten"             # Alleen bij expliciete criteria
    ],

    # Nooit toegestaan
    "verboden": [
        "code_naar_main_pushen",
        "deployment_triggeren",
        "credentials_aanpassen",
        "database_wijzigen"
    ]
}
\`\`\`

Deze scope-definitie is niet alleen documentatie — ze is gecodeerd in de agent-logica zodat verboden acties structureel onmogelijk zijn, niet alleen afhankelijk van Claude's oordeel.

## Observability voor proactieve agents

Proactieve agents draaien onzichtbaar op de achtergrond — wat betekent dat goede observability essentieel is om te begrijpen wat ze doen.

De talk beschrijft een uitgebreid logging-schema:

\`\`\`python
logger.info("agent_actie", extra={
    "agent_id": "code-quality-monitor",
    "trigger": "nieuwe_commit",
    "trigger_details": {"repo": repo_name, "commit": commit_sha},
    "analyse_resultaat": analyse_samenvatting,
    "genomen_actie": actie_type,
    "actie_details": actie_parameters,
    "confidence": confidence_score,
    "actie_duur_ms": duur,
    "run_id": run_id
})
\`\`\`

Naast logging: een dashboard dat dagelijks laat zien:
- Hoeveel triggers zijn verwerkt?
- Hoeveel acties zijn genomen?
- Welke acties waren dat?
- Zijn er false positives geweest (acties die achteraf incorrect bleken)?

## Gefaseerde vertrouwensopbouw

De spreker beschrijft een methodologie voor het veilig introduceren van een proactieve agent:

**Fase 1 – Alleen observeren** (week 1-2): De agent monitort en analyseert maar voert geen acties uit. Output wordt gelogd en door engineers gereviewd. Zijn de bevindingen relevant? Zijn er veel false positives?

**Fase 2 – Read-only acties** (week 3-4): De agent mag Slack-notificaties sturen en GitHub-comments plaatsen, maar geen issues aanmaken of code wijzigen.

**Fase 3 – Beperkte schrijfacties** (maand 2): Issues aanmaken voor hoge-confidence bevindingen. Engineers reviewen alle aangemaakte issues.

**Fase 4 – Volledige scope** (maand 3+): Op basis van track record, de volledige gedefinieerde scope inclusief fix-PR's bij hoge confidence.

## Conclusie

Proactieve agents vertegenwoordigen een kwalitatieve sprong in AI-integratie: van AI als antwoorder naar AI als actieve participant in de development workflow. De investering in scope-definitie, observability en gefaseerde vertrouwensopbouw is substantieel — maar de waarde van een goed werkende proactieve agent die 24/7 de codekwaliteit bewaakt, overstijgt die investering ruimschoots.`,
    quiz: [
      { vraag: "Wat maakt een agent 'proactief' versus 'reactief'?", opties: ["Proactieve agents zijn sneller", "Proactieve agents initiëren taken zelfstandig op basis van triggers, zonder te wachten op gebruikersinput", "Reactieve agents zijn intelligenter", "Er is geen verschil — het zijn synoniemen"], correct: 1, uitleg: "Proactieve agents monitoren triggers en handelen zelfstandig — ze wachten niet op elke opdracht maar nemen initiatief binnen gedefinieerde grenzen." },
      { vraag: "Welk type trigger is het meest geschikt voor een proactieve Claude Code-agent?", opties: ["Willekeurige tijdstippen", "Gedefinieerde events: code-commits, test-failures, deployment-events of geplande tijdstippen", "Handmatige gebruikersinput", "Elke wijziging in elk bestand"], correct: 1, uitleg: "Goede triggers zijn voorspelbaar en betekenisvol: code-events, faalberichten of geplande cron-taken geven duidelijke aanleiding voor actie." },
      { vraag: "Welke veiligheidsmaatregel is cruciaal voor een proactieve agent?", opties: ["Zo min mogelijk acties uitvoeren", "Duidelijk gedefinieerde scope van wat de agent MAG doen, met escalatie voor twijfelgevallen", "De agent nooit bestanden laten aanpassen", "Alle acties handmatig goedkeuren"], correct: 1, uitleg: "Proactieve agents moeten scherpe grenzen hebben: wat ze mogen, wat niet, en wanneer ze escaleren naar een mens." },
      { vraag: "Hoe zorg je dat een proactieve agent observeerbaar is in productie?", opties: ["Vertrouwen op de agent zelf om problemen te melden", "Gedetailleerde logging van elke actie, beslissing en resultaat met alerting bij afwijkingen", "Alleen end-result logging", "Geen logging om performance te optimaliseren"], correct: 1, uitleg: "Observability is cruciaal: log elke actie en beslissing, stel alerts in voor afwijkend gedrag en maak het gedrag transparant voor het team." },
      { vraag: "Hoe bouw je vertrouwen op in een proactieve agent voor je hem productie-rechten geeft?", opties: ["Direct productie-rechten geven en fouten afwachten", "Beginnen in observeer-modus (alleen rapporteren), dan read-only acties, dan beperkte schrijfrechten", "De agent door andere engineers laten beoordelen zonder het zelf te testen", "Vertrouwen opbouwen is niet nodig bij Claude Code"], correct: 1, uitleg: "Bouw rechten gefaseerd op: begin met alleen observeren, daarna read-only, dan beperkt schrijven — vertrouwen groeit met bewezen gedrag." },
    ],
  },
  {
    id: 20,
    titel: "Build AI agents using Claude in Microsoft Foundry",
    ondertitel: "Claude-gebaseerde agents bouwen en deployen via Microsoft Azure AI Foundry",
    youtubeId: "TQd_YQvydVg",
    duur: "34:16",
    track: "cloud",
    niveau: "Gemiddeld",
    leerdoelen: [
      "Leren hoe Claude beschikbaar is via Microsoft Azure AI Foundry",
      "Begrijpen hoe je Claude-agents integreert met Microsoft Azure-diensten",
      "Weten hoe je enterprise-compliance handelt bij Claude-gebruik via Azure",
      "Een end-to-end agent-workflow bouwen op het Azure + Claude platform",
    ],
    samenvatting: `## Claude-agents op Microsoft Azure AI Foundry

Microsoft Azure AI Foundry is Microsoft's unified platform voor enterprise AI-development — het integreert model-hosting, agent-orkestratie, evaluatie en deployment in één omgeving. In deze talk — gegeven door een Microsoft-engineer samen met een Anthropic-partner — wordt gedemonstreerd hoe je Claude-gebaseerde agents bouwt en deployet via Azure AI Foundry, met volledige integratie in het Azure-ecosysteem.

## Azure AI Foundry: de architectuur

Azure AI Foundry positioneert zich als de enterprise-grade omgeving voor het bouwen van AI-applicaties op Azure. Het bestaat uit meerdere geïntegreerde lagen:

**Model Catalog**: Een bibliotheek van foundation models inclusief Claude-modellen van Anthropic. Je selecteert Claude, configureert de deployment (regio, throughput, versie) en hebt direct API-toegang via een Azure-endpoint.

**Agent Service**: Een beheerde runtime voor agent-workloads. Vergelijkbaar met Claude Managed Agents maar geïntegreerd in Azure's ecosysteem — met Azure AD-authenticatie, Azure Monitor-integratie en Azure-native scaling.

**Evaluation Hub**: Tools voor het evalueren van model- en agent-output op kwaliteit, veiligheid en relevantie — essentieel voor productie-deployment.

**Prompt Flow**: Een visuele workflow-editor voor het samenstellen van complexe LLM-workflows, inclusief tool-aanroepen, conditionals en loops.

> Azure AI Foundry's grootste voordeel is niet de technologie op zichzelf, maar de diepe integratie met de rest van Azure. Als je organisatie already all-in op Azure is, is dit de meest frictionloze manier om Claude-agents te deployen.

## Claude via Azure AI Foundry: technische integratie

De API-interface voor Claude via Azure Foundry is compatibel met de Anthropic SDK:

\`\`\`python
import anthropic

# Claude via Azure AI Foundry configureren
client = anthropic.Anthropic(
    base_url="https://jouw-endpoint.azure.com",
    api_key=azure_ad_token,  # Azure AD token, geen Anthropic API key
    default_headers={
        "Azure-Deployment-ID": "claude-deployment-id"
    }
)

# Standaard Anthropic SDK aanroep — werkt identiek
response = client.messages.create(
    model="claude-opus-4-5",
    max_tokens=2048,
    messages=[{"role": "user", "content": vraag}]
)
\`\`\`

De authenticatie via Azure AD tokens is een significant voordeel voor enterprise-omgevingen: geen aparte Anthropic API-sleutels beheren, geen geheimen rotaten — Azure's identity management doet het werk.

## Integratie met Azure-diensten

De talk demonstreert hoe een Claude-agent op Azure Foundry integreert met andere Azure-diensten:

**Azure Cognitive Search voor RAG**:
\`\`\`python
# RAG-flow: zoek relevante documenten in Azure Cognitive Search
zoekresultaten = azure_search_client.search(
    index_name="bedrijfsdocumenten",
    search_text=gebruikersvraag,
    top=5,
    select=["inhoud", "titel", "bron"]
)

# Relevante documenten meesturen aan Claude
context = "\n\n".join([r["inhoud"] for r in zoekresultaten])
response = claude_client.messages.create(
    messages=[{
        "role": "user",
        "content": f"Op basis van deze documenten:\n\n{context}\n\nBeantwoord: {gebruikersvraag}"
    }]
)
\`\`\`

**Azure Cosmos DB voor agent-state**:
Langlopende agent-sessies slaan hun state op in Cosmos DB — een schema-vrije, globally distributed database die goed past bij de variabele state-structuur van agents.

**Azure Service Bus voor asynchrone orkestratie**:
Complexe multi-agent-workflows gebruiken Service Bus als message broker. Agents communiceren via berichten in plaats van directe aanroepen — dit maakt het systeem resilient bij tijdelijke uitval van individuele agents.

## Enterprise compliance en governance

Een groot deel van de talk gaat over governance-features die relevant zijn voor regulated industries:

**Content filtering**: Azure AI Foundry biedt ingebouwde content-filtering die Claude-output scant op potentieel problematische content (geweld, haatzaaiende inhoud, etc.). Dit kan worden geconfigureerd per use case.

**Audit logging**: Elke API-aanroep naar Claude via Azure Foundry wordt gelogd in Azure Monitor — inclusief prompt, response, gebruiker-identiteit (via Azure AD) en tijdstip. Dit voldoet aan auditabiliteitsvereisten van onder andere ISO 27001 en SOC 2.

**Private networking**: Claude-aanroepen via Azure Foundry kunnen volledig worden gerouteerd via Azure Private Endpoints — de data verlaat nooit het publieke internet.

**RBAC voor model-toegang**: Azure AD role-based access control bepaalt welke gebruikers of services toegang hebben tot welke Claude-modellen en -deployments.

## End-to-end demo: enterprise knowledge base

De talk sluit af met een live demo van een volledig enterprise knowledge base assistent:

- Frontend: React-app gehost op Azure Static Web Apps
- API-laag: Azure Functions die Claude-aanroepen orkestreren
- RAG: Azure Cognitive Search over de interne documentatiebase
- State: Azure Cosmos DB voor conversatiegeschiedenis
- Auth: Azure AD via MSAL
- Monitoring: Azure Monitor + Application Insights

De gehele architectuur is Infrastructure-as-Code via Bicep/ARM-templates, zodat de deployment volledig reproduceerbaar en versioned is. Dit is enterprise software engineering — niet een prototype.`,
    quiz: [
      { vraag: "Via welk Microsoft-platform is Claude beschikbaar voor enterprise-gebruik?", opties: ["Azure OpenAI Service", "Microsoft Azure AI Foundry", "Microsoft Teams AI", "Azure Cognitive Services"], correct: 1, uitleg: "Claude is beschikbaar via Microsoft Azure AI Foundry, waarmee bedrijven Claude kunnen integreren in hun bestaande Azure-infrastructuur." },
      { vraag: "Wat is het voordeel van Claude gebruiken via Azure Foundry versus direct via de Anthropic API?", opties: ["Lagere tokenprijzen", "Integratie met Azure AD, compliance-tools en bestaande Azure-security-policies", "Exclusieve toegang tot nieuwe Claude-versies", "Snellere response-tijden"], correct: 1, uitleg: "Via Azure Foundry profiteer je van Azure-native security: Azure AD integratie, compliance-certificeringen en bestaande security-policies." },
      { vraag: "Hoe integreer je Claude-agents met andere Azure-diensten?", opties: ["Dat is niet mogelijk", "Via Azure Functions, Logic Apps en de Azure SDK als orchestratielaag", "Alleen via handmatige API-calls", "Uitsluitend via Azure OpenAI Service als proxy"], correct: 1, uitleg: "Azure Functions, Logic Apps en de Azure SDK bieden een krachtige orchestratielaag om Claude te verbinden met andere Azure-diensten." },
      { vraag: "Welke Azure-dienst gebruik je voor het opslaan van agent-state en geheugen?", opties: ["Azure Blob Storage voor alle state", "Combinatie van Azure Cosmos DB (NoSQL state), Redis (cache) en Blob (bestanden)", "Alleen Azure SQL Database", "State hoeft niet opgeslagen te worden"], correct: 1, uitleg: "Voor agent-state gebruik je de juiste opslag per type data: Cosmos DB voor flexibele state, Redis voor snelle cache, Blob voor bestanden." },
      { vraag: "Hoe monitor je Claude-agent-gedrag in de Azure-omgeving?", opties: ["Uitsluitend via Anthropic's dashboard", "Azure Monitor, Application Insights en custom metrics voor volledige observability", "Handmatig log-bestanden lezen", "Monitoring is niet nodig bij Managed Agents"], correct: 1, uitleg: "Azure Monitor en Application Insights bieden native monitoring: latency, errors, token-gebruik en custom metrics — alles op één plek." },
    ],
  },
  {
    id: 21,
    titel: "Coding is no longer the constraint: Scaling devex to teams and agents at Spotify",
    ondertitel: "Hoe Spotify developer experience schaalt door coding als bottleneck weg te nemen met AI",
    youtubeId: "zFslvuvYifQ",
    duur: "27:37",
    track: "engineering",
    niveau: "Gemiddeld",
    leerdoelen: [
      "Leren hoe Spotify de bottleneck van coderen heeft weggenomen voor development teams",
      "Begrijpen hoe developer experience evolueert in een AI-wereld bij grote schaal",
      "Inzien welke nieuwe bottlenecks ontstaan als coding geen constraint meer is",
      "Best practices kennen voor DevEx-teams die AI-native workflows ondersteunen",
    ],
    samenvatting: `## Spotify: coding als bottleneck elimineren

Spotify — het technologiebedrijf achter het grootste muziekstreamingplatform ter wereld, met duizenden engineers verspreid over meerdere continenten — deelt in deze talk hoe zij de manier waarop ze naar software development kijken fundamenteel hebben herzien nu AI coding-snelheid dramatisch heeft verhoogd.

## De centrale stelling: coding is niet meer de bottleneck

Twee jaar geleden was de snelheid waarmee engineers code konden schrijven een significante factor in het bepalen van hoeveel features een team per sprint kon opleveren. Vandaag, met Claude Code en soortgelijke tools wijdverspreid bij alle Spotify-engineering-teams, is dat niet meer het geval.

Een ervaren engineer die Claude Code goed gebruikt, schrijft implementatiecode in een fractie van de tijd die het vroeger kostte. Dit is geen hyperbool — het is een meetbaar fenomeen dat Spotify in hun productiviteitsdata ziet.

> Het resultaat is een paradox die Spotify's DevEx-team voor een nieuw probleem stelt: we hebben de snelheid van het schrijven van code vertienvoudigd, maar we hebben de capaciteit voor code-review, architectuuroverleg, testing en deployment niet vertienvoudigd. Die zijn nu de bottleneck.

## De nieuwe bottlenecks

De talk beschrijft de bottlenecks die zichtbaar werden nadat code-snelheid niet meer de limiterende factor was:

**Code review capaciteit**
Als engineers 5x sneller code produceren maar de review-capaciteit gelijk blijft, stapelen pull requests op. Bij Spotify zagen ze de gemiddelde PR-doorlooptijd stijgen ondanks hogere productiviteit — een duidelijk signaal dat review de bottleneck werd.

**Architecturale coherentie**
Snellere implementatie betekent meer divergentie als architectuurrichtlijnen niet scherp zijn. Bij Spotify merkten ze dat teams die snel produceerden, vaker inconsistente architectuurkeuzes maakten die later dure refactors vereisten.

**Test infrastructuur**
AI-gegenereerde code bevat meer tests dan handgeschreven code (Claude schrijft tests systematisch). Maar dat betekent ook dat de test-infrastructuur — test runners, environments, CI-capaciteit — meer belasting krijgt.

**Deployment pipeline**
Als code sneller klaar is, wil je ook sneller deployen. Deployment-pipelines die ontworpen zijn voor lagere throughput worden de limiterende factor.

## DevEx-strategie: verschuif de focus

Spotify's Developer Experience-team heeft zijn focus verschoven. Traditioneel focuste DevEx op het versnellen van coderen: betere IDEs, betere autocomplete, betere lokale development environments.

Nu focust Spotify's DevEx-team op:

**Review-versnelling**:
- Betere PR-templates die reviewers snel de context geven
- Geautomatiseerde pre-review-checks die triviaal issues afvangen
- AI-ondersteunde code review die reviewers wijst op potentiële issues
- Beleid dat kleine PRs aanmoedigt (makkelijker te reviewen)

**Architecturale begeleiding**:
- Architectural Decision Records (ADRs) die snel doorzoekbaar zijn via AI
- Architecturale linting-tools die automatisch inconsistenties detecteren
- Periodieke architectuurreviews op team-niveau

**Test-infrastructuur**:
- Horizontaal schaalbare test-runners
- Slimme test-selectie (alleen testen die relevant zijn voor de wijziging)
- Snellere feedback-loops in CI

**Deployment-capaciteit**:
- Feature flags voor geleidelijke uitrol zonder deployment-bottleneck
- Verbetering van deployment-frequentie (van wekelijks naar meerdere keren per dag)

## DORA als leidraad

Spotify meet de impact van AI op development-productiviteit via DORA-metrics (DevOps Research and Assessment). Deze vier metrics meten wat er uiteindelijk toe doet:

**Deployment frequency**: Hoe vaak deploy je naar productie? Bij Spotify is dit gestegen van gemiddeld 1x per week naar 3-5x per week voor de best-presterende teams.

**Lead time for changes**: Hoe lang duurt het van code-commit tot productie? Gedaald van gemiddeld 5 dagen naar 1-2 dagen.

**Change failure rate**: Welk percentage van deployments veroorzaakt een incident? Licht gestegen — een indicator dat de hogere deployment-frequentie meer variabiliteit introduceert.

**Time to restore**: Hoe lang duurt het om van een incident te herstellen? Hier is AI-assistentie direct meetbaar: AI helpt engineers sneller de root cause te vinden.

## De menselijke factor

De talk sluit af met een nuancering die de spreker als cruciaal beschouwt: de toename in productiviteit heeft ook effecten op de mensen. Engineers die voorheen trots waren op het schrijven van elegante code, moeten een nieuwe bron van professionele voldoening vinden. Spotify investeert bewust in het herformuleren wat 'goed engineering-werk' betekent in een AI-tijdperk: van 'ik heb elegante code geschreven' naar 'ik heb een complex probleem opgelost dat echte waarde levert.'`,
    quiz: [
      { vraag: "Wat bedoelt Spotify met 'coding is no longer the constraint'?", opties: ["Spotify schrijft geen code meer", "AI-tools maken het schrijven van code zo snel dat andere factoren nu de bottleneck zijn", "Coding is vervangen door no-code tools", "Alleen senior engineers mogen nog coderen"], correct: 1, uitleg: "Door AI-tools zoals Claude Code is de snelheid van coderen dramatisch gestegen — nu zijn planning, review en deployment de nieuwe bottlenecks." },
      { vraag: "Welke bottleneck neemt de plek van coding in nu AI die taak versnelt?", opties: ["Hardware-aanschaf", "Code review, architecturale beslissingen, testing en deployment-processen", "Het vinden van geschikte programmeertalen", "Kantoorruimte voor developers"], correct: 1, uitleg: "Als coderen snel is, wordt alles eromheen de bottleneck: review-capaciteit, architecturale afstemming, testing en deployment-pipelines." },
      { vraag: "Hoe past Spotify de developer experience aan voor AI-native workflows?", opties: ["Door alle tooling te verwijderen die engineers gebruiken", "Door DevEx-teams te richten op het versnellen van review, deployment en testing — niet codering", "Door engineers minder autonomie te geven", "Door te stoppen met interne tooling-ontwikkeling"], correct: 1, uitleg: "Spotify's DevEx-teams verschuiven focus: van tools die helpen met coderen naar tools die review, testing en deployment versnellen." },
      { vraag: "Wat verandert er in de rol van senior engineers bij Spotify door AI?", opties: ["Ze zijn overbodig geworden", "Ze focussen meer op architecturale beslissingen, sturing en kwaliteitsoordelen dan op implementatie", "Ze schrijven meer code dan voorheen", "Ze worden AI-trainers"], correct: 1, uitleg: "Bij Spotify richten seniors zich op hoger-orde werk: architectuur, richting en kwaliteitsoordeel — implementatie is grotendeels naar AI verschoven." },
      { vraag: "Welke metric meet Spotify om de impact van AI op developer productivity te beoordelen?", opties: ["Aantal AI-suggesties geaccepteerd", "DORA metrics: deployment frequency, lead time, change failure rate en time to restore", "Regels code per dag gegenereerd", "Tevredenheidsscores voor AI-tools"], correct: 1, uitleg: "DORA metrics meten echte productiviteitsimpact: hoe snel deploy je, hoe snel herstel je van fouten, hoe betrouwbaar is je pipeline." },
    ],
  },
  {
    id: 22,
    titel: "AI with Claude on AWS: From code to orchestration",
    ondertitel: "Claude integreren in AWS-ecosysteem: van directe API-aanroepen tot volledige agent-orkestratie",
    youtubeId: "5YHIrTYxM3w",
    duur: "19:42",
    track: "cloud",
    niveau: "Gemiddeld",
    leerdoelen: [
      "Weten hoe Claude beschikbaar is via Amazon Bedrock op AWS",
      "Leren hoe je Claude-agents orchestreert met AWS-diensten",
      "Begrijpen hoe je bestaande AWS-infrastructuur combineert met Claude-mogelijkheden",
      "Best practices kennen voor veilige Claude-deployment op AWS",
    ],
    samenvatting: `## Claude op AWS: van API-aanroep tot volledige agent-orkestratie

Amazon Web Services is het grootste cloud-platform ter wereld, en Amazon Bedrock is AWS's beheerde dienst voor foundation models — inclusief Claude van Anthropic. Deze talk — gegeven door een AWS-solutions-architect en een Anthropic-engineer — behandelt de volledige stack voor het bouwen en deployen van Claude-gebaseerde applicaties en agents op AWS.

## Amazon Bedrock: de toegangspoort

Amazon Bedrock biedt Claude als fully managed service. Je hoeft geen inference-infrastructuur te beheren — je maakt API-calls naar het Bedrock-endpoint en betaalt per token. De integratie verloopt via de AWS SDK:

\`\`\`python
import boto3
import json

bedrock = boto3.client(
    service_name="bedrock-runtime",
    region_name="us-east-1"
)

response = bedrock.invoke_model(
    modelId="anthropic.claude-opus-4-5-20241022-v2:0",
    contentType="application/json",
    accept="application/json",
    body=json.dumps({
        "anthropic_version": "bedrock-2023-05-31",
        "max_tokens": 1024,
        "messages": [{"role": "user", "content": "Analyseer dit contract."}]
    })
)

resultaat = json.loads(response["body"].read())
\`\`\`

Authenticatie verloopt via AWS IAM — geen aparte Anthropic API-sleutels nodig voor teams die al op AWS werken. IAM-rollen en -policies bepalen wie toegang heeft tot welke Bedrock-resources.

## Serverless vs. containerized: de juiste keuze per workload

De talk maakt een duidelijk onderscheid in de meest geschikte compute-keuze per type Claude-workload:

**AWS Lambda (serverless)**:
Ideaal voor:
- Event-driven, korte Claude-aanroepen (< 15 minuten)
- Webhook-handlers die Claude gebruiken voor analyse
- Asynchroon verwerken van individuele documenten

Configuratie-aandachtspunt: Lambda heeft een geheugen-limiet en timeout-limiet. Lange Claude-responses of grote prompts kunnen de limiet raken. Stel timeouts en geheugen adequaat in:

\`\`\`python
# AWS Lambda configuratie voor Claude
LAMBDA_TIMEOUT = 900  # 15 minuten maximum
LAMBDA_MEMORY_MB = 1024  # Voldoende voor Claude response handling
\`\`\`

**AWS ECS/EKS (containers)**:
Ideaal voor:
- Langlopende agent-workflows (> 15 minuten)
- Hoog-volume Claude-applicaties met complexe orchestratie
- Toepassingen waarbij je fine-grained controle wilt over het execution environment

## AWS Secrets Manager: de standaard voor credential-beheer

Een veiligheidsanti-pattern dat de spreker expliciet adresseert: Claude API-referenties hardcoderen in code of Lambda-environment-variables. Dit is een ernstig veiligheidsrisico.

De correcte aanpak:

\`\`\`python
import boto3

def get_claude_credentials():
    """Haal Claude-credentials veilig op via Secrets Manager"""
    client = boto3.client("secretsmanager", region_name="us-east-1")
    geheim = client.get_secret_value(SecretId="claude/api-credentials")
    return json.loads(geheim["SecretString"])

# Gebruik Workload Identity voor Lambda/ECS — geen expliciete credentials nodig
# IAM-rol van de Lambda/ECS-task heeft Bedrock-toegang via IAM-policy
\`\`\`

Bij gebruik van Amazon Bedrock (niet directe Anthropic API) is credential-management via Secrets Manager niet eens nodig — IAM-rollen regelen de toegang volledig.

## AWS Step Functions voor complexe agent-orkestratie

Voor multi-step agent-workflows is AWS Step Functions de krachtigste orchestratie-optie. Step Functions implementeert state machines — visuele workflow-grafen waarbij elke stap een Lambda-functie aanroept:

\`\`\`json
{
  "Comment": "Claude document analyse workflow",
  "StartAt": "ExtractText",
  "States": {
    "ExtractText": {
      "Type": "Task",
      "Resource": "arn:aws:lambda:...:function:extract-text",
      "Next": "AnalyseWithClaude"
    },
    "AnalyseWithClaude": {
      "Type": "Task",
      "Resource": "arn:aws:lambda:...:function:claude-analyse",
      "Retry": [{"ErrorEquals": ["States.TaskFailed"], "MaxAttempts": 3}],
      "Next": "FormatOutput"
    },
    "FormatOutput": {
      "Type": "Task",
      "Resource": "arn:aws:lambda:...:function:format-output",
      "End": true
    }
  }
}
\`\`\`

Step Functions biedt ingebouwde retry-logica, visuele debugging en gedetailleerde execution history — essentieel voor het debuggen van complexe agent-workflows.

## CloudWatch voor volledige observability

Een productie-Claude-deployment op AWS verdient een volledig monitoring-setup via Amazon CloudWatch:

\`\`\`python
import boto3
import time

cloudwatch = boto3.client("cloudwatch")

def log_claude_metrics(latency_ms, tokens_input, tokens_output, success):
    cloudwatch.put_metric_data(
        Namespace="Claude/Production",
        MetricData=[
            {"MetricName": "Latency", "Value": latency_ms, "Unit": "Milliseconds"},
            {"MetricName": "InputTokens", "Value": tokens_input, "Unit": "Count"},
            {"MetricName": "OutputTokens", "Value": tokens_output, "Unit": "Count"},
            {"MetricName": "SuccessRate", "Value": 1 if success else 0, "Unit": "Count"}
        ]
    )
\`\`\`

Gecombineerd met CloudWatch Alarms (alert bij error rate > drempel of kosten > budget) en AWS Cost Explorer voor kostentracking, geeft dit volledige observability over je Claude-deployment op AWS.

De talk sluit af met een reference architectuur-diagram dat alle componenten integreert: API Gateway → Lambda → Bedrock (Claude) → DynamoDB (state) → S3 (output) → CloudWatch (monitoring) → Step Functions (orkestratie). Een productie-ready blauwdruk voor AWS-teams.`,
    quiz: [
      { vraag: "Via welke AWS-dienst is Claude beschikbaar voor enterprise-gebruik?", opties: ["AWS SageMaker", "Amazon Bedrock", "AWS Lambda AI", "Amazon Comprehend"], correct: 1, uitleg: "Claude is beschikbaar via Amazon Bedrock, de AWS-dienst voor foundation models met enterprise-grade security en compliance." },
      { vraag: "Welk AWS-serverless-product is het meest geschikt voor Claude-gebaseerde API-backends?", opties: ["Amazon EC2", "AWS Lambda voor lichte workloads, ECS/EKS voor zwaardere agent-workflows", "Amazon RDS", "AWS Glue"], correct: 1, uitleg: "Lambda is ideaal voor lichte, event-driven Claude-aanroepen. Voor langlopende agent-workflows gebruik je ECS of EKS voor meer controle." },
      { vraag: "Hoe beheer je API-sleutels veilig bij Claude-gebruik op AWS?", opties: ["Hardcoden in Lambda-environment variables", "AWS Secrets Manager voor veilige opslag en rotatie van credentials", "Opslaan in S3-buckets", "Credentials doorgeven via URL-parameters"], correct: 1, uitleg: "AWS Secrets Manager is de standaard voor credential-beheer op AWS: veilige opslag, automatische rotatie en IAM-toegangscontrole." },
      { vraag: "Welke AWS-dienst gebruik je voor orkestratie van complexe Claude-agent-workflows?", opties: ["AWS S3", "AWS Step Functions voor state machine orchestration van meerstaps agent-workflows", "Amazon SQS alleen", "AWS CloudFormation"], correct: 1, uitleg: "AWS Step Functions biedt state machine orchestration: perfect voor complexe, meerstaps agent-workflows met vertakkingen en foutafhandeling." },
      { vraag: "Hoe monitor je Claude-API-gebruik en kosten op AWS?", opties: ["Handmatig de Anthropic-factuur controleren", "Amazon CloudWatch voor metrics en AWS Cost Explorer voor kostenanalyse", "Alleen via de AWS-console", "Monitoring is niet nodig bij serverless"], correct: 1, uitleg: "CloudWatch geeft real-time metrics (latency, errors) en Cost Explorer toont kostentrends — samen vormen ze volledige observability op AWS." },
    ],
  },
  {
    id: 23,
    titel: "Stop babysitting your agents",
    ondertitel: "Hoe je agents bouwt die zelfstandig werken zonder constante menselijke supervisie",
    youtubeId: "wI0ptqCSL0I",
    duur: "37:07",
    track: "agents",
    niveau: "Gevorderd",
    leerdoelen: [
      "Begrijpen waarom agents vaak te veel toezicht vereisen en hoe je dat doorbreekt",
      "Leren hoe je agents bouwt die robuust werken bij onverwachte situaties",
      "Technieken kennen voor het verminderen van noodzakelijke menselijke interventie",
      "De balans begrijpen tussen autonomie en veiligheid bij productie-agents",
    ],
    samenvatting: `## Stop babysitting your agents: naar echte autonomie

Dit is een van de meest geciteerde talks van de conferentie. De spreker — een principal engineer die al twee jaar autonome agents in productie draait — geeft een eerlijke analyse van waarom de meeste productie-agents meer menselijk toezicht vereisen dan verwacht, en wat je er technisch aan kunt doen.

## Waarom agents babysitting nodig hebben: de echte oorzaken

De spreker begint met een eerlijke diagnose. Teams die 'babysitting' rapporteren, beschrijven doorgaans één van drie patronen:

**Patroon 1: De agent raakt vast**
De agent bereikt een situatie die buiten zijn begrip valt — een onverwachte tool-response, een situatie die zijn instructies niet dekt — en stopt of begint in cirkels te draaien. Een mens moet interveniëren om de agent te deblokkeren.

**Patroon 2: De agent maakt consistente fouten**
De agent voert acties uit die technisch correct zijn maar semantisch verkeerd — hij begrijpt de instructies letterlijk maar mist de bedoeling. De mens corrigeert constant.

**Patroon 3: De agent escaleert te veel**
De agent is zo conservatief geconfigureerd dat hij bij elke onzekerheid naar een mens escaleert — waardoor het autonomievoordeel verdampt.

> De kern van het probleem is niet dat de agent slecht is. Het is dat de agent is gebouwd voor de happy path maar niet voor de uitgebreide tail van randgevallen die in productie optreden. Productie heeft geen happy path — het heeft een lange staart van uitzonderingen.

## Scope-definitie: precies en uitputtend

De meest effectieve interventie die de spreker beschrijft: het schrijven van een exhaustieve scope-definitie. Niet 'de agent beheert klanttickets' maar:

\`\`\`
De agent MAG:
- Tickets lezen en categoriseren (geen limiet)
- Automatische antwoorden sturen voor categorie A (eenvoudige vragen, lage emotionele lading)
- Ticket-prioriteit aanpassen op basis van urgentie-criteria
- Interne notities toevoegen aan tickets

De agent MAG NIET:
- Tickets sluiten zonder klantrespons
- Refunds initiëren (altijd naar menselijke agent)
- Berichten sturen bij klanten die 'angry' of 'frustrated' sentiment tonen
- Meer dan 3 berichten sturen in een conversatie zonder menselijke review

Bij twijfel:
- Escaleer naar menselijke agent met context-samenvatting
- Voeg interne notitie toe met reden voor escalatie
\`\`\`

Dit niveau van specificiteit elimineert de meeste 'vast-raken' situaties: de agent weet precies wat hij moet doen bij elke situatie, inclusief onzekerheid.

## Zelfcorrectie-mechanismen implementeren

De tweede grote interventie: ingebouwde zelfcorrectie. De agent evalueert zijn eigen output voordat hij handelt:

\`\`\`python
def voer_actie_uit_met_verificatie(agent, actie, context):
    # Stap 1: Genereer de voorgestelde actie
    voorstel = agent.genereer_actie(context)

    # Stap 2: Verificatieprompt
    verificatie_prompt = f"""
    Je stond op het punt de volgende actie uit te voeren:
    {voorstel}

    Controleer:
    1. Is deze actie binnen jouw gedefinieerde scope?
    2. Zijn er aanwijzingen dat dit een randgeval is dat escalatie vereist?
    3. Zijn er risico's die je over het hoofd hebt gezien?

    Antwoord met: UITVOEREN, AANPASSEN (geef aan wat), of ESCALEREN (geef reden)
    """

    verificatie = agent.evalueer(verificatie_prompt)

    if verificatie.beslissing == "UITVOEREN":
        return voer_uit(voorstel)
    elif verificatie.beslissing == "AANPASSEN":
        return voer_actie_uit_met_verificatie(agent, verificatie.aanpassing, context)
    else:
        return escaleer_naar_mens(voorstel, verificatie.reden)
\`\`\`

Dit patroon — de agent laten beoordelen of zijn eigen actie correct is — reduceert 'semantisch verkeerde' acties drastisch.

## Fout-classificatie en differentiële respons

Niet alle fouten zijn gelijk. De talk beschrijft een raamwerk voor fout-classificatie:

**Transiente fouten** (tijdelijk, herstelbaar):
- Netwerk-timeouts
- Rate limits
- Tijdelijke service-uitval
Respons: Automatisch opnieuw proberen met exponential backoff

**Logische fouten** (verkeerde redenering, herstelbaar):
- Agent heeft een verkeerde conclusie getrokken op basis van correcte data
- Output is incorrect maar geen data-integriteitsrisico
Respons: Zelfcorrectie via verificatieloop, zo nodig escaleren

**Kritieke fouten** (data-integriteitsrisico of hoog-impact):
- Agent staat op het punt onomkeerbare actie te nemen op basis van foutieve redenering
- Situatie buiten gedefinieerde scope
Respons: Onmiddellijke escalatie naar mens, agent stopt

## De juiste balans: autonomie zonder roekeloos vertrouwen

De talk sluit af met een filosofische reflectie die de spreker erkent als 'het moeilijkste deel': het vinden van de juiste balans tussen autonomie en toezicht.

Te weinig autonomie maakt de agent nutteloos als zelfstandig systeem. Te veel autonomie vergroot het risico op schade bij fouten. De juiste balans verschuift over tijd naarmate:

- De agent betrouwbaarheid bewijst in productie
- Je meer randgevallen hebt geobserveerd en de scope-definitie verfijnd
- De onderliggende AI-capabilities verbeteren

Het advies: begin conservatief, meet betrouwbaarheid kwantitatief (percentage escalaties, percentage menselijke correcties) en geef autonomie gradueel naarmate de trackrecord het rechtvaardigt. Autonomie is geen instelling — het is een verdiend vertrouwen.`,
    quiz: [
      { vraag: "Wat is de hoofdreden dat agents te veel menselijk toezicht vereisen?", opties: ["Agents zijn te duur", "Onduidelijke scope, slechte foutafhandeling en gebrek aan zelfcorrectiemechanismen", "Agents werken te snel", "Te veel tools beschikbaar voor de agent"], correct: 1, uitleg: "Agents hebben constante aandacht nodig als ze geen duidelijke scope hebben, niet goed omgaan met fouten of zichzelf niet kunnen corrigeren." },
      { vraag: "Hoe geef je een agent een duidelijke scope om babysitting te verminderen?", opties: ["Zo weinig mogelijk instructies geven", "Expliciete grenzen definiëren: wat de agent WEL mag, wat NIET, en wanneer te escaleren", "De agent zelf zijn grenzen laten bepalen", "De scope elke sessie opnieuw definiëren"], correct: 1, uitleg: "Duidelijke scope = expliciete grenzen: wat mag de agent, wat niet, wanneer moet hij om hulp vragen — dit reduceert ambiguïteit en fouten." },
      { vraag: "Welk mechanisme helpt agents zichzelf te corrigeren bij fouten?", opties: ["De agent altijd opnieuw starten", "Zelfreflectie: de agent laten controleren of zijn output aan de criteria voldoet vóór verdere actie", "Fouten negeren en doorgaan", "Altijd een backup-agent inschakelen"], correct: 1, uitleg: "Zelfreflectie — de agent laten beoordelen of zijn eigen output correct is — reduceert fouten zonder menselijke interventie." },
      { vraag: "Hoe bouw je robuuste foutafhandeling in een agent zodat hij bij problemen zelfstandig doorgaat?", opties: ["Bij elke fout een mens waarschuwen", "Retry-logica, fallback-strategieën en geclassificeerde fouten (herstelbaar vs. fataal)", "Alle fouten negeren", "De agent stoppen bij de eerste fout"], correct: 1, uitleg: "Robuuste agents klassificeren fouten: herstelbare fouten worden automatisch herproefd, fatale fouten escaleren naar een mens." },
      { vraag: "Wat is de juiste balans tussen agent-autonomie en menselijk toezicht in productie?", opties: ["Volledig autonoom, geen menselijk toezicht", "Autonomie voor routine-taken, escalatie voor uitzonderingen, periodieke menselijke audit", "Elk besluit handmatig goedkeuren", "Agents nooit volledig autonoom laten werken"], correct: 1, uitleg: "De juiste balans: agents werken autonoom voor bekende situaties, escaleren bij onzekerheid en worden periodiek geaudit door mensen." },
    ],
  },
  {
    id: 24,
    titel: "What's new in Claude Code",
    ondertitel: "Overzicht van de nieuwste Claude Code features, verbeteringen en wat er op de roadmap staat",
    youtubeId: "sRvUXLquiRg",
    duur: "32:04",
    track: "claude-code",
    niveau: "Beginner",
    leerdoelen: [
      "Op de hoogte zijn van de nieuwste Claude Code features en verbeteringen",
      "Begrijpen hoe nieuwe features je workflow kunnen verbeteren",
      "Weten welke features op de roadmap staan voor toekomstige releases",
      "Leren hoe je optimaal gebruik maakt van recent toegevoegde Claude Code mogelijkheden",
    ],
    samenvatting: `## What's new in Claude Code: de nieuwste capabilities

De conferentie sluit af met een overzichtstalk van het Claude Code-team zelf: wat is er nieuw, wat komt er aan en wat is de filosofie achter de ontwikkelrichting. Deze talk is tegelijkertijd een technische deep-dive en een strategische blik op de roadmap.

## Sub-agents: parallelle taakuitvoering

De meest significante recente toevoeging aan Claude Code is native sub-agent ondersteuning. Claude Code kan nu complexe taken automatisch decomponeren en deeltaken delegeren aan gespecialiseerde sub-agents die parallel draaien.

**Hoe het werkt**:
Wanneer je Claude Code een grote taak geeft — "refactor de gehele auth-module, update alle tests en update de documentatie" — analyseert het de taakomschrijving en bepaalt welke deeltaken parallel kunnen worden uitgevoerd:

\`\`\`
Hoofd-agent (orchestrator)
├── Sub-agent A: Refactor auth/login.ts + auth/register.ts
├── Sub-agent B: Refactor auth/session.ts + auth/tokens.ts
└── Sub-agent C: Update auth-gerelateerde tests
    └── [wacht op A en B voordat documentatie-update begint]
\`\`\`

Sub-agent A en B werken parallel; sub-agent C begint pas wanneer A en B klaar zijn. De hoofd-agent integreert de resultaten en lost conflicten op.

**Praktische implicaties**:
Bij een refactor die eerder 45 minuten duurde, duurt het nu 15-20 minuten door parallelle uitvoering. De tijdwinst is afhankelijk van de taak-aard: taken met weinig inter-afhankelijkheden schalen het best.

> Sub-agents vereisen goede scope-definitie per sub-agent. Als sub-agents elkaars bestanden aanpassen, kunnen merge-conflicten ontstaan. Claude Code handelt dit af, maar het is beter om de scope van sub-agents te ontwerpen met minimale overlap.

## Verbeterde context-selectie voor grote codebases

Een van de meest opgezochte verbeteringen: intelligentere context-selectie bij grote codebases. Vroeg Claude Code regelmatig relevante bestanden over het hoofd of laadde te veel irrelevante bestanden, wat de context-kwaliteit verlaagde.

De nieuwe context-selectie-engine gebruikt een combinatie van:
- **Semantische nabijheid**: Bestanden die conceptueel gerelateerd zijn aan de taak worden geselecteerd op basis van embedding-afstand
- **Import-graaf-analyse**: Bestanden die worden geïmporteerd door het primaire bestand worden automatisch meegenomen
- **Git-blame-heuristieken**: Bestanden die recent zijn gewijzigd in samenhang met het primaire bestand worden als relevant beschouwd
- **CLAUDE.md-instructies**: Expliciet als kritiek gemarkeerde bestanden worden altijd meegenomen

Het resultaat: betere relevantie van de meegestuurde context, minder "Claude vergat dat X bestond" problemen bij grote projecten.

## MCP-verbeteringen: rijkere tool-integraties

Het Model Context Protocol (MCP) — het standaard voor het koppelen van externe tools aan Claude Code — heeft significante verbeteringen gekregen:

**Streaming tool responses**: Tools kunnen nu streaming responses retourneren aan Claude Code. Dit is essentieel voor langlopende operaties (database-queries, API-calls met grote responses) — Claude ziet de data terwijl deze binnenkomt in plaats van te wachten tot de volledige response beschikbaar is.

**Bidirectionele communicatie**: De nieuwe MCP-versie ondersteunt bi-directionele communicatie — tools kunnen nu ook berichten sturen naar Claude Code zonder dat Claude een request heeft gedaan. Dit opent de deur voor event-driven integraties.

**Resource-types uitgebreid**: Naast tekst ondersteunt MCP nu binary data (afbeeldingen, PDF's, spreadsheets) als resource-type, wat het bereik van mogelijke integraties significant vergroot.

## Hooks: automatisering van Claude Code-workflows

Nieuw in Claude Code: hooks — de mogelijkheid om aangepaste scripts te draaien op specifieke events in de Claude Code-lifecycle:

\`\`\`json
// .claude/hooks.json
{
  "pre-edit": "scripts/validate-scope.sh",
  "post-edit": "scripts/run-affected-tests.sh",
  "pre-commit": "scripts/security-scan.sh",
  "on-error": "scripts/notify-team.sh"
}
\`\`\`

Hooks maken het mogelijk om Claude Code te integreren met bestaande CI/CD-workflows, beveiligingschecks en teamnotificaties — zonder dat engineers handmatig stappen hoeven te onthouden.

## De filosofie achter Claude Code's ontwikkelrichting

Een belangrijk deel van de talk gaat over de filosofie die Claude Code's roadmap stuurt. Het team beschrijft drie kernprincipes:

**Betrouwbaarheid boven features**: Het team geeft expliciet prioriteit aan het verbeteren van de betrouwbaarheid van bestaande features boven het toevoegen van nieuwe. Een feature die 95% van de tijd werkt en 5% van de tijd katastrofaal faalt, is minder waardevol dan een feature die 100% van de tijd werkt, ook al is de maximale output lager.

**Diepe integratie boven oppervlakkige breedte**: Claude Code integreert diep met de development workflow — het begrijpt projectstructuren, test-frameworks, CI-systemen. Het team kiest bewust voor diepgang in development-context boven het toevoegen van integraties met oppervlakkige waarde.

**Transparantie over black-box**: Claude Code toont zijn redenering, zijn plan, de tools die het aanroept. Dit vertrouwen-door-transparantie is een bewuste keuze — engineers moeten Claude Code kunnen controleren en corrigeren, niet alleen accepteren of weigeren.

## Conclusie en vooruitblik

De roadmap voor de komende 12 maanden focust op:
- Verdere verbetering van sub-agent capaciteit en coördinatie
- Betere lange-sessie-ondersteuning (minder context-verlies bij lange runs)
- Diepere IDE-integraties
- Verbeterde ondersteuning voor polyglot projecten (meerdere programmeertalen in één project)

De conferentie sluit af met de boodschap die door alle 24 talks heen heeft gelopen: we staan aan het begin van een tijdperk waarbij AI een volwaardige engineering-partner is — geen hulpmiddel, geen vervanging, maar een nieuwe entiteit in het engineering-ecosysteem. De engineers die leren samenwerken met deze partner, bouwen de software van morgen.`,
    quiz: [
      { vraag: "Wat is een van de meest impactvolle recente toevoegingen aan Claude Code?", opties: ["Een grafische interface", "Verbeterde sub-agent mogelijkheden en parallel task execution", "Integratie met social media", "Automatische deployment naar alle cloud-providers"], correct: 1, uitleg: "Sub-agents en parallel task execution zijn game-changers: Claude Code kan nu meerdere subtaken tegelijk aanpakken voor snellere resultaten." },
      { vraag: "Hoe verbetert de nieuwste versie van Claude Code de omgang met grote codebases?", opties: ["Door de codebase automatisch te verkleinen", "Via betere context-selectie en intelligentere keuze van relevante bestanden", "Door alle bestanden altijd in context te laden", "Via automatische refactoring van de hele codebase"], correct: 1, uitleg: "Nieuwere versies selecteren slimmer welke bestanden relevant zijn — zo wordt de context effectiever gebruikt bij grote projecten." },
      { vraag: "Welke nieuwe integratiemogelijkheid is toegevoegd aan Claude Code?", opties: ["Integratie met printerdrivers", "Verbeterde MCP-server ondersteuning voor bredere toolintegratie", "Integratie met blockchain-netwerken", "Native integratie met Microsoft Word"], correct: 1, uitleg: "Verbeterde MCP-server ondersteuning stelt Claude Code in staat om met een breder scala aan externe tools en services samen te werken." },
      { vraag: "Hoe blijf je op de hoogte van nieuwe Claude Code features?", opties: ["Wachten op persberichten", "De officiële Claude/Anthropic documentatie, release notes en de Claude Code GitHub repository volgen", "Alleen via social media", "Maandelijkse nieuwsbrief abonneren"], correct: 1, uitleg: "De beste bronnen zijn de officiële documentatie, GitHub release notes en Anthropic's eigen kanalen voor de meest actuele informatie." },
      { vraag: "Wat is de filosofie achter Claude Code's ontwikkelrichting?", opties: ["Zo snel mogelijk features toevoegen", "Betrouwbaarheid en diepte van agent-mogelijkheden boven oppervlakkige breedte", "Focussen op enterprise-features ten koste van individuele gebruikers", "De kosten zo laag mogelijk houden"], correct: 1, uitleg: "Claude Code focust op diepgang: betrouwbaardere agents, betere context-omgang en robuustere workflows — liever goed dan veel." },
    ],
  },
];

export function getTalkById(id: number): Talk | undefined {
  return talks.find((t) => t.id === id);
}

export function getTrack(id: TrackId): Track {
  return tracks.find((t) => t.id === id)!;
}

export function getTalksByTrack(trackId: TrackId): Talk[] {
  return talks.filter((t) => t.track === trackId);
}
