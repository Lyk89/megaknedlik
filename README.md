# MEGAKNEDLÍK – Sídliště Survivors

3D akční roguelike hra do prohlížeče ve stylu Megabonk a Vampire Survivors, s českou memovou tematikou. Běháš po sídlišti, útoky se spouští samy a přežíváš vlny holubů, revizorů, turistů a exekutorů. Vydrž, dokud nepřijde Pan Domácí.

## Jak hrát

- **Sám:** vyber hrdinu, napiš jméno a dej *Hrát sám*.
- **Online s kamarády (max. 4):** jeden hráč dá *Založit online hru* a pošle ostatním pětimístný kód. Ostatní si vyberou hrdinu, zadají kód a dají *Připojit se*. Hostitel spustí hru tlačítkem *Start*. Online hra se nepauzuje. Když kamarád padne, stůj u něj 3 sekundy a oživíš ho.
- Po hře si můžeš uložit skóre do **žebříčku** (jméno, čas, body a postava).

Online hra běží přes WebRTC (knihovna PeerJS) přímo mezi prohlížeči a funguje na GitHub Pages. V náhledu v Claude chatu nefunguje, protože ten blokuje síťová spojení.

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

## Vzácnost vylepšení a loot

Každá karta při level-upu i každá loot bedna má vzácnost:

| Vzácnost | Šance | Síla | Co dává |
|---|---|---|---|
| Běžné | 60 % | ×1 | jeden stat (např. +8 % poškození) |
| Vzácné | 27 % | ×1,6 | jeden silnější stat |
| Epické | 10 % | ×2,4 | dva staty, zbraň skočí o 2 úrovně |
| Legendární | 3 % | ×3,5 | tři staty a plné životy, zbraň skočí o 3 úrovně |

Loot bedny padají z nepřátel (holub 0,6 %, revizor 1 %, turista 2 %, exekutor 15 %) a každý boss upustí 3 bedny, nejméně vzácné. Stat **štěstí** (Stírací los, loot) zvyšuje šanci na lepší vzácnost. Truhla od bosse dává karty nejméně vzácné.

## Body

zabití × 10 + přežité sekundy × 5 + poražený boss × 2 000 + výhra 5 000

## Online žebříček (Supabase)

Dokud není žebříček zapojený, skóre se ukládá jen v prohlížeči hráče. Zapojení:

1. Založ si zdarma účet na [supabase.com](https://supabase.com) a vytvoř nový projekt.
2. V projektu otevři **SQL Editor** a spusť:

```sql
create table public.scores (
  id bigint generated always as identity primary key,
  name text not null check (char_length(name) between 1 and 16),
  hero text not null check (char_length(hero) <= 40),
  time_s int not null check (time_s between 0 and 3600),
  score int not null check (score between 0 and 10000000),
  kills int not null default 0,
  level int not null default 1,
  mode text not null default 'solo' check (mode in ('solo','coop')),
  created_at timestamptz not null default now()
);
alter table public.scores enable row level security;
create policy "kdokoli muze cist" on public.scores for select to anon using (true);
create policy "kdokoli muze pridat" on public.scores for insert to anon with check (true);
grant select, insert on public.scores to anon;
```

3. V **Project Settings → API** zkopíruj *Project URL* a veřejný klíč *anon public*.
4. V `index.html` je vlož do řádku `const SCORE_API={url:'…',key:'…'};` (v této hře už je zapojený).

Klíč `anon` je veřejný, smí být v kódu hry. Kdo umí trochu programovat, ale může poslat i vymyšlené skóre. Pořádnou ochranu přinese vlastní server (viz ROADMAP.md).
