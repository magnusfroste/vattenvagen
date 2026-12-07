/* Vattenvägen – data och ALL text appen säger, inklusive ihopsatta meningar.
   mp3.py läser filen med node och plockar ut exakt samma strängar som appen
   talar, så varje mening får en mp3-fil. Lgr22 KE.7-9.1.3. */
(function () {
  var G = (typeof window !== 'undefined') ? window : globalThis;

  var nivaer = [
    {
      namn: 'Löses upp',
      scen: 'glas',
      intro: 'Nivå 1. Löses upp. Vatten är ett lösningsmedel. Vilket svar stämmer?',
      fel1: 'Inte riktigt. Tänk på vad som händer med partiklarna: somliga sprids i vattnet, andra gör det inte.',
      uppgifter: [
        { q: 'Du lägger en sockerbit i ett glas vatten och rör om. Vad händer med sockret?',
          svar: ['Det delas i små partiklar som sprids i hela vattnet', 'Det sjunker och ligger kvar på botten', 'Det flyter ovanpå som en olja'], ratt: 0,
          bra: 'Rätt! Vattenmolekylerna drar loss sockerpartiklar från biten, och partiklarna sprids jämnt i vattnet. Därför smakar hela glaset sött.',
          fel2: 'Sockret löses upp. Partiklarna lossnar från biten och sprids i hela vattnet.' },
        { q: 'Du häller sand i vatten och rör om kraftigt. Vad händer med sanden?',
          svar: ['Den sjunker och blir kvar på botten', 'Den löses upp som socker', 'Den försvinner helt'], ratt: 0,
          bra: 'Rätt! Sand består av partiklar som vattnet inte kan dra loss. Sanden är olöst och lägger sig på botten.',
          fel2: 'Sanden sjunker och blir kvar. Den löses inte upp i vatten.' },
        { q: 'Du häller olja i ett glas vatten. Hur ser det ut efter en stund?',
          svar: ['Oljan samlar sig i droppar ovanpå vattnet', 'Oljan löses upp i vattnet', 'Oljan sjunker till botten'], ratt: 0,
          bra: 'Rätt! Olja och vatten stöter bort varandra. Oljan är lättare och lägger sig som ett lager ovanpå.',
          fel2: 'Oljan lägger sig ovanpå som droppar. Olja löses inte i vatten.' },
        { q: 'Saltet låg först på botten, men efter en stund smakar allt vatten salt. Varför?',
          svar: ['Saltpartiklarna har spridit sig i hela vattnet', 'Saltet har sjunkit ännu djupare', 'Vattnet har dragit saltet till ytan'], ratt: 0,
          bra: 'Rätt! När saltet löses sprids partiklarna åt alla håll tills de finns överallt i vattnet. Det kallas diffusion.',
          fel2: 'Saltpartiklarna sprider sig i hela vattnet. Därför smakar allt vatten salt.' },
        { q: 'Du vill lösa en sockerbit så snabbt som möjligt. Vilket vatten väljer du?',
          svar: ['Varmt vatten', 'Iskallt vatten', 'Vatten med olja i'], ratt: 0,
          bra: 'Rätt! I varmt vatten rör sig molekylerna snabbare och drar loss sockret fortare. Därför löses socker snabbare i varmt te än i kallt vatten.',
          fel2: 'Varmt vatten löser socker snabbast, för molekylerna rör sig snabbare.' }
      ]
    },
    {
      namn: 'Vattnets väg',
      scen: 'vaxt',
      intro: 'Nivå 2. Vattnets väg. I mark och växter transporterar vattnet ämnen. Vilket svar stämmer?',
      fel1: 'Inte riktigt. Tänk på att vatten rör sig uppåt i växten och att ämnen följer med vattnet.',
      uppgifter: [
        { q: 'Hur kommer vattnet från marken upp till trädets löv?',
          svar: ['Rötterna tar upp det och det dras uppåt i stjälken', 'Löven suger vatten direkt ur luften', 'Vattnet hoppar mellan grenarna'], ratt: 0,
          bra: 'Rätt! Rötterna tar upp vatten ur marken. Vattnet dras uppåt i smala rör i stjälken, och när vatten avdunstar från bladen sugs nytt vatten upp.',
          fel2: 'Rötterna tar upp vattnet, och det dras uppåt i stjälken till bladen.' },
        { q: 'Du ställer en vit blomma i vatten som du färgat rött. Vad händer med kronbladen?',
          svar: ['De blir röda, för färgen följer med vattnet upp', 'De blir blå', 'Ingenting händer med dem'], ratt: 0,
          bra: 'Rätt! Det färgade vattnet vandrar upp i stjälken och ut i kronbladen. Det visar att vattnet transporteras uppåt i växten.',
          fel2: 'Kronbladen blir röda. Färgen följer med vattnet upp i växten.' },
        { q: 'Varför behöver en växt vatten i marken, förutom att dricka?',
          svar: ['Mineraler och näring löses i vattnet och följer med upp', 'Vattnet värmer upp jorden', 'Vattnet gör rötterna tyngre'], ratt: 0,
          bra: 'Rätt! Växten tar upp mineraler som är lösta i markvattnet. Vattnet är transportören som bär näringen upp till bladen.',
          fel2: 'Näring och mineraler löses i vattnet och transporteras upp i växten.' },
        { q: 'Vart tar vattnet vägen som växten inte använder?',
          svar: ['Det avdunstar från bladen', 'Det stannar kvar i stjälken för alltid', 'Det blir socker i bladen'], ratt: 0,
          bra: 'Rätt! Vatten avdunstar från bladens små öppningar. Det kallas transpiration, och det är därför en skog kan göra luften fuktig.',
          fel2: 'Vattnet avdunstar från bladen. Det kallas transpiration.' },
        { q: 'En krukväxt får inget vatten på länge. Varför hänger bladen?',
          svar: ['Utan vatten tappar bladen spänsten och näringen slutar komma', 'Bladen har ätit upp sig själva', 'Rötterna fryser'], ratt: 0,
          bra: 'Rätt! Vattnet håller bladen spända och bär näring uppåt. Tar vattnet slut vissnar växten och bladen hänger.',
          fel2: 'Utan vatten tappar bladen spänsten och får ingen näring. Då hänger de.' }
      ]
    },
    {
      namn: 'I kroppen',
      scen: 'kropp',
      intro: 'Nivå 3. I kroppen. Vatten transporterar ämnen i din kropp. Vilket svar stämmer?',
      fel1: 'Inte riktigt. Tänk på att blodet till största delen består av vatten och att njurarna arbetar med vatten.',
      uppgifter: [
        { q: 'Vad är det mesta av blodet?',
          svar: ['Vatten, med näring och syre löst i sig', 'Socker', 'Luft'], ratt: 0,
          bra: 'Rätt! Blodet är mest vatten. Syre och näring är lösta i vattnet och transporteras runt i kroppen.',
          fel2: 'Blodet består mest av vatten, och syre och näring är lösta i det.' },
        { q: 'Vad gör njurarna?',
          svar: ['De renar blodet och bildar urin av vatten och avfall', 'De pumpar blodet runt kroppen', 'De fyller lungorna med luft'], ratt: 0,
          bra: 'Rätt! Njurarna filtrerar blodet. Avfall och överskottsvatten lämnar kroppen som urin.',
          fel2: 'Njurarna renar blodet och bildar urin av vatten och avfall.' },
        { q: 'Varför blir urinen mörkare när man har druckit lite?',
          svar: ['Njurarna sparar vatten, så avfallet blir mer koncentrerat', 'Kroppen färgar urinen med socker', 'Njurarna slutar arbeta'], ratt: 0,
          bra: 'Rätt! När kroppen behöver vatten håller njurarna kvar det och urinen blir mer koncentrerad, alltså mörkare.',
          fel2: 'Njurarna håller kvar vatten, och då blir avfallet i urinen mer koncentrerat.' },
        { q: 'Du blir varm och svettas. Vad gör svetten?',
          svar: ['Den avdunstar från huden och kyler kroppen', 'Den värmer kroppen', 'Den stannar kvar och torkar aldrig'], ratt: 0,
          bra: 'Rätt! När svetten avdunstar tar den värme från huden. Därför känns det svalt när svetten torkar.',
          fel2: 'Svetten avdunstar och kyler kroppen när den lämnar huden.' },
        { q: 'Hur stor del av en vuxen människas kropp är vatten?',
          svar: ['Ungefär 60 procent', 'Ungefär 5 procent', 'Ungefär 95 procent'], ratt: 0,
          bra: 'Rätt! Ungefär 60 procent av en vuxen kropp är vatten. Därför behöver vi dricka varje dag, särskilt när det är varmt.',
          fel2: 'Ungefär 60 procent av en vuxen kropp är vatten.' }
      ]
    }
  ];

  var FRASER = {
    start: 'Vattenvägen. Vatten löser ämnen och bär dem med sig. Läs frågan och tryck på svaret som stämmer. Du får en ledtråd om du väljer fel.',
    klarniva: 'Snyggt! Nu går vi vidare till nästa nivå.',
    klar: 'Alla nivåer är klara! Nu vet du hur vatten löser ämnen och transporterar dem i mark, växter och kroppen.'
  };

  G.LF = { nivaer: nivaer, FRASER: FRASER, ANTAL: 15 };
})();
