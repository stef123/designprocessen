// Innehållet i verktyget. Redigera texterna här – resten av sidan byggs från dessa listor.
window.DPA = {
  phases: [
    { id: 'discover', name: 'Discover', mode: 'Divergera', short: 'Utforska och förstå användaren', text: 'Ni öppnar upp. Målet är att förstå användarens värld innan ni bestämmer vad problemet är. Här samlar ni mycket, även sådant som senare visar sig vara oviktigt.' },
    { id: 'define', name: 'Define', mode: 'Konvergera', short: 'Formulera rätt problem', text: 'Ni väljer. Av allt ni lärt er formulerar ni ett tydligt problem att lösa – utan att ha bestämt lösningen ännu.' },
    { id: 'develop', name: 'Develop', mode: 'Divergera', short: 'Ta fram många idéer', text: 'Ni öppnar upp igen. Nu söker ni många möjliga lösningar på problemet, gärna fler än ni tror behövs.' },
    { id: 'deliver', name: 'Deliver', mode: 'Konvergera', short: 'Testa, lär och förbättra', text: 'Ni väljer, bygger och testar. Det ni visar är ett steg i iterationen, inte en slutversion. Ett test kan skicka er tillbaka.' }
  ],


  dtIntro: 'Design thinking (Stanford d.school) beskriver samma tankesätt i fem steg. Stegen är inte en trappa: man går fram och tillbaka, och ett test kan skicka en till vilket steg som helst.',
  dtSteps: [
    { id: 'empathize', name: 'Empathize', sv: 'Förstå användaren', dd: 'discover', methods: ['antagande', 'intervju', 'ai-intervju'],
      text: 'Lär känna människorna du designar för: deras vardag, vanor och problem. Lyssna mer än du pratar och lägg dina egna idéer åt sidan.' },
    { id: 'define', name: 'Define', sv: 'Formulera problemet', dd: 'define', methods: ['empatikarta', 'pov'],
      text: 'Sammanfatta det du lärt dig och formulera ett tydligt problem utifrån användarens behov och en insikt – utan att bestämma lösningen.' },
    { id: 'ideate', name: 'Ideate', sv: 'Ta fram idéer', dd: 'develop', methods: ['hmw', 'crazy8', 'kortsortering'],
      text: 'Ta fram många idéer innan du väljer. Kvantitet före kvalitet – de bästa idéerna kommer sällan först.' },
    { id: 'prototype', name: 'Prototype', sv: 'Bygg för att lära', dd: 'deliver', methods: ['sajtkarta', 'skiss'],
      text: 'Gör något enkelt som andra kan reagera på. En prototyp ska vara billig att ändra och byggas för att lära, inte för att imponera.' },
    { id: 'test', name: 'Test', sv: 'Testa med användare', dd: 'deliver', methods: ['femsek', 'andringslogg'],
      text: 'Låt riktiga människor prova prototypen. Testet visar vad som fungerar och skickar dig ofta tillbaka till ett tidigare steg.' }
  ],

  templates: [
    { slug: 'antagandekarta', name: 'Antagandekarta', phase: 'discover', method: 'antagande', text: 'Gör dina antaganden om målgruppen synliga och gör om de viktigaste osäkra till intervjufrågor.' },
    { slug: 'empatikarta', name: 'Empatikarta', phase: 'define', method: 'empatikarta', text: 'Sammanfatta vad användaren säger, tänker, gör och känner, och ringa in behovet. Gärna utskriven i A3.' },
    { slug: 'pov', name: 'POV', phase: 'define', method: 'pov', text: 'Formulera problemet i tre delar, skärp det med varför-frågor och testa det.' },
    { slug: 'hmw', name: 'HMW', phase: 'bridge', method: 'hmw', text: 'Gör om din POV till frågor att idéa kring och välj den som väcker flest idéer.' },
    { slug: 'crazy8', name: 'Crazy 8', phase: 'develop', method: 'crazy8', text: 'Åtta idéer på åtta minuter, med plats för din HMW och tips om hur man väljer.' },
    { slug: 'crazy8-rutor', name: 'Crazy 8 – bara rutor', phase: 'develop', method: 'crazy8', text: 'Samma övning med maximalt stora rutor: bara namn och åtta rutor.' }
  ],

  methods: [
    { id: 'lightning', name: 'Lightning demos', phase: 'discover',
      why: 'Fyller på med inspiration och visar hur andra har löst liknande problem – innan ni låser er vid en egen idé.',
      steps: ['Hitta 1–2 webbplatser som inspirerar dig.', 'Visa dem för gruppen och säg kort vad som är bra.', 'Spara en skärmdump av det du vill minnas.'],
      done: 'Alla i gruppen har visat sina sajter.',
      mistakes: ['Att bara visa sajter från samma bransch.', 'Att prata om vad man inte gillar i stället för vad som fungerar.'],
      weak: 'Den här sajten är snygg.', good: 'Den här sajten visar nästa match överst på startsidan, så man behöver inte leta.' },
    { id: 'antagande', name: 'Antagandekarta', phase: 'discover', template: true,
      why: 'Gör dina gissningar om målgruppen synliga, så att du vet vad du behöver ta reda på i intervjuerna.',
      steps: ['Skriv antaganden: ”Jag tror att min målgrupp…”, en per post-it.', 'Placera dem efter säkert/osäkert och viktigt/oviktigt.', 'Gör om viktigt + osäkert till öppna intervjufrågor.'],
      done: 'Du har några öppna intervjufrågor.',
      mistakes: ['Att skriva antaganden om sajten i stället för om människorna.', 'Att ställa ja/nej-frågor: ”Skulle du vilja…?”'],
      weak: 'Skulle du vilja ha ett matchschema på webben?', good: 'Berätta om senast du fick veta att en match var flyttad. Hur fick du veta det?' },
    { id: 'intervju', name: 'Intervju', phase: 'discover',
      why: 'Ger dig användarens egna ord, vanor och problem. Det är grunden för allt som kommer sedan.',
      steps: ['Intervjua personer i målgruppen om deras vardag, inte om din sajt.', 'Ställ följdfrågor: Varför då? Hur gjorde du? Kan du ge ett exempel?', 'Anteckna citat ordagrant.'],
      done: 'Du har anteckningar och några citat från minst två intervjuer.',
      mistakes: ['Att berätta om sin idé – då börjar personen prata funktioner och hålla med.', 'Att anteckna sina tolkningar i stället för vad personen sa.'],
      weak: 'Vad tycker du om min idé om en lagsajt?', good: 'Hur vet du vilken tid och plan ni spelar på i helgen?' },
    { id: 'ai-intervju', name: 'AI-intervju', phase: 'discover',
      why: 'Ett tryggt sätt att öva intervjuteknik och väcka hypoteser. Räknas inte som evidens.',
      steps: ['Beskriv rollen i prompten, inte målet: ”spelar i ett korpenlag”.', 'Intervjua med samma frågor som till en riktig person.', 'Jämför med riktiga intervjuer: vad hittade AI:n på?'],
      done: 'Du har ett transkript och kan peka på något som överraskade dig.',
      mistakes: ['Att berätta om sin sajt i prompten.', 'Att lita på svaren som om de vore riktiga användare.'],
      weak: 'Du vill ha en sajt med matchschema. Vad tycker du om det?', good: 'Du spelar i ett korpenlag i fotboll. Du känner inte till någon webbplats som jag bygger.' },
    { id: 'empatikarta', name: 'Empatikarta', phase: 'define', template: true,
      why: 'Sammanfattar det du lärt dig om användaren och hjälper dig hitta insikten bakom problemet.',
      steps: ['Fyll i Säger, Tänker, Gör och Känner.', 'Lägg till Hinder och Behov.', 'Ringa in krockar: säger en sak men gör en annan.'],
      done: 'Alla fält är ifyllda och du har ringat in ett viktigt behov.',
      mistakes: ['Att skriva tolkningar i Säger.', 'Att vara för allmän: ”är engagerad”.'],
      weak: 'Tänker: vill ha en bra webbplats.', good: 'Tänker: är rädd att missa en ändrad matchtid och stå ensam på planen.' },
    { id: 'pov', name: 'POV', phase: 'define', template: true,
      why: 'Formulerar problemet i en mening. Den blir den röda tråden resten av processen.',
      steps: ['Börja med insikten: vad förvånade dig?', 'Skriv: [Användare] behöver [behov] eftersom [insikt].', 'Låt någon fråga ”varför?” några gånger och skärp den.'],
      done: 'Du har en skärpt POV utan lösning i.',
      mistakes: ['Att skriva en lösning som behov: ”behöver en app”.', 'En insikt som inte överraskar: ”eftersom de vill det”.'],
      weak: 'Korpenspelare behöver en bättre lagsajt eftersom den nuvarande är rörig.', good: 'Spelare i ett korpenlag behöver snabbt få veta när en match flyttas, eftersom de hellre hoppar över matchen än riskerar att stå ensamma på fel plan.' },
    { id: 'hmw', name: 'HMW', phase: 'bridge', template: true,
      why: 'Gör om problemet till frågor som öppnar för idéer. Bryggan mellan Define och Develop.',
      steps: ['Utgå från behovet eller insikten i din POV.', 'Skriv flera frågor: ”Hur skulle vi kunna…?”', 'Ringa in den som väcker flest idéer.'],
      done: 'Du har valt en HMW-fråga att gå vidare med.',
      mistakes: ['För brett: ”…göra laget bättre”.', 'En lösning i frågan: ”…lägga till en kalender”.'],
      weak: 'Hur skulle vi kunna göra en app med matchschema?', good: 'Hur skulle vi kunna göra det omöjligt att missa en ändrad matchtid?' },
    { id: 'crazy8', name: 'Crazy 8', phase: 'develop', template: true,
      why: 'Tvingar fram många idéer snabbt, innan du hinner fastna i den första.',
      steps: ['Vik ett papper i åtta rutor, eller använd mallen.', 'Skissa en idé per ruta, en minut per ruta.', 'Låt någon annan bygga vidare på dina idéer.'],
      done: 'Du har åtta skisser och har ringat in den idé du går vidare med.',
      mistakes: ['Att rita snyggt i stället för många.', 'Att rita åtta varianter av samma idé.'],
      weak: 'Åtta startsidor som ser nästan likadana ut.', good: 'SMS-påminnelse, matchkort på startsidan, ”vem kommer?”-knapp, karta till planen…' },
    { id: 'kortsortering', name: 'Kortsortering', phase: 'develop',
      why: 'Visar hur andra grupperar innehållet, så att menyn följer användarens logik och inte din.',
      steps: ['Skriv sidor och innehåll på kort.', 'Låt någon annan sortera dem i grupper medan du tittar tyst.', 'Notera vilka namn och grupper de väljer.'],
      done: 'Du vet vilka grupper som känns naturliga för någon annan.',
      mistakes: ['Att förklara under sorteringen.', 'Att ha för få kort för att kunna se mönster.'],
      weak: 'Menyn: Om oss, Info, Övrigt.', good: 'Menyn: Matcher, Laget, Bli medlem – namn som sorteraren själv använde.' },
    { id: 'sajtkarta', name: 'Sajtkarta', phase: 'develop',
      why: 'Ger en överblick över sidorna och hur de hänger ihop innan du skissar.',
      steps: ['Rita startsidan överst.', 'Lägg undersidorna under, grupperade efter kortsorteringen.', 'Markera vilka sidor som är viktigast för POV:n.'],
      done: 'Du har en sajtkarta och vet vilka sidor du skissar först.',
      mistakes: ['För många nivåer.', 'Sidor som inte hjälper användaren med behovet.'],
      weak: 'Femton sidor på samma nivå.', good: 'Fyra huvudsidor, där Matcher ligger först eftersom POV:n handlar om matchtider.' },
    { id: 'skiss', name: 'Lo-fi-skiss', phase: 'deliver',
      why: 'En snabb prototyp att testa på andra – billig att ändra.',
      steps: ['Skissa startsidan och en undersida i gråskala.', 'Fokusera på struktur och innehåll, inte färg.', 'Kontrollera mot POV:n: syns behovet?'],
      done: 'Du har en skiss att visa och testa.',
      mistakes: ['Att lägga tiden på färger och typsnitt.', 'Att skissa allt i stället för det viktigaste.'],
      weak: 'En färdig, färgsatt startsida.', good: 'Gråa boxar där nästa match och eventuella ändringar syns överst.' },
    { id: 'femsek', name: '5-sekunderstest', phase: 'deliver',
      why: 'Visar om det viktigaste syns direkt.',
      steps: ['Visa skissen i fem sekunder.', 'Dölj den och fråga: vad minns du? Vad är det här för sajt?', 'Jämför svaret med vad du ville att de skulle se.'],
      done: 'Du vet om det viktigaste syns direkt.',
      mistakes: ['Att förklara innan man visar.', 'Att visa för länge.'],
      weak: '”Den var snygg.”', good: '”Det var en lagsajt, och nästa match stod överst.”' },
    { id: 'andringslogg', name: 'Ändringslogg', phase: 'deliver',
      why: 'Visar hur du använt feedbacken. Gör designprocessen synlig, inte bara resultatet.',
      steps: ['Skriv ner feedbacken.', 'Prioritera: måste, bör, kanske.', 'För varje ändring: feedback → vad jag ändrade → varför.'],
      done: 'Din skiss har en kort ändringslogg.',
      mistakes: ['Att ändra allt man fått höra.', 'Att inte förklara varför.'],
      weak: 'Ändrade menyn.', good: 'Två testare hittade inte matchtiderna → flyttade dem till startsidan → POV:n handlar om att inte missa ändringar.' }
  ],

  exercises: [
    { id: 'behov', title: 'Behov eller lösning?', intro: 'Ett behov beskriver vad användaren försöker få gjort. En lösning beskriver hur. Vilket är det?',
      options: ['Behov', 'Lösning'], items: [
        { q: 'Behöver en tydligare meny', a: 1, why: 'En meny är ett sätt att lösa något – alltså en lösning.' },
        { q: 'Behöver snabbt kunna avgöra om matchen är inställd', a: 0, why: 'Säger vad personen vill få gjort, inte hur.' },
        { q: 'Behöver en app med push-notiser', a: 1, why: 'En app och notiser är lösningar.' },
        { q: 'Behöver känna sig välkommen som ny i laget', a: 0, why: 'Ett behov som många olika lösningar kan möta.' },
        { q: 'Behöver ett kontaktformulär', a: 1, why: 'Ett formulär är en lösning. Behovet kanske är att nå lagledaren.' },
        { q: 'Behöver veta vem som kommer på träningen', a: 0, why: 'Ett behov. Lösningen kan vara allt från en lista till en chatt.' }
      ] },
    { id: 'citat', title: 'Citat eller tolkning?', intro: 'Läs intervjuutdraget. Sa personen det här, eller är det din tolkning? I empatikartans Säger hör bara det personen faktiskt sa hemma.',
      context: ['Hur får du veta när ni spelar?', 'Jag kollar lagchatten varje kväll. Hemsidan har jag inte varit inne på sedan i våras.', 'Har det strulat någon gång?', 'Ja, förra året stod jag ensam på fel plan. Sedan dess dubbelkollar jag alltid med lagledaren innan.'],
      options: ['Hen sa det', 'Min tolkning'], items: [
        { q: 'Kollar lagchatten varje kväll', a: 0, why: 'Det sa personen ordagrant. Det hör hemma i Säger.' },
        { q: 'Är väldigt engagerad i laget', a: 1, why: 'Ingenstans i intervjun säger personen det. Det är din slutsats.' },
        { q: 'Har inte varit inne på hemsidan sedan i våras', a: 0, why: 'Det sa personen. Ett bra citat att ha med.' },
        { q: 'Tycker att hemsidan är dålig', a: 1, why: 'Personen sa bara att hen inte varit inne på den, inte varför. Varför hen inte gör det är något att fråga om.' },
        { q: 'Stod ensam på fel plan förra året', a: 0, why: 'Det sa personen – och det är en bra ledtråd till en insikt.' },
        { q: 'Litar inte på informationen i chatten', a: 1, why: 'En rimlig tolkning av att hen dubbelkollar med lagledaren, men inte något hen sa. Den hör hemma i Tänker.' }
      ] },
    { id: 'hitta', title: 'Hitta i intervjun', find: true,
      intro: 'Tre korta intervjuer. Klicka på den mening i texten som svarar på frågan – det är så du hittar innehållet till empatikartan.',
      texts: [
        { who: 'Sara, har spelat i laget i fem år', lines: [
          { q: 'Berätta om en vanlig matchvecka.' },
          { s: [['s1', 'Oftast får vi matchtiden i lagchatten på söndagen.'], ['s2', 'Men det skrivs så mycket annat där att den lätt försvinner.'], ['s3', 'Jag blir ärligt talat ganska irriterad när jag måste scrolla bakåt i en halvtimme.'], ['s4', 'Så jag tar en skärmdump av matchtiden direkt när den kommer.']] },
          { q: 'Hur känns det inför matchen?' },
          { s: [['s5', 'Ibland undrar jag om jag har missat en ändring.'], ['s6', 'Det bästa vore om jag bara kunde se nästa match på ett ställe.']] }
        ] },
        { who: 'Ali, ny i laget', lines: [
          { q: 'Hur var det att börja i laget?' },
          { s: [['a1', 'Jag hittade laget via en kollega, inte via hemsidan.'], ['a2', 'Första träningen visste jag inte ens vilken plan vi skulle vara på.'], ['a3', 'Jag stod och väntade vid fel grind i tio minuter.'], ['a4', 'Det kändes lite pinsamt, alla andra verkade känna varandra.']] },
          { q: 'Och sedan?' },
          { s: [['a5', 'Jag tänkte faktiskt att jag inte skulle komma tillbaka.'], ['a6', 'Men en i laget sms:ade och frågade hur det gick, och då kom jag ändå.']] }
        ] },
        { who: 'Kim, lagledare', lines: [
          { q: 'Hur planerar du inför en match?' },
          { s: [['k1', 'Jag skickar ut en fråga i chatten på måndagen om vilka som kan spela.'], ['k2', 'Sedan får jag kanske fem svar, resten säger ingenting.'], ['k3', 'På torsdagen ringer jag runt till dem som inte svarat.'], ['k4', 'Det tar en hel kväll, och jag är helt slut efteråt.']] },
          { q: 'Vad tänker du om det?' },
          { s: [['k5', 'Jag är rädd att folk tröttnar på att jag tjatar.'], ['k6', 'Jag skulle vilja veta vilka som kommer utan att behöva jaga någon.']] }
        ] }
      ],
      items: [
        { text: 0, q: 'Var i texten känner Sara sig irriterad?', a: ['s3'], cat: 'Känner', why: 'Hon säger det rakt ut: ”ganska irriterad”. Känslor hör hemma i Känner.' },
        { text: 0, q: 'Var beskriver Sara något hon gör för att lösa problemet?', a: ['s4'], cat: 'Gör', why: 'Skärmdumpen är en egen lösning – en omväg. Sådant hör hemma i Gör och visar att det finns ett behov.' },
        { text: 0, q: 'Var finns en oro som Sara bär på?', a: ['s5'], cat: 'Tänker', why: 'Hon undrar om hon missat något. En oro eller ett tvivel hör hemma i Tänker.' },
        { text: 0, q: 'Var uttrycker Sara ett behov?', a: ['s6'], cat: 'Behov och mål', why: 'Hon vill se nästa match på ett ställe. Ett behov att ringa in – men lägg märke till att hon beskriver vad, inte hur.' },
        { text: 1, q: 'Var beskriver Ali en känsla?', a: ['a4'], cat: 'Känner', why: '”Pinsamt” är en känsla. Den förklarar varför första gången blev jobbig.' },
        { text: 1, q: 'Var avslöjar Ali en tanke han inte sa till laget?', a: ['a5'], cat: 'Tänker', why: 'Han tänkte sluta men sa det inte. Sådant som inte sägs högt hör hemma i Tänker.' },
        { text: 1, q: 'Var finns ett hinder för en ny spelare?', a: ['a2', 'a3'], cat: 'Hinder och frustrationer', why: 'Att inte veta vilken plan det är – och stå vid fel grind – är ett konkret hinder.' },
        { text: 1, q: 'Var finns en insikt som skulle kunna bli en POV?', a: ['a6'], cat: 'Insikt', why: 'Det var ett personligt sms, inte information, som fick honom att komma tillbaka. Det överraskar och förklarar ett beteende.' },
        { text: 2, q: 'Var beskriver Kim vad hon gör?', a: ['k1', 'k3'], cat: 'Gör', why: 'Att skicka frågor och ringa runt är beteenden. De hör hemma i Gör.' },
        { text: 2, q: 'Var beskriver Kim en känsla?', a: ['k4'], cat: 'Känner', why: '”Helt slut” är en känsla – och visar vad problemet kostar henne.' },
        { text: 2, q: 'Var finns en oro som Kim bär på?', a: ['k5'], cat: 'Tänker', why: 'Hon är rädd att folk tröttnar. En oro hör hemma i Tänker.' },
        { text: 2, q: 'Var finns hindret i Kims planering?', a: ['k2'], cat: 'Hinder och frustrationer', why: 'De flesta svarar inte. Det är hindret som gör att hon måste ringa runt.' }
      ] },
    { id: 'hmwnivå', title: 'Lagom HMW?', intro: 'En bra HMW-fråga öppnar för många idéer utan att peka ut en lösning.',
      options: ['För bred', 'Lagom', 'Lösning i frågan'], items: [
        { q: 'Hur skulle vi kunna göra laget bättre?', a: 0, why: 'Så brett att den inte ger någon riktning.' },
        { q: 'Hur skulle vi kunna göra det omöjligt att missa en ändrad matchtid?', a: 1, why: 'Tydlig riktning och många möjliga lösningar.' },
        { q: 'Hur skulle vi kunna lägga till en kalender på sajten?', a: 2, why: 'Kalendern är redan bestämd.' },
        { q: 'Hur skulle vi kunna få nya spelare att känna sig välkomna första veckan?', a: 1, why: 'Konkret, men öppen för många idéer.' },
        { q: 'Hur skulle vi kunna skicka sms före varje match?', a: 2, why: 'Sms är en lösning.' },
        { q: 'Hur skulle vi kunna förbättra kommunikationen?', a: 0, why: 'För brett: vems kommunikation, om vad?' }
      ] },
    { id: 'fas', title: 'Vilken fas?', intro: 'Var i double diamond hör metoden hemma?',
      options: ['Discover', 'Define', 'Develop', 'Deliver'], items: [
        { q: 'Antagandekarta', a: 0, why: 'Används för att planera vad du ska ta reda på.' },
        { q: 'POV', a: 1, why: 'Formulerar problemet – kärnan i Define.' },
        { q: 'Crazy 8', a: 2, why: 'Många idéer snabbt – Develop.' },
        { q: '5-sekunderstest', a: 3, why: 'Testar en skiss – Deliver.' },
        { q: 'Intervju', a: 0, why: 'Samlar kunskap om användaren.' },
        { q: 'Empatikarta', a: 1, why: 'Sammanfattar och leder in i POV:n.' },
        { q: 'Kortsortering', a: 2, why: 'Underlag för struktur och meny.' }
      ] },
    { id: 'dtdd', title: 'Två modeller, samma tänk', intro: 'Vilken fas i double diamond motsvarar steget i design thinking bäst?',
      options: ['Discover', 'Define', 'Develop', 'Deliver'], items: [
        { q: 'Empathize', a: 0, why: 'Båda handlar om att förstå användaren innan man bestämmer problemet.' },
        { q: 'Define (design thinking)', a: 1, why: 'Samma namn och samma uppgift: formulera rätt problem.' },
        { q: 'Ideate', a: 2, why: 'Att ta fram många idéer motsvarar Develop.' },
        { q: 'Prototype', a: 3, why: 'Att bygga något att testa hör till Deliver.' },
        { q: 'Test', a: 3, why: 'Test och iteration är kärnan i Deliver.' }
      ] },
    { id: 'bastpov', title: 'Vilken POV är bäst?', intro: 'Välj den POV som är tydligast utan att innehålla en lösning.',
      choose: true, items: [
        { q: 'Korpenlaget', choices: ['Spelare behöver en app med matchschema eftersom det vore smidigt.', 'Spelare i ett korpenlag behöver snabbt få veta när en match flyttas, eftersom de hellre hoppar över matchen än riskerar att stå på fel plan.', 'Alla behöver bättre information eftersom information är viktigt.'], a: 1, why: 'Specifik användare, ett behov som verb och en insikt som överraskar.' },
        { q: 'Kaféet', choices: ['Pendlare behöver kunna se om de hinner köpa kaffe före tåget, eftersom de hellre avstår än riskerar att missa det.', 'Kunder behöver en snyggare meny eftersom den gamla är tråkig.', 'Pendlare behöver en beställningsapp eftersom alla har mobiler.'], a: 0, why: 'Behovet är tydligt och insikten säger något nytt om beteendet.' }
      ] }
  ],

  caseSteps: [
    { phase: 'discover', method: 'Antagandekarta', did: 'Jag tror att spelarna vill se matchschemat på webben. Jag tror att de flesta kollar sajten varje vecka. Jag är osäker på hur de får veta när något ändras.', why: 'Det osäkra men viktiga – hur ändringar når spelarna – blev huvudfrågan i intervjuerna.' },
    { phase: 'discover', method: 'Intervju', did: '”Jag kollar lagchatten varje kväll.” ”Hemsidan? Den har jag inte varit inne på sedan i våras.” ”Förra året stod jag ensam på fel plan.”', why: 'Antagandet att spelarna går in på sajten varje vecka föll direkt.' },
    { phase: 'define', method: 'Empatikarta', did: 'Säger: kollar chatten. Gör: hoppar ibland över matcher när det är oklart. Tänker: rädd att stå ensam på fel plan. Känner: irritation när ändringar drunknar i chatten.', why: 'Krocken: säger att chatten räcker, men hoppar ändå över matcher. Där fanns insikten.' },
    { phase: 'define', method: 'POV', did: 'Först: ”Spelarna behöver en bättre lagsajt.” Efter varför-frågorna: ”Spelare i ett korpenlag behöver snabbt få veta när en match flyttas, eftersom de hellre hoppar över matchen än riskerar att stå ensamma på fel plan.”', why: 'Första versionen var en lösning. Den andra säger vad som står på spel för användaren.' },
    { phase: 'bridge', method: 'HMW', did: 'Hur skulle vi kunna göra det omöjligt att missa en ändrad matchtid? Hur skulle vi kunna göra det roligt att bekräfta att man kommer?', why: 'Två frågor i olika vinklar. Den första valdes eftersom den låg närmast POV:n.' },
    { phase: 'develop', method: 'Crazy 8 och sajtkarta', did: 'Idéer: ändringar i röd ruta på startsidan, ”kommer du?”-knapp, kalender att prenumerera på, karta till planen. Sajtkarta: Matcher, Laget, Bli medlem.', why: 'Kortsorteringen visade att ”Matcher” var det ord spelarna själva använde.' },
    { phase: 'deliver', method: 'Skiss och feedback', did: '5-sekunderstest: ”En lagsajt, och nästa match stod överst.” Feedback: ändringen syntes inte tillräckligt. Ändringslogg: flyttade ändringar till en egen ruta överst – POV:n handlar om att inte missa dem.', why: 'Testet bekräftade strukturen men visade att det viktigaste behövde synas ännu tydligare.' }
  ],

  glossary: [
    ['Double diamond', 'Double diamond', 'Designprocessmodell i fyra faser där man växelvis öppnar upp och väljer.'],
    ['Divergera', 'Diverge', 'Att öppna upp och samla många alternativ.'],
    ['Konvergera', 'Converge', 'Att välja och smalna av.'],
    ['Antagande', 'Assumption', 'Något du tror om målgruppen men inte har kontrollerat.'],
    ['Primär målgrupp', 'Primary audience', 'Den grupp webbplatsen främst är till för.'],
    ['Empatikarta', 'Empathy map', 'Sammanfattning av vad användaren säger, tänker, gör och känner.'],
    ['Insikt', 'Insight', 'Något överraskande du lärt dig om användaren som förklarar ett beteende.'],
    ['POV', 'Point of view', 'Problemformulering: användare, behov och insikt i en mening.'],
    ['HMW', 'How might we', 'Fråga som gör om problemet till något att idéa kring: ”Hur skulle vi kunna…?”'],
    ['Crazy 8', 'Crazy 8s', 'Åtta skisser på åtta minuter.'],
    ['Kortsortering', 'Card sorting', 'Metod där andra grupperar innehåll för att visa hur menyn kan byggas.'],
    ['Sajtkarta', 'Sitemap', 'Översikt över sidorna och hur de hänger ihop.'],
    ['Lo-fi-skiss', 'Low-fidelity wireframe', 'Enkel skiss i gråskala med fokus på struktur.'],
    ['Prototyp', 'Prototype', 'Något du bygger för att kunna testa och lära.'],
    ['Iteration', 'Iteration', 'Att förbättra i flera varv utifrån test och feedback.'],
    ['Design thinking', 'Design thinking', 'Process i fem steg: Empathize, Define, Ideate, Prototype, Test.'],
    ['Empati', 'Empathize', 'Första steget i design thinking: att förstå användarens vardag och behov.'],
    ['Idégenerering', 'Ideate', 'Steget i design thinking där man tar fram många idéer.'],
    ['Testa', 'Test', 'Att låta användare prova en prototyp för att lära sig vad som fungerar.']
  ]
};
