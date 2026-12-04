'use strict';
// Novellverkstan's content: own short original texts. Every round draws a few at random.

// ---------- Station 1 – Novellkurvan: four parts of a short story in order ----------
const ROLES = [
  { id: 'anslag', label: 'Anslag', short: 'Anslag', what: 'den kastar in läsaren i något och väcker en fråga', why: 'Anslaget kastar dig rakt in i något och väcker en fråga som du vill ha svar på.' },
  { id: 'konflikt', label: 'Konflikten växer', short: 'Konflikt', what: 'problemet växer och det står mer på spel', why: 'Här blir problemet större och spänningen stiger – det står mer på spel.' },
  { id: 'vand', label: 'Vändpunkt', short: 'Vändpunkt', what: 'här avgörs något och berättelsen vänder', why: 'Vändpunkten (klimax) är det avgörande ögonblicket: något händer eller någon väljer, och berättelsen vänder.' },
  { id: 'slut', label: 'Slut', short: 'Slut', what: 'den visar vad som blev kvar efteråt', why: 'Slutet visar vad som blev kvar efteråt. I en novell är det ofta öppet – du får tänka själv.' },
];
// [title, anslag, konflikten växer, vändpunkt, slut]
const STORIES = [
  ['Bussen', 'Bussdörrarna stängdes framför Noas näsa – och där inne, på sätet, låg hans mobil.',
    'Han sprang efter bussen genom två korsningar. Vid den tredje var den borta, och det hade börjat regna.',
    'Då bromsade en cykel in bredvid honom. Det var Sami från parallellklassen, med Noas mobil i handen.',
    'De gick hem tillsammans fast de bodde åt olika håll. Noa visste inte vad han skulle säga, men han ville inte att promenaden skulle ta slut.'],
  ['Provet', '– Mobilerna i lådan, sa läraren, och Ella insåg att hon hade pluggat till fel prov.',
    'Frågorna handlade om saker hon aldrig hört talas om. Bredvid henne skrev Leo fort, och hans papper låg helt öppet.',
    'Hon tittade på hans svar en lång sekund. Sedan vände hon bort blicken och skrev: "Det här kan jag inte, men så här tänker jag."',
    'När proven kom tillbaka stod det en rad i marginalen: "Ärligt och klokt. Kom och prata med mig."'],
  ['Matchen', 'Det var tre minuter kvar, 2–2, och Amira satt fortfarande på bänken.',
    'Tränaren tittade åt hennes håll men valde någon annan. Publiken skrek, och Amira kände sig mindre och mindre.',
    'Då skadade sig målvakten. – Amira, du står, sa tränaren – och hon hade aldrig stått i mål förut.',
    'Hon räddade inte straffen. Men på väg till omklädningsrummet klappade målvakten henne på axeln: – Du vågade i alla fall.'],
  ['Gruppchatten', 'Mobilen plingade mitt i middagen: någon hade lagt upp en bild på Vera i klassens gruppchatt.',
    'Kommentarerna kom snabbt, och de flesta var skämt. Vera skrev "haha" fast hon inte skrattade, och ännu fler skämt kom.',
    'Då skrev Kasper, som aldrig skrev något: "Ta bort bilden. Det är inte roligt."',
    'Bilden försvann efter en minut. Ingen skrev något mer, och Vera låg länge vaken och undrade hur många som hade läst utan att säga något.'],
  ['Mormors hus', 'Nyckeln låg under stenen, precis som mormor hade sagt i telefon från sjukhuset.',
    'Huset luktade instängt och klockorna hade stannat. Moa skulle bara hämta mormors glasögon, men de låg inte där de brukade.',
    'I sängbordslådan låg i stället ett brev med Moas namn på, skrivet med darrig handstil.',
    'Hon öppnade det inte. Hon stoppade det i jackan, hittade glasögonen på köksbordet och cyklade till sjukhuset så fort hon kunde.'],
  ['Audition', '– Nummer fjorton! ropade någon, och Lukas reste sig med gitarren i ett hårt grepp.',
    'Halvvägs in i låten sprack en sträng. Juryn tittade upp. Alla verkade vänta på att han skulle sluta.',
    'I stället lade han ifrån sig gitarren och sjöng resten av låten helt utan musik.',
    'Han gick inte vidare. Men när han gick ut ur salen hörde han någon i kön nynna på hans refräng.'],
  ['Skogen', 'Mobilens ficklampa slocknade, och först då förstod Ida och Jonatan att de inte visste var stigen var.',
    'De grälade om vilket håll de kommit ifrån. Det blev kallare, och varje ljud i mörkret lät större än det var.',
    'Plötsligt tystnade Jonatan och pekade: långt bort mellan träden blinkade ett rött ljus – masten vid skolan.',
    'De gick mot ljuset utan att säga något. Vid grinden tog Ida hans hand en kort sekund, och sedan släppte hon den igen.'],
  ['Lappen', 'På Hugos skåp satt en lapp: "Vi vet vad du gjorde."',
    'Hela dagen tittade han på alla som gick förbi. Var det Alva? Killarna i nian? Han åt ingen lunch.',
    'Efter sista lektionen fick han syn på sin lillasyster som fnissade bakom en pelare – med en tuschpenna i handen.',
    'Han var arg i tre sekunder. Sedan skrev han en egen lapp och satte den på hennes cykel.'],
  ['Flytten', 'Den sista kartongen bars ut, och Sara satt kvar på golvet i det tomma rummet.',
    'Pappa ropade från bilen, en gång, två gånger. Hon ville inte resa sig, för då skulle det bli på riktigt.',
    'Hon tog fram en penna och skrev, längst in i garderoben där ingen skulle se: "Sara bodde här. Det var bra."',
    'I bilen satte hon i hörlurarna och tittade framåt, inte bakåt. Nästan hela vägen.'],
  ['Hemligheten', '– Du får inte säga det till någon, viskade Nora. Sedan berättade hon.',
    'Hemligheten var tung att bära. Alla frågade varför Nora var borta så mycket, och Elin svarade "vet inte" tills det kändes som att ljuga.',
    'En dag frågade mentorn rakt ut. Elin tittade ner i bänken – och sa att hon var orolig för Nora.',
    'Nora pratade inte med henne på en vecka. Sedan kom ett sms: "Tack. Jag var för feg för att säga det själv."'],
  ['Cykeln', 'Adams cykel var borta. Bara låset låg kvar i gruset vid stationen, uppklippt.',
    'Han gick hem tre kilometer och tänkte på allt han hade sparat ihop till den. Samma kväll såg han annonsen på nätet: hans cykel, till salu.',
    'Han skrev till säljaren och bestämde en träff – men i stället för att gå dit själv visade han annonsen för polisen.',
    'Två dagar senare stod cykeln utanför dörren med ett nytt lås. Adam hade lärt sig något han helst inte hade velat lära sig.'],
  ['Snöstormen', 'Strömmen gick klockan sju på kvällen, mitt i Wilmas onlinematch.',
    'Inget wifi, mobilen på tre procent och hela familjen i samma rum med ett enda stearinljus. Ingen visste vad man skulle prata om.',
    'Då tog farfar fram en gammal kortlek: – Jag ska lära er ett spel där man får fuska.',
    'När strömmen kom tillbaka vid midnatt var det ingen som reste sig först.'],
];

// ---------- Station 2 – Vem berättar? ----------
const PERS_BINS = [
  { id: 'jag', label: 'Jag-berättare', sub: 'första person', sym: 'jag', m: '#7a3e6b',
    def: 'En jag-berättare är någon i berättelsen som själv berättar: "jag", "vi". Vi vet bara det jaget vet.' },
  { id: 'nara', label: 'Hon/han – nära', sub: 'följer en person', sym: 'hon', m: '#2f6f5e',
    def: 'Berättaren säger "hon" eller "han" men följer en person tätt: vi får veta vad just hen tänker – men inte vad de andra tänker.' },
  { id: 'allv', label: 'Allvetande', sub: 'vet allt om alla', sym: '∞', m: '#2b4a6f',
    def: 'En allvetande berättare står utanför och vet vad flera personer tänker – ibland också vad som ska hända längre fram.' },
];
const PERS = [
  ['Jag visste att det var fel i samma sekund som jag tryckte på skicka.', 'jag', '"Jag" berättar själv om sin egen känsla.'],
  ['Ingen i klassen vet att jag fortfarande sover med lampan tänd. Och så ska det förbli.', 'jag', 'Det är "jag" som berättar och delar sin hemlighet med dig.'],
  ['Mamma säger att jag överdriver. Jag säger att hon inte förstår. Vi har nog båda lite rätt.', 'jag', 'Berättaren är en person i berättelsen och säger "jag".'],
  ['Det första jag såg när jag vaknade var att snön hade kommit.', 'jag', 'Vi ser världen genom ett "jag".'],
  ['Vi var fyra som gick in i det övergivna huset. Jag var den enda som inte ville.', 'jag', '"Vi" och "jag": berättaren var själv med.'],
  ['Jag låtsades läsa, men egentligen lyssnade jag på vad de sa om mig vid bordet bakom.', 'jag', 'Bara jaget vet att hen låtsades – det är jaget som berättar.'],
  ['Om jag hade vetat hur dagen skulle sluta hade jag stannat i sängen.', 'jag', 'Jaget ser tillbaka på något hen själv varit med om.'],
  ['Min bror har aldrig sagt förlåt i hela sitt liv. Inte förrän i går.', 'jag', '"Min bror" – berättaren är en person i berättelsen.'],
  ['Liam stirrade på skärmen. Varför svarade hon inte? Han hade ju sett att hon läst.', 'nara', 'Vi är inne i Liams huvud, men vet inte vad hon tänker.'],
  ['Hanna kände hur kinderna blev varma. Tittade alla på henne nu?', 'nara', 'Vi känner det Hanna känner – men vet inte vad de andra tänker.'],
  ['Omar räknade stegen till dörren. Tolv. Han skulle klara tolv steg till.', 'nara', 'Vi följer Omars tankar, tätt intill honom.'],
  ['Elsa förstod inte varför mamma plötsligt var så tyst. Hade hon gjort något?', 'nara', 'Vi vet lika lite som Elsa om vad mamma tänker. Det är typiskt för en berättare nära en person.'],
  ['Det luktade klor i simhallen, och Nils tänkte att han hellre skulle dö än hoppa från femman.', 'nara', 'Nils tankar, men "han" – inte "jag".'],
  ['Maja låg vaken och lyssnade på regnet. I morgon skulle hon säga det, bestämde hon.', 'nara', 'Berättaren följer Maja och hennes beslut.'],
  ['Theo såg bara ryggarna på de andra som gick före. Ingen vände sig om.', 'nara', 'Vi ser bara det Theo ser.'],
  ['Felicia visste inte vad killen i kassan tänkte, men hon var säker på att han skrattade åt henne.', 'nara', 'Berättaren vet lika lite som Felicia om killen – den följer bara henne.'],
  ['Lisa trodde att Ahmed hatade henne. Ahmed, å sin sida, hade skrivit hennes namn i sin anteckningsbok fyrtio gånger.', 'allv', 'Berättaren vet vad båda tänker och gör – det vet ingen av dem själva.'],
  ['Ingen av dem i bilen kunde veta att det var sista gången de åkte den vägen tillsammans.', 'allv', 'Berättaren vet något om framtiden som personerna inte vet.'],
  ['Läraren längtade hem, eleverna var uttråkade, och ute på gården satt en kråka och väntade på deras smörgåsar.', 'allv', 'Berättaren vet vad läraren, eleverna och till och med kråkan vill.'],
  ['Det skulle dröja tjugo år innan Edvin förstod vad hans pappa hade menat den kvällen.', 'allv', 'Berättaren ser tjugo år framåt – det är allvetande.'],
  ['Medan Sofia oroade sig för provet låg hennes bästa kompis vaken av helt andra skäl.', 'allv', 'Berättaren vet vad två personer går och tänker på var för sig.'],
  ['Alla i salen höll andan – domaren av nervositet, publiken av förväntan och Kim för att han hade glömt texten.', 'allv', 'Berättaren vet varför alla håller andan: domaren, publiken och Kim.'],
  ['Byn sov. Bara bagaren var vaken, och han visste ännu inte att han snart skulle bli rik.', 'allv', 'Berättaren vet något om bagarens framtid som han själv inte vet.'],
  ['Både Ali och Jenny låtsades att de inte brydde sig. Båda ljög.', 'allv', 'Berättaren ser in i båda två och avslöjar att de ljuger.'],
];

// ---------- Station 3 – Visa, inte berätta ----------
// feelings that are too close to each other never stand side by side as choices
const FEELINGS = ['nervös', 'arg', 'glad', 'ledsen', 'rädd', 'generad', 'avundsjuk', 'trött', 'uttråkad', 'stolt', 'ensam', 'förälskad'];
const NEAR = [['ledsen', 'ensam'], ['trött', 'uttråkad'], ['nervös', 'rädd'], ['nervös', 'generad']];
// [name, feeling, the shown text, what in the text shows it]
const SHOW = [
  ['Ludvig', 'nervös', 'Ludvig torkade händerna mot byxorna för tredje gången och läste första meningen på lappen igen, fast han kunde den utantill.', 'Svettiga händer och att läsa samma sak om och om igen – kroppen visar nervositeten.'],
  ['Tilda', 'arg', 'Tilda smällde igen skåpdörren så att hela raden skakade och gick därifrån utan att se sig om.', 'Smällen och att hon går utan att se sig om visar ilskan.'],
  ['Josef', 'glad', 'Josef läste sms:et en gång till, och en gång till. Sedan sprang han nerför trapporna två steg i taget.', 'Han läser om det och springer – glädjen syns i farten.'],
  ['Linnea', 'ledsen', 'Linnea vände ansiktet mot bussfönstret och torkade snabbt kinden med ärmen när någon satte sig bredvid.', 'Hon torkar bort tårar och gömmer ansiktet.'],
  ['Elias', 'rädd', 'Varje gång golvet knarrade höll Elias andan och drog upp täcket ända till näsan.', 'Att hålla andan och gömma sig under täcket visar rädsla.'],
  ['Mira', 'generad', 'När alla vände sig om blev Mira röd ända ut i öronen och låtsades leta efter något i väskan.', 'Röda öron och att låtsas vara upptagen – hon skäms.'],
  ['Ebba', 'avundsjuk', 'Ebba gratulerade Wilma till huvudrollen och log – men i fickan rev hon rollistan i små, små bitar.', 'Leendet utåt och pappret hon river sönder i hemlighet visar avundsjuka.'],
  ['Viktor', 'trött', 'Viktors ögonlock kändes som bly. Han gäspade så att käken knakade och somnade nästan med gaffeln i handen.', 'Tunga ögonlock, gäspningar och nästan sova vid bordet.'],
  ['Alva', 'uttråkad', 'Alva räknade takplattorna. Fyrtiotvå. Hon räknade dem igen, baklänges, och klockan hade bara gått två minuter.', 'Att räkna takplattor för att tiden går så långsamt.'],
  ['Isak', 'stolt', 'Pappa satte upp diplomet på kylskåpet, och Isak gick förbi det fem gånger den kvällen – bara för att se det.', 'Han vill se diplomet igen och igen.'],
  ['Noel', 'ensam', 'I matsalen satte sig Noel vid ett tomt bord och stirrade ner i mobilen, fast skärmen var svart.', 'Ett tomt bord och en svart skärm han låtsas titta på.'],
  ['Kevin', 'förälskad', 'Varje gång Leia skrattade i bänken bakom glömde Kevin vad han höll på att skriva.', 'Hennes skratt får honom att tappa tråden.'],
  ['Hampus', 'arg', 'Hampus knöt nävarna så hårt att naglarna gjorde märken i handflatorna, men han sa ingenting.', 'Knutna nävar – ilskan hålls inne.'],
  ['Aya', 'rädd', 'Hunden morrade. Aya stod helt stilla, och hjärtat slog så hårt att hon hörde det i öronen.', 'Hon fryser till och hjärtat bultar.'],
  ['Lova', 'glad', 'Det var tisdag och regnade, men Lova nynnade hela vägen till skolan och hoppade i varenda vattenpöl.', 'Nynnandet och hoppen trots regnet.'],
  ['Sebastian', 'nervös', 'Sebastian gick fram och tillbaka i hallen, slog numret – och tryckte bort samtalet igen.', 'Han vågar inte ringa: fram och tillbaka, och avbryter.'],
  ['Amanda', 'ledsen', 'Amanda gick raka vägen till sitt rum, lade sig med ansiktet mot väggen, och kudden var blöt när hon till slut somnade.', 'Blöt kudde – hon har gråtit.'],
  ['Lukas', 'generad', 'Lukas förstod att hon vinkade till någon bakom honom. Han låtsades att han bara rättade till håret.', 'Han försöker dölja ett pinsamt misstag.'],
  ['Nadia', 'stolt', 'Efter loppet stod Nadia rakare än vanligt och höll upp medaljen så att alla som gick förbi kunde se den.', 'Rak i ryggen och medaljen synlig för alla.'],
  ['Ali', 'avundsjuk', 'Alla samlades kring Jacks nya mobil. Ali sa högt att hans egen var bättre, fast det inte var sant.', 'Han ljuger för att inte vara sämre än Jack.'],
  ['Klara', 'ensam', 'På fredagskvällen bläddrade Klara igenom bilderna från festen hon inte var bjuden till, en efter en, tills mobilen blev varm.', 'Hon var inte bjuden och tittar på de andra – ensam hemma.'],
];

// ---------- Station 4 – Miljö eller person? ----------
// m = miljöskildring (place, weather, mood), p = personskildring (looks, way of being, thoughts), h = handling or dialogue
const SCENES = [
  [['Köket luktade bränd toast, och kranen droppade i diskhon.', 'm'], ['Pappa stod vid spisen.', 'h'], ['Hans skjorta var fel knäppt och håret stod på ända.', 'p'], ['– Godmorgon, sa han, lite för glatt.', 'h']],
  [['Omklädningsrummet var fuktigt, och ett lysrör blinkade i taket.', 'm'], ['Jonna var längst i laget, med breda axlar och en fläta ner till midjan.', 'p'], ['Hon drog på sig tröjan och gick ut på planen.', 'h']],
  [['Vi klev av tåget.', 'h'], ['Perrongen var tom, och vinden drev snö längs rälsen.', 'm'], ['Morfar väntade i sin gamla gröna jacka, mindre än jag mindes honom.', 'p']],
  [['Malik var tyst och vaksam, en sådan som alltid satt närmast dörren.', 'p'], ['Han slog sig ner vid fönstret.', 'h'], ['Ute låg skolgården grå och tom, med en ensam fotboll vid staketet.', 'm']],
  [['Det var mitt i juli, och luften över bryggan dallrade av värme.', 'm'], ['Stella hade fräknar över hela näsan och skrattade med hela ansiktet.', 'p'], ['Hon tog sats och hoppade i.', 'h']],
  [['– Är det någon här? ropade Erik.', 'h'], ['Rummet var fullt av möbler under vita lakan, och det luktade gammalt papper.', 'm'], ['Erik var blek, och fingrarna darrade runt ficklampan.', 'p']],
  [['Biblioteket var varmt och nästan tyst, bara ett element knäppte då och då.', 'm'], ['Bibliotekarien hade glasögonen på nästippen, och läpparna rörde sig när hon läste.', 'p'], ['Jag lämnade tillbaka boken utan att säga något.', 'h']],
  [['Frans var en sådan som aldrig blev arg och aldrig hade bråttom.', 'p'], ['Hans lägenhet var full av växter, och solen föll i ränder genom persiennerna.', 'm'], ['Han ställde fram två koppar te.', 'h']],
  [['Neonskyltarna speglade sig i de blöta gatorna, och en trasig gatlykta surrade.', 'm'], ['Ella gick fortare.', 'h'], ['Hon var liten för sin ålder, i en för stor jacka, och blicken letade hela tiden efter utgångar.', 'p']],
  [['Bussen bromsade in.', 'h'], ['Den nya killen hade lockigt hår, hörlurar runt halsen och ett leende som såg lite osäkert ut.', 'p'], ['Utanför fönstret gled gula åkrar förbi, platta och oändliga.', 'm']],
  [['Gymnastiksalen ekade, och det luktade svett och gummi.', 'm'], ['Läraren var en kort man med visselpipa och en röst som en mistlur.', 'p'], ['– Två varv runt salen, sa han.', 'h']],
  [['Mormor var ett huvud kortare än jag, men när hon blev arg verkade hon tre meter lång.', 'p'], ['I hennes trädgård växte rabarbern i stora snår, och äppelträden lutade sig över staketet.', 'm'], ['Hon räckte mig en korg.', 'h']],
  [['Tältduken fladdrade i vinden, och sjön var svart som bläck.', 'm'], ['Vi kröp ner i sovsäckarna.', 'h'], ['Ebbe var den modigaste av oss, men i kväll var han tyst och bet på naglarna.', 'p']],
  [['Jag öppnade dörren till klassrummet.', 'h'], ['Stolarna stod uppställda på bänkarna, och tavlan var full av förra lektionens siffror.', 'm'], ['Vid fönstret stod Ronja i svart huvtröja, med armarna i kors och en blick som sa: säg ingenting.', 'p']],
  [['Lägenheten högst upp hade sneda väggar och ett runt fönster, som i en båt.', 'm'], ['Där bodde Selma, sjuttio år, med silverhår i en knut och en ring på varje finger.', 'p'], ['– Kom in, sa hon, innan jag hunnit knacka.', 'h']],
];
const KINDS = {
  m: { label: 'miljöskildring', what: 'beskriver platsen, vädret eller stämningen' },
  p: { label: 'personskildring', what: 'beskriver hur en person ser ut, är eller tänker' },
  h: { label: 'handling eller dialog', what: 'berättar vad som händer eller vad någon säger' },
};

// ---------- Station 5 – Bildspråk i dikten ----------
const BILD_BINS = [
  { id: 'lik', label: 'Liknelse', sub: 'som, likt', sym: 'som', m: '#2f6f5e',
    def: 'En liknelse jämför två saker med ett jämförelseord: som, likt, liksom. "Trög som sirap."' },
  { id: 'met', label: 'Metafor', sub: 'är något annat', sym: '=', m: '#7a3e6b',
    def: 'En metafor säger att något ÄR något annat – utan "som". "Klassrummet är ett akvarium."' },
  { id: 'bes', label: 'Besjälning', sub: 'saker blir levande', sym: '☺', m: '#9a5b13',
    def: 'Besjälning (personifikation) låter en sak, ett djur eller naturen göra något som människor gör: klockan vägrar, vinden leker.' },
  { id: 'rak', label: 'Rakt ut', sub: 'inget bildspråk', sym: '–', m: '#2b4a6f',
    def: 'Raden säger det rakt ut, utan bild. Ordet "som" kan stå där ändå – "som vanligt" jämför ingenting.' },
];
// [title, [line, kind, why] × 4]
const POEMS = [
  ['Måndag', [
    ['Måndagen kryper fram som en snigel,', 'lik', 'Måndagen jämförs med en snigel med ordet "som".'],
    ['klassrummet är ett akvarium,', 'met', 'Klassrummet sägs VARA ett akvarium – instängt och tyst. Inget "som".'],
    ['och klockan på väggen vägrar gå.', 'bes', 'En klocka kan inte vägra. Den får en människas vilja.'],
    ['Jag har glömt min penna igen.', 'rak', 'Det står precis vad som hänt. Ingen bild.']]],
  ['Novemberkväll', [
    ['Gatlyktorna gäspar en efter en,', 'bes', 'Lyktor kan inte gäspa – de får något mänskligt.'],
    ['himlen är ett blött, grått täcke,', 'met', 'Himlen sägs vara ett täcke, utan "som".'],
    ['regnet trummar som otåliga fingrar,', 'lik', 'Regnet jämförs med fingrar med "som".'],
    ['och bussen är sen, som vanligt.', 'rak', '"Som vanligt" jämför ingenting – det betyder "precis som det brukar". En fälla!']]],
  ['Hon', [
    ['Hennes skratt är ett fyrverkeri,', 'met', 'Skrattet ÄR ett fyrverkeri – en metafor.'],
    ['ögonen gröna som gräs i juni,', 'lik', 'Ögonen jämförs med gräs med "som".'],
    ['hon sitter två bänkar framför mig,', 'rak', 'Bara var hon sitter. Rakt ut.'],
    ['och vinden leker med hennes hår.', 'bes', 'Vinden kan inte leka – den görs levande.']]],
  ['Matchen', [
    ['Bollen är en planet i sin egen bana,', 'met', 'Bollen sägs vara en planet, utan "som".'],
    ['publiken dånar som ett åskväder,', 'lik', 'Publiken jämförs med åska med "som".'],
    ['nätet väntar tålmodigt på sin gäst,', 'bes', 'Ett nät kan inte vänta tålmodigt – det får mänskliga egenskaper.'],
    ['det står noll–noll i halvtid.', 'rak', 'Bara ställningen. Inget bildspråk.']]],
  ['Morgon', [
    ['Väckarklockan skriker i mitt öra,', 'bes', 'En klocka kan inte skrika – den besjälas.'],
    ['täcket är en varm grotta,', 'met', 'Täcket ÄR en grotta – en metafor.'],
    ['jag är trög som sirap,', 'lik', 'Jag jämförs med sirap med "som".'],
    ['klockan är tio över sju.', 'rak', 'Bara tiden, rakt ut.']]],
  ['Staden', [
    ['Staden är en djungel av betong,', 'met', 'Staden sägs vara en djungel.'],
    ['husen sträcker sig mot molnen,', 'bes', 'Hus kan inte sträcka på sig – de får en kropp som en människa.'],
    ['bilarna kryper fram likt myror,', 'lik', '"Likt" är också ett jämförelseord – alltså en liknelse.'],
    ['jag väntar på grönt ljus.', 'rak', 'Precis det som händer. Ingen bild.']]],
  ['Havet', [
    ['Havet andas in och andas ut,', 'bes', 'Havet andas som en levande varelse.'],
    ['vågorna glittrar som tusen speglar,', 'lik', 'Vågorna jämförs med speglar med "som".'],
    ['stranden är en sida utan ord,', 'met', 'Stranden ÄR en tom sida – en metafor.'],
    ['jag tar av mig skorna.', 'rak', 'Rakt ut, ingen bild.']]],
  ['Provet', [
    ['Frågorna stirrar på mig från pappret,', 'bes', 'Frågor kan inte stirra – de får ögon som människor.'],
    ['mitt huvud är ett tomt rum,', 'met', 'Huvudet sägs vara ett tomt rum.'],
    ['tankarna flyger iväg som skrämda fåglar,', 'lik', 'Tankarna jämförs med fåglar med "som".'],
    ['jag skriver mitt namn längst upp.', 'rak', 'Bara det jag gör. Ingen bild.']]],
];

// ---------- The final quiz: [question, right, wrong, wrong, wrong, why] ----------
const BANK = [
  ['Vad kallas början på en novell som kastar läsaren rakt in i handlingen?', 'Anslag', 'Klimax', 'Epilog', 'Avtoning', 'Anslaget ska väcka nyfikenhet direkt – ofta mitt i en händelse.'],
  ['Vad är typiskt för en novell?', 'Kort, få personer och en händelse i centrum', 'Många kapitel och huvudpersoner', 'Alltid ett lyckligt slut', 'Skriven på rim', 'En novell är en kort berättelse. Den håller sig ofta till en händelse och några få personer.'],
  ['Vad är vändpunkten (klimax) i en berättelse?', 'Det avgörande ögonblicket då berättelsen vänder', 'Den första meningen', 'När personerna presenteras', 'En sammanfattning på slutet', 'Spänningen är som högst i vändpunkten. Efter den går kurvan ner mot slutet.'],
  ['Vad är ett öppet slut?', 'Läsaren får själv fundera på hur det går', 'Allt förklaras noga', 'Texten slutar mitt i en mening', 'Alla får det de vill ha', 'Ett öppet slut svarar inte på allt. Det gör att berättelsen fortsätter i läsarens huvud.'],
  ['"Jag visste att det var fel." Vilken sorts berättare är det?', 'Jag-berättare', 'Allvetande berättare', 'Hon/han-berättare nära en person', 'Ingen berättare', '"Jag" berättar själv – första person.'],
  ['Vad kan en allvetande berättare som en jag-berättare inte kan?', 'Veta vad flera personer tänker', 'Använda dialog', 'Beskriva en miljö', 'Ha ett slut', 'Jag-berättaren vet bara vad hen själv tänker. Den allvetande vet vad alla tänker.'],
  ['"Det skulle dröja tjugo år innan Edvin förstod." Vilken berättare?', 'Allvetande – den vet om framtiden', 'Jag-berättare', 'Hon/han nära, som bara vet det Edvin vet nu', 'Ingen alls', 'Berättaren vet vad som ska hända långt senare. Det kan bara en allvetande berättare.'],
  ['"Moa undrade varför ingen svarade." Vilken berättare passar bäst?', 'Hon/han-berättare nära en person', 'Jag-berättare', 'Allvetande berättare', 'Dramatik', 'Vi följer Moas tankar men vet inte vad de andra tänker – berättaren är nära henne.'],
  ['Vad betyder "visa, inte berätta" (gestaltning)?', 'Läsaren förstår känslan genom handlingar och detaljer', 'Att texten ska ha bilder', 'Att allt ska sägas rakt ut', 'Att man inte får ha dialog', 'I stället för "hon var nervös" visar du det: svettiga händer, ett ben som skakar.'],
  ['Vilken mening gestaltar att någon är nervös?', 'Han trummade med fingrarna och tittade på klockan igen.', 'Han var väldigt nervös.', 'Han kände sig nervös hela dagen.', 'Nervositeten var stor.', 'Bara den första visar nervositeten – de andra säger den rakt ut.'],
  ['Varför gestaltar författare i stället för att säga allt rakt ut?', 'Läsaren blir delaktig och känner själv', 'Texten blir kortare', 'Då slipper man beskriva något', 'Det är en regel i svenskan', 'När du själv drar slutsatsen ("hon är arg!") känns det mer – du är med i berättelsen.'],
  ['"Hennes skratt är ett fyrverkeri." Vad är det?', 'Metafor', 'Liknelse', 'Besjälning', 'Rim', 'Skrattet sägs VARA ett fyrverkeri, utan "som". Det är en metafor.'],
  ['"Han sprang som en vind." Vad är det?', 'Liknelse', 'Metafor', 'Besjälning', 'Inget bildspråk', '"Som" jämför honom med vinden – en liknelse.'],
  ['"Vinden viskade i trädtopparna." Vad är det?', 'Besjälning', 'Liknelse', 'Metafor', 'Inget bildspråk', 'Vinden kan inte viska. Den får något mänskligt – besjälning.'],
  ['"Hon kom för sent, som vanligt." Vad är det?', 'Inget bildspråk – "som vanligt" jämför inget', 'Liknelse', 'Metafor', 'Besjälning', 'Ordet "som" gör inte allt till en liknelse. Här jämförs ingenting med något annat.'],
  ['Gör om liknelsen "Han är stark som en björn" till en metafor.', 'Han är en björn.', 'Han är stark.', 'Björnen är stark.', 'Han är starkare än en björn.', 'En metafor tar bort "som": han ÄR en björn.'],
  ['"Mitt rum är en soptipp." Vad menas?', 'Rummet är väldigt stökigt', 'Rummet ligger vid en soptipp', 'Rummet luktar gott', 'Rummet är tomt', 'Metaforen överdriver för att visa hur stökigt det är.'],
  ['Vad är en miljöskildring?', 'En beskrivning av platsen och stämningen', 'En beskrivning av hur en person ser ut', 'Ett samtal mellan två personer', 'Slutet på en novell', 'Miljöskildringen visar var och när – och ger ofta en stämning: mörkt, kallt, hemtrevligt.'],
  ['Vilken mening är en inre personskildring?', 'Hon undrade om någon någonsin skulle förstå henne.', 'Hon hade rött hår.', 'Hon var lång och smal.', 'Rummet var kallt.', 'En inre personskildring visar tankar och känslor. Utseende är yttre personskildring.'],
  ['Vad är en tillbakablick?', 'Berättelsen hoppar bakåt i tiden', 'Berättelsen hoppar framåt i tiden', 'Två händelser berättas omväxlande', 'Personen tittar i en spegel', 'En tillbakablick visar något som hände tidigare – ofta för att förklara nuet.'],
  ['Vad är parallellhandling?', 'Två händelseförlopp berättas omväxlande', 'Att berättelsen hoppar bakåt', 'En dikt med två strofer', 'Två personer som pratar', 'Med parallellhandling följer läsaren två trådar som ofta möts på slutet.'],
  ['Vad kan en dialog visa om en person?', 'Hur personen är – genom vad hen säger och hur', 'Bara vad klockan är', 'Inget – dialog är bara utfyllnad', 'Bara var berättelsen utspelar sig', 'Hur någon pratar – kort, snällt, ironiskt – är också en personskildring.'],
  ['Vad kallas diktning, ofta i versrader med rytm och bilder?', 'Lyrik', 'Epik', 'Dramatik', 'Sakprosa', 'Skönlitteratur delas ofta in i epik (berättelser), lyrik (dikter) och dramatik (pjäser).'],
  ['Vilken av de här är en liknelse?', 'Kall som is', 'Han är ett lejon', 'Solen ler', 'Det är kallt ute', '"Som" jämför – kall som is. "Han är ett lejon" är en metafor och "solen ler" är besjälning.'],
];

// ---------- Try it first: a live model before each round (the first visit of a station) ----------
const EXPLORE = {
  kurva: { title: 'Prova först: dra genom en novell', control: 'slider', label: 'Här i novellen',
    steps: ['Anslag', 'Konflikten växer', 'Vändpunkt', 'Slut'],
    rule: 'Regeln: spänningen stiger tills något avgörs i vändpunkten – sedan sjunker den mot slutet.' },
  pers: { title: 'Prova först: samma scen, tre berättare', control: 'switch', label: 'Välj berättare',
    steps: [
      { label: 'Jag', text: 'Jag såg Elsa titta på mig när jag kom in i klassrummet. Hon är nog fortfarande arg för i går, tänkte jag, och satte mig längst bak.',
        note: 'Vi vet bara vad jaget tänker. Vad Elsa tänker får vi gissa – precis som jaget.' },
      { label: 'Han – nära', text: 'Noel såg Elsa titta på honom när han kom in i klassrummet. Hon är nog fortfarande arg för i går, tänkte han, och satte sig längst bak.',
        note: 'Nu står det "han", men vi är fortfarande inne i Noels huvud. Elsas tankar är lika hemliga som förut.' },
      { label: 'Allvetande', text: 'Noel såg Elsa titta på honom och trodde att hon var arg. Men Elsa var inte arg – hon ville be om ursäkt. Det skulle dröja till maj innan hon vågade.',
        note: 'Berättaren vet vad båda tänker – och till och med vad som ska hända. Läsaren vet mer än personerna.' },
    ],
    rule: 'Regeln: fråga dig vem som säger "jag", vems tankar du får veta och om berättaren vet mer än personerna.' },
  visa: { title: 'Prova först: från berättat till visat', control: 'slider', label: 'Så mycket visas',
    steps: [
      { label: 'Berättat', text: 'Lova var arg på sin bror.', note: 'Känslan står rakt ut. Du förstår, men du känner inte så mycket.' },
      { label: 'Lite visat', text: 'Lova var arg på sin bror. Hon smällde igen dörren.', note: 'En handling visar känslan – men ordet "arg" står kvar och gör jobbet åt dig.' },
      { label: 'Visat', text: 'Lova smällde igen dörren så att tavlan i hallen slog i väggen. – Fråga inte ens, sa hon utan att titta på sin bror.',
        note: 'Ordet "arg" är borta. Du listar ut det själv av dörren, tavlan och blicken – och därför känns det mer.' },
    ],
    rule: 'Regeln: gestaltning visar en känsla genom vad personen gör, säger och hur kroppen reagerar – läsaren drar slutsatsen.' },
  skildr: { title: 'Prova först: tre sorters meningar i en scen', control: 'switch', label: 'Lys upp',
    scene: 14,
    steps: [
      { label: 'Miljö', kind: 'm', note: 'Platsen: de sneda väggarna och det runda fönstret. Det ger stämning innan något har hänt.' },
      { label: 'Person', kind: 'p', note: 'Selma: ålder, hår och ringar. Det säger något om vem hon är innan hon ens har sagt något.' },
      { label: 'Handling', kind: 'h', note: 'Vad som händer och vad som sägs. Att hon säger "kom in" innan någon har knackat visar också något om henne.' },
    ],
    rule: 'Regeln: miljöskildring beskriver platsen, personskildring beskriver människan – och handlingen driver berättelsen framåt.' },
  bild: { title: 'Prova först: samma sak på fyra sätt', control: 'switch', label: 'Välj sätt',
    steps: [
      { label: 'Rakt ut', text: 'Bussen var full och varm.', note: 'Inget bildspråk – raden säger precis vad den menar.' },
      { label: 'Liknelse', text: 'Bussen var full som en burk sardiner.', note: '"Som" jämför bussen med en sardinburk. Två saker, ett jämförelseord.' },
      { label: 'Metafor', text: 'Bussen var en burk sardiner.', note: '"Som" är borta: bussen ÄR en sardinburk. Starkare – och vi förstår ändå att det är en bild.' },
      { label: 'Besjälning', text: 'Bussen stönade när den stängde dörrarna om oss.', note: 'Bussen gör något som människor gör – den stönar. Då blir den nästan levande.' },
    ],
    rule: 'Regeln: liknelsen jämför med "som", metaforen säger att något ÄR något annat, besjälningen ger saker mänskliga drag.' },
};

// What a wrong quiz answer really is – the misconception behind it (exact answer text as key)
const QUIZ_WHY_NOT = {
  'Klimax': 'Klimax är vändpunkten – spänningens topp mitt i eller mot slutet, inte början.',
  'Epilog': 'En epilog är ett efterord som kommer efter själva berättelsen.',
  'Avtoning': 'Avtoningen är när spänningen sjunker efter vändpunkten, mot slutet.',
  'Jag-berättare': 'En jag-berättare säger "jag" och vet bara vad hen själv tänker.',
  'Allvetande berättare': 'En allvetande berättare vet vad flera personer tänker – ibland också vad som ska hända.',
  'Hon/han-berättare nära en person': 'En hon/han-berättare nära en person följer en enda person och vet bara vad hen tänker.',
  'Liknelse': 'En liknelse jämför med ett jämförelseord: som, likt.',
  'Metafor': 'En metafor säger att något ÄR något annat – utan "som".',
  'Besjälning': 'Besjälning ger en sak, ett djur eller naturen något mänskligt.',
  'Inget bildspråk': '"Inget bildspråk" betyder att raden säger det rakt ut. Leta efter en jämförelse eller något som får mänskliga drag.',
  'Epik': 'Epik är berättande texter: romaner, noveller och sagor.',
  'Dramatik': 'Dramatik är texter som är skrivna för att spelas, som pjäser och manus.',
  'Sakprosa': 'Sakprosa handlar om verkligheten: nyheter, faktatexter och debattartiklar.',
  'Rim': 'Rim är när ord låter lika i slutet (hus – mus). Det är ljud, inte en bild.',
  'Han var väldigt nervös.': 'Den meningen säger känslan rakt ut – den berättar i stället för att visa.',
  'Han kände sig nervös hela dagen.': 'Den meningen säger känslan rakt ut – den berättar i stället för att visa.',
  'Nervositeten var stor.': 'Den meningen säger känslan rakt ut – den berättar i stället för att visa.',
  'Hon hade rött hår.': 'Hår är utseende – det är yttre personskildring.',
  'Hon var lång och smal.': 'Längd och kropp är utseende – det är yttre personskildring.',
  'Rummet var kallt.': 'Rummet är en plats – det är miljöskildring.',
  'Han är ett lejon': 'Han ÄR ett lejon, utan "som" – det är en metafor.',
  'Solen ler': 'Solen gör något mänskligt – det är besjälning.',
  'Det är kallt ute': 'Det sägs rakt ut, utan någon bild.',
  'Berättelsen hoppar framåt i tiden': 'Ett hopp framåt är en framåtblick – en tillbakablick går bakåt.',
  'Att berättelsen hoppar bakåt': 'Ett hopp bakåt är en tillbakablick.',
  'Två händelser berättas omväxlande': 'Två händelser omväxlande är parallellhandling, inte ett hopp bakåt.',
  'Björnen är stark.': 'Nu handlar meningen om björnen, inte om honom – bilden är borta.',
  'Han är stark.': 'Här finns ingen bild alls längre – en metafor behåller björnen men tar bort "som".',
  'Han är starkare än en björn.': 'Det är fortfarande en jämförelse. En metafor säger att han ÄR en björn.',
};

// A question for the class at the end of each station – literature is about choices and values
const DISCUSS = {
  kurva: 'Vilket av sluten var mest öppet? Hur tror du att det fortsätter – och varför lämnar författaren det öppet?',
  pers: 'Ta ett av utdragen och berätta det med en annan berättare. Vad får läsaren veta då – och vad försvinner?',
  visa: 'Finns det tillfällen då det är bättre att säga en känsla rakt ut? Ge ett exempel och säg varför.',
  skildr: 'Hur kan vädret eller platsen i en scen säga något om hur en person mår? Hitta ett exempel i en text du har läst.',
  bild: 'Vilken bild i dikterna fastnade hos dig? Blir raden bättre eller sämre om den sägs rakt ut – varför?',
  quiz: 'Vilket grepp – perspektiv, gestaltning, skildring eller bildspråk – skulle du använda först i en egen novell, och varför?',
};
