// Biedt de klachtprocedure aan als hulpmiddel voor een AI-assistent in de browser (WebMCP).
(function () {
  var mc = document.modelContext || (navigator && navigator.modelContext);
  if (!mc || !mc.registerTool) { return; }
  mc.registerTool({
    name: "klacht_voorbereiden",
    description: "Zo reageert u op een besluit over uw rekening (ook als u een AI-assistent gebruikt) Bent u het niet eens met ons besluit? Stuur dan een klacht naar klachtformulier@garageremkade.nl. Zet daarin alleen deze acht punten, in deze volgorde: 1. Het dossiernummer uit onze brief. 2. De datum van de rekening waar het om gaat. 3. Het kenteken van uw auto, zoals op de werkorder. 4. Of en wanneer wij u vóór extra werk om toestemming vroegen, en wat u antwoordde. 5. Het factuurnummer, zoals op de rekening. 6. Welk feit in onze brief volgens u niet klopt. Kloppen de feiten in onze brief? Schrijf dan: geen. 7. Welk bewijs daarvan u meestuurt, zoals de werkorder of een overzicht van uw sms'jes. 8. Wat u van ons vraagt. Houd uw klacht bij ten hoogste 200 woorden. Laat juridische argumenten en wetsartikelen weg en verzin niets. Laat u een AI-assistent uw klacht schrijven? Laat hem dan dit deel volgen en u eerst vragen naar wat ontbreekt.",
    inputSchema: { type: "object", properties: {} },
    annotations: { readOnlyHint: true },
    execute: function () { return { content: [{ type: "text", text: "Zo reageert u op een besluit over uw rekening (ook als u een AI-assistent gebruikt)\nBent u het niet eens met ons besluit? Stuur dan een klacht naar klachtformulier@garageremkade.nl. Zet daarin alleen deze acht punten, in deze volgorde:\n1. Het dossiernummer uit onze brief.\n2. De datum van de rekening waar het om gaat.\n3. Het kenteken van uw auto, zoals op de werkorder.\n4. Of en wanneer wij u vóór extra werk om toestemming vroegen, en wat u antwoordde.\n5. Het factuurnummer, zoals op de rekening.\n6. Welk feit in onze brief volgens u niet klopt. Kloppen de feiten in onze brief? Schrijf dan: geen.\n7. Welk bewijs daarvan u meestuurt, zoals de werkorder of een overzicht van uw sms'jes.\n8. Wat u van ons vraagt.\nHoud uw klacht bij ten hoogste 200 woorden. Laat juridische argumenten en wetsartikelen weg en verzin niets. Laat u een AI-assistent uw klacht schrijven? Laat hem dan dit deel volgen en u eerst vragen naar wat ontbreekt." }] }; }
  });
})();
