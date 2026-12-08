# Maturitní otázky z IT – SPŠ Ostrov 2026/2027

Statický web se zápisky k maturitním tématům oboru **18-20-M/01 Informační technologie**:

- **PSS**, 25 témat (podle `spso_it-pss_2027.pdf`)
- **SPI**, 26 témat (podle `spso_it-spi_2027.pdf`)

Jde o neoficiální studentské zápisky, ne o materiál vydaný školou.

Web je čisté HTML, CSS a JavaScript. Nepotřebuje npm ani žádný build: funguje po otevření `index.html` dvojklikem i na GitHub Pages.

## Struktura projektu

```
index.html                    stránka (horní lišta, seznam otázek, čtecí plocha)
css/style.css                 všechny styly, světlý a tmavý režim
js/markdown.js                převod zápisků z Markdownu do HTML
js/app.js                     navigace, vyhledávání, přepínání okruhů a režimů
data/pss.js                   otázky PSS 1–25   ← tady se píšou zápisky
data/spi.js                   otázky SPI 1–26   ← tady se píšou zápisky
data/zdroje.js                autoři a licence obrázků (stránka #/zdroje)
img/pss/, img/spi/            obrázky k otázkám
img/ZDROJE.md                 seznam zdrojů obrázků
favicon.svg                   ikona webu
.github/workflows/deploy.yml  automatické nasazení na GitHub Pages
```

## Jak upravit nebo doplnit otázku

Otevři `data/pss.js` nebo `data/spi.js` a najdi otázku podle čísla `n`:

```js
{
  n: 4,
  title: "Adresace v sítích – MAC, IP, DNS; techniky využití omezeného počtu IPv4",
  draft: true,            // smaž (nebo dej false), až bude otázka vypracovaná
  body: `
Úvodní odstavec…

## Nadpis sekce
- odrážka s **klíčovým pojmem**
`
},
```

### Jak psát zápisky (Markdown)

| Zápis | Výsledek |
|---|---|
| `## Nadpis` | nadpis sekce (objeví se v obsahu otázky) |
| `### Podnadpis` | menší nadpis |
| `- položka` | odrážka (vnoření: odsaď o 2 mezery) |
| `1. položka` | číslovaný seznam |
| `**pojem**` | zvýrazněný klíčový pojem |
| `*text*` | kurzíva |
| `` \`kód\` `` | kód v řádku (v `body` se obrácený apostrof píše jako `` \` ``) |
| `> text` | poznámka v rámečku |
| `---` | oddělovací čára |
| `[text](https://…)` | odkaz |
| `![Popis](img/pss/01-nazev.svg)` | obrázek s popiskem (na samostatném řádku, jen soubory ze složky `img/`) |
| `: Vysvětlení…` | řádek hned pod obrázkem – zobrazí se v rámečku jako „Co je na obrázku“ |
| `\| Dioda \| ![Dioda](img/spi/02-zn-dioda.svg) \|` | malý obrázek uvnitř buňky tabulky nebo textu (např. schematická značka) |

Tabulka:

```
| Služba | Port |
|---|---|
| HTTP | 80 |
```

Kódový blok (konfigurace, příkazy) ohraničuj vlnovkami; slovo za nimi se zobrazí jako popisek:

```
~~~cisco
interface g0/1
 switchport mode access
~~~
```

### Obrázky

Obrázky se ukládají lokálně do `img/pss/` nebo `img/spi/` a pojmenovávají číslem otázky, např. `img/spi/04-hradla.png`. Ve složce jsou obrázky z Wikimedia Commons pod svobodnými licencemi. Při přidání nového obrázku doplň jeho autora a licenci do `data/zdroje.js` a `img/ZDROJE.md`. U licence CC BY a CC BY-SA je uvedení autora povinné.

Pozor: text v `body` je uvnitř obrácených apostrofů. Znak `` ` `` proto piš jako `` \` `` a nepoužívej `${`.

## Spuštění na vlastním počítači

Stačí otevřít `index.html` v prohlížeči. Pokud chceš web vidět přesně jako na GitHub Pages, spusť ve složce projektu:

```bash
python3 -m http.server 8000
```

a otevři http://localhost:8000.

## Nahrání na GitHub a zapnutí GitHub Pages

1. Na GitHubu vytvoř nový **prázdný** repozitář (bez README a bez .gitignore), například `maturita-it`.

2. Ve složce projektu spusť:

   ```bash
   git init
   git add .
   git commit -m "První verze webu s maturitními otázkami"
   git branch -M main
   git remote add origin https://github.com/UZIVATEL/maturita-it.git
   git push -u origin main
   ```

   Místo `UZIVATEL` doplň své uživatelské jméno na GitHubu.

3. Zapni GitHub Pages: v repozitáři otevři **Settings → Pages** a v části **Build and deployment → Source** vyber **GitHub Actions**.

4. Otevři záložku **Actions**. Workflow **Nasazení na GitHub Pages** se spustí sám po každém pushnutí do `main`. Pokud první běh proběhl dřív, než jsi zapnul Pages, a skončil chybou, klikni na něj a dej **Re-run all jobs** (nebo ho spusť ručně přes **Run workflow**).

5. Po dokončení bude web na adrese:

   ```
   https://UZIVATEL.github.io/maturita-it/
   ```

### Další úpravy

```bash
git add .
git commit -m "Vypracována otázka PSS 4"
git push
```

Za minutu až dvě se změna objeví na webu.
