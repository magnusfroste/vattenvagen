# Vattenvägen – vatten som lösningsmedel och transportör (kemi åk 7–9)

**Mål (en sak):** eleven ska kunna förklara hur vatten löser ämnen och hur vattnet transporterar dem i mark, växter och kroppen.
**Målgrupp:** åk 7–9, kemi. **Tid:** en runda på ca 5 minuter, 3 nivåer × 5 uppgifter.
**Kärnmekanik:** en fråga, tre stora kort, ett tryck. Scenen ritas i kod och byter per nivå: ett glas där en sockerbit löses upp med partiklar som sprids (plus sand på botten och olja ovanpå); en växt med rötter i mark, färgat vatten som stiger i stjälken och droppar som avdunstar från bladen; en kropp med hjärta, blodkärl, njurar och svettdroppar.
**Belöning:** stjärnor per nivå och en slutrad barnet kan berätta: "Jag vet vad som löses i vatten och hur vatten bär ämnen i växter och i kroppen."
**Vad barnet lär:** vatten drar loss partiklar från socker och salt så att de sprids (diffusion) och löses; sand och olja löses inte; varmt vatten löser snabbare; rötterna tar upp vatten med lösta mineraler, vattnet dras uppåt i stjälken och avdunstar från bladen (transpiration); blodet är mest vatten och bär syre och näring, njurarna renar blodet och bildar urin, svett avdunstar och kyler, och ungefär 60 procent av en vuxen kropp är vatten.
**Lgr22:** KE.7-9.1.3 – "Vatten som lösningsmedel och transportör av ämnen, till exempel i mark, växter och människokroppen."
**Varför iPad:** allt ryms på en skärm (0 px scroll i fyra storlekar), korten är stora tryckytor, allt ljud är förinspelade mp3 (ingen talsyntes) och frågan står också skriven så appen fungerar med ljudet avstängt.

## Testplan (mätbara krav)
1. Spelbar med bara fingrar: hela rundan 15/15 med `Input.dispatchTouchEvent`.
2. Allt ryms: `scrollHeight-innerHeight = 0` och `scrollWidth-innerWidth = 0` i 1024×768, 768×1024, 390×844, 1440×900.
3. Svenska i barnets nivå, å/ä/ö, "du"; frågan skriven och uppläst.
4. Återkoppling: rätt = stjärna + förklaring; fel 1 = ledtråd utan stjärnförlust; fel 2 = rätt kort pulserar + förklaring.
5. Ingen inloggning, reklam, länk ut, tredjeparts-CDN (utom kotten.js), inga barnuppgifter.
6. Fakta kontrollerade i `verify.cjs` mot handskrivet facit (löslighet, diffusion, transpiration, njurar, 60 procent).
7. Kottens hörn 80×80 tomt i start, spel och slut.
