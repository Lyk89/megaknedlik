# 0.14.1 – sjednocení portrétů a oprava reworku

- Král laviček skutečně nahrazuje Sekuriťáka. Používá původní identifikátor `kotlar` a zůstává základním tankem se schopnostmi igelitky a vozíku. Samostatná postava a NPC Sekuriťáka byly odstraněny; ostatních 20 postav zůstává.
- Migrace uloženého postupu přenese zkušenosti, výhry, výzvy, skiny a dovednosti do původního identifikátoru, odstraní dočasné klíče `lavicky` a neopakuje slučování při dalším načtení.
- Jednotná série 21 ilustrovaných portrétů: WebP, 384 × 384 px, shodná kompozice, barevnost a typ světla. Výběr postavy načítá právě jeden soubor pro každé ID.
- Zůstává 28 zbraní, 28 evolucí a 23 předmětů; Obušek zůstává samostatnou zbraní.
- Kompatibilita online: PeerJS v7 a veřejné lobby v6. Všichni hráči musí obnovit hru.
- Ověření: automatické testy obsahu, identity a migrace, portrétů, lobby, pohybu, hudby a balancu. Předchozí simulace v adresáři 0.14 jsou archivní; nové kompletní měření síly postav nebylo součástí tohoto opravného vydání.
