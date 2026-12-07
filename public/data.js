/* data.js – Mekanismen. Rörliga delar som överför och förstärker krafter,
   teknik åk 4–6 (Lgr22 TK.4-6.2.2). Alla frågor och förklaringar är appens
   enda sanning; verify.cjs kontrollerar dem mot ett handskrivet facit. */
(function () {
  var G = (typeof window !== 'undefined') ? window : globalThis;

  var nivaer = [
    {
      namn: 'Kugghjul',
      scen: 'kugghjul',
      intro: 'Nivå 1. Kugghjul. Titta på hjulen och svara åt vilket håll de snurrar.',
      fel1: 'Inte riktigt. Tänk på att kuggar som sitter i varandra trycker varandra åt motsatt håll.',
      uppgifter: [
        { q: 'Två kugghjul sitter i varandra. Det vänstra snurrar medsols. Åt vilket håll snurrar det högra?',
          svar: ['Motsols', 'Medsols', 'Det står stilla'], ratt: 0,
          bra: 'Rätt! Kuggar som griper in i varandra måste gå åt olika håll. Det ena hjulet trycker det andra bakåt.',
          fel2: 'Det högra hjulet går motsols. Kuggar som sitter i varandra snurrar alltid åt olika håll.' },
        { q: 'Tre kugghjul sitter i rad. Det första snurrar medsols. Åt vilket håll snurrar det tredje?',
          svar: ['Medsols', 'Motsols', 'Det står stilla'], ratt: 0,
          bra: 'Rätt! Det andra hjulet går motsols, och då går det tredje medsols igen. Varje hjul byter hållet.',
          fel2: 'Det tredje hjulet går medsols. Hjul två byter håll, och hjul tre byter tillbaka.' },
        { q: 'Fyra kugghjul sitter i rad. Det första snurrar medsols. Åt vilket håll snurrar det fjärde?',
          svar: ['Motsols', 'Medsols', 'Det står stilla'], ratt: 0,
          bra: 'Rätt! Hjulen byter håll varannan gång: medsols, motsols, medsols, motsols. Ett jämnt antal hjul ger motsatt håll.',
          fel2: 'Det fjärde hjulet går motsols. Räkna hjulen: varje hjul byter håll, så ett jämnt antal ger motsatt håll.' },
        { q: 'Kan två kugghjul som sitter i varandra snurra åt samma håll?',
          svar: ['Nej, aldrig', 'Ja, om de är lika stora', 'Ja, om man snurrar fort'], ratt: 0,
          bra: 'Rätt! Då skulle kuggarna trycka rakt in i varandra och hjulen fastna. Därför går de alltid åt olika håll.',
          fel2: 'Nej, de kan inte gå åt samma håll. Kuggarna skulle trycka in i varandra och hjulen skulle fastna.' },
        { q: 'Det stora hjulet har 30 kuggar och det lilla har 10. Det stora snurrar ett varv. Hur många varv snurrar det lilla?',
          svar: ['Tre varv', 'Ett varv', 'Tio varv'], ratt: 0,
          bra: 'Rätt! 30 kuggar passerar på ett varv, och det lilla hjulet behöver bara 10 kuggar per varv. Alltså tre varv.',
          fel2: 'Det lilla hjulet snurrar tre varv. Det stora har tre gånger så många kuggar, så det lilla måste snurra tre gånger.' }
      ]
    },
    {
      namn: 'Rem och kedja',
      scen: 'rem',
      intro: 'Nivå 2. Rem och kedja. Här sitter hjulen inte i varandra, utan förs samman av en rem eller en kedja.',
      fel1: 'Inte riktigt. Tänk på om remmen är rak eller korsad, och om hjulen griper i varandra.',
      uppgifter: [
        { q: 'En rak rem kopplar två hjul. Det vänstra hjulet snurrar medsols. Åt vilket håll snurrar det högra?',
          svar: ['Medsols', 'Motsols', 'Det står stilla'], ratt: 0,
          bra: 'Rätt! En rak rem drar runt båda hjulen åt samma håll, som ett band runt två trissor.',
          fel2: 'Med en rak rem går båda hjulen medsols. Remmen drar dem åt samma håll.' },
        { q: 'Remmen mellan hjulen är korsad. Det vänstra hjulet snurrar medsols. Åt vilket håll snurrar det högra?',
          svar: ['Motsols', 'Medsols', 'Det står stilla'], ratt: 0,
          bra: 'Rätt! Den korsade remmen vrider sig ett halvt varv och byter därför hållet på det andra hjulet.',
          fel2: 'Den korsade remmen gör att det högra hjulet går motsols. Korsningen vänder hållet.' },
        { q: 'På en cykel förbinder en kedja trampdrevet med bakhjulets drev. Du trampar framåt. Åt vilket håll snurrar bakhjulet?',
          svar: ['Framåt, medsols', 'Bakåt, motsols', 'Det står stilla'], ratt: 0,
          bra: 'Rätt! Kedjan drar drevet på bakhjulet åt samma håll som trampdrevet, så hjulet rullar framåt.',
          fel2: 'Bakhjulet snurrar framåt. Kedjan för över rörelsen från trampdrevet utan att byta håll.' },
        { q: 'Varför har en cykel en kedja i stället för en slät rem?',
          svar: ['Kedjan griper tag i tänderna och slirar inte', 'Kedjan är lättare att måla', 'Kedjan behövs för att styra'], ratt: 0,
          bra: 'Rätt! Kedjan lägger sig runt tänder på dreven och kan inte slira, även när du trampar hårt.',
          fel2: 'Kedjan griper tag i tänderna på dreven och kan inte slira. En slät rem kan glida när det går tungt.' },
        { q: 'En liten remskiva driver en stor remskiva. Vad gäller för den stora skivan?',
          svar: ['långsammare men med större kraft', 'lika fort med samma kraft', 'snabbare men med mindre kraft'], ratt: 0,
          bra: 'Rätt! Den lilla skivan måste snurra flera varv för att den stora ska gå ett varv. Farten minskar och kraften ökar.',
          fel2: 'Den stora skivan snurrar långsammare men orkar mer. Liten skiva som driver stor ger större kraft och lägre fart.' }
      ]
    },
    {
      namn: 'Större kraft',
      scen: 'kraft',
      intro: 'Nivå 3. Större kraft. Nu handlar det om hur mekanismer förstärker en kraft.',
      fel1: 'Inte riktigt. Tänk på hur långt du trycker jämfört med hur långt lasten rör sig.',
      uppgifter: [
        { q: 'Du ska lyfta en tung sten med ett spett. Var på spettet trycker du för att det ska gå lättast?',
          svar: ['Längst ut på spettet', 'Nära stenen', 'Precis vid stödet'], ratt: 0,
          bra: 'Rätt! Längst ut är din arm som längst. Då ger en liten kraft en stor kraft på stenen.',
          fel2: 'Tryck längst ut på spettet. Ju längre från stödet du trycker, desto större kraft får stenen.' },
        { q: 'Varför går det lättare att trycka längst ut på ett spett?',
          svar: ['Din kraft verkar på en längre arm', 'Spettet blir tyngre då', 'Stenen blir lättare då'], ratt: 0,
          bra: 'Rätt! Med en längre arm räcker en mindre kraft. Det kallas att hävstången förstärker kraften.',
          fel2: 'Din kraft verkar på en längre arm, och då behövs mindre kraft. Det är hävstångens förstärkning.' },
        { q: 'En fast rulle sitter i taket och ett rep går över den. Hur stor kraft behövs för att lyfta lådan, jämfört med att lyfta den rakt upp?',
          svar: ['Lika stor kraft', 'Halva kraften', 'Dubbelt så stor kraft'], ratt: 0,
          bra: 'Rätt! En fast rulle ändrar bara riktningen – du kan dra nedåt i stället för uppåt. Kraften är densamma.',
          fel2: 'Det behövs lika stor kraft. En fast rulle byter riktning på kraften men förstärker den inte.' },
        { q: 'En rörlig rulle bär lådan med två rep. Hur stor kraft behövs då, jämfört med att lyfta rakt upp?',
          svar: ['Halva kraften', 'Lika stor kraft', 'Dubbelt så stor kraft'], ratt: 0,
          bra: 'Rätt! Lasten delas på två rep, så du behöver bara dra med halva kraften. Men du drar dubbelt så långt.',
          fel2: 'Med en rörlig rulle delas lasten på två rep, så det behövs halva kraften. Du drar i stället dubbelt så långt.' },
        { q: 'Ett litet kugghjul driver ett stort kugghjul. Vad vinner du på det?',
          svar: ['Större kraft men lägre fart', 'Mindre kraft men högre fart', 'Samma kraft och samma fart'], ratt: 0,
          bra: 'Rätt! Det stora hjulet snurrar långsammare men orkar mer. Så växlar en maskin ned för att bli stark.',
          fel2: 'Du får större kraft men lägre fart. Ett stort hjul som drivs av ett litet snurrar långsammare och orkar mer.' }
      ]
    }
  ];

  G.LF = {
    nivaer: nivaer,
    ANTAL: 15,
    FRASER: {
      start: 'Mekanismen. Kugghjul, remmar och spakar som överför och förstärker krafter. Tryck på Spela.',
      klarniva: 'Snyggt! Nu går vi vidare till nästa nivå.',
      klar: 'Alla nivåer är klara! Nu vet du hur kugghjul, remmar och spakar överför och förstärker krafter.'
    }
  };
})();
