# MEGAKNEDLÍK · Král laviček v Unity

První samostatný prototyp pro jednoho hráče na PC. Vychází z [webové verze 0.26](https://github.com/Lyk89/megaknedlik/tree/e450da303753589cf92d6b52cd38ea787dc8b993). Projekt je ve větvi `unity-prototype`. Nasazený web dál běží z větve `main`.

## Spuštění na Windows

1. [Stáhni ZIP větve](https://github.com/Lyk89/megaknedlik/archive/refs/heads/unity-prototype.zip) a rozbal ho. Projekt je uvnitř ve složce **Unity** vedle webové hry.
2. V Unity Hubu nainstaluj [Unity 6.3 LTS 6000.3.10f1](https://unity.com/releases/editor/whats-new/6000.3.10f1) a dokonči aktivaci editoru.
3. Přes **Add → Add project from disk** vyber složku **Unity**, ve které jsou `Assets`, `Packages` a `ProjectSettings`.
4. V editoru otevři **Assets → Scenes → Sidliste** a stiskni **Play**. Kamera, prostředí a postavy se vytvoří za běhu. Před spuštěním je v hierarchii jen objekt Megaknedlik.
5. Klikni na **Vyrazit na sídliště** nebo stiskni Enter.

Pro sestavení Windows verze můžeš po zavření projektu spustit [Spustit.cmd](Spustit.cmd). Skript očekává editor v běžném umístění Unity Hubu. Při vlastní instalaci nastav proměnnou `UNITY_EDITOR` na úplnou cestu k `Unity.exe`. Každé spuštění vytvoří novou složku pod `Builds` s protokolem `Editor.log`. Po úspěšném sestavení se hra spustí. Pro přenesení hry na jiný počítač potřebuješ celou složku sestavení.

## Ovládání

| Akce | Klávesy |
| --- | --- |
| Pohyb podle kamery | WASD nebo šipky |
| Skok a druhý skok ve vzduchu | Mezerník |
| Skluz | Shift |
| Otáčení kamery | Q a E nebo tažení pravým tlačítkem |
| Výběr karty | 1, 2, 3 nebo kliknutí |
| Pauza | Esc nebo P |
| Zvuk | M |
| Nová hra po dohrání | R nebo Enter |

## Co vyzkoušet

- **Souboj.** Král začíná se 125 životy a 4 body brnění. Automaticky se ohání igelitkou. Každých 10 sekund vyšle vozík k nejbližšímu protivníkovi v dosahu 24 metrů. Když nikoho nenajde, vozík se rozjede ve směru pohledu.
- **Postup.** Sbírej zlaté korunky. Při postupu získáš až 10 životů a jednu ze tří nabízených karet. V nabídce je celkem osm vylepšení včetně vysávání života. Rozbíjení popelnic a květináčů léčí a dává zkušenosti.
- **Sídliště.** Mapa má pevné rozložení původní verze se seedem 43. Od startu se vydej doprava po chodníku, po zhruba 35 metrech uvidíš nájezd na garáže. Vyzkoušej dvojskok na auto a sleduj, jestli tě protivníci dostihnou i nahoře.
- **Finále.** Za dvě minuty přiletí Obří holub. Sleduj varovné kruhy a při náletu použij skluz. Pod polovinou životů zrychlí a přivolá víc posil. Jeho porážkou běh končí.
- **Zvuk.** Devět replik používá původní nahrávku Krále laviček. Zvuky zásahů, skoků a upozornění vytváří hra za běhu.

## Rozsah prototypu

Cílem je vyzkoušet pohyb, odezvu zbraní, kameru a čitelnost soubojů před rozhodnutím o kompletním převodu. Nové prostředí používá původní rozmístění budov, aut a stromů. Modely vycházejí z geometrie hry 0.26, mají animované části a vlastní shader pro vestavěný vykreslovací systém Unity.

Pro krátký běh má Obří holub 640 životů, igelitka ho v dosahu upřednostní a po jeho příletu se běžné vlny zpomalí. Hodnoty platí pouze pro prototyp. Ostatní hrdinové, mapy, plná ekonomika, uložený postup, hudba, multiplayer a dotykové ovládání zůstávají ve webové verzi.

## Technická kontrola

- `bash Tests/check.sh` vyžaduje Mono s kompilátorem mcs a spouští čistou simulaci C#. Ověřuje 80 tras kolem 20 budov, pohyb na autech a garážích, boj, výběr karet, obě fáze bosse a konec hry. Bot s běžnými životy absolvuje deset běhů se seedy 1 až 10. Při ověření vyhrál pětkrát. Výsledek závisí na jeho jednoduché taktice.
- `python Tests/validate.py` zkontroluje vazby scény na skripty, metadata, zdroje, nastavení a časové značky dabingu.
- Všechny herní skripty prošly kompilací s referenčními knihovnami UnityEngine 2021.3.33. Cílový editor je Unity 6.3. V prostředí přípravy chyběl Unity Editor. Import, shader, skutečný obraz, přehrávání zvuku, snímkovou frekvenci a Windows sestavení zbývá ověřit v cílovém editoru.
