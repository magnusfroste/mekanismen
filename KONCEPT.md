# Mekanismen – kugghjul, remmar och spakar (teknik åk 4–6)

**Mål (en sak):** att förstå hur rörliga delar fogas samman i mekanismer som överför och förstärker
krafter – kugghjul, remmar, kedjor, spakar och rullar.

**Målgrupp:** åk 4–6, teknik. 15 uppgifter i tre nivåer om fem, cirka fem minuter.

**Kärnmekanik (touch först):** en fråga skrivs och läses upp, en ritad scen visar mekanismen, och
barnet trycker på ett av tre svarskort. Rätt svar ger en förklaring och en stjärna om det gick på
första försöket; fel svar ger en ledtråd och en ny chans, och efter två försök lyser rätt svar.

**Belöning barnet kan berätta om:** stjärnor per nivå och en avslutande rad: ”Nu vet du hur kugghjul,
remmar och spakar överför och förstärker krafter.”

**Vad barnet lär:** att kugghjul i ingrepp alltid går åt olika håll, att varje hjul i en rad byter
håll, att kuggtal bestämmer varvtal, att en rak rem ger samma håll och en korsad rem motsatt håll,
att en kedja griper tag i tänder och inte slirar, samt hur hävstång, fast rulle, rörlig rulle och
växel förändrar kraft och fart.

**Lgr22 (ordagrant):** ”Föremål som innehåller rörliga delar och hur de rörliga delarna är
sammanfogade med hjälp av olika mekanismer för att överföra och förstärka krafter.” (TK.4-6.2.2)

**Varför det funkar på iPad:** allt ryms på en skärm utan scroll, svarskorten är stora, scenen ritas
i kod och följer skärmens storlek, rösten är förinspelad och frågan står också skriven så appen
fungerar med ljudet avstängt.

## Testplan (mätbar)

1. `node verify.cjs` → 0 fel: 15 uppgifter, rätt svar enligt handskrivet facit, alla fakta närvarande,
   54 röster och ingen `speechSynthesis`.
2. 1024×768, 768×1024, 390×844 och 1440×900: `scrollHeight-innerHeight == 0` och
   `scrollWidth-innerWidth == 0` efter att startskärmen stängts.
3. Varje svarskort ≥ 44 px högt och brett i alla fyra storlekar.
4. En hel session spelas med `Input.dispatchTouchEvent`: 15 frågor, stjärnor räknas, rätt/fel
   återkoppling syns, slutrutan kommer.
5. Kottens 80×80-hörn uppe till vänster är tomt på start-, spel- och slutskärm.
6. Kortbild: 1200×900, ett spelmoment, inget pålagt.

## Validering

Egen hård granskning före bygget: (a) mekaniken är densamma som i Kotten-familjens frågespel och
barnet kan spela utan att läsa instruktioner eftersom frågan läses upp, (b) punkt TK.4-6.2.2 är ett
av de verkliga kunskapskraven i Lgr22 och inget annat av våra appar täcker det, (c) teknisk risk låg:
samma beprövade skal som Näringslabbet, bara nya scener. GO.
