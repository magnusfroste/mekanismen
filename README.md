# Mekanismen – kugghjul, remmar och spakar

Teknik åk 4–6: kugghjul, remmar, kedjor, spakar och rullar. Åt vilket håll hjulen snurrar, varför en korsad rem vänder hållet och hur en mekanism förstärker en kraft. Tre nivåer, 15 uppgifter.

![Mekanismen – kugghjul, remmar och spakar](public/kort.png)

**Spela:** https://mekanismen.skolappar.org · **På Skolappar:** [skolappar.org/app/mekanismen](https://www.skolappar.org/app/mekanismen) · öppen källkod (MIT)

## Om appen

Mekanismen tränar kunskapskravet att förstå föremål med rörliga delar och hur delarna fogas samman med mekanismer för att överföra och förstärka krafter (TK.4-6.2.2) – kugghjul, remmar, kedjor, spakar och rullar.

Tre nivåer med fem uppgifter var. Varje uppgift är en fråga, tre stora svarskort och ett tryck. Frågan står skriven och läses upp med förinspelad röst, så appen fungerar både med och utan ljud. Scenen ovanför ritas i kod och visar mekanismen: kugghjul i ingrepp, en rak eller korsad rem, en kedja över tandhjul, ett spett mot en sten, en fast och en rörlig rulle.

Nivå 1, Kugghjul: två hjul i ingrepp går alltid åt olika håll, tre hjul i rad gör att det första och det tredje går åt samma håll, och kuggtalet bestämmer varvtalet – ett hjul med 10 kuggar som driver ett med 30 snurrar tre varv medan det stora går ett. Låsta hjul står stilla hur man än vrider.

Nivå 2, Remmar och kedjor: en rak rem ger samma håll på båda hjulen, en korsad rem ger motsatt håll, en kedja griper tag i tänderna och slirar inte som en rem kan göra, och en liten skiva som driver en stor ger lägre fart men större kraft.

Nivå 3, Förstärka en kraft: en längre arm på spettet ger större vridning, en fast rulle ändrar bara kraftens riktning, en rörlig rulle halverar kraften men kräver dubbelt så lång lina, och en växel byter fart mot kraft.

Källor: Skolverkets läroplan Lgr22, centralt innehåll i teknik åk 4–6, och Nationalencyklopedin om kugghjul, remdrift och hävstång.

## Läroplanen

Mekanismen följer Lgr22 och tränar det här centrala innehållet:

- **Teknik, åk 4–6 – Tekniska lösningar:** Föremål som innehåller rörliga delar och hur de rörliga delarna är sammanfogade med hjälp av olika mekanismer för att överföra och förstärka krafter. (TK.4-6.2.2)

## Om Skolappar

Mekanismen är en av apparna på [Skolappar](https://www.skolappar.org) – enkla pedagogiska appar som föräldrar bygger för att göra lärande tillgängligt för alla barn. Apparna följer svensk läroplan (Lgr22), är gratis att använda och är öppen källkod. Mekanismen körs på [Shipholm](https://shipholm.com), som driftar appar på servrar i EU.

## Kör lokalt

Vanlig HTML, CSS och JavaScript utan byggsteg. Servera mappen med valfri webbserver:

```bash
cd public && python3 -m http.server 8080
```

Det finns också en `Dockerfile` för att köra appen i en container.

## Bygg en egen app

Koppla din AI-agent (Claude, ChatGPT, Cursor med flera) till `https://www.skolappar.org/mcp`. Agenten får byggguiden, färdiga startmallar, maskoten Kotten och kontrollerna, och den skickar in den färdiga appen för granskning.

Appen kan publiceras var som helst med en publik https-adress. [Shipholm](https://shipholm.com) är gjort för det: agenten publicerar i ett steg, varje push till `main` blir en ny version och appen körs i Europa.

## Licens

Koden är öppen källkod under MIT-licensen – se [LICENSE](LICENSE).
