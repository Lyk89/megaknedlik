# MEGAKNEDLÍK – Sídliště Survivors

3D akční roguelike hra do prohlížeče ve stylu Megabonk a Vampire Survivors, s českou memovou tematikou. Běháš po sídlišti, útoky se spouští samy a přežíváš vlny holubů, revizorů, turistů a exekutorů. Vydrž, dokud nepřijde Pan Domácí.

## Jak hrát

Otevři `index.html` v prohlížeči. Hra je celá v jednom souboru a 3D knihovnu three.js si stáhne z internetu.

| Klávesa | Akce |
|---|---|
| WASD / šipky | pohyb |
| Mezerník | skok (přes nepřátele) |
| Shift | skluz |
| tah myší, Q / E | otáčení kamery |
| P / Esc | pauza |
| M | zvuk zap/vyp |
| 1 / 2 / 3 | výběr vylepšení |

## Hrdinové

- **Sekuriťák**: obušek, +3 brnění, každých 6 s „SEM NESMÍTE!“
- **Ředitel ze školy**: samonaváděcí poznámky do žákovské
- **Babička Margita**: vybuchující knedlíky, víc životů
- **Pan Vrchní**: rozlité pivo, které zpomaluje
- **Děda Libšo**: staré auto a jedovatý výfuk
- **Paní Úřednice**: razítko ZAMÍTNUTO, nepřátelé kolem ní zpomalují
- **Fílda s dobrým účesem**: létající klávesnice, každých 12 s RAGE QUIT
- **Míša Kulička**: hodně životů, dupák a rázová vlna po skoku
- **Kungfu Adam**: bleskové kungfu kopy, nejrychlejší útoky

## Bossové

- 2:00 Obří holub
- 5:00 Hlavní exekutor
- 8:00 Pan Domácí (finále)

## Hraní online přes GitHub Pages

V repozitáři otevři **Settings → Pages**. Jako Source nastav *Deploy from a branch*, větev `main` a složku `/ (root)`. Hra pak poběží na `https://lyk89.github.io/megaknedlik/`.

## Nasazení na vlastní server (např. Orange Pi s nginx)

```
scp index.html uzivatel@ip-serveru:/var/www/html/
```
