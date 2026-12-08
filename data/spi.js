/*
 * Okruh SPI – 26 maturitních otázek
 * ---------------------------------
 * Stejný formát jako data/pss.js: { n, title, draft, body }.
 * Text v body je jednoduchý Markdown (viz README.md → „Jak psát zápisky“).
 * Znak ` uvnitř textu piš jako \` ; kódové bloky ohraničuj ~~~.
 */
window.MATURITA_DATA = window.MATURITA_DATA || {};
window.MATURITA_DATA.spi = {
  id: "spi",
  short: "SPI",
  description: "26 maturitních témat",
  questions: [
    {
      n: 1,
      title: "Stejnosměrný a střídavý proud",
      body: `
> **Shrnutí:** **Elektrický proud** je usměrněný pohyb nosičů elektrického náboje (v kovech elektronů). **Stejnosměrný proud (DC)** teče stále jedním směrem – dodávají ho baterie, akumulátory, solární panely a zdroje elektroniky. **Střídavý proud (AC)** pravidelně mění směr i velikost – vzniká v alternátorech elektráren a je v zásuvce (230 V, 50 Hz). Oba druhy se mezi sebou převádějí: **usměrňovač** mění AC na DC, **střídač** DC na AC, **transformátor** mění velikost střídavého napětí. Počítače a elektronika pracují s DC, rozvodná síť s AC.

## Co je elektrický proud
- Látky obsahují **nosiče náboje** – v kovech volné **elektrony**, v elektrolytech (baterie) **ionty**, v polovodičích elektrony a díry.
- Bez napětí se nosiče pohybují neuspořádaně. Když na vodič připojíme **napětí** (rozdíl potenciálů mezi dvěma místy), začnou se pohybovat jedním směrem – teče **proud**.
- Přirovnání k vodě: **napětí** je tlak vody, **proud** je množství vody, které proteče za sekundu, **odpor** je zúžení potrubí.
- Aby proud tekl, musí být obvod **uzavřený** – zdroj, vodiče, spotřebič a zpět ke zdroji.
- Smluvený (technický) směr proudu je **od + k −**; elektrony se ve skutečnosti pohybují opačně (to se zjistilo až později).
- Samotné elektrony se pohybují pomalu (milimetry za sekundu), ale **elektrické pole** se vodičem šíří téměř rychlostí světla – proto se žárovka rozsvítí hned po zapnutí.

## Základní veličiny
| Veličina | Značka | Jednotka | Co vyjadřuje |
|---|---|---|---|
| **Proud** | I | ampér (A) | kolik náboje proteče za sekundu |
| **Napětí** | U | volt (V) | „tlak“, který proud pohání |
| **Odpor** | R | ohm (Ω) | jak moc vodič brání průchodu proudu |
| **Výkon** | P | watt (W) | kolik energie spotřebič odebírá za sekundu |
| **Energie** | W | joule (J), kilowatthodina (kWh) | spotřebovaná práce – podle ní se platí elektřina |
| **Frekvence** | f | hertz (Hz) | počet period za sekundu (při 50 Hz změní proud směr 100×) |
| Kapacita | C | farad (F) | schopnost kondenzátoru uchovat náboj |

Základní vztahy, které stačí znát:
- **Ohmův zákon: U = R · I** – při vyšším napětí teče větší proud, při větším odporu menší.
- **Výkon: P = U · I** – např. spotřebič 2 300 W na 230 V odebírá 10 A.
- **Energie: W = P · t** – rychlovarná konvice 2 kW zapnutá na půl hodiny spotřebuje 1 kWh.

Odpor vodiče roste s jeho **délkou**, klesá s **průřezem** a závisí na **materiálu** (nejlepší je stříbro, prakticky se používá **měď** a hliník) a teplotě. Proto se na velké proudy používají silné kabely.

![Trojúhelník Ohmova zákona: U nahoře, I a R dole](img/spi/01-ohm.svg)
: Pomůcka pro zapamatování tří tvarů Ohmova zákona. Zakryjeme veličinu, kterou hledáme, a zbytek ukáže výpočet: zakryté **U** → zbude I vedle R, tedy U = R · I; zakryté **I** → U nad R, tedy I = U / R; zakryté **R** → U nad I, tedy R = U / I. Příklad: rezistor 100 Ω na 12 V → I = 12 / 100 = 0,12 A.

## Stejnosměrný proud (DC)

**DC (Direct Current)** má **stále stejný směr** a obvykle i stálou velikost. Na grafu napětí v čase je to vodorovná čára.

### Jak stejnosměrný proud vzniká – zdroje
Podstata je vždy stejná: nějaký děj (chemická reakce, světlo, pohyb) oddělí kladné a záporné náboje na dvě svorky. Mezi nimi vznikne napětí, a když svorky propojíme spotřebičem, náboje se vyrovnávají – teče proud stále stejným směrem.

- **Galvanický článek a baterie** – chemická reakce mezi dvěma elektrodami v elektrolytu uvolňuje elektrony. Na jedné elektrodě vzniká jejich přebytek (−), na druhé nedostatek (+). Běžná alkalická baterie má 1,5 V, článek se po vybití vyhodí.
- **Akumulátor** – chemická reakce je **vratná**, článek se dá opakovaně nabíjet: **Li-ion** (mobily, notebooky, 3,6–3,7 V na článek), **olověný** (auta 12 V, UPS), NiMH (nabíjecí tužkové baterie 1,2 V).
- **Fotovoltaický článek** – světlo dopadající na polovodičový PN přechod uvolní elektrony; jeden článek dá asi 0,5–0,6 V, panely se skládají z desítek článků.
- **Usměrňovač a síťový zdroj** – nejčastější zdroj DC v praxi: z AC ze zásuvky vyrobí DC (adaptér notebooku, nabíječka mobilu, zdroj PC). Postup: **transformátor** (nebo spínaný měnič) sníží napětí → **usměrňovač** z diod (můstek ze 4 diod, tzv. Graetzův) otočí záporné půlvlny na kladné → **kondenzátor** vyhladí „hrbolky“ → **stabilizátor** udrží přesné napětí, např. 5 V.
- **Dynamo** – točivý stroj, ve kterém vzniká střídavé napětí stejně jako v alternátoru, ale **komutátor** (otočný přepínač na hřídeli) každou půlotáčku prohodí vývody, takže ven jde proud jedním směrem; dnes vzácné. Dále **palivový článek** (vodík + kyslík → elektřina + voda) a **termočlánek** (napětí ze spoje dvou kovů při rozdílu teplot; měření teploty).

### Vlastnosti
- Stálá polarita – záleží na zapojení **+ a −**; při přepólování se elektronika může zničit (proto mají konektory tvar, který obrácené zapojení nedovolí).
- Lze ho **uchovat** v bateriích a akumulátorech – střídavý proud uložit nelze.
- Velikost napětí se mění hůře – potřebuje elektronické **DC/DC měniče**.
- Při rozpojení obvodu pod velkým proudem vzniká **trvalý oblouk** (u AC zhasne při průchodu nulou) – vypínače pro DC musí být robustnější.

### Použití
- **Veškerá elektronika** – počítače (napětí 12 V, 5 V, 3,3 V a pod 1,5 V pro procesor a paměti), mobily, routery, televize.
- **Vozidla** – palubní síť 12 V / 24 V, elektromobily 400–800 V.
- **Nabíjení** akumulátorů, **USB** (5 V, s USB Power Delivery až 48 V).
- **PoE** – napájení síťových zařízení po ethernetovém kabelu (asi 48 V DC).
- **Datová centra** – UPS a záložní akumulátory pracují s DC; některá datová centra rozvádějí přímo 48 V DC, aby ušetřila na převodech.
- **Elektrolýza a galvanické pokovování**, železnice a tramvaje (např. 600 V, 3 kV DC).
- **HVDC** (*High Voltage DC*, vysokonapěťový stejnosměrný přenos) – přenos velkých výkonů na tisíce kilometrů nebo podmořskými kabely; na delší vzdálenosti má menší ztráty než AC a umí propojit sítě s různou frekvencí. Na obou koncích jsou velké měniče AC↔DC.

### Jednoduchý obvod – co platí
- **Sériové zapojení** (za sebou): všemi součástkami teče **stejný proud**, napětí zdroje se mezi ně **dělí**. Odpory se sčítají. Když jedna součástka přeruší obvod, nefunguje nic (staré vánoční řetězy).
- **Paralelní zapojení** (vedle sebe): na všech je **stejné napětí**, proud se **dělí** do větví. Spotřebiče v domácnosti jsou zapojeny paralelně – každý má 230 V a fungují nezávisle.
- **Kirchhoffovy zákony** (slovně): proud, který do uzlu přiteče, z něj také odteče; v uzavřené smyčce se součet napětí zdrojů rovná součtu úbytků napětí na spotřebičích.
- Baterie řazené **sériově** sčítají napětí (4 tužkové = 6 V), **paralelně** zvyšují výdrž při stejném napětí.

Příklad z praxe: LED potřebuje asi 2 V a 20 mA. Když ji připojíme na 5 V, musí se do série dát **rezistor**, na kterém se „spálí“ zbylé napětí – jinak LED proteče velký proud a zničí se.

## Střídavý proud (AC)
![Síťové napětí 230 V / 50 Hz: amplituda, efektivní hodnota, špička–špička a perioda](img/spi/01-sinus.svg)
: Průběh napětí v zásuvce během jedné periody. Napětí vystoupá na **amplitudu Um = 325 V**, klesne přes nulu na −325 V a vrátí se – to celé trvá **periodu T = 20 ms**, tedy 50× za sekundu (50 Hz). Zelená čára je **efektivní hodnota Uef = 230 V** (zhruba 0,707 · Um) – stejnosměrné napětí 230 V by na odporu vytvořilo stejné teplo. Mezi horní a dolní špičkou je **Ušš = 650 V**.

**AC (Alternating Current)** pravidelně **mění směr i velikost**. V rozvodné síti má průběh **sinusovky** – napětí plynule roste do kladného maxima, klesá přes nulu do záporného maxima a zase zpět.

### Jak střídavý proud vzniká
- Základem je **elektromagnetická indukce** (Faraday): když se mění magnetické pole procházející cívkou, indukuje se v ní napětí.
- **Alternátor** (generátor) v elektrárně: v nehybných cívkách (stator) se otáčí elektromagnet (rotor). Při otáčení se magnetické pole střídavě přibližuje a vzdaluje, obrací se jeho směr – v cívkách vzniká napětí, které mění polaritu. U dvoupólového alternátoru (jeden severní a jeden jižní pól) platí **jedna otáčka = jedna perioda**. Pomalu se točící vodní turbíny proto mají alternátory s mnoha póly – za jednu otáčku tak vznikne více period a výsledek je opět 50 Hz.
- Turbínu roztáčí pára (uhelná a jaderná elektrárna), voda (vodní elektrárna) nebo vítr. Rotor dvoupólového alternátoru se točí **3 000 ot./min**, což dává **50 Hz**.
- **Elektrárny vyrábějí třífázový proud** – ve statoru jsou tři cívky posunuté o třetinu otáčky (120°), takže vzniknou tři sinusovky posunuté v čase. Ke spotřebitelům se vedou třemi fázovými vodiči (L1, L2, L3) a společným nulovým vodičem. Výhody: přenese se víc výkonu méně vodiči a ve třífázovém motoru vzniká **točivé magnetické pole**, které motor samo roztočí.

### Vznik střídavého proudu krok za krokem
1. V elektrárně se spaluje palivo nebo štěpí uran → voda se ohřeje na **páru** pod vysokým tlakem (u vodní a větrné elektrárny tuto roli hraje proudící voda nebo vítr).
2. Pára roztočí **turbínu** (kolo s lopatkami), turbína je na společné hřídeli s rotorem alternátoru.
3. **Rotor** je elektromagnet napájený malým stejnosměrným proudem (buzení). Otáčí se uvnitř statoru.
4. Magnetické pole rotoru „přejíždí“ přes cívky **statoru**. Když se pól blíží k cívce, napětí roste, když je nejblíž, je největší, když se vzdaluje, klesá; po půlotáčce míří k cívce opačný pól a napětí má opačnou polaritu. Tak vzniká sinusovka.
5. Z alternátoru vychází napětí asi 10–25 kV, **blokový transformátor** ho zvýší na 400 kV a pošle do sítě.
6. Celá síť v Evropě je propojená a všechny alternátory se točí **synchronně** – kdyby spotřeba převýšila výrobu, alternátory by se zpomalily a frekvence by klesla. Proto dispečink neustále vyrovnává výrobu se spotřebou.

> **Analogie:** alternátor funguje jako jízdní kolo s dynamem, jen ve velkém. Čím rychleji se šlape (točí turbína), tím vyšší frekvence; čím víc spotřebičů je zapnutých, tím těžší je šlapání.
- Střídavý proud vyrábí i **střídač (invertor)** z DC – u solárních elektráren, v UPS, v elektromobilech pro motor.

### Vlastnosti a parametry
- **Frekvence** – v Evropě **50 Hz** (směr se změní 100× za sekundu), v USA 60 Hz. Doba jedné periody při 50 Hz je **20 ms**.
- **Efektivní hodnota** – takové stejnosměrné napětí, které by ve spotřebiči vytvořilo stejné teplo. Údaj **230 V** v zásuvce je efektivní hodnota; špičkové napětí je ve skutečnosti asi **325 V**.
- **Fázové napětí 230 V** (mezi fází a nulákem), **sdružené 400 V** mezi dvěma fázemi – třífázová zásuvka pro sporák, motory, nabíjení elektromobilu.
- Zásuvka má **fázi** (L, nebezpečná), **nulový vodič** (N) a **ochranný vodič** (PE, žlutozelený – uzemnění kovových krytů).
- **Cívka** (navinutý drát, často na železném jádře) vytváří magnetické pole a brání změnám proudu; **kondenzátor** (dvě vodivé desky oddělené izolantem) uchovává náboj a brání změnám napětí. Ve střídavém obvodu se proto chovají jinak než v DC: kondenzátor stejnosměrný proud nepropustí, střídavý ano; cívka střídavému proudu brání tím víc, čím vyšší je frekvence. Toho využívají **filtry** a výhybky reproduktorů.
- U spotřebičů s cívkami a kondenzátory (motory, zdroje) se část energie jen přelévá tam a zpět mezi zdrojem a spotřebičem a nekoná práci – **jalový výkon** (jako pěna na pivu: zabírá místo ve sklenici, ale nenapije se z ní). Poměr užitečného výkonu k celkovému je **účiník**; proto mají UPS a zdroje uvedený výkon ve **VA** i ve **W** a zdroje PC mají **PFC** (korekci účiníku).

### Proč se v síti používá AC
- **Transformátor** umí velmi jednoduše a s malými ztrátami měnit velikost střídavého napětí – se stejnosměrným proudem nefunguje.
- Ztráty ve vedení vznikají ohříváním vodičů a rostou s **proudem**. Když se stejný výkon přenáší vyšším napětím, stačí menší proud → menší ztráty a tenčí vodiče.
- Proto se napětí z elektrárny zvýší na **400 nebo 220 kV** (přenosová soustava), v rozvodnách se postupně snižuje na **110 kV** a **22 kV** (distribuční soustava) a v trafostanici na **400/230 V** pro domácnosti.
- **Alternátory** jsou jednodušší a spolehlivější než stejnosměrná dynama, **třífázové motory** jsou jednoduché a odolné.
- Historicky šlo o „válku proudů“ (80. a 90. léta 19. století) – Edison prosazoval DC, Tesla a Westinghouse AC, které zvítězilo právě díky transformátorům. Edisonovy DC elektrárny musely stát nejvýš asi kilometr od zákazníků, AC šlo přenášet desítky kilometrů.
- Dnes se DC zase vrací: solární panely a baterie vyrábějí a ukládají DC, elektronika DC spotřebovává a výkonová elektronika umí DC měnit levně a účinně.

### Použití
- Rozvodná síť, osvětlení, topení, domácí spotřebiče
- **Elektromotory** – pračky, ventilátory, kompresory, průmysl, vlaky
- Napájení zdrojů veškeré elektroniky (která si pak vyrobí DC)

## Přeměny mezi AC a DC
| Zařízení | Převod | Princip a příklad |
|---|---|---|
| **Usměrňovač** | AC → DC | **diody** (součástky, které propustí proud jen jedním směrem) obrátí nebo odříznou zápornou půlvlnu, **kondenzátor** zvlnění vyhladí; nabíječky, zdroje |
| **Spínaný zdroj** | AC → DC | usměrní síť, rychle spíná tranzistory (desítky kHz) přes malý transformátor – při vysoké frekvenci stačí transformátor mnohem menší a lehčí; zdroj PC, adaptér notebooku, nabíječka mobilu |
| **Střídač (invertor)** | DC → AC | tranzistory rychle přepínají směr proudu a pomocí **PWM** (rychlé spínání s proměnnou šířkou pulzů) skládají průběh podobný sinusovce; solární elektrárna, UPS, elektromobil |
| **Transformátor** | AC → AC | dvě cívky na společném železném jádře; střídavý proud v první cívce vytvoří měnící se magnetické pole, které ve druhé cívce indukuje napětí. Poměr napětí odpovídá poměru počtu závitů (víc závitů = vyšší napětí); rozvodná síť, starší zdroje |
| **DC/DC měnič** | DC → DC | mění velikost stejnosměrného napětí; napájení CPU na základní desce (VRM), powerbanky |

Příklad – cesta energie k procesoru: elektrárna (AC) → přenosová soustava 400 kV → trafostanice 230 V → zdroj PC (usměrnění a spínání) → 12 V DC → **VRM na základní desce** → asi 1 V DC pro procesor. Při výpadku proudu UPS vezme DC z akumulátoru a střídačem z něj vyrobí AC.

## DC vs. AC – srovnání
| | **DC** | **AC** |
|---|---|---|
| Směr | stálý | periodicky se mění (50 Hz) |
| Vznik | chemicky (baterie), světlem (FV článek), usměrněním | alternátor (elektromagnetická indukce), střídač |
| Uložení energie | ano – akumulátory | ne, nutno převést na DC |
| Změna napětí | elektronickými měniči | jednoduše **transformátorem** |
| Přenos na dálku | HVDC na extrémní vzdálenosti | běžná rozvodná síť |
| Použití | elektronika, IT, auta, baterie | síť, motory, domácí spotřebiče |
| Nebezpečí | trvalý oblouk při vypínání | kmitání způsobuje křeče svalů, nebezpečné pro srdce |

## Měření
- **Voltmetr** se zapojuje **paralelně** ke spotřebiči, **ampérmetr** **sériově** do obvodu (obvod se musí rozpojit), nebo se proud měří **klešťovým ampérmetrem** bez rozpojení.
- **Multimetr** měří napětí a proud (přepínač DC/AC), odpor, spojitost obvodu, diody. Kvalitní multimetry mají **True RMS** – správně změří i nesinusový průběh.
- **Osciloskop** zobrazí, jak se napětí mění v čase – tvar, velikost, frekvence; používá se při opravách zdrojů a ladění elektroniky.
- **Wattmetr** do zásuvky – změří skutečnou spotřebu spotřebiče (např. počítače v klidu a při zátěži).

## Bezpečnost
- Nebezpečný je **proud procházející tělem**, ne samotné napětí. Už asi **10 mA** AC způsobí křeč, kdy člověk nedokáže vodič pustit; od asi **50 mA** hrozí zástava srdce.
- Střídavý proud 50 Hz je pro srdce nebezpečnější než stejnosměrný stejné velikosti.
- **Bezpečné malé napětí** je do **50 V AC** a **120 V DC** (v suchém prostředí) – proto je elektronika uvnitř PC bezpečná, ale zdroj PC obsahuje síťové napětí a kondenzátory nabité i po odpojení.
- Ochrany: **izolace**, **jistič** (chrání vedení před přetížením a zkratem), **proudový chránič (RCD)** – při úniku proudu (např. přes člověka) obvod do zlomku sekundy vypne, **ochranné uzemnění** kovových krytů.
- Práce na elektrických zařízeních vyžaduje **kvalifikaci** podle vyhlášky (dříve „paragrafy“ podle vyhlášky 50/1978 Sb., dnes nařízení vlády č. 194/2022 Sb.).
`
    },
    {
      n: 2,
      title: "Polovodiče, diody, transil a optočleny",
      body: `
> **Shrnutí:** **Polovodiče** (křemík, germanium) mají vodivost mezi vodiči a izolanty a lze ji řídit příměsemi. Spojením vodivosti typu **P a N** vznikne **PN přechod** – základ **diody**, která propouští proud jedním směrem. Existují speciální diody (**Zenerova, LED, Schottkyho, fotodioda**), **transil** chrání obvody před přepětím a **optočlen** galvanicky odděluje obvody pomocí světla.

## Polovodiče
- **Vodiče** (kovy) mají spoustu volných elektronů a vedou vždy, **izolanty** (plast, sklo) skoro žádné a nevedou. **Polovodiče** jsou mezi nimi – za normálních podmínek vedou málo, ale jejich vodivost lze cíleně změnit příměsí, teplotou, světlem nebo napětím. Právě tato „ovladatelnost“ z nich dělá základ elektroniky.
- Materiály: **křemík (Si)** – nejpoužívanější, **germanium (Ge)**, **GaAs** (arsenid galia – LED, vysokofrekvenční obvody), **SiC** (karbid křemíku) a **GaN** (nitrid galia) – výkonová a vysokofrekvenční technika
- Vodivost **roste s teplotou** (u kovů klesá) a se světlem
- **Vlastní polovodič** – čistý krystal, malá vodivost (nosiče vznikají jen v párech elektron–díra)
- **Nevlastní (dotovaný) polovodič** – do krystalu se přidá nepatrné množství jiného prvku (**dotování**, asi 1 atom na milion), čímž vodivost stoupne tisíckrát

### Nevlastní polovodiče (dotování)
| Typ | Příměs | Valence příměsi | Majoritní nosiče |
|---|---|---|---|
| **N** | fosfor, arsen, antimon (**donory**) | 5 | **elektrony** |
| **P** | bor, galium, indium (**akceptory**) | 3 | **díry** |

Příměs s 5 valenčními elektrony (**donor** = dárce) má jeden elektron navíc – ten se uvolní a vede proud → typ **N** (negativní). Příměs se 3 elektrony (**akceptor** = příjemce) jeden elektron „nemá“, vznikne díra → typ **P** (pozitivní). **Majoritní nosiče** jsou ty, kterých je v materiálu většina. Valenční elektrony jsou elektrony ve vnější slupce atomu, které vytvářejí vazby se sousedy.

### Proč polovodiče vedou
- Atom křemíku má **4 valenční elektrony** a v krystalu je sdílí se 4 sousedy – všechny elektrony jsou vázané, proto čistý křemík za nízké teploty skoro nevede.
- Dodáním energie (teplo, světlo) se některý elektron uvolní – vznikne **volný elektron** a po něm prázdné místo, **díra**, která se chová jako kladný náboj. Díry „putují“ tak, že do nich přeskakují sousední elektrony.
- Proto vodivost polovodiče s teplotou **roste** – toho využívají termistory a fotorezistory, ale také to znamená, že přehřátá elektronika přestává fungovat správně.
- Křemík se vyrábí z písku (oxid křemičitý), čistí se na čistotu 99,9999999 % a pěstuje se z něj monokrystal, který se řeže na **wafery** – základ všech čipů.

## PN přechod
![PN přechod a schematická značka diody](img/spi/02-pn.svg)
: Nahoře je fyzická stavba diody: polovodič typu **P** (p-type silicon) připojený k **anodě** (Anode) a polovodič typu **N** (n-type silicon) připojený ke **katodě** (Cathode). Mezi nimi vzniká PN přechod. Dole je schematická značka: trojúhelník ukazuje směr, kterým proud teče (od anody ke katodě), a čárka je katoda. Na součástce bývá katoda označená proužkem.

- Na rozhraní P a N nosiče **difundují** (samovolně pronikají na druhou stranu, jako kapka inkoustu ve vodě) a navzájem se ruší – vznikne **vyprázdněná (hradlová) oblast** bez volných nosičů a v ní **potenciálová bariéra** (napěťový „práh“, který musí proud překonat)
- **Propustný směr** (+ na P/anodu, − na N/katodu) – bariéra se zúží, proud teče po překonání **prahového napětí**: **Si ≈ 0,6–0,7 V**, Ge ≈ 0,3 V, Schottky ≈ 0,2–0,4 V
- **Závěrný směr** – bariéra se rozšíří, teče jen nepatrný závěrný proud; při překročení **průrazného napětí** nastane **průraz** – bariéra náhle „povolí“ a proud prudce vzroste (Zenerův průraz u nízkých napětí, lavinový u vyšších, kdy rychlé elektrony vyráží další jako lavina)

### VA charakteristika diody
**VA (voltampérová) charakteristika** je graf, který ukazuje, jaký proud součástkou teče při daném napětí. U rezistoru je to přímka, u diody zalomená křivka:

| Oblast | Napětí | Proud |
|---|---|---|
| Propustný směr pod prahem | 0 až ~0,6 V | téměř nulový |
| Propustný směr nad prahem | ~0,7 V (Si) | prudce roste – nutné omezit rezistorem |
| Závěrný směr | záporné až po průrazné napětí | nepatrný závěrný proud (nA–µA) |
| Průraz | pod −UBR | prudce roste – běžná dioda se zničí, Zenerova a transil s tím počítají |

### PN přechod jednoduše
Na straně N je přebytek elektronů, na straně P přebytek děr. Na rozhraní se elektrony a díry navzájem „vyruší“ a vznikne tenká vrstva bez volných nosičů, která funguje jako **hráz**. Když připojíme plus na P a mínus na N, hráz se zúží a proud teče – jako ventil, který se otevře tlakem správným směrem. Při opačném zapojení se hráz rozšíří a proud neteče. Proto dioda funguje jako **elektrický ventil** (jednosměrka).

### Historie polovodičů
- **1874** – Ferdinand Braun objevil usměrňující účinek kontaktu kovu a krystalu (krystalový detektor v prvních rádiích).
- **1904** – vakuová dioda (elektronka), která polovodiče na desítky let předběhla.
- **1947** – v Bellových laboratořích vznikl první **tranzistor** (germanium), 1954 první křemíkový.
- **1962** – první viditelná (červená) **LED**, modrá LED až v 90. letech (Nobelova cena 2014), díky ní bílé LED osvětlení.
- Dnes je křemík základem prakticky veškeré elektroniky, výkonová technika přechází na **SiC a GaN** (menší a účinnější nabíječky, měniče elektromobilů).

## Dioda
Dvě elektrody – **anoda (A)** a **katoda (K)**, katoda je označena proužkem.

### Druhy diod
| Dioda | Princip / vlastnost | Použití |
|---|---|---|
| **Usměrňovací** | propouští jen jedním směrem, velké proudy | usměrňovače (1N4007) |
| **Zenerova** | pracuje v **závěrném směru** v oblasti průrazu – napětí na ní zůstává stálé (UZ, např. 5,1 V), i když se proud mění; průraz ji nezničí, pokud se proud omezí rezistorem | stabilizace napětí, reference |
| **Schottkyho** | přechod kov–polovodič, malý úbytek napětí (méně tepla), velmi rychle přepíná | spínané zdroje, ochrana |
| **LED** | při průchodu proudu **vyzařuje světlo** (barvu určuje materiál) | indikace, osvětlení, displeje; nutný **předřadný rezistor** |
| **Fotodioda** | světlo vytváří proud (zapojení v závěrném směru) | senzory, optické přijímače |
| **Varikap** | kapacita závisí na závěrném napětí (chová se jako napětím řízený kondenzátor) | ladění oscilátorů a rádií |
| **Laserová** | koherentní světlo (jedna vlnová délka, úzký svazek, vlny „v kroku“) | optické mechaniky, optická vlákna |

### Usměrňovače
**Usměrňovač** mění střídavý proud na stejnosměrný.
- **Jednocestný** – 1 dioda, propustí jen jednu půlvlnu (druhá se „ztratí“, velké zvlnění)
- **Dvoucestný** – využije obě půlvlny (zápornou převrátí na kladnou); nejčastěji jako **Graetzův můstek** (4 diody zapojené do čtverce – v každé půlvlně vedou dvě protilehlé), případně 2 diody s transformátorem s vyvedeným středem
- Za usměrňovačem **filtrační kondenzátor** vyhladí zvlnění, dále stabilizátor

### Výpočet předřadného rezistoru LED
LED nemá sama žádné omezení proudu – nad prahovým napětím by proud vyskočil a LED shořela. Rezistor v sérii „spotřebuje“ přebytečné napětí: od napětí zdroje se odečte napětí LED a zbytek se vydělí požadovaným proudem (Ohmův zákon). Např. 5 V, červená LED 2 V, 20 mA → na rezistoru 3 V → R = 3 / 0,02 = **150 Ω**.

### Jak poznat a ověřit diodu
- Katoda je na pouzdře označena **proužkem**, u LED kratší nožičkou a seříznutým okrajem pouzdra.
- **Multimetr v režimu dioda**: v propustném směru ukáže úbytek asi 0,5–0,7 V (křemík), v závěrném směru „OL“ (nevede). Pokud vede oběma směry, je dioda proražená; pokud nevede ani jedním, je přerušená.

## Dioda v praxi – kde ji najdeme
- **Zdroj PC a nabíječka** – usměrňovací můstek na vstupu, Schottkyho diody na výstupu.
- **Ochrana proti přepólování** – dioda v sérii s napájením zabrání zničení obvodu při obráceném zapojení baterie.
- **Nulová dioda** u cívky relé nebo motoru – svede napěťovou špičku při vypnutí (cívka se brání náhlé změně proudu a na okamžik vytvoří napětí desítek až stovek voltů, které by zničilo tranzistor).
- **LED** – indikace stavu (síťová karta, switch), podsvícení displejů, osvětlení; má vysokou účinnost a dlouhou životnost.
- **Fotodioda** – přijímač v optickém vlákně, dálkové ovládání, snímač v optické myši.
- **Laserová dioda** – optické vysílače SFP modulů, čtečky čárových kódů, mechaniky DVD/Blu-ray.

## Transil (TVS dioda)
- **Transient Voltage Suppressor** – speciální lavinová dioda pro **ochranu proti přepětí**
- Zapojuje se **paralelně** k chráněnému obvodu (v závěrném směru)
- Při překročení napětí se velmi rychle (katalogově **< 1 ns**) otevře a přepětí svede, krátkodobě zvládne velký špičkový výkon
- **Jednosměrný** (DC obvody) a **obousměrný** (AC, datové linky)
- Použití: ochrana vstupů proti **ESD** (*elektrostatický výboj* – jiskra z prstu nabitého člověka má tisíce voltů) u USB a Ethernetu, napájení, automotive, průmysl

> **Analogie:** transil je jako přepadový jez na řece. Za normálního stavu jím nic neteče, ale když hladina (napětí) vystoupí nad hranu, přebytečná voda odteče bokem a chráněné město za ním zůstane v suchu.
- Srovnání ochran viz tabulka níže: **varistor** (pomalejší, větší energie, síť 230 V), **bleskojistka** (výboj v plynu), transil (nejrychlejší)

## Optočlen
![Optočlen: LED a fototranzistor v jednom pouzdře](img/spi/02-opto.svg)
: Vlevo je vstupní obvod: zdroj napětí vi, spínač S1, rezistor R1 a LED **D1**. Vpravo výstupní obvod: fototranzistor **Q1** s rezistorem R2 a napájením Vcc, výstup je vo. Obě části spojuje jen světlo (šipky v obdélníku), elektricky jsou oddělené. Po sepnutí S1 se rozsvítí LED, fototranzistor sepne a výstup vo klesne k nule.

- **LED** (vysílač) a **fototranzistor / fotodioda / fototriak** (přijímač) v jednom pouzdře
- Signál se přenáší **světlem** → **galvanické oddělení** obvodů: mezi vstupem a výstupem není žádné vodivé spojení, takže přepětí, zkrat nebo rušení z jedné strany se nedostane na druhou (izolační napětí jednotky kV)

> **Analogie:** optočlen je jako dva lidé za skleněnou stěnou, kteří si dávají znamení baterkou. Informace projde, ale elektřina (ani blesk) přes sklo neprojde.
- Typy výstupu: **fototranzistor** (běžný, PC817), fotodarlington, **fototriak** (spínání AC zátěže), logický výstup
- Použití:
  - oddělení **řídicí logiky (mikrořadič) od výkonové části**
  - **vstupy PLC** (24 V signály z průmyslu)
  - zpětná vazba ve **spínaných zdrojích**
  - ochrana před rušením a zemními smyčkami
- Parametr **CTR** (*Current Transfer Ratio*) – poměr výstupního a vstupního proudu v procentech; CTR 100 % znamená, že 10 mA do LED dovolí na výstupu sepnout 10 mA
- **Zemní smyčka** – když jsou dvě zařízení uzemněná v různých místech, mezi jejich zeměmi teče nežádoucí proud a ruší signál; galvanické oddělení ji přeruší

## Srovnání ochran proti přepětí
| Ochrana | Rychlost | Energie | Typické použití | Nevýhoda |
|---|---|---|---|---|
| **Transil (TVS)** | < 1 ns | malá až střední | datové linky, USB, Ethernet, napájení elektroniky | nesvede velký výboj blesku |
| **Varistor** | nanosekundy | velká | přepěťové ochrany v zásuvkových lištách, zdroje 230 V | stárne, po velkých přepětích degraduje |
| **Bleskojistka (plynová)** | mikrosekundy | velmi velká | vstupy telefonních a datových vedení, antény | pomalá, po zapálení drží výboj |
| **Zenerova dioda** | rychlá | malá | stabilizace a omezení napětí na signálu | malý výkon |

V praxi se ochrany **kombinují kaskádově** – hrubou ochranu (bleskojistka, varistor) doplní jemná ochrana (transil) přímo u citlivé součástky.

## Schematické značky diod a tranzistorů
Ve schématech se součástky kreslí značkami. U diod je vlevo **anoda (A)**, vpravo **katoda (K)** a trojúhelník ukazuje směr, kterým teče proud. U tranzistorů šipka na emitoru (u MOSFETu na substrátu) ukazuje směr proudu přes PN přechod – podle ní se pozná **NPN / PNP** nebo **kanál N / P**. Tranzistory podrobně rozebírá SPI 3.

| Součástka | Značka | Čím se značka liší |
|---|---|---|
| **Usměrňovací dioda** | ![Usměrňovací dioda](img/spi/02-zn-dioda.svg) | základní značka: trojúhelník (anoda) a čárka (katoda) |
| **Zenerova dioda** | ![Zenerova dioda](img/spi/02-zn-zener.svg) | čárka katody má zalomené konce (tvar písmene Z) |
| **Schottkyho dioda** | ![Schottkyho dioda](img/spi/02-zn-schottky.svg) | čárka katody má konce stočené do tvaru písmene S |
| **LED** | ![LED](img/spi/02-zn-led.svg) | dvě šipky **ven** – dioda světlo vyzařuje |
| **Fotodioda** | ![Fotodioda](img/spi/02-zn-foto.svg) | dvě šipky **dovnitř** – dioda světlo přijímá |
| **Varikap** | ![Varikap](img/spi/02-zn-varikap.svg) | za katodou je druhá deska jako u kondenzátoru |
| **Transil (obousměrný)** | ![Transil obousměrný](img/spi/02-zn-transil.svg) | dva protilehlé trojúhelníky se zalomenou čárkou – omezuje přepětí obou polarit |
| **Tranzistor NPN** | ![Bipolární tranzistor NPN](img/spi/02-zn-npn.svg) | báze (B), kolektor (C), emitor (E); šipka na emitoru míří **ven** |
| **Tranzistor PNP** | ![Bipolární tranzistor PNP](img/spi/02-zn-pnp.svg) | šipka na emitoru míří **dovnitř** k bázi |
| **Fototranzistor** | ![Fototranzistor](img/spi/02-zn-fototranzistor.svg) | NPN bez vývodu báze, místo proudu báze ho otevírá světlo (šipky dovnitř) |
| **MOSFET s kanálem N** | ![MOSFET s kanálem N](img/spi/02-zn-nmos.svg) | gate (G) je oddělený od kanálu mezerou (izolant), přerušovaný kanál = obohacovací typ; šipka **dovnitř** |
| **MOSFET s kanálem P** | ![MOSFET s kanálem P](img/spi/02-zn-pmos.svg) | stejná značka, šipka míří **ven** |
| **IGBT** | ![IGBT](img/spi/02-zn-igbt.svg) | vstup jako MOSFET (izolovaný gate), výstup jako bipolární tranzistor (kolektor a emitor) |

## Výhody a nevýhody polovodičových součástek
- **Výhody:** malé rozměry, nízká cena, žádné pohyblivé části, dlouhá životnost, rychlost, malá spotřeba (LED proti žárovce).
- **Nevýhody:** citlivost na **teplotu** a **přepětí/ESD**, omezené závěrné napětí, nutnost chlazení u výkonových součástek, úbytek napětí v propustném směru (ztráty).

## Souvislosti s dalšími tématy
- **Napájecí zdroje (SPI 14)** – usměrňovací můstek, Schottkyho diody, optočlen ve zpětné vazbě.
- **Spínací součástky (SPI 3)** – tranzistor a tyristor jsou vlastně více PN přechodů za sebou.
- **Výstupy PLC (SPI 10)** – optočleny na vstupech a výstupech, nulové diody u cívek.
- **Optické sítě (PSS)** – laserová dioda vysílá, fotodioda přijímá signál ve vlákně.

## Shrnutí značek a vlastností
| Součástka | Zapojení | Klíčový parametr |
|---|---|---|
| Usměrňovací dioda | propustný směr | max. proud, závěrné napětí |
| Zenerova dioda | závěrný směr | Zenerovo napětí UZ |
| LED | propustný směr + rezistor | proud, napětí, barva |
| Transil | paralelně, závěrný směr | průrazné napětí, špičkový výkon |
| Optočlen | LED na vstupu, tranzistor na výstupu | izolační napětí, CTR |
`
    },
    {
      n: 3,
      title: "Polovodičové spínací součástky",
      body: `
> **Shrnutí:** **Polovodičové spínací součástky** zapínají a vypínají proud bez pohyblivých částí – rychle, tiše a bez opotřebení. Patří sem **bipolární tranzistor (BJT), unipolární tranzistor (MOSFET), IGBT, tyristor, triak a diak**. Používají se k řízení motorů, relé, LED, ve spínaných zdrojích, měničích a výstupech PLC.

## Proč spínat polovodiči
- Mechanický spínač nebo relé má **pohyblivé kontakty** – opotřebuje se, jiskří, je pomalé (spíná nejvýš desetkrát za sekundu) a hlučné.
- Polovodičový spínač nemá pohyblivé části, sepne za **mikrosekundy až nanosekundy**, vydrží miliardy sepnutí a dá se řídit přímo z mikrořadiče.
- Díky rychlosti umožňuje **PWM** (pulzní šířkovou modulaci) – rychlým zapínáním a vypínáním plynule řídíme jas LED, otáčky motoru nebo výstupní napětí zdroje.
- Tranzistor je také **zesilovač** (malý proud nebo napětí řídí velký), ale v této otázce nás zajímá hlavně jako spínač.

> **Analogie PWM:** když se světlo v místnosti zapíná a vypíná tak rychle, že to oko nepostřehne, a je zapnuté jen čtvrtinu času, vnímáme ho jako čtvrtinový jas. Poměr doby zapnutí k celé periodě se nazývá **střída** (duty cycle).

## Tranzistor jako spínač
Tranzistor pracuje ve dvou krajních stavech:
- **Rozepnuto (cut-off, nevodivý stav)** – neprotéká proud
- **Sepnuto** (u BJT **saturace**, u MOSFETu **odporová oblast**) – minimální úbytek napětí, prochází plný proud

Spínač má malé ztráty, protože buď neteče proud, nebo je na něm malé napětí. Největší ztráty vznikají **při přepínání** → důležitá je rychlost.

## Bipolární tranzistor (BJT)
- Tři vrstvy: **NPN** nebo **PNP**; elektrody **báze (B), kolektor (C), emitor (E)**
- **Řízen proudem** báze: proud kolektoru je **β-krát** větší než proud báze (**proudový zesilovací činitel β**, v katalogu h21E, bývá 50–500). Např. při β = 100 stačí 1 mA do báze, aby mohlo téct 100 mA zátěží.
- NPN sepne, když do báze teče proud (UBE ≈ 0,7 V)
- **Saturace** = tranzistor je „otevřený naplno“, další zvětšení proudu báze už nic nezmění; na tranzistoru zůstane jen malé napětí UCE ≈ 0,1–0,3 V
- **Darlingtonovo zapojení** – dva tranzistory za sebou, první řídí druhý, zesílení se násobí (ULN2003 – obvod se 7 Darlingtony pro relé a krokové motory)

### Příklad – spínání relé z mikrořadiče
- Výstup MCU přes **rezistor do báze** (např. 1 kΩ) → NPN tranzistor spíná cívku relé proti zemi
- Paralelně k cívce **ochranná (nulová) dioda** – svede napěťovou špičku vzniklou při vypnutí indukční zátěže

- Princip: malý proud tekoucí do báze „otevře“ cestu pro mnohem větší proud z kolektoru do emitoru – jako malý ventil, který ovládá velké potrubí.
- Rozdíl NPN a PNP: NPN spíná zátěž **proti zemi** (mínus), PNP **proti napájení** (plus). V praxi se častěji používá NPN.

## Unipolární tranzistor – MOSFET
![Struktura MOSFET s kanálem N](img/spi/03-mosfet.svg)
: Řez tranzistorem MOSFET s kanálem N. Vývody: **Gate (G)** = hradlo, **Source (S)** = emitor/zdroj, **Drain (D)** = kolektor/odtok. Šedá oblast p je substrát (substrate), světlé oblasti n jsou dotované oblasti (n-doped region) pod source a drain. Hradlo je od polovodiče oddělené tenkou izolací z oxidu křemičitého (Silicon di Oxide Insulation). Kladné napětí na hradle vytvoří mezi oblastmi n vodivý **kanál n** (n-channel) a tranzistor sepne. Metal contacts = kovové kontakty.

- Elektrody **gate (G), drain (D), source (S)**; kanál **N** nebo **P**
- MOSFET = *Metal-Oxide-Semiconductor Field-Effect Transistor* – tranzistor řízený elektrickým polem; „unipolární“, protože proud vedou jen jedny nosiče (elektrony u kanálu N)
- **Řízen napětím** na gate – gate je izolovaný, v ustáleném stavu **neodebírá proud**
- Parametry: **UGS(th)** – prahové napětí mezi gate a source, od kterého tranzistor začne vést; **RDS(on)** – odpor v sepnutém stavu (miliohmy; čím menší, tím méně tepla); max. UDS (napětí) a ID (proud)
- **Logic-level MOSFET** – plně sepne už při 3,3–5 V z mikrořadiče
- Rychlé spínání (stovky kHz) → **spínané zdroje, DC/DC měniče, PWM řízení motorů a LED**
- Na čipech (**CMOS** – dvojice MOSFETů s kanálem N a P, vždy jeden sepnutý a druhý rozepnutý) tvoří MOSFETy veškerou číslicovou logiku
- Citlivý na **statickou elektřinu (ESD)**

### MOSFET vs. BJT v praxi
- MOSFET potřebuje k sepnutí jen **napětí** – řízení téměř nespotřebovává energii, ale gate se chová jako malý kondenzátor, který se musí při rychlém spínání rychle nabít a vybít (proto budiče).
- V sepnutém stavu má MOSFET jen malý odpor (miliohmy), takže se při velkých proudech hřeje méně než BJT.
- Příklad: řízení LED pásku 12 V z Arduina – výstup přes rezistor na gate **logic-level N-MOSFETu**, pásek spínán proti zemi, jas řízen PWM.

## IGBT
- **Insulated Gate Bipolar Transistor** – kombinace: řízení napětím jako MOSFET + výkon a nízké ztráty při vysokém napětí jako BJT
- Elektrody: gate, kolektor, emitor
- Napětí stovky V až kV, proudy stovky A, frekvence spínání do desítek kHz (pomalejší než MOSFET, ale při vysokém napětí účinnější)
- Použití: **frekvenční měniče**, střídače fotovoltaiky, elektromobily, indukční vaření, svářečky

## Tyristor (SCR)
![Sovětský triak КУ208 v pouzdře výkonového tyristoru](img/spi/03-ku208.jpg)
: Sovětský triak (symetrický tyristor) КУ208Б, označený azbukou, ve šroubovacím kovovém pouzdře – stejné pouzdro mají výkonové tyristory. Závit dole slouží k přišroubování na chladič a zároveň je to vývod jedné hlavní elektrody (u tyristoru anoda), nahoře je druhá hlavní elektroda (u tyristoru katoda) a řídicí elektroda (gate). Používal se ve stmívačích, regulátorech otáček a spínačích střídavého proudu.

- Čtyřvrstvá struktura **PNPN**, elektrody **anoda, katoda, řídicí elektroda (gate)**
- Sepne se **impulzem do gate** a pak **zůstává sepnutý**, dokud proud neklesne pod **přídržný proud** (nejmenší proud, při kterém tyristor ještě drží) – gate ho umí jen zapnout, ne vypnout

> **Analogie:** tyristor je jako past na myši. Stačí malý dotek (impulz do gate) a past sklapne. Sama se už neotevře – musí se „natáhnout“ znovu, tj. přerušit proud.
- Ve střídavém obvodu se sám vypne při průchodu nulou
- Vede jen **jedním směrem**
- Použití: řízené usměrňovače, regulace výkonu, ochrany (**crowbar** – při přepětí tyristor zkratuje napájení a tím přepálí pojistku, aby chráněná elektronika přežila)

## Triak a diak
- **Triak** – obousměrný tyristor, vede v **obou půlvlnách** → spínání a regulace **střídavé** zátěže
  - **Fázová regulace** – sepnutí v určitém okamžiku každé půlvlny (fázový úhel); čím později sepne, tím menší část půlvlny projde → stmívače, regulace otáček vrtačky, topení
  - Elektrody: A1 (MT1), A2 (MT2), gate
- **Diak** – obousměrná dioda bez řídicí elektrody, sepne po dosažení průrazného napětí (~30 V); používá se ke **spouštění triaku**
- **Polovodičové relé (SSR**, *Solid State Relay*) – optotriak + triak v pouzdře, často se spínáním v nule (zero-cross; existují i varianty s okamžitým spínáním a DC SSR s MOSFETy), bez jisker a opotřebení

### Příklad – stmívač žárovky
Triak je zapojen v sérii se žárovkou na 230 V. Potenciometr s kondenzátorem určuje, jak dlouho po začátku každé půlvlny se nabíjí kondenzátor, až diak „prorazí“ a pošle impulz do gate triaku. Čím později triak sepne, tím menší část půlvlny projde do žárovky a tím méně svítí. Stejný princip se používá k regulaci otáček vrtačky nebo vysavače.

### Historie spínání
- **Relé** (19. století) – první elektricky ovládaný spínač, telegrafy a telefonní ústředny.
- **Elektronky** (1. pol. 20. století) – první elektronické spínače, velké, horké, krátká životnost.
- **Tranzistor** (1947) a **tyristor** (1957) – nástup polovodičů, výkonová elektronika.
- **MOSFET** (60. léta) – základ integrovaných obvodů CMOS, dnes miliardy tranzistorů v jednom čipu.
- **IGBT** (80. léta) – umožnil efektivní frekvenční měniče a později elektromobily.
- Současnost – **SiC a GaN tranzistory** spínají rychleji a s menšími ztrátami (malé výkonné USB-C nabíječky).

## Srovnání spínacích součástek
| Součástka | Řízení | Proud | Vypnutí | Typické použití |
|---|---|---|---|---|
| **BJT** | proudem báze | DC, jeden směr | odebrání proudu báze | malé zátěže, relé, LED |
| **MOSFET** | napětím gate | DC, jeden směr | napětí gate pod prah | spínané zdroje, PWM, nízká napětí |
| **IGBT** | napětím gate | DC, velké výkony | napětí gate | měniče, pohony, vysoká napětí |
| **Tyristor** | impulz do gate | jeden směr | pokles proudu (průchod nulou) | řízené usměrňovače |
| **Triak** | impulz do gate | **AC, oba směry** | průchod nulou | stmívače, regulace AC |
| **Relé** (pro srovnání) | cívka | AC i DC | mechanicky | galvanické oddělení, malá frekvence spínání |

## Ochrany a chlazení
- Ztrátový výkon se mění na teplo → **chladič**, teplovodivá pasta, kontrola, že vnitřní teplota čipu (teplota přechodu, obvykle max. 150–175 °C) nepřekročí katalogovou hodnotu
- **Nulová dioda** u indukčních zátěží (cívky, motory)
- **RC člen (snubber)** – rezistor a kondenzátor v sérii paralelně ke spínači, který tlumí napěťové špičky a rychlé změny napětí u triaků a relé; **transil / varistor** proti přepětí
- **Budiče (drivery) gate** – obvody, které dodají velký krátký proud pro rychlé nabití a vybití gate MOSFET/IGBT (mikrořadič by to sám nezvládl)
- Galvanické oddělení řízení – **optočlen**

## Výhody polovodičových spínačů oproti relé
Bez opotřebení, **vysoká frekvence spínání** (PWM), tichý chod, malé rozměry, bez jiskření. Nevýhody: úbytek napětí a ztráty, potřeba chlazení, citlivost na přepětí, chybí galvanické oddělení (kromě SSR s optočlenem).

## Kde se se spínacími součástkami setkáme v IT
- **VRM na základní desce** – MOSFETy rychle spínají a z 12 V vyrábějí asi 1 V pro procesor, desítky až stovky ampér; mají vlastní chladiče.
- **Spínaný zdroj PC** – MOSFETy na primární straně spínají síťové napětí desítky kHz.
- **UPS** – střídač z MOSFETů nebo IGBT vyrábí 230 V z akumulátoru.
- **PoE switch** – MOSFETy zapínají napájení jednotlivých portů.
- **Výstupy PLC** – tranzistorové (rychlé, DC), triakové (AC) nebo reléové.

## Typické chyby při návrhu spínače
- **Chybí rezistor v bázi** – tranzistor nebo výstup mikrořadiče se zničí nadměrným proudem.
- **Obyčejný MOSFET buzený 3,3 V** – nesepne úplně, má velký odpor a přehřeje se; řešení: logic-level MOSFET nebo budič.
- **Plovoucí gate** – bez **pull-down rezistoru** (rezistor z gate na zem, který drží gate v nule, dokud ho mikrořadič aktivně neřídí) se MOSFET při startu mikrořadiče náhodně spíná.
- **Chybí nulová dioda** u relé nebo motoru – napěťová špička zničí tranzistor.
- **Podhodnocené chlazení** – součástka projde zkouškou na stole, ale po hodině v krabičce se přehřeje.
- **Triak pro DC zátěž** – v obvodu stejnosměrného proudu se triak sám nevypne (chybí průchod nulou).

## Postup výběru spínací součástky
1. **Jaký proud a napětí** – AC nebo DC, jak velké, jaký typ zátěže (odporová, indukční, kapacitní).
2. **Jak často se spíná** – občas (relé), rychle s PWM (MOSFET), velké výkony (IGBT).
3. **Čím se řídí** – logika 3,3/5 V, 24 V z PLC, nutnost galvanického oddělení (optočlen, SSR).
4. **Ochrany a chlazení** – nulová dioda, snubber, transil, chladič, pojistka.
5. **Cena a dostupnost** – běžné typy (BC547, IRLZ44N, BT136) jsou levné a dobře dokumentované.

## Souvislosti
- **Diody (SPI 2)** – tyristor a tranzistor jsou složené z PN přechodů.
- **Výstupy PLC a MCU (SPI 10)** – tranzistorové, reléové a triakové výstupy.
- **Elektrické pohony (SPI 7)** – H-můstek z MOSFETů, frekvenční měnič z IGBT.
- **Napájecí zdroje (SPI 14)** – spínaný zdroj je postaven na rychlém spínání MOSFETů.
`
    },
    {
      n: 4,
      title: "Číslicová technika",
      body: `
> **Shrnutí:** **Číslicová (digitální) technika** pracuje se dvěma logickými úrovněmi **0 a 1**. Čísla se zapisují v různých **číselných soustavách** (dvojková, šestnáctková), logické vztahy popisuje **Booleova algebra** a realizují je **logická hradla**. Obvody dělíme na **kombinační** (výstup závisí jen na vstupech) a **sekvenční** (výstup závisí i na předchozím stavu – mají paměť).

## Analogový vs. číslicový signál
- **Analogový** – spojitý, libovolná hodnota (mikrofon, teplota)
- **Číslicový** – jen několik přesně rozlišených (diskrétních) úrovní; v logice **L** (*Low*) **= 0** a **H** (*High*) **= 1** (např. TTL: 0–0,8 V = 0, 2–5 V = 1)

> **Analogie:** analogový signál je jako rampa – lze stát v libovolné výšce. Číslicový je jako schodiště – stojí se jen na schodech, nikdy mezi nimi. **Bit** je nejmenší jednotka informace – jedna 0 nebo 1.
- Výhody digitálu: odolnost proti šumu, snadné ukládání, zpracování počítačem, kopírování bez ztráty
- Převod: **A/D převodník** (analog → číslo; **vzorkování** = měření hodnoty v pravidelných okamžicích, např. 44 100× za sekundu u zvuku CD; **kvantování** = zaokrouhlení naměřené hodnoty na nejbližší dostupný „schod“) a **D/A převodník** (číslo → napětí, např. ve zvukové kartě)

### Proč počítače používají dvojkovou soustavu
Dvě úrovně se elektronicky rozliší nejsnáze a nejspolehlivěji – tranzistor je buď sepnutý, nebo rozepnutý. I když se napětí kvůli rušení trochu změní, stále je jasné, jestli jde o 0 nebo 1. Kdyby obvod musel rozlišovat deset úrovní, byl by mnohem citlivější na rušení a dražší.

## Číselné soustavy
| Desítková | Dvojková | Osmičková | Šestnáctková |
|---|---|---|---|
| 0 | 0000 | 0 | 0 |
| 5 | 0101 | 5 | 5 |
| 9 | 1001 | 11 | 9 |
| 10 | 1010 | 12 | A |
| 15 | 1111 | 17 | F |
| 16 | 1 0000 | 20 | 10 |
| 255 | 1111 1111 | 377 | FF |

### Převody
Každá soustava má **základ** (2, 8, 10, 16) a každá pozice číslice má **váhu** – mocninu základu. V desítkové soustavě jsou váhy 1, 10, 100…, ve dvojkové 1, 2, 4, 8, 16, 32… Šestnáctková soustava potřebuje 16 číslic, proto po 9 následují písmena A (10) až F (15). Používá se jako zkrácený zápis dvojkových čísel – MAC adresy, IPv6, barvy v HTML (#FF0000).

- **Desítková → dvojková:** opakované dělení 2, zbytky odspodu. 13 = 1101 (13 : 2 = 6 z. 1, 6 : 2 = 3 z. 0, 3 : 2 = 1 z. 1, 1 : 2 = 0 z. 1)
- **Dvojková → desítková:** součet vah. 1101 = 8 + 4 + 0 + 1 = **13**
- **Dvojková ↔ šestnáctková:** po čtveřicích bitů (nibble). 1010 1111 = **AF**
- **Dvojková ↔ osmičková:** po trojicích bitů

### Kódy
- **BCD** – každá desítková číslice samostatně ve 4 bitech (59 = 0101 1001), displeje, hodiny
- **Grayův kód** – sousední hodnoty se liší jen v **jednom bitu** → snímače polohy (enkodéry)
- **ASCII, Unicode (UTF-8)** – kódování znaků
- **Dvojkový doplněk** – způsob zápisu záporných čísel (všechny bity se obrátí a přičte se 1; nejvyšší bit pak znamená znaménko); 8 bitů = −128 až 127
- Jednotky: **bit, bajt (8 b)**, kB/KiB (1000 vs. 1024)
- **Kód** obecně = dohoda, jak se informace zapíše pomocí bitů; stejná čtveřice bitů může v různých kódech znamenat něco jiného

## Logické funkce a hradla
![Schematické značky logických hradel](img/spi/04-hradla.png)
: Tabulka značek ve třech normách. Sloupce: BUF (opakovač), INV (NOT, invertor), AND, NAND, OR, NOR, XOR, XNOR. **Horní řádek – IEC** (obdélníky se symbolem uvnitř: &, ≥1, =1), **prostřední – US** (ANSI, tvarované značky), **dolní – DE** (stará německá norma DIN). Kroužek na výstupu vždy znamená negaci – NAND je AND s kroužkem. V Česku se ve škole používají hlavně IEC a US značky.

| Funkce | Zápis | Popis | Výstup 1, když |
|---|---|---|---|
| **NOT** (negace) | Y = ¬A, A̅ | invertor | A = 0 |
| **AND** (součin) | Y = A · B | „i“ | **všechny** vstupy = 1 |
| **OR** (součet) | Y = A + B | „nebo“ | **aspoň jeden** vstup = 1 |
| **NAND** | Y = ¬(A · B) | negovaný AND | aspoň jeden vstup = 0 |
| **NOR** | Y = ¬(A + B) | negovaný OR | všechny vstupy = 0 |
| **XOR** | Y = A ⊕ B | exkluzivní OR | vstupy jsou **různé** |
| **XNOR** | Y = ¬(A ⊕ B) | ekvivalence | vstupy jsou **stejné** |

### Pravdivostní tabulka
| A | B | AND | OR | XOR | NAND | NOR |
|---|---|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 | 1 | 1 |
| 0 | 1 | 0 | 1 | 1 | 1 | 0 |
| 1 | 0 | 0 | 1 | 1 | 1 | 0 |
| 1 | 1 | 1 | 1 | 0 | 0 | 0 |

**Pravdivostní tabulka** vypisuje pro všechny kombinace vstupů, jaký bude výstup. Při n vstupech má 2ⁿ řádků.

**NAND a NOR jsou univerzální** – z každého z nich lze sestavit libovolnou logickou funkci. Proto se v čipech a dříve v paměťových obvodech používají nejčastěji – stačí vyrábět jeden typ hradla.

> **Analogie:** AND je jako dva vypínače zapojené **za sebou** – žárovka svítí, jen když jsou sepnuté oba. OR jsou dva vypínače **vedle sebe** – stačí jeden. XOR je schodišťový vypínač – stav se změní, kdykoli kdokoli přepne.

## Booleova algebra
Algebra pro počítání s hodnotami 0 a 1. Pomocí jejích pravidel lze logický výraz **zjednodušit**, a ušetřit tak hradla.
- Základní pravidla jsou intuitivní: něco **AND 0** je vždy 0, něco **OR 1** je vždy 1, dvojitá negace se ruší.
- **De Morganovy zákony** – nejdůležitější pravidlo pro maturitu: negace součinu je součet negací a naopak. **¬(A · B) = ¬A + ¬B**, **¬(A + B) = ¬A · ¬B**. Prakticky: hradlo NAND se chová jako OR s negovanými vstupy – proto z NAND lze složit cokoli.
- Logickou funkci lze zadat **slovně**, **pravdivostní tabulkou**, **výrazem** nebo **schématem z hradel** – všechny čtyři popisy jsou rovnocenné.

### Příklad – od zadání k obvodu
Zadání: alarm se rozezní (Y = 1), když je systém **zapnutý (A)** a zároveň jsou otevřené **dveře (B) nebo okno (C)**.
- Výraz: **Y = A · (B + C)** → jedno hradlo OR a jedno AND.
- Tabulka má 8 řádků (3 vstupy = 2³ kombinací), jednička je ve 3 z nich.

### Minimalizace
**Minimalizace** = nalezení co nejjednoduššího zápisu stejné funkce. **Karnaughova mapa** – tabulka, kde se sousední buňky liší v jedné proměnné. Sdružováním jedniček do skupin (1, 2, 4, 8) získáme nejjednodušší výraz → méně hradel, levnější a rychlejší obvod.

## Kombinační obvody
![Polosčítačka z hradel XOR a AND](img/spi/04-scitacka.svg)
: Vstupy **A** a **B** jsou dva sčítané bity. Horní hradlo **XOR** dává součet **S** (Sum) – 1 jen tehdy, když je jedna ze vstupních hodnot 1. Dolní hradlo **AND** dává přenos **C** (Carry) do vyššího řádu – 1, když jsou oba vstupy 1. Příklad: 1 + 1 = S 0, C 1, tedy dvojkově 10.

Výstup závisí **jen na aktuálních vstupech**.
| Obvod | Funkce |
|---|---|
| **Kodér** | z aktivního vstupu vytvoří binární kód (klávesnice) |
| **Dekodér** | z binárního kódu aktivuje jeden výstup (výběr paměti, BCD → 7segment) |
| **Multiplexer (MUX)** | podle adresy vybere jeden z více vstupů na výstup (jako přepínač vstupu u televize) |
| **Demultiplexer** | jeden vstup rozešle na vybraný výstup |
| **Sčítačka** | poloviční (XOR + AND), úplná (počítá i s přenosem z nižšího řádu – jako „jedna dál“ při písemném sčítání), základ **ALU** (aritmeticko-logická jednotka procesoru) |
| **Komparátor** | porovná dvě čísla (=, <, >) |

## Sekvenční obvody
Výstup závisí na vstupech **i na vnitřním stavu** (paměti); obvykle řízeny **hodinovým signálem** – pravidelnými impulzy (takt), podle kterých se všechny klopné obvody přepínají najednou. Frekvence hodin u procesoru (např. 4 GHz) udává, kolikrát za sekundu se tak stane.

**Klopný obvod** (*flip-flop*) je nejjednodušší paměť – uchová 1 bit, dokud ho něco nezmění.

### Klopné obvody
| Klopný obvod | Vlastnost |
|---|---|
| **RS** | Set = nastav 1, Reset = nuluj; zakázaný stav S = R = 1 |
| **D** | při hodinovém impulzu uloží vstup D – **základ registrů a pamětí** |
| **JK** | jako RS, ale J = K = 1 → překlopení (negace) |
| **T** | při T = 1 se s každým impulzem překlopí → dělička frekvence 2 |

Klopné obvody: **bistabilní** (dva stabilní stavy – paměť 1 bitu), **monostabilní** (jeden stabilní stav; po spuštění vydá impulz dané délky a vrátí se – např. časové spínání světla na chodbě), **astabilní** (žádný stabilní stav, stále se překlápí – generátor obdélníkového signálu, např. obvod 555).

### Registry a čítače
- **Registr** – skupina klopných obvodů D, uchovává slovo (8, 16, 32 bitů); **posuvný registr** – převod sériový ↔ paralelní (74HC595)
- **Čítač** – počítá impulzy; asynchronní (každý klopný obvod spouští až ten předchozí – jednodušší, pomalejší) / synchronní (všechny na společných hodinách), nahoru / dolů, modulo N (počítá do N−1 a začne znovu, např. dekadický 0–9)

### Příklad – jak funguje čítač
Čítač ze tří klopných obvodů T: první se překlopí s každým hodinovým impulzem, druhý s každým druhým, třetí s každým čtvrtým. Výstupy pak postupně ukazují 000, 001, 010, 011 … 111 a znovu 000 – obvod počítá impulzy od 0 do 7. Takové čítače se používají v hodinách, časovačích, děličkách frekvence a v procesoru (čítač instrukcí).

## Logické úrovně a jejich problémy
- **Zakázané pásmo** – napětí mezi úrovní 0 a 1 (u TTL 0,8–2 V) obvod nemusí vyhodnotit správně, proto se signály drží blízko krajních hodnot.
- **Rozdílná napětí** – mikrořadič 3,3 V a modul 5 V nelze vždy spojit přímo; používá se **převodník úrovní** (level shifter).
- **Plovoucí vstup** – nepřipojený vstup CMOS „chytá“ rušení a náhodně se mění; řeší se **pull-up / pull-down rezistorem**.
- **Zákmity tlačítka** – mechanický kontakt při stisku několikrát odskočí, obvod napočítá víc stisků; řešení **debouncing** (RC člen, klopný obvod, softwarově).
- **Zpoždění hradel** – každé hradlo reaguje s malým zpožděním, proto mají rychlé obvody **hodinový signál** a výsledek se čte až po ustálení.

## Realizace
- Logické řady **TTL (74xx**, *Transistor-Transistor Logic* z bipolárních tranzistorů) a **CMOS (74HC, 4000**, z MOSFETů) – CMOS má minimální klidovou spotřebu, proto se dnes používá téměř výhradně
- **Programovatelné obvody: PLD, CPLD, FPGA** – čipy obsahující tisíce až miliony hradel, jejichž propojení se nastaví programem; obvod se popisuje v jazycích **VHDL, Verilog** (nepíše se postup, ale „jak je obvod zapojen“). Využití: prototypy procesorů, zpracování signálu, síťové karty
- **Mikroprocesory a mikrořadiče** – logika řízená programem

## Kde se číslicová technika uplatní v IT
- **Procesor** – ALU je složitý kombinační obvod (sčítačky, komparátory), registry a čítač instrukcí jsou sekvenční obvody.
- **Paměti** – SRAM (cache) je tvořena klopnými obvody, adresu vybírá dekodér.
- **Síťové prvky** – maska podsítě a IP adresa se porovnávají operací **AND** (výpočet adresy sítě), kontrolní součty využívají XOR.
- **Šifrování** – operace XOR je základem mnoha šifer.
- **Oprávnění v Linuxu** (rwx) a příznaky v programech jsou bitové masky.

## Kombinační × sekvenční – srovnání
| Vlastnost | Kombinační | Sekvenční |
|---|---|---|
| Paměť | nemá | má (klopné obvody) |
| Výstup závisí na | aktuálních vstupech | vstupech i předchozím stavu |
| Hodinový signál | není potřeba | obvykle ano (synchronní) |
| Popis | pravdivostní tabulka | tabulka přechodů, stavový diagram |
| Příklady | sčítačka, dekodér, MUX | registr, čítač, paměť, stavový automat |

## Historie číslicové techniky
- **1847** – George Boole formuluje logickou algebru, 1938 ji Claude Shannon aplikuje na reléové obvody.
- **40. léta** – reléové a elektronkové počítače (Z3, ENIAC).
- **60. léta** – integrované obvody řady **TTL 74xx**, později CMOS.
- **1971** – první mikroprocesor Intel 4004 (2 300 tranzistorů); dnešní procesory mají desítky miliard tranzistorů.

## Typické chyby u zkoušky
- Záměna **OR a XOR** – OR dává 1 i při dvou jedničkách, XOR ne.
- Při převodu do dvojkové soustavy se **zbytky čtou odspodu**.
- Šestnáctková číslice odpovídá **přesně 4 bitům**, osmičková 3 bitům.
- Kilobajt (1000 B) a kibibajt (1024 B) – proto má „1 TB“ disk ve Windows asi 931 GB.
`
    },
    {
      n: 5,
      title: "Průmyslová automatizace",
      body: `
> **Shrnutí:** **Průmyslová automatizace** nahrazuje lidskou práci při řízení strojů a procesů řídicími systémy. Systém čte stav procesu ze **snímačů**, řídicí jednotka (nejčastěji **PLC**) vyhodnotí program a ovládá **akční členy** (motory, ventily). Automatizace je hierarchická – od snímačů přes PLC a **SCADA** až po podnikové systémy (MES, ERP) – a propojuje se průmyslovými sběrnicemi.

## Cíle automatizace
- Vyšší **produktivita** a **stálá kvalita** výroby
- **Bezpečnost** – stroje dělají nebezpečnou práci
- Nižší náklady na obsluhu, úspora energie a materiálu
- Sběr dat o výrobě, sledovatelnost (traceability)
- Nevýhody: vysoké počáteční investice, potřeba kvalifikované údržby, závislost na technice

### Příklad – automatizovaná plnicí linka
Linka plní lahve nápojem. **Optický snímač** zjistí, že pod plnicí hlavou stojí lahev, **PLC** zastaví dopravník (stykač motoru), otevře **elektromagnetický ventil** a podle **průtokoměru** odměří 0,5 l. Pak ventil zavře, **pneumatický válec** nasadí víčko a dopravník se rozjede. Obsluha na dotykovém **HMI panelu** vidí počet lahví, poruchy a může změnit objem. Data o výrobě jdou do **SCADA** a dál do **MES/ERP**, kde se plánuje výroba a objednává materiál. Jeden člověk tak dohlíží na linku, která naplní tisíce lahví za hodinu.

## Řízení – základní pojmy
**Proces** = to, co řídíme (ohřev vody, plnění lahví, pohyb robota). **Řídicí systém** rozhoduje, **akční člen** provádí, **snímač** měří.
- **Ovládání (otevřená smyčka)** – řídicí systém působí na proces, ale **nezná výsledek** (pračka podle času, semafor)
- **Regulace (uzavřená smyčka)** – výsledek se měří a porovnává s požadovanou hodnotou → **zpětná vazba** (termostat, tempomat) – viz SPI 12
- **Logické (binární) řízení** – zapnuto/vypnuto, sekvence kroků
- **Spojité řízení** – analogové veličiny (teplota, tlak, otáčky)

### Řídicí smyčka
~~~text
 požadavek → [Řídicí systém] → [Akční člen] → [Proces]
                    ↑                              |
                    └────────── [Snímač] ←─────────┘
~~~

## Prvky automatizovaného systému
| Prvek | Úkol | Příklady |
|---|---|---|
| **Snímače (senzory)** | měří veličiny a stavy | koncový spínač, indukční snímač, teploměr – SPI 6 |
| **Řídicí systém** | zpracuje vstupy podle programu | **PLC**, mikrořadič, průmyslové PC, DCS |
| **Akční členy (aktuátory)** | zasahují do procesu | motory, stykače, ventily, pneumatické válce – SPI 7 |
| **Rozhraní člověk–stroj (HMI)** | ovládání a vizualizace | dotykové panely, SCADA, tlačítka, signálky |
| **Komunikace** | propojení prvků | průmyslové sběrnice a Ethernet |

## PLC (Programmable Logic Controller)
![PLC Siemens SIMATIC S7-1200](img/spi/05-plc.jpg)
: Vlevo je procesorová jednotka S7-1200 (CPU 1214C), vpravo jsou k ní připojené dva rozšiřující moduly. Pod výklopnými kryty nahoře a dole jsou svorkovnice pro napájení, vstupy a výstupy, nad nimi řady LED, které ukazují stav každého vstupu a výstupu. Dole je ethernetový port PROFINET pro programování a komunikaci.

**Programovatelný logický automat** – průmyslový počítač odolný vůči prostředí (teplota, vibrace, rušení), navržený pro spolehlivý nepřetržitý provoz. Montuje se na **DIN lištu** (normalizovaná kovová lišta) do rozvaděče vedle jističů a stykačů.

> **Analogie:** PLC je „mozek“ stroje, snímače jsou jeho „smysly“ a akční členy „svaly“. Mozek nic nedělá sám – jen podle programu vyhodnocuje, co smysly hlásí, a posílá povely svalům.

### Části PLC
- **CPU** s pamětí programu a dat
- **Vstupní moduly** – digitální (24 V DC; zapnuto/vypnuto – tlačítka, koncové spínače) a analogové (0–10 V, **4–20 mA**; spojitá hodnota – teplota, tlak)
- **Výstupní moduly** – reléové, tranzistorové, analogové – SPI 10
- Napájecí zdroj (**24 V DC**), komunikační moduly, speciální moduly (čítače, polohování)
- Provedení: **kompaktní** (vše v jednom) nebo **modulární** (na liště/sběrnici)
- Výrobci: **Siemens (S7-1200/1500)**, Allen-Bradley (Rockwell), Schneider, Omron, Mitsubishi, B&R, česká **Teco**

### Cyklus PLC (scan)
1. **Čtení vstupů** do paměti (obraz vstupů)
2. **Vykonání programu** od začátku do konce
3. **Zápis výstupů** z obrazu výstupů
4. Diagnostika a komunikace → opakuje se (typicky jednotky až desítky ms)
**Watchdog** („hlídací pes“) hlídá, zda cyklus nepřekročil povolenou dobu; když se program zasekne (např. nekonečná smyčka), PLC přejde do bezpečného stavu STOP a vypne výstupy.

Proč obraz vstupů: během jednoho cyklu program pracuje s „fotkou“ vstupů z jeho začátku, takže se mu hodnoty uprostřed výpočtu nemění pod rukama.

### Programovací jazyky – norma IEC 61131-3
| Jazyk | Typ | Popis |
|---|---|---|
| **LD (Ladder Diagram)** | grafický | **příčkový diagram** – vypadá jako žebřík: vlevo a vpravo napájecí „sloupy“, mezi nimi příčky s kontakty (vstupy) a cívkami (výstupy) jako v reléovém schématu |
| **FBD (Function Block Diagram)** | grafický | propojené funkční bloky (hradla, časovače) |
| **ST (Structured Text)** | textový | podobný Pascalu (IF, FOR, CASE) – výpočty |
| **IL (Instruction List)** | textový | jako assembler (zastaralý) |
| **SFC (Sequential Function Chart)** | grafický | kroky a přechody – sekvenční řízení (např. myčka: napustit → ohřát → mýt → vypustit) |

Příklad v ST – samodržný obvod (start/stop motoru), tlačítko Stop je rozpínací (NC), v klidu tedy dává 1:
~~~pascal
Motor := (Start OR Motor) AND Stop;
~~~

### Proč PLC a ne běžný počítač
- **Spolehlivost** – běží roky bez restartu, bez pevného disku a ventilátorů, odolá teplotám, vibracím a rušení v rozvaděči.
- **Deterministická odezva** – program se vykonává v pravidelném cyklu, reakce je vždy do určité doby.
- **Průmyslové vstupy a výstupy** 24 V přímo pro snímače a stykače.
- Snadná **výměna a diagnostika** – modul se vymění, LED ukazují stav každého vstupu.
- Programovací jazyky srozumitelné i elektrikářům (příčkový diagram vychází z reléových schémat).
- Dříve se stejné řízení dělalo **reléovou logikou** – stovky relé a vodičů; změna funkce znamenala přepojování. U PLC se jen změní program.

### Samodržný obvod – vysvětlení
Zápis čte takto: motor poběží, když je stisknuto Start **nebo** už motor běží, **a zároveň** není stisknuto Stop. Tlačítko **Start** motor zapne a výstup **Motor** se sám „drží“ (je ve výrazu znovu jako vstup), i když tlačítko pustíme. Tlačítko **Stop** (v praxi rozpínací kontakt kvůli bezpečnosti – přerušený vodič motor zastaví) cestu přeruší. Je to nejzákladnější úloha PLC, kterou komise často chce popsat v příčkovém diagramu.

### Příklad programu – start/stop motoru s ochranou
Na lince je tlačítko START, STOP a nouzové zastavení. Program v příčkovém diagramu (LD) obsahuje samodržný obvod motoru, do kterého je v sérii zapojen kontakt STOP, kontakt nadproudového relé a stav bezpečnostního obvodu. Motor tedy nepoběží, pokud je stisknutý STOP, motor je přetížený nebo je aktivní nouzové zastavení. Vizualizace na HMI ukazuje stav motoru, počet hodin provozu a poruchová hlášení.

## Hierarchie řízení – automatizační pyramida
![Automatizační pyramida](img/spi/05-pyramida.svg)
: Pyramida řízení ve firmě, odspodu: **Sensor/Actuator IO** – snímače a akční členy, **Control PLC** – řízení strojů, **SCADA** – vizualizace a dispečink, **MES** – řízení výroby, **ERP** – podnikový systém (objednávky, sklad, účetnictví). Čárkovaná čára má dělit **OT** (provozní technologie, dole) a **IT** (informační technologie, nahoře). V obrázku je nakreslená pod SCADA, ale podle modelu Purdue/ISA-95 patří SCADA (úroveň 2) do OT – hranice je mezi SCADA a MES. Dole je rychlá reakce v milisekundách a hodně dat, nahoře zpracování souhrnných dat pro rozhodování.

| Úroveň | Název | Systémy |
|---|---|---|
| 4 | **Podniková** | **ERP** (plánování zdrojů – SAP) |
| 3 | **Řízení výroby** | **MES** (sledování výroby) |
| 2 | **Dispečerská** | **SCADA**, HMI – vizualizace, alarmy, archivace dat |
| 1 | **Řídicí** | **PLC**, regulátory, DCS |
| 0 | **Technologická (polní)** | snímače, akční členy |

- **SCADA** (*Supervisory Control And Data Acquisition*) – dohled a sběr dat z rozsáhlých systémů (vodárny, energetika); dispečer na velké obrazovce vidí schéma celého provozu, alarmy a grafy
- **HMI** (*Human-Machine Interface*) – ovládací panel přímo u stroje
- **MES** (*Manufacturing Execution System*) – sleduje zakázky ve výrobě, spotřebu materiálu a kvalitu
- **ERP** (*Enterprise Resource Planning*) – podnikový systém pro objednávky, sklad, účetnictví a personalistiku
- **DCS** (distribuovaný řídicí systém) – rozsáhlé spojité procesy (chemie, rafinerie)

## Průmyslová komunikace
- **Unifikované signály** (dohodnuté rozsahy, takže snímač libovolného výrobce lze připojit k libovolnému PLC): **4–20 mA** (proud se po cestě neztrácí jako napětí, je odolný proti rušení; 4 mA = 0 %, 20 mA = 100 %, 0 mA znamená přerušený vodič), 0–10 V
- **Průmyslové sběrnice (fieldbus)** – jeden kabel místo stovek vodičů, zařízení se rozlišují adresou: **PROFIBUS**, **Modbus RTU** (RS-485), CAN/CANopen, AS-i; **IO-Link** není sběrnice, ale spojení bod–bod mezi masterem a jedním snímačem
- **Průmyslový Ethernet**: **PROFINET**, **EtherNet/IP**, EtherCAT, **Modbus TCP**
- **OPC UA** – nezávislá komunikace mezi PLC, SCADA a IT systémy (společný „jazyk“ pro zařízení různých výrobců, se šifrováním)
- Požadavek **reálného času** (deterministická odezva – zpráva dorazí vždy do zaručené doby, např. do 1 ms; běžný Ethernet to nezaručuje, proto existují průmyslové varianty)

## Bezpečnost strojů
- **Bezpečnostní PLC** (zdvojené procesory, které se navzájem kontrolují; při jakékoli chybě stroj bezpečně zastaví), **nouzové zastavení (E-STOP)** – rozpínací kontakt (přerušený kabel = zastavení), červené hřibové tlačítko na žlutém poli
- Světelné závory, bezpečnostní zámky dveří, dvouruční ovládání
- Normy: **ISO 13849** (úrovně **PL** a–e – *Performance Level*, čím vyšší riziko úrazu, tím spolehlivější musí být bezpečnostní obvod), IEC 62061, směrnice o strojních zařízeních
- **Kybernetická bezpečnost** průmyslu (IEC 62443) – oddělení OT a IT sítí

## Robotizace a trendy
- **Průmyslové roboty** (KUKA, ABB, Fanuc), **koboty** (spolupracující roboti – pracují vedle lidí bez ochranného plotu, při dotyku s člověkem se zastaví)
- **Průmysl 4.0** – propojení výroby s IT, **IIoT** (průmyslový internet věcí, SPI 11), **digitální dvojče** (virtuální model stroje, na kterém se zkouší změny bez rizika), **prediktivní údržba** (z vibrací a teplot se předpoví porucha dřív, než nastane), umělá inteligence
- Strojové vidění (kamera kontroluje výrobky), autonomní mobilní roboti (**AGV** jezdí po vyznačené trase, **AMR** si trasu najdou sami) ve skladech

## Historie automatizace
- **18. století** – Wattův odstředivý regulátor otáček parního stroje – první široce rozšířená průmyslová zpětnovazební regulace (starší jsou např. plovákové regulátory starověku).
- **Začátek 20. století** – pásová výroba (Ford), řízení pomocí **reléových rozvaděčů** – změna programu znamenala přepojení drátů.
- **1968–1969** – první **PLC** (Modicon 084, zadání GM 1968, dodán 1969) pro General Motors, nahradilo reléovou logiku programem.
- **70.–90. léta** – průmyslové sběrnice (Profibus), vizualizace SCADA, průmyslové roboty.
- **Současnost** – **Průmysl 4.0**: propojení výroby s IT, sběr dat, digitální dvojče, prediktivní údržba, umělá inteligence.

## Výrobci a prostředí
| Výrobce | PLC | Vývojové prostředí |
|---|---|---|
| **Siemens** | S7-1200, S7-1500, LOGO! | TIA Portal |
| **Rockwell (Allen-Bradley)** | ControlLogix, CompactLogix | Studio 5000 |
| **Schneider Electric** | Modicon M221, M580 | EcoStruxure Machine Expert – Basic (M221), Control Expert (M580) |
| **Omron, Mitsubishi** | CP/NX, FX/iQ | CX-Programmer (CP), Sysmac Studio (NX), GX Works |
| **Tecomat (Teco Kolín)** | Foxtrot | Mosaic (český výrobce) |
| **Open-source / soft PLC** | CODESYS na průmyslovém PC | CODESYS |

## Automatizace a IT – kde se potkávají
- PLC a HMI jsou **síťová zařízení** – mají IP adresu, komunikují přes **Profinet, Modbus TCP, OPC UA**.
- Výrobní síť (**OT**) se odděluje od kancelářské (**IT**) pomocí VLAN a firewallu, protože útok na PLC může zastavit výrobu (známý případ **Stuxnet** – počítačový červ, který kolem roku 2010 přeprogramoval PLC íránských centrifug na obohacování uranu a nenápadně je ničil).
- Data z výroby se ukládají do databází (MES, ERP), vyhodnocují v cloudu a zobrazují na dashboardech.

## Výhody a nevýhody automatizace
| Výhody | Nevýhody |
|---|---|
| stálá kvalita a vyšší produktivita | vysoké počáteční náklady |
| práce 24/7 bez únavy | potřeba kvalifikované údržby a programátorů |
| bezpečnost lidí při nebezpečné práci | závislost na technice a dodávkách dílů |
| sběr dat, optimalizace výroby | nové bezpečnostní riziko – kybernetické útoky |
| úspora energie a materiálu | menší flexibilita u malých sérií (zlepšují roboti a koboti) |
`
    },
    {
      n: 6,
      title: "Snímače a senzory",
      body: `
> **Shrnutí:** **Snímač (senzor)** převádí fyzikální veličinu (teplotu, polohu, tlak, světlo…) na **elektrický signál**, se kterým pracuje řídicí systém. Snímače dělíme podle měřené veličiny, principu, výstupu (**binární, analogový, digitální**) a podle toho, zda potřebují napájení. U výběru rozhoduje **rozsah, přesnost, citlivost, rychlost odezvy** a odolnost prostředí.

## Pojmy
> **Analogie:** snímače jsou pro stroj tím, čím jsou pro člověka smysly. Oko (optický snímač) vidí, kůže (teplotní čidlo) cítí teplo, vnitřní ucho (akcelerometr) hlídá rovnováhu.

- **Senzor (čidlo)** – citlivý prvek, který reaguje na veličinu
- **Snímač** – senzor + obvody pro úpravu signálu
- **Převodník (transmitter)** – převede signál na **unifikovaný** (4–20 mA, 0–10 V) nebo digitální
- **Inteligentní snímač** – obsahuje mikrořadič, kalibraci, komunikaci (IO-Link, I²C) a umí hlásit i vlastní poruchu nebo znečištění

### Jak snímač funguje – řetězec
Fyzikální veličina (např. teplota) → **citlivý prvek** změní nějakou vlastnost (odpor, napětí, kapacitu) → **úprava signálu** (zesílení, filtrace) → **převod** na signál, kterému rozumí řídicí systém (24 V, 4–20 mA, číslo po sběrnici) → **PLC nebo mikrořadič** hodnotu vyhodnotí. Kvalita měření závisí na celém řetězci, ne jen na čidle.

## Rozdělení snímačů
| Kritérium | Druhy |
|---|---|
| Výstupní signál | **binární (dvoustavový)** – ano/ne; **analogový** – spojitý; **digitální** – číslo po sběrnici |
| Napájení | **aktivní (generátorové)** – samy vyrábí signál (termočlánek, fotodioda); **pasivní (parametrické)** – mění parametr a potřebují napájení (odporový teploměr) |
| Kontakt s objektem | **dotykové** (koncový spínač) / **bezdotykové** (indukční, optický) |
| Měřená veličina | poloha, teplota, tlak, síla, průtok, hladina, světlo, zrychlení… |

## Parametry snímačů
- **Rozsah** – minimální a maximální měřená hodnota
- **Citlivost** – o kolik se změní výstup, když se měřená veličina změní o jednotku (např. LM35: 10 mV na 1 °C)
- **Přesnost** (jak blízko je údaj skutečné hodnotě), chyba měření, **linearita** (výstup roste rovnoměrně se vstupem, graf je přímka), **rozlišení** (nejmenší změna, kterou snímač rozpozná), **opakovatelnost** (při stejném vstupu dává pokaždé stejný výsledek)
- **Dynamika** – doba odezvy
- **Hystereze** – rozdíl spínacích bodů při zvyšování a snižování (termostat zapne topení při 20 °C a vypne při 22 °C – díky tomu „necvaká“ neustále)
- Odolnost – **krytí IP** (první číslice = ochrana proti prachu 0–6, druhá = proti vodě 0–8; IP67 = prachotěsný, vydrží krátké ponoření), teplota, vibrace, **EMC** (elektromagnetická kompatibilita – snímač neruší okolí a sám odolá rušení)

## Snímače polohy a přítomnosti
![Indukční snímač přiblížení](img/spi/06-indukcni.jpg)
: Válcový indukční snímač se závitem a maticí pro upevnění do držáku. Žlutá plocha na čele je **aktivní plocha** – vytváří vysokofrekvenční magnetické pole. Když se přiblíží kovový předmět, pole se utlumí a snímač sepne výstup. Plastové předměty nezaznamená. Na druhém konci je konektor pro napájení a výstup.

| Snímač | Princip | Detekuje | Poznámka |
|---|---|---|---|
| **Mechanický koncový spínač** | kontakt sepnut tlakem | cokoliv | jednoduchý, opotřebení |
| **Indukční** | cívka vytváří střídavé magnetické pole; kov v jeho blízkosti v sobě vytvoří **vířivé proudy**, které pole utlumí, a snímač to pozná | **jen kovy** | dosah mm, velmi spolehlivý |
| **Kapacitní** | snímač tvoří jednu „desku“ kondenzátoru; přiblížený předmět změní jeho kapacitu | i nekovy – plast, dřevo, kapaliny | hladina, přes stěnu nádoby |
| **Optický (fotoelektrický)** | přerušení / odraz světelného paprsku | téměř vše | jednocestný (vysílač a přijímač proti sobě), reflexní (paprsek se vrací od odrazky), difuzní (odráží se přímo od předmětu); dosah až desítky m |
| **Ultrazvukový** | doba letu zvuku | vzdálenost, hladina | nezávislý na barvě, průhlednosti |
| **Magnetický (jazýčkový kontakt, Hallova sonda)** | magnetické pole – jazýčky v skleněné trubičce se magnetem přitáhnou; **Hallova sonda** je polovodič, na kterém v magnetickém poli vznikne napětí | magnet | píst pneumatického válce, dveře |
| **Laserový / ToF / LiDAR** | doba letu světla (*Time of Flight* – změří se, za jak dlouho se paprsek vrátí; LiDAR tak skenuje celé okolí) | vzdálenost | přesný, roboti, auta |

Binární snímače mají výstup **PNP** (spíná +24 V – běžné v Evropě) nebo **NPN** (spíná k 0 V), **NO** (*normally open* – v klidu rozepnutý, při detekci sepne) / **NC** (*normally closed* – v klidu sepnutý, při detekci rozepne).

### Výběr snímače – příklad
- Detekce **kovového** dílu na dopravníku → **indukční** snímač (levný, odolný proti prachu a oleji).
- Detekce **plastové** lahve nebo hladiny granulátu přes stěnu zásobníku → **kapacitní**.
- Kontrola, zda prošla krabice v průjezdu široká 3 m → **optická závora** (vysílač a přijímač proti sobě).
- Měření výšky hladiny v nádrži s pěnou → **radarový**, s čistou kapalinou i ultrazvukový.
- Poloha pístu pneumatického válce → **magnetický** snímač na plášti válce.

## Snímače otáčení a posuvu
- **Enkodér** = snímač natočení nebo polohy.
- **Inkrementální enkodér** – generuje pulzy při otáčení (např. 1 000 pulzů na otáčku; dva kanály A, B posunuté o čtvrt pulzu → podle toho, který přijde dřív, se pozná směr); po zapnutí neví, kde je, a musí najet do výchozí polohy (reference)
- **Absolutní enkodér** – každé poloze odpovídá jedinečný kód (**Grayův kód**), polohu zná i po výpadku
- **Resolver** (odolný snímač úhlu s cívkami, letectví a servomotory), **lineární pravítka (magnetická, optická)** pro přímý posuv, potenciometr (proměnný rezistor)
- **Tachodynamo** (malý generátor, jehož napětí roste s otáčkami), Hallova sonda pro otáčky

## Snímače teploty
| Snímač | Princip | Rozsah | Vlastnosti |
|---|---|---|---|
| **Odporový kovový (Pt100, Pt1000)** | odpor platiny roste s teplotou (100 Ω při 0 °C) | −200 až 850 °C | přesný, lineární, průmysl |
| **Termistor NTC / PTC** | odpor polovodiče klesá (NTC) / roste (PTC) | −50 až 150 °C | levný, citlivý, nelineární; PTC jako ochrana |
| **Termočlánek** | **termoelektrický jev** – na spoji dvou různých kovů vzniká napětí úměrné **rozdílu teplot** měřicího (horkého) a srovnávacího (studeného) konce (typ K, J); měřicí přístroj proto musí znát i teplotu studeného konce (kompenzace) | až 1800 °C | aktivní, vysoké teploty, malé napětí (µV/°C) |
| **Polovodičový (integrovaný)** | PN přechod | −55 až 150 °C | analogový (LM35, 10 mV/°C) i digitální výstup (DS18B20) |
| **Pyrometr / termokamera** | infračervené záření | bezdotykově | pohyblivé a horké předměty |

### Příklad – měření teploty v serverovně
Pro monitorování serverovny se používají digitální snímače teploty a vlhkosti připojené k síti (SNMP, Modbus TCP) nebo k PDU. Při překročení meze (např. 27 °C na vstupu do serverů) systém pošle upozornění. V průmyslu se pro přesné měření v potrubí používá **Pt100** s převodníkem na 4–20 mA, pro pec s teplotou 1 000 °C **termočlánek**.

## Snímače tlaku, síly a dalších veličin
- **Tlak** – piezorezistivní, kapacitní, **piezoelektrické** (dynamický tlak), membránové
- **Síla, hmotnost** – **tenzometr** (tenký drátek nalepený na kov; při prohnutí se natáhne a změní odpor) zapojený ve **Wheatstoneově můstku** (zapojení čtyř odporů, které i nepatrnou změnu odporu převede na měřitelné napětí), siloměrné čidlo (váhy)
- **Průtok** – indukční (vodivé kapaliny), ultrazvukový, turbínkový (lopatkové kolečko se točí proudem), **Coriolisův** (měří přímo hmotnost protékající látky podle kroucení rozkmitané trubice)
- **Hladina** – plovák, kapacitní, ultrazvukový, radarový, hydrostatický
- **Zrychlení a náklon** – **MEMS akcelerometr a gyroskop** (*mikroelektromechanické systémy* – miniaturní pohyblivé struktury vyleptané přímo v křemíkovém čipu; mobily, drony, airbagy)
- **Světlo** – fotorezistor, fotodioda, fototranzistor; **obrazové snímače CCD/CMOS**
- **Vlhkost** – kapacitní (DHT22, SHT31), **plyny** (CO2, kouř), **proud** (Hallův, bočník)

## Fyzikální principy – přehled
| Jev | Využití |
|---|---|
| Změna odporu | Pt100, termistor, tenzometr, fotorezistor |
| Změna kapacity | kapacitní snímač, vlhkoměr, MEMS |
| Změna indukčnosti | indukční snímač, LVDT |
| Hallův jev | magnetické pole, proud, otáčky |
| Piezoelektrický jev | tlak, vibrace, zvuk |
| Termoelektrický jev | termočlánek |
| Fotoelektrický jev | fotodioda, CMOS snímač |

## Srovnání snímačů polohy a přítomnosti
| Snímač | Detekuje | Dosah | Výhody | Nevýhody |
|---|---|---|---|---|
| **Mechanický koncový spínač** | jakýkoli předmět dotykem | 0 mm (kontakt) | levný, jednoduchý, bezpečnostní funkce | opotřebení, nutný dotyk |
| **Indukční** | kovy | jednotky mm | odolný, bez dotyku, dlouhá životnost | jen kov, malý dosah |
| **Kapacitní** | jakýkoli materiál (i kapalina, sypké látky) | jednotky až desítky mm | detekce přes stěnu nádrže | citlivý na vlhkost a nečistoty |
| **Optický (optická závora)** | jakýkoli neprůhledný předmět | až desítky m | velký dosah, rychlý | prach, odlesky, průhledné předměty |
| **Ultrazvukový** | jakýkoli předmět, i průhledný | desítky cm až m | měří vzdálenost, nezávislý na barvě | pomalejší, ovlivní ho pěna a měkké povrchy |
| **Magnetický (jazýčkový, Hall)** | magnet | jednotky mm | detekce přes nemagnetickou stěnu | nutný magnet na předmětu |

## Výstupy průmyslových snímačů
- **Dvouhodnotový (spínací)** – PNP (spíná plus, v Evropě častější) nebo NPN (spíná mínus); **NO / NC** kontakt.
- **Analogový** – **4–20 mA** (odolný proti rušení, 4 mA = nula, 0 mA = přerušený vodič) nebo 0–10 V.
- **Digitální sběrnicový** – **IO-Link**, Modbus, I²C/SPI u mikrořadičů; kromě hodnoty předá i diagnostiku.
- **Pulzní** – inkrementální enkodér, průtokoměr.

## Kalibrace a chyby měření
- **Kalibrace** – porovnání snímače s přesným etalonem a nastavení korekce.
- **Etalon** = přesné měřidlo nebo vzor, se kterým se ostatní porovnávají.
- Chyby: **offset** (posun nuly – váha ukazuje 0,2 kg i prázdná), **chyba zesílení** (údaj je o určité procento vyšší či nižší), **nelinearita**, **hystereze**, **drift** (pomalá změna údaje stárnutím a teplotou).
- Rušení se omezuje **stíněnými kabely**, oddělením od silových vodičů, filtrací a průměrováním v programu.

## Připojení k řídicímu systému
- Binární: digitální vstup PLC (24 V), mikrořadič (3,3 / 5 V, často přes optočlen nebo dělič)
- Analogový: **4–20 mA**, 0–10 V → **A/D převodník**
- Digitální: **I²C, SPI, 1-Wire, UART** (sériové sběrnice mikrořadičů – SPI 9), IO-Link, průmyslové sběrnice
- Úprava signálu: zesílení, filtrace, linearizace, kalibrace

## Snímače v IT a běžném životě
- **Mobil**: akcelerometr a gyroskop (otočení displeje), magnetometr (kompas), snímač přiblížení (vypnutí displeje u ucha), snímač okolního světla, otisk prstu (kapacitní), CMOS kamera.
- **Počítač**: teplotní čidla v CPU a GPU (řízení ventilátorů), snímač otáček ventilátoru (Hallova sonda), optický snímač v myši.
- **Auto**: parkovací senzory (ultrazvuk), lidar a radar asistentů, snímač otáček kol (ABS), lambda sonda.
- **Chytrá domácnost**: PIR pohybové čidlo, magnetický kontakt na dveřích, kouřový hlásič, termostat.
`
    },
    {
      n: 7,
      title: "Elektrické pohony",
      body: `
> **Shrnutí:** **Elektrický pohon** převádí elektrickou energii na mechanický pohyb. Skládá se z **motoru**, **měniče / řízení**, převodu a snímačů. Hlavní typy motorů: **stejnosměrné** (s komutátorem nebo bezkartáčové **BLDC**), **asynchronní** (nejrozšířenější v průmyslu), **synchronní**, **krokové** a **servomotory**. Otáčky střídavých motorů se řídí **frekvenčním měničem**, malých motorů pomocí **PWM**.

## Princip elektromotoru
![Animace stejnosměrného motoru s komutátorem](img/spi/07-motor.gif)
: Animace ukazuje permanentní magnet se severním (N) a jižním (S) pólem a mezi nimi otočnou cívku (rotor). Proud teče ze zdroje (+ a −) přes **kartáče** do **komutátoru** (měděný kroužek rozdělený na segmenty). Šipky ukazují síly na vodiče a směr otáčení. Komutátor po půl otáčce přepne směr proudu v cívce, aby se motor točil stále stejným směrem.

Na vodič, kterým prochází proud v **magnetickém poli**, působí **síla** – tím větší, čím silnější je pole a čím větší proud vodičem teče. Motor má:
- **Stator** – nepohyblivá část (magnety nebo vinutí)
- **Rotor** – otáčející se část
- Vzájemné působení magnetických polí vytváří **točivý moment** (síla, která otáčí – čím větší moment, tím těžší zátěž motor roztočí; jako síla na klíči při povolování šroubu)

> **Analogie:** dva magnety se přitahují opačnými póly. Motor neustále „uhýbá“ cílovému postavení – jakmile se rotor přiblíží k pólu, který ho přitahuje, přepne se proud a cíl se posune dál. Rotor ho honí stále dokola jako osel mrkev na tyči.

Jak to funguje krok za krokem (DC motor): proud prochází cívkou rotoru, cívka se stane elektromagnetem a její póly jsou přitahovány a odpuzovány póly magnetů statoru – rotor se pootočí. Aby se točil dál, musí se ve správnou chvíli **přepnout směr proudu** v cívce (to dělá komutátor nebo elektronika). U střídavých motorů tuto práci obstarává samotný střídavý proud, který vytváří **točivé magnetické pole**, a rotor ho „následuje“.

Motor a generátor jsou ve skutečnosti stejný stroj: když motor roztočíme zvenku, vyrábí elektřinu – toho využívá **rekuperace** v elektromobilech a vlacích.

## Části elektrického pohonu
- **Motor**
- **Napájení a výkonový měnič** (frekvenční měnič, H-můstek, servozesilovač)
- **Řídicí jednotka** (PLC, mikrořadič) a **zpětná vazba** (enkodér, proud)
- **Mechanický převod** (převodovka, řemen, šroub)
- **Ochrany** – jistič, motorová ochrana (tepelné relé – vypne, když motor dlouho odebírá příliš velký proud), **stykač** (silové relé, které spíná motor; ovládá se malým proudem z PLC nebo tlačítek)

## Stejnosměrné motory (DC)
- **Kartáčový (s komutátorem)** – kartáče a komutátor přepínají proud v rotoru
  - otáčky rostou s **napětím**, moment s **proudem**, směr se změní přepólováním napětí
  - snadné řízení, ale **opotřebení kartáčů**, jiskření, údržba
  - **buzení** = způsob, jak vzniká magnetické pole statoru: permanentní magnety, cizí (samostatný zdroj), sériové (vinutí statoru v sérii s rotorem – velký záběrný moment, startéry aut), derivační (paralelně – stálé otáčky)
- **BLDC** (*Brushless DC*, bezkartáčový) – magnety na rotoru, vinutí na statoru, komutaci (přepínání proudu v cívkách) provádí **elektronika** podle polohy rotoru zjištěné Hallovými sondami
  - vysoká účinnost, dlouhá životnost, malá údržba
  - ventilátory PC, disky, drony, elektrokola, e-auta

### Řízení DC motoru
- **PWM** (pulzně šířková modulace) – napájení se rychle zapíná a vypíná (tisíckrát za sekundu); **střída** (poměr doby zapnutí k celé periodě) určuje průměrné napětí → otáčky. Motor díky setrvačnosti jednotlivé pulzy „necítí“.
- **H-můstek** – 4 spínače zapojené do tvaru písmene H s motorem uprostřed; sepnutím jedné úhlopříčky teče proud motorem jedním směrem, druhé úhlopříčky opačným → **změna směru** a brzdění (L298N, DRV8833). Nikdy se nesmí sepnout oba spínače na jedné straně – vznikl by zkrat.

### Příklad – řízení motoru robota z Arduina
Mikrořadič nedokáže motor napájet přímo (výstup dá jen desítky mA). Mezi něj a motor se zapojí **driver s H-můstkem**. Mikrořadič posílá dva signály: směr a PWM. Při střídě 25 % jede robot pomalu, při 100 % plnou rychlostí; prohozením směru couvá. Motory napájí samostatná baterie, mikrořadič má jen společnou zem.

## Střídavé motory
### Asynchronní (indukční) motor
- **Nejrozšířenější průmyslový motor** – jednoduchý, levný, spolehlivý, bez údržby
- Trojfázové vinutí statoru vytváří **točivé magnetické pole** (tři cívky napájené třemi posunutými fázemi – pole „obíhá“ dokola, aniž se cokoli mechanicky točí), to v rotoru **indukuje proud** (jako v transformátoru) → rotor se stane magnetem a otáčí se za polem
- Rotor nemá žádné přívody ani kartáče – proto je motor tak jednoduchý a odolný
- Rotor se otáčí **pomaleji** než pole – **skluz** (asi 2–6 %) – proto „asynchronní“. Kdyby se točil stejně rychle, pole by vůči němu stálo, neindukoval by se proud a nevznikl by moment.
- Rotor nakrátko (**klec** – hliníkové nebo měděné tyče spojené na koncích kruhy, vypadá jako veverčí kolo) nebo kroužkový (vinutí vyvedené přes kroužky, dnes vzácné)
- **Otáčky pole** závisí na frekvenci a počtu pólů motoru → při 50 Hz: 3000, 1500, 1000 ot/min; motor se štítkem 1450 ot/min je tedy čtyřpólový se skluzem
- Jednofázový asynchronní motor potřebuje rozběhové opatření, nejčastěji **kondenzátor** (pračky, čerpadla); malé ventilátory mají **stíněný pól**
- Problém: velký **záběrný proud** (5–8× jmenovitý) – při rozběhu rotor stojí a chová se jako zkratovaný transformátor; **jmenovitý** = hodnota při běžném provozu podle štítku

### Synchronní motor
- Rotor s **permanentními magnety** nebo buzený, otáčí se **přesně synchronně** s polem
- **PMSM** (*Permanent Magnet Synchronous Motor*) – motory elektromobilů, servomotory, vysoká účinnost; principem je podobný BLDC, jen je napájen plynulým sinusovým průběhem
- Generátory v elektrárnách (alternátory)

## Krokový motor
![Krokový motor: postupné spínání cívek otáčí rotorem po krocích](img/spi/07-krokovy.gif)
: Uprostřed je ozubený rotor, kolem něj cívky statoru očíslované 1–4 (1 nahoře, 2 vpravo, 3 dole, 4 vlevo). Vždy je napájená jen určitá cívka (zeleně zvýrazněná), ta přitáhne nejbližší zub rotoru a rotor se pootočí o jeden krok. Postupným přepínáním cívek se rotor otáčí; počet kroků určuje přesnou polohu bez snímače.

- Otáčí se po **krocích** (např. 200 kroků na otáčku = 1,8° na krok; **mikrokrokování** – driver napájí dvě cívky současně různým proudem, takže rotor zastaví i mezi kroky, až v 1/256 kroku – jemnější a tišší chod)
- Řízení pulzy z **driveru** (A4988, TMC2209) – počet pulzů = úhel, frekvence = rychlost
- Přesné polohování **bez zpětné vazby** (otevřená smyčka – řídicí systém nekontroluje, kde motor skutečně je, jen počítá vyslané kroky); riziko **ztráty kroku** při přetížení – motor nestihne krok udělat, řízení o tom neví a poloha je od té chvíle posunutá (u 3D tiskárny posunuté vrstvy)
- Velký moment v klidu (přídržný moment), malý při vysokých otáčkách
- Použití: **3D tiskárny, CNC**, plottery, tiskárny, ventily

## Servomotor
- Motor + **snímač polohy (enkodér)** + regulátor → **uzavřená smyčka**
- Přesné řízení **polohy, rychlosti a momentu**, dynamický (rychle zrychlí i zastaví), díky zpětné vazbě nezaostává – regulátor stále porovnává požadovanou a skutečnou polohu a chybu hned opraví
- **Modelářské servo** – úhel 0–180° řízený pulzem 1–2 ms (perioda 20 ms)
- **Průmyslové servopohony** – roboty, CNC, balicí stroje

## Lineární motory a další akční členy
- **Lineární motor** – „rozvinutý“ motor, přímý posuv (magnetické vlaky, přesné stroje)
- **Elektromagnet, solenoid** – zámky, ventily
- Pneumatické a hydraulické válce řízené elektromagnetickými ventily

## Spouštění a řízení střídavých motorů
| Způsob | Princip | Vlastnosti |
|---|---|---|
| **Přímé připojení** | stykač na síť | jednoduché, velký záběrný proud – malé motory |
| **Hvězda–trojúhelník** | vinutí se při rozběhu zapojí do hvězdy (na každé cívce je nižší napětí), po rozběhu se přepne do trojúhelníku (plné napětí) | asi třetinový záběrný proud |
| **Softstartér** | plynulé zvyšování napětí (tyristory) | měkký rozběh, ne regulace otáček |
| **Frekvenční měnič** | mění **frekvenci i napětí** (usměrňovač → DC meziobvod s kondenzátory → střídač s IGBT a PWM, který vyrobí nový střídavý proud libovolné frekvence) | **plynulá regulace otáček** (otáčky asynchronního motoru jsou dané frekvencí), úspora energie, ochrany, brzdění |

Reverzace (změna směru otáčení) trojfázového motoru – **prohozením dvou fází**; pole pak obíhá opačným směrem.

## Srovnání motorů
| Motor | Řízení otáček | Přesnost polohy | Údržba | Použití |
|---|---|---|---|---|
| DC kartáčový | napětím / PWM | se zpětnou vazbou | kartáče | hračky, auta, nářadí |
| BLDC | elektronická komutace | se snímači | minimální | ventilátory, drony, e-kola |
| Asynchronní | frekvenční měnič | nízká | minimální | čerpadla, ventilátory, dopravníky |
| Synchronní PMSM | měnič | vysoká | minimální | e-auta, servopohony |
| Krokový | frekvence pulzů | dobrá (bez zpětné vazby) | minimální | 3D tisk, CNC |
| Servomotor | regulátor | **velmi vysoká** | minimální | roboty, CNC |

## Výhody a nevýhody jednotlivých motorů
| Motor | Výhody | Nevýhody |
|---|---|---|
| **DC kartáčový** | jednoduché řízení otáček napětím/PWM, levný | opotřebení kartáčů, jiskření, rušení |
| **BLDC** | vysoká účinnost, dlouhá životnost, tichý | potřebuje elektronický řadič |
| **Asynchronní** | robustní, levný, téměř bez údržby | otáčky se mění se zatížením, regulace jen měničem |
| **Synchronní (PMSM)** | přesné otáčky, vysoká účinnost | dražší, nutný měnič, magnety ze vzácných zemin |
| **Krokový** | přesné polohování bez snímače | může „ztratit krok“, hřeje se i v klidu |
| **Servomotor** | přesnost, dynamika, zpětná vazba | cena, složitější nastavení |

## Historie
- **1821** – Faraday ukázal princip elektromagnetické rotace, **1834** první použitelný DC motor (Jacobi).
- **1888** – Nikola Tesla patentoval **asynchronní motor** na střídavý proud, dodnes nejrozšířenější průmyslový motor.
- **20. století** – elektrifikace průmyslu, tramvaje, vlaky.
- **Současnost** – **frekvenční měniče** pro úsporu energie, BLDC v domácnosti a drony, synchronní motory v elektromobilech.

## Parametry motoru (štítek)
Jmenovitý výkon (kW, mechanický výkon na hřídeli), napětí, proud, **otáčky**, **moment** (N·m), **účinnost** (kolik z odebrané elektřiny se změní na pohyb, zbytek je teplo; třída **IE3/IE4**), účiník cos φ, krytí IP, zapojení Y/Δ (hvězda/trojúhelník). Výkon roste s momentem i otáčkami – motor s převodovkou má na výstupu nižší otáčky, ale vyšší moment.

## Pohony v IT a v praxi
- **PC**: ventilátory (BLDC řízené PWM signálem ze základní desky – 4pinový konektor), HDD (BLDC pro plotny, lineární „voice coil“ pro hlavičky), optické mechaniky (krokový motor posuvu).
- **Tiskárny a 3D tiskárny**: krokové motory pro posuv papíru a osy X, Y, Z.
- **Datová centra**: frekvenční měniče u ventilátorů a čerpadel chlazení šetří energii.
- **Průmysl**: asynchronní motory s měniči pohánějí dopravníky, čerpadla, kompresory; servopohony roboty a CNC.

## Bezpečnost a ochrany pohonů
- **Motorový jistič / nadproudové relé** – chrání motor před přetížením a zkratem.
- **Ochrana proti výpadku fáze** – trojfázový motor běžící na dvě fáze se rychle přehřeje.
- **Termistor nebo teplotní spínač ve vinutí** – vypne motor při přehřátí.
- **Nouzové zastavení (STOP kategorie 0** – okamžité odpojení energie, motor dobíhá volně; **kategorie 1** – nejprve řízené zabrzdění, pak odpojení) a bezpečné vypnutí momentu (**STO**, *Safe Torque Off* – měnič přestane motor napájet a ten nemůže vyvinout sílu) u měničů.
- **Kryty a blokování** pohyblivých částí, aby obsluha nesáhla do běžícího stroje.

## Energetická účinnost
Elektromotory spotřebují zhruba **dvě třetiny elektrické energie v průmyslu** (a asi 45 % veškeré elektřiny). Proto existují třídy účinnosti **IE1 až IE5** a EU vyžaduje u nových motorů 0,75–1 000 kW minimálně IE3, u 75–200 kW od roku 2023 **IE4**. Největší úsporu přinese **frekvenční měnič** u čerpadel a ventilátorů – místo škrcení ventilem se jen sníží otáčky.
`
    },
    {
      n: 8,
      title: "Mikrořadiče",
      body: `
> **Shrnutí:** **Mikrořadič (MCU)** je jednočipový počítač – v jednom pouzdře obsahuje **procesor, paměť programu (Flash), RAM a periferie** (vstupy/výstupy, časovače, A/D převodník, komunikační rozhraní). Je určen pro **řízení zařízení** (vestavěné systémy): pračky, auta, IoT, hračky. Programuje se v **C/C++**, MicroPythonu nebo assembleru.

> **Analogie:** mikroprocesor je jako motor auta – výkonný, ale sám nikam nedojede, potřebuje kola, nádrž a karoserii (paměť, disk, čipset). Mikrořadič je jako koloběžka – všechno v jednom kuse, slabší, ale levná, úsporná a hned připravená k jízdě.

**Vestavěný (embedded) systém** = počítač zabudovaný do zařízení, který plní jednu konkrétní úlohu a uživatel ho často ani nevidí.

## Mikroprocesor vs. mikrořadič
| | **Mikroprocesor (CPU)** | **Mikrořadič (MCU)** |
|---|---|---|
| Obsah čipu | jen procesor | procesor + paměti + periferie |
| Externí součástky | RAM, disk, čipset | téměř žádné |
| Výkon | vysoký (GHz) | nízký až střední (MHz) |
| Spotřeba | vysoká (W) | velmi nízká (mW, µA ve spánku) |
| Cena | vyšší | nízká (desítky Kč) |
| OS | plnohodnotný (Windows, Linux) | žádný nebo **RTOS** (*Real-Time OS* – malý operační systém, který zaručí reakci úloh v přesně daném čase, např. FreeRTOS) |
| Použití | PC, servery | vestavěné (embedded) systémy |

### Kde mikrořadiče najdeme
V běžné domácnosti jich jsou desítky až stovky: v pračce, mikrovlnce, dálkovém ovladači, klávesnici, myši, nabíječce, routeru, televizi, kotli, chytrých žárovkách. Moderní auto jich má **50 až 100**. Jsou tak všudypřítomné, protože jsou **levné, malé, úsporné** a jeden čip zvládne celé řízení zařízení.

## Architektura
- **Architektura** popisuje, jak je procesor propojen s pamětí.
- **Harvardská** – oddělená paměť a sběrnice pro **program a data** → procesor může současně číst instrukci i data, je rychlejší; typické pro MCU (AVR, PIC)
- **Von Neumannova** – společná paměť pro program i data (klasické PC; ARM Cortex-M3/M4/M7 jsou modifikované harvardské, Cortex-M0/M0+ von Neumannovy)
- **Instrukční sada** = seznam příkazů, kterým procesor rozumí (sečti, přesuň, skoč…).
- **RISC** (*Reduced Instruction Set Computer*) – malá sada jednoduchých instrukcí, většina za 1 takt (AVR, ARM, RISC-V)
- **CISC** (*Complex Instruction Set Computer*) – složité instrukce, jedna udělá více práce, ale trvá déle (x86, 8051)
- Šířka (kolik bitů zpracuje najednou): **8bitové** (AVR, PIC, 8051), **16bitové** (MSP430), **32bitové** (ARM Cortex-M, ESP32, RISC-V)

## Vnitřní bloky mikrořadiče

| Blok | Funkce |
|---|---|
| **CPU (jádro)** | **ALU** (počítá), registry (nejrychlejší malé paměti přímo v jádře), řadič (řídí provádění instrukcí), čítač instrukcí (PC – adresa další instrukce), ukazatel zásobníku (SP) |
| **Flash** | paměť programu (jednotky kB až MB), nevolatilní (obsah zůstane i bez napájení) |
| **SRAM** | proměnné, **zásobník** (paměť pro návratové adresy a lokální proměnné funkcí); po vypnutí se smaže |
| **EEPROM** | trvalé uložení dat (nastavení) |
| **Oscilátor a hodiny** | „srdce“, které udává takt; interní RC (levný, méně přesný) nebo externí **krystal** (přesný), **PLL** násobička frekvence (z 8 MHz krystalu vyrobí např. 168 MHz) |
| **GPIO** (*General Purpose Input/Output*) | univerzální digitální vstupy/výstupy, pull-up rezistory |
| **Časovače / čítače** | měření času, **PWM**, počítání impulzů – SPI 9 |
| **A/D převodník** | měření analogového napětí (10–12 bitů) |
| D/A převodník, komparátor | analogový výstup, porovnání |
| **Řadič přerušení** | reakce na události – SPI 9 |
| **Watchdog** | reset při zaseknutí programu |
| **Komunikace** | UART, SPI, I²C, CAN, USB, Ethernet, Wi-Fi/BT |
| Napájení a reset | **BOD** (*Brown-Out Detection* – při poklesu napětí MCU raději resetuje, než by počítal nesmysly), režimy spánku |

### Co se děje po zapnutí
1. Obvod **resetu** počká, až se ustálí napájení a oscilátor.
2. Čítač instrukcí se nastaví na **začátek programu** ve Flash (reset vektor).
3. Startovací kód nastaví zásobník, vynuluje proměnné a zavolá **main()**.
4. Program nakonfiguruje hodiny a periferie (které piny jsou vstupy a výstupy, rychlost UART…).
5. Pak běží **nekonečná smyčka** – čte vstupy, rozhoduje a nastavuje výstupy; na události reaguje přes přerušení.
Program zůstává ve Flash i bez napájení, proto zařízení funguje hned po zapnutí – nic se nenačítá z disku.

### Vstupy – na co myslet
- Digitální vstup s **tlačítkem** potřebuje **pull-up** nebo pull-down rezistor (často vestavěný), jinak „plave“ a čte náhodné hodnoty.
- Mechanické tlačítko **zakmitává** – při stisku vznikne několik rychlých pulzů; ošetřuje se programem (počkat několik ms) nebo RC členem.
- **A/D převodník** převede napětí na číslo – 10bitový rozliší 1 024 úrovní (Arduino: 0–1023 pro 0–5 V).
- Nesmí se překročit napájecí napětí pinu – 5V signál může zničit 3,3V mikrořadič (řeší se děličem nebo převodníkem úrovní).

## Komunikační rozhraní
| Rozhraní | Vodiče | Typ | Použití |
|---|---|---|---|
| **UART** | TX, RX (+ GND) | asynchronní (bez společných hodin, obě strany se dohodnou na rychlosti, např. 9600 b/s), bod–bod | sériová linka do PC, GPS, moduly (přes převodník RS-232/RS-485) |
| **SPI** | MOSI, MISO, SCK, CS | synchronní (master posílá hodinový signál SCK), master–slave (řídicí a podřízené zařízení; CS vybere, se kterým se mluví), rychlé | displeje, SD karty, paměti |
| **I²C** | SDA, SCL | synchronní, sběrnice s adresami | senzory, RTC, EEPROM, malé displeje |
| **1-Wire** | 1 datový | sběrnice | teploměr DS18B20 |
| **CAN** | CAN-H, CAN-L | diferenciální sběrnice (informace je v rozdílu napětí dvou vodičů, rušení zasáhne oba stejně a vyruší se) | automobily, průmysl |
| **USB** | D+, D− | – | připojení k PC |

## Rodiny mikrořadičů
![Arduino Uno s mikrořadičem ATmega328P](img/spi/08-arduino.jpg)
: Deska Arduino Uno: vlevo USB konektor (programování a napájení) a napájecí konektor, uprostřed čip mikrořadiče **ATmega328P**. Na horní liště jsou digitální piny 0–13 (piny označené vlnovkou umí PWM), na dolní napájecí piny (5V, 3.3V, GND) a analogové vstupy A0–A5. Takt 16 MHz pro ATmega328P dává malý keramický rezonátor; kovový krystal u USB konektoru patří převodníku USB (ATmega16U2).

| Rodina | Výrobce | Vlastnosti | Příklad |
|---|---|---|---|
| **AVR** | Microchip (dříve Atmel) | 8bit RISC, jednoduché | ATmega328P (**Arduino Uno**) |
| **PIC** | Microchip | 8/16/32bit, průmysl | PIC16F, PIC18F |
| **8051** | různí | klasická 8bit architektura | AT89C51 |
| **ARM Cortex-M** | ST, NXP, Nordic… | 32bit, výkonné, úsporné | **STM32**, RP2040 (Raspberry Pi Pico) |
| **ESP32** | Espressif | 32bit, **Wi-Fi + Bluetooth** | IoT zařízení |
| **RISC-V** | různí | otevřená instrukční sada | ESP32-C3, CH32V |

## Programování a vývoj
- Jazyky: **C/C++** (nejčastěji), assembler, **MicroPython**, Rust, vizuální (Scratch, Blockly)
- Prostředí: **Arduino IDE**, PlatformIO (VS Code), STM32CubeIDE, MPLAB X
- Nahrání programu: **programátor** (ISP, JTAG, **SWD** – ladicí a programovací rozhraní přímo do čipu) nebo **bootloader** (malý program trvale uložený v MCU, který po resetu umí přijmout nový program přes USB/UART – tak funguje Arduino)
- Ladění: debugger (krokování, breakpointy), sériový výpis, logický analyzátor, osciloskop

### Struktura programu
~~~cpp
void setup() {            // jednou po resetu: nastavení pinů a periferií
  pinMode(13, OUTPUT);
}
void loop() {             // nekonečná smyčka
  digitalWrite(13, HIGH);
  delay(500);
  digitalWrite(13, LOW);
  delay(500);
}
~~~
Program bliká LED na pinu 13: v **setup()** nastaví pin jako výstup, v **loop()** ho střídavě zapíná a vypíná po půl sekundě.

Bez Arduina: funkce **main()** s inicializací a nekonečnou smyčkou **while(1)**, práce přímo s **registry** periferií (speciální paměťová místa, jejichž bity ovládají hardware – zapsáním 1 do určitého bitu se rozsvítí LED).

### Příklad projektu – meteostanice
ESP32 čte každou minutu teplotu, vlhkost a tlak ze **snímače BME280 přes I²C**, výsledky zobrazí na malém **OLED displeji** a přes **Wi-Fi** je pošle protokolem **MQTT** (lehký protokol pro IoT, SPI 11) na server, kde se kreslí grafy. Mezi měřeními mikrořadič přejde do **hlubokého spánku** a probudí ho časovač – na baterii tak vydrží měsíce.

## Srovnání komunikačních rozhraní
| Rozhraní | Vodiče | Rychlost | Počet zařízení | Typické použití |
|---|---|---|---|---|
| **UART** | 2 (TX, RX) | do stovek kb/s | 2 (bod–bod) | ladicí výpis do PC, GPS, Bluetooth moduly |
| **I²C** | 2 (SDA, SCL) | 100 kb/s – 1 Mb/s | desítky (adresy) | senzory, displeje, EEPROM |
| **SPI** | 4 (MOSI, MISO, SCK, CS) | desítky Mb/s | podle počtu CS | SD karty, rychlé displeje, Flash |
| **CAN** | 2 (diferenciální) | do 1 Mb/s | desítky | automobily, průmysl |
| **USB** | 2 datové + napájení | 12 Mb/s a víc | hub | připojení k PC, programování |
| **1-Wire** | 1 + zem | pomalé | desítky | teploměry DS18B20 |

## Úspora energie
Bateriová zařízení (bezdrátové senzory, nositelná elektronika) musí vydržet měsíce i roky:
- **Režimy spánku** (sleep, deep sleep) – jádro se zastaví, běží jen časovač nebo hlídání přerušení; spotřeba klesne na mikroampéry.
- Mikrořadič se **probudí přerušením** (časovač, tlačítko, příchozí data), změří, odešle a znovu usne.
- Snížení **taktovací frekvence** a vypínání nepoužitých periferií.
- Příklad: senzor teploty s ESP32 v hlubokém spánku a odesláním dat každých 15 minut vydrží na baterii mnoho měsíců, při trvalém běhu Wi-Fi jen den.

## Vlastnosti vestavěných systémů
- **Reálný čas** – včasná reakce na události (přerušení, RTOS – FreeRTOS)
- **Nízká spotřeba** – režimy spánku, buzení přerušením, provoz z baterie roky
- **Spolehlivost** – watchdog, ochrana proti rušení
- Omezené zdroje – paměť, výkon

## Použití
Domácí spotřebiče, **automobily** (desítky MCU – ABS, motor, okna), **IoT** senzory, chytré hodinky, ovladače, průmyslové řízení, lékařské přístroje, hračky, drony, 3D tiskárny.

## Mikrořadič vs. jednodeskový počítač
| | **Arduino (MCU)** | **Raspberry Pi (SBC)** |
|---|---|---|
| Procesor | mikrořadič, MHz | mikroprocesor, GHz, více jader |
| OS | žádný, program běží hned | Linux, startuje desítky sekund |
| Reálný čas | ano, přesné časování | ne (bez úprav) |
| Spotřeba | mW | jednotky W |
| Vhodné pro | řízení, senzory, motory | multimédia, server, kamera, složitější aplikace |

Často se kombinují: Raspberry Pi jako „mozek“ s webovým rozhraním a mikrořadič pro přesné řízení hardwaru.

## Ladění a typické chyby
- **Ladicí výpis přes UART** (Serial.print) – nejjednodušší způsob, jak zjistit, co program dělá.
- **Debugger** přes rozhraní **JTAG / SWD** – krokování programu, breakpointy, sledování proměnných.
- **Logický analyzátor a osciloskop** – kontrola signálů na sběrnicích (I²C, SPI).
- Časté chyby: chybějící **pull-up rezistory** na I²C, záměna TX/RX, přetížení výstupu, **rozdílná napětí 3,3 V a 5 V**, zablokování programu čekací smyčkou (delay), přetečení paměti RAM.
- **Watchdog** – při zaseknutí programu mikrořadič sám restartuje.

## Bezpečnost firmwaru
**Firmware** = program trvale uložený v zařízení. Připojená zařízení potřebují **zabezpečené aktualizace (OTA** – *Over The Air*, přes síť) s podpisem firmwaru, **secure boot** (čip spustí jen firmware podepsaný výrobcem), zákaz ladicího rozhraní ve výrobě a šifrování uložených klíčů – jinak je útočník může přeprogramovat nebo z nich vyčíst hesla k Wi-Fi.
`
    },
    {
      n: 9,
      title: "Časovače, čítače, přerušení v PLC a mikrořadičích",
      body: `
> **Shrnutí:** **Časovače** odměřují čas (zpoždění, periodické akce, PWM), **čítače** počítají události (kusy, impulzy z enkodéru). V PLC jsou to funkční bloky (**TON, TOF, TP, CTU, CTD**), v mikrořadiči hardwarové periferie s registry. **Přerušení** umožňuje okamžitě reagovat na událost – procesor přeruší hlavní program, vykoná **obsluhu přerušení (ISR)** a vrátí se zpět.

## Proč časovače, čítače a přerušení
- Řízení skoro vždy souvisí s **časem** – zpozdit rozběh, nechat ventilátor doběhnout, blikat signálkou, měřit, jak dlouho něco trvá.
- Stejně často se **počítá** – kolik kusů prošlo, kolik otáček udělal motor, kolik aut je na parkovišti.
- A řídicí systém musí reagovat **okamžitě** na důležité události (nouzové tlačítko, příchozí data, pulz z enkodéru) – na to slouží přerušení.

## Časovače v PLC (IEC 61131-3)
Každý časovač má vstup **IN** (spouští ho), přednastavený čas **PT** (*Preset Time*, např. T#5s), výstup **Q** a uplynulý čas **ET** (*Elapsed Time*).

> **Analogie:** TON je jako tlačítko na mikrovlnce, které je potřeba držet 3 sekundy, aby se něco stalo – pustí-li se dřív, nic se nestane. TOF je světlo na chodbě, které po vypnutí ještě chvíli svítí. TP je zvonek s pevnou délkou zvonění bez ohledu na to, jak dlouho se drží tlačítko.

| Blok | Název | Chování |
|---|---|---|
| **TON** | zpožděné zapnutí (on-delay) | Q = 1 až po uplynutí PT od náběhu IN; při IN = 0 se ihned vynuluje |
| **TOF** | zpožděné vypnutí (off-delay) | Q = 1 hned s IN; po pádu IN drží ještě čas PT |
| **TP** | pulz (pulse) | po náběžné hraně IN vydá pulz přesné délky PT |
| **TONR** | akumulační (retentive) | sčítá dobu sepnutí IN, nuluje se resetem (Siemens) |

### Časové průběhy (PT = 3 s)
~~~text
IN   ‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾|_________
TON  ______|‾‾‾‾‾‾‾‾|_________   (zapne 3 s po IN)
TOF  ‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾|____   (vypne 3 s po pádu IN)
TP   ‾‾‾‾‾‾|__________________   (pulz 3 s)
~~~

### Použití
- **TON** – rozběh dopravníku se zpožděním, filtrace zákmitů (signál se bere vážně, až když trvá určitou dobu), hlídání doby
- **TOF** – doběh ventilátoru po vypnutí, světlo na schodišti
- **TP** – impulz pro ovládání, zvonek, dávkování
- Blikač – dva TON za sebou (první odměří dobu svitu, druhý dobu tmy a resetuje první), nebo systémové takty PLC (clock memory – bity, které se samy přepínají např. 1× za sekundu)

## Čítače v PLC
| Blok | Funkce | Vstupy / výstupy |
|---|---|---|
| **CTU** | čítač nahoru | CU (impulzy), R (reset), PV (předvolba) → Q = 1 při CV ≥ PV |
| **CTD** | čítač dolů | CD, LD (načtení PV) → Q = 1 při CV ≤ 0 |
| **CTUD** | obousměrný | CU, CD, R, LD → QU, QD |

- Čítá **náběžné hrany** vstupu (okamžik změny z 0 na 1 – dlouhé držení se počítá jen jednou), **CV** (*Current Value*) = aktuální hodnota, **PV** (*Preset Value*) = cílová hodnota
- Použití: počet výrobků v krabici, počet cyklů stroje, parkoviště (příjezd/odjezd)
- **Rychlé čítače (HSC)** – hardwarové, pro kHz pulzy z enkodéru (běžný vstup by je v cyklu PLC nestihl)

### Příklad – balicí linka
Optický snímač dává pulz za každý výrobek. **CTU** s předvolbou PV = 12 je počítá; když dosáhne 12, výstup Q spustí **TP** s pulzem 2 s pro přesun krabice, a zároveň čítač vynuluje. Druhý čítač počítá plné krabice za směnu a zobrazuje je na HMI. Když snímač 10 s nezaznamená výrobek (hlídá **TON**), linka hlásí poruchu „chybí materiál“.

## Časovače a čítače v mikrořadiči
Hardwarový **časovač/čítač** je registr, který se automaticky zvyšuje – nezávisle na tom, co právě dělá program. Když počítá takty hodin, měří čas (časovač); když počítá impulzy z pinu, počítá události (čítač).
- **Zdroj hodin**: interní takt přes **předděličku (prescaler** – „zpomalovač“, který propustí jen každý N-tý takt) → režim časovač; externí pin → režim čítač
- **Přetečení (overflow)** – při dosažení maxima (8bit = 255, 16bit = 65 535) → nastaví příznak / vyvolá přerušení
- **Režim CTC** (*Clear Timer on Compare*) – když časovač dosáhne hodnoty v porovnávacím registru, vynuluje se a vyvolá přerušení → periodické přerušení s přesnou frekvencí
- **PWM režim** – výstupní pin se přepíná podle porovnávacího registru (střída)
- **Input capture** – zachytí hodnotu časovače při hraně vstupu → měření periody, frekvence
- **Watchdog** – časovač, který resetuje MCU, pokud jej program včas „nenakrmí“
- **RTC** – hodiny reálného času (krystal 32 768 Hz = 2¹⁵, takže 15× dělením dvěma vznikne přesně 1 impulz za sekundu)

### Nastavení periody časovače
Časovač počítá takty procesoru zpomalené **předděličkou** – např. procesor 16 MHz s předděličkou 64 posune časovač každé 4 µs, takže 1 ms odpovídá 250 tikům. Nastavením předděličky a porovnávací hodnoty se získá libovolná perioda přerušení. V Arduinu to za nás dělá funkce **millis()**, která běží na hardwarovém časovači.

~~~cpp
unsigned long last = 0;
void loop() {
  if (millis() - last >= 1000) {   // neblokující časování
    last = millis();
    digitalWrite(13, !digitalRead(13));
  }
}
~~~
**delay()** blokuje program – v reálných aplikacích se používá **millis()** nebo časovač s přerušením.

### Neblokující čekání – millis()
Funkce **delay()** zastaví celý program – mikrořadič během čekání nedělá nic jiného a nereaguje na tlačítka. Lepší je porovnávat čas od spuštění (**millis()**): program si zapamatuje čas poslední akce a v každém průchodu smyčkou kontroluje, jestli už uplynula požadovaná doba. Tak lze současně blikat LED, číst senzor a obsluhovat displej. Je to obdoba **časovače TON v PLC**, který také neblokuje cyklus.

## Přerušení (interrupt)
![Průběh obsluhy přerušení](img/spi/09-preruseni.png)
: Diagram ukazuje tři zdroje přerušení (Interrupt Process – from three potential sources): **Hardware** – zařízení pošle žádost IRQ, **Processor** – výjimka nebo trap ve vlastním procesoru (např. dělení nulou), **Software** – program provede instrukci přerušení. Pak je postup vždy stejný: procesor zastaví aktuální vlákno (halts), uloží jeho stav (saves state), spustí obsluhu přerušení (interrupt handler) a nakonec se vrátí k přerušenému programu (resumes).

**Přerušení** je signál, který zastaví běžný program, aby procesor obsloužil důležitou událost. **ISR** (*Interrupt Service Routine*, obsluha přerušení) je krátká funkce, která se pro danou událost spustí.

### Průběh obsluhy přerušení
1. Vznik události → nastaví se **příznak (flag)**
2. Procesor dokončí aktuální instrukci
3. Uloží **návratovou adresu (PC)** a stav (registry) na **zásobník**
4. Podle **vektoru přerušení** (tabulka v paměti, kde je pro každý zdroj přerušení uložena adresa jeho obsluhy) skočí na **ISR**
5. Vykoná obsluhu, vynuluje příznak
6. Obnoví stav a pokračuje v hlavním programu (instrukce RETI – *return from interrupt*)

### Zdroje přerušení
| Typ | Příklady |
|---|---|
| **Externí** | změna stavu pinu (hrana, úroveň) – tlačítko, senzor |
| **Časovač** | přetečení, shoda s porovnávacím registrem |
| **Komunikace** | přijatý bajt UART, dokončený přenos SPI/I²C |
| **A/D převodník** | dokončený převod |
| **Systémové** | reset, watchdog, pokles napětí, chyba (výjimka) |
| **Softwarové** | instrukce (systémová volání) |

### Pojmy
- **Maskování** – povolení/zakázání přerušení (globálně i jednotlivě)
- **Priorita** a **vnořování** – důležitější přerušení může přerušit méně důležité (řadič **NVIC** – *Nested Vectored Interrupt Controller* u ARM)
- **NMI** (*Non-Maskable Interrupt*) – nemaskovatelné přerušení, které nelze zakázat (kritické chyby, výpadek napájení)
- **Latence** – doba od události po začátek obsluhy
- **Polling (dotazování)** – alternativa: program opakovaně kontroluje stav → plýtvá výkonem, pomalejší reakce

### Zásady psaní ISR
- Co **nejkratší** – jen nastavit příznak / uložit data, zpracovat v hlavní smyčce
- Bez **delay()**, výpisů a dlouhých výpočtů
- Sdílené proměnné označit **volatile** – překladač je pak pokaždé skutečně čte z paměti; jinak by si hodnotu mohl „zapamatovat“ a změnu z ISR by hlavní program neviděl
- Pozor na **atomicitu** přístupu k vícebajtovým proměnným – 8bitový procesor čte 16bitové číslo ve dvou krocích; když mezi nimi přijde přerušení a číslo změní, hlavní program přečte nesmysl. Řeší se krátkým zákazem přerušení během čtení.

Ukázka: při stisku tlačítka na pinu 2 (sestupná hrana – FALLING, protože tlačítko s pull-up rezistorem stiskem přivede pin na 0) ISR jen nastaví příznak; vlastní zpracování proběhne v hlavní smyčce.
~~~cpp
volatile bool stisk = false;
void isr() { stisk = true; }
void setup() {
  pinMode(2, INPUT_PULLUP);
  attachInterrupt(digitalPinToInterrupt(2), isr, FALLING);
}
void loop() {
  if (stisk) { stisk = false; /* zpracování */ }
}
~~~

Přirovnání: student píše úkol (hlavní program). Zazvoní telefon (přerušení) – založí si stránku (uloží stav), vyřídí hovor (obsluha) a pokračuje přesně tam, kde skončil. Bez přerušení by musel každou chvíli kontrolovat, jestli telefon nezvoní (polling).

## Přerušení v PLC
- U Siemens se program dělí na **organizační bloky (OB)** – každý se spouští při jiné události.
- **Cyklická přerušení** (Siemens OB30–38) – program běží v pevné periodě (regulace)
- **Hardwarová (procesní) přerušení** (OB40) – reakce na hranu vstupu mimo cyklus
- **Časová přerušení** (OB10) – v daný čas; **zpožděná** (OB20)
- **Chybová** – diagnostika, výpadek modulu (OB82, OB86)
- Hlavní cyklický program – **OB1**

## Polling × přerušení
| Vlastnost | Dotazování (polling) | Přerušení |
|---|---|---|
| Princip | program stále kontroluje stav vstupu | hardware sám upozorní procesor |
| Reakce | závisí na délce smyčky | téměř okamžitá (mikrosekundy) |
| Zátěž procesoru | stálá, i když se nic neděje | jen když nastane událost |
| Složitost | jednoduchý program | nutná obsluha ISR, sdílené proměnné |
| Vhodné pro | pomalé děje (tlačítko, teplota) | rychlé a krátké události (enkodér, příjem dat) |

## Watchdog a časová kontrola
- **Watchdog timer** – časovač, který musí program pravidelně „nakrmit“ (vynulovat). Když se program zasekne, časovač doběhne a mikrořadič se restartuje.
- V PLC hlídá **dobu cyklu** – při překročení (např. nekonečná smyčka) přejde PLC do stavu STOP a ohlásí chybu.
- **RTC (hodiny reálného času)** – samostatný časovač s baterií, uchová datum a čas i bez napájení (plánování podle času, záznamy událostí).

## Srovnání PLC a mikrořadiče
| | PLC | Mikrořadič |
|---|---|---|
| Časovač | funkční blok TON/TOF/TP (sw) | hardwarová periferie s registry |
| Rozlišení | ms | µs až ns |
| Čítač | CTU/CTD, rychlé čítače HSC | čítač z externího pinu, input capture |
| Přerušení | organizační bloky (OB) | vektory přerušení, ISR |
| Programování | grafické jazyky, jednodušší | C/C++, nutná znalost registrů |

## Souvislosti s IT
- Operační systém v PC používá **přerušení od klávesnice, síťové karty a disku** – stejný princip jako u mikrořadiče.
- **Plánovač procesů** v OS se spouští přerušením systémového časovače a přepíná mezi úlohami.
- Síťové prvky počítají pakety **čítači** (statistiky rozhraní) a používají **časovače** (STP, ARP cache, DHCP lease).
`
    },
    {
      n: 10,
      title: "Výstupy PLC a mikrořadičů",
      body: `
> **Shrnutí:** Výstupy řídicího systému ovládají **akční členy**. Rozlišujeme **digitální (binární)** výstupy – **reléové, tranzistorové, triakové** – a **analogové** výstupy (0–10 V, 4–20 mA), u mikrořadičů navíc **PWM** a D/A převodník. Výstup mikrořadiče dává jen malý proud (jednotky až desítky mA), proto se zátěž připojuje přes **budiče**: tranzistor, MOSFET, relé, optočlen nebo H-můstek.

## Proč nestačí výstup řídicího systému
- Řídicí systém je „mozek“ – rozhoduje, ale sám nemá sílu. Výstup mikrořadiče dá desítky mA při 3,3 nebo 5 V, výstup PLC asi 0,5 A při 24 V.
- Motor, topení nebo osvětlení ale potřebují **velký proud** a často **síťové napětí**.
- Mezi řídicí a silovou částí proto stojí **zesilovací a spínací prvky** a často i **galvanické oddělení**, aby porucha nebo rušení v silové části nezničily řídicí elektroniku.
- Typický řetězec: **mikrořadič → tranzistor → relé → stykač → motor 400 V**.

> **Analogie:** Výstup mikrořadiče je jako prst, který zmáčkne vypínač. Prst sám dveře garáže nezvedne, ale zmáčkne tlačítko, které zapne silný motor. Budič (tranzistor, relé) je takové „tlačítko“ mezi slabým signálem a silnou zátěží.

### Základní pojmy
- **Akční člen** – zařízení, které podle příkazu něco fyzicky dělá: motor, ventil, topné těleso, žárovka, siréna.
- **Budič (driver)** – obvod, který slabým signálem řídí velký proud nebo napětí.
- **Galvanické oddělení** – řídicí a silová část nejsou spojeny vodičem, signál se přenáší světlem (optočlen), magneticky (transformátor, cívka relé) nebo mechanicky. Přepětí ze silové části se tak nedostane do řídicí elektroniky.
- **Stykač** – velké relé pro spínání motorů a silových obvodů (desítky až stovky ampérů, třífázově).
- **Optočlen** – v jednom pouzdře LED a fototranzistor; LED svítí, fototranzistor sepne, ale elektricky spolu nejsou propojené.
- **Triak** – polovodičový spínač pro střídavý proud; vede v obou směrech a sám se vypne při průchodu proudu nulou.
- **SSR (Solid State Relay, polovodičové relé)** – „relé bez pohyblivých částí“: optočlen + triak (nebo MOSFET), spíná tiše a bez opotřebení.

## Digitální výstupy PLC
| Typ | Princip | Spínané napětí | Rychlost | Životnost | Použití |
|---|---|---|---|---|---|
| **Reléový** | mechanický kontakt | **AC i DC** (230 V AC, 24 V DC), až jednotky A | pomalý (ms) | omezená (opotřebení kontaktů, 10⁵–10⁶ sepnutí) | stykače, univerzální spínání |
| **Tranzistorový** | polovodičový tranzistor (MOSFET) | **jen DC** (24 V), typicky 0,5 A | **velmi rychlý** (kHz) | prakticky neomezená | ventily, signálky, **pulzy pro krokové motory, PWM** |
| **Triakový** | triak (polovodič) | **jen AC** | střední | neomezená | střídavé zátěže, topení |

- Reléové výstupy jsou **galvanicky odděleny** kontaktem; tranzistorové **optočlenem**
- Reléový výstup je vlastně „vypínač ovládaný programem“ – je mu jedno, jaké napětí spíná, proto je nejuniverzálnější. Mechanický kontakt se ale každým sepnutím trochu opálí, a proto se nehodí pro časté spínání.
- Tranzistorové výstupy **PNP (sourcing)** – spínají +24 V k zátěži; **NPN (sinking)** – spínají zátěž k 0 V
- Indukční zátěž (cívky) → **ochranná dioda**, varistor nebo RC člen proti napěťovým špičkám. Cívka se brání změně proudu – při rozepnutí vytvoří krátkou špičku o napětí i stovek voltů, která by zničila tranzistor nebo opalovala kontakty. Dioda tuto energii „nechá doběhnout“ v cívce.
- Pro větší výkony výstup PLC spíná **stykač** nebo **polovodičové relé (SSR)**

### Jak vybrat typ výstupu – příklady
- Ovládání **stykače** s cívkou 230 V AC → **reléový** výstup.
- Pulzy pro **krokový motor** (tisíce za sekundu) → **tranzistorový** výstup (relé by to nestihlo a rychle by se opotřebovalo).
- Spínání **topné spirály** 230 V několikrát za minutu → **triakový** výstup nebo **SSR** (bez opotřebení).
- Signálka 24 V DC, elektromagnetický ventil 24 V DC → **tranzistorový** výstup.

## Analogové výstupy PLC
- Analogový výstup nedává jen 0/1, ale **plynulou hodnotu** – např. „otevři ventil na 37 %“.
- Unifikované signály **0–10 V**, **4–20 mA** (proudová smyčka – odolná vůči rušení a délce vedení)
- Proč **4** mA a ne 0: hodnota 0 mA znamená přerušený vodič nebo poruchu, takže systém pozná rozdíl mezi „minimem“ (4 mA) a „kabel je přerušený“ (0 mA). Proud je v celé smyčce stejný, takže odpor dlouhého vedení signál nezkreslí.
- **D/A převodník** (digitálně-analogový) převádí číslo z programu na napětí nebo proud; rozlišení udává, na kolik kroků se rozsah dělí (12 bitů = 4096 kroků).
- Rozlišení D/A převodníku typicky 12–16 bitů (hodnota v PLC např. 0–27 648 u Siemens)
- Ovládání: **frekvenční měniče** (žádané otáčky), proporcionální ventily, regulační klapky, ukazatele

## Výstupy mikrořadiče (GPIO)
- Logické úrovně **0 V / 3,3 V** (ESP32, STM32) nebo **5 V** (ATmega)
- Max. proud pinu ~ **20–40 mA** (celkový limit pouzdra), ESP32 ~20 mA (max. ~40 mA), ESP8266 jen ~12 mA
- Režimy výstupu:
  - **Push-pull** – aktivně tlačí do 1 i 0 (standard)
  - **Open-drain / open-collector** – umí jen stáhnout k 0, log. 1 dává **pull-up rezistor** (I²C, sdílené linky, jiné napětí)
  - Vysoká impedance (vstup) – třetí stav
- **Pull-up rezistor** je odpor připojený z linky na napájení – když nikdo linku nestahuje k zemi, drží ji v log. 1. Díky open-drain může na jedné lince být víc zařízení a žádné se nepoškodí, když jedno dává 0 a jiné 1.
- LED: rezistor **R = (U − U_LED) / I** → (5 − 2) / 0,01 = **300 Ω** (volíme 330 Ω). Bez rezistoru by LED odebírala tolik proudu, kolik by pin dovolil, a zničila by sebe i výstup.

## Spínání větších zátěží z mikrořadiče
| Budič | Zátěž | Poznámka |
|---|---|---|
| **Bipolární tranzistor (NPN)** | stovky mA (relé, bzučák) | bázový rezistor, spíná zátěž k zemi |
| **MOSFET (logic-level, N-kanál)** | jednotky až desítky A DC (LED pásky, motory) | řízen napětím, minimální ztráty, IRLZ44N |
| **Relé (modul)** | AC 230 V, galvanické oddělení | **nulová dioda** paralelně k cívce, budicí tranzistor |
| **Polovodičové relé (SSR)** | AC zátěže, tiché, rychlé | uvnitř optočlen + triak |
| **Optočlen** | galvanické oddělení signálu | ochrana MCU před rušením |
| **H-můstek** (L298N, DRV8833) | DC motor s reverzací | PWM řídí otáčky |
| **Driver krokového motoru** (A4988, TMC2209) | krokový motor | vstupy STEP a DIR |
| **Darlingtonovo pole** (ULN2003) | 7 kanálů × 500 mA | relé, unipolární krokové motory |
| **Posuvný registr** (74HC595) | rozšíření počtu výstupů | sériově → paralelně, přes SPI |

~~~text
 +12 V ──┬──────────┐
         │          │
       [zátěž]   dioda (katoda k +)
         │          │
         ├──────────┘
         │ D
 MCU ─R─ G   MOSFET N
         │ S
 GND ────┴─────────
~~~

Význam schématu: Zátěž (např. motorek 12 V) je trvale připojena na +12 V. MOSFET funguje jako vypínač mezi zátěží a zemí. Když mikrořadič dá na **gate (G)** log. 1, MOSFET sepne a proud teče z +12 V přes zátěž, **drain (D)** a **source (S)** do země. Rezistor R omezuje proud do gate, dioda paralelně se zátěží zachytí napěťovou špičku při vypnutí. Mikrořadič i zdroj 12 V musí mít **společnou zem**. **Logic-level** MOSFET je takový, který plně sepne už při 3,3–5 V na gate.

- **H-můstek** – čtyři spínače zapojené do písmene H kolem motoru; podle toho, která dvojice sepne, teče proud motorem jedním nebo druhým směrem → motor se točí dopředu nebo dozadu.
- **Posuvný registr** – data se do něj pošlou po bitech po jednom vodiči a on je pak vystaví na 8 výstupů najednou; tak lze třemi piny ovládat desítky LED.

## PWM (pulzně šířková modulace)
![PWM se střídou 50 %, 75 % a 25 %](img/spi/10-pwm.png)
: Tři obdélníkové signály se stejnou periodou, ale různou **střídou** (duty cycle). Nahoře 50 % – polovinu periody je signál zapnutý (on), polovinu vypnutý (off). Uprostřed 75 % – zapnuto tři čtvrtiny periody, LED by svítila jasněji, motor by se točil rychleji. Dole 25 % – zapnuto jen čtvrtinu periody. Průměrné napětí odpovídá střídě, např. 25 % z 5 V = 1,25 V.

- Digitální výstup se rychle zapíná a vypíná, **střída (duty cycle)** = poměr doby zapnutí k periodě
- **Střední hodnota napětí** = U · střída → 5 V při 25 % = 1,25 V
- Použití: **jas LED**, **otáčky DC motoru**, ovládání **serva** (pulz 1–2 ms), zvuk, spínané zdroje
- Parametry: **frekvence** (LED > 100 Hz kvůli blikání, motory ≥ 20 kHz, nad hranicí slyšitelnosti, aby nepískaly) a **rozlišení** (8 bit = 0–255)

~~~cpp
analogWrite(9, 64);   // Arduino: PWM se střídou 64/255 ≈ 25 %
~~~

Proč to funguje: LED bliká tak rychle, že oko vnímá jen průměrný jas; motor má setrvačnost, takže reaguje na průměrné napětí. Na tranzistoru, který jen spíná, vzniká málo tepla – proto je PWM **mnohem úspornější** než regulace odporem, kde se přebytečná energie mění v teplo.

> **Analogie:** PWM je jako rychlé zapínání a vypínání vypínače světla. Kdyby to šlo stokrát za sekundu a světlo by bylo zapnuté jen čtvrtinu času, oko by vidělo tlumené světlo se čtvrtinovým jasem.

## Analogový výstup mikrořadiče
- **D/A převodník** (ESP32, STM32) – skutečné napětí (rozlišení 8–12 bit)
- **PWM + RC filtr (dolní propust)** – levná náhrada D/A; rezistor a kondenzátor „vyhladí“ obdélníkový signál na téměř stálé napětí odpovídající střídě
- Externí DAC přes I²C/SPI (MCP4725)

## Další typy výstupů
- **Displeje**: LED, 7segmentovka (multiplex), LCD (HD44780 přes I²C), OLED, TFT (SPI)
- **Adresovatelné LED** (WS2812B) – jeden datový vodič
- **Zvuk**: bzučák, reproduktor přes zesilovač
- **Komunikační výstupy** – UART, CAN, průmyslové sběrnice (ovládání vzdálených zařízení)

## Srovnání typů digitálních výstupů PLC
| Vlastnost | Reléový | Tranzistorový | Triakový |
|---|---|---|---|
| Spínané napětí | AC i DC | jen DC (typicky 24 V) | jen AC |
| Proud | až jednotky A | typicky 0,5 A | stovky mA až 1 A |
| Rychlost spínání | pomalá (jednotky Hz) | velmi rychlá (kHz, PWM) | střední (podle sítě 50 Hz) |
| Životnost | omezená (opotřebení kontaktů) | prakticky neomezená | prakticky neomezená |
| Galvanické oddělení | ano (kontakt) | optočlen | optotriak |
| Použití | stykače, různá napětí | ventily, LED, krokové motory | střídavé zátěže, topení |

### Zdrojový × spotřebičový výstup
- **Source (PNP, „sourcing“)** – výstup spíná **plus** napájení na zátěž, druhý konec zátěže je na zemi. V Evropě běžné.
- **Sink (NPN, „sinking“)** – zátěž je trvale na plus a výstup spíná **zem**. Častější v Asii a u mikrořadičů (tranzistor proti zemi).
- Při výměně PLC nebo snímačů je nutné typ dodržet, jinak zařízení nebude spínat.

## Ochrany výstupů
- **Nulová (zhášecí) dioda** u cívek relé, ventilů a motorů
- Pojistky, omezení proudu, ochrana proti zkratu (u tranzistorových výstupů PLC elektronická)
- **Galvanické oddělení** (optočlen, relé) mezi řídicí a silovou částí
- Pull-down rezistor na gate MOSFETu – definovaný stav po startu MCU (během startu je pin ve vysoké impedanci a „plave“ – bez rezistoru by zátěž mohla nahodile sepnout)

## Příklad – chytré ovládání zavlažování
ESP32 podle vlhkosti půdy zapíná **čerpadlo 12 V** přes **logic-level MOSFET** (s nulovou diodou) a **ventil 230 V** přes **reléový modul** s optočlenem. Stav ukazuje **OLED displej** a RGB LED řízená **PWM**. Řídicí elektronika (3,3 V) je od síťové části oddělena relé, takže porucha ventilu nemůže zničit mikrořadič.

## Bezpečnost výstupů
- Výstupy zajišťující bezpečnost (nouzové zastavení) nesmí záviset jen na programu – používají se **bezpečnostní relé** nebo **bezpečnostní PLC** se zdvojenými výstupy.
- Program musí řešit stav **po startu a při chybě** – výstupy přejdou do bezpečného stavu (motor stojí, ventil zavřený).
- Ovládání zátěží 230 V patří do **rozvaděče** s jištěním, provádí ho osoba s elektrotechnickou kvalifikací (dříve vyhláška 50/1978 Sb., dnes zákon 250/2021 Sb. a nařízení vlády 194/2022 Sb.).

## Typické chyby
- Přímé připojení relé nebo motoru na pin mikrořadiče (přetížení, zničení).
- Chybějící nulová dioda u cívky a společná zem silové a řídicí části bez filtrace (resetování mikrořadiče rušením).
- Překročení **celkového proudu** všech výstupů (každý pin zvládne např. 20 mA, ale celý čip jen 100–200 mA).
`
    },
    {
      n: 11,
      title: "IoT a IIOT",
      body: `
> **Shrnutí:** **IoT (Internet of Things, internet věcí)** je síť fyzických zařízení se senzory a akčními členy, která komunikují přes internet a sbírají nebo vyměňují data. **IIoT (Industrial IoT)** je jeho průmyslová podoba – propojuje stroje, PLC a senzory s cloudem a analytikou (Průmysl 4.0). Klíčové jsou **úsporné bezdrátové technologie**, lehké protokoly (**MQTT**) a hlavně **bezpečnost**.

> **Analogie:** IoT funguje jako nervová soustava: senzory jsou smysly, síť jsou nervy, cloud je mozek, který vyhodnocuje a rozhoduje, a akční členy jsou svaly, které příkaz vykonají.

### Základní pojmy
- **Senzor (čidlo)** – měří veličinu (teplotu, vlhkost, pohyb) a převádí ji na data.
- **Akční člen** – podle příkazu něco provede (relé sepne topení, ventil se otevře).
- **Brána (gateway)** – „tlumočník“ mezi místní sítí zařízení (Zigbee, Bluetooth, Modbus) a internetem; zprávy přeloží do jiného protokolu.
- **Cloud** – servery poskytovatele na internetu, kam se data ukládají a kde běží aplikace.
- **Průmysl 4.0** – čtvrtá průmyslová revoluce: stroje jsou propojené, sbírají data a výroba se podle nich sama optimalizuje.

## Architektura IoT – vrstvy
| Vrstva | Úkol | Příklady |
|---|---|---|
| **Vnímací (zařízení)** | senzory, akční členy, mikrořadič | ESP32, teploměr, chytrá zásuvka |
| **Síťová (komunikace)** | přenos dat | Wi-Fi, BLE, Zigbee, LoRaWAN, NB-IoT, 5G |
| **Brána (gateway) / edge** | překlad protokolů, předzpracování | Raspberry Pi, průmyslová brána |
| **Cloud / platforma** | ukládání, zpracování, správa zařízení | AWS IoT, Azure IoT, ThingSpeak, Home Assistant |
| **Aplikační** | vizualizace, analýza, ovládání | dashboard, mobilní aplikace, upozornění |

- **Edge computing** – zpracování přímo u zdroje dat (rychlá reakce, méně přenosu)
- **Fog computing** – mezivrstva mezi zařízeními a cloudem

### Příklad – chytrý termostat od senzoru po aplikaci
1. **Senzor** v obývacím pokoji změří teplotu 19,5 °C a přes **Zigbee** ji pošle do domácí **brány**.
2. Brána zprávu převede a publikuje přes **MQTT** (šifrovaně TLS) do **cloudu** nebo lokálního serveru (Home Assistant).
3. **Platforma** porovná teplotu s plánem (21 °C), uloží data do databáze pro grafy.
4. Pošle příkaz **akčnímu členu** – termostatické hlavici na radiátoru, aby otevřela ventil.
5. Uživatel v **mobilní aplikaci** vidí teplotu a může ji změnit i z práce; když nikdo není doma (poloha mobilu), topení se ztlumí.

### Výhody a nevýhody IoT
| Výhody | Nevýhody a rizika |
|---|---|
| automatizace a pohodlí | **bezpečnostní** díry, botnety |
| úspora energie (topení, osvětlení) | **soukromí** – sběr osobních dat |
| vzdálené sledování a ovládání | závislost na cloudu výrobce (konec podpory = nefunkční zařízení) |
| data pro rozhodování a optimalizaci | nekompatibilita standardů (řeší Matter) |
| prediktivní údržba | elektronický odpad, baterie |

## Komunikační technologie
| Technologie | Dosah | Rychlost | Spotřeba | Použití |
|---|---|---|---|---|
| **Wi-Fi** | ~50 m | vysoká | vysoká | domácnost, kamery |
| **Bluetooth LE** | ~10–50 m | střední | **velmi nízká** | nositelná elektronika, majáky |
| **Zigbee** | ~10–100 m (mesh) | nízká (250 kb/s) | nízká | chytrá domácnost (Philips Hue) |
| **Z-Wave** | ~30–100 m (mesh) | nízká | nízká | domácí automatizace |
| **Thread** (+ aplikační standard Matter) | mesh, IPv6 | nízká | nízká | nový standard chytré domácnosti |
| **LoRaWAN** | **km (2–15 km)** | velmi nízká | velmi nízká | **LPWAN** – měření, zemědělství, města |
| **Sigfox** | km | velmi nízká | velmi nízká | LPWAN |
| **NB-IoT / LTE-M** | km (mobilní síť) | nízká | nízká | vodoměry, sledování |
| **5G** | mobilní síť | velmi vysoká | střední | průmysl, auta, nízká latence |

**LPWAN** (Low Power Wide Area Network) – velký dosah a roky provozu z baterie za cenu malého objemu dat.

- **Mesh (síť typu oka)** – zařízení si předávají zprávy navzájem, takže síť sahá dál, než by dosáhlo jedno rádio, a výpadek jednoho uzlu nevadí – zpráva najde jinou cestu.
- **Matter** – společný standard Apple, Google, Amazon a dalších, aby zařízení různých výrobců fungovala spolu bez ohledu na aplikaci.
- **NB-IoT / LTE-M** – využívají běžnou mobilní síť operátora, zařízení má SIM kartu; není potřeba stavět vlastní bránu.

### Jak vybrat technologii
- Senzor na baterii, posílá pár bajtů za hodinu, je daleko (pole, vodoměr ve sklepě) → **LoRaWAN** nebo **NB-IoT**.
- Zařízení v bytě napájené ze sítě, potřebuje přenášet video → **Wi-Fi**.
- Desítky čidel a vypínačů v domě na baterie → **Zigbee / Thread** (mesh – každé síťově napájené zařízení funguje jako směrovač a přeposílá zprávy dalším).
- Fitness náramek s mobilem → **Bluetooth LE**.
Platí kompromis: **čím větší dosah a menší spotřeba, tím méně dat**.

## Aplikační protokoly
| Protokol | Model | Transport | Vlastnosti |
|---|---|---|---|
| **MQTT** | **publish/subscribe** přes **broker** | TCP (1883, TLS 8883) | lehký, témata (topics), QoS 0/1/2 – standard IoT |
| **CoAP** | request/response (jako REST) | UDP (5683) | pro velmi omezená zařízení |
| **HTTP / REST** | request/response | TCP | rozšířený, ale „těžký“ |
| **WebSocket** | obousměrný | TCP | dashboardy v reálném čase |
| **AMQP** | fronty zpráv | TCP | podnikové systémy |
| **OPC UA** | klient/server, pub/sub | TCP | **průmysl (IIoT)**, bezpečný, informační model |
| **Modbus TCP** | master/slave | TCP (502) | starší průmyslová zařízení |

### MQTT – princip
~~~text
 [senzor] --publish--> dum/obyvak/teplota --> [BROKER Mosquitto] --> [aplikace]
                                                     (subscribe dum/+/teplota)
~~~
- **Broker** přijímá zprávy a rozesílá je odběratelům; odesílatel a příjemce se neznají
- **Topic** – hierarchie oddělená lomítkem, zástupné znaky **+** (jedna úroveň) a **#** (vše pod)
- **QoS 0** – nejvýše jednou, **QoS 1** – alespoň jednou, **QoS 2** – právě jednou
- **Retained** zpráva – broker si pamatuje poslední hodnotu tématu a pošle ji každému novému odběrateli hned po přihlášení (aplikace tak hned vidí aktuální teplotu, nemusí čekat na další měření)
- **Last Will** (poslední vůle) – zpráva, kterou zařízení předem uloží na brokeru; když se nečekaně odpojí (výpadek proudu, Wi-Fi), broker ji sám rozešle, např. „zařízení offline“

> **Analogie:** MQTT broker funguje jako nástěnka nebo časopisecké předplatné. Senzor „vyvěsí“ zprávu pod určitým nadpisem (topic) a kdo si daný nadpis „předplatil“, dostane ji. Senzor nemusí vědět, kdo zprávu čte, a čtenáři nemusí znát senzor.

- **QoS (Quality of Service)** volí kompromis mezi spolehlivostí a režií: QoS 0 se hodí pro časté měření (jedna ztracená hodnota nevadí), QoS 1–2 pro příkazy a alarmy.
- Příklad topicu: \`dum/obyvak/teplota\`; odběr \`dum/+/teplota\` dostane teploty ze všech místností, \`dum/#\` úplně vše z domu.
- **REST/HTTP** proti MQTT: u HTTP se klient musí sám ptát („je něco nového?“), u MQTT mu broker zprávu pošle sám, jakmile vznikne – šetří to přenos i baterii.
- **OPC UA** – průmyslový standard, který kromě hodnoty přenáší i její význam (jednotku, popis, strukturu stroje) a má zabudované šifrování a ověřování.

### Edge, fog a cloud
- **Edge (okraj)** – data se zpracovávají přímo v zařízení nebo bráně u senzoru; rychlá reakce, funguje i bez internetu, šetří přenos.
- **Fog** – mezivrstva (lokální server v továrně), spojuje více zařízení.
- **Cloud** – dlouhodobé ukládání, analýzy, strojové učení, aplikace pro uživatele.
- Příklad: kamera s rozpoznáváním obrazu vyhodnotí pohyb sama (edge) a do cloudu pošle jen upozornění a krátký záznam.

## IoT vs. IIoT
![Architektura IIoT](img/spi/11-iiot.png)
: Tři vrstvy IIoT. Dole **The Edge** (okraj sítě) – snímače, akční členy a řídicí jednotky (sensors, actuators, controllers) s řízením v reálném čase (real time control), HMI panely a **edge gateway**, které data sbírají a předzpracují. Uprostřed **The Network** – internet nebo firemní síť. Nahoře **The Cloud** – výpočetní výkon a úložiště (Compute + Storage) a aplikace: analýzy (Analytics), reporty, plánování, optimalizace.

| | **IoT (spotřebitelský)** | **IIoT (průmyslový)** |
|---|---|---|
| Zařízení | chytrá domácnost, nositelná elektronika | stroje, PLC, senzory, roboty |
| Cíl | pohodlí, úspora energie | efektivita, prediktivní údržba, kvalita |
| Spolehlivost | výpadek je nepříjemný | výpadek = **ztráty, nebezpečí** |
| Životnost | několik let | desítky let |
| Prostředí | domácnost | prach, teplota, vibrace, rušení |
| Protokoly | Wi-Fi, BLE, Zigbee, MQTT | OPC UA, MQTT, PROFINET, Modbus |
| Bezpečnost | soukromí uživatele | kritická infrastruktura |

## IIoT a Průmysl 4.0
- Propojení **OT** (provozní technologie – PLC, SCADA) a **IT** (kancelářské systémy, databáze, ERP). Dříve byly tyto světy oddělené; dnes data ze strojů putují do plánování výroby a zpět.
- **SCADA** – nadřazený systém pro sledování a ovládání technologie z velína (vizualizace, alarmy, historie)
- **Prediktivní údržba** – analýza vibrací a teploty předpoví poruchu dříve, než nastane
- **Digitální dvojče** – virtuální model stroje nebo linky v reálném čase; na něm lze vyzkoušet změnu nastavení nebo simulovat poruchu dřív, než se sáhne na skutečný stroj
- **Big data, AI, strojové učení** – optimalizace výroby
- **Monitorování energií**, sledování výroby (**OEE** – celková efektivita zařízení: kolik času stroj skutečně vyráběl, jak rychle a kolik bylo dobrých kusů), sledovatelnost výrobků
- Příklad prediktivní údržby: senzor vibrací na ložisku čerpadla posílá data; když se začne měnit „otisk“ vibrací, systém naplánuje výměnu ložiska na víkend, místo aby čerpadlo nečekaně selhalo uprostřed výroby.
- Průmyslové brány převádějí Modbus/PROFINET na MQTT/OPC UA do cloudu

## Příklady využití
- **Chytrá domácnost** – termostaty, osvětlení, zabezpečení, hlasoví asistenti
- **Chytré město** – parkování, veřejné osvětlení, odpadky, doprava
- **Zemědělství** – vlhkost půdy, zavlažování, sledování dobytka
- **Zdravotnictví** – nositelné senzory, vzdálené sledování pacientů
- **Logistika** – sledování zásilek (GPS + NB-IoT), teplota v chladicích řetězcích
- **Energetika** – chytré elektroměry (smart grid)

## Platformy a nástroje
| Typ | Příklady | Použití |
|---|---|---|
| Hardware | **ESP32, ESP8266, Raspberry Pi, Arduino** | stavba vlastních zařízení |
| Firmware | **Tasmota, ESPHome** | hotový firmware pro chytré zásuvky a senzory |
| Domácí automatizace | **Home Assistant**, openHAB | lokální řízení domácnosti bez cloudu |
| MQTT broker | **Mosquitto**, HiveMQ | přenos zpráv |
| Ukládání a grafy | **InfluxDB + Grafana**, Node-RED | časové řady, dashboardy, logika |
| Cloud | AWS IoT, Azure IoT Hub | správa tisíců zařízení |
| Standard chytré domácnosti | **Matter** (přes Wi-Fi a Thread) | spolupráce zařízení různých výrobců |

## Historie IoT
- **1982** – automat na Coca-Colu na univerzitě Carnegie Mellon hlásil přes síť, zda je naplněný.
- **1999** – Kevin Ashton použil pojem **Internet of Things** v souvislosti s RFID.
- **2008–2010** – připojených zařízení je víc než lidí na Zemi.
- **Současnost** – desítky miliard zařízení, 5G, NB-IoT, standard Matter, Průmysl 4.0.

## Bezpečnost IoT
- **Rizika**: výchozí hesla, neaktualizovaný firmware, nešifrovaná komunikace, zneužití zařízení do **botnetů** (Mirai → DDoS)
  - **Botnet** – síť napadených zařízení, která útočník ovládá na dálku. Malware **Mirai** (2016) zkoušel výchozí hesla typu admin/admin na kamerách a routerech a statisíce z nich pak najednou zahltily servery (**DDoS** – distribuované odepření služby), takže na čas nefungovaly velké weby.
  - IoT zařízení jsou zranitelná, protože bývají levná, výrobce je dlouho neaktualizuje, běží nepřetržitě a uživatel na ně „zapomene“.
- **Opatření**:
  - změna výchozích hesel, unikátní přihlašovací údaje zařízení
  - **šifrování (TLS)**, certifikáty, autentizace na brokeru
  - **aktualizace firmwaru (OTA)**, secure boot
  - **segmentace sítě** – IoT do samostatné VLAN, oddělení OT a IT
  - minimalizace otevřených portů a služeb
- Legislativa: **Cyber Resilience Act (EU)** – výrobci musí dodávat bezpečnostní aktualizace a nesmí prodávat zařízení se známými zranitelnostmi; **NIS2** – povinnosti kybernetické bezpečnosti pro důležité firmy a instituce; norma **IEC 62443** pro průmysl
- **Soukromí** – IoT sbírá osobní data (GDPR)

## Síťové aspekty IoT
- IoT zařízení se umisťují do **samostatné VLAN nebo hostovské Wi-Fi**, aby napadená kamera nemohla zaútočit na počítače.
- Mnoho zařízení podporuje jen **2,4 GHz Wi-Fi** (větší dosah, nižší spotřeba).
- Obrovský počet zařízení je jedním z hlavních důvodů pro **IPv6**.
- Firewall by měl zakázat přístup zařízení z internetu; vzdálený přístup přes **VPN**, ne přes přesměrování portů.
`
    },
    {
      n: 12,
      title: "Regulace a stabilita",
      body: `
> **Shrnutí:** **Regulace** je řízení se **zpětnou vazbou**: skutečná hodnota se měří, porovná s žádanou hodnotou a podle rozdílu (**regulační odchylky**) **regulátor** zasahuje do procesu. Regulátory jsou **nespojité** (dvoupolohové) nebo **spojité** – P, I, D a nejčastěji jejich kombinace **PID**. Systém musí být **stabilní** – po poruše se musí ustálit, nesmí kmitat nebo se rozkmitat do nekonečna.

## Ovládání vs. regulace
| | **Ovládání (řízení v otevřené smyčce)** | **Regulace (uzavřená smyčka)** |
|---|---|---|
| Zpětná vazba | **ne** | **ano** |
| Reakce na poruchy | nereaguje | vyrovnává je |
| Příklad | pračka podle programu, semafor | termostat, tempomat, regulace hladiny |
| Stabilita | není problém | může nastat **nestabilita** |

### Regulace v každodenním životě
Člověk sám reguluje neustále: při sprchování měří rukou teplotu vody (snímač), porovná ji s tím, co chce (žádaná hodnota), a otočí kohoutkem (akční člen). Když teplá voda přichází se zpožděním a člověk točí příliš rychle, voda je střídavě horká a studená – to je přesně **kmitání** regulace kvůli příliš velkému zesílení a dopravnímu zpoždění.

## Regulační obvod
![Regulační smyčka se zpětnou vazbou](img/spi/12-smycka.svg)
: Smyčka na příkladu vytápění: termostat porovná nastavenou teplotu se změřenou, podle rozdílu řídí topení a teploměr výsledek znovu měří – měřená hodnota se vrací zpět na začátek (**zpětná vazba**), proto je smyčka **uzavřená**.

| V obrázku | Český pojem | Co to je (vytápění) |
|---|---|---|
| **Reference** | **žádaná hodnota w** | co chceme – 21 °C nastavených na termostatu |
| **+ / −** (kroužek) | **porovnávací člen** | odečte naměřenou hodnotu od žádané |
| **Measured error** | **regulační odchylka e** | o kolik se skutečnost liší od přání (chci 21 °C, je 19 °C → e = 2 °C) |
| **Controller** | **regulátor** | podle odchylky rozhodne, jak silně zasáhnout (termostat, PLC) |
| **System input** | **akční veličina u** | zásah regulátoru – výkon kotle, otevření ventilu |
| **System** | **regulovaná soustava** | to, co řídíme – místnost s topením |
| **System output** | **regulovaná veličina y** | skutečná teplota v místnosti |
| **Sensor** | **snímač** | teploměr, který teplotu měří |
| **Measured output** | **naměřená hodnota** | údaj ze snímače, který jde zpět do porovnávacího členu |

### Bloky smyčky
- **Regulátor** – „mozek“: z odchylky vypočítá zásah (termostat, PLC, mikrořadič).
- **Akční člen** – „ruka“: zásah fyzicky provede (ventil, stykač topení, motor, frekvenční měnič).
- **Regulovaná soustava** – řízený objekt nebo proces (místnost, nádrž, motor, auto).
- **Snímač (měřicí člen)** – „oko“: měří regulovanou veličinu (teploměr Pt100, tlakoměr, enkodér).
- **Porucha** – vnější vliv, který regulovanou veličinu mění bez přání regulátoru (otevřené okno, mráz venku, auto vjede do kopce). Právě kvůli poruchám je potřeba zpětná vazba – ovládání bez měření by je nepoznalo.

### Zpětná vazba
- **Záporná zpětná vazba** – naměřená hodnota se od žádané **odečítá**. Když je teplo moc, regulátor ubere, když málo, přidá → systém se **uklidňuje**. Na ní je založena každá regulace.
- **Kladná zpětná vazba** – výstup se k vstupu **přičítá**, takže se změna sama zesiluje („pískání“ mikrofonu u reproduktoru). V regulaci je nežádoucí; záměrně se používá v **oscilátorech** (generátory kmitů) a v **klopných obvodech s hysterezí**.

## Regulované soustavy
**Soustava** je to, co regulujeme. Podle chování po změně vstupu je dělíme:
- **Statická (s vyrovnáním)** – po změně vstupu se sama ustálí na nové hodnotě. Pustím topení na stálý výkon → místnost se ohřeje, ale jen na určitou teplotu, protože teplo zároveň uniká ven.
- **Astatická (bez vyrovnání)** – při trvalém vstupu výstup **roste pořád**, sama se neustálí. Napouštím nádrž bez odtoku → hladina stoupá, dokud nepřeteče; motor se točí → poloha se mění bez konce.
- **Dopravní zpoždění** – soustava zareaguje až **po nějaké době**, protože změna musí „dojet“ (teplá voda dlouhým potrubím, materiál po dopravníku). Regulátor mezitím nevidí účinek svého zásahu, a proto se taková soustava reguluje obtížně.

Jak se soustava popisuje:
- **Přechodová charakteristika** – graf, jak výstup reaguje na **skokovou změnu vstupu** (např. topení náhle zapnu naplno). Z ní se vyčtou další parametry.
- **Zesílení (K)** – o kolik se nakonec změní výstup, když změním vstup o jednotku (kotel o 1 kW víc → místnost o 2 °C teplejší).
- **Časová konstanta (T)** – jak rychle soustava reaguje; za dobu T výstup urazí asi **63 %** cesty k nové ustálené hodnotě. Velká T = pomalá soustava (velká místnost), malá T = rychlá (malý motor).

## Nespojité regulátory
Nespojitý regulátor nemá plynulý výstup, umí jen několik pevných stavů.
- **Dvoupolohový** – jen **zapnuto / vypnuto** (termostat žehličky, lednice, bojler).
  - **Hystereze** = rozdíl mezi bodem zapnutí a vypnutí. Termostat nastavený na 21 °C zapne topení při 20,5 °C a vypne až při 21,5 °C. Bez hystereze by kolem 21 °C cvakal stále dokola a relé by se rychle opotřebilo.
  - Teplota proto nikdy nestojí přesně na 21 °C, ale stále **kolísá** mezi 20,5 a 21,5 °C – to je u dvoupolohové regulace normální.
- **Třípolohový** – tři stavy: topení / vypnuto / chlazení, nebo motor vpřed / stop / vzad.

## Spojité regulátory
Spojitý regulátor mění akční veličinu **plynule** (ventil otevře na 37 %, kotel jede na 60 %). Skládá se ze tří složek, každá reaguje na něco jiného:

| Složka | Na co reaguje | Jednoduše | Vlastnosti |
|---|---|---|---|
| **P (proporcionální)** | **současná** velikost odchylky | „čím větší chyba, tím silnější zásah“ (u = K_P · e) | rychlá reakce; u statických soustav zůstane **trvalá odchylka**; příliš velké zesílení K_P → kmitání |
| **I (integrační)** | **minulost** – součet odchylek v čase | „chyba trvá dlouho, tak přidávám dál“ | **odstraní trvalou odchylku**; je pomalejší a zvyšuje sklon ke kmitání; hrozí **wind-up** |
| **D (derivační)** | **budoucnost** – jak rychle se odchylka mění | „blížím se k cíli rychle, tak už brzdím“ | tlumí překmity a zrychluje ustálení; zesiluje šum snímače, proto se **nikdy nepoužívá samostatně** |

- **Zesílení (K_P, K_I, K_D)** – konstanty regulátoru, které určují, jak silně jednotlivé složky zasahují. Jejich nastavení se říká **seřízení regulátoru**.
- **Trvalá (ustálená) regulační odchylka** – rozdíl, který zůstane i po uklidnění. Samotný P regulátor potřebuje nějakou odchylku, aby vůbec dával nenulový zásah (při e = 0 by topení vypnul), proto se na žádanou hodnotu nikdy úplně nedostane.
- **Wind-up** – když je akční člen už na maximu (ventil otevřený naplno) a odchylka trvá, I složka dál „nasčítává“ obrovskou hodnotu. Až se odchylka otočí, trvá dlouho, než se to „odčítá“ → velký překmit. Řeší se **anti-wind-up** (zastavení integrace na mezi).

### Kombinace
| Regulátor | Použití |
|---|---|
| **P** | jednoduché soustavy, kde nevadí malá odchylka |
| **PI** | **nejčastější v praxi** – teplota, tlak, průtok, otáčky |
| **PD** | polohování, kde je potřeba rychlost |
| **PID** | náročné soustavy – motory, drony, procesní regulace |

### Jak PID pracuje v PLC nebo mikrořadiči
Číslicový regulátor nepočítá spojitě, ale v **pravidelných krocích** (např. každých 100 ms). V každém kroku:
1. Změří regulovanou veličinu a spočítá odchylku (žádaná − skutečná).
2. **P** část vezme odchylku a vynásobí ji svou konstantou.
3. **I** část přičte aktuální odchylku k dosavadnímu „součtu chyb“ a ten vynásobí svou konstantou.
4. **D** část porovná odchylku s tou z minulého kroku – jak rychle se mění.
5. Všechny tři části sečte, výsledek omezí na rozsah akčního členu (0–100 %) a pošle ho ven (např. jako PWM nebo 4–20 mA).

V PLC se PID nepíše ručně – používá se hotový **funkční blok** (Siemens PID_Compact), kterému se zadá žádaná hodnota, vstup ze snímače a konstanty.

### Jak složky PID fungují – příklad tempomatu
- **P**: auto jede 80 km/h, požadováno 90 km/h → odchylka 10 km/h → přidá plyn úměrně odchylce. Čím blíž cíli, tím méně přidává – do kopce ale nikdy úplně nedojede (zůstane např. 88 km/h = trvalá odchylka).
- **I**: dokud odchylka trvá, plyn se pomalu přidává dál, až se auto dostane přesně na 90 km/h.
- **D**: když rychlost rychle roste, regulátor plyn předem ubere, aby auto nepřejelo na 95 km/h (tlumí překmit).

## Kvalita regulace – přechodový děj
**Přechodový děj** je to, co se děje mezi změnou (např. přenastavení termostatu) a novým ustáleným stavem. Kvalitu regulace hodnotíme podle něj:
- **Doba náběhu** – za jak dlouho regulovaná veličina poprvé doroste k žádané hodnotě
- **Překmit** – o kolik žádanou hodnotu „přestřelí“, v procentech (chci 22 °C, místnost se vyhřeje na 23 °C)
- **Doba regulace (ustálení)** – za jak dlouho se veličina uklidní v toleranci kolem žádané hodnoty (obvykle ±2–5 %)
- **Trvalá regulační odchylka** – rozdíl, který zůstane po ustálení
- **Počet kmitů** – kolikrát veličina přejde přes žádanou hodnotu, než se uklidní

![Přechodový děj regulace po změně žádané hodnoty](img/spi/12-prechod.svg)
: Termostat se v čase 0 přenastaví z 20 na 22 °C. Modrá křivka je skutečná teplota: nejdřív roste (**doba náběhu** končí, když poprvé dosáhne 22 °C), pak žádanou hodnotu „přestřelí“ (**překmit**), několikrát se zhoupne kolem ní a nakonec zůstane v zeleném pásmu tolerance – tím končí **doba regulace**. Teplota se ustálila přesně na 22 °C, takže **trvalá odchylka** tu není.

Dobrý regulátor je **rychlý, s malým nebo žádným překmitem a bez trvalé odchylky** – tyto požadavky jdou často proti sobě a nastavení je kompromis.

## Stabilita
**Stabilní systém** se po vychýlení (poruše nebo změně žádané hodnoty) sám vrátí do klidu, do **ustáleného stavu**. Nestabilní systém se místo toho rozkmitá nebo „uteče“ – regulace pak nejen nepomáhá, ale škodí.

| Stav | Chování | Příklad (sprcha) |
|---|---|---|
| **Stabilní, aperiodický** | ustálí se plynule **bez překmitu**, ale pomaleji (aperiodický = bez kmitů) | kohoutkem točím opatrně, voda se pomalu ohřeje přesně na správnou teplotu |
| **Stabilní, tlumené kmity** | jednou dvakrát překmitne, kmity rychle **zanikají** – v praxi nejčastější kompromis | voda je chvíli moc teplá, pak trochu studená, pak správná |
| **Na mezi stability** | kmitá **pořád stejně** (netlumené kmity stálé amplitudy) | voda je pořád střídavě horká a studená |
| **Nestabilní** | kmity nebo výstup se **zvětšují** nade všechny meze | točím čím dál prudčeji, výkyvy jsou stále větší |

![Čtyři typy chování regulačního obvodu](img/spi/12-stabilita.svg)
: Odezva na stejnou změnu žádané hodnoty (červená čára) u čtyř různě nastavených regulátorů. Nahoře dva stabilní případy – vlevo pomalý bez překmitu, vpravo rychlejší s tlumenými kmity. Dole vlevo kmity, které nezanikají (mez stability), vpravo kmity, které rostou (nestabilní). Čím prudčeji regulátor zasahuje (větší zesílení), tím víc se chování posouvá zleva nahoře ke spodnímu pravému obrázku.

- Příčiny nestability: **příliš velké zesílení** (regulátor zasahuje moc prudce), velké **dopravní zpoždění** (regulátor reaguje na starou informaci), příliš silná I složka
- Stabilitu lze ověřit zkouškou – změnou žádané hodnoty nebo vyvolanou poruchou – a sledováním průběhu; prakticky se regulátor nastavuje s **rezervou**, aby kmitání nehrozilo ani při změně podmínek.

## Nastavení (seřízení) regulátoru
Seřídit regulátor znamená najít vhodné konstanty K_P, K_I, K_D pro konkrétní soustavu.
- **Ziegler–Nichols** – I a D se vypnou a zesílení P se zvyšuje, dokud regulace nezačne trvale kmitat (**mez stability**). Z tohoto **kritického zesílení** a doby jednoho kmitu se podle tabulky spočítají konstanty P, I a D.
- **Podle přechodové charakteristiky** – na soustavu se pustí skok, z grafu odezvy se odečte zesílení, časová konstanta a zpoždění, a z nich se konstanty vypočítají.
- **Experimentálně** – nejdřív se nastaví P (rychlost bez kmitání), pak se přidá I (odstraní trvalou odchylku), nakonec D (utlumí překmit).
- **Autotuning** – regulátor nebo PLC (blok PID_Compact u Siemens) si soustavu sám „osahá“ zkušebním zásahem a konstanty nastaví automaticky.

## Příklady regulace
- **Teplota** – termostat (dvoupolohový), kotel s ekvitermní regulací (PI), hotend 3D tiskárny (PID)
- **Tempomat** – rychlost auta (PI/PID)
- **Otáčky motoru** – frekvenční měnič se zpětnou vazbou
- **Poloha** – servomotor, drony (stabilizace PID)
- **Hladina, tlak, průtok** – vodárny, chemický průmysl

## Regulátory v praxi
- **Kompaktní (panelový) regulátor** – samostatný přístroj s displejem, vstupem pro čidlo (Pt100, termočlánek) a výstupem (relé, SSR, 4–20 mA); pece, sušárny, vstřikovací lisy.
- **PLC** – regulace jako funkční blok (např. PID_Compact u Siemens) s autotuningem, často desítky regulačních smyček v jednom PLC.
- **Mikrořadič** – PID v programu (3D tiskárna, dron, robot balancující na dvou kolech).
- **Ekvitermní regulace** vytápění – kotel nastavuje teplotu vody v radiátorech podle **venkovní teploty** (čím větší mráz, tím teplejší voda), prostorový termostat pak dolaďuje. Část podle venkovní teploty je ovládání (místnost neměří), termostat je regulace – jde tedy o kombinaci obojího.
- **Klimatizace serveroven** – regulace teploty a vlhkosti, otáčky ventilátorů řízené měničem.

## Typické chyby a problémy regulace
| Problém | Projev | Řešení |
|---|---|---|
| Příliš velké zesílení | kmitání kolem žádané hodnoty | snížit P |
| Chybí I složka | trvalá odchylka | přidat I |
| Příliš silná I složka, **wind-up** | velké překmity po dlouhém nasycení | omezit integraci (anti-wind-up) |
| Šum snímače | neklidný akční zásah | filtrace, menší D |
| Dopravní zpoždění | pomalá a kmitavá regulace | pomalejší nastavení, snímač blíž |

## Srovnání typů regulátorů
| Regulátor | Výhody | Nevýhody | Použití |
|---|---|---|---|
| **Dvoupolohový** | jednoduchý, levný | kmitání kolem žádané hodnoty, opotřebení spínače | termostat, lednice, žehlička |
| **P** | rychlá reakce | trvalá regulační odchylka | jednoduché polohování |
| **PI** | odstraní trvalou odchylku | pomalejší, sklon k překmitu | teplota, tlak, průtok |
| **PD** | rychlý, tlumí kmity | citlivý na šum, ponechá odchylku | polohování |
| **PID** | nejlepší kvalita regulace | složitější nastavení | průmyslové procesy, drony, motory |

## Historie regulace
- **Starověk** – plovákové regulátory vodních hodin.
- **1788** – Wattův odstředivý regulátor otáček parního stroje.
- **1922** – Minorsky popsal PID regulátor pro řízení lodí.
- **Současnost** – číslicové regulátory v PLC a mikrořadičích, samočinné ladění (autotuning), prediktivní řízení.

## Regulace v IT
- **Ventilátory v PC** – regulace otáček podle teploty procesoru (křivka v UEFI).
- **Klimatizace serverovny** – regulace teploty a vlhkosti.
- **Napájecí zdroj** – zpětnovazební regulace výstupního napětí.
- **Síťové protokoly** – TCP mění rychlost odesílání podle ztrát paketů (řízení zahlcení), což je také zpětná vazba.
`
    },
    {
      n: 13,
      title: "Základy počítačů",
      body: `
> **Shrnutí:** **Počítač** je zařízení, které podle **programu** zpracovává **data**: přijímá vstupy, provádí výpočty a vrací výstupy. Většina dnešních počítačů vychází z **von Neumannovy architektury** – procesor, operační paměť, vstupní a výstupní zařízení propojené **sběrnicemi**, program i data ve stejné paměti. Data jsou uložena ve **dvojkové soustavě** (bity, bajty).

> **Analogie:** Počítač funguje jako kuchař v kuchyni. **Procesor** je kuchař, **program** je recept, **data** jsou suroviny, **operační paměť** je pracovní linka (rychle po ruce, ale omezená a po skončení se uklidí), **disk** je spíž (velká, trvalá, ale dál) a **sběrnice** jsou cesty, kterými se suroviny nosí.

## Historie – generace počítačů
| Generace | Období | Technologie | Příklad |
|---|---|---|---|
| 0. | do 1945 | mechanické, **relé** | Z3 (Konrad Zuse) |
| 1. | 1945–1955 | **elektronky** | ENIAC, v ČR EPOS 1 (SAPO – převážně reléový) |
| 2. | 1955–1965 | **tranzistory** | IBM 7090 |
| 3. | 1965–1980 | **integrované obvody** | IBM System/360 |
| 4. | od 1971 | **mikroprocesory** (VLSI) | Intel 4004, IBM PC (1981) |
| 5. | současnost | paralelismus, AI, mobilní zařízení | vícejádrové CPU, GPU |

- Každá generace přinesla **menší, rychlejší, levnější a spolehlivější** spínací prvek: relé (mechanický kontakt) → elektronka (žhavená, velká, často se pálila) → tranzistor → mnoho tranzistorů na jednom čipu (integrovaný obvod) → celý procesor na jednom čipu (mikroprocesor).
- ENIAC (1946) vážil asi 27 tun, měl přes 17 000 elektronek a spotřebu kolem 150 kW; dnešní mobil je milionkrát výkonnější.

## Von Neumannova architektura (1945)
![Von Neumannova architektura](img/spi/13-vonneumann.svg)
: Uprostřed je procesor (Central Processing Unit) se dvěma částmi: **řadič** (Control Unit) a **ALU** (Arithmetic/Logic Unit). Pod ním **paměť** (Memory Unit), ve které jsou společně program i data – šipky ukazují, že s ní procesor komunikuje oběma směry. Vlevo **vstupní** (Input Device) a vpravo **výstupní zařízení** (Output Device).

~~~text
          ┌──────────── PROCESOR (CPU) ───────────┐
          │   ŘADIČ (CU)  ◄──►  ALU   + registry  │
          └───────────────────┬───────────────────┘
                              │  sběrnice (adresová, datová, řídicí)
       ┌──────────────────────┼──────────────────────┐
  [OPERAČNÍ PAMĚŤ]       [VSTUPNÍ ZAŘ.]         [VÝSTUPNÍ ZAŘ.]
  program + data
~~~

### Principy
- **Řadič (CU)** – „dirigent“: čte instrukce, dekóduje je a řídí ostatní části, co a kdy mají dělat.
- **ALU (aritmeticko-logická jednotka)** – „kalkulačka“: sčítá, odečítá, porovnává, provádí logické operace AND/OR.
- **Registry** – několik nejrychlejších paměťových míst přímo v procesoru, kde jsou právě zpracovávaná čísla.
- Počítač se skládá z **řadiče, ALU, paměti, vstupních a výstupních zařízení**
- **Program a data** jsou ve **společné paměti** → program lze měnit bez přestavby stroje
- Instrukce se vykonávají **postupně (sekvenčně)**, jedna po druhé
- Paměť je rozdělena na **buňky s adresami**
- Práce ve **dvojkové soustavě**
- Nevýhoda: **von Neumannovo úzké hrdlo** – program a data sdílejí jednu sběrnici. Procesor je mnohem rychlejší než paměť a často čeká, až mu data „dojdou“ – jako rychlý kuchař, kterému suroviny nosí jediný pomocník po úzké chodbě. Řeší se to rychlou mezipamětí **cache**.

### Harvardská architektura
- **Oddělená paměť** a sběrnice pro **program a data** → současný přístup, rychlejší
- Mikrořadiče (AVR, PIC), DSP; moderní CPU ji používají uvnitř (**oddělená cache L1 pro instrukce a data**)

### Jak počítač vykonává program – instrukční cyklus
1. **Načtení (fetch)** – řadič podle **čítače instrukcí** (registr, který ukazuje adresu další instrukce, „záložka v receptu“) přečte z paměti další instrukci.
2. **Dekódování (decode)** – řadič zjistí, co má instrukce udělat a s jakými daty.
3. **Vykonání (execute)** – ALU provede operaci (sečte, porovná…), případně se načtou nebo zapíšou data do paměti.
4. **Uložení výsledku** a posun čítače instrukcí na další instrukci (nebo skok).
Tento cyklus se opakuje miliardykrát za sekundu. Moderní procesory zpracovávají více instrukcí najednou v různých fázích (**pipeline** – jako výrobní linka, kde se zároveň jedna instrukce načítá, druhá dekóduje a třetí vykonává) a na více jádrech.

## Hlavní části počítače
| Část | Funkce | Kde ve skříni |
|---|---|---|
| **Procesor (CPU)** | vykonává instrukce, počítá | patice na základní desce – SPI 16 |
| **Operační paměť (RAM)** | dočasně uchovává běžící programy a data | sloty DIMM – SPI 18 |
| **Základní deska** | propojuje všechny součásti | SPI 15 |
| **Úložiště** | trvalé uložení dat | SSD, HDD – SPI 19, 20 |
| **Grafická karta** | vytváří obraz | PCIe slot nebo v CPU – SPI 21 |
| **Zdroj** | převádí 230 V AC na stejnosměrná napětí | SPI 14 |
| **Periferie** | vstup a výstup | klávesnice, myš, monitor, tiskárna |

### Příklad – co se děje při otevření dokumentu
Uživatel klikne myší (vstupní zařízení → přerušení). Operační systém načte program a dokument z **SSD** do **RAM**, procesor vykonává instrukce programu z RAM (přes rychlou **cache**), grafická karta vykreslí okno do **monitoru**. Při uložení putují data zpět na SSD. Každá část má jinou rychlost – proto paměti tvoří **hierarchii**: registry → cache → RAM → SSD → HDD/síť (čím rychlejší, tím menší a dražší).

## Sběrnice
**Sběrnice** = soustava vodičů pro přenos informací mezi částmi počítače.

> **Analogie:** Při čtení z paměti procesor po **adresové** sběrnici řekne „číslo domu“ (adresu), po **řídicí** sběrnici „chci číst“ a paměť pošle obsah po **datové** sběrnici zpět. Šířka adresové sběrnice určuje, kolik „domů“ lze očíslovat.
| Sběrnice | Směr | Co přenáší |
|---|---|---|
| **Datová** | obousměrná | data a instrukce; šířka 8/16/32/64 bitů |
| **Adresová** | z CPU | adresu paměťové buňky nebo zařízení; šířka určuje adresovatelný prostor (32 bit = 4 GiB) |
| **Řídicí** | obousměrná | řídicí signály – čtení/zápis, hodiny, přerušení, reset |

- **Paralelní** sběrnice (PCI, PATA) – více vodičů najednou, problém s přeslechy a synchronizací při vysokých frekvencích
- **Sériové** sběrnice (PCIe, SATA, USB) – data po jednom páru, ale velmi vysokou frekvencí → dnes převládají. U paralelní sběrnice při vysoké frekvenci nedorazí bity po různých vodičích přesně současně a vodiče se navzájem ruší; sériový přenos tento problém nemá.
- Parametry: **šířka** (bity), **frekvence** (MHz), **propustnost** (GB/s)

## Reprezentace dat
- **Bit** – 0/1, nejmenší jednotka; **bajt (B)** = 8 bitů
- Předpony: **kB = 1000 B** (SI) × **KiB = 1024 B** (binární); výrobci disků používají SI → „chybějící“ kapacita
- Soustavy: **dvojková**, **šestnáctková** (1 hexa číslice = 4 bity), desítková
- Znaky: **ASCII** (7 bit), **Unicode / UTF-8** (1–4 bajty, čeština)
- Celá čísla – **doplňkový kód** pro záporná (nejvyšší bit určuje znaménko, díky tomu procesor odčítá stejnou sčítačkou); reálná čísla – **plovoucí řádová čárka** (IEEE 754 – číslo se ukládá jako mantisa a exponent, podobně jako vědecký zápis 1,5 · 10³)
- Proč **dvojková** soustava: elektronika snadno a spolehlivě rozliší jen dva stavy – je napětí / není napětí. Rozlišovat deset úrovní by bylo citlivé na rušení.
- Proč **šestnáctková**: dlouhá dvojková čísla jsou nepřehledná; jedna hexa číslice zastoupí přesně 4 bity, takže bajt se zapíše dvěma znaky (11111111 = FF). Používá se u adres paměti, barev (#FF0000) nebo MAC adres.

| Desítkově | Dvojkově | Hexa |
|---|---|---|
| 10 | 1010 | A |
| 15 | 1111 | F |
| 255 | 1111 1111 | FF |

## Software
- **Firmware** – program v zařízení (UEFI/BIOS)
- **Operační systém** – správa HW, procesů, paměti, souborů (Windows, Linux, macOS, Android)
- **Aplikační software**, ovladače (drivers)
- Úrovně jazyků: **strojový kód** → assembler → vyšší jazyky (C, Python) – překladač / interpret
  - **Strojový kód** – jedničky a nuly, kterým procesor přímo rozumí.
  - **Assembler** – strojové instrukce zapsané zkratkami (MOV, ADD), každý příkaz = jedna instrukce.
  - **Překladač (kompilátor)** převede celý program předem na strojový kód (C, C++); **interpret** čte a vykonává program řádek po řádku za běhu (Python, JavaScript).

## Von Neumann × Harvard – srovnání
| Vlastnost | Von Neumannova | Harvardská |
|---|---|---|
| Paměť | společná pro program i data | oddělená pro program a data |
| Sběrnice | jedna | dvě (souběžný přístup) |
| Rychlost | omezena „úzkým hrdlem“ sběrnice | vyšší, instrukce a data se čtou současně |
| Složitost | jednodušší | složitější |
| Použití | klasické PC (na úrovni RAM) | mikrořadiče (AVR, PIC), DSP |
| Moderní procesory | **modifikovaná harvardská** – oddělená cache L1 pro instrukce a data, společná RAM | |

## Druhy počítačů
| Druh | Charakteristika |
|---|---|
| **Superpočítač** | tisíce procesorů, vědecké výpočty, meteorologie |
| **Mainframe** | sálové počítače, banky, vysoká spolehlivost |
| **Server** | poskytuje služby v síti – PSS 17 |
| **Pracovní stanice / desktop** | výkonný stolní počítač |
| **Notebook, tablet, smartphone** | mobilní, úsporné (často ARM) |
| **Vestavěné (embedded)** | mikrořadiče v zařízeních – SPI 8 |

## Výkon počítače
- **Frekvence** procesoru (GHz), počet jader, **IPC** (instrukcí za takt). Výkon ≈ frekvence × IPC × počet využitých jader – proto může procesor s nižší frekvencí, ale novější architekturou, být rychlejší.
- Jednotky: **FLOPS** (operace v plovoucí čárce), MIPS
- **Benchmarky** – Cinebench, Geekbench, 3DMark
- Výkon určuje nejslabší článek (**úzké hrdlo**) – např. pomalý disk nebo málo RAM

## Vývoj a trendy
- **Moorův zákon** – počet tranzistorů na čipu se zhruba každé dva roky zdvojnásobuje. Zpomaluje se, protože se blížíme fyzikálním limitům (označení „3 nm“ je už jen obchodní název generace výroby, skutečné rozměry tranzistorů jsou desítky nm).
- Místo zvyšování frekvence (od roku 2005 kolem 3–5 GHz kvůli teplu) se zvyšuje **počet jader** a přidávají se specializované jednotky – **GPU**, **NPU** pro umělou inteligenci, kodéry videa.
- **ARM** procesory (mobily, Apple M, servery) konkurují x86 díky nízké spotřebě.
- **Cloud a virtualizace** – výpočetní výkon se pronajímá podle potřeby.
- Do budoucna **kvantové počítače** pro specifické úlohy (kryptografie, simulace molekul).

## Počítač jako systém – shrnutí pro výklad
Při výkladu je dobré postupovat od obecného ke konkrétnímu: co je počítač a jak se vyvíjel → von Neumannova architektura a její principy → jak probíhá vykonání instrukce → hlavní části a jejich propojení sběrnicemi → jak jsou uložena data → software → druhy počítačů a výkon. U každé části uvést **praktický příklad** z běžného PC.

## Výhody a nevýhody von Neumannovy architektury
- **Výhody:** univerzálnost (stejný hardware pro libovolný program), jednoduchost, program lze měnit bez změny zapojení, program může zpracovávat jiný program (kompilátor).
- **Nevýhody:** **von Neumannovo úzké hrdlo** – procesor čeká na data z paměti; program a data ve stejné paměti umožňují útoky typu **přetečení bufferu** (proto ochrana NX bit).

## Souvislosti s dalšími otázkami
- **Číslicová technika (SPI 4)** – procesor je složený z logických obvodů, data jsou ve dvojkové soustavě.
- **Procesor a mikroarchitektury (SPI 16, 17)** – detailní popis ALU, řadiče a zrychlování.
- **Paměti (SPI 18–20)** – paměťová hierarchie od registrů po disky.
- **Periferie (SPI 21–26)** – vstupní a výstupní zařízení připojená přes sběrnice.

## Základní pojmy pro výklad
- **Hardware** – fyzické části, **software** – programy, **firmware** – program uložený v zařízení (UEFI).
- **Bit, bajt**, slovo (32/64 bitů), adresa, instrukce.
- **Taktovací frekvence** – kolik cyklů procesor provede za sekundu (GHz = miliardy).
- **Ovladač (driver)** – program, přes který OS komunikuje s hardwarem.
`
    },
    {
      n: 14,
      title: "Napájecí zdroje počítačů",
      body: `
> **Shrnutí:** **Počítačový zdroj (PSU)** převádí střídavé síťové napětí **230 V AC** na stejnosměrná napětí **+12 V, +5 V, +3,3 V** pro komponenty. Dnešní zdroje jsou **spínané** – lehké a účinné (certifikace **80 PLUS**). Hlavní parametry: **výkon (W)**, **účinnost**, rozdělení výkonu na větve (hlavně 12 V), **konektory** a ochrany. Výpadkům sítě brání **UPS**.

> **Analogie:** Zdroj je jako úpravna vody pro dům. Ze sítě přitéká „voda“ ve tvaru, který komponenty neumí použít (střídavé 230 V), zdroj ji upraví, rozdělí do několika potrubí s různým tlakem (12 V, 5 V, 3,3 V) a hlídá, aby nikde netekla moc velká nebo „špinavá“ voda.

### Základní pojmy
- **AC / DC** – střídavý proud mění směr (v síti 50× za sekundu), stejnosměrný teče stále jedním směrem; elektronika potřebuje DC.
- **Usměrňovač** – diody převedou střídavé napětí na stejnosměrné (pulzující), **kondenzátory** ho vyhladí.
- **Výkon** P = U · I – kolik energie za sekundu zdroj dodá (W).
- **Účinnost** – kolik procent energie odebrané ze sítě se dostane do komponent; zbytek se změní na teplo.
- **Zvlnění (ripple)** – zbytkové kolísání výstupního napětí; čím menší, tím lépe.
- **Hold-up time** – jak dlouho zdroj udrží výstup po krátkém výpadku sítě (běžně ≥ 16 ms).

## Výstupní napětí
![Počítačový zdroj s kabeláží a konektory (menší formát z all-in-one PC)](img/spi/14-zdroj.jpg)
: Zdroj v kovovém krytu s ventilačními otvory, ze kterého vede svazek kabelů zakončený konektory. Tento kus je menší proprietární formát z all-in-one počítače Acer Aspire Z5763, princip je ale stejný jako u ATX: z 230 V AC vyrábí stejnosměrná napětí 12 V, 5 V a 3,3 V. Barvy vodičů: žlutá 12 V, červená 5 V, oranžová 3,3 V, černá zem. Nálepka na boku je produktová nálepka počítače (Windows 7, Core i5, NVIDIA…), štítek s výkonem a proudy zdroje na fotce vidět není.

| Napětí | Barva vodiče | Napájí |
|---|---|---|
| **+12 V** | žlutá | **CPU (přes VRM), GPU**, motory disků a ventilátory – **největší zátěž** |
| **+5 V** | červená | USB, starší disky, logika |
| **+3,3 V** | oranžová | paměti, čipset, M.2, PCIe sloty |
| **+5 VSB** (standby) | fialová | napájení v režimu spánku, probouzení (Wake-on-LAN, USB) |
| **−12 V** | modrá | historické (RS-232) |
| **GND** | černá | zem |
| **PS_ON** | zelená | zapnutí zdroje (spojením se zemí) |
| **PWR_OK** | šedá | signál „napětí v pořádku“ pro desku |

### Proč tolik různých napětí
Každá součástka potřebuje jiné napětí: motory a výkonné obvody pracují s 12 V, protože při vyšším napětí stačí pro stejný výkon menší proud a tenčí vodiče. Logické obvody historicky používaly 5 V, novější 3,3 V a samotný procesor potřebuje kolem 1 V. Trend je jednoduchý – zdroj dodává hlavně **12 V** a menší napětí si vyrábějí měniče přímo na desce nebo v kartách (nový standard **ATX12VO** dodává jen 12 V).

## Lineární vs. spínaný zdroj
| | **Lineární** | **Spínaný** |
|---|---|---|
| Princip | transformátor 50 Hz → usměrnění → stabilizace | usměrnění sítě → rychlé spínání (**desítky až stovky kHz**) → malý transformátor → usměrnění |
| Účinnost | nízká (30–60 %) | **vysoká (80–95 %)** |
| Hmotnost a rozměry | velký, těžký | **malý, lehký** |
| Rušení | minimální | vysokofrekvenční rušení – nutné filtry |
| Použití | audio, laboratorní | **PC, nabíječky, notebooky** |

### Blokové schéma spínaného zdroje
~~~text
230 V AC → [EMI filtr] → [usměrňovač + PFC] → [kondenzátory ~325 V DC]
        → [spínací tranzistory (MOSFET), PWM] → [VF transformátor]
        → [usměrnění + filtrace] → +12 V / +5 V / +3,3 V
                    ↑                       │
                    └─── [regulace PWM] ◄───┘ (zpětná vazba přes optočlen)
~~~
- **EMI filtr** – potlačí rušení do sítě
- **Aktivní PFC** (korekce účiníku) – odběr proudu blízký sinusovce, účiník ~0,99. Bez PFC by zdroj odebíral proud jen v krátkých špičkách na vrcholu sinusovky, což zatěžuje rozvodnou síť a vodiče; PFC rozloží odběr rovnoměrně.
- **Transformátor** – zajišťuje **galvanické oddělení** od sítě
- Moderní zdroje: **DC-DC převodníky** – vyrábí jen 12 V a z něj 5 V a 3,3 V (stabilnější napětí)

### Jak spínaný zdroj funguje – slovně
1. Síťové napětí projde **filtrem** a **usměrňovačem** – vznikne stejnosměrné napětí asi 325–400 V, uložené ve velkém kondenzátoru.
2. **Tranzistory** toto napětí velmi rychle zapínají a vypínají (desítky až stovky tisíc krát za sekundu).
3. Takto „nasekané“ napětí jde do **malého transformátoru** – při vysoké frekvenci stačí transformátor mnohonásobně menší a lehčí než u lineárního zdroje na 50 Hz.
4. Na výstupu se napětí znovu **usměrní a vyhladí** (diody, cívky, kondenzátory).
5. **Regulace** sleduje výstupní napětí a mění poměr doby sepnutí a vypnutí (PWM) – když počítač odebírá víc, tranzistory spínají déle.
Tento princip mají i nabíječky mobilů a adaptéry notebooků – proto jsou tak malé.

## Parametry zdroje
- **Jmenovitý výkon** (W) – součet spotřeby komponent + rezerva 20–30 % (herní PC 650–1000 W, kancelářské 400 W)
- **Výkon na větvi 12 V** – rozhodující (CPU + GPU)
- **Účinnost** – certifikace **80 PLUS**
- **Modularita** – nemodulární / semimodulární / **plně modulární** (odpojitelné kabely, lepší proudění vzduchu)
- **Hlučnost** – ventilátor 120/140 mm, pasivní (fanless) režim
- **Kvalita**: kondenzátory (japonské), stabilita napětí, zvlnění (ripple), **hold-up time**
- **Formát (form factor)**: **ATX**, SFX (malé skříně), TFX, serverové redundantní

## Certifikace 80 PLUS (účinnost při 230 V, 50 % zátěže)
| Úroveň | Účinnost cca |
|---|---|
| 80 PLUS (White) | 85 % |
| Bronze | 88 % |
| Silver | 90 % |
| **Gold** | **92 %** (běžný doporučený standard) |
| Platinum | 94 % |
| Titanium | 96 % |

Nižší účinnost = více **odpadního tepla** a vyšší spotřeba. Nově i certifikace **Cybenetics** (účinnost + hluk).

Příklad: počítač potřebuje 450 W. Zdroj s účinností 85 % odebere ze sítě asi 530 W (80 W teplo), zdroj s účinností 92 % asi 490 W (40 W teplo). Rozdíl je znát na účtu za elektřinu i na hluku ventilátoru.

## Konektory
| Konektor | Piny | Napájí |
|---|---|---|
| **ATX 24pin** (20+4) | 24 | základní deska |
| **EPS / ATX12V 8pin** (4+4) | 4–8 | procesor (VRM) |
| **PCIe 6+2pin** | 6/8 | grafická karta (75 W / 150 W) |
| **12VHPWR / 12V-2x6** | 16 (12+4) | moderní GPU, až **600 W** (ATX 3.0/3.1) |
| **SATA** | 15 | SSD, HDD, optické mechaniky |
| **Molex** | 4 | starší zařízení, ventilátory |

## Ochrany zdroje
- **OVP** – přepětí, **UVP** – podpětí
- **OCP** – nadproud, **OPP** – přetížení
- **SCP** – zkrat, **OTP** – přehřátí
- Zkratky vycházejí z angličtiny: Over Voltage, Under Voltage, Over Current, Over Power, Short Circuit, Over Temperature Protection.
- Pojistka, varistor proti přepětí ze sítě

Kvalitní zdroj při poruše (zkrat, přetížení) **bezpečně vypne** výstupy. Levný zdroj bez ochran může při poruše poslat síťové nebo zvýšené napětí do komponent a zničit základní desku, grafiku i disky.

## Napájení komponent na desce
- **VRM** (Voltage Regulator Module) na základní desce převádí 12 V na ~1,0–1,4 V pro CPU (vícefázový spínaný měnič – několik menších měničů se střídá, každý nese část proudu, takže se méně zahřívají a napětí je stabilnější)
- Notebooky – **externí adaptér** (19–20 V) nebo **USB-C Power Delivery** (až 100 W / 240 W)

## Formáty zdrojů a modularita
| Formát | Popis | Použití |
|---|---|---|
| **ATX** | standardní velikost 150 × 86 mm | běžné stolní PC |
| **SFX / SFX-L** | menší rozměry | malé skříně (mini-ITX) |
| **TFX, Flex ATX** | úzké a dlouhé | kancelářské slim PC |
| **Redundantní serverový** | dva výměnné moduly (hot-swap) | servery, při poruše jednoho jede druhý |
| **Externí adaptér** | mimo počítač, 19–20 V nebo USB-C PD | notebooky, mini PC, síťové prvky |

- **Nemodulární** – všechny kabely napevno, levné, horší proudění vzduchu.
- **Semi-modulární** – napevno jen 24pin a CPU, ostatní podle potřeby.
- **Plně modulární** – všechny kabely odpojitelné, čistá kabeláž.
- Norma **ATX 3.0/3.1** přinesla konektor **12V-2x6 (12VHPWR)** pro výkonné grafické karty až 600 W a lepší odolnost proti krátkodobým špičkám odběru.

## UPS – záložní zdroj
| Typ | Princip | Vlastnosti |
|---|---|---|
| **Offline (standby)** | normálně síť, při výpadku přepne na baterii | levná, přepnutí několik ms – domácí PC |
| **Line-interactive** | navíc **AVR** (vyrovnává kolísání napětí) | kancelář, malé servery |
| **Online (dvojitá konverze)** | stále napájí přes usměrňovač a střídač | **bez přepnutí**, čisté napětí – servery, datacentra |

- **UPS (Uninterruptible Power Supply)** = baterie + střídač; při výpadku sítě dodává napětí z baterie, aby se počítač stihl bezpečně vypnout nebo přečkal krátký výpadek.
- Parametry: výkon **VA / W**, doba zálohy, tvar výstupu (**čistá sinusovka** × aproximovaná)
- **VA × W**: VA je zdánlivý výkon (napětí × proud), W skutečný činný výkon; u počítačů je W obvykle 60–90 % z VA, proto je nutné hlídat obě hodnoty.
- **Aproximovaná sinusovka** – „schodovitý“ průběh, levnější; některé zdroje s aktivním PFC s ní mohou mít potíže, proto je pro kvalitní techniku lepší čistá sinusovka.
- Komunikace s PC přes USB → bezpečné vypnutí systému

## Výpočet a zásady
- Spotřebu sečíst (CPU **TDP**, GPU **TGP**, + ~50–100 W na ostatní) a připočíst rezervu
- **TDP / TGP** – výrobcem udávaný tepelný výkon procesoru / grafiky, přibližně jejich spotřeba pod zátěží (ve špičkách může být vyšší)
- Zdroj má nejvyšší účinnost mezi **40–60 % zátěže**
- Nešetřit na zdroji – levný zdroj může při poruše zničit ostatní komponenty
- **Bezpečnost**: zdroj nerozebírat – kondenzátory drží vysoké napětí i po odpojení

## Příklad – výběr zdroje pro herní PC
- Procesor s TDP 120 W (ve špičce až 180 W), grafická karta 300 W, deska, RAM, SSD, ventilátory asi 75 W → celkem asi **550 W**.
- S rezervou a na krátké proudové špičky grafiky → zdroj **750 W**, **80 PLUS Gold**, standard **ATX 3.1** s konektorem 12V-2x6 pro grafiku.
- Plně modulární – použijí se jen potřebné kabely, lepší proudění vzduchu ve skříni.
- Spotřeba při hraní kolem 450 W → zdroj pracuje kolem 60 % zátěže, v oblasti nejvyšší účinnosti a s tichým ventilátorem.

## Typické poruchy a diagnostika
- **PC nejde zapnout** – zkontrolovat vypínač na zdroji, kabel, zásuvku; test zdroje **propojením zeleného vodiče PS_ON se zemí** (zdroj se roztočí) nebo testerem zdroje.
- **Náhodné restarty pod zátěží** – zdroj nestačí výkonem, stárnoucí kondenzátory, přehřátí.
- **Pískání (coil whine)** – vibrace cívek při určité zátěži, většinou neškodné.
- **Nafouklé kondenzátory** – typická porucha starších zdrojů a desek.
- Bezpečnost: zdroj se **nerozebírá** – kondenzátory na primární straně drží nebezpečné napětí i po odpojení.

## Výhody a nevýhody spínaného zdroje
- **Výhody:** vysoká účinnost (90 % a víc), malé rozměry a hmotnost, široký rozsah vstupního napětí (100–240 V).
- **Nevýhody:** složitost, vysokofrekvenční rušení (nutné filtry), hluk cívek, kratší životnost kondenzátorů.

## Souvislosti
- **Diody a spínací součástky (SPI 2, 3)** – usměrňovač, MOSFETy, optočlen ve zpětné vazbě.
- **Základní deska (SPI 15)** – VRM převádí 12 V na napětí procesoru.
- **PoE (PSS)** – switch napájí zařízení po datovém kabelu, musí mít dostatečně výkonný zdroj (PoE budget).
`
    },
    {
      n: 15,
      title: "Základní desky",
      body: `
> **Shrnutí:** **Základní deska (motherboard)** je hlavní deska plošných spojů, která propojuje a napájí všechny součásti počítače: **procesor** (patice), **paměti** (sloty DIMM), **rozšiřující karty** (PCIe), **úložiště** (M.2, SATA) a vnější konektory. O tom, co deska podporuje, rozhoduje **čipset** a **patice**. Dále obsahuje firmware **UEFI** a napájecí kaskádu **VRM**.

> **Analogie:** Základní deska je jako silniční síť a infrastruktura města. Patice, sloty a konektory jsou „pozemky“ pro jednotlivé budovy (procesor, paměti, karty), vodivé cesty jsou silnice, čipset je dopravní uzel, který řídí provoz k okrajovým čtvrtím, a VRM je rozvodna elektřiny.

### Základní pojmy
- **Patice (socket)** – mechanický a elektrický „držák“ procesoru; každá generace procesorů má svou.
- **Čipset** – pomocný čip, který rozšiřuje možnosti procesoru o další porty (USB, SATA, síť).
- **Slot** – konektor pro zasunutí karty nebo modulu (RAM, grafická karta, M.2 disk).
- **Linka PCIe (lane)** – jeden obousměrný sériový kanál; víc linek = vyšší propustnost (x16 = 16 linek).
- **Firmware UEFI** – program uložený na desce, který po zapnutí otestuje a připraví hardware a spustí operační systém.

## Formáty (form factor)
| Formát | Rozměry | Sloty PCIe | Použití |
|---|---|---|---|
| **E-ATX** | 305 × 330 mm | 7+ | pracovní stanice, servery |
| **ATX** | **305 × 244 mm** | až 7 | **standard** – herní a výkonná PC |
| **Micro-ATX (mATX)** | 244 × 244 mm | až 4 | kancelářská PC |
| **Mini-ITX** | 170 × 170 mm | 1 | malá PC, HTPC |

Formát určuje velikost, umístění montážních otvorů a zadního panelu (I/O shield).

### Jak je deska vyrobena
Základní deska je **vícevrstvá deska plošných spojů** (obvykle 6–10 vrstev mědi oddělených izolací). Vodivé cesty propojují patici, sloty a čipy; rychlé signály (PCIe, paměti) musí mít přesně stejnou délku a impedanci, jinak by se data poškodila. Součástky jsou osazeny strojově (SMD) a připájeny v peci.

## Hlavní části základní desky
![Popsané části základní desky](img/spi/15-deska.svg)
: Starší deska z doby kolem roku 2002, popisky anglicky: **CPU Socket** – patice procesoru, **CPU Fan & Heatsink Mounting Points** – úchyty chladiče, **DRAM Memory Slot** – sloty RAM, **Northbridge** a **Southbridge** – čipset, **AGP Slot** – grafická karta, **PCI Slot** – rozšiřující karty, **IDE Connector** – disky a mechaniky, **20-pin ATX Power Connector** – napájení, **CMOS Backup Battery** – baterie pro BIOS a hodiny, **Connectors for Integrated Peripherals** – zadní panel (PS/2, sériový a paralelní port, USB, Ethernet, audio). Dnes AGP a IDE nahradily PCIe a SATA.

| Část | Funkce |
|---|---|
| **Patice (socket)** | uchycení procesoru |
| **Čipset (PCH)** | řadič periferií – USB, SATA, PCIe linky navíc, síť, zvuk |
| **Sloty DIMM** | operační paměť (DDR4 / DDR5) |
| **Sloty PCIe** | grafická karta, síťové a další karty |
| **M.2 sloty** | NVMe SSD (PCIe), Wi-Fi karty |
| **SATA porty** | disky HDD, SSD, optické mechaniky |
| **VRM** | napájení CPU – měniče s tranzistory, cívkami, kondenzátory, chladiče |
| **UEFI/BIOS čip** | firmware (Flash paměť) |
| **Baterie CR2032** | napájí RTC hodiny (a dříve CMOS paměť nastavení) |
| **Napájecí konektory** | ATX 24pin, EPS 8pin |
| **Interní konektory** | front panel, USB headery, ventilátory (4pin PWM), RGB, audio |
| **Zadní panel (I/O)** | USB, LAN (RJ-45), audio, video výstupy, anténa Wi-Fi |
| Integrované řadiče | zvuková karta (Realtek), síťová karta 1–10 GbE, Wi-Fi, Bluetooth |

### Jak spolu části komunikují
- **Procesor** je přímo spojen s **RAM**, s grafickou kartou (PCIe x16) a s prvním **M.2 SSD** – nejrychlejší cesty.
- Ostatní zařízení (další M.2, SATA, USB, síť, zvuk) jsou připojena přes **čipset**, který s procesorem komunikuje jednou linkou (DMI nebo PCIe x4–x8).
- Proto se doporučuje dát systémový disk do M.2 slotu připojeného k procesoru a grafickou kartu do horního slotu x16.
- Některé sloty **sdílejí linky** – obsazení M.2 může vypnout SATA porty nebo zúžit PCIe slot (informace v manuálu desky).

## Patice (sockety)
| Typ | Kontakty | Příklady |
|---|---|---|
| **LGA** (Land Grid Array) | **piny v patici**, na CPU ploška | Intel LGA 1700, **LGA 1851**; AMD **AM5** |
| **PGA** (Pin Grid Array) | **piny na procesoru** | AMD AM4 |
| **BGA** (Ball Grid Array) | CPU **připájen** k desce | notebooky, mobilní zařízení |

Patice a čipset musí odpovídat generaci procesoru (kompatibilita!).

- U **LGA** jsou jemné pružné piny v patici – při montáži je nutné je nepoškodit (krytka patice se sundává až těsně před vložením CPU). U **PGA** lze naopak ohnout piny na procesoru.
- Procesor se vkládá bez síly podle **značky (trojúhelníčku)** v rohu a výřezů na okrajích.

## Čipset
![Starší uspořádání s northbridge a southbridge](img/spi/15-cipset.svg)
: Procesor (CPU) je přes sběrnici FSB (Front-side bus) připojený k **northbridge** (memory controller hub). Ten obsluhuje rychlá zařízení: paměti (Memory slots) a grafickou kartu (AGP nebo PCI Express). Přes interní sběrnici je k němu připojený **southbridge** (I/O controller hub) s pomalejšími věcmi: PCI sloty, IDE, SATA, USB, Ethernet, zvuk a CMOS. Přes sběrnici LPC visí Super I/O (sériový a paralelní port, klávesnice, myš) a Flash ROM s BIOSem. Dnes je řadič paměti i grafiky přímo v procesoru.

- Dříve dvojice **northbridge** (paměť, grafika – rychlé) a **southbridge** (periferie – pomalé)
- Dnes je řadič pamětí, PCIe linky pro grafiku a NVMe **přímo v procesoru**; čipset (**PCH** – Platform Controller Hub) obstarává zbytek
- Spojení CPU–čipset: Intel **DMI**, AMD PCIe linky
- Řady čipsetů určují funkce: Intel **Z** (přetaktování), B, H; AMD **X**, B, A
- **Přetaktování (overclocking)** – nastavení vyšší frekvence nebo napětí, než udává výrobce; vyšší výkon za cenu vyšší spotřeby, tepla a rizika nestability.

## Sběrnice a rozhraní na desce
| Rozhraní | Propustnost (orientačně) | Použití |
|---|---|---|
| **PCIe 3.0** | ~1 GB/s na linku | starší karty a SSD |
| **PCIe 4.0** | ~2 GB/s na linku (x16 = 32 GB/s) | GPU, NVMe SSD |
| **PCIe 5.0** | ~4 GB/s na linku (x16 = 64 GB/s) | nejnovější GPU a SSD |
| **SATA III** | 6 Gb/s (~550 MB/s) | HDD, levnější SSD |
| **USB 2.0 / 3.2 Gen 1 / Gen 2 / Gen 2x2** | 480 Mb/s / 5 / 10 / 20 Gb/s | periferie |
| **USB4 / Thunderbolt 4–5** | 40–80 Gb/s | USB-C, monitory, doky |

- **PCIe** je sériová, bod–bod, složená z **linek (lanes)**: x1, x4, x8, x16
- **M.2** – formát slotu (2242, 2280 = šířka × délka v mm), rozhraní **NVMe** (PCIe) nebo SATA, klíč M / B+M
- **NVMe** – protokol navržený přímo pro SSD na PCIe; má mnohem víc front příkazů a nižší zpoždění než starší SATA/AHCI určené pro pomalé točivé disky.
- **Klíč** – výřez v konektoru M.2, který zabrání vložení nekompatibilního modulu.

## UEFI / BIOS
- **BIOS** (Basic Input/Output System) – starší firmware, 16bitový, disk **MBR** (max 2 TB, 4 primární oddíly)
- **UEFI** – moderní náhrada: grafické rozhraní s myší, disky **GPT** (velké disky, 128 oddílů), **Secure Boot**, rychlejší start, síťové funkce
- **MBR / GPT** – způsob zápisu tabulky oddílů na začátku disku; MBR je starý a omezený, GPT je moderní a ukládá i záložní kopii tabulky
- **CMOS** – malá paměť s nastavením firmwaru napájená baterií; dnes se nastavení ukládá do Flash a baterie drží hlavně hodiny reálného času (RTC)
- Funkce:
  - **POST** (Power-On Self Test) – test HW po zapnutí, chyby hlásí **pípáním** nebo **diagnostickými LED / kódy**
  - inicializace HW, nalezení zavaděče OS (**boot order**)
  - nastavení: frekvence, napětí, **XMP/EXPO** profily RAM, ventilátory, virtualizace, TPM
- Aktualizace (flash) firmwaru, funkce **BIOS Flashback**, záložní BIOS (Dual BIOS)
- **TPM 2.0** – bezpečnostní čip (šifrování, BitLocker, požadavek Windows 11)
- **XMP / EXPO** – profily uložené v pamětových modulech; paměti jinak běží na základní (nižší) frekvenci a teprve zapnutím profilu dosáhnou rychlosti uvedené na krabici

## Proces startu (boot)
1. Stisk tlačítka → zdroj dostane signál **PS_ON**, po ustálení posílá **PWR_OK**
2. CPU začne vykonávat firmware z čipu UEFI
3. **POST** – kontrola CPU, RAM, grafiky
4. Inicializace zařízení, načtení nastavení
5. Vyhledání zavaděče (Windows Boot Manager, GRUB) podle pořadí bootování
6. Zavaděč spustí **jádro operačního systému**

### Diagnostika, když počítač nestartuje
- Nic se neděje → zdroj, kabel, tlačítko (konektor front panelu), přepínač na zdroji.
- Ventilátory běží, ale není obraz → **diagnostické LED** na desce (CPU, DRAM, VGA, BOOT) nebo **pípání** ukáží vadnou část; nejčastěji špatně zasunutá RAM nebo kabel monitoru v integrované grafice.
- Po výměně baterie nebo resetu **CMOS** (propojka, tlačítko) se nastavení vrátí do továrního stavu – řeší problémy po neúspěšném přetaktování.
- Nový procesor nefunguje ve starší desce → nutná **aktualizace UEFI** (BIOS Flashback umí i bez CPU).

## Serverové a průmyslové desky
- **Serverové desky** – dva a více socketů, podpora **ECC RAM**, mnoho slotů pro paměti, vzdálená správa **IPMI / BMC** (iDRAC, iLO) – správce zapne server, vidí obrazovku a nainstaluje systém přes síť i bez OS.
- **Průmyslové desky** – rozšířený teplotní rozsah, pasivní chlazení, dlouhá dostupnost (10 let), sériové porty pro starší zařízení.
- **Notebookové desky** – proprietární tvar, procesor a často i RAM připájené, nelze je jednoduše vyměnit.

## Historie
- **80. léta** – IBM PC/AT, sloty ISA, BIOS v ROM.
- **1995** – standard **ATX** od Intelu (dodnes platný), sloty PCI a AGP pro grafiku.
- **2000s** – PCI Express nahradil PCI i AGP, SATA nahradil PATA.
- **2003–2011** – řadič paměti (AMD 2003, Intel 2008) a PCIe pro grafiku se přesunuly z čipsetu (severní můstek) **přímo do procesoru**; BIOS nahrazen **UEFI**.
- **Současnost** – PCIe 5.0, DDR5, USB4, M.2 sloty přímo pro NVMe disky.

## Výběr základní desky
- **Patice a čipset** odpovídající procesoru
- Typ a počet slotů **RAM** (DDR4 × DDR5 – nejsou kompatibilní), max. kapacita
- Počet **M.2** a PCIe slotů, verze PCIe
- **Kvalita VRM** (počet fází, chlazení) – důležitá pro výkonné CPU
- Konektivita: USB-C, 2,5 GbE, Wi-Fi 6E/7, Thunderbolt
- Formát podle skříně

## Bezpečnostní funkce desky a firmwaru
- **Secure Boot** – UEFI spustí jen podepsaný zavaděč, chrání před rootkity při startu.
- **TPM 2.0** – čip (nebo funkce v procesoru: fTPM, PTT) pro ukládání klíčů, potřebný pro **BitLocker** a Windows 11.
- **Heslo do UEFI** – zabrání změně nastavení a bootování z cizího média.
- **Aktualizace UEFI** – opravují chyby a bezpečnostní díry (Spectre); provádí se opatrně, výpadek napájení může desku znefunkčnit (záchrana: **dual BIOS**, BIOS Flashback).

## Postup montáže desky
1. Osadit procesor (zarovnat značku, bez síly), chladič s pastou, RAM do doporučených slotů (dual channel podle manuálu).
2. Vložit **I/O štítek** a distanční sloupky do skříně, desku přišroubovat.
3. Připojit napájení 24pin a CPU 8pin, ventilátory, přední panel (power SW, LED, USB, audio).
4. Osadit M.2 disk a grafickou kartu, první spuštění, kontrola v UEFI (teploty, rozpoznané komponenty, XMP/EXPO profil pamětí).
`
    },
    {
      n: 16,
      title: "Struktura a činnost procesoru",
      body: `
> **Shrnutí:** **Procesor (CPU)** je „mozek“ počítače – vykonává instrukce programu. Skládá se z **řadiče** (řídí činnost), **ALU** (aritmetické a logické operace), **registrů** (nejrychlejší paměť) a **cache**. Pracuje v **instrukčním cyklu** načtení – dekódování – vykonání – zápis. Výkon zvyšuje **frekvence**, **počet jader**, **pipelining** a velikost cache.

> **Analogie:** Procesor je jako kancelář s jedním velmi rychlým úředníkem. **Řadič** je vedoucí, který čte pokyny (instrukce) a rozděluje práci, **ALU** je kalkulačka na stole, **registry** jsou papírky přímo v ruce, **cache** je šuplík stolu a **RAM** je archiv na chodbě. Čím dál pro data musí, tím déle to trvá.

### Základní pojmy
- **Instrukce** – jeden elementární příkaz pro procesor (sečti, přesuň, porovnej, skoč).
- **Takt (hodinový cyklus)** – jeden „tik“ hodin, které synchronizují práci procesoru; při 4 GHz jsou to 4 miliardy tiků za sekundu.
- **Jádro** – kompletní výpočetní jednotka; vícejádrový procesor je několik procesorů v jednom čipu.
- **Vlákno** – samostatný proud instrukcí programu, který může běžet na jednom jádře.

## Vnitřní struktura procesoru
![Blokové schéma procesoru Intel 8086](img/spi/16-8086.svg)
: Blokové schéma je jen s čísly. **1** – obecné registry AX, BX, CX, DX (AH/AL…), SP, BP, SI, DI, **2** – segmentové registry CS, DS, SS, ES a registr IP, **3** – sčítačka adres, **4** – vnitřní adresová sběrnice, **5** – fronta instrukcí (6 bajtů; u 8088 4 bajty – obrázek ji zjednodušeně kreslí se 4 sloty), **6** – řadič, **7** – jednotka rozhraní sběrnice, **8** – vnitřní datová sběrnice, **9** – ALU s registrem příznaků F, **10–12** – vnější adresová, datová a řídicí sběrnice. Horní část (2–5, 7) načítá instrukce z paměti, dolní (1, 6, 9) je vykonává.

| Blok | Funkce |
|---|---|
| **Řadič (CU – Control Unit)** | načítá a **dekóduje instrukce**, řídí ostatní bloky a sběrnice |
| **ALU (Arithmetic Logic Unit)** | **aritmetické** (+, −, ×, ÷) a **logické** (AND, OR, NOT, XOR, posuny) operace s celými čísly |
| **FPU** | operace s čísly v plovoucí řádové čárce |
| **Registry** | malá, **nejrychlejší paměť** přímo v CPU |
| **Cache L1, L2, L3** | rychlá vyrovnávací paměť mezi CPU a RAM |
| **MMU** | správa paměti – převod virtuálních adres na fyzické, ochrana (program nemůže sáhnout do paměti jiného programu) |
| **Řadič paměti (IMC)** | přímé připojení RAM |
| **Řadič PCIe, iGPU, NPU** | linky pro GPU a SSD, integrovaná grafika, AI akcelerátor |
| **Hodiny (takt)** | synchronizace činnosti |

- **FPU** (Floating Point Unit) počítá s desetinnými čísly – fyzika ve hrách, 3D grafika, vědecké výpočty.
- **iGPU** – integrovaná grafika přímo v procesoru, stačí na kancelář a video; **NPU** – jednotka pro umělou inteligenci (rozmazání pozadí ve videohovoru, rozpoznání řeči).

### Jak se procesor vyrábí
Procesor je tvořen **miliardami tranzistorů MOSFET** na křemíkovém čipu. Vyrábí se **fotolitografií** – vzory obvodů se po vrstvách promítají ultrafialovým světlem na křemíkový wafer, vrstvy se leptají a dotují. Výroba probíhá v čistých prostorách (továrny TSMC, Intel, Samsung) a trvá několik měsíců. Z jednoho waferu vznikne stovky čipů, které se otestují, rozdělí podle kvality (frekvence) a zapouzdří. Dnes se často skládá více menších čipů (**chiplety**) do jednoho pouzdra.

## Registry
| Registr | Úkol |
|---|---|
| **PC / IP** (programový čítač, instruction pointer) | **adresa další instrukce** |
| **IR** (instrukční registr) | právě prováděná instrukce |
| **Akumulátor, obecné registry** (RAX, RBX… u x86-64) | operandy a výsledky výpočtů |
| **Stavový registr (FLAGS)** | **příznaky** výsledku – nula (Z), přenos (C), přetečení (O), znaménko (S) |
| **SP** (ukazatel zásobníku) | vrchol zásobníku – volání funkcí, přerušení |
| MAR, MDR | adresa a data pro přístup do paměti |
| Vektorové registry | SIMD instrukce (SSE, AVX – 128–512 bitů) |

- **Příznaky (flags)** jsou jednotlivé bity, které si procesor nastaví po každé operaci. Podmínka v programu („když se rovnají, skoč“) se vyhodnotí právě podle nich – např. porovnání odečte dvě čísla a když je výsledek nula, nastaví příznak Z.
- **Zásobník (stack)** – oblast paměti fungující jako komínek talířů: co se uloží poslední, vezme se první. Při volání funkce se na něj uloží návratová adresa, aby se procesor uměl vrátit.

## Instrukční cyklus
1. **Fetch (načtení)** – instrukce z adresy v PC se načte z paměti do IR, PC se zvýší
2. **Decode (dekódování)** – řadič určí, co má instrukce udělat a s jakými operandy
3. **Execute (vykonání)** – ALU provede operaci, případně čtení operandů z paměti
4. **Write-back (zápis)** – výsledek do registru nebo paměti, nastaví se příznaky
→ opakuje se, dokud běží program. Skok mění obsah PC.

### Instrukce
- Skládá se z **operačního kódu (opcode)** a **operandů** (registry, paměťová adresa, konstanta)
- Typy: **přesuny dat** (MOV, LOAD, STORE), **aritmetické** (ADD, SUB, MUL), **logické** (AND, OR), **skoky** (JMP, podmíněné JZ), volání (CALL, RET), vstup/výstup
- **Instrukční sada (ISA)**: **x86-64** (Intel, AMD – CISC), **ARM** (mobily, Apple M – RISC), **RISC-V** (otevřená)

~~~nasm
mov eax, 5      ; do registru EAX ulož 5
add eax, 3      ; EAX = EAX + 3
cmp eax, 8      ; porovnání → nastaví příznaky
je  hotovo      ; skok, pokud se rovnají (příznak Z = 1)
~~~

Význam: ukázka je v **assembleru** x86. Do registru se uloží 5, přičte se 3, výsledek se porovná s 8, a protože se rovnají, program skočí na návěští „hotovo“. Takto vypadá na nejnižší úrovni i obyčejný příkaz \`if (a + 3 == 8)\` z vyššího jazyka.

### Příklad – sečtení dvou čísel
Program má sečíst proměnné a a b. Procesor načte instrukci „ulož a do registru“, řadič ji dekóduje, hodnota a se přenese z paměti (ideálně z cache) do registru. Stejně se načte b. Instrukce ADD pošle oba registry do **ALU**, výsledek se uloží do registru a nastaví se příznaky (výsledek nula, přetečení…). Nakonec instrukce STORE zapíše výsledek zpět do paměti. Každý krok řídí řadič podle taktu hodin.

## Pipelining (zřetězení)
![Čtyřstupňová pipeline: v každém taktu se zpracovává několik instrukcí](img/spi/16-pipeline.svg)
: Vodorovně je čas v taktech (Clock cycle 0–8). Nahoře čekající instrukce (Waiting instructions, barevné čtverečky), uprostřed čtyři stupně pipeline: **Fetch** (načtení), **Decode** (dekódování), **Execute** (provedení), **Write-back** (zápis výsledku). Dole hotové instrukce (Completed instructions). Každá instrukce posouvá stupeň po stupni a od 4. taktu je pipeline plná – v každém taktu se dokončí jedna instrukce.

Instrukční cyklus se rozdělí na fáze a **každá fáze zpracovává jinou instrukci** současně – jako výrobní linka.

| Takt | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| Fetch | I1 | I2 | I3 | I4 | I5 |
| Decode | | I1 | I2 | I3 | I4 |
| Execute | | | I1 | I2 | I3 |
| Write | | | | I1 | I2 |

- Ideálně **1 instrukce za takt**; moderní CPU mají 14–20 fází
- **Hazardy**: datové (instrukce čeká na výsledek předchozí), řídicí (**skoky**) → **predikce skoků**, spekulativní vykonávání
- **Predikce skoků** – procesor u podmínky odhadne, kudy program půjde (podle toho, jak to dopadlo minule), a začne vykonávat instrukce dopředu. Pokud se trefí, nic se neztratí; když ne, rozpracované instrukce zahodí.
- Chybná predikce = vyprázdnění pipeline → ztráta výkonu

## Techniky zvyšování výkonu
- **Superskalarita** – několik výpočetních jednotek, více instrukcí za takt (jako víc pokladen v obchodě)
- **Out-of-order execution** – vykonání instrukcí mimo pořadí, když na sebe nečekají
- **Vícejádrovost** – více nezávislých procesorů v jednom čipu
- **SMT / Hyper-Threading** – jedno fyzické jádro zpracovává 2 vlákna (lepší využití jednotek)
- **Cache** a **přednačítání (prefetch)**
- **SIMD** – jedna instrukce nad více daty (SSE, AVX) – multimédia, AI
- Hybridní architektura – výkonná **P-jádra** a úsporná **E-jádra** (Intel, ARM big.LITTLE)

## Paměť cache
| Úroveň | Velikost | Rychlost | Umístění |
|---|---|---|---|
| **L1** | desítky kB na jádro (zvlášť instrukce a data) | ~1 ns | v každém jádře |
| **L2** | 0,5–3 MB na jádro | ~3–5 ns | v jádře |
| **L3** | 16–128 MB, sdílená | ~10–20 ns | společná pro všechna jádra (AMD **3D V-Cache**) |
| RAM | GB | ~60–100 ns | mimo CPU |

**Princip lokality** – program opakovaně přistupuje ke stejným (časová) a sousedním (prostorová) datům. **Cache hit** × **cache miss**.

- **Cache hit** – požadovaná data jsou v cache, procesor je má hned; **cache miss** – nejsou, musí se načíst z pomalejší úrovně nebo RAM a procesor mezitím čeká.
- Příklad: cyklus, který prochází pole čísel, čte sousední prvky (prostorová lokalita) a stále stejné instrukce cyklu (časová lokalita) – proto se běžně trefí do cache z více než 90 %.

## Parametry procesoru
- **Frekvence** (GHz) – základní a **boost/turbo**; takt = 1/f
- **Počet jader a vláken**
- **Cache** (L2, L3)
- **IPC** – instrukcí za takt (architektura)
- **TDP** (W) – tepelný výkon pro dimenzování chlazení
- **Výrobní proces** (nm – např. „3 nm“, dnes obchodní označení generace, ne skutečný rozměr) – menší tranzistory = méně energie, víc jader
- Integrovaná grafika, podporované paměti (DDR5), počet PCIe linek
- Výrobci: **Intel** (Core Ultra), **AMD** (Ryzen), Apple (M), Qualcomm (Snapdragon)

## Typy procesorů a CISC vs. RISC
| | **CISC** (x86-64) | **RISC** (ARM, RISC-V) |
|---|---|---|
| Instrukce | mnoho složitých, různá délka | málo jednoduchých, stejná délka |
| Dekódování | složitější (uvnitř se rozkládají na mikrooperace) | jednodušší |
| Spotřeba | vyšší | **nižší** |
| Použití | PC, notebooky, servery | mobily, tablety, Apple M, vestavěné systémy, roste i v serverech |

- **CPU** – málo výkonných jader pro obecné úlohy; **GPU** – tisíce jednoduchých jader pro paralelní výpočty (grafika, AI); **NPU** – specializovaný obvod pro neuronové sítě.
- **SoC** (System on Chip) – CPU, GPU, NPU, řadiče a modem v jednom čipu (mobily, Apple M).

## Vícejádrové procesory a vlákna
- **Jádro** – samostatná výpočetní jednotka s vlastní ALU, registry a cache L1/L2.
- **SMT / Hyper-Threading** – jedno jádro zpracovává dvě vlákna, využije volné jednotky, když jedno vlákno čeká na data (výkon +15–30 %, ne dvojnásobek).
- **Hybridní architektura** – výkonná jádra (P) a úsporná jádra (E) v jednom čipu (Intel od 12. generace, ARM big.LITTLE v mobilech); plánovač OS přiděluje úlohy podle náročnosti.
- Více jader pomůže jen programům, které umí práci **rozdělit** (střih videa, kompilace, virtualizace); starší hry a kancelářské programy využijí spíš vysoký takt jednoho jádra.

## Přetaktování a chlazení
- **Přetaktování (OC)** – zvýšení frekvence nad standard (odemčené CPU, čipset Z/X), vyšší teplota a spotřeba
- **Chlazení**: pasivní chladič, vzduchový (heatpipe + ventilátor), **vodní (AIO)**
- **Teplovodivá pasta** mezi CPU a chladičem
- **Throttling** – snížení frekvence při přehřátí (ochrana)
- Teplovodivá pasta vyplní mikroskopické nerovnosti mezi procesorem a chladičem, kde by jinak byl vzduch, který teplo vede špatně. **Heatpipe** – měděná trubička s kapalinou, která se u procesoru odpaří a u žeber chladiče zkondenzuje, a tím rychle přenáší teplo.

## Historie procesorů
| Rok | Procesor | Význam |
|---|---|---|
| 1971 | **Intel 4004** | první mikroprocesor, 4 bity, 2 300 tranzistorů |
| 1978 | **Intel 8086** | začátek architektury **x86** |
| 1985 | Intel 80386 | 32bitový, ochrana paměti, multitasking |
| 1993 | Intel Pentium | superskalární (víc instrukcí najednou) |
| 2003 | AMD Athlon 64 | **64bitové x86 (x86-64)** |
| 2005 | dvoujádrové procesory | konec honby za frekvencí, nástup více jader |
| 2020 | **Apple M1** | výkonný ARM v počítačích, vysoká účinnost |

## Typické problémy procesoru v praxi
- **Throttling** – při přehřátí procesor sníží frekvenci, počítač zpomalí; řešení: vyčistit chladič, vyměnit teplovodivou pastu.
- **Úzké hrdlo (bottleneck)** – slabý procesor nestačí výkonné grafické kartě nebo naopak.
- **Nekompatibilita** – procesor nepasuje do patice nebo deska potřebuje aktualizaci UEFI.
- Kontrola: Správce úloh, HWiNFO, CPU-Z (frekvence, teplota, vytížení jader).

## Souvislosti
- **Číslicová technika (SPI 4)** – ALU, registry a čítače jsou logické obvody.
- **Paměti (SPI 18)** – cache a RAM zásobují procesor daty.
- **Virtualizace (PSS 17)** – procesory podporují virtualizaci hardwarově (Intel VT-x, AMD-V).
`
    },
    {
      n: 17,
      title: "Mikroarchitektury procesorů",
      body: `
> **Shrnutí:** **Instrukční sada (ISA)** říká, *jaké* instrukce procesor umí (x86-64, ARM, RISC-V). **Mikroarchitektura** popisuje, *jak* jsou uvnitř čipu fyzicky provedeny – pipeline, výpočetní jednotky, cache, predikce skoků. Stejnou ISA mohou mít různé mikroarchitektury (Intel Lion Cove × AMD Zen 5). Základní dělení instrukčních sad je **CISC** a **RISC**.

## ISA vs. mikroarchitektura
| | **Instrukční sada (ISA)** | **Mikroarchitektura** |
|---|---|---|
| Co určuje | instrukce, registry, adresování – rozhraní pro programátora | vnitřní realizaci – pipeline, jednotky, cache |
| Příklady | **x86-64**, **ARMv8/ARMv9**, **RISC-V** | Intel Raptor Cove, Lion Cove; AMD **Zen 4, Zen 5**; Apple Firestorm; ARM Cortex-X |
| Kompatibilita | program pro ISA běží na všech jejích CPU | mění se s generací, program to „nevidí“ |

Přirovnání: ISA je jako **pravidla silničního provozu** – platí pro všechna auta a řidič (program) je zná. Mikroarchitektura je **konstrukce konkrétního auta** – motor, převodovka, brzdy. Různá auta jezdí podle stejných pravidel, ale různě rychle a s různou spotřebou. Proto Windows a programy pro x86-64 běží na procesorech Intel i AMD, ačkoli jsou uvnitř úplně jinak postavené.

Důsledek pro praxi: program přeložený pro **x86-64** nespustíme přímo na **ARM** – musí se přeložit znovu nebo spustit přes **emulaci / překlad** (Apple Rosetta 2, Windows on ARM Prism), což stojí část výkonu.

## CISC vs. RISC
> **Analogie:** CISC je jako kuchař s mnoha specializovanými přístroji – jedním povelem „udělej knedlíky“ se stane hodně práce, ale přístroje jsou složité. RISC je kuchař s pár jednoduchými noži – každý povel je malý („nakrájej“, „přendej“), povelů je víc, ale každý proběhne rychle a předvídatelně, což se dobře hodí pro pipeline.

| | **CISC** (Complex Instruction Set) | **RISC** (Reduced Instruction Set) |
|---|---|---|
| Instrukce | mnoho, složité, **proměnná délka** | málo, jednoduché, **pevná délka** (výjimky: ARM Thumb, RISC-V C – 16/32 bit) |
| Doba vykonání | více taktů | většinou **1 takt** |
| Přístup do paměti | operandy přímo v paměti | jen **LOAD/STORE**, výpočty v registrech |
| Registry | méně | **mnoho** |
| Řadič | mikroprogramový (instrukce se rozkládá podle uloženého „podprogramu“) | **obvodový** (hardwired – logika přímo zapojená v obvodu) |
| Program | kratší kód | delší kód, víc práce překladače |
| Spotřeba | vyšší | **nižší** |
| Příklady | **x86 (Intel, AMD)** | **ARM**, RISC-V, MIPS, PowerPC, AVR |

Moderní x86 procesory jsou **hybrid**: instrukce x86 (CISC) **dekodér přeloží na mikrooperace (µops)**, které vnitřní RISC jádro vykoná. Rozdíl se tím stírá.

## Hlavní instrukční sady
| ISA | Typ | Licence | Použití |
|---|---|---|---|
| **x86-64 (AMD64)** | CISC | Intel, AMD, VIA (uzavřená) | PC, notebooky, servery |
| **ARM (AArch64)** | RISC | licencuje firma ARM | **mobily, tablety, Apple M, servery (Graviton)**, embedded |
| **RISC-V** | RISC | **otevřená, bez poplatků** | mikrořadiče, embedded, rostoucí |
| MIPS, PowerPC, SPARC | RISC | | historické, síťové prvky, konzole |

- **Rozšíření ISA**: SSE, **AVX/AVX-512** (vektory), AES-NI (šifrování), VT-x / AMD-V (virtualizace); u ARM **NEON**, SVE
- **Vektorové (SIMD) instrukce** – jedna instrukce provede stejnou operaci s mnoha čísly najednou, např. zesvětlí 16 pixelů současně. Proto výrazně zrychlují práci s videem, obrázky a AI.
- Proč ARM licencuje: firma ARM čipy sama nevyrábí, prodává licenci na instrukční sadu nebo hotová jádra; Apple, Qualcomm či Samsung pak navrhují vlastní procesory.

## Prvky mikroarchitektury
![Superskalární pipeline: dvě instrukce v jednom taktu](img/spi/17-superskalar.svg)
: Každý řádek je jedna instrukce, čas (t) běží doprava. Stupně: **IF** – načtení instrukce, **ID** – dekódování, **EX** – provedení, **MEM** – přístup do paměti, **WB** – zápis výsledku. Instrukce začínají ve dvojicích, protože procesor má dvě pipeline vedle sebe. Zelený sloupec ukazuje jeden takt: v něm procesor dokončuje dvě instrukce najednou.

| Prvek | Popis |
|---|---|
| **Front-end** | načítání instrukcí, **dekodéry**, **µop cache**, predikce skoků |
| **Predikce skoků (branch predictor)** | odhaduje výsledek podmínky, aby pipeline nemusela čekat; přesnost > 95 % |
| **Spekulativní vykonávání** | vykoná instrukce za skokem dopředu; při chybě výsledky zahodí |
| **Out-of-order (OoO)** | **přeuspořádání** instrukcí – vykoná se, co má připravená data |
| **Přejmenování registrů** | odstraní falešné závislosti mezi instrukcemi |
| **Reorder buffer (ROB)** | výsledky se navenek potvrzují ve správném pořadí |
| **Back-end – výpočetní jednotky** | několik ALU, FPU, jednotky load/store, vektorové jednotky |
| **Šířka (width)** | kolik instrukcí zvládne za takt dekódovat/vykonat (4–8+) |
| **Hierarchie cache** | L1/L2/L3, asociativita, přednačítání |

- **Front-end** je „příjem a příprava zakázek“ (načíst a dekódovat instrukce), **back-end** je „dílna“, kde výpočetní jednotky instrukce skutečně provádějí.
- **Out-of-order** – představa: v kuchyni čeká polévka na uvaření vody, kuchař mezitím krájí zeleninu na salát. Pořadí výsledků navenek ale zůstane stejné, jako by šlo vše popořadě – o to se stará **reorder buffer**.
- **Přejmenování registrů** – programátor vidí jen 16 registrů, ale procesor jich má uvnitř stovky; když dvě nezávislé instrukce používají „stejný“ registr, dostanou ve skutečnosti každá jiný a mohou běžet souběžně.

### Proč tolik složitosti – příklad
Procesor s frekvencí 5 GHz má takt 0,2 ns, ale přístup do RAM trvá asi 80 ns – tedy **400 taktů** čekání. Kdyby procesor jen čekal, většinu času by nic nedělal. Proto: **cache** drží často používaná data blízko, **přednačítání** je přinese dopředu, **out-of-order** mezitím vykoná jiné nezávislé instrukce a **predikce skoků** odhadne, kudy program půjde, aby pipeline nemusela stát. Většina tranzistorů moderního jádra neslouží k samotnému počítání, ale k tomu, aby výpočetní jednotky neměly prázdný běh.

## Vývojové trendy
- **Vícejádrovost** – nárůst frekvence narazil na limit spotřeby a tepla (~5 GHz) → víc jader
- **Hybridní (heterogenní) architektura** – **P-jádra** (výkon) + **E-jádra** (úspora); ARM **big.LITTLE**; plánovač OS (Intel Thread Director)
- **Chiplety** – procesor z několika menších čipů (AMD Ryzen: CCD jádra + I/O die; Intel tiles) → levnější výroba, škálování
- **3D stohování** – **3D V-Cache** (AMD X3D), Foveros (Intel)
- **SoC (System on Chip)** – CPU, GPU, NPU, paměť v jednom pouzdře (Apple M, Snapdragon)
- **NPU** – akcelerátor umělé inteligence („AI PC“)
- Menší **výrobní proces** (TSMC 3 nm, Intel 18A)

## Generace Intel a AMD (orientačně)
| Výrobce | Mikroarchitektura | Produkty |
|---|---|---|
| Intel | Alder Lake / Raptor Lake (hybrid P+E) | Core 12.–14. gen., LGA 1700 |
| Intel | Meteor Lake, **Arrow Lake**, Lunar Lake | **Core Ultra** (s NPU); desktopový Arrow Lake-S LGA 1851, mobilní BGA |
| AMD | **Zen 3** | Ryzen 5000, AM4 |
| AMD | **Zen 4** | Ryzen 7000/8000, **AM5**, DDR5 |
| AMD | **Zen 5** | Ryzen 9000, Ryzen AI 300 |
| Apple | Apple Silicon (ARM) | M1–M5 – vysoký výkon na watt |

### Čiplety a výroba
- Dříve byl procesor jeden velký čip (**monolitický**); čím větší čip, tím větší šance na vadu a tím dražší výroba.
- **Čiplety** – procesor se skládá z více menších čipů na jednom pouzdře (AMD Ryzen: výpočetní čiplety + I/O čip). Levnější výroba a snadné škálování počtu jader.
- **Výrobní proces** (např. „3 nm“) – dnes spíše obchodní označení generace výroby; menší tranzistory znamenají nižší spotřebu a víc tranzistorů na čipu.
- Většinu špičkových čipů vyrábí **TSMC** (Tchaj-wan), dále Samsung a Intel.

## Bezpečnost mikroarchitektury
- **Spectre a Meltdown** (2018) – zneužití **spekulativního vykonávání** a cache ke čtení cizích dat (side-channel útok)
  - Princip: procesor spekulativně načte data, ke kterým program nemá přístup; výsledek sice zahodí, ale data zůstanou v cache. Útočník pak měřením času přístupu (co je v cache, je rychlejší) zjistí, jaká data to byla. **Side-channel** = únik informace „postranním kanálem“ (čas, spotřeba), ne přímým čtením.
- Oprava: aktualizace mikrokódu, OS a překladačů, s malou ztrátou výkonu
- **Mikrokód** – firmware procesoru, aktualizuje se přes UEFI nebo OS

## Volba procesoru podle použití
| Použití | Co je důležité | Příklad volby |
|---|---|---|
| Kancelář, škola | úspornost, integrovaná grafika | 6 jader, iGPU |
| Hry | vysoký výkon na jádro, velká cache | 6–8 výkonných jader, 3D V-Cache |
| Střih videa, 3D, kompilace | mnoho jader a vláken | 12–24 jader |
| Notebook | výkon na watt, výdrž baterie, NPU | hybridní x86 nebo ARM SoC |
| Server | počet jader, paměťové kanály, ECC, PCIe linky | Intel Xeon, AMD EPYC, ARM servery |

## Porovnání výkonu
- Výkon jádra je dán **frekvencí** a tím, kolik instrukcí zvládne za jeden takt (**IPC**)
- Mikroarchitektura s vyšším IPC je rychlejší i při stejné frekvenci
- **Výkon na watt** – klíčový u notebooků a serverů (zde dominuje ARM)

- Srovnává se **benchmarky** podle typu úlohy (jednovláknový a vícevláknový výkon, hry, AI).

## x86 × ARM – srovnání
| Vlastnost | x86 (Intel, AMD) | ARM (Apple, Qualcomm, servery Ampere) |
|---|---|---|
| Typ instrukční sady | CISC (uvnitř převod na mikrooperace) | RISC |
| Spotřeba | vyšší | nízká, vysoká účinnost |
| Kompatibilita | obrovská základna programů pro Windows | nutné programy pro ARM nebo emulace (Rosetta 2) |
| Licence | Intel, AMD (okrajově VIA) | licencuje firma ARM, čipy navrhují mnozí výrobci |
| Použití | PC, notebooky, servery | mobily, tablety, MacBooky, Raspberry Pi, cloudové servery |

Třetí cestou je **RISC-V** – otevřená instrukční sada bez licenčních poplatků, zatím hlavně v mikrořadičích a vestavěných systémech.

## Specializované akcelerátory
- **GPU** – tisíce jednoduchých jader pro paralelní výpočty (grafika, AI).
- **NPU** – jednotka pro neuronové sítě v moderních procesorech („AI PC“) a mobilech.
- **Kodéry videa** (Quick Sync, NVENC) – hardwarové kódování videa.
- **Kryptografické instrukce** (AES-NI) – rychlé šifrování disků a VPN.

## Výhody a nevýhody složité mikroarchitektury
- **Výhody:** vyšší výkon bez zvyšování frekvence, zpětná kompatibilita se starými programy.
- **Nevýhody:** větší spotřeba a plocha čipu, složitý návrh, **bezpečnostní chyby** spekulativního vykonávání (Spectre, Meltdown).
`
    },
    {
      n: 18,
      title: "Paměti vnitřní",
      body: `
> **Shrnutí:** **Vnitřní paměti** jsou přímo přístupné procesoru: **registry, cache, operační paměť (RAM)** a paměti firmwaru (**ROM/Flash**). Dělí se na **volatilní** (RAM – ztratí obsah po vypnutí) a **nevolatilní** (ROM, Flash). Operační paměť je **DRAM** v modulech **DIMM** – dnes **DDR5**; cache je ze **SRAM**. Čím blíž procesoru, tím rychlejší, menší a dražší paměť.

> **Analogie:** Paměťová hierarchie je jako místa, kde máme věci při učení: v ruce (registry), na stole (cache), v knihovně v pokoji (RAM), ve sklepě (SSD/HDD) a v archivu na druhém konci města (záloha na pásce). Co potřebujeme často, držíme blízko; ale blízko je málo místa.

### Základní pojmy
- **Volatilní paměť** – po vypnutí napájení ztratí obsah (RAM); **nevolatilní** – data drží i bez napájení (Flash, ROM, disk).
- **Přístupová doba (latence)** – jak dlouho trvá, než paměť začne vracet požadovaná data.
- **Propustnost** – kolik dat paměť přenese za sekundu (GB/s).
- **Adresa** – číslo paměťové buňky; procesor podle ní určí, kterou buňku chce číst nebo zapisovat.

## Paměťová hierarchie
![Paměťová hierarchie: rychlost a cena vs. kapacita](img/spi/18-hierarchie.svg)
: Pyramida paměti shora dolů: **registry** procesoru, **cache**, **RAM**, **flash/USB**, **pevné disky** a **páskové zálohy**. Vlevo je velikost a kapacita (small size → very large capacity), vpravo rychlost a cena (very fast, very expensive → very slow, affordable), uprostřed jak dlouho data drží: horní tři úrovně jen pod napětím (power on), spodní i bez napájení (power off). Nahoře je to nejrychlejší a nejdražší, dole nejpomalejší a největší.

| Úroveň | Typ | Kapacita | Přístupová doba |
|---|---|---|---|
| **Registry** | klopné obvody v CPU | bajty | < 1 ns |
| **Cache L1–L3** | **SRAM** | kB–MB | 1–20 ns |
| **Operační paměť** | **DRAM** | GB | 60–100 ns |
| SSD | Flash NAND | TB | ~0,1 ms |
| HDD | magnetický | TB | ~5–10 ms |

Směrem dolů roste **kapacita**, klesá **rychlost** a **cena za bajt**.

Proč hierarchie: ideální paměť by byla obrovská, rychlá, levná a nevolatilní – taková neexistuje. Kombinací několika úrovní se dosáhne toho, že procesor většinu dat najde v rychlé cache (**princip lokality** – programy opakovaně pracují se stejnými a sousedními daty), a přitom je k dispozici velká a levná kapacita.

## Dělení pamětí
- Podle **závislosti na napájení**: **volatilní** (RAM) × **nevolatilní** (ROM, Flash)
- Podle **přístupu**: **RAM** (libovolný – Random Access), sekvenční (páska). Náhodný přístup znamená, že ke kterékoli buňce se dostaneme stejně rychle; u pásky je nutné „přetočit“ až k místu dat.
- Podle **operací**: čtení i zápis (RAM) × jen čtení (ROM)

## SRAM vs. DRAM
| | **SRAM (statická)** | **DRAM (dynamická)** |
|---|---|---|
| Paměťová buňka | **klopný obvod – 6 tranzistorů** | **1 tranzistor + 1 kondenzátor** |
| Obnovování | **není** potřeba | **refresh** každých ~64 ms (kondenzátor se vybíjí) |
| Rychlost | **velmi rychlá** | pomalejší |
| Hustota, kapacita | malá | **velká** |
| Cena za bit | vysoká | nízká |
| Spotřeba | nízká v klidu | refresh spotřebovává energii |
| Použití | **cache CPU**, registry | **operační paměť**, paměť GPU |

- **Klopný obvod** – zapojení tranzistorů se dvěma stabilními stavy; jednou nastavený stav drží, dokud je napájení. Je rychlý, ale na jeden bit potřebuje 6 tranzistorů, proto SRAM zabírá hodně místa.

### Jak funguje buňka DRAM
Bit je uložen jako **náboj v malém kondenzátoru** – nabitý = 1, vybitý = 0. Tranzistor slouží jako „dvířka“, která kondenzátor připojí k datovému vodiči při čtení nebo zápisu. Kondenzátor se samovolně vybíjí, proto ho řadič musí pravidelně **obnovovat (refresh)**. Čtení je navíc destruktivní – náboj se při něm spotřebuje a musí se zapsat znovu. Buňky jsou uspořádány do **matice řádků a sloupců** v bankách; nejdřív se otevře řádek, pak se čte sloupec – odtud parametry časování.

## Operační paměť – SDRAM a DDR
![Paměťový modul DDR4](img/spi/18-ddr4.jpg)
: Modul DDR4 DIMM pro stolní počítač s červeným hliníkovým chladičem, který zakrývá paměťové čipy. Dole je řada 288 zlacených kontaktů s výřezem, který je posunutý jinam než u DDR3 nebo DDR5 – modul proto nejde zasunout do nesprávného slotu. Chladič je u herních modulů hlavně kvůli vyšším frekvencím a vzhledu.

**SDRAM** = synchronní DRAM (řízená hodinami sběrnice). **DDR** (Double Data Rate) přenáší data na **náběžné i sestupné hraně** hodin → dvojnásobná rychlost.

- **MT/s (megatransfery za sekundu)** – počet přenosů za sekundu; u DDR je dvojnásobkem skutečné frekvence hodin (DDR5-6000 má hodiny 3000 MHz).
- **PMIC** u DDR5 – napájecí obvod přímo na modulu; stabilnější napětí, deska nemusí paměť napájet sama.

| Generace | Napětí | Rychlost (MT/s) | Poznámka |
|---|---|---|---|
| DDR | 2,5 V | 200–400 | 184 pinů |
| DDR2 | 1,8 V | 400–1066 | 240 pinů |
| DDR3 | 1,5 V (DDR3L 1,35 V) | 800–2133 | 240 pinů |
| **DDR4** | **1,2 V** | **2133–3200** (OC až 5000) | 288 pinů |
| **DDR5** | **1,1 V** | **4800–8000+** | 288 pinů, **2 kanály na modul**, **PMIC** na modulu, on-die ECC |

- Generace **nejsou vzájemně kompatibilní** – jiný **zářez (klíč)** v modulu, jiné napětí
- **LPDDR4X/LPDDR5X** – úsporné, připájené v noteboocích a mobilech
- **GDDR6/GDDR7** – grafické karty; **HBM** – vrstvená paměť pro GPU a AI akcelerátory

## Parametry RAM
- **Kapacita** – 16–32 GB běžně, 64 GB+ pracovní stanice
- **Efektivní frekvence (MT/s)** – DDR5-6000 = 6000 milionů přenosů za sekundu
- **Propustnost** – modul DDR5-6000 přenese asi **48 GB/s**, ve dvoukanálovém režimu dvojnásobek
- **Časování (latence)** – **CL** (CAS Latency), tRCD, tRP, tRAS – např. 30-36-36-76; nižší je lepší
  - **CL** udává, kolik taktů uplyne od požadavku na sloupec v otevřeném řádku do doby, kdy paměť začne posílat data
  - CL se udává v taktech, proto má vyšší frekvence vyšší CL – skutečné zpoždění v nanosekundách zůstává u DDR4 i DDR5 podobné (asi 10 ns)
- **Vícekanálový režim** – **dual channel** (2 moduly v správných slotech = dvojnásobná šířka), quad channel u HEDT/serverů
- **ECC** – opravné kódy, opraví jednobitové chyby (servery)
- **Registered (RDIMM)** – registr mezi řadičem a čipy (servery, velké kapacity)
- **XMP (Intel) / EXPO (AMD)** – profily pro automatické nastavení vyšší frekvence
- Pouzdro: **DIMM** (desktop), **SO-DIMM** (notebook), **CAMM2** (nový formát pro notebooky)

## Paměti ROM a Flash (nevolatilní)
| Typ | Zápis | Mazání | Použití |
|---|---|---|---|
| **ROM (maskou programovaná)** | při výrobě | nelze | historické, levné série |
| **PROM** | jednou programátorem (přepálení pojistek) | nelze | – |
| **EPROM** | programátorem | **UV světlem** (okénko) | historické |
| **EEPROM** | elektricky, po bajtech | elektricky, po bajtech | nastavení (mikrořadiče, SPD na RAM) |
| **Flash NOR** | elektricky | po blocích | **firmware (UEFI/BIOS)**, rychlé čtení, náhodný přístup |
| **Flash NAND** | elektricky, po stránkách | po blocích | **SSD, USB disky, SD karty** – vysoká hustota |

- **SPD čip** na modulu RAM (EEPROM) – uchovává parametry modulu
- **CMOS paměť** – nastavení BIOSu napájené baterií (dnes uloženo ve Flash, baterie napájí hodiny RTC)

## ECC a spolehlivost pamětí
- **ECC (Error Correcting Code)** – paměť ukládá ke každým 64 bitům 8 kontrolních bitů; **jednobitovou chybu opraví**, dvoubitovou odhalí.
- Chyby vznikají kosmickým zářením, rušením, stárnutím – u serveru s terabajty RAM se objevují pravidelně.
- ECC vyžadují **servery, pracovní stanice a NAS** (ZFS), kde chyba v paměti může poškodit data.
- **Registered (RDIMM)** – paměť s vyrovnávacím obvodem, umožní osadit víc modulů na kanál (servery).
- **DDR5** má navíc **on-die ECC** uvnitř čipu, to ale nenahrazuje plné ECC na úrovni modulu.

### Historie operační paměti
- **50. léta** – feritové paměti (magnetická jádérka), **1970** první DRAM čip Intel 1103 (1 kb).
- **90. léta** – moduly SIMM, pak DIMM s **SDRAM**.
- **2000–dnes** – **DDR, DDR2, DDR3, DDR4, DDR5**; každá generace zdvojnásobuje propustnost a snižuje napětí (2,5 V → 1,1 V); generace nejsou vzájemně kompatibilní (jiný zářez).

## Virtuální paměť
- OS umožní programům používat více paměti, než je fyzicky k dispozici
- Paměť rozdělená na **stránky** (4 kB), **MMU** převádí virtuální adresy na fyzické (tabulka stránek, **TLB** – malá cache naposledy použitých převodů adres)
- Každý program si „myslí“, že má celou paměť jen pro sebe a že začíná od adresy 0; teprve MMU určí, kde v RAM data skutečně leží. Jako když každý student píše do „svého sešitu“ s čísly stran od 1, ale v knihovně jsou listy uložené kdekoli.
- Nepoužívané stránky se **odkládají na disk** (Windows **pagefile.sys**, Linux **swap**)
- Výhody: izolace procesů (bezpečnost), větší adresní prostor; nevýhoda – zpomalení při nedostatku RAM

## Nové paměťové technologie
- **3D XPoint (Optane)** – ukončeno; **MRAM** (magnetická), **ReRAM** (změna odporu), **FeRAM** (feroelektrická) – nevolatilní a rychlé, zatím hlavně ve speciálních a vestavěných aplikacích
- **CXL** – rozšíření paměti přes PCIe (servery)

## Příklad – volba RAM do PC
- Deska podporuje **DDR5** (DDR4 do ní nepasuje – jiný zářez).
- Pro běžné hraní a práci **32 GB** jako **2 × 16 GB** – dva moduly do slotů označených v manuálu (obvykle A2 a B2), aby běžel **dual channel**.
- Rychlost podle doporučení platformy (např. DDR5-6000 CL30) a v UEFI zapnout **XMP/EXPO**, jinak paměť poběží na nižší výchozí rychlost.
- Server: **ECC RDIMM** podle seznamu kompatibilních modulů výrobce.

## Typické problémy s pamětí
- **Počítač nenastartuje, pípá** – špatně zasunutý modul, nekompatibilní paměť; řešení: přesadit, zkusit jeden modul.
- **Modré obrazovky, pády programů** – vadná RAM; test nástrojem **MemTest86** nebo Diagnostika paměti Windows.
- **Paměť běží pomaleji, než je uvedeno** – není zapnutý profil **XMP / EXPO** v UEFI.
- **Nedostatek RAM** – systém intenzivně používá stránkovací soubor na disku, počítač výrazně zpomalí.

## Kolik paměti potřebujeme (orientačně)
| Použití | Doporučená RAM |
|---|---|
| Kancelář, prohlížeč | 8–16 GB |
| Hry, programování | 16–32 GB |
| Střih videa, virtuální stroje | 32–64 GB |
| Servery, virtualizace, databáze | stovky GB s ECC |
`
    },
    {
      n: 19,
      title: "Paměti vnější",
      body: `
> **Shrnutí:** **Vnější (externí) paměti** slouží k **trvalému uložení dat** – jsou **nevolatilní**, mají velkou kapacitu, ale procesor k nim nepřistupuje přímo (data se nejdřív načtou do RAM). Podle principu záznamu jsou **magnetické** (HDD, páska), **polovodičové** (SSD, USB flash, paměťové karty) a **optické** (CD, DVD, Blu-ray). Pevné disky podrobně viz SPI 20.

## Proč potřebujeme vnější paměti
- Operační paměť (RAM) je **rychlá, ale volatilní** – po vypnutí napájení se její obsah ztratí. Navíc je drahá a má omezenou kapacitu.
- Programy, operační systém, dokumenty, fotky i databáze proto musí ležet na médiu, které data **udrží bez napájení** roky.
- Při spuštění programu se jeho soubory **načtou z disku do RAM** a teprve tam s nimi pracuje procesor. Proto pomalý disk znamená pomalý start systému i aplikací, i když je procesor výkonný.
- Různá média se hodí na různé úkoly: SSD pro systém a programy, HDD pro velké objemy dat, páska pro archivy, cloud pro sdílení a zálohu mimo budovu.

> **Analogie:** RAM je pracovní stůl – rychle se na něm pracuje, ale večer se uklidí (vypnutí). Vnější paměť je knihovna nebo skříň: věci v ní zůstanou, ale než se s nimi dá pracovat, je nutné je přinést na stůl.

### Vnitřní × vnější paměť
| Vlastnost | Vnitřní (registry, cache, RAM) | Vnější (SSD, HDD, páska, optika) |
|---|---|---|
| Přístup procesoru | přímý | přes řadič, data se kopírují do RAM |
| Rychlost | nanosekundy | mikrosekundy (SSD) až desítky sekund (páska) |
| Uchování dat | volatilní | **nevolatilní** |
| Kapacita | GB | TB až PB |
| Cena za GB | vysoká | nízká |

## Rozdělení podle principu
| Princip | Médium | Kapacita (typ.) | Výhody | Nevýhody |
|---|---|---|---|---|
| **Magnetický** | **HDD**, **magnetická páska**, (disketa) | TB – desítky TB | levná kapacita, archivace | mechanika, pomalý přístup |
| **Polovodičový (Flash NAND)** | **SSD**, USB flash disk, paměťové karty | GB – TB | **rychlost, odolnost, tichost** | cena za TB, omezený počet zápisů |
| **Optický** | **CD, DVD, Blu-ray** | 0,7–128 GB | levná distribuce, archivace (M-Disc) | malá kapacita, pomalé, ustupují |
| **Síťový / cloudový** | NAS, SAN, cloud | neomezeně | dostupnost odkudkoliv, zálohy | závislost na síti a poskytovateli |

## Parametry vnějších pamětí
- **Kapacita** (GB, TB – výrobci používají SI jednotky)
- **Přenosová rychlost** – sekvenční čtení/zápis (MB/s)
- **Přístupová doba** a **IOPS** (náhodné operace za sekundu)
- **Rozhraní** – SATA, NVMe (PCIe), USB, Thunderbolt
- **Spolehlivost** – **MTBF** (Mean Time Between Failures – statistická střední doba mezi poruchami, např. 1 milion hodin; neznamená, že konkrétní disk vydrží tak dlouho, ale vyjadřuje poruchovost velkého množství kusů), **TBW** (Terabytes Written – kolik dat lze na SSD celkem zapsat během záruky)
- **IOPS** (Input/Output Operations Per Second) – kolik malých čtení nebo zápisů zvládne médium za sekundu
- Cena za GB, spotřeba, odolnost, rozměry

### Jak číst parametry v praxi
- Výrobce disku počítá **1 TB = 1 000 000 000 000 B**, Windows ale zobrazuje v binárních jednotkách – proto „1TB“ disk ukazuje asi **931 GB**. Nejde o chybu ani podvod.
- **Sekvenční rychlost** se uplatní u kopírování velkých souborů (video, ISO). Pro rychlost systému je důležitější **náhodný přístup** (IOPS) – načítání tisíců malých souborů.
- U externích disků často brzdí **rozhraní nebo kabel**: rychlé NVMe SSD připojené přes USB 2.0 nedá víc než ~40 MB/s.

## Optické disky
![Porovnání CD, DVD, HD DVD a Blu-ray: velikost pitů a vlnová délka laseru](img/spi/19-opticke.svg)
: Čtyři formáty vedle sebe. Nahoře detail stopy: **p** je rozteč stop (CD 1,6 µm, DVD 0,74 µm, Blu-ray 0,32 µm) a **w** šířka pitu. Uprostřed **vlnová délka laseru λ**: CD 780 nm (infračervený), DVD 650 nm (červený), HD DVD a Blu-ray 405 nm (modrofialový). Dole je hloubka datové vrstvy pod povrchem: u Blu-ray jen 0,1 mm, proto je potřeba odolnější krycí vrstva. Kratší vlna = menší bod = víc dat na disk.

Data jsou zapsána jako **pity (prohlubně) a landy (plošky)** ve spirálové stopě, čte je **laser** podle odrazu. Zapisovatelné disky mají **barvivo** (R) nebo materiál s **fázovou změnou** (RW).

| Médium | Kapacita | Vlnová délka laseru | Rychlost 1× |
|---|---|---|---|
| **CD** | **700 MB** | 780 nm (infračervený) | 150 kB/s |
| **DVD** | **4,7 GB** (dvouvrstvé 8,5 GB) | 650 nm (červený) | 1,385 MB/s |
| **Blu-ray** | **25 GB** na vrstvu (50–128 GB) | **405 nm (modrofialový)** | 4,5 MB/s |

- Kratší vlnová délka → menší stopa → **větší hustota záznamu** (jako psaní tenčí tužkou – na stejný papír se vejde víc písmen)
- **Barvivo (R)** – laser při zápisu barvivo v místě „spálí“, takže tam odráží jinak; je to nevratné. **Fázová změna (RW)** – materiál se laserem přepíná mezi krystalickým (lesklým) a amorfním (matným) stavem, a proto jde přepsat.
- Typy: **ROM** (lisované), **R** (jednou zapisovatelné), **RW / RE** (přepisovatelné)
- Životnost záznamu: běžné R desítky let, **M-Disc** až stovky let

### Jak probíhá čtení
1. Laser svítí na otáčející se disk do spirálové stopy (začíná uprostřed).
2. Na plošce (land) se světlo odrazí do fotodiody, na hraně pitu se odraz změní.
3. **Změna odrazu** znamená logickou 1, beze změny 0.
4. Data jsou chráněna **opravným kódem**, takže drobné škrábance čtení nezastaví.

- Dnes se optické mechaniky do PC téměř nemontují – software se stahuje, filmy se streamují. Optika přežívá u herních konzolí, archivace (M-Disc) a ve starších systémech.

## Polovodičové paměti (Flash)
- Buňka s **plovoucím hradlem** nebo **charge trap** uchovává náboj – je to tranzistor s malou izolovanou „kapsou“, do které se při zápisu uzavřou elektrony; podle množství uzavřeného náboje tranzistor vede nebo nevede, a to se přečte jako 0 nebo 1. Díky izolaci náboj vydrží i bez napájení.
- Typy buněk: **SLC** (1 bit), **MLC** (2), **TLC** (3), **QLC** (4 bity na buňku) → s více bity roste kapacita, klesá rychlost a životnost
  - Více bitů v buňce znamená rozlišovat víc úrovní náboje (QLC 16 úrovní). Úrovně jsou blíž u sebe, takže zápis musí být přesnější (pomalejší) a menší opotřebení už vede k chybě.
- **3D NAND** – buňky naskládané ve stovkách vrstev nad sebou
- **USB flash disk** – USB 2.0 / 3.x, levné řadiče
- **Paměťové karty**:

| Karta | Použití | Poznámka |
|---|---|---|
| **SD / SDHC / SDXC / SDUC** | fotoaparáty, notebooky | do 2 GB / 32 GB / 2 TB / 128 TB |
| **microSD** | mobily, kamery, drony | stejné třídy |
| **CFexpress** | profesionální foto/video | PCIe/NVMe, velmi rychlé |

- **Rychlostní třídy SD**: Class 10, **UHS U1/U3** (10/30 MB/s), **V30/V60/V90** (video), A1/A2 (aplikace)

### Proč se Flash opotřebovává
Při zápisu se do buňky „protlačí“ elektrony přes tenkou izolační vrstvu. Každý zápis a mazání tuto vrstvu trochu poškodí. Proto má buňka omezený počet přepisů: SLC až ~100 000, TLC ~1 000–3 000, QLC jen stovky. Řadič to vyrovnává rozkládáním zápisů (**wear leveling**, viz SPI 20). U běžného domácího použití se SSD obvykle „neupíše“ dřív, než zastará.

### Praktické rady k USB flash diskům a kartám
- Levné flash disky a karty nejsou vhodné jako **jediné úložiště** dat – snadno se ztratí, poškodí nebo selžou bez varování.
- Pozor na **padělky**, které hlásí falešnou kapacitu (např. „2 TB“ za pár korun). Data nad skutečnou kapacitou se tiše ztrácejí. Ověření: nástroje H2testw nebo f3.
- Před vytažením disk **bezpečně odebrat**, jinak hrozí poškození souborového systému (data v mezipaměti ještě nemusí být zapsaná).

## Magnetické pásky
- **LTO** (Linear Tape-Open) – LTO-9: **18 TB** nativně (45 TB komprimovaně), LTO-10 větší
- **Sekvenční přístup** – pomalé hledání, ale vysoká rychlost při zápisu celku (jako u kazety – pro poslední písničku je nutné přetočit celou pásku)
- **Offline** znamená, že vyjmutá páska leží ve skříni bez spojení s počítačem – **ransomware** (vyděračský software, který zašifruje data) se k ní nedostane.
- **Nejnižší cena za TB**, životnost 30 let, **offline uložení** (ochrana proti ransomwaru)
- Použití: **archivace a zálohování** v datových centrech – pravidlo **3-2-1** (PSS 25)

## Rozhraní pro připojení
| Rozhraní | Rychlost | Použití |
|---|---|---|
| **SATA III** | 6 Gb/s (~550 MB/s) | HDD, 2,5" SSD |
| **NVMe přes PCIe 4.0 x4** | ~7 GB/s | M.2 SSD |
| **NVMe přes PCIe 5.0 x4** | ~14 GB/s | nejnovější SSD |
| **USB 3.2 Gen 2 / USB4** | 10 / 40 Gb/s | externí disky |
| **SAS** | 12–24 Gb/s | servery |
| **Thunderbolt** | 40–80 Gb/s | externí SSD, pole |

## Souborové systémy (organizace dat)
| Systém | OS | Poznámka |
|---|---|---|
| **FAT32** | univerzální | max. soubor **4 GB** – USB, karty |
| **exFAT** | univerzální | velké soubory – karty SDXC, USB disky |
| **NTFS** | Windows | oprávnění, žurnál, šifrování, komprese |
| **ext4, Btrfs, XFS** | Linux | žurnálování; Btrfs snapshoty |
| **APFS** | macOS | optimalizace pro SSD |

- **Souborový systém** je „obsah a katalog knihovny“ – určuje, jak jsou na disku uložené soubory, složky, jejich názvy, velikosti a oprávnění, a kde přesně leží jejich data.
- **Žurnál** – souborový systém si nejdřív zapíše, co se chystá změnit; když vypadne proud uprostřed zápisu, po startu podle žurnálu dokončí nebo vrátí změnu a disk zůstane konzistentní.
- **Oddíly**: tabulka **MBR** (max 2 TB) nebo **GPT** (UEFI)
- **Formátování** – rychlé (nová struktura) × úplné (kontrola sektorů / přepis)

### Příklad – volba souborového systému
- Flash disk pro přenos souborů mezi Windows, macOS a TV → **exFAT**
- Starší autorádio nebo tiskárna čte jen **FAT32** → soubory menší než 4 GB
- Systémový disk Windows → **NTFS**; linuxový server → **ext4** nebo XFS
- Externí disk pro zálohy z Windows (BitLocker, oprávnění) → **NTFS**

## Cloud a síťová úložiště
- **NAS, SAN, iSCSI** – viz PSS 18
- **Cloud** – OneDrive, Google Drive, Dropbox, S3; synchronizace × záloha
- **Synchronizace není záloha**: když se soubor v počítači smaže nebo ho zašifruje ransomware, synchronizace změnu věrně přenese i do cloudu. Záloha naopak uchovává starší verze odděleně.
- Výhoda: dostupnost a sdílení; nevýhoda: závislost na připojení, ochrana osobních údajů

## Volba média podle účelu
| Úkol | Vhodné médium | Proč |
|---|---|---|
| Systém a programy | **NVMe SSD** | rychlý start a odezva |
| Fotky, filmy, velké soubory | **HDD** (interní nebo v NAS) | nízká cena za TB |
| Přenos dat mezi počítači | USB flash disk, externí SSD | přenosnost |
| Fotoaparát, dron, mobil | **SD / microSD** se správnou třídou | malé rozměry, nízká spotřeba |
| Dlouhodobý archiv firmy | **LTO páska**, M-Disc | levné, offline, dlouhá životnost |
| Záloha mimo budovu, sdílení | **cloud** | dostupnost, ochrana před požárem a krádeží |

## Zálohování a vnější paměti
- **Pravidlo 3-2-1** – 3 kopie dat, na 2 různých typech médií, 1 kopie mimo pracoviště (cloud, jiná budova).
- Pro zálohy se volí podle objemu a doby uchování: **externí HDD** (domácnost), **NAS** (malá firma), **pásky LTO** (archiv velkých firem, levné za TB, offline ochrana proti ransomwaru), **cloud** (mimo pracoviště).
- Záloha musí být pravidelně **testována obnovou**.

## Životnost médií
| Médium | Orientační životnost dat | Poznámka |
|---|---|---|
| Lisované CD/DVD | desítky let | odolné, malá kapacita |
| Vypalované CD-R/DVD-R | 5–20 let | barvivo degraduje světlem a teplem |
| **M-Disc** | stovky let (podle výrobce) | anorganická vrstva, archivace |
| HDD | 3–6 let provozu | mechanické opotřebení, data v klidu vydrží déle |
| SSD / flash bez napájení | roky | náboj v buňkách se ztrácí, hlavně při vysoké teplotě |
| **Páska LTO** | 15–30 let | uložení v klimatizovaném prostředí |
`
    },
    {
      n: 20,
      title: "Pevné disky",
      body: `
> **Shrnutí:** **Pevný disk** je hlavní úložiště počítače. **HDD** (Hard Disk Drive) zapisuje data **magneticky** na rotující plotny – má velkou kapacitu a nízkou cenu za TB, ale je pomalý a citlivý na otřesy. **SSD** (Solid State Drive) ukládá data do **Flash NAND** bez pohyblivých částí – je **mnohonásobně rychlejší**, tichý a odolný. Dnes je SSD (hlavně **NVMe M.2**) standardem systémového disku, HDD slouží k levnému ukládání velkých objemů dat.

## Proč na volbě disku záleží
- Disk určuje, jak rychle **naběhne systém**, spustí se programy a otevřou se soubory. Výměna HDD za SSD je u starších počítačů nejlevnější a nejvýraznější zrychlení.
- Na disku jsou **všechna data uživatele** – porucha disku bez zálohy znamená jejich ztrátu.
- HDD a SSD pracují na úplně jiném principu, a proto se jinak chovají, jinak se o ně pečuje a jinak se z nich mažou data.

> **Analogie:** HDD je jako gramofon – deska (plotna) se točí a přenoska (hlava) se musí fyzicky přesunout na správné místo, což trvá. SSD je jako obrovská skříň se šuplíky, kde se do kteréhokoli šuplíku sáhne elektronicky okamžitě.

## Konstrukce HDD
![Otevřený pevný disk: plotna a čtecí hlava na raménku](img/spi/20-hdd.jpg)
: Otevřený 2,5" disk z notebooku: velká lesklá **plotna** s magnetickou vrstvou, uprostřed osa motoru a vpravo **raménko** s čtecí a zápisovou hlavou, které je zrovna zaparkované mimo plotnu. Při práci hlava letí těsně nad povrchem na vzduchovém polštáři a raménko ji přesouvá mezi stopami. Prach nebo náraz může hlavu i plotnu poškodit, proto je disk normálně uzavřený.

| Část | Funkce |
|---|---|
| **Plotny** | hliníkové / skleněné disky s magnetickou vrstvou, jedna nebo více nad sebou |
| **Vřetenový motor** | otáčí plotnami – **5400, 7200**, 10 000, 15 000 ot/min |
| **Čtecí/zápisové hlavy** | na každé straně plotny, **létají nanometry nad povrchem** na vzduchovém polštáři |
| **Raménko a aktuátor** | vychyluje hlavy nad stopy (vystavovací cívka) |
| **Elektronika (PCB)** | řadič, cache (64–512 MB), rozhraní SATA/SAS |
| Hermetické pouzdro | u velkých disků **plněno heliem** (méně tření, víc ploten) |

- Hlava letí nad plotnou ve vzdálenosti několika nanometrů – kdyby byla hlava velká jako letadlo, letěla by necelý centimetr nad zemí rychlostí stovek km/h. I zrnko prachu je pro ni balvan.
- **Parkování hlav** – při vypnutí se hlavy odsunou mimo plotny na plastovou rampu, aby se plotny při rozjezdu ani otřesu nedotkly.

### Jak HDD čte a zapisuje
1. Motor roztočí plotny na pracovní otáčky.
2. Aktuátor přesune raménko s hlavou nad požadovanou **stopu** (seek).
3. Řadič počká, až se pod hlavu natočí požadovaný **sektor**.
4. Hlava při zápisu **zmagnetuje** malé oblasti povrchu v jednom nebo druhém směru (0 a 1), při čtení snímá změny magnetického pole.
5. Data jdou přes cache a rozhraní SATA do počítače.

Hlava se nesmí dotknout plotny – náraz za chodu může způsobit **havárii hlav** (head crash) a poškození povrchu. Proto je HDD citlivý na otřesy, hlavně při provozu. Notebooky s HDD měly senzor pádu, který hlavy rychle zaparkoval.

## Organizace dat na HDD
- **Stopa** – soustředná kružnice na plotně
- **Sektor** – nejmenší adresovatelná část stopy (**512 B**, dnes **4 kB – Advanced Format**)
- **Cylindr** – stejné stopy na všech plotnách nad sebou
- **Cluster (alokační jednotka)** – skupina sektorů, se kterou pracuje souborový systém
- Adresování **LBA** (Logical Block Addressing) – sektory očíslované lineárně (dříve CHS)
- **Fragmentace** – části souboru roztroušené po disku → zpomalení; řeší **defragmentace** (jen HDD!). Hlava musí pro jeden soubor přeskakovat na různá místa plotny; defragmentace přeskládá části souboru za sebe.

### Technologie záznamu
- **CMR/PMR** – kolmý záznam, standardní
- **SMR** – překrývající se stopy (vyšší kapacita, pomalý přepis – nevhodné do RAID). Stopy se překrývají jako tašky na střeše; při přepisu jedné stopy je nutné přepsat i sousední, proto je zápis pomalý.
- **HAMR / MAMR** – zápis s ohřevem laserem / mikrovlnami → 30 TB+

### Rychlost HDD
- **Přístupová doba** = **doba vystavení hlav (seek)** + **rotační zpoždění** (průměrně půl otáčky: 7200 ot/min → 4,17 ms) ≈ **8–12 ms**
- Sekvenční přenos ~150–280 MB/s, náhodné IOPS jen ~100

## Konstrukce SSD
![SSD disk M.2 NVMe](img/spi/20-ssd.jpg)
: SSD ve formátu M.2 2280 (22 × 80 mm). Štítek zakrývá paměťové čipy NAND flash, vpravo je vidět čip řadiče. Na pravém okraji je zlacený konektor s výřezem (klíč M pro NVMe přes PCIe), vlevo půlkruhový otvor pro šroubek, kterým se disk přichytí k desce. Nemá žádné pohyblivé části.

| Část | Funkce |
|---|---|
| **Flash NAND čipy** | ukládají data (SLC/MLC/TLC/QLC, 3D NAND) |
| **Řadič (controller)** | správa zápisu, mapování bloků, ECC, wear leveling, šifrování |
| **DRAM cache** | mapovací tabulka (levné SSD bez DRAM používají **HMB** – část RAM počítače) |
| **SLC cache** | část buněk pracuje v rychlém SLC režimu pro krátkodobé zápisy |

### Princip a správa SSD
- Zápis po **stránkách** (4–16 kB), mazání jen po celých **blocích** (stovky stránek)
- **Wear leveling** – rovnoměrné rozložení zápisů, aby se buňky opotřebovávaly stejně (jako střídání pneumatik na autě, aby se nesjela jen jedna)
- **TRIM** – OS informuje SSD o smazaných blocích → udržuje výkon. Bez TRIM by disk nevěděl, že data smazaného souboru už nejsou potřeba, a při úklidu by je zbytečně přesouval.
- **Garbage collection** – řadič na pozadí uvolňuje bloky
- **Over-provisioning** – rezervní kapacita pro výměnu opotřebených buněk
- **Životnost** udávána v **TBW** (např. 600 TBW na 1 TB) nebo DWPD
- **Defragmentace SSD se nedělá** – zbytečné opotřebení

### Jak SSD zapisuje – zjednodušeně
- SSD nemůže přepsat data „na místě“. Když se soubor změní, řadič zapíše novou verzi do **volné stránky** a starou označí jako neplatnou.
- Neplatné stránky se uvolní až smazáním **celého bloku** – řadič proto na pozadí přesouvá platná data jinam a bloky maže (garbage collection).
- Řadič si vede **mapovací tabulku**, kde fyzicky leží která logická data. Proto je DRAM cache u SSD důležitá – bez ní je náhodný přístup pomalejší.
- Když je SSD téměř plný, řadič má málo volných bloků a **zápis se zpomaluje** – doporučuje se nechat 10–20 % volného místa.

## Formáty a rozhraní
| Formát | Rozhraní | Rychlost čtení | Použití |
|---|---|---|---|
| **3,5" HDD** | SATA | ~250 MB/s | desktopy, NAS, servery |
| **2,5" HDD / SSD** | SATA | ~550 MB/s (SSD) | notebooky, upgrade |
| **M.2 SATA** | SATA | ~550 MB/s | starší notebooky |
| **M.2 NVMe** | **PCIe 4.0 / 5.0 x4** | **7 / 14 GB/s** | moderní PC |
| **U.2 / U.3, E1.S** | PCIe NVMe | vysoké | servery (hot-swap) |
| Serverové HDD | **SAS** | ~280 MB/s | datová centra |

- **NVMe** – protokol navržený pro Flash: tisíce front, malá latence (oproti **AHCI** pro HDD)
- **Rozhraní × protokol × formát**: M.2 je jen **tvar a konektor** modulu; po něm může vést rozhraní **SATA** (pomalejší) nebo **PCIe** a nad PCIe běží protokol **NVMe**. Proto dva stejně vypadající M.2 disky mohou mít rychlost 550 MB/s i 7000 MB/s.

### Na co si dát pozor při koupi a montáži
- Slot **M.2** může podporovat jen SATA, jen NVMe nebo obojí – ověřit v manuálu desky. Odlišit se dají i podle zářezů (klíč **M** u NVMe, **B+M** u SATA).
- Délka modulu M.2 se značí např. **2280** (22 mm široký, 80 mm dlouhý).
- Rychlé NVMe SSD (PCIe 5.0) se zahřívají – potřebují **chladič**, jinak snižují výkon (thermal throttling).
- Některé sloty M.2 sdílejí linky PCIe s porty SATA – osazení M.2 může vypnout některé SATA porty.

## Srovnání HDD a SSD
| Vlastnost | **HDD** | **SSD (NVMe)** |
|---|---|---|
| Princip | magnetické plotny, mechanika | Flash NAND, bez pohyblivých částí |
| Sekvenční rychlost | 150–280 MB/s | 3 000–14 000 MB/s |
| Přístupová doba | **~10 ms** | **~0,05–0,1 ms** |
| Náhodné IOPS | ~100 | stovky tisíc až miliony |
| Kapacita | až 30+ TB | běžně 0,5–8 TB (servery 60 TB+) |
| Cena za TB | **nízká** | vyšší |
| Odolnost proti otřesům | nízká | **vysoká** |
| Hlučnost, spotřeba | hlučný, 5–10 W | **tichý**, 2–8 W |
| Opotřebení | mechanické | omezený počet zápisů (TBW) |
| Obnova dat po poruše | často možná | obtížná |

### Kdy zvolit který disk
- **Systém, programy, hry** → NVMe SSD
- **Notebook** → SSD (odolnost, výdrž baterie)
- **Velký archiv fotek a videí, NAS, kamerový záznam** → HDD (pro NAS a nepřetržitý provoz řady NAS / Enterprise, např. WD Red, Seagate IronWolf)
- **Domácí PC** → kombinace: SSD pro systém + HDD pro data

### Příklad – upgrade starého notebooku
1. Zálohovat data.
2. Naklonovat původní HDD na nový SSD (Clonezilla, Macrium Reflect) nebo provést čistou instalaci.
3. Vyměnit disk, v BIOS/UEFI zkontrolovat režim **AHCI** a pořadí bootování.
4. Ověřit, že ve Windows je zapnutý **TRIM** a disk je rozpoznán jako SSD (vypnutá plánovaná defragmentace).
Výsledek: start systému z minuty na několik sekund.

## Historie pevných disků
- **1956** – IBM 350 RAMAC: první pevný disk, 50 talířů o průměru 60 cm, kapacita 5 milionů 6bitových znaků (asi **3,75 MB**), velikost skříně.
- **1980** – první 5,25" disk pro osobní počítače (5 MB).
- **90. léta** – 3,5" a 2,5" disky, rozhraní IDE/ATA, kapacity v GB.
- **2003** – rozhraní **SATA**, 2006 kolmý zápis (PMR).
- **2008–2015** – nástup **SSD** do běžných PC, NVMe (specifikace 2011, první disky 2012–2014).
- **Současnost** – HDD přes 20 TB (HAMR, helium), NVMe SSD přes PCIe 5.0 s rychlostí přes 10 GB/s.

## Disky do serverů a NAS
- **Enterprise / NAS disky** (WD Red, Seagate IronWolf, Exos) – nepřetržitý provoz 24/7, vyšší **MTBF**, odolnost vůči vibracím více disků vedle sebe, delší záruka.
- **SAS** – serverové rozhraní, dva porty pro redundantní připojení, vyšší spolehlivost.
- **SMR disky** se do RAID polí nehodí – při přestavbě pole jsou velmi pomalé.
- Disky se spojují do **RAID** (PSS 18) – zrcadlení nebo parita chrání proti výpadku jednoho disku, ale **nenahrazuje zálohu**.

## Spolehlivost a diagnostika
- **S.M.A.R.T.** – vnitřní monitorování stavu (realokované sektory, teplota, hodiny provozu, opotřebení SSD); nástroje CrystalDiskInfo, smartctl
  - **Realokovaný sektor** – vadný sektor, který disk sám nahradil rezervním; rostoucí počet je varování, že disk dosluhuje a je čas zálohovat a vyměnit ho.
- **MTBF** (střední doba mezi poruchami), AFR (roční poruchovost)
- Typické poruchy HDD: **vadné sektory**, havárie hlav, motor; SSD: selhání řadiče, opotřebení
- Ochrana: **RAID** (PSS 18) a hlavně **zálohy** – RAID není záloha!

## Bezpečné mazání a šifrování
- Prosté smazání / formátování **data neodstraní** – lze obnovit
- HDD: **přepis** (nástroje shred, DBAN); SSD: **Secure Erase** příkazem řadiče, **kryptografické mazání**
  - U SSD přepis souboru nestačí – řadič zapíše nová data jinam a stará mohou zůstat v neplatných blocích. **Kryptografické mazání**: disk data stále šifruje a při mazání jen zničí klíč, čímž se celý obsah stane nečitelným.
- **Fyzická likvidace** – drcení (citlivá data)
- **Šifrování disku**: **BitLocker** (Windows), **LUKS** (Linux), FileVault (macOS), samošifrovací disky (SED)

## Výhody a nevýhody
| | HDD | SSD |
|---|---|---|
| **Výhody** | nízká cena za TB, velké kapacity, data lze často obnovit specializovanou firmou | vysoká rychlost, nízká latence, tichý, odolný proti nárazům, nízká spotřeba |
| **Nevýhody** | pomalý, hlučný, citlivý na otřesy, vyšší spotřeba | vyšší cena za TB, omezený počet zápisů, náhlé selhání bez varování, obtížná obnova dat |

## Klonování a migrace
Při výměně HDD za SSD se systém **naklonuje** (Clonezilla, Macrium Reflect, nástroje výrobce) nebo nainstaluje čistě. Po klonování ověřit **zarovnání oddílů**, zapnutý režim **AHCI** a funkci **TRIM**.
`
    },
    {
      n: 21,
      title: "Grafické karty",
      body: `
> **Shrnutí:** **Grafická karta (GPU)** vytváří obraz pro monitor a zrychluje 3D grafiku. Jádrem je **grafický procesor** s tisíci jednoduchých jader pro **paralelní výpočty**, který má vlastní rychlou paměť **VRAM** (GDDR6/GDDR7). Grafika je buď **integrovaná** (v procesoru), nebo **dedikovaná** (samostatná karta v **PCIe x16**). Dnes GPU slouží i k výpočtům a **AI** (CUDA).

## Proč má počítač grafický procesor
- Obraz na monitoru se skládá z milionů pixelů a obnovuje se 60–240× za sekundu. U 4K monitoru je to přes **8 milionů pixelů** v každém snímku.
- Výpočet barvy každého pixelu je jednoduchý, ale je jich obrovské množství a dají se počítat **současně**.
- **CPU** má několik silných jader pro složité sekvenční úlohy. **GPU** má **tisíce jednodušších jader**, která zpracují stejnou operaci na mnoha datech najednou.
- Proto GPU zvládá nejen grafiku, ale i jiné úlohy s velkým množstvím stejných výpočtů – AI, střih videa, simulace.

| | **CPU** | **GPU** |
|---|---|---|
| Počet jader | jednotky až desítky | tisíce |
| Typ jader | složitá, rychlá v jednom vlákně | jednoduchá, specializovaná |
| Vhodné úlohy | logika programu, OS, větvení | paralelní výpočty – pixely, matice, AI |
| Přirovnání | několik profesorů | tisíce žáků počítajících jednoduché příklady |

### Základní pojmy
- **Pixel** – jeden bod obrazu se svou barvou; **rozlišení** = počet pixelů (Full HD 1920 × 1080, 4K 3840 × 2160).
- **FPS** (frames per second) – kolik snímků za sekundu karta vytvoří; plynulý pohyb začíná kolem 60 FPS.
- **VRAM** – paměť přímo na grafické kartě; jsou v ní textury (obrázky povrchů), 3D modely a hotové snímky.
- **Framebuffer** – část VRAM, kde leží hotový snímek připravený k odeslání na monitor.
- **Ovladač (driver)** – program, který překládá požadavky hry a systému do „jazyka“ konkrétní grafické karty.

## Integrovaná vs. dedikovaná grafika
| | **Integrovaná (iGPU)** | **Dedikovaná (dGPU)** |
|---|---|---|
| Umístění | součást CPU / SoC | samostatná karta, slot **PCIe x16** |
| Paměť | **sdílí operační RAM** | vlastní **VRAM** (8–32 GB) |
| Výkon | kancelář, video, lehké hry | **hry, 3D, střih videa, AI** |
| Spotřeba | nízká (desítky W) | vysoká (**75–600 W**) |
| Příklady | Intel Arc (Core Ultra), AMD Radeon 780M/890M, Apple M | **NVIDIA GeForce RTX**, **AMD Radeon RX**, Intel Arc B |

- Notebooky často mají **obě** grafiky: běžná práce běží na integrované (úspora baterie), hry a náročné aplikace přepnou na dedikovanou (NVIDIA Optimus, AMD Switchable Graphics).
- Integrovaná grafika dnes bez problémů zvládne kancelář, 4K video a více monitorů – dedikovaná karta je potřeba až pro hry, 3D a AI.

## Části grafické karty
![Dedikovaná grafická karta](img/spi/21-gpu.jpg)
: Výkonná grafická karta zepředu: celou délku zabírá chladič se třemi ventilátory, pod ním je grafický čip a paměti GDDR. Karta se zasouvá do slotu PCI Express x16, výstupy pro monitory (HDMI, DisplayPort) jsou na záslepce na kratší straně. Takové karty mají přídavné napájení, protože slot sám dodá jen 75 W.

| Část | Funkce |
|---|---|
| **GPU (grafický čip)** | tisíce výpočetních jader – NVIDIA **CUDA cores**, AMD **Stream processors** |
| **VRAM** | snímkový buffer, textury, modely – **GDDR6, GDDR6X, GDDR7**, HBM |
| **Paměťová sběrnice** | šířka 128–512 bitů → **propustnost** (stovky GB/s až > 1 TB/s) |
| **VRM** | napájení GPU a paměti |
| **Chladič** | heatpipe, žebra, 2–3 ventilátory, výjimečně vodní blok |
| **Rozhraní** | **PCIe 4.0 / 5.0 x16** |
| **Napájecí konektory** | PCIe 8pin, **12VHPWR / 12V-2x6** (až 600 W) |
| **Video výstupy** | HDMI, DisplayPort, (USB-C) |
| **BIOS karty** | firmware GPU |

## Grafický řetězec (rendering pipeline)
> **Analogie:** Vykreslení snímku připomíná výrobu fotky z makety: nejdřív se rozestaví modely a kamera (vrcholy, perspektiva), pak se scéna „vyfotí“ do mřížky bodů (rasterizace), každý bod se vybarví podle materiálu a světla (pixel shader) a nakonec se dořeší, co je vpředu a co schované za tím (Z-buffer).

1. **Aplikace** (hra) posílá přes **API** a ovladač data scény – vrcholy, textury, příkazy
2. **Vertex shader** – transformace vrcholů 3D modelů (pozice, kamera, perspektiva)
3. **Geometrie / teselace** – zjemnění sítě trojúhelníků
4. **Rasterizace** – převod trojúhelníků na **pixely (fragmenty)**
5. **Pixel (fragment) shader** – barva pixelu: **textury, osvětlení, stíny**
6. **ROP** – hloubkový test (Z-buffer), průhlednost, **antialiasing** → zápis do **framebufferu**
   - **Shader** = malý program, který GPU spouští pro každý vrchol nebo pixel zvlášť – proto se hodí tisíce jader.
   - **Z-buffer** si u každého pixelu pamatuje vzdálenost od kamery, aby bližší objekt překryl vzdálenější.
   - **Antialiasing** vyhlazuje „zubaté“ šikmé hrany smícháním barev na okraji.
7. Výstup na monitor

### Moderní technologie
- **Ray tracing** – fyzikálně přesné **sledování paprsků** (odrazy, stíny, globální osvětlení); jednotky **RT cores**. Pro každý pixel se „vystřelí“ paprsek z kamery a sleduje se, od čeho se odrazí a odkud na místo dopadá světlo – výsledek je realistický, ale výpočetně velmi náročný.
- **Upscaling** – hra se vykreslí v nižším rozlišení a dopočítá – **NVIDIA DLSS** a Intel XeSS (AI), **AMD FSR** (do verze 3 bez AI, FSR 4 s AI)
- **Generování snímků (Frame Generation)** – vkládání dopočítaných mezisnímků (DLSS pomocí AI, FSR 3 bez AI)
- **Tensor cores** – akcelerace maticových výpočtů (AI)
- **Adaptivní synchronizace** – G-Sync, FreeSync (bez trhání obrazu, SPI 23)

### Příklad – jak vznikne jeden snímek ve hře
Hra pošle grafické kartě seznam objektů (postava, budovy, terén) složených z tisíců trojúhelníků. GPU nejdřív spočítá, kde se trojúhelníky objeví na obrazovce z pohledu kamery. Potom je rozloží na pixely, každému pixelu dopočítá barvu podle textury a světla a nakonec hotový snímek uloží do paměti, odkud ho výstup pošle do monitoru. Celé to musí proběhnout třeba za **7 milisekund** (144 FPS).

## Grafická API
| API | Platforma |
|---|---|
| **DirectX 12** | Windows, Xbox |
| **Vulkan** | multiplatformní, otevřené |
| **OpenGL** | starší, multiplatformní |
| **Metal** | Apple |
| **CUDA** (NVIDIA), **OpenCL**, ROCm (AMD) | **výpočty na GPU (GPGPU)** |

- **API** (Application Programming Interface) – jednotné rozhraní, přes které hra řekne „nakresli tento trojúhelník s touto texturou“, aniž by musela znát konkrétní kartu. Ovladač výrobce pak požadavek převede pro svůj čip.
- **GPGPU** – použití grafického čipu pro obecné výpočty mimo grafiku.

## Parametry grafické karty
- **Výkon GPU** – počet jader (shaderů), **frekvence**, výkon v **TFLOPS** (biliony operací s desetinnými čísly za sekundu; jako orientační číslo, karty různých výrobců a generací se jím nedají přesně srovnat)
- **Velikost VRAM** – 8 GB minimum pro hry, 12–16 GB pro 1440p/4K, 24–32 GB pro AI
- **Propustnost paměti** – kolik dat stihne GPU přečíst z VRAM za sekundu; roste se **šířkou sběrnice** a **rychlostí pamětí** (stovky GB/s až přes 1 TB/s)
- **TGP / TBP** – spotřeba celé karty → dimenzování zdroje
- Rozměry (délka, počet slotů), hlučnost
- Podpora technologií: ray tracing, DLSS/FSR, AV1 enkodér, výstupy HDMI 2.1 / DP 2.1
- **FPS** (snímky za sekundu) v hrách – hlavní praktická míra výkonu

### Jak vybrat grafickou kartu
| Použití | Doporučení |
|---|---|
| Kancelář, internet, video | stačí **integrovaná** grafika |
| Hry ve Full HD | střední třída, **8–12 GB VRAM** |
| Hry v QHD / 4K, ray tracing | vyšší třída, **12–16 GB VRAM** a víc |
| Střih videa, 3D | dostatek VRAM, hardwarový enkodér |
| AI, strojové učení | **co nejvíc VRAM**, nejčastěji NVIDIA (CUDA) |

- Zkontrolovat **délku karty** a místo ve skříni, **výkon a konektory zdroje**.
- Grafika by měla odpovídat i procesoru a monitoru – slabý CPU kartu brzdí (**bottleneck**), na 60Hz monitoru se 200 FPS neprojeví.

## Využití GPU mimo hry
- **AI a strojové učení** – trénink a běh neuronových sítí (datová centra – NVIDIA H100/B200)
- **Střih a kódování videa** – hardwarové enkodéry (NVENC, AV1)
- **3D modelování, CAD, rendering** (Blender), vědecké simulace
- Těžba kryptoměn (historicky)
- Profesionální karty: NVIDIA RTX (dříve Quadro), AMD Radeon Pro – certifikované ovladače

## Historie grafických karet
- **1981** – IBM **MDA** (monochromatický text) a **CGA** (16 barev v textu, 4 barvy v grafice 320 × 200).
- **1987** – **VGA** (640 × 480 v 16 barvách, 256 barev při 320 × 200), analogový konektor používaný desítky let.
- **1996** – 3dfx Voodoo: první populární 3D akcelerátor pro hry.
- **1999** – NVIDIA GeForce 256 – označena jako první „GPU“ (hardwarová transformace a osvětlení).
- **2007** – **CUDA**: GPU začíná sloužit k obecným výpočtům.
- **2018** – hardwarový **ray tracing** a AI upscaling (RTX, DLSS).
- **Současnost** – GPU jsou klíčem k umělé inteligenci, datová centra používají tisíce akcelerátorů.

## Výrobci a segmenty
| Výrobce | Produkty | Poznámka |
|---|---|---|
| **NVIDIA** | GeForce (hry), RTX PRO (pracovní stanice), datacentrové akcelerátory | dominantní v AI díky CUDA |
| **AMD** | Radeon, Instinct | ROCm pro výpočty, integrovaná grafika Ryzen |
| **Intel** | Arc, integrovaná grafika Iris Xe | levnější segment, kvalitní kodéry videa |
| **Apple, Qualcomm, ARM** | GPU v čipech SoC | mobily, MacBooky |

## Video výstupy
| Výstup | Max. (orientačně) | Poznámka |
|---|---|---|
| **HDMI 2.1** | 4K@144 Hz, 8K@60 Hz (48 Gb/s) | TV, monitory, zvuk, eARC |
| **DisplayPort 1.4 / 2.1** | 4K@240 Hz, 8K | monitory, řetězení (MST) |
| **USB-C (DP Alt Mode, Thunderbolt)** | podle DP | notebooky, jeden kabel |
| DVI, VGA | starší | VGA je analogový |

## Chlazení a zapojení
- Výkonná karta = velké teplo → dobré **proudění vzduchu ve skříni**
- Zdroj s dostatečnou rezervou a správnými konektory (12V-2x6 zasunout až na doraz)
- Ovladače aktualizovat (NVIDIA App, AMD Adrenalin)
- Monitor připojit do **karty**, ne do základní desky

## Typické problémy
| Problém | Možná příčina | Řešení |
|---|---|---|
| Po zapnutí není obraz | monitor připojený do desky místo karty, karta nedosedá | přepojit kabel, zkontrolovat slot a napájení |
| Artefakty, pruhy v obraze | přehřátí, vadná VRAM, přetaktování | teploty (GPU-Z, HWiNFO), vrátit výchozí takty |
| Pády her, černá obrazovka | ovladač, slabý zdroj | čistá instalace ovladače (DDU), silnější zdroj |
| Hlučnost | zaprášený chladič, vysoká zátěž | vyčistit, upravit křivku ventilátorů |
| Nízké FPS | slabá karta, zapnutá integrovaná grafika | ověřit, která GPU hru vykresluje |

## Výhody a nevýhody integrované a dedikované grafiky
- **Integrovaná:** nízká cena, malá spotřeba a teplo, delší výdrž notebooku; nevýhodou je sdílená RAM a nízký výkon ve 3D.
- **Dedikovaná:** vysoký výkon, vlastní rychlá paměť GDDR, podpora pokročilých funkcí; nevýhodou je cena, spotřeba stovky W, hluk a velikost.
- Notebooky často kombinují obě (**přepínání grafik**, NVIDIA Optimus) – kancelářská práce na integrované, hry na dedikované.

## Ovladače a údržba
- Ovladače stahovat od výrobce čipu (NVIDIA, AMD, Intel); při problémech čistá reinstalace (DDU).
- Sledovat teploty a otáčky (MSI Afterburner, GPU-Z), čistit chladič od prachu.
- U serverů pro AI se řeší chlazení, napájení a propojení více GPU (NVLink).
`
    },
    {
      n: 22,
      title: "Zvukové karty",
      body: `
> **Shrnutí:** **Zvuková karta** převádí zvuk mezi **analogovou** podobou (mikrofon, reproduktory) a **digitální** podobou v počítači. Klíčové jsou převodníky **A/D** (nahrávání) a **D/A** (přehrávání). Kvalitu digitálního zvuku určuje **vzorkovací frekvence** (44,1 / 48 kHz) a **bitová hloubka** (16 / 24 bitů). Dnes je zvuk většinou **integrovaný** na základní desce (kodek Realtek), pro hudební produkci se používají **externí audio rozhraní** přes USB.

## K čemu je zvuková karta
- Počítač pracuje jen s **čísly**, ale reproduktor potřebuje **měnící se napětí** a mikrofon vytváří také napětí. Zvuková karta je **překladatel** mezi těmito dvěma světy.
- Přehrávání: čísla ze souboru → **D/A převodník** → zesilovač → sluchátka nebo reproduktory.
- Nahrávání: mikrofon → předzesilovač → **A/D převodník** → čísla do počítače.
- Dnes ji má každý počítač, mobil i monitor s reproduktory – většinou jako malý čip (**kodek**) na základní desce.

## Zvuk a digitalizace
![Vzorkování a kvantování analogového signálu (PCM)](img/spi/22-pcm.svg)
: Červená křivka je původní analogový signál. Svislé čáry jsou **okamžiky vzorkování** (vzorkovací frekvence), modré body jsou naměřené vzorky. Svislá osa má 16 úrovní 0–15, tedy **4bitové kvantování**: každý vzorek se zaokrouhlí na nejbližší úroveň a uloží jako číslo. Čím víc úrovní (16 bitů = 65 536) a vzorků za sekundu, tím věrnější zvuk.

- **Zvuk** = mechanické vlnění vzduchu; člověk slyší **20 Hz – 20 kHz**
- **Frekvence** určuje výšku tónu (basy desítky Hz, výšky tisíce Hz), **amplituda** hlasitost. Hlasitost se udává v **decibelech (dB)** – logaritmická stupnice, +10 dB vnímáme zhruba jako dvojnásobnou hlasitost.
- **Analogový** signál se mění plynule (napětí z mikrofonu přesně kopíruje tlak vzduchu), **digitální** je řada čísel naměřených v jednotlivých okamžicích.

> **Analogie:** Digitalizace zvuku je jako natáčení filmu: kamera nezachytí pohyb plynule, ale nafotí 24 snímků za sekundu, a když se rychle promítnou, vypadá to plynule. Vzorkovací frekvence je „počet snímků“ zvuku za sekundu (44 100), bitová hloubka určuje, jak jemně se změří hodnota v každém snímku.
- **Digitalizace** (pulzně kódová modulace, **PCM**):
  1. **Vzorkování** – hodnota signálu se měří v pravidelných intervalech (vzorkovací frekvence)
  2. **Kvantování** – každý vzorek se zaokrouhlí na jednu z 2ⁿ úrovní (bitová hloubka)
  3. **Kódování** – zápis vzorků jako binárních čísel
- **Shannonův–Nyquistův teorém**: vzorkovací frekvence musí být **větší než dvojnásobek** nejvyšší frekvence signálu → **44,1 kHz** zachytí až 22 kHz; jinak vzniká **aliasing**
  - **Aliasing** – příliš vysoký tón, který se vzorkuje málo často, se po převodu ozve jako jiný, nižší (falešný) tón. Stejný jev je vidět ve filmu, kde se kola rozjíždějícího se auta zdánlivě točí pozpátku. Proto je před A/D převodníkem filtr, který příliš vysoké frekvence odstraní.

| Parametr | CD | Studio / video | Hi-Res |
|---|---|---|---|
| **Vzorkovací frekvence** | **44,1 kHz** | **48 kHz** | 96–192 kHz |
| **Bitová hloubka** | **16 bit** (dynamika ~96 dB) | 24 bit (~144 dB) | 24–32 bit |
| Kanály | 2 (stereo) | stereo / vícekanál | |

**Datový tok nekomprimovaného zvuku** získáme vynásobením počtu vzorků za sekundu, počtu bitů a počtu kanálů – u CD vychází **1411 kb/s**, tedy asi **10 MB za minutu** hudby. Proto se pro běžný poslech používá komprese (MP3, AAC).

### Proč zrovna 44,1 kHz a 16 bitů
- Člověk slyší do zhruba 20 kHz. Aby šlo takový tón zachytit, je potřeba měřit **alespoň dvakrát rychleji** – proto 44,1 kHz s malou rezervou.
- 16 bitů znamená 65 536 úrovní hlasitosti – to stačí na rozsah od tichého šepotu po hlasitý koncert.
- Vyšší hodnoty (24 bitů, 96 kHz) mají smysl hlavně **při nahrávání a úpravách** ve studiu (rezerva při zesilování a míchání), pro poslech je rozdíl prakticky neslyšitelný.

## Části zvukové karty
| Část | Funkce |
|---|---|
| **A/D převodník (ADC)** | analogový signál z mikrofonu/linky → digitální |
| **D/A převodník (DAC)** | digitální → analogový pro reproduktory / sluchátka |
| **DSP** (signálový procesor) | efekty, ekvalizér, prostorový zvuk, potlačení šumu (čip specializovaný na rychlé matematické úpravy signálu) |
| **Zesilovač** | **sluchátkový** zesilovač, předzesilovač mikrofonu |
| **Kodek** | integrovaný čip s ADC + DAC (Realtek ALC) |
| **Rozhraní** | k počítači – PCIe, USB, HD Audio (na desce) |
| **Konektory** | vstupy a výstupy |

## Typy zvukových karet
![Zvukový čip C-Media CMI8738 pro interní zvukové karty PCI](img/spi/22-karta.jpg)
: Detail čipu CMI8738 (varianta s HSP56 softmodemem – zvuk + modem) – jednočipový zvukový řadič, ze kterého se stavěly levné interní zvukové karty do slotu PCI. Obsahuje převodníky A/D a D/A a podporu prostorového zvuku. Kolem pouzdra jsou vývody (nožičky), přes které je připojený k desce.

| Typ | Popis | Použití |
|---|---|---|
| **Integrovaná** | kodek na základní desce (Intel **HD Audio** + Realtek) | běžné použití |
| **Interní (PCIe)** | samostatná karta, lepší DAC a odstínění | audiofilové, hráči |
| **Externí USB / Thunderbolt** | **audio rozhraní** s předzesilovači, XLR vstupy, **phantomové napájení 48 V** | **nahrávání, hudební produkce**, podcasty |
| **USB DAC / sluchátkový zesilovač** | jen přehrávání ve vysoké kvalitě | poslech hudby |
| **HDMI / DisplayPort audio** | zvuk přes grafickou kartu | televize, monitory |

### Kdy se vyplatí externí zvuková karta
- **Hudebník, streamer, podcaster** – potřebuje kvalitní **mikrofonní předzesilovač**, konektory **XLR** a jack 6,3 mm, phantomové napájení **+48 V** pro kondenzátorové mikrofony a nízkou latenci (ovladač **ASIO**).
- **Audiofil** – externí **DAC** se zesilovačem pro náročná sluchátka.
- **Hráč** – stačí integrovaný zvuk nebo USB headset; dražší karta přinese hlavně lepší sluchátkový výstup.
- Externí karta je mimo počítač, takže ji **neruší elektrické rušení** zdroje a grafiky (brum, praskání).

## Konektory
| Konektor | Barva / typ | Použití |
|---|---|---|
| **Jack 3,5 mm – výstup (Line Out)** | **zelená** | reproduktory, sluchátka |
| **Jack 3,5 mm – mikrofon** | **růžová** | mikrofon (mono) |
| **Jack 3,5 mm – vstup (Line In)** | **modrá** | externí zdroj |
| Zadní / centrální / boční kanály | černá, oranžová, šedá | prostorový zvuk 5.1 / 7.1 |
| **Jack 6,3 mm** | | studiová sluchátka, nástroje |
| **XLR** | 3 piny, symetrický | profesionální mikrofony |
| **S/PDIF** – optický (TOSLINK) / koaxiální | | **digitální** výstup do receiveru |
| **MIDI** | 5 pinů nebo přes USB | ovládání hudebních nástrojů (ne zvuk!) |
| **TRRS jack 3,5 mm** | 4 kontakty | headset (sluchátka + mikrofon) |

## Parametry kvality
- **SNR** (odstup signálu od šumu) – dB, čím víc, tím lépe (> 100 dB kvalitní); udává, o kolik je užitečný zvuk silnější než šum, který karta přidává sama
- **THD+N** (harmonické zkreslení + šum) – %, čím méně, tím lépe
- **Frekvenční rozsah** – 20 Hz – 20 kHz s minimálním zvlněním
- **Dynamický rozsah**, přeslech mezi kanály
- **Latence** – zpoždění mezi vstupem a výstupem (důležité pro nahrávání – ovladače **ASIO**). Zpěvák, který se slyší ve sluchátkách se zpožděním 50 ms, začne být rozhozený; ASIO obchází část zvukového systému Windows a zpoždění snižuje na jednotky ms.
- **Symetrické (balanced) vedení** u XLR – signál jde dvěma vodiči v opačné fázi; rušení se do obou naindukuje stejně a na vstupu se odečte. Proto lze vést mikrofonní kabel desítky metrů bez brumu.
- **Phantomové napájení 48 V** – napětí posílané po mikrofonním kabelu; potřebují ho kondenzátorové mikrofony, které mají uvnitř elektroniku.
- **Výstupní impedance** a výkon pro sluchátka (vysokoimpedanční sluchátka potřebují zesilovač)

## Prostorový zvuk
- **Stereo (2.0)**, **2.1** (+ subwoofer), **5.1** (přední L/R, centrální, 2 zadní, subwoofer), **7.1**
- **Dolby Atmos**, DTS:X – objektový zvuk včetně výškových kanálů
- **Virtuální prostorový zvuk** ve sluchátkách (HRTF)

## Zvukové formáty
| Formát | Komprese | Poznámka |
|---|---|---|
| **WAV, AIFF** | **bez komprese** (PCM) | studio, editace |
| **FLAC, ALAC** | **bezeztrátová** | archivace hudby, ~50–60 % velikosti |
| **MP3** | **ztrátová** | 128–320 kb/s, psychoakustický model |
| **AAC, Opus, Ogg Vorbis** | ztrátová | streamování, lepší kvalita při stejném toku |

**Ztrátová komprese** odstraní složky, které člověk neslyší (maskování), **bezeztrátová** zachová původní data.

- **Maskování** – hlasitý zvuk „přehluší“ tišší zvuk o podobné frekvenci, který znějí současně nebo těsně po něm; ucho ho stejně nevnímá, takže ho kodér nemusí ukládat. Na tomto **psychoakustickém modelu** stojí MP3 i AAC.
- **Bezeztrátová** komprese funguje jako ZIP – po rozbalení jsou data bit po bitu stejná jako originál, jen se ušetří méně místa.

## Historie zvuku v PC
- **1981** – IBM PC měl jen **PC speaker** (jednoduché pípání).
- **1987–1989** – zvukové karty **AdLib** a **Sound Blaster** (Creative) – FM syntéza, později digitální zvuk; Sound Blaster se stal standardem pro hry.
- **90. léta** – MIDI, wavetable syntéza, 3D zvuk.
- **1997 / 2004** – standardy **AC'97** a **Intel HD Audio** – zvukový kodek integrovaný na základní desce, samostatné karty jen pro náročné.
- **Současnost** – zvuk přes HDMI/DisplayPort do monitoru nebo TV, USB a Bluetooth sluchátka mají vlastní D/A převodník, externí audio rozhraní pro tvůrce.

## Bezdrátový zvuk – Bluetooth kodeky
| Kodek | Kvalita | Poznámka |
|---|---|---|
| **SBC** | základní | povinný pro všechna zařízení |
| **AAC** | dobrá | výhodný u Apple zařízení |
| **aptX / aptX HD** | dobrá až velmi dobrá, nízké zpoždění (aptX LL) | Qualcomm, Android |
| **LDAC** | vysoká (až 990 kb/s) | Sony, citlivý na rušení |
| **LC3 (LE Audio)** | dobrá při nízkém datovém toku | nový standard, sdílení zvuku (Auracast) |

U Bluetooth zvuku vzniká **zpoždění** (desítky až stovky ms) – vadí ve hrách a při videohovorech.

## Software a ovladače
- Rozhraní OS: Windows **WASAPI**, profesionální **ASIO**; Linux **ALSA, PipeWire**; macOS **Core Audio**
- **DAW** (digitální audio pracoviště) – Audacity, Reaper, FL Studio, Ableton
- Bluetooth audio – kodeky **SBC, AAC, aptX, LDAC**, LE Audio (LC3)

## Typické problémy a jejich řešení
| Problém | Řešení |
|---|---|
| Není slyšet zvuk | zkontrolovat **výchozí výstupní zařízení**, hlasitost, ztlumení, správný konektor |
| Mikrofon nefunguje | oprávnění aplikací k mikrofonu (Windows), výchozí vstup, konektor růžový/kombinovaný |
| Bzučení, brum | zemní smyčka, nestíněný kabel, přední panel – použít zadní konektory nebo externí kartu |
| Zpoždění zvuku při nahrávání | ovladač **ASIO**, menší buffer |
| Zvuk přes HDMI do TV | v nastavení zvolit výstup grafické karty, nainstalovat zvukový ovladač GPU |

## Příklad – nahrávání podcastu
Mikrofon s konektorem XLR se připojí do externího **USB audio rozhraní**, které mu dodá phantomové napájení. Nahrává se ve **48 kHz / 24 bit** do formátu **WAV** (bez ztráty kvality). Po střihu se výsledek uloží do **MP3** nebo **AAC** pro publikaci, aby soubor nebyl zbytečně velký.

## Výhody a nevýhody řešení zvuku
- **Integrovaný kodek** – zdarma, pro běžné použití dostačuje; nevýhodou je možný šum z ostatních komponent desky.
- **Interní karta (PCIe)** – lepší převodníky a stínění, ale omezená nabídka.
- **Externí USB rozhraní** – nejlepší oddělení od rušení, mikrofonní předzesilovače, phantomové napájení 48 V; nevýhodou je cena.
`
    },
    {
      n: 23,
      title: "Monitory",
      body: `
> **Shrnutí:** **Monitor** zobrazuje obraz z grafické karty. Dnes převládají **LCD** (s **LED podsvícením**) s panely **TN, VA, IPS**, a samosvítící **OLED**. Hlavní parametry jsou **úhlopříčka, rozlišení, obnovovací frekvence (Hz), doba odezvy, kontrast, jas, barevný gamut a pozorovací úhly**. Obraz tvoří **pixely** složené ze subpixelů **RGB**.

## Proč je monitor důležitý
- Monitor je zařízení, na které se uživatel dívá celý den – ovlivňuje **pohodlí, únavu očí** i produktivitu.
- Pro každé použití se hodí jiný typ: grafik potřebuje **věrné barvy**, hráč **vysokou frekvenci a rychlou odezvu**, kancelář **ergonomii a ostrý text**.
- I nejvýkonnější grafická karta je k ničemu, když monitor nedokáže obraz zobrazit (např. 200 FPS na 60Hz monitoru).

### Jak vzniká barevný obraz
- Obraz tvoří mřížka **pixelů**. Každý pixel má tři **subpixely – červený, zelený a modrý (RGB)**.
- Smícháním jejich jasu vzniká libovolná barva (**aditivní míchání**): všechny naplno = bílá, všechny zhasnuté = černá.
- Při 8 bitech na kanál má každý subpixel 256 úrovní jasu, celkem asi **16,7 milionu barev**.

## Historie a principy
| Technologie | Princip | Stav |
|---|---|---|
| **CRT** (obrazovka) | elektronový paprsek rozsvěcuje luminofor | historie |
| **LCD** | **tekuté krystaly** natáčejí polarizované světlo z podsvícení | **nejrozšířenější** |
| **OLED** | **organické diody** – každý subpixel **svítí sám** | rychle roste |
| **Mini-LED** | LCD s tisíci malých LED a lokálním stmíváním | špičkové LCD |
| **Micro-LED** | samosvítící anorganické LED | drahé, budoucnost |
| **E-ink** | elektronický papír, odraz světla | čtečky knih |
| Plazma | výboj v plynu | zaniklé |

## LCD – princip
![Vrstvy segmentového LCD displeje](img/spi/23-lcd.svg)
: Obrázek ukazuje jednoduchý **segmentový** displej (jako na kalkulačce), čísla označují vrstvy: **1** – svislý polarizační filtr, **2** – sklo s elektrodami ve tvaru segmentů, **3** – stočené tekuté krystaly, **4** – sklo se společnou elektrodou, **5** – vodorovný polarizační filtr, **6** – odrazná vrstva. Bez napětí krystaly otočí světlo o 90° a projde oběma filtry; s napětím se narovnají, světlo neprojde a segment zčerná. Monitor má místo zrcadla podsvícení a navíc tranzistory TFT a barevné filtry RGB.

~~~text
[podsvícení LED] → [polarizátor] → [tekuté krystaly + TFT tranzistory] → [barevné filtry RGB] → [polarizátor] → oko
~~~
- **Polarizace** – světlo kmitá v různých směrech; polarizační filtr propustí jen kmity v jednom směru (podobně jako plot ze svislých latěk propustí jen švihadlo kmitající nahoru a dolů). Dva filtry otočené o 90° světlo zastaví úplně.
- Krystaly samy nesvítí – **natáčejí polarizaci** podle napětí → propustí víc nebo méně světla
- Každý subpixel řídí **tranzistor TFT** (aktivní matice) – tenkovrstvý tranzistor přímo na skle, který drží napětí subpixelu po celou dobu snímku; Full HD panel jich má přes 6 milionů
- Podsvícení: **Edge-lit** (LED po okraji), **Direct-lit**, **Mini-LED** s **lokálním stmíváním (FALD)** – podsvícení je rozdělené na stovky až tisíce zón a v tmavých částech obrazu se zóny ztlumí, takže černá je tmavší
- Černá nikdy není úplně černá – podsvícení prosvítá (**blooming**, **backlight bleeding**)

### Zjednodušeně
LCD funguje jako **okenice před lampou**: podsvícení svítí stále a tekuté krystaly pro každý subpixel nastavují, kolik světla propustí. Barvu dodá barevný filtr. Proto LCD nikdy nezobrazí dokonalou černou – „okenice“ úplně nedoléhá.

## Typy LCD panelů
| Panel | Odezva | Kontrast | Barvy a úhly | Cena | Použití |
|---|---|---|---|---|---|
| **TN** (Twisted Nematic) | **nejrychlejší** | nízký (1000:1) | **špatné úhly**, horší barvy | nízká | levné / e-sportové |
| **VA** (Vertical Alignment) | střední (smazávání v tmavých scénách) | **vysoký (3000–5000:1)** | dobré barvy | střední | filmy, zakřivené monitory |
| **IPS** (In-Plane Switching) | rychlá (moderní 1 ms) | střední (1000:1), **IPS glow** | **nejlepší barvy a úhly (178°)** | střední–vyšší | grafika, kancelář, hry |

- Panely se liší tím, **jak se krystaly natáčejí**: u TN se šroubovitě zkrucují, u VA stojí svisle a sklápějí se, u IPS se otáčejí v rovině displeje. Natáčení v rovině (IPS) způsobuje, že se barvy při pohledu ze strany téměř nemění.
- **IPS glow** – slabé světlé zabarvení rohů tmavého obrazu při pohledu z blízka nebo ze strany.

## OLED
- Každý subpixel je samostatná organická LED → **dokonalá černá** (pixel zhasne), **nekonečný kontrast**
- **Odezva ~0,03 ms**, široké úhly, tenké a ohebné displeje
- Varianty: **WOLED** (LG – bílé subpixely + filtry), **QD-OLED** (Samsung – kvantové tečky, sytější barvy)
- Nevýhody: **vypalování (burn-in)** statických prvků, nižší jas na celé ploše, cena
  - **Burn-in** – organický materiál stárne tím rychleji, čím víc svítí. Když je na obrazovce dlouho stále stejný prvek (logo stanice, hlavní panel), jeho subpixely zestárnou víc a obrys zůstane slabě vidět. Monitory se brání posouváním obrazu o pár pixelů a údržbou panelu ve vypnutém stavu.
- Mobily (AMOLED), televize, herní monitory

### LCD × OLED – shrnutí
| Vlastnost | LCD (IPS/VA) | OLED |
|---|---|---|
| Zdroj světla | podsvícení LED | každý subpixel svítí sám |
| Černá a kontrast | šedavá černá | **dokonalá černá** |
| Odezva | 1–5 ms | **~0,03 ms** |
| Jas na celé ploše | **vysoký** | nižší |
| Životnost, statický obraz | **bez vypalování** | riziko burn-in |
| Cena | **nižší** | vyšší |

## Parametry monitoru
| Parametr | Význam | Typické hodnoty |
|---|---|---|
| **Úhlopříčka** | v **palcích** (1" = 2,54 cm) | 24", 27", 32", 34" ultrawide |
| **Rozlišení** | počet pixelů | Full HD **1920×1080**, QHD **2560×1440**, 4K UHD **3840×2160** |
| **Poměr stran** | šířka : výška | **16:9**, 16:10, 21:9 (ultrawide) |
| **Jemnost (PPI)** | pixely na palec | 27" QHD ≈ 109 PPI, 27" 4K ≈ 163 PPI |
| **Obnovovací frekvence** | kolikrát za sekundu se obraz překreslí | 60, **144**, 240, 360+ **Hz** |
| **Doba odezvy** | změna barvy pixelu (GtG) | 1–5 ms LCD, 0,03 ms OLED |
| **Kontrast** | poměr nejjasnější bílé a nejtmavší černé | 1000:1 IPS, 3000:1 VA, ∞ OLED |
| **Jas** | cd/m² (nit) | 250–400, HDR 600–1000+ |
| **Barevný gamut** | rozsah barev | **sRGB**, **DCI-P3**, Adobe RGB (% pokrytí) |
| **Bitová hloubka barev** | odstíny na kanál | 8 bit (16,7 mil. barev), 10 bit (1,07 mld.) |
| **Pozorovací úhly** | změna obrazu při pohledu ze strany | 178° IPS |
| Input lag | zpoždění vstupu | ms |

- **cd/m² (nit)** – jednotka jasu, tedy kolik světla vyzařuje plocha; v kanceláři stačí 250–350 nitů, HDR potřebuje výrazně víc.
- **Gamut** – „paleta“ barev, kterou monitor umí zobrazit; **sRGB** je základ pro web a kancelář, **DCI-P3** pro filmy a HDR, **Adobe RGB** pro tiskovou grafiku. Údaj „100 % sRGB“ znamená, že monitor pokryje celou tuto paletu.
- **GtG (gray-to-gray)** – doba, za kterou pixel přejde z jednoho odstínu šedi na jiný.

### Na co parametry v praxi mají vliv
- **Úhlopříčka a rozlišení** spolu souvisí: 27" Full HD má viditelné pixely a neostrý text, 27" QHD je ostrý. U 4K na malém monitoru je nutné **škálování** (125–150 %).
- **Obnovovací frekvence** – kolikrát za sekundu se obraz překreslí. 144 Hz je oproti 60 Hz znát i při běžném pohybu myší, ve hrách je obraz plynulejší.
- **Doba odezvy** – pomalá odezva způsobí šmouhy za pohybujícími se objekty (**ghosting**).
- **Hodnoty od výrobce** (odezva 1 ms, kontrast 1 000 000:1) jsou často marketingové – lepší je hledat nezávislé testy.

## Technologie a funkce
- **Adaptivní synchronizace** – **G-Sync** (NVIDIA), **FreeSync** (AMD), VESA AdaptiveSync → frekvence monitoru se přizpůsobí FPS grafické karty → **bez trhání obrazu (tearing)** a zasekávání
  - **Tearing** vzniká, když grafika pošle nový snímek v době, kdy monitor ještě vykresluje předchozí – horní část obrazu je ze starého snímku, dolní z nového a na rozhraní je vidět „trhlina“. Adaptivní synchronizace nechá monitor počkat na hotový snímek.
- **HDR** (High Dynamic Range) – vyšší jas a kontrast; certifikace **VESA DisplayHDR 400–1400**, HDR10, Dolby Vision
- **Flicker-free** (bez blikání PWM podsvícení), **filtr modrého světla**
  - Levnější monitory snižují jas podsvícení rychlým blikáním (PWM, viz SPI 10); oko ho vědomě nevidí, ale může způsobovat únavu a bolest hlavy. Flicker-free monitory regulují jas plynulou změnou proudu.
- **Kalibrace** barev (kolorimetr) – profesionální grafika
- **Matný × lesklý** povrch
- **Ergonomie** – nastavení výšky, náklonu, otočení (pivot), **VESA** úchyt (75/100 mm)
- **USB-C s Power Delivery** – obraz, data i napájení notebooku jedním kabelem; **KVM přepínač**

## Ergonomie a zdraví
- Horní okraj obrazovky ve **výšce očí nebo mírně pod ní**, vzdálenost asi **50–70 cm** (délka paže).
- Monitor kolmo k oknu, aby neodrážel světlo; **matný povrch** omezuje odlesky.
- **Flicker-free** podsvícení (bez PWM blikání) a **filtr modrého světla** snižují únavu očí.
- Pravidlo **20-20-20** – každých 20 minut se na 20 sekund podívat do vzdálenosti asi 6 metrů.
- Stojan s nastavením výšky, náklonu a otočení (pivot), případně držák **VESA**.

## Rozhraní
| Rozhraní | Typ | Poznámka |
|---|---|---|
| **VGA (D-Sub)** | analogové | zastaralé |
| **DVI** | digitální (DVI-I i analog) | zastaralé |
| **HDMI 2.0 / 2.1** | digitální + zvuk | 4K@60 / 4K@144 Hz |
| **DisplayPort 1.4 / 2.1** | digitální + zvuk | vysoké frekvence, řetězení monitorů (MST) |
| **USB-C / Thunderbolt** | DP Alt Mode | notebooky |

## Výpočet a výběr
- Datový tok roste s rozlišením × frekvencí × barevnou hloubkou → 4K@144 Hz potřebuje HDMI 2.1 nebo DP 1.4 s DSC (**Display Stream Compression** – vizuálně bezeztrátová komprese obrazu v kabelu)
- **Kancelář**: 24–27" IPS, Full HD/QHD, 60–100 Hz, ergonomický stojan
- **Hry**: 27" QHD, 144–240 Hz, IPS/OLED, adaptivní synchronizace
- **Grafika / foto**: IPS 4K, pokrytí Adobe RGB/DCI-P3, kalibrace, 10 bit
- **Zdraví**: vzdálenost 50–70 cm, horní okraj v úrovni očí, pravidlo 20-20-20

## Příklad – nastavení monitoru po zapojení
1. Připojit monitor kabelem DisplayPort nebo HDMI do **grafické karty**.
2. Ve Windows nastavit **nativní rozlišení** (jinak je obraz rozmazaný) a **obnovovací frekvenci** – u 144Hz monitoru se často nechá 60 Hz.
3. Nastavit **škálování** textu a uspořádání více monitorů.
4. V menu monitoru upravit jas podle okolního světla, případně zapnout adaptivní synchronizaci a HDR.
5. Nastavit výšku a vzdálenost – horní okraj obrazovky v úrovni očí.

## Typické problémy
| Problém | Příčina a řešení |
|---|---|
| Rozmazaný obraz | nenativní rozlišení – nastavit doporučené |
| Monitor běží jen na 60 Hz | změnit v nastavení zobrazení, použít DisplayPort nebo HDMI 2.0+ |
| „Žádný signál“ | špatný vstup v menu monitoru, kabel v desce místo v grafice |
| Mrtvý nebo trvale svítící pixel | vada panelu – reklamace podle počtu vadných pixelů |
| Trhání obrazu ve hrách | zapnout G-Sync/FreeSync nebo V-Sync |

## Výhody a nevýhody typů panelů
| Panel | Výhody | Nevýhody | Vhodný pro |
|---|---|---|---|
| **TN** | rychlá odezva, levný | špatné pozorovací úhly a barvy | levné herní monitory (dnes ustupuje) |
| **IPS** | věrné barvy, široké úhly | nižší kontrast, „IPS glow“ | grafika, kancelář, univerzální použití |
| **VA** | vysoký kontrast, hluboká černá | pomalejší přechody, rozmazání | filmy, kancelář |
| **OLED** | dokonalá černá, okamžitá odezva | cena, riziko vypálení statických prvků | hry, filmy, prémiové notebooky |
| **Mini-LED** | vysoký jas, HDR, lokální stmívání | „halo“ efekt kolem jasných objektů | HDR obsah |

## Více monitorů a kalibrace
- **Více monitorů** zvyšuje produktivitu (programování, správa sítí, dohled); zapojení přes více výstupů grafiky, **DisplayPort MST** nebo dokovací stanici.
- **Kalibrace** pomocí kolorimetru nastaví věrné barvy – nutné pro grafiky a fotografy; výsledkem je **ICC profil**.
`
    },
    {
      n: 24,
      title: "Vstupní (polohovací) zařízení",
      body: `
> **Shrnutí:** **Vstupní zařízení** předávají počítači data a příkazy od uživatele nebo z okolí. Hlavní jsou **klávesnice** a **polohovací zařízení** – **myš, touchpad, dotyková obrazovka, trackball, grafický tablet, joystick**. Dalšími vstupy jsou **skener, mikrofon, webkamera**, čtečky kódů a biometrie. Připojují se přes **USB** nebo bezdrátově (**Bluetooth**, 2,4 GHz přijímač).

## K čemu slouží vstupní zařízení
- Převádějí činnost člověka (stisk klávesy, pohyb ruky, dotyk, hlas) nebo okolní svět (obraz, zvuk, čárový kód) na **data**, se kterými umí pracovat počítač.
- Většina vstupních zařízení obsahuje vlastní **malý mikrořadič**, který snímá spínače nebo senzor a posílá zprávy do počítače přes USB nebo Bluetooth.
- Díky standardu **USB HID** fungují klávesnice a myši bez instalace ovladačů v každém operačním systému.

## Klávesnice
### Typy podle spínačů
| Typ | Princip | Vlastnosti |
|---|---|---|
| **Membránová** | gumová kopulka stlačí vodivé membrány | levná, tichá, kratší životnost |
| **Nůžková (scissor)** | nůžkový mechanismus + membrána | **notebooky**, nízký zdvih |
| **Mechanická** | **samostatný spínač** pro každou klávesu (Cherry MX a další) | dlouhá životnost (50–100 mil. stisků), odezva, výměnné spínače |
| **Optická / magnetická (Hall)** | přerušení světla / Hallova sonda | velmi rychlé, nastavitelný bod sepnutí |
| **Kapacitní** | změna kapacity | odolné, drahé |

### Mechanické spínače
| Typ | Charakter | Příklad |
|---|---|---|
| **Lineární** | hladký chod bez hmatového bodu | Red – hry |
| **Taktilní** | hmatový „hrbolek“ | Brown – psaní |
| **Klikací (clicky)** | hrbolek + slyšitelné cvaknutí | Blue |

### Pojmy
- **Rozložení**: **QWERTY / QWERTZ** (česká), AZERTY; národní znaky
- **Formát**: plná (100 %), TKL (bez numerické části), 75 %, 60 %
- **Princip snímání**: **matice** řádků a sloupců, řadič zjistí stisknutou klávesu a pošle **scan kód**
- **Anti-ghosting, N-key rollover** – správné rozpoznání více kláves současně
  - **Ghosting** – při stisku tří kláves v rozích „obdélníku“ matice proud proteče oklikou a řadič uvidí i čtvrtou, nestisknutou klávesu. Klávesnice to řeší diodou u každého spínače nebo zablokováním podezřelé kombinace. **N-key rollover** = správně se rozpozná libovolný počet současně stisknutých kláves.
- **Debouncing** – kontakt spínače při stisku několikrát „zakmitá“; řadič proto stav chvíli ověřuje, aby jeden stisk nenapsal více znaků
- **Polling rate** – jak často posílá stav (125 Hz – 8000 Hz)
- Ergonomické klávesnice (dělené), podsvícení

### Jak klávesnice zjistí stisk klávesy
1. Klávesy jsou zapojeny do **matice** řádků a sloupců (100 kláves nepotřebuje 100 vodičů).
2. Mikrořadič rychle postupně aktivuje řádky a čte sloupce – tím zjistí, které klávesy jsou stisknuté (**skenování matice**).
3. Stisku přiřadí **scan kód** a pošle ho do počítače.
4. Operační systém podle zvoleného **rozložení** (česká QWERTZ, anglická QWERTY) určí, jaký znak se napíše.
Proto stejná klávesa může napsat „z“ nebo „y“ podle nastaveného jazyka.

## Myš
![Senzor optické myši](img/spi/24-mys.jpg)
: Odkrytý čip senzoru optické myši pod mikroskopem. Uprostřed je světlocitlivá plocha – malá kamera s nízkým rozlišením, která snímá povrch stolu tisícekrát za sekundu. Okolní obvody porovnávají po sobě jdoucí snímky a z posunu vzoru vypočítají pohyb myši.

### Vývoj a principy
| Typ | Princip | Vlastnosti |
|---|---|---|
| **Kuličková (mechanická)** | kulička otáčí válečky se snímači | historie, zanášela se |
| **Optická (LED)** | kamera snímá povrch osvětlený červenou/infračervenou LED, DSP porovnává snímky | standard |
| **Laserová** | laser – funguje i na lesklém povrchu | vyšší citlivost, menší přesnost na látce |

Optický senzor pořizuje **tisíce snímků za sekundu** a z posunu textury povrchu vypočítá pohyb.

### Parametry myši
- **DPI / CPI** – citlivost: počet bodů na palec pohybu (800–30 000); při 1600 DPI se kurzor po posunu myši o 2,54 cm posune o 1600 pixelů. Vyšší DPI neznamená automaticky lepší myš – většina hráčů používá 400–1600.
- **Polling rate** – frekvence hlášení PC (125 / 1000 / 8000 Hz); při 1000 Hz posílá myš polohu každou milisekundu
- **IPS a zrychlení** – max. rychlost sledování (IPS zde znamená *inches per second*, tedy palce za sekundu, nesouvisí s IPS panely monitorů)
- Hmotnost, ergonomie (pro praváky, symetrická), počet tlačítek, **kolečko** (rolování)
- Připojení: USB kabel, **2,4 GHz přijímač** (nízká latence – hry), **Bluetooth** (bez přijímače)

### Jak funguje optická myš
Pod myší je **LED** nebo **laser**, který osvětluje povrch, a malá **kamera (senzor)**, která snímá povrch tisíckrát za sekundu. Čip porovnává po sobě jdoucí snímky a z posunu struktury povrchu vypočítá směr a rychlost pohybu. Proto optická myš nefunguje dobře na skle nebo lesklé ploše, kde senzor nemá co sledovat.

## Další polohovací zařízení
| Zařízení | Princip | Použití |
|---|---|---|
| **Touchpad** | **kapacitní** plocha, gesta více prsty | notebooky |
| **Trackpoint** | tenzometrický „kolíček“ mezi klávesami | notebooky ThinkPad |
| **Trackball** | otáčení koulí, zařízení se nehýbe | ergonomie, málo místa, CAD |
| **Dotyková obrazovka** | kapacitní / odporová / infračervená | mobily, tablety, kiosky |
| **Grafický tablet** | **elektromagnetická rezonance** – pero bez baterie, **citlivost na tlak** (tisíce úrovní), náklon | grafici, kreslení, retuš |
| **Pero (stylus)** | aktivní (Apple Pencil, S Pen) / pasivní | tablety, poznámky |
| **Joystick, gamepad, volant** | potenciometry / Hallovy senzory, vibrace | hry, simulátory, ovládání strojů |
| **3D myš (SpaceMouse)** | 6 stupňů volnosti | CAD, 3D modelování |
| **VR ovladače** | sledování polohy (kamery, IMU) | virtuální realita |

## Dotykové technologie
| Technologie | Princip | Vlastnosti |
|---|---|---|
| **Kapacitní (projektivní)** | prst mění kapacitu mřížky elektrod | **multitouch**, citlivé, nefunguje v obyčejných rukavicích – **mobily** |
| **Rezistivní (odporová)** | tlak spojí dvě vodivé vrstvy | funguje s čímkoli (i rukavice), horší čitelnost – průmysl, starší PDA |
| **Infračervená** | mřížka IR paprsků kolem okraje | velké displeje, interaktivní tabule |
| **SAW** (povrchová akustická vlna) | ultrazvuk po povrchu skla | kiosky |

### Rezistivní × kapacitní dotyk
| Vlastnost | Rezistivní | Kapacitní |
|---|---|---|
| Princip | tlak spojí dvě vodivé vrstvy | prst změní elektrické pole |
| Ovládání | prst, rukavice, jakýkoliv hrot | holý prst, speciální stylus |
| Multitouch | ne / omezeně | **ano** |
| Použití | starší průmyslové panely, terminály | **mobily, tablety, notebooky** |
| Odolnost a citlivost | levná, méně citlivá | citlivá, kvalitní sklo |

- **Kapacitní dotyk – zjednodušeně**: pod sklem je mřížka průhledných vodičů s malým elektrickým polem. Lidské tělo je vodivé, takže prst pole v místě dotyku „odsaje“ a řadič podle změny v řádcích a sloupcích spočítá polohu – i více prstů najednou. Rukavice prst izoluje, proto nefunguje.
- **Hallova sonda** – snímač magnetického pole; v joysticku nebo klávesnici měří polohu magnetu bez kontaktu, takže se neopotřebovává (na rozdíl od potenciometru, jehož jezdec se časem otře a joystick „ujíždí“).
- **Grafický tablet** – mřížka cívek v tabletu vysílá elektromagnetické pole, které pero bez baterie napájí a pero odpoví signálem s informací o tlaku a poloze.

## Ostatní vstupní zařízení
- **Skener** – plochý (CCD/CIS snímač), dokumentový s podavačem (ADF), 3D skener; **OCR** převede obraz na text; rozlišení v **DPI** (300–1200)
- **Čtečky kódů** – **čárový kód** (EAN), **QR kód**, **RFID / NFC** čipy
- **Mikrofon** – dynamický, kondenzátorový (SPI 22)
- **Webkamera** – CMOS snímač, rozlišení 1080p/4K (SPI 26)
- **Biometrie** – čtečka **otisků prstů**, rozpoznání obličeje (Windows Hello – IR kamera), duhovka
- **Čtečky karet** – čipové karty, paměťové karty
- **Senzory** – akcelerometr, gyroskop, GPS (mobily)

## Rozhraní pro připojení
- **USB** – třída **HID** (Human Interface Device) – funguje bez speciálních ovladačů. Standard přesně popisuje, jak zařízení oznámí „jsem klávesnice“ a v jakém tvaru posílá data, takže operační systém má jeden univerzální ovladač pro všechny klávesnice a myši.
- Historicky **PS/2** (fialová klávesnice, zelená myš), sériový port
- **Bluetooth** (HID profil), **2,4 GHz** proprietární přijímače (Logitech Unifying/Bolt)

## Historie vstupních zařízení
- **1873–1878** – psací stroj Sholes & Glidden (Remington) s rozložením **QWERTY** (tradičně se uvádí, že mělo bránit zasekávání ramének, historici to ale zpochybňují).
- **1964** – Douglas Engelbart vynalezl **myš** (dřevěná krabička se dvěma kolečky), veřejně předvedena 1968.
- **1983–1984** – myš se rozšířila s počítači Apple Lisa a Macintosh.
- **1999** – optická myš bez kuličky, 2004 laserová.
- **2007** – iPhone zpopularizoval **kapacitní multidotykovou** obrazovku.
- **Současnost** – hlasoví asistenti, rozpoznávání gest, biometrie (otisk prstu, obličej).

## Bezpečnost vstupních zařízení
- **Keylogger** – hardwarový (mezikus mezi klávesnicí a PC) nebo softwarový zachytí vše, co uživatel napíše, včetně hesel.
- **BadUSB / Rubber Ducky** – zařízení vypadající jako flash disk se přihlásí jako klávesnice a během sekund napíše škodlivé příkazy; ochrana: zakázat neznámá USB zařízení, nepřipojovat nalezené flash disky.
- **Biometrické čtečky** (otisk prstu, Windows Hello) zvyšují pohodlí, ale biometrii nelze změnit jako heslo.
- Bezdrátové klávesnice by měly mít **šifrovaný přenos**.

## Ergonomie a zdraví
- Riziko **syndromu karpálního tunelu** a bolesti zápěstí
- Vertikální myš, opěrka zápěstí, správná výška stolu, přestávky

## Příklad – vybavení pracoviště
- **Kancelář** – tichá membránová nebo nízkoprofilová klávesnice, ergonomická myš, případně bezdrátová sada na jeden přijímač.
- **Programátor** – mechanická klávesnice s příjemnými spínači, dobře čitelné popisky, případně zkrácený formát (TKL).
- **Grafik** – **grafický tablet** s perem citlivým na tlak.
- **Prodejna** – **čtečka čárových kódů** (chová se jako klávesnice – „napíše“ kód), platební terminál, dotykový monitor.
- **Hráč** – myš s vysokým DPI a polling rate, mechanická klávesnice s **anti-ghostingem** a N-key rollover.

## Výhody a nevýhody připojení
| Připojení | Výhody | Nevýhody |
|---|---|---|
| **USB kabel** | spolehlivé, bez baterií, nejnižší zpoždění | kabel na stole |
| **2,4 GHz přijímač** | nízké zpoždění, dosah | zabírá USB port, nutné baterie |
| **Bluetooth** | bez přijímače, více zařízení | vyšší zpoždění, párování, rušení |
`
    },
    {
      n: 25,
      title: "Výstupní zařízení",
      body: `
> **Shrnutí:** **Výstupní zařízení** předávají výsledky práce počítače uživateli – obrazem, tiskem nebo zvukem. Patří sem **monitory** (SPI 23), **tiskárny** (inkoustové, laserové, termální, jehličkové, **3D**), **projektory**, **plottery**, **reproduktory a sluchátka**. U tiskáren rozhoduje princip tisku, **rozlišení (DPI)**, **rychlost (str./min)** a **cena za stránku**.

## Proč výstupní zařízení
- Počítač zpracovává data uvnitř – výstupní zařízení je převádějí do podoby, kterou člověk **vidí, slyší nebo drží v ruce**.
- V praxi technik IT nejčastěji řeší **tiskárny**: instalaci, sdílení v síti, ovladače, zaseknutý papír a náklady na tisk. Proto jsou tiskárny hlavní částí otázky.
- Při výběru zařízení nerozhoduje jen cena pořízení, ale **celkové náklady provozu** (spotřební materiál, servis, energie).

## Přehled výstupních zařízení
| Zařízení | Výstup | Kapitola |
|---|---|---|
| **Monitor, displej** | obraz | SPI 23 |
| **Tiskárna, plotter** | tisk na papír a jiná média | zde |
| **3D tiskárna** | fyzický předmět | zde |
| **Projektor** | promítaný obraz | zde |
| **Reproduktory, sluchátka** | zvuk | SPI 22 |
| Haptická zařízení | vibrace, odpor | gamepady, VR |

## Tiskárny – rozdělení
- **Bezdotykové (nonimpact)** – inkoustové, laserové, termální, sublimační
- **Úhozové (impact)** – jehličkové; tisknou úderem přes pásku → umí **průpisy**
- **Podle barev**: černobílé × barevné (**CMYK** – azurová, purpurová, žlutá, černá; subtraktivní míchání)
- Odstíny a šedé tóny tiskárna vytváří **rastrováním** – barva je buď nanesená, nebo není, a světlejší místo vznikne z řidších teček (stejně jako novinová fotka pod lupou).
- **Multifunkční zařízení (MFP)** – tisk + sken + kopírování (+ fax)

### RGB × CMYK
- Monitor barvy **vyzařuje** a míchá je **aditivně** (RGB) – smícháním vzniká bílá.
- Tiskárna barvy **nanáší na bílý papír** a míchá je **subtraktivně** (CMYK) – každá barva část světla pohltí. Smícháním C, M a Y by vznikla tmavě hnědá, proto se přidává samostatná **černá (K)**.
- Proto barvy na papíře nikdy nevypadají úplně stejně jako na monitoru – grafici používají **kalibraci a barevné profily**.

## Srovnání tiskáren
| Typ | Princip | Výhody | Nevýhody | Použití |
|---|---|---|---|---|
| **Inkoustová** | tryska vystřikuje kapičky inkoustu – **termální (bubble jet)** nebo **piezoelektrická** | levná tiskárna, kvalitní barvy, **fotografie** | drahý inkoust (cartridge), zasychání trysek, pomalejší | domácnost, foto; **tankové systémy** (EcoTank) snižují cenu stránky |
| **Laserová** | **elektrofotografie** – laser vytvoří náboj na válci, přichytí se **toner**, zapeče se teplem | **rychlá**, **nízká cena za stránku**, ostrý text | dražší barevné, větší rozměry, emise | **kancelář**, velké objemy |
| **Termální (přímá)** | teplo zabarví speciální papír | tichá, bez inkoustu | papír bledne, jen speciální papír | **účtenky**, štítky |
| **Termotransferová** | teplo přenese barvivo z pásky | odolný tisk | spotřební páska | etikety, čárové kódy |
| **Sublimační** | barvivo se odpaří a vsákne do média | fotografická kvalita | drahá média | fotografie, potisk textilu |
| **Jehličková** | jehličky udeří přes barvicí pásku | **průpisy**, levný provoz | **hlučná**, nízká kvalita | faktury s kopiemi, sklady, banky |

### Cena za stránku – příklad úvahy
Levná inkoustová tiskárna za 1 500 Kč má cartridge na ~200 stran za 500 Kč, tedy **2–3 Kč za stránku**. Laserová tiskárna za 4 000 Kč má toner na ~3 000 stran za 1 500 Kč, tedy **asi 50 haléřů za stránku**. Kdo tiskne 300 stran měsíčně, laserová tiskárna se mu vyplatí za několik měsíců. Kdo tiskne pár fotek ročně, vystačí s inkoustovou nebo tankovou – u inkoustové ale hrozí **zaschnutí trysek**, když se dlouho netiskne.

## Laserová tiskárna – fáze tisku
> **Analogie:** Princip je podobný, jako když se nabitým balonkem přitahují papírky: válec se elektricky nabije, laser „nakreslí“ obraz změnou náboje a jemný prášek (toner) se přichytí jen tam, kam má. Pak se prášek přenese na papír a teplem se do něj zažehlí.

1. **Nabití** – válec (fotoválec) se nabije
2. **Osvit** – **laser** vybije místa podle obrazu → vznikne elektrostatický obraz
3. **Vyvolání** – **toner** (prášek) ulpí na vybitých místech
4. **Přenos** – toner se přenese na papír (opačně nabitý)
5. **Zapečení (fixace)** – **fixační jednotka** (~200 °C) roztaví toner do papíru
6. **Čištění** – zbytky toneru se odstraní, válec se vybije

## Parametry tiskáren
- **Rozlišení** – **DPI** (body na palec), např. 600×600 laser, 4800×1200 inkoust
- **Rychlost** – **str./min (ppm)**, doba výtisku první stránky
- **Cena za stránku** – náklady na spotřební materiál (zásadní v kanceláři)
- **Měsíční zatížení (duty cycle)**
- **Formát** – A4, A3; **oboustranný tisk (duplex)**
- **Připojení** – USB, **Ethernet**, **Wi-Fi**, Wi-Fi Direct, AirPrint, cloudový tisk
- Jazyk tiskárny: **PCL**, **PostScript**, PDF – popis stránky, který ovladač tiskárně posílá (kde je jaký text, písmo, obrázek); tiskárna si podle něj stránku sama „vykreslí“
- **Tiskový server a fronta** – počítače posílají úlohy na server, ten je řadí do fronty a postupně předává tiskárně; správce vidí, kdo co tiskne, a může úlohy rušit
- Síťová tiskárna – tiskový server, fronta, správa (PSS 9 – rezervace IP)

### Instalace síťové tiskárny – postup
1. Připojit tiskárnu do sítě (kabel nebo Wi-Fi) a přidělit jí **pevnou IP adresu** nebo rezervaci v DHCP.
2. V počítači přidat tiskárnu podle IP adresy nebo ji systém najde sám, nainstalovat ovladač.
3. Ve firmě se tiskárna sdílí přes **tiskový server** (Windows Server) a uživatelům se nasadí hromadně (Group Policy).
4. Nastavit výchozí volby – oboustranný tisk, černobíle, zabezpečený tisk s PINem nebo kartou.
5. Ověřit zkušební stránkou.

### Typické problémy s tiskem
| Problém | Řešení |
|---|---|
| Tisk se zasekne ve frontě | vymazat frontu, restartovat službu **Zařazování tisku (Print Spooler)** |
| Tiskárna je „offline“ | změnila se IP adresa – nastavit rezervaci, zkontrolovat síť |
| Pruhy a vynechávky (inkoust) | čištění trysek z ovladače, nová cartridge |
| Šmouhy a nezapečený toner (laser) | fotoválec, fixační jednotka |
| Zaseknutý papír | vyjmout ve směru průchodu, zkontrolovat válečky a vlhkost papíru |

## 3D tisk
![Princip 3D tisku FDM](img/spi/25-fdm.png)
: **1** – tisková hlava s tryskou, která taví a vytlačuje plast, **2** – nanesená vlákna (žlutá) tvoří vrstvy objektu, **3** – tisková podložka. Šipky ukazují pohyb v osách X a Y (hlava nebo podložka), po dokončení vrstvy se posune osa Z. Objekt tak vzniká vrstvu po vrstvě.

| Technologie | Princip | Materiál | Použití |
|---|---|---|---|
| **FDM / FFF** | tavení **filamentu** v trysce, nanášení **po vrstvách** | **PLA, PETG**, ABS, TPU | nejrozšířenější – prototypy, hobby (Prusa) |
| **SLA / MSLA** | vytvrzování **pryskyřice UV světlem** (laser / LCD) | fotopolymer | **vysoké detaily** – zubní technika, šperky, figurky |
| **SLS** | spékání **prášku** laserem | nylon (PA12) | funkční díly bez podpor |
| **DMLS / SLM** | spékání kovového prášku | kovy | letectví, medicína |

- Postup: **3D model (CAD, STL/3MF)** → **slicer** (PrusaSlicer, Cura) rozřeže na vrstvy → **G-code** → tisk
  - **STL** popisuje povrch tělesa sítí trojúhelníků; **slicer** („kráječ“) model rozřeže na tenké vodorovné vrstvy a spočítá dráhu trysky; **G-code** je textový seznam příkazů typu „jeď na souřadnici X, Y rychlostí… a vytlač tolik plastu“ – stejný jazyk používají CNC frézky.
- **Podpory** – pomocné sloupky pod převisy, protože plast nelze tisknout „do vzduchu“; po tisku se odlomí. **Výplň (infill)** – vnitřek výtisku není plný, ale vyplněný mřížkou (např. 20 %), což šetří materiál i čas.
- Parametry: výška vrstvy (0,1–0,3 mm), výplň (infill), podpory, teplota trysky a podložky
- Mechanika: **krokové motory** (SPI 7), řízení mikrořadičem (SPI 8)

### Příklad – od nápadu k výtisku
Žák navrhne v CAD programu (Fusion, Tinkercad, FreeCAD) držák na kabely a uloží ho jako **STL**. Ve sliceru zvolí materiál **PLA**, výšku vrstvy 0,2 mm, výplň 20 % a přidá podpory pod převisy. Slicer vytvoří **G-code** – seznam pohybů a teplot. Tiskárna podle něj nanáší vrstvu po vrstvě, tisk trvá desítky minut až hodiny.

## Historie tisku z počítače
- **50.–60. léta** – řádkové tiskárny pro sálové počítače.
- **70.–80. léta** – **jehličkové (maticové)** tiskárny, dodnes se používají pro propisovací formuláře a pokladny.
- **1984** – HP LaserJet a HP ThinkJet: dostupný laserový a inkoustový tisk pro kanceláře a domácnosti.
- **90. léta** – barevný inkoustový tisk, fotografický tisk.
- **2009+** – vypršení patentů na FDM 3D tisk, levné 3D tiskárny pro domácnosti a školy.
- **Současnost** – multifunkční zařízení se skenerem a Wi-Fi, tiskárny s tankovým systémem inkoustu, tisk z cloudu a mobilu.

## Tiskárny v síti a bezpečnost
- Tiskárna je síťové zařízení – má **IP adresu** (pevnou nebo rezervaci v DHCP), webové rozhraní, protokoly **IPP, LPD, raw 9100**, oznamování přes mDNS.
- Firmy používají **tiskový server** a **zabezpečený tisk** – dokument se vytiskne až po přiložení karty u tiskárny (žádné zapomenuté dokumenty).
- Rizika: výchozí heslo k webovému rozhraní, neaktualizovaný firmware, uložené kopie dokumentů na disku tiskárny – před vyřazením se disk maže.

## Plottery
- **Perový** (historicky) – kreslí perem vektorovou grafiku
- **Inkoustový velkoformátový** – výkresy **A1/A0**, plakáty, role papíru
- **Řezací plotter** – nožem řeže fólie (polepy, reklama)

## Projektory
| Technologie | Princip | Vlastnosti |
|---|---|---|
| **LCD** | 3 LCD panely (R, G, B) | dobré barvy, levnější |
| **DLP** | čip **DMD s mikrozrcátky**, barevný kotouč | vysoký kontrast, ostrost, efekt duhy |

- **DMD** – čip s miliony mikroskopických zrcátek (jedno na pixel), která se tisíckrát za sekundu naklápějí a odrážejí světlo do objektivu nebo mimo něj. Barvy vznikají rychle se točícím barevným kotoučem; citlivější lidé mohou při pohybu očí vidět barevné záblesky (**efekt duhy**).
- **ANSI lumen** – měřený světelný tok projektoru; do zatemněné třídy stačí ~2500 lm, do světlé místnosti 4000 lm a víc.
- **Projekční poměr** – vzdálenost od plátna / šířka obrazu; poměr 0,5 znamená, že z 1 m vznikne obraz široký 2 m.
| **LCoS** | tekuté krystaly na křemíku | vysoká kvalita, drahé |

- Zdroj světla: výbojka (životnost ~5 000 h) × **LED** / **laser** (20 000 h+)
- Parametry: **svítivost v ANSI lumenech**, rozlišení, kontrast, **projekční poměr** (krátká projekce – short throw)
- **Interaktivní tabule** a velkoformátové displeje jako náhrada projektorů ve školách

## Zvukové výstupy
- **Reproduktory** – pasivní / aktivní (vlastní zesilovač), soustavy 2.0, 2.1, 5.1
- **Sluchátka** – uzavřená / otevřená, **ANC** (aktivní potlačení hluku), bezdrátová Bluetooth
  - **ANC** – mikrofony snímají okolní hluk a sluchátka k němu přehrávají stejný zvuk s opačnou fází; vlny se navzájem odečtou. Nejlépe to funguje u stálého hluku (motor letadla, vlak).
- Princip reproduktoru: cívka v magnetickém poli rozkmitá **membránu**

## Ekologie a provoz
- Recyklace tonerů a cartridgí, úsporné režimy (Energy Star)
- Laserové tiskárny uvolňují **jemné částice a ozón** → větrání
- Originální × kompatibilní spotřební materiál

## Výhody a nevýhody tiskáren
| Typ | Výhody | Nevýhody |
|---|---|---|
| **Inkoustová** | levná pořizovací cena, kvalitní barevné fotografie | drahé náplně (kromě tankových), zasychání trysek |
| **Laserová** | rychlá, levná stránka, ostrý text, nezasychá | vyšší pořizovací cena, horší fotografie, emise prachu a ozonu |
| **Jehličková** | propisovací kopie, levný provoz | hlučná, nízká kvalita |
| **Termální** | rychlá, tichá, bez inkoustu | blednutí tisku, speciální papír |
| **3D tiskárna** | rychlé prototypy, výroba náhradních dílů | pomalá, omezené materiály a přesnost |
`
    },
    {
      n: 26,
      title: "Digitální fotoaparáty a kamery",
      body: `
> **Shrnutí:** **Digitální fotoaparát** zaznamenává obraz pomocí **objektivu**, který promítá světlo na **obrazový snímač (CMOS, dříve CCD)**. Snímač převede světlo na elektrický signál, **obrazový procesor** jej zpracuje a uloží jako **JPEG/HEIF** nebo **RAW** na paměťovou kartu. Expozici určuje **expoziční trojúhelník** – **clona, čas závěrky, ISO**. Kamery pracují stejně, jen zaznamenávají sled snímků (video) s kompresí **H.264/H.265**.

## Proč tato otázka
- Digitální fotoaparáty a kamery jsou všude – v mobilech, noteboocích, bezpečnostních kamerách, průmyslu (kontrola kvality), autech.
- Technik IT řeší hlavně **webkamery**, **IP kamery** pro kamerové systémy, přenos a ukládání fotek a videí a **formáty souborů**.
- Princip je stejný jako u každého snímání: světlo → elektrický signál → **A/D převod** → čísla → zpracování a komprese.

> **Analogie:** Fotoaparát je podobný oku: **objektiv** je čočka, **clona** je zornice (zúží se na světle), **závěrka** je víčko, **snímač** je sítnice a **obrazový procesor** je mozek, který z vjemů složí výsledný obraz.

## Cesta obrazu
~~~text
scéna → [OBJEKTIV] → [CLONA] → [ZÁVĚRKA] → [SNÍMAČ CMOS + Bayerova maska]
      → [A/D převod] → [OBRAZOVÝ PROCESOR] → [JPEG / RAW / video] → [paměťová karta]
~~~

## Obrazový snímač
![Bayerova maska barevných filtrů na snímači](img/spi/26-bayer.svg)
: Nad mřížkou pixelů snímače (šedá) leží mozaika barevných filtrů. Každý pixel vidí jen jednu barvu: polovina filtrů je **zelená**, čtvrtina **červená** a čtvrtina **modrá**. Zelené je víc, protože na zelenou je lidské oko nejcitlivější. Chybějící barvy každého pixelu dopočítá procesor fotoaparátu ze sousedních pixelů (demozaikování).

| | **CCD** | **CMOS** |
|---|---|---|
| Čtení | náboj se **postupně přesouvá** k jednomu výstupu | **každý pixel** má vlastní zesilovač, čte se po řádcích |
| Spotřeba | vyšší | **nízká** |
| Rychlost | nižší | **vysoká** (video, sériové snímání) |
| Šum | historicky nižší | dnes srovnatelný až lepší (BSI, stacked) |
| Cena | vyšší | nižší |
| Použití | starší fotoaparáty, vědecké kamery | **téměř všechny dnešní fotoaparáty a mobily** |

- Pixel (fotodioda) měří jen **intenzitu** světla → barvu dodá **Bayerova maska** (filtry R-G-G-B, 50 % zelených), chybějící barvy se dopočítají (**demozaikování**)
- **BSI** (podsvícený) a **stacked** (vrstvený) CMOS → více světla, rychlejší čtení
- **Rolling shutter** – čtení po řádcích → deformace rychle se pohybujících objektů; **global shutter** čte vše najednou
  - Příklad: vrtule letadla nebo projíždějící auto vyfocené mobilem vypadá zakřiveně, protože horní řádky se přečetly o několik milisekund dřív než dolní.
- **Fotodioda** – polovodičová součástka, ve které dopadající světlo uvolní elektrony; čím víc světla, tím větší náboj se během expozice nasbírá.

### Velikost snímače
| Formát | Rozměr | Crop faktor | Použití |
|---|---|---|---|
| **Full frame** | 36 × 24 mm | 1,0× | profesionální |
| **APS-C** | ~23,5 × 15,6 mm | 1,5–1,6× | pokročilí amatéři |
| **Micro 4/3** | 17,3 × 13 mm | 2× | kompaktní systémy |
| 1" | 13,2 × 8,8 mm | 2,7× | prémiové kompakty |
| Mobilní | 1/1,3"–1" | 3–7× | telefony |

**Větší snímač** = větší pixely → **méně šumu**, lepší dynamický rozsah, menší hloubka ostrosti. **Megapixely** samy o sobě o kvalitě nerozhodují.

### Jak snímač „vidí“ barvy
Jednotlivý pixel snímače měří jen **množství světla**, ne jeho barvu. Proto je nad pixely **Bayerova maska** – mozaika červených, zelených a modrých filtrů (zelených je dvakrát víc, protože na zelenou je oko nejcitlivější). Každý pixel tak zachytí jen jednu barvu a procesor fotoaparátu zbylé dvě **dopočítá ze sousedů** (debayerizace).

## Expoziční trojúhelník
| Parametr | Co ovlivňuje | Vedlejší efekt |
|---|---|---|
| **Clona (f-číslo)** – f/1,8 … f/16 | velikost otvoru → množství světla | **hloubka ostrosti**: malé f-číslo = **rozmazané pozadí** |
| **Čas závěrky** – 1/4000 s … 30 s | doba osvitu | **pohybová neostrost**: krátký čas zmrazí pohyb, dlouhý rozmaže |
| **ISO** – 100 … 25 600+ | **citlivost** (zesílení signálu) | vyšší ISO = **víc šumu** |

> **Analogie:** Expozice je jako napouštění kbelíku vodou. **Clona** je šířka kohoutku, **čas** je doba, po kterou voda teče, a **ISO** je jako dodatečné „dolití“ – kbelík se naplní, ale přimíchá se nečistota (šum). Stejného výsledku lze dosáhnout širokým kohoutkem nakrátko nebo úzkým nadlouho.

- **Hloubka ostrosti** – jak velká část scény před a za zaostřeným místem je ostrá; portréty s rozmazaným pozadím mají malou hloubku ostrosti, krajinky velkou.
- **Šum** – náhodné barevné a jasové tečky, vzniklé zesílením slabého signálu snímače spolu s jeho elektrickým „šuměním“.

- Menší f-číslo = **větší** otvor (f/2 propustí 4× víc světla než f/4)
- **1 EV** (stupeň expozice) = dvojnásobek / polovina světla
- Režimy: **automatika**, **P**, **A/Av** (priorita clony), **S/Tv** (priorita času), **M** (manuál)
- **Expozimetr**, kompenzace expozice, **histogram**, **HDR** (spojení více expozic)

### Příklad – fotografie v hale při slabém světle
Fotograf chce ostrého běžce. Zvolí **krátký čas** (1/500 s), aby pohyb nebyl rozmazaný. Do snímače tím ale dopadne málo světla, takže **otevře clonu** (f/2,8) a zvýší **ISO** na 3200. Výsledek je ostrý, ale s viditelným **šumem** a rozmazaným pozadím. Mobil to samé řeší chytřeji – vyfotí rychle několik snímků a **spojí je softwarově** (výpočetní fotografie).

## Objektiv
- **Ohnisková vzdálenost** (mm) – určuje **zorný úhel**: širokoúhlý (< 35 mm), normální (~50 mm), teleobjektiv (> 70 mm) – údaje pro full frame
- **Pevný (fix)** × **zoom** (proměnná ohnisková vzdálenost)
- **Optický zoom** (skutečné přiblížení optikou) × **digitální zoom** (ořez a zvětšení – ztráta kvality)
- **Světelnost** – nejmenší f-číslo (f/1,4 = světelný)
- **Stabilizace obrazu** – optická v objektivu (OIS), ve snímači (**IBIS**), elektronická (EIS)
- **Ostření (autofokus)** – **fázová detekce** (rychlá), **kontrastní**, hybridní; sledování očí s AI

## Typy fotoaparátů
| Typ | Hledáček | Vlastnosti |
|---|---|---|
| **Kompaktní** | displej | malý, pevný objektiv |
| **Zrcadlovka (DSLR)** | **optický** přes zrcadlo a pentaprisma | výměnné objektivy, ustupuje |
| **Bezzrcadlovka (mirrorless)** | **elektronický (EVF)** / displej | výměnné objektivy, menší, rychlé AF – **dnešní standard** |
| **Mobilní telefon** | displej | malý snímač, **výpočetní fotografie** (skládání více snímků, AI, noční režim) |
| **Akční kamera** | displej | odolná, širokoúhlá (GoPro) |

## Formáty souborů
| Formát | Typ | Vlastnosti |
|---|---|---|
| **JPEG** | **ztrátová** komprese, 8 bit | malý, univerzální |
| **HEIF / HEIC** | ztrátová, efektivnější, 10 bit | mobily (Apple) |
| **RAW** (CR3, NEF, ARW, DNG) | **nezpracovaná data ze snímače**, 12–14 bit | maximální úpravy (vyvážení bílé, expozice) – Lightroom, darktable |
| **TIFF, PNG** | bezeztrátové | tisk, archivace |

- **EXIF** – metadata snímku: čas, clona, ISO, objektiv, **GPS poloha** (pozor na soukromí)
- **Vyvážení bílé (WB)** – korekce barevné teploty světla (K); žárovka svítí do oranžova (~2700 K), denní světlo ~5500 K, stín do modra (~7000 K). Oko si barvy přizpůsobí samo, fotoaparát musí přepočítat barvy tak, aby bílá vyšla bílá.

### JPEG × RAW v praxi
- **JPEG** – fotoaparát fotku sám upraví (barvy, ostrost, šum) a **ztrátově zkomprimuje**. Soubor je malý a hned použitelný.
- **RAW** – surová data ze snímače, bez úprav. Soubor je několikrát větší, ale dovolí později upravit expozici, vyvážení bílé a vytáhnout detaily ze stínů (Lightroom, Darktable).
- Mobily dnes ukládají i **HEIF/HEIC** – menší než JPEG při stejné kvalitě; při kopírování do starších zařízení se převádí.

## Digitální kamery a video
- **Rozlišení**: Full HD (1080p), **4K UHD**, 8K
- **Snímková frekvence (fps)**: 24 (film), 25/30, 50/60, 120+ (zpomalené záběry)
- **Kodeky**: **H.264 (AVC)**, **H.265 (HEVC)** – poloviční velikost, **AV1**; profesionální ProRes, RAW video
- **Kontejnery**: MP4, MOV, MKV
- **Kodek × kontejner**: kodek určuje, *jak* je obraz a zvuk zkomprimovaný; kontejner je „obálka“ (soubor), která obsahuje video, zvuk, titulky a metadata pohromadě. Soubor .mp4 tak může obsahovat video H.264 i H.265.
- **Datový tok** (Mb/s), **bitová hloubka** 8/10 bit, **barevné profily** (Log pro střih)
- Typy: videokamery, **webkamery** (USB, UVC), **IP kamery** (dohled – PoE, RTSP, NVR), akční kamery, drony

### Datový tok nekomprimovaného videa
Každý snímek Full HD má přes 2 miliony pixelů, každý pixel 3 bajty barvy a za sekundu se pořídí 25 snímků. Nekomprimované video by tak mělo přes **1 Gb/s** – hodina záznamu by zabrala stovky GB. Kodek **H.264** zmenší Full HD video na **8–20 Mb/s**, protože ukládá hlavně **změny mezi snímky** a vynechá detaily, které oko nepostřehne.

## Historie fotografie a digitalizace
- **1826** – první dochovaná fotografie (Niépce), expozice několik hodin.
- **1888** – Kodak: fotoaparát pro každého na svitkový film.
- **1969** – vynález snímače **CCD** (Nobelova cena 2009).
- **1975** – první digitální fotoaparát (Kodak), 0,01 Mpx, záznam na kazetu.
- **1990s** – první komerční digitální fotoaparáty, nástup **CMOS** snímačů.
- **2000s** – fotoaparáty v mobilních telefonech, zrcadlovky pro amatéry.
- **Současnost** – **bezzrcadlovky** nahrazují zrcadlovky, mobily využívají **výpočetní fotografii** (skládání více snímků, noční režim, AI).

## CCD × CMOS
| Vlastnost | CCD | CMOS |
|---|---|---|
| Čtení | náboj se posouvá pixel po pixelu na okraj | každý pixel má vlastní zesilovač, čte se po řádcích |
| Spotřeba | vyšší | nízká |
| Rychlost | nižší | vysoká (video 4K/8K, sériové snímání) |
| Cena | vyšší | nižší, výroba jako běžné čipy |
| Nevýhoda | | **rolling shutter** – zkreslení rychle se pohybujících objektů |
| Použití dnes | vědecké a průmyslové aplikace | téměř všechny fotoaparáty, mobily a kamery |

## Ukládání a přenos
- **Paměťové karty** SD (UHS-I/II, třída **V30/V60/V90** pro video), **CFexpress** (SPI 19)
- Přenos: USB-C, Wi-Fi, Bluetooth do aplikace, HDMI výstup na externí rekordér
- Napájení: Li-ion akumulátory

## IP kamery a kamerové systémy
- **IP kamera** posílá video po síti; napájí se přes **PoE** a jedním kabelem tak dostane data i proud.
- **UVC** (USB Video Class) u webkamer – podobně jako HID u klávesnic: standardní třída USB, díky které webkamera funguje bez instalace ovladačů.
- Záznam ukládá **NVR** (síťový videorekordér) na HDD – vhodné jsou disky pro nepřetržitý zápis (SPI 20).
- Obraz se přenáší protokolem **RTSP**, kamery se často dodávají s výchozím heslem – nutné ho změnit a kamery oddělit do **vlastní VLAN** (PSS 21), aby nebyly přístupné z internetu.
- Funkce: noční vidění (IR přisvícení), detekce pohybu, rozpoznání osob a SPZ.
- Pozor na **GDPR** – kamerový systém snímající osoby musí mít informační ceduli a pravidla pro uchování záznamů.

## Výhody a nevýhody typů fotoaparátů
- **Mobil** – vždy po ruce, výpočetní fotografie, okamžité sdílení; malý snímač, horší kvalita při slabém světle a optický zoom jen omezeně.
- **Kompakt** – malý, jednoduchý; dnes ho z velké části nahradily mobily.
- **Bezzrcadlovka** – velký snímač, výměnné objektivy, elektronický hledáček ukazuje výslednou expozici, menší než zrcadlovka; vyšší spotřeba baterie.
- **Zrcadlovka (DSLR)** – optický hledáček, dlouhá výdrž baterie; větší a těžší, výrobci ji přestávají vyvíjet.
- **Akční kamera** – odolná, široký úhel, stabilizace; malý snímač.

## Ochrana soukromí a právo
- Fotografie obsahují **metadata EXIF** (datum, model, často **GPS polohu**) – před zveřejněním je vhodné je odstranit.
- Kamerový systém zaznamenávající osoby podléhá **GDPR** – nutná informační cedule, účel, omezená doba uchování záznamů a zabezpečený přístup.
- IP kamery patří do oddělené VLAN, se změněným výchozím heslem a aktualizovaným firmwarem.
`
    }
  ]
};
