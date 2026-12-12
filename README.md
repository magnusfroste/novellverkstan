# Novellverkstan

Lär dig hur en novell är uppbyggd, vem som berättar, gestaltning (visa, inte berätta), miljö- och personskildring och bildspråk som liknelse och metafor.

![Novellverkstan](https://www.skolappar.org/images/74725922ed9e6a432d09d431ea7b7d22.png)

**Spela:** https://novellverkstan.skolappar.org · **På Skolappar:** [skolappar.org/app/novellverkstan](https://www.skolappar.org/app/novellverkstan) · öppen källkod (MIT)

## Om appen

Novellverkstan tränar skönlitteratur i svenska för åk 7–9 med korta originaltexter skrivna för appen. Du lägger novellens delar på spänningskurvan (anslag, konflikt, vändpunkt/klimax och öppet slut) och sorterar utdrag efter berättarperspektiv: jag-berättare, en berättare nära en person eller en allvetande berättare. Du läser känslor som gestaltas och inte sägs rakt ut, markerar miljöskildring och personskildring i en text och hittar bildspråk i dikter: liknelse, metafor och besjälning. Ett fel ger en förklaring av just det misstaget och uppgiften kommer tillbaka senare. Allt slutar med ett blandat quiz om novell, dikt, lyrik och berättarteknik.

## Läroplanen

Novellverkstan följer Lgr22 och tränar det här centrala innehållet:

- **Svenska, åk 7–9 – Läsa och skriva:** Gemensam och enskild läsning. Strategier för att förstå, tolka och analysera texter från olika medier. Att urskilja texters budskap, tema och motiv samt deras syfte, avsändare och sammanhang. Att urskilja innehåll som kan vara direkt uttalat eller indirekt uttryckt i texten. (SV.7-9.1.1)
- **Svenska, åk 7–9 – Läsa och skriva:** Gemensamt och enskilt skrivande. Strategier för att skriva olika typer av texter med anpassning till deras uppbyggnad och språkliga drag. Skapande av texter där ord, bild och ljud samspelar. (SV.7-9.1.4)
- **Svenska, åk 7–9 – Texter:** Skönlitteratur för ungdomar och vuxna från olika tider, från Sverige, Norden och övriga världen. Epik, lyrik och dramatik. Texter som belyser människors villkor och identitets- och livsfrågor. (SV.7-9.3.1)
- **Svenska, åk 7–9 – Texter:** Språkliga drag, uppbyggnad och berättarperspektiv i berättande och poetiska texter. Bildspråk, gestaltningar, parallellhandling, tillbakablickar, miljö- och personbeskrivningar samt dialoger. (SV.7-9.3.2)

## Om Skolappar

Novellverkstan är en av apparna på [Skolappar](https://www.skolappar.org) – enkla pedagogiska appar som föräldrar bygger för att göra lärande tillgängligt för alla barn. Apparna följer svensk läroplan (Lgr22), är gratis att använda och är öppen källkod. Novellverkstan körs på [Shipholm](https://shipholm.com), som driftar appar på servrar i EU.

## Kör lokalt

Vanlig HTML, CSS och JavaScript utan byggsteg. Servera mappen med valfri webbserver:

```bash
python3 -m http.server 8080
```

## Stationerna

1. **Novellkurvan** – lägg en kort novells fyra delar (anslag, konflikten växer, vändpunkt, slut) i
   ordning på spänningskurvan, genom att trycka eller dra (4 av 12 noveller).
2. **Vem berättar?** – dra utdraget till jag-berättare, hon/han nära en person eller allvetande (8 av 24).
3. **Visa, inte berätta** – vilken känsla gestaltas i texten? Dra den till en av fyra känslor (6 av 21).
4. **Miljö eller person?** – markera all miljöskildring eller personskildring i ett stycke (5 av 15).
5. **Bildspråk i dikten** – liknelse, metafor, besjälning eller rakt ut? En rad i en kort dikt
   (8 av 32, två av varje sort).
6. **Slutquiz** – åtta blandade frågor (av 24) med förklaring.

Första gången en station öppnas får eleven prova en levande modell innan omgången: dra genom en
novell på spänningskurvan, växla mellan tre berättare i samma scen, dra från berättat till visat,
lys upp miljö, person och handling i en scen, och säg samma sak rakt ut, som liknelse, metafor och
besjälning – med regeln i en mening. Ett fel ger en förklaring av just det misstaget (också i
slutquizet: varför det valda svaret är fel), och uppgiften kommer tillbaka senare i omgången. En
station är klar vid tre fjärdedelar rätt på första försöket (visas på startsidan), och varje
resultat slutar med en fråga att prata om i klassen.
"Så funkar en novell" visar ett genomgånget exempel; "För läraren" visar Lgr22-punkterna och ett
lektionsupplägg.

## Integritet

Inget konto, ingen reklam. Stjärnor och ljudval sparas bara på enheten. Den enda externa filen är
Skolappars `kotten.js` (anonyma räkningar av hur appen används).

## Bygg en egen app

Koppla din AI-agent (Claude, ChatGPT, Cursor med flera) till `https://www.skolappar.org/mcp`. Agenten får byggguiden, färdiga startmallar, maskoten Kotten och kontrollerna, och den skickar in den färdiga appen för granskning.

Appen kan publiceras var som helst med en publik https-adress. [Shipholm](https://shipholm.com) är gjort för det: agenten publicerar i ett steg, varje push till `main` blir en ny version och appen körs i Europa.

## Licens

Koden är öppen källkod under MIT-licensen – se [LICENSE](LICENSE).
