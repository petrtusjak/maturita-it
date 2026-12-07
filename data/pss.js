/*
 * Okruh PSS – 25 maturitních otázek
 * ---------------------------------
 * Každá otázka je objekt { n, title, draft, body }.
 *   n      … číslo otázky podle oficiálního seznamu
 *   title  … název otázky (přesně podle zadání)
 *   draft  … true = zatím jen osnova (zobrazí se upozornění); po vypracování smaž nebo dej false
 *   body   … text v jednoduchém Markdownu (viz README.md → „Jak psát zápisky“)
 *
 * Pozor: body je JavaScriptový řetězec v obrácených apostrofech (`…`).
 * Uvnitř textu proto nepiš znak ` přímo – pro kód použij blok ohraničený ~~~
 * a pro kód v řádku napiš \` (zpětné lomítko + obrácený apostrof).
 */
window.MATURITA_DATA = window.MATURITA_DATA || {};
window.MATURITA_DATA.pss = {
  id: "pss",
  short: "PSS",
  description: "25 maturitních témat",
  questions: [
    {
      n: 1,
      title: "Topologie sítí, druhy sítí, přenosová média",
      body: `
> **Shrnutí:** Počítačová síť propojuje zařízení kvůli sdílení dat a prostředků. Sítě dělíme podle rozlohy (PAN, LAN, MAN, WAN), podle vztahu uzlů (klient–server, peer-to-peer), podle způsobu přenosu a podle uspořádání (topologie). Data se přenášejí po metalických kabelech, optických vláknech nebo bezdrátově. Volba topologie a média ovlivňuje cenu, rychlost, dosah i odolnost sítě.

## Co je počítačová síť
**Počítačová síť** je soustava koncových zařízení (PC, servery, tiskárny, telefony, IoT) a síťových prvků (switch, router, přístupový bod) propojených přenosovým médiem tak, aby si mohla vyměňovat data podle společných pravidel – **protokolů**.

Proč sítě budujeme:
- **sdílení dat** – společné složky, databáze, cloud
- **sdílení prostředků** – tiskárny, úložiště, připojení k internetu, licence
- **komunikace** – e-mail, VoIP, videokonference, chat
- **centrální správa** – uživatelské účty, aktualizace, zálohování, zabezpečení
- **spolehlivost a výkon** – rozložení zátěže mezi více serverů, redundance

Základní pojmy:
- **Uzel (node)** – každé zařízení připojené do sítě
- **Koncové zařízení (host)** – zdroj nebo cíl dat (PC, server, telefon)
- **Zprostředkující (aktivní) zařízení** – předává data dál (switch, router, AP, firewall)
- **Přenosové médium** – kabel, optické vlákno nebo vzduch (rádiové vlny)
- **Protokol** – dohodnutá pravidla komunikace (formát zpráv, pořadí, reakce na chyby)
- **Šířka pásma (bandwidth)** – maximální přenosová rychlost spoje v **b/s** (bitech za sekundu)
- **Propustnost (throughput)** – skutečně dosažená rychlost, nejvýše rovna šířce pásma, v praxi kvůli režii a ztrátám nižší
- **Latence** – zpoždění, doba průchodu dat sítí (ms)

> Šířku pásma si lze představit jako šířku dálnice (kolik aut se tam vejde), propustnost jako počet aut, která skutečně projedou, a latenci jako dobu jízdy z místa A do místa B.

## Druhy sítí podle rozlohy
| Typ | Název | Rozsah | Typická technologie | Příklad |
|---|---|---|---|---|
| **PAN** | Personal Area Network | jednotky metrů | Bluetooth, USB, NFC | telefon + sluchátka + hodinky |
| **LAN** | Local Area Network | místnost, budova, areál | Ethernet, Wi-Fi | školní nebo firemní síť |
| **WLAN** | Wireless LAN | budova | Wi-Fi (IEEE 802.11) | bezdrátová síť v kavárně |
| **CAN** | Campus Area Network | areál více budov | Ethernet, optika | univerzitní kampus |
| **MAN** | Metropolitan Area Network | město | optika, metro Ethernet | metropolitní síť města |
| **WAN** | Wide Area Network | země, kontinenty | optické trasy, MPLS, satelit | síť poskytovatele, internet |

Rozdíly mezi LAN a WAN:
- **LAN** vlastní a spravuje sama organizace, je rychlá (1–10 Gb/s na port), levná na provoz a má nízkou latenci.
- **WAN** propojuje vzdálené lokality přes infrastrukturu **poskytovatele (ISP)**, za kapacitu se platí, rychlosti jsou nižší a latence vyšší.
- **Internet** je celosvětová síť sítí – propojení tisíců autonomních sítí poskytovatelů.

Další pojmy:
- **SAN** (Storage Area Network) – vysokorychlostní síť určená jen pro přístup serverů k diskovým polím
- **VPN** (Virtual Private Network) – šifrovaný tunel přes veřejnou síť, uživatel se chová, jako by byl ve vnitřní síti
- **Intranet** – vnitřní síť a služby organizace přístupné jen zaměstnancům
- **Extranet** – část intranetu zpřístupněná partnerům a zákazníkům

## Druhy sítí podle vztahu uzlů
- **Klient–server** – služby poskytuje centrální **server** (souborový, webový, poštovní, doménový řadič), **klienti** o služby žádají.
  - Výhody: centrální správa uživatelů a práv, zabezpečení, zálohy, škálovatelnost.
  - Nevýhody: vyšší cena (hardware, licence, správce), server je **kritický bod** – při výpadku nefunguje služba pro všechny.
- **Peer-to-peer (P2P)** – všechny uzly jsou si rovny a sdílí si prostředky navzájem (sdílená složka ve Windows, BitTorrent).
  - Výhody: levné, jednoduché, bez serveru, u BitTorrentu roste kapacita s počtem uživatelů.
  - Nevýhody: každý počítač se spravuje zvlášť, slabé zabezpečení, nevhodné pro více než cca 10 stanic.

## Druhy sítí podle způsobu přenosu
- **Podle směru komunikace:**
  - **simplex** – jen jedním směrem (rozhlas, televizní vysílání)
  - **half-duplex** – oběma směry, ale ne současně (vysílačka, hub, Wi-Fi)
  - **full-duplex** – oběma směry současně (switch s kroucenou dvojlinkou, telefon)
- **Podle adresace:** **unicast** (jednomu), **broadcast** (všem v segmentu), **multicast** (skupině), **anycast** (nejbližšímu z několika – IPv6, DNS servery).
- **Podle přepojování:** **přepojování okruhů** (pevně vyhrazený kanál po dobu hovoru – klasická telefonie) a **přepojování paketů** (data rozdělená na pakety sdílí linky – internet, efektivnější využití kapacity).

## Topologie
![Topologie sítí: kruh, mesh, hvězda, úplné propojení, linie, strom a sběrnice](img/pss/01-topologie.svg)
: Sedm základních zapojení, popisky jsou anglicky: **Ring** = kruh, **Mesh** = částečná síť (mesh), **Star** = hvězda, **Fully Connected** = úplné propojení (každý s každým), **Line** = linie, **Tree** = strom, **Bus** = sběrnice. Zelené body jsou uzly (počítače, switche), čáry jsou spoje. Na první pohled je vidět rozdíl v počtu kabelů: hvězda má jeden kabel na uzel, úplné propojení jich potřebuje nejvíc, ale nemá jediný bod selhání.

**Topologie** popisuje uspořádání uzlů a spojů v síti.
- **Fyzická topologie** – jak jsou zařízení skutečně propojena kabely a kde stojí.
- **Logická topologie** – jak mezi nimi tečou data. Příklad: síť s hubem je fyzicky hvězda, ale logicky sběrnice, protože hub rozesílá data všem.

| Topologie | Popis | Výhody | Nevýhody |
|---|---|---|---|
| **Sběrnice (bus)** | všechny uzly na jednom kabelu, na koncích **terminátory** (odpory, které pohltí signál, aby se neodrážel zpět) | levná, málo kabelu | porucha kabelu vyřadí celou síť, kolize, špatné hledání závad |
| **Kruh (ring)** | každý uzel spojen se dvěma sousedy, data obíhají jedním směrem | předvídatelný přístup – vysílat smí jen ten, kdo má **token** (zvláštní „povolenku“, která obíhá kruhem), žádné kolize | výpadek uzlu přeruší kruh (řeší dvojitý kruh) |
| **Hvězda (star)** | všechny uzly připojeny k centrálnímu prvku (switch) | snadná správa a rozšiřování, porucha kabelu vyřadí jen 1 uzel | výpadek středu vyřadí vše, hodně kabelu |
| **Rozšířená hvězda / strom** | hvězdy propojené hierarchicky přes páteřní switche | škálovatelnost, dnešní standard LAN | závislost na páteřních prvcích |
| **Mesh (plná)** | každý s každým – počet kabelů roste velmi rychle (5 uzlů = 10 spojů, 10 uzlů = 45 spojů) | maximální redundance | velmi drahá, složitá kabeláž |
| **Částečná mesh** | redundantně propojené jen důležité uzly | kompromis cena / odolnost | složitější návrh, nutné směrování |
| **Point-to-point** | přímé spojení dvou uzlů | jednoduchost, plná kapacita | jen dva uzly |

Historické příklady: **sběrnice** – Ethernet 10BASE2/10BASE5 na koaxiálním kabelu; **kruh** – Token Ring (IBM), FDDI (dvojitý optický kruh). V průmyslu se kruh používá dodnes, protože při přerušení jednoho spoje dorazí data druhou stranou kruhu.

> Dnešní LAN jsou téměř vždy **rozšířená hvězda** (switche v rozvaděčích na patrech, propojené páteří). Páteř WAN a internetu tvoří **částečná mesh** – mezi uzly vede více cest, takže výpadek jedné linky síť nezastaví. Redundantní cesty v LAN hlídá protokol **STP**.

## Přenosová média
Přenosové médium přenáší signál mezi uzly. Podle druhu signálu je dělíme na **metalická** (elektrický signál), **optická** (světlo) a **bezdrátová** (elektromagnetické vlny). Vlastnosti, které nás zajímají: **přenosová rychlost, dosah (útlum), odolnost vůči rušení, cena a snadnost instalace**.

### Metalická
- **Kroucená dvojlinka (twisted pair)** – 4 páry měděných vodičů, zkroucení potlačuje **přeslechy** (signál z jednoho páru „prosakuje“ do sousedního) a vnější rušení. Konektor **RJ-45 (8P8C)**, max. délka segmentu **100 m** (90 m pevný rozvod + 10 m patch kabely).
  - **UTP** – nestíněná, nejběžnější a nejlevnější
  - **FTP / STP / S/FTP** – stíněná fólií nebo opletem, do prostředí s rušením (dílny, blízko silových kabelů)
  - Kategorie: **Cat5e** (1 Gb/s), **Cat6** (1 Gb/s, 10 Gb/s do 55 m), **Cat6a** (10 Gb/s do 100 m), **Cat7/7a**, **Cat8** (25–40 Gb/s do 30 m, datová centra)
  - Výhody: levná, snadná instalace, umí přenášet i napájení (**PoE** – Power over Ethernet, napájení kamer, AP nebo telefonů po stejném kabelu). Nevýhody: omezený dosah, citlivost na rušení, odposlech.
- **Koaxiální kabel** – střední vodič, izolace (dielektrikum), stínění opletem a vnější plášť. Dnes hlavně TV rozvody a kabelový internet (standard **DOCSIS** – internet po kabelové televizi), konektory F, BNC.

### Optická
Přenos pomocí **světla** ve skleněném nebo plastovém vlákně. Vlákno má **jádro** a **plášť** s nižším indexem lomu – světlo se na rozhraní **úplně odráží** a drží se v jádře. Vysílač (LED nebo laser) převádí elektrický signál na světelné pulzy, přijímač (fotodioda) zpět.

| | **Singlemode (SM)** | **Multimode (MM)** |
|---|---|---|
| Jádro | 9 µm | 50 / 62,5 µm |
| Šíření světla | jeden paprsek (jeden **vid** = jedna dráha světla) | více paprsků po různých drahách |
| Zdroj světla | laser | LED nebo levný polovodičový laser (VCSEL) |
| Dosah | desítky km | stovky metrů |
| Cena | dražší vysílače | levnější |
| Barva pláště | žlutá | oranžová / aqua (OM3, OM4) |
| Použití | páteře, WAN, poslední míle (FTTH) | v budově, datová centra |

U multimode se paprsky po různých drahách dostanou k cíli v různém čase (**vidová disperze**), pulz se rozmaže, a proto má MM menší dosah.

- Výhody optiky: velký dosah a rychlost (stovky Gb/s), **odolnost vůči elektromagnetickému rušení**, galvanické oddělení (nevede elektrický proud, takže nepřenese blesk ani rozdíl potenciálů mezi budovami), obtížný odposlech, malá hmotnost.
- Nevýhody: vyšší cena koncových prvků, křehkost (poloměr ohybu), svařování a měření vyžaduje speciální přístroje.
- Konektory: **LC** (malý, nejběžnější v SFP modulech), **SC**, **ST**, **MTP/MPO** (mnoho vláken najednou). Do switchů se optika připojuje přes moduly **SFP/SFP+/QSFP**.

### Bezdrátová
- **Rádiové vlny** – Wi-Fi (2,4 / 5 / 6 GHz), Bluetooth, mobilní sítě (4G/5G), LoRa, Zigbee
- **Mikrovlnné spoje** – point-to-point mezi budovami nebo vysílači, nutná **přímá viditelnost**
- **Satelitní spoje** – geostacionární (velká latence – jedním směrem ~250 ms, tam a zpět ~600 ms) a nízkoorbitální (Starlink, latence desítky ms)
- **Infračervené (IrDA)** a optické bezdrátové spoje (laser mezi budovami)
- Výhody: mobilita, rychlé nasazení bez kabeláže. Nevýhody: **sdílené médium** – vysílat může v jednu chvíli jen jedno zařízení (half-duplex) a kolizím se předchází metodou **CSMA/CA** (zařízení si nejdřív „poslechne“, jestli je kanál volný), rušení, útlum zdmi, nižší rychlost a nutnost šifrování.

### Srovnání médií
| | Kroucená dvojlinka | Optika | Bezdrát (Wi-Fi) |
|---|---|---|---|
| Rychlost | 1–10 Gb/s | 10–400 Gb/s | stovky Mb/s až jednotky Gb/s (sdílené) |
| Dosah | 100 m | stovky m až desítky km | desítky m |
| Rušení | citlivá | odolná | velmi citlivá |
| Cena | nízká | vyšší | nízká (bez kabeláže) |
| Typické použití | připojení stanic | páteř, mezi budovami | mobilní zařízení |

## Praktický příklad – školní síť
- V každém patře je **rozvaděč** se switchem, ke kterému vedou kabely **UTP Cat6** z učeben → **hvězda**.
- Patrové switche jsou propojeny s hlavním switchem v serverovně optikou nebo Cat6a → **rozšířená hvězda (strom)**.
- Mezi dvěma budovami školy vede **singlemode optika** – kvůli vzdálenosti a galvanickému oddělení.
- Notebooky a telefony se připojují přes **Wi-Fi přístupové body**, které jsou napájené přes **PoE**.
- Do internetu vede přípojka od ISP (optika nebo bezdrátový spoj) → WAN.

## Souhrn k zapamatování
- Rozloha: **PAN < LAN < MAN < WAN**, internet = síť sítí
- Dnes nejčastěji **rozšířená hvězda** na UTP Cat6/6a, mezi budovami a v páteři **optika**
- Kroucená dvojlinka max. **100 m**, multimode stovky metrů, singlemode **desítky km**
- Bezdrátové médium je **sdílené** a musí se šifrovat
`
    },
    {
      n: 2,
      title: "RM ISO/OSI vs. TCP/IP",
      body: `
> **Shrnutí:** Referenční modely rozdělují síťovou komunikaci do vrstev. Každá vrstva řeší jeden úkol, poskytuje služby vrstvě nad sebou a využívá služby vrstvy pod sebou. **ISO/OSI** má 7 vrstev a slouží hlavně k výuce, popisu a diagnostice. **TCP/IP** má 4 vrstvy a podle něj skutečně funguje internet. Data při odesílání procházejí vrstvami shora dolů a každá vrstva přidá svou hlavičku (zapouzdření).

## Proč vrstvový model
Síťová komunikace je složitý problém: od napětí na kabelu až po zobrazení webové stránky. Vrstvový model ho rozdělí na menší, samostatně řešitelné části.
- **Nezávislost vrstev** – změna jedné vrstvy (Wi-Fi místo kabelu, IPv6 místo IPv4) neovlivní ostatní. Prohlížeč neřeší, jestli jsme připojeni kabelem nebo bezdrátově.
- **Standardizace a kompatibilita** – zařízení a programy různých výrobců spolu umí komunikovat.
- **Snazší vývoj** – výrobce síťové karty řeší jen spodní vrstvy, programátor aplikace jen horní.
- **Snazší výuka a diagnostika** – „problém je na 1. vrstvě – vadný kabel“, „na 3. vrstvě – špatná IP adresa“.

Každá vrstva:
- poskytuje **služby** vrstvě nad sebou a využívá služby vrstvy pod sebou (rozhraní mezi vrstvami)
- komunikuje **logicky se stejnou vrstvou protějšku** pomocí svého **protokolu**
- pracuje se svou jednotkou dat – **PDU** (Protocol Data Unit, „balíček“ dat dané vrstvy: segment, paket, rámec…)

## Model ISO/OSI (7 vrstev)
![Sedm vrstev referenčního modelu ISO/OSI](img/pss/02-osi.svg)
: Vrstvy jsou seřazené od 7. (aplikační, nahoře) po 1. (fyzickou, dole). Vlevo je jednotka dat na dané vrstvě: na horních třech vrstvách **data**, na transportní **segmenty**, na síťové **pakety**, na linkové **rámce** a na fyzické **bity**. Svislý popis rozděluje model na vrstvy hostitelů (4–7, řeší je koncová zařízení) a vrstvy média (1–3, řeší je i síťové prvky jako switch a router).

Vytvořila organizace **ISO** (International Organization for Standardization) v roce **1984** jako obecný referenční model. Protokoly navržené přímo pro OSI se neprosadily, ale model se dodnes používá k popisu sítí. Vrstvy se číslují **zdola**.

| Č. | Vrstva | Úkol | PDU | Protokoly / zařízení |
|---|---|---|---|---|
| 7 | **Aplikační** | rozhraní pro aplikace a uživatele | data | HTTP, DNS, SMTP, FTP |
| 6 | **Prezentační** | formát dat, kódování, šifrování, komprese | data | TLS, JPEG, ASCII, UTF-8 |
| 5 | **Relační** | navázání, řízení a ukončení relace | data | NetBIOS, RPC |
| 4 | **Transportní** | spolehlivost, segmentace, porty, řízení toku | **segment** (TCP) / datagram (UDP) | TCP, UDP |
| 3 | **Síťová** | logické adresování (IP), směrování | **paket** | IPv4, IPv6, ICMP; **router** |
| 2 | **Linková** | fyzické adresování (MAC), rámce, detekce chyb | **rámec** | Ethernet, Wi-Fi, PPP; **switch** |
| 1 | **Fyzická** | přenos bitů médiem – napětí, světlo, rádio | **bit** | kabely, konektory; **hub, repeater** |

Pomůcka (od 1. vrstvy): **„Please Do Not Throw Sausage Pizza Away“** – Physical, Data link, Network, Transport, Session, Presentation, Application.

### Jednotlivé vrstvy podrobněji
- **1. Fyzická vrstva** – definuje médium, konektory, napěťové úrovně, kódování bitů do signálu, rychlost a dosah. Neví nic o adresách, jen posílá jedničky a nuly. Zařízení: **hub, repeater, media konvertor**, kabely a konektory. Typické problémy: vadný kabel, špatný konektor, rušení.
- **2. Linková vrstva** – předává **rámce** mezi zařízeními na stejném segmentu, používá **MAC adresy**, řídí přístup k médiu a pomocí **FCS** (kontrolní součet CRC na konci rámce – příjemce ho spočítá znovu a porovná) odhalí poškozený rámec, který zahodí. Dělí se na podvrstvy:
  - **LLC** (Logical Link Control) – komunikace s vyšší vrstvou, určuje, jaký protokol rámec nese
  - **MAC** (Media Access Control) – přístup k médiu (CSMA/CD, CSMA/CA), MAC adresy, FCS
  - Zařízení: **switch, bridge, přístupový bod, síťová karta**.
- **3. Síťová vrstva** – doručuje **pakety** mezi různými sítěmi, přiděluje **logické IP adresy** a hledá cestu (**směrování**). Zařízení: **router**, L3 switch. Protokoly IPv4, IPv6, ICMP (ping), směrovací protokoly OSPF, RIP.
- **4. Transportní vrstva** – zajišťuje přenos **mezi aplikacemi** (end-to-end). Rozděluje data na segmenty (**segmentace**), označuje aplikace **čísly portů**, u TCP zajišťuje **spolehlivost** (potvrzování, opakování, správné pořadí) a **řízení toku**.
- **5. Relační vrstva** – navazuje, udržuje a ukončuje **relace** (sezení) mezi aplikacemi, synchronizace a obnovení přerušeného přenosu.
- **6. Prezentační vrstva** – převádí data do společného formátu: **kódování znaků** (ASCII, UTF-8), **komprese**, **šifrování** (TLS), formáty obrázků a videa.
- **7. Aplikační vrstva** – protokoly, které přímo využívají aplikace: web (HTTP), e-mail (SMTP, IMAP), překlad jmen (DNS), přenos souborů (FTP). Není to aplikace samotná (prohlížeč), ale její síťové rozhraní.

## Model TCP/IP (4 vrstvy)
Vznikl v 70. letech na objednávku amerického ministerstva obrany (**DARPA**) pro síť **ARPANET**, předchůdce internetu. Je pojmenovaný podle dvou hlavních protokolů – **TCP** a **IP**. Na rozdíl od OSI nejdřív vznikly fungující protokoly a teprve potom model, který je popisuje. Standardy se vydávají jako dokumenty **RFC**.

| TCP/IP vrstva | Odpovídá OSI | Protokoly |
|---|---|---|
| **Aplikační** | 5 + 6 + 7 | HTTP(S), DNS, DHCP, SMTP, SSH, FTP |
| **Transportní** | 4 | TCP, UDP |
| **Internetová (síťová)** | 3 | IP, ICMP, ARP, IPsec |
| **Síťové rozhraní (vrstva přístupu k síti)** | 1 + 2 | Ethernet, Wi-Fi, PPP |

- **Síťové rozhraní** – TCP/IP tuto vrstvu nedefinuje sám, využije jakoukoli technologii (Ethernet, Wi-Fi, mobilní síť).
- **Internetová vrstva** – protokol **IP** je „nespolehlivý“: doručuje pakety podle principu **best effort** (udělá, co může, ale nic nezaručuje) – ztrátu ani pořadí paketů neřeší.
- **Transportní vrstva** – spolehlivost dodává až **TCP**, pokud ji aplikace potřebuje.
- **Aplikační vrstva** – zahrnuje i úkoly relační a prezentační vrstvy OSI (např. šifrování TLS řeší aplikace).

Pozn.: **ARP** stojí na rozhraní 2. a 3. vrstvy (k IP adrese hledá MAC adresu). Často se uvádí **pětivrstvý hybridní model** (fyzická, linková, síťová, transportní, aplikační), který se nejvíc hodí pro praxi.

## Srovnání OSI a TCP/IP
| | **ISO/OSI** | **TCP/IP** |
|---|---|---|
| Počet vrstev | 7 | 4 |
| Autor | ISO | DARPA, IETF |
| Vznik | teorie, pak protokoly | protokoly, pak model |
| Použití | výuka, popis, diagnostika | reálný internet |
| Relační + prezentační | samostatné vrstvy | součást aplikační vrstvy |
| Fyzická + linková | samostatné | jedna vrstva síťového rozhraní |
| Spolehlivost | na linkové i transportní vrstvě | jen na transportní vrstvě (TCP) |

Společné: oba modely mají vrstvy, transportní a síťová vrstva si odpovídají a pojmy z OSI (L2 switch, L3 switch, L7 firewall) se používají i u TCP/IP sítí.

## Zapouzdření (enkapsulace)
![Zapouzdření dat při průchodu vrstvami TCP/IP](img/pss/02-zapouzdreni.svg)
: Obrázek se čte shora dolů. Aplikace vytvoří data, transportní vrstva k nim přidá hlavičku TCP nebo UDP se zdrojovým a cílovým portem, síťová vrstva hlavičku IP s adresami a vrstva síťového rozhraní hlavičku a patičku Ethernetu s MAC adresami. Každá nižší vrstva bere celý blok shora jako svoje „data“ a nedívá se dovnitř. U příjemce probíhá stejný postup obráceně – odbalování.

Při odesílání každá vrstva přidá k datům z vyšší vrstvy své **záhlaví (hlavičku)** s řídicími informacemi (adresy, porty, čísla sekvencí), linková vrstva i **zápatí** s kontrolním součtem. Vznikne **PDU** dané vrstvy. Příjemce postupuje opačně – každá vrstva přečte a odstraní svou hlavičku a zbytek předá výš (**dekapsulace**).

~~~text
Aplikace:   [ DATA ]
Transport:  [ TCP hlavička | DATA ]                        → segment
Síť:        [ IP hlavička | TCP | DATA ]                   → paket
Linka:      [ MAC hlavička | IP | TCP | DATA | FCS ]       → rámec
Fyzická:    1011001110…                                    → bity
~~~

Každá vrstva komunikuje **logicky se stejnou vrstvou** u protějšku (peer-to-peer komunikace vrstev) a **fyzicky jen se sousední vrstvou** na stejném zařízení.

Cestou přes síť se mění jen část hlaviček:
- **switch** čte jen MAC hlavičku (L2) a data rámce nemění (výjimkou je přidání/odebrání tagu 802.1Q, po kterém přepočítá FCS)
- **router** rámec rozbalí, podle cílové **IP adresy** vybere cestu, sníží **TTL** (Time To Live – počítadlo skoků; když klesne na 0, paket se zahodí, aby nebloudil sítí donekonečna) a paket zabalí do **nového rámce** s novými MAC adresami
- **IP adresy** a **porty** zůstávají od zdroje k cíli stejné (pokud do toho nevstoupí NAT)

## Příklad: co se stane při otevření webové stránky
1. Uživatel napíše adresu do prohlížeče – **aplikační vrstva** vytvoří požadavek HTTP; nejdřív se ale přes **DNS** zjistí IP adresa serveru.
2. **Transportní vrstva** naváže spojení TCP (3-way handshake) na cílový port **443**, zdrojový port je náhodný.
3. **Síťová vrstva** přidá zdrojovou a cílovou **IP adresu**. Cíl je mimo místní síť, proto se paket pošle na **výchozí bránu**.
4. **Linková vrstva** zjistí přes **ARP** MAC adresu brány a vytvoří ethernetový rámec.
5. **Fyzická vrstva** odešle bity po kabelu nebo vzduchem.
6. Routery po cestě přeposílají paket dál, server data rozbalí v opačném pořadí a odpoví.

## TCP vs. UDP (transportní vrstva)
| | **TCP** | **UDP** |
|---|---|---|
| Spojení | spojované – před přenosem si strany „podají ruku“ (**3-way handshake**: SYN „chci se spojit“, SYN-ACK „souhlasím“, ACK „potvrzuji“) | nespojované – data se rovnou pošlou |
| Spolehlivost | potvrzování (ACK), opakování, pořadí | žádná záruka |
| Řízení toku | ano – příjemce oznamuje, kolik dat zvládne přijmout (**okno**, window) | ne |
| Hlavička | 20–60 B (min. 20 B) | 8 B |
| Rychlost | pomalejší | rychlejší, menší režie |
| Použití | web, e-mail, SSH, FTP | DNS, DHCP, VoIP, streaming, hry |

- **TCP** se hodí tam, kde nesmí chybět ani bajt (soubor, web, e-mail). Spojení se ukončuje výměnou **FIN/ACK**.
- **UDP** se hodí tam, kde je důležitější rychlost než úplnost – u hovoru je lepší ztratit kousek zvuku než čekat na opakování.

## Adresy na jednotlivých vrstvách
- 2. vrstva – **MAC adresa** (48 bitů, fyzická, platí jen v rámci segmentu)
- 3. vrstva – **IP adresa** (logická, end-to-end, slouží ke směrování)
- 4. vrstva – **port** (identifikuje aplikaci nebo službu, 0–65535)
- Kombinace IP adresy a portu = **socket** (např. 192.168.1.10:443); spojení určují dva sockety a protokol

## Diagnostika podle vrstev
Při hledání závady se postupuje po vrstvách (zdola nahoru nebo shora dolů):
| Vrstva | Co kontrolujeme | Nástroje |
|---|---|---|
| 1 | kabel, konektor, kontrolka linky | tester kabelů, LED na portu |
| 2 | MAC adresa, VLAN, port na switchi | \`show mac address-table\`, \`arp -a\` |
| 3 | IP adresa, maska, brána, směrování | \`ipconfig\`, \`ping\`, \`tracert\` |
| 4 | otevřené porty, firewall | \`netstat\`, \`telnet\`/\`Test-NetConnection\` |
| 7 | DNS, služba aplikace | \`nslookup\`, prohlížeč, logy |
`
    },
    {
      n: 3,
      title: "Standardní služby - popis, porty",
      body: `
> **Shrnutí:** Síťové služby běží na serverech podle modelu **klient–server**. Klient se ke službě připojuje přes **IP adresu + port**. Port (16 bitů, 0–65535) určuje, které aplikaci na cílovém stroji je komunikace určena. Ke zkoušce je potřeba znát hlavní služby, k čemu slouží, jak zhruba fungují, jaké mají porty a jestli používají TCP nebo UDP. Dnes se dává přednost šifrovaným variantám služeb.

## Model klient–server
- **Server** – program (a počítač, na kterém běží), který **naslouchá** na určitém portu a čeká na požadavky. Na jednom fyzickém serveru může běžet mnoho služeb najednou, každá na svém portu.
- **Klient** – program, který komunikaci zahajuje: prohlížeč, poštovní klient, SSH klient.
- Komunikace probíhá formou **požadavek → odpověď**.
- Služba běží na pozadí jako **démon** (Linux, např. \`sshd\`, \`httpd\`) nebo **služba Windows**.

## Porty a socket
![Model klient–server: klienti posílají požadavky na službu serveru](img/pss/03-klient-server.svg)
: Vlevo je **klient** (client), vpravo **server**; obojí je kombinace softwaru a hardwaru (software/hardware). Klient pošle **požadavek** (request) a server vrátí **odpověď** (response). Komunikaci vždy začíná klient – server jen čeká na požadavky, např. prohlížeč žádá webový server o stránku.

- **Port** – 16bitové číslo identifikující aplikaci na zařízení. IP adresa určuje *počítač*, port určuje *program*. Podobně jako adresa domu (IP) a číslo bytu (port).
- **Socket** – dvojice **IP adresa : port** (např. 192.168.1.10:443); spojení je jednoznačně určeno dvěma sockety a protokolem.
- Rozsahy portů (spravuje organizace **IANA**):
  - **0–1023** – well-known (dobře známé, systémové služby, na Linuxu je může otevřít jen root)
  - **1024–49151** – registrované (aplikace, např. 3306 MySQL, 3389 RDP)
  - **49152–65535** – dynamické/privátní – klient si je náhodně volí jako **zdrojový port** (doporučení IANA; skutečný rozsah určuje OS, např. Linux 32768–60999)

Příklad: prohlížeč na PC 192.168.1.20 otevře spojení ze zdrojového portu 51544 na server 93.184.216.34:443. Odpověď serveru přijde zpět na port 51544, a tím systém pozná, které záložce prohlížeče patří. Díky tomu může mít jedno PC současně mnoho spojení na stejný server.

TCP služby navazují spojení (3-way handshake) a ručí za doručení; UDP služby posílají krátké zprávy bez navázání spojení (DNS, DHCP, NTP) – hodí se pro jednoduché dotazy a odpovědi.

## Přehled standardních služeb
| Služba | Port | Protokol | K čemu slouží |
|---|---|---|---|
| **FTP** | 21 (řízení), 20 (data – jen aktivní režim) | TCP | přenos souborů, nešifrovaný |
| **SSH / SFTP / SCP** | 22 | TCP | šifrovaná vzdálená správa a přenos souborů |
| **Telnet** | 23 | TCP | vzdálená konzole, **nešifrovaný** – nepoužívat |
| **SMTP** | 25 (587 submission, 465 SMTPS) | TCP | odesílání a přenos pošty |
| **DNS** | 53 | UDP (dotazy), TCP (zónové přenosy, velké odpovědi) | překlad jmen na IP |
| **DHCP** | 67 (server), 68 (klient) | UDP | automatické přidělení IP |
| **TFTP** | 69 | UDP | jednoduchý přenos (firmware, konfigurace switchů) |
| **HTTP** | 80 | TCP | web, nešifrovaný |
| **POP3** | 110 (995 POP3S) | TCP | stažení pošty ze serveru |
| **NTP** | 123 | UDP | synchronizace času |
| **IMAP** | 143 (993 IMAPS) | TCP | práce s poštou na serveru (složky, synchronizace) |
| **SNMP** | 161, 162 (trap) | UDP | monitoring a správa síťových zařízení |
| **LDAP** | 389 (636 LDAPS) | TCP | adresářové služby (Active Directory) |
| **HTTPS** | 443 | TCP (HTTP/3 přes UDP – QUIC) | web šifrovaný TLS |
| **SMB / CIFS** | 445 | TCP | sdílení souborů a tiskáren ve Windows |
| **Syslog** | 514 | UDP | centrální sběr logů |
| **RADIUS** | 1812, 1813 | UDP | ověřování uživatelů (Wi-Fi 802.1X, VPN) |
| **MySQL** | 3306 | TCP | databázový server |
| **RDP** | 3389 | TCP | vzdálená plocha Windows |

> Ke zkoušce se vyplatí umět nazpaměť hlavně: **20/21 FTP, 22 SSH, 23 Telnet, 25 SMTP, 53 DNS, 67/68 DHCP, 80 HTTP, 110 POP3, 143 IMAP, 443 HTTPS, 3389 RDP**.

## Popis hlavních služeb
### Web – HTTP a HTTPS
- Model **požadavek–odpověď** (request/response). Klient pošle metodu, cestu a hlavičky, server vrátí stavový kód, hlavičky a obsah (HTML, obrázky, JSON).
- Metody: **GET** (načíst), **POST** (odeslat data formuláře), **PUT** (uložit), **DELETE** (smazat)
- Stavové kódy: **2xx** úspěch (200 OK), **3xx** přesměrování (301, 302), **4xx** chyba klienta (403 zakázáno, 404 nenalezeno), **5xx** chyba serveru (500, 503)
- HTTP je **bezstavový** – každý požadavek je samostatný, stav (přihlášení, košík) se drží pomocí **cookies** a sessions.
- **HTTPS** = HTTP + **TLS** (Transport Layer Security – šifrovací vrstva mezi TCP a aplikací) – šifrování, integrita (data nikdo cestou nezměnil) a ověření serveru **certifikátem** od certifikační autority (např. Let's Encrypt). Prohlížeč zobrazí zámek.
- Verze: HTTP/1.1, **HTTP/2** (více požadavků v jednom spojení), **HTTP/3** (přes UDP – protokol QUIC, rychlejší navázání)
- Servery: **Apache, Nginx, IIS**; v praxi často před nimi stojí **reverzní proxy** (server, který přijímá požadavky z internetu a předává je vnitřním serverům) a **load balancer** (rozděluje zátěž mezi více serverů)

### DNS
- Překládá **doménová jména na IP adresy** (a zpět – reverzní záznam PTR). Bez DNS by si uživatelé museli pamatovat čísla.
- Hierarchie: kořenové servery → TLD (.cz) → autoritativní server domény
- **Rekurzivní resolver** (u poskytovatele, nebo veřejný 8.8.8.8, 1.1.1.1) se ptá postupně a výsledek uloží do **cache** (mezipaměti) na dobu **TTL** – platnost záznamu v sekundách, kterou určí správce domény.
- Záznamy: **A** (IPv4), **AAAA** (IPv6), **CNAME** (alias), **MX** (poštovní server), **NS** (jmenný server), **PTR**, **SOA** (údaje o zóně), **TXT** (SPF, DKIM, ověření domény)
- Zabezpečení: **DNSSEC** (podepsané záznamy), **DoH/DoT** (šifrované dotazy přes HTTPS/TLS)

### DHCP
- Automaticky přiděluje IP adresu, masku, výchozí bránu, DNS servery a dobu zápůjčky (**lease**).
- Proces **DORA** – Discover, Offer, Request, Acknowledge (viz otázka DHCPv4).
- Šetří práci správce a brání konfliktům adres. Server, který má stálou adresu, dostane **rezervaci** podle MAC.

### Elektronická pošta
- **SMTP** – odesílání pošty klientem na server (port 587 s ověřením) a přenos mezi servery (port 25). Server odesílatele najde cílový server podle **MX záznamu** domény příjemce.
- **POP3** – stáhne zprávy do klienta a (obvykle) smaže ze serveru, vhodné pro 1 zařízení
- **IMAP** – zprávy zůstávají na serveru, synchronizace složek a stavu přečtení mezi více zařízeními (dnes standard)
- **Webmail** – přístup k poště přes HTTPS (Gmail, Outlook na webu)
- Ochrana proti podvrhům: **SPF** (které servery smí za doménu posílat), **DKIM** (digitální podpis zprávy), **DMARC** (co dělat se zprávou, která neprojde) – vše jako záznamy v DNS

Cesta e-mailu: klient → (SMTP 587) → server odesílatele → DNS dotaz na MX → (SMTP 25) → server příjemce → (IMAP 993) → klient příjemce.

### Vzdálený přístup
- **SSH** – šifrovaný textový přístup, ověření heslem nebo **párem klíčů** (veřejný klíč na serveru, soukromý u uživatele). Umí i tunelování portů a přenos souborů (SCP, SFTP). Nástupce Telnetu.
- **Telnet** – vše včetně hesla jde čitelně, používá se už jen k testování dostupnosti portu.
- **RDP** – grafická vzdálená plocha Windows; nemá být přímo dostupná z internetu (útoky na hesla), jen přes VPN.
- **VNC** – grafický přístup napříč OS (port 5900)

### Přenos souborů
- **FTP** – dva kanály – řídicí (port 21) a datový; **aktivní režim** (server se připojuje ke klientovi ze zdrojového portu 20, problém s NAT) a **pasivní režim** (klient se připojuje na náhodný vysoký port, který server určí). Nešifrovaný.
- **FTPS** – FTP + TLS; **SFTP** – přenos přes SSH (jiný protokol než FTP!)
- **TFTP** – bez ověřování a adresářů, jen poslat nebo přijmout soubor; zálohy konfigurací a firmware síťových prvků, bootování po síti (PXE)
- **SMB** – sdílené složky a tiskárny Windows, na Linuxu **Samba**; **NFS** – sdílení na Unix/Linux (port 2049)

### Adresářové služby
- **LDAP** – protokol pro přístup k adresáři uživatelů, skupin a počítačů
- **Active Directory** (Windows Server) – centrální přihlašování v doméně, využívá LDAP, Kerberos (port 88) a DNS
- **RADIUS** – ověřování uživatelů pro Wi-Fi (WPA2-Enterprise), VPN a přihlášení na síťové prvky

### Správa a provoz sítě
- **NTP** – přesný čas je nutný pro logy, certifikáty (platnost) a Kerberos (při rozdílu nad 5 minut přihlášení selže). Servery tvoří hierarchii **stratum** (vrstva, „vzdálenost“ od přesného zdroje): stratum 0 jsou atomové hodiny nebo GPS, stratum 1 server připojený přímo k nim, stratum 2 server, který čas bere od stratum 1, atd.
- **SNMP** – sběr údajů z routerů a switchů (vytížení portů, teplota). Správce (NMS) se ptá agentů, agent může sám poslat upozornění **trap**. Verze v1/v2c používají heslo „community“ v čitelné podobě, **v3** podporuje ověření a šifrování.
- **Syslog** – posílání logů na centrální server, úrovně závažnosti 0 (emergency) až 7 (debug)

## Šifrované vs. nešifrované varianty
| Nešifrované | Šifrovaná náhrada |
|---|---|
| HTTP 80 | HTTPS 443 |
| Telnet 23 | SSH 22 |
| FTP 21 | SFTP 22 / FTPS 990 |
| POP3 110 | POP3S 995 |
| IMAP 143 | IMAPS 993 |
| LDAP 389 | LDAPS 636 |
| SNMP v1/v2c | SNMP v3 |

U nešifrovaných protokolů může útočník v síti odposlechnout hesla i obsah (např. programem Wireshark). Proto se šifrované varianty používají všude, kde je to možné.

## Zabezpečení služeb
- Spouštět jen služby, které jsou potřeba – každý otevřený port je možný vstup útočníka.
- **Firewall** propouští jen nutné porty (např. na webový server jen 80 a 443).
- Správu (SSH, RDP) zpřístupnit jen z vnitřní sítě nebo přes **VPN**.
- Aktualizovat software serverů, silná hesla, u SSH klíče.
- Veřejné servery umístit do **DMZ**.

## Ověření služeb
- **netstat -an** / **ss -tulpn** – které porty na stroji naslouchají a jaká spojení existují
- **telnet server port** nebo **Test-NetConnection server -Port 443** – zda je port dostupný
- **nmap** – skenování otevřených portů (jen ve vlastní síti nebo se svolením!)
- **nslookup / dig** – test DNS
- **curl -I https://server** – test webového serveru a jeho odpovědi
- Logy služby a stav služby (\`systemctl status\`, Správce služeb ve Windows)
`
    },
    {
      n: 4,
      title: "Adresace v sítích – MAC, IP, DNS; techniky využití omezeného počtu IPv4",
      body: `
> **Shrnutí:** Zařízení v síti se identifikuje na několika vrstvách: **MAC adresou** na linkové vrstvě (v rámci segmentu), **IP adresou** na síťové vrstvě (napříč sítěmi) a **doménovým jménem** pro lidi, které DNS převádí na IP. Mezi IP a MAC adresou překládá **ARP**. Protože IPv4 adres je jen asi 4,3 miliardy, používají se techniky šetření: **privátní adresy + NAT/PAT, CIDR, VLSM** a přechod na **IPv6**.

## Přehled adres
| Adresa | Vrstva | Délka | Kdo ji určuje | Platnost | Příklad |
|---|---|---|---|---|---|
| **MAC** | 2 – linková | 48 bitů | výrobce síťové karty | lokální segment | 00:1A:2B:3C:4D:5E |
| **IPv4** | 3 – síťová | 32 bitů | správce / DHCP / ISP | celá cesta (end-to-end) | 192.168.1.10/24 |
| **IPv6** | 3 – síťová | 128 bitů | správce / SLAAC / DHCPv6 | end-to-end | 2001:db8::10/64 |
| **Port** | 4 – transportní | 16 bitů | aplikace / OS | jedno zařízení | 443 |
| **Doménové jméno** | 7 – aplikační | – | registrátor domény | celosvětově | www.example.cz |

Pro komunikaci jsou potřeba všechny: jméno přeloží **DNS** na IP adresu, IP adresa určí cíl a cestu, k IP adrese dalšího skoku najde **ARP** MAC adresu a port určí aplikaci.

## MAC adresa
![Struktura 48bitové MAC adresy: OUI výrobce a identifikátor zařízení](img/pss/04-mac.svg)
: MAC adresa má **6 oktetů** (48 bitů). Prvních 3 oktetů je **OUI** – identifikátor výrobce přidělený organizací IEEE, zbylé 3 oktety (NIC specific) určuje výrobce pro konkrétní kartu. Dole je rozkreslený první oktet: bit **b0** říká, jestli jde o unicast (0) nebo multicast (1), bit **b1** jestli je adresa globálně unikátní od výrobce (0) nebo nastavená ručně, lokálně (1).

- **48 bitů** (6 bajtů, tzv. **oktetů** – osmic bitů), zápis hexadecimálně (šestnáctkově, číslice 0–9 a A–F): **00:1A:2B:3C:4D:5E**, 00-1A-2B-3C-4D-5E (Windows) nebo 001A.2B3C.4D5E (Cisco)
- Prvních 24 bitů **OUI** – identifikátor výrobce přidělený IEEE, dalších 24 bitů – číslo zařízení u výrobce
- „Vypálená“ v síťové kartě (**BIA** – burned-in address), lze ji ale softwarově změnit (spoofing, náhodné MAC v mobilech kvůli soukromí)
- Platí jen v rámci **lokálního segmentu** – router při předávání mění MAC hlavičku, IP zůstává
- Typy: **unicast** (jedno zařízení), **multicast** (skupina – nejnižší bit 1. oktetu = 1, např. 01:00:5E… pro IPv4, 33:33… pro IPv6), **broadcast** **FF:FF:FF:FF:FF:FF** (všichni v segmentu)
- Switch se podle zdrojových MAC adres učí, na kterém portu které zařízení je (**MAC tabulka**).
- Zjištění: \`ipconfig /all\` (Windows), \`ip link\` (Linux), \`show mac address-table\` (switch Cisco)

### ARP
**ARP** (Address Resolution Protocol) zjistí MAC adresu k známé IP adrese v lokální síti:
1. PC zkontroluje **ARP tabulku** (cache). Když záznam nemá, pošle **broadcast** „Kdo má 192.168.1.1? Ať se ozve 192.168.1.20.“
2. Všichni v segmentu dotaz přijmou, odpoví jen vlastník – **unicastem** se svou MAC
3. Výsledek se uloží do **ARP tabulky** na dobu danou systémem – Windows a Linux řádově desítky sekund, Cisco router 4 hodiny (příkaz **arp -a**)

Pokud je cíl v jiné síti, PC hledá MAC **výchozí brány**, ne cílového počítače. ARP nemá žádné ověření, proto je zranitelný útokem **ARP spoofing** (útočník se vydává za bránu). V IPv6 ARP nahrazuje **NDP** (Neighbor Discovery, zprávy ICMPv6).

## IPv4 adresa
- **32 bitů**, zápis **tečkovou desítkovou notací**: 192.168.10.25 (4 oktety, každý 0–255)
- Skládá se z **síťové části** (číslo sítě) a **části hosta** (číslo zařízení v síti) – hranici určuje **maska**
- Maska se zapisuje desítkově (255.255.255.0) nebo jako **prefix** – počet jedniček v masce (**/24**)
- V každé podsíti jsou dvě adresy rezervované: **adresa sítě** (všechny bity hosta = 0) a **broadcast** (všechny bity hosta = 1). Mezi nimi jsou použitelné adresy pro zařízení.
- Počet hostů v podsíti: **2^n − 2**, kde n = počet bitů hosta (u /24 je to 2^8 − 2 = 254)
- Zařízení potřebuje: **IP adresu, masku, výchozí bránu** (router do jiných sítí) a **DNS server**

Jak PC pozná, jestli je cíl ve stejné síti: vezme svou masku a porovná síťovou část své adresy a cílové adresy. Když se shodují, posílá přímo (ARP na cíl), jinak posílá na bránu.

### Příklad výpočtu
Adresa **192.168.10.77/26**:
| Položka | Hodnota |
|---|---|
| Maska | 255.255.255.192 (26 jedniček) |
| Velikost bloku | 256 − 192 = 64 → sítě začínají na 0, 64, 128, 192 |
| Adresa sítě | 192.168.10.64 |
| První host | 192.168.10.65 |
| Poslední host | 192.168.10.126 |
| Broadcast | 192.168.10.127 |
| Počet hostů | 2^6 − 2 = 62 |

Postup: zjistím, v kterém oktetu končí síťová část (/26 → 4. oktet), spočítám velikost bloku a najdu násobek bloku, do kterého adresa patří (77 leží mezi 64 a 127).

### Třídy (historické) a speciální rozsahy
| Třída | 1. oktet | Výchozí maska |
|---|---|---|
| A | 1–126 (formálně 0–127, 0 a 127 rezervované) | /8 |
| B | 128–191 | /16 |
| C | 192–223 | /24 |
| D | 224–239 | multicast |
| E | 240–255 | rezervováno |

Třídy se dnes nepoužívají (nahradil je CIDR), ale pojmy „síť třídy C“ se ještě objevují.

- **Privátní (RFC 1918)**: **10.0.0.0/8**, **172.16.0.0/12**, **192.168.0.0/16** – nesměrují se v internetu, může je použít kdokoli uvnitř své sítě
- **127.0.0.0/8** – loopback (127.0.0.1 = localhost, test vlastního TCP/IP)
- **169.254.0.0/16** – **APIPA** (Automatic Private IP Addressing): adresu si PC přidělí samo, když nedostane odpověď od DHCP serveru. Když ji uvidíme v \`ipconfig\`, víme, že DHCP nefunguje.
- **100.64.0.0/10** – sdílené adresy pro **CGNAT** (Carrier-Grade NAT – NAT na straně poskytovatele, viz níže)
- **0.0.0.0** – „tento počítač / jakákoli adresa“, 0.0.0.0/0 = výchozí trasa

Typy komunikace: **unicast, broadcast, multicast** (IPv6 má navíc **anycast** definovaný jako typ adresy – v IPv4 se anycast řeší přes BGP, např. 8.8.8.8 – a nemá broadcast).

### IPv6 stručně
**128 bitů**, zápis 8 skupin hexadecimálních číslic oddělených dvojtečkou (2001:0db8:0000:0000:0000:0000:0000:0010 → **2001:db8::10**). Typická podsíť je **/64**. Adres je tolik, že NAT není potřeba. Podrobně viz otázka IPv4 vs. IPv6.

## DNS
![Prostor doménových jmen: strom domén rozdělený na zóny spravované jmennými servery](img/pss/04-dns.svg)
: Obrázek ukazuje strom doménových jmen (Domain Name Space). Nahoře je kořen, pod ním domény nejvyšší úrovně a dál subdomény. Čárkovaně ohraničené oblasti jsou **zóny** – část stromu, kterou spravuje jeden jmenný server. Žluté lístky (resource records) jsou záznamy DNS. Vlevo dole je **delegovaná subzóna**: správce domény předal správu její části jinému jmennému serveru (zone delegation).

**DNS** (Domain Name System) převádí **doménová jména na IP adresy**, aby si lidé nemuseli pamatovat čísla a aby bylo možné změnit server bez změny adresy pro uživatele. Je to **distribuovaná hierarchická databáze** – žádný server nezná všechno.
- Hierarchická struktura: kořen „.“ → **TLD** (.cz, .com, .org) → doména druhého řádu (example.cz) → subdomény (www, mail)
- **FQDN** – plně kvalifikované jméno, např. www.example.cz. (tečka na konci = kořen)
- Doménu .cz spravuje sdružení **CZ.NIC**, domény se kupují přes **registrátory**
- **Zóna** – část jmenného prostoru, za kterou odpovídá určitý **autoritativní** server (primární + sekundární kvůli záloze)

### Jak probíhá překlad
1. Uživatel zadá www.example.cz. PC se podívá do své **cache** a do souboru **hosts**.
2. Když odpověď nemá, pošle **rekurzivní dotaz** svému DNS resolveru (u ISP, ve firmě, nebo 1.1.1.1) a čeká na finální odpověď.
3. Resolver se ptá **iterativně**: kořenového serveru („zeptej se serverů .cz“) → TLD serveru .cz („zeptej se serverů example.cz“) → **autoritativního serveru** domény, který vrátí IP adresu.
4. Resolver odpověď uloží do **cache** na dobu **TTL** a pošle ji klientovi. Další dotaz na stejné jméno je okamžitý.

### Záznamy DNS
| Záznam | Význam | Příklad |
|---|---|---|
| **A** | jméno → IPv4 | www → 93.184.216.34 |
| **AAAA** | jméno → IPv6 | www → 2606:2800::1 |
| **CNAME** | alias na jiné jméno | eshop → www.example.cz |
| **MX** | poštovní server domény s prioritou | 10 mail.example.cz |
| **NS** | jmenné servery zóny | ns1.example.cz |
| **PTR** | IP → jméno (reverzní záznam) | 34.216.184.93.in-addr.arpa |
| **SOA** | údaje o zóně (primární server, sériové číslo) | – |
| **TXT** | libovolný text – SPF, DKIM, ověření domény | v=spf1 … |

- Nástroje: **nslookup, dig, ipconfig /displaydns, ipconfig /flushdns**
- Typické chyby: špatně nastavený DNS server v PC (internet „nejde“, ale ping na IP funguje), stará hodnota v cache

## Techniky využití omezeného počtu IPv4
![NAT: překlad privátních adres na veřejnou adresu routeru](img/pss/04-nat.jpg)
: Tři počítače s privátními adresami 192.168.100.x jsou za routerem s NAT, který má veřejnou adresu 145.12.131.7. **Krok 1 (Step 1):** počítač 192.168.100.3 pošle požadavek z portu 3855 na webový server (port 80). **Krok 2:** router si do tabulky NAT (NAT Translation Table) zapíše dvojici privátní adresa:port ↔ veřejná adresa:port. **Krok 3:** paket odchází do internetu už s veřejnou adresou 145.12.131.7 a portem 6282. Odpověď se podle tabulky vrátí správnému počítači. (Brána 192.168.1.1 uvedená v obrázku je chyba – brána musí být ve stejné podsíti jako počítače, např. 192.168.100.1.)

Adres IPv4 je 2^32 ≈ **4,3 miliardy** a část z nich je rezervovaná. Regionální registry (**RIPE NCC** pro Evropu) volné adresy postupně vyčerpaly (APNIC 2011, RIPE NCC poslední blok /8 v roce 2012 a úplně v roce 2019, ARIN 2015), dnes se adresy jen přeprodávají. Řešení:

### Privátní adresy a NAT
**NAT** (Network Address Translation) na routeru překládá privátní adresy na veřejné. Celá domácnost nebo firma tak vystačí s jedinou veřejnou adresou.
| Druh | Popis | Použití |
|---|---|---|
| **Statický NAT** | 1 privátní ↔ 1 veřejná, pevně | zpřístupnění serveru |
| **Dynamický NAT** | privátní adresy se mapují na volné adresy z poolu | dnes vzácné |
| **PAT (NAT overload)** | mnoho privátních → **1 veřejná**, rozlišení podle **portů** | domácí a firemní sítě |
| **Port forwarding** | vnější port → vnitřní server | server za NATem |
| **CGNAT** | NAT u poskytovatele, zákazník dostane privátní adresu | mobilní sítě, levné přípojky |

Jak funguje PAT – router si vede **překladovou tabulku**:
| Vnitřní adresa:port | Vnější adresa:port | Cíl |
|---|---|---|
| 192.168.1.10:51000 | 85.70.1.1:1025 | 142.250.1.1:443 |
| 192.168.1.11:51000 | 85.70.1.1:1026 | 142.250.1.1:443 |

Odchozímu paketu router přepíše zdrojovou adresu (a případně port) na svou veřejnou. Když přijde odpověď na port 1026, podle tabulky ji pošle zpět na 192.168.1.11.

Výhody NAT: úspora adres, vnitřní adresy nejsou zvenku vidět. Nevýhody: porušuje princip end-to-end (zvenku se nelze připojit bez port forwardingu), komplikuje VoIP, VPN, hry a hostování serverů, režie na routeru. NAT **není firewall**, i když vedlejším efektem blokuje nevyžádaná příchozí spojení.

### Podsíťování a CIDR
- **Subnetting** – rozdělení sítě na menší podsítě (půjčením bitů z části hosta). Menší podsítě = menší broadcastové domény, lepší bezpečnost a pořádek.
- **CIDR** (Classless Inter-Domain Routing, 1993) – zrušení tříd, libovolná délka prefixu (/27, /22) → přidělování adres podle skutečné potřeby. Firma, která potřebuje 500 adres, dostane /23 místo celé sítě třídy B (65 534 adres).
- **Agregace (sumarizace) tras** – více sousedních sítí se do směrovací tabulky zapíše jedním společným záznamem (tzv. **supernetting** – opak podsíťování), routery pak mají kratší tabulky, např. 192.168.0.0/24 až 192.168.3.0/24 = 192.168.0.0/22.

### VLSM
**VLSM** (Variable Length Subnet Mask) – podsítě **různé velikosti** podle potřeby, aby se adresy neplýtvaly. Postup: seřadit sítě od největší, každé přidělit nejmenší vyhovující blok a navazovat je za sebou.

Příklad pro 192.168.1.0/24:
| Podsíť | Potřeba hostů | Prefix | Rozsah |
|---|---|---|---|
| Učebna | 100 | /25 (126) | 192.168.1.0 – .127 |
| Kancelář | 50 | /26 (62) | 192.168.1.128 – .191 |
| Server | 20 | /27 (30) | 192.168.1.192 – .223 |
| Spoj router–router | 2 | /30 (2) | 192.168.1.224 – .227 |

Bez VLSM by všechny podsítě musely mít stejnou velikost (např. /25) a adresy by nestačily. Pro spoje mezi routery lze použít i **/31** (RFC 3021) – ušetří další adresy.

### Další techniky
- **DHCP** s krátkou dobou zápůjčky – adresy nepřítomných zařízení se vracejí do poolu
- **Proxy** servery – klienti přistupují do internetu přes jeden server
- **Přechod na IPv6** – 128 bitů, prakticky neomezený počet adres; přechodové mechanismy **dual stack** (IPv4 i IPv6 současně), **tunelování** (IPv6 zabalené v IPv4) a **NAT64/DNS64** (IPv6 klient se dostane na IPv4 server)
`
    },
    {
      n: 5,
      title: "Strukturovaná kabeláž, diagnostika a kontrola služeb",
      body: `
> **Shrnutí:** **Strukturovaná kabeláž** je univerzální, normovaný kabelový systém budovy, který odděluje pevné rozvody od aktivních prvků a umožní připojit cokoliv kamkoliv. Řídí se normami (ISO/IEC 11801, ČSN EN 50173, TIA-568). K ověření kabeláže a síťových služeb slouží měřicí přístroje a diagnostické příkazy.

## Proč strukturovaná kabeláž
- **Univerzálnost** – stejné rozvody pro data, telefony, kamery, Wi-Fi AP (PoE)
- **Flexibilita** – přesun pracoviště = jen přepojení propojovacího kabelu v rozvaděči
- **Přehlednost a dokumentace** – číslování zásuvek a portů na patch panelu
- **Životnost** 15–25 let, výrobci dávají záruku na celý systém

### Normy
- **ISO/IEC 11801** – mezinárodní norma pro univerzální kabeláž budov
- **ČSN EN 50173** (návrh), **ČSN EN 50174** (instalace), **ČSN EN 50346** (měření) – evropské a české normy
- **TIA/EIA-568** – americká norma, z ní pochází zapojení **T568A** a **T568B**
- Normy určují topologii (hierarchická hvězda), maximální délky, kategorie kabelů, způsob instalace (poloměr ohybu, odstup od silových kabelů) a měření.

### Kategorie a třídy
Norma rozlišuje **kategorii** součástí (kabel, konektor) a **třídu** celé trasy. Trasa splní třídu jen tehdy, když jsou všechny součásti alespoň dané kategorie.
| Kategorie | Třída | Frekvence | Typické použití |
|---|---|---|---|
| Cat5e | D | 100 MHz | 1 Gb/s |
| Cat6 | E | 250 MHz | 1 Gb/s, 10 Gb/s do 55 m |
| Cat6a | EA | 500 MHz | 10 Gb/s do 100 m, PoE++ |
| Cat7 / 7a | F / FA | 600 / 1000 MHz | stíněné S/FTP, jiné konektory |
| Cat8 | I / II | 2000 MHz | 25/40 Gb/s do 30 m v datových centrech |

Pro nové instalace se dnes doporučuje **Cat6a**, protože vydrží i budoucí rychlosti a výkonné PoE.

### Značení kabelových plášťů
Na plášti je natištěn typ (U/UTP, F/UTP, S/FTP), kategorie, výrobce a třída reakce na oheň podle evropského nařízení o stavebních výrobcích **CPR** (např. Eca, Dca, Cca – požadovanou třídu určuje požární řešení stavby) a materiál pláště (**LSOH/LSZH** – při hoření neuvolňuje jedovaté halogeny). Zkratka X/YTP: první písmeno = celkové stínění kabelu (U – žádné, F – fólie, S – oplet), druhé = stínění párů.

## Subsystémy strukturované kabeláže

![Subsystémy kabeláže: 1 pracovní místo, 2 horizontální rozvod, 3 patrový rozvaděč, 4 páteřní rozvod, 5 datové centrum, 6 hlavní rozvodna, 7 kampusový rozvod](img/pss/05-kabelaz.svg)
: Řez budovou se dvěma patry. **1** – pracovní místo se zásuvkou, **2** – horizontální rozvod v patře (červeně, max. 90 m), **3** – patrový rozvaděč, **4** – páteřní (vertikální) rozvod mezi patry, **5** – datové centrum se servery, **6** – hlavní rozvodna budovy, kam vstupuje vnější kabel, **7** – kampusový rozvod k dalším budovám, obvykle optikou.

| Subsystém | Popis | Médium |
|---|---|---|
| **Vstupní prostor (EF, Entrance Facility)** | místo vstupu kabelů poskytovatele do budovy | optika, metalika |
| **Hlavní rozvaděč budovy (BD, Building Distributor)** | serverovna, centrální bod budovy; v americké normě TIA se mu říká MC (Main Cross-connect) | – |
| **Páteřní (vertikální) kabeláž** | propojení hlavního a patrových rozvaděčů, mezi budovami | **optika**, Cat6a |
| **Patrový rozvaděč (FD, Floor Distributor)** | rozvaděč na patře, switche a patch panely | – |
| **Horizontální kabeláž** | od patch panelu k zásuvce, **max. 90 m** | UTP/FTP Cat6/6a |

Pro více budov se přidává ještě **kampusový rozvaděč (CD, Campus Distributor)**, ze kterého vedou optické trasy do hlavních rozvaděčů jednotlivých budov.
| **Pracovní oblast (WA, Work Area)** | zásuvka **RJ-45** a propojovací kabel k zařízení | patch kabel |

### Pravidlo 90 + 10 m
Celý kanál (vše mezi switchem a počítačem) má maximálně **100 m**: **90 m** pevná horizontální kabeláž ve zdi (tzv. permanent link) + **10 m** propojovacích kabelů na obou koncích (patch kabely).

## Komponenty
- **Rozvaděč (rack)** 19", výška v jednotkách **U** (1U = 44,45 mm)
- **Patch panel** – panel se zásuvkami RJ-45 v rozvaděči, na jehož zadní straně jsou zakončené pevné kabely ze zdí. Vodiče se do svorek **zařezávají** speciálním nožem (LSA / punch-down), nekrimpují se.
- **Propojovací kabely (patch cordy)**, vyvazovací panely (vedení kabelů), rozvodné lišty pro napájení (v rozvaděčích se jim také říká **PDU** – Power Distribution Unit), záložní zdroj **UPS**, ventilace
- **Datové zásuvky** RJ-45 – často z vyměnitelných modulů (**keystone**), které se zacvaknou do rámečku
- **Optické vany** (krabice v rozvaděči, kde se zakončují optická vlákna) a **pigtaily** (krátké kousky vlákna s konektorem, které se přivaří k vláknu z kabelu)

## Dokumentace a značení
Strukturovaná kabeláž bez dokumentace ztrácí smysl – správce musí vědět, kam který kabel vede.
- **Číslování zásuvek** – každá zásuvka má štítek (např. 2.15-03 = patro 2, místnost 15, zásuvka 3), stejné číslo je na portu patch panelu
- **Výkresy** – půdorysy s trasami kabelů a umístěním zásuvek a rozvaděčů
- **Tabulky propojení** – který port patch panelu je propojený s kterým portem switche
- **Měřicí protokoly** všech linek
- **Barevné rozlišení** patch kabelů (např. modrá – data, žlutá – servery, červená – telefony, zelená – uplinky)

## PoE – napájení po ethernetu
**PoE** (Power over Ethernet) přenáší po datovém kabelu i napájení, takže zařízení nepotřebuje vlastní zásuvku – používá se pro **IP telefony, Wi-Fi přístupové body, IP kamery** a senzory.
| Norma | Označení | Výkon na portu |
|---|---|---|
| IEEE 802.3af | PoE | 15,4 W (zařízení dostane 12,95 W) |
| IEEE 802.3at | PoE+ | 30 W |
| IEEE 802.3bt | PoE++ (typ 3 / 4) | 60 W / 90 W (zařízení dostane 51 / 71,3 W) |

Zdrojem je **PoE switch** nebo **PoE injektor**. Switch nejprve ověří, zda zařízení PoE podporuje, a teprve potom pustí napětí – běžnému PC proto nic nehrozí. U PoE je třeba počítat s celkovým **rozpočtem výkonu** switche.

## Zapojení RJ-45

![Konektor RJ-45 (8P8C) s osmi kontakty](img/pss/05-rj45.png)
: Šikmý pohled na stranu konektoru s kontakty: je vidět osm pozlacených kontaktů očíslovaných 1–8. Na každý kontakt jde jeden vodič ze čtyř kroucených párů. Pořadí barev určuje norma T568A nebo T568B. Při pohledu na kontakty se západkou dole je pin 1 vlevo.

| Pin | **T568A** | **T568B** |
|---|---|---|
| 1 | bílo-zelený | bílo-oranžový |
| 2 | zelený | oranžový |
| 3 | bílo-oranžový | bílo-zelený |
| 4 | modrý | modrý |
| 5 | bílo-modrý | bílo-modrý |
| 6 | oranžový | zelený |
| 7 | bílo-hnědý | bílo-hnědý |
| 8 | hnědý | hnědý |

- **Přímý kabel** – na obou koncích stejná norma (B–B), PC ↔ switch
- **Křížený kabel** – A na jednom konci, B na druhém (kříží páry 2 a 3, stačí pro 10/100 Mb/s; gigabitový křížený kabel kříží všechny 4 páry), dříve PC ↔ PC nebo switch ↔ switch. Dnes je zbytečný díky funkci **Auto-MDI/MDIX** – port sám pozná, jak je kabel zapojený, a vysílací a přijímací páry si prohodí.
- Při 100 Mb/s se používají páry 1-2 a 3-6, při **1 Gb/s a víc všechny 4 páry**

### Krimpování kabelu
1. Odizolovat plášť (cca 2–3 cm), rozplést páry a srovnat vodiče podle normy (nejčastěji **T568B**).
2. Zastřihnout vodiče na stejnou délku (asi 12 mm), zasunout do konektoru až na doraz – plášť musí být zachycen v konektoru.
3. Zalisovat **krimpovacími kleštěmi** a ověřit testerem.

Pevné rozvody se do konektoru nekrimpují – zakončují se na **patch panelu** a v **zásuvce** zařezáním (LSA). Krimpují se jen patch kabely, a i ty se v profesionálních instalacích kupují hotové.

### Typické chyby zapojení
- **Rozpojený pár (split pair)** – vodiče jsou na správných pinech, ale ze dvou různých párů; tester propojení chybu nemusí najít, projeví se přeslechem
- **Prohozené vodiče**, zkrat, přerušení
- Příliš rozpletené páry u konektoru → vznikne přeslech mezi páry (zhorší se NEXT, viz níže)

## Měření a certifikace kabeláže
- **Testovací přístroj (tester propojení)** – průchodnost, správné pořadí vodičů, zkrat, přerušení, prohozené páry
- **Certifikační analyzátor** (např. Fluke DSX) – ověří parametry podle kategorie:
  - **útlum (insertion loss)** – o kolik signál zeslábne cestou kabelem
  - **NEXT / FEXT** – přeslech, tedy kolik signálu „prosákne“ z jednoho páru do druhého, měřený na blízkém (Near End) a vzdáleném (Far End) konci
  - **útlum odrazu (return loss)** – kolik signálu se odrazí zpět kvůli nerovnoměrnostem (špatný konektor, přiskřípnutý kabel)
  - délka a zpoždění signálu
- **TDR** (reflektometr) – pošle do kabelu pulz a podle doby, za kterou se odraz vrátí, určí, v jaké vzdálenosti je porucha
- **OTDR** – totéž pro optická vlákna (najde svár, ohyb nebo zlom), **optický power metr** a zdroj pro měření útlumu
- Výstupem je **měřicí protokol** jako součást dokumentace

## Diagnostika sítě – postup podle vrstev
Doporučený postup **zdola nahoru** (bottom-up podle OSI):
1. **Fyzická** – svítí link LED na portu? Funguje kabel (tester)? Je port zapnutý?
2. **Linková** – správná VLAN, duplex/rychlost, MAC v tabulce switche
3. **Síťová** – IP, maska, brána (**ipconfig / ip a**), ping na bránu
4. **Transportní a aplikační** – běží služba, je otevřený port, funguje DNS?

Jiné přístupy: **shora dolů** (top-down – začnu u aplikace), **rozděl a panuj** (začnu uprostřed, např. pingem, a podle výsledku jdu nahoru či dolů) a **sledování cesty** (follow the path – postupně kontroluji každý prvek mezi klientem a serverem). Při každé diagnostice je důležité **zjistit, co se změnilo**, ověřit, kolika uživatelů se problém týká, a výsledek **zdokumentovat**.

## Diagnostické příkazy
| Příkaz (Windows / Linux) | Účel |
|---|---|
| **ipconfig /all** / **ip addr** | IP, maska, brána, DNS, MAC |
| **ping** | dostupnost hosta (ICMP echo), odezva, ztráty |
| **tracert** / **traceroute** | cesta přes routery (hopy), kde se paket ztrácí |
| **pathping** / **mtr** | kombinace ping + traceroute se statistikou |
| **nslookup** / **dig** | test DNS překladu |
| **arp -a** | ARP tabulka (IP ↔ MAC) |
| **netstat -an** / **ss -tulpn** | otevřená spojení a naslouchající porty |
| **route print** / **ip route** | směrovací tabulka |
| **ipconfig /release, /renew, /flushdns** | obnova DHCP, vymazání DNS cache |
| **nmap** | sken portů a služeb |
| **Wireshark** / **tcpdump** | zachytávání a analýza paketů |

## Kontrola služeb
- Je služba spuštěná? Windows: **services.msc**, **Get-Service**; Linux: **systemctl status nginx**
- Naslouchá na správném portu? **netstat / ss**
- Je port dostupný přes síť a firewall? **Test-NetConnection server -Port 80**, **nc -zv server 80**
- Odpovídá správně? **curl -I http://server**, prohlížeč, klient služby
- **Logy** – Prohlížeč událostí (Event Viewer), **journalctl**, /var/log
- **Monitoring** – nepřetržitý dohled (Zabbix, Nagios, PRTG) se SNMP a upozorněním při výpadku

## Příklad řešení problému
**Situace:** Uživatel hlásí, že „nejde internet“.
1. Svítí kontrolka na síťové kartě a na portu switche? Ne → vyměnit patch kabel, proměřit linku testerem.
2. \`ipconfig /all\` – má PC adresu 169.254.x.x? Pak nedostal adresu z **DHCP** (DHCP server, VLAN na portu, kabel).
3. \`ping\` na výchozí bránu – nefunguje? Chyba v místní síti (VLAN, IP, maska).
4. \`ping 8.8.8.8\` – funguje? Pak spojení do internetu je v pořádku.
5. \`ping www.google.com\` nefunguje, ale ping na IP ano → problém s **DNS** (\`nslookup\`, nastavení DNS serveru).
6. Funguje vše, ale konkrétní web ne → \`tracert\`, firewall, proxy, problém na straně serveru.
`
    },
    {
      n: 6,
      title: "IEEE 802.15-BT, celulárních sítě GSM",
      body: `
> **Shrnutí:** **IEEE 802.15** je skupina standardů pro osobní bezdrátové sítě (WPAN) s krátkým dosahem – patří sem **Bluetooth** (802.15.1) a **ZigBee** (802.15.4). **Celulární sítě** (GSM a nástupci 3G, 4G, 5G) pokrývají území buňkami se základnovými stanicemi a umožňují mobilní hlasovou i datovou komunikaci.

## Bezdrátový přenos – základní pojmy
- **Frekvenční pásmo** – rozsah frekvencí, ve kterém technologie vysílá. **Bezlicenční pásma** (ISM – *Industrial, Scientific, Medical*, původně vyhrazená pro průmysl, vědu a medicínu: 2,4 GHz a 5,8 GHz, pásmo 5 GHz pro Wi-Fi/RLAN) smí používat kdokoli při dodržení výkonových limitů. **Licencovaná pásma** (mobilní sítě) přiděluje v ČR **ČTÚ** (Český telekomunikační úřad) v aukcích, operátor za ně platí a má je jen pro sebe.
- **Vyšší frekvence** = větší kapacita (rychlost), ale **menší dosah** a horší průchod zdmi. Nižší frekvence = lepší pokrytí, nižší rychlost.
- **Nosná vlna** – „prázdná“ rádiová vlna o určité frekvenci, na kterou se data nakládají.
- **Modulace** – způsob, jak se data „otisknou“ do nosné vlny (změna amplitudy = síly, frekvence nebo fáze = posunu vlny). Lepší signál dovolí složitější modulaci a vyšší rychlost. Např. **QAM** mění zároveň amplitudu i fázi; číslo v názvu udává počet rozlišitelných stavů – 64-QAM přenese 6 bitů v jednom stavu, 256-QAM 8 bitů, ale potřebuje čistší signál.
- **Uplink / downlink** – směr od telefonu k síti / od sítě k telefonu.
- **Přístupové metody** – jak se o jedno rádiové pásmo dělí více uživatelů (MA = *Multiple Access*): **FDMA** (každý jiná frekvence), **TDMA** (každý jiný časový úsek), **CDMA** (všichni vysílají naráz, ale každý jiným kódem, podle kterého přijímač „vytáhne“ jen svůj signál), **OFDMA** (pásmo je rozdělené na stovky úzkých dílčích nosných a uživatelé dostávají jejich skupiny v různých časových úsecích).

> **Analogie:** v místnosti mluví hodně lidí. FDMA = každý mluví jinou výškou hlasu, TDMA = mluví po řadě, CDMA = každý mluví jiným jazykem a posluchač rozumí jen tomu svému.

## IEEE 802.15 – WPAN
| Standard | Technologie | Použití |
|---|---|---|
| **802.15.1** | **Bluetooth** (původní verze) | sluchátka, klávesnice, telefony |
| 802.15.3 | vysokorychlostní WPAN | přenos multimédií (802.15.3c – 60 GHz) |
| 802.15.4z | UWB (Ultra-Wideband, velmi široké pásmo) | přesná lokalizace na centimetry (AirTag, UWB klíče od aut) |
| **802.15.4** | **ZigBee**, Thread | IoT, chytrá domácnost, senzory s nízkou spotřebou |
| 802.15.7 | VLC (Li-Fi) | přenos dat viditelným světlem |

**WPAN** = *Wireless Personal Area Network* – síť kolem jednoho člověka (telefon, sluchátka, hodinky). Společné rysy WPAN: **krátký dosah** (jednotky až desítky metrů), **nízká spotřeba**, malé a levné čipy, žádná infrastruktura (zařízení se spojí přímo). Pro srovnání – Wi-Fi patří do IEEE 802.11 (WLAN), drátový Ethernet do 802.3.

## Bluetooth

![Dva piconety Bluetooth: řídicí zařízení (M) a podřízená (S), spojená přes sdílené zařízení (scatternet)](img/pss/06-piconet.svg)
: Dva piconety (Piconet 1 a 2), každý má jedno řídicí zařízení **M** (master) a až sedm aktivních podřízených **S** (slave). V novějších specifikacích se místo master/slave používá **central/peripheral**. Šedé S jsou **zaparkovaná** zařízení (parked slave) – jsou v síti, ale zrovna nekomunikují. Zařízení uprostřed (bridge slave) patří do obou piconetů a spojuje je do **scatternetu**. Active slave = aktivní podřízené zařízení.

- Pásmo **2,4 GHz (ISM)**, dnes standard spravuje **Bluetooth SIG** (Special Interest Group – sdružení firem, které Bluetooth vyvíjí a certifikuje)
- **FHSS** (*Frequency Hopping Spread Spectrum*) – rychlé přeskakování mezi **79 kanály** (1 MHz) 1600× za sekundu podle pořadí, které znají jen spárovaná zařízení → když je jeden kanál rušený, ztratí se jen malý kousek dat. Novější **AFH** (adaptivní přeskakování) navíc vynechává kanály obsazené Wi-Fi.
- Třídy výkonu (dosah): **Class 1** ~100 m, **Class 2** ~10 m (běžné), **Class 3** ~1 m
- **Piconet** – 1 master (central) + až **7 aktivních** slave; propojené pikonety = **scatternet**
- **Párování** – výměna klíčů, ověření PINem nebo potvrzením kódu

### Verze
| Verze | Přínos |
|---|---|
| 1.x | základní, ~0,7 Mb/s |
| 2.0 + EDR | až 3 Mb/s (EDR = *Enhanced Data Rate*) |
| 3.0 + HS | *High Speed* – velké soubory se posílají přes Wi-Fi, 24 Mb/s |
| **4.0** | **BLE – Bluetooth Low Energy** (nízká spotřeba, IoT, fitness náramky) |
| **5.x** | 2× rychlost nebo 4× dosah (BLE), LE Audio, lepší lokalizace |

### Profily
**Profil** určuje, k čemu se spojení používá – je to dohoda, jak spolu zařízení komunikují při konkrétním úkolu. Obě zařízení musí profil podporovat, jinak např. sluchátka nebudou umět přijímat hovory: **A2DP** (stereo hudba), **HFP/HSP** (handsfree, headset), **HID** (klávesnice, myš), **PAN** (síťové připojení), **OBEX/FTP** (přenos souborů).

### Bezpečnost Bluetooth
Útoky: **Bluejacking** (posílání nevyžádaných zpráv, spíš otravné než nebezpečné), **Bluesnarfing** (krádež dat – kontaktů, zpráv – přes chybu v zabezpečení), **Bluebugging** (převzetí kontroly nad zařízením, např. volání z cizího telefonu). Postihují hlavně starší zařízení. Ochrana: vypnout viditelnost, nepárovat neznámá zařízení, aktualizovat firmware.

### Jak probíhá spojení
1. **Vyhledávání (inquiry)** – zařízení v režimu viditelnosti odpoví na dotaz a sdělí svou adresu a jméno.
2. **Párování (pairing)** – zařízení se navzájem ověří a vymění si **dlouhodobý klíč**. Dnes metodou **Secure Simple Pairing** – porovnání čísla na displejích, zadání PINu, nebo „Just Works“ (sluchátka bez displeje, nejméně bezpečné).
3. **Připojení** – zařízení navážou spojení, komunikace je **šifrovaná**. Pokud si při párování klíče uložila (**bonding**), příště se spojí automaticky bez nového párování.

### Klasický Bluetooth vs. BLE
| | **Bluetooth Classic (BR/EDR)** | **Bluetooth Low Energy (BLE)** |
|---|---|---|
| Účel | souvislý přenos – zvuk, soubory | krátké zprávy, senzory |
| Spotřeba | vyšší | velmi nízká (knoflíková baterie vydrží měsíce) |
| Kanály | 79 × 1 MHz | 40 × 2 MHz (3 z nich jsou **advertising** – „oznamovací“, na nich zařízení hlásí svou přítomnost) |
| Použití | sluchátka, reproduktory, auto | fitness náramky, hodinky, beacony, chytré zámky |

**Beacony** jsou malé BLE vysílače, které pravidelně vysílají svůj identifikátor – používají se pro navigaci v budovách a lokalizaci. Novější **LE Audio** přenáší zvuk přes BLE s nižší spotřebou a umožňuje sdílet zvuk do více sluchátek (Auracast).

### Výhody a nevýhody Bluetooth
- Výhody: všudypřítomné (každý telefon), nízká cena a spotřeba, jednoduché použití, odolnost proti rušení díky přeskakování frekvencí.
- Nevýhody: malý dosah, nízká rychlost oproti Wi-Fi, sdílí pásmo 2,4 GHz s Wi-Fi a mikrovlnkou, bezpečnostní slabiny starších verzí.

## ZigBee (802.15.4)
- Nízká rychlost (250 kb/s), **velmi nízká spotřeba** (baterie vydrží roky)
- Topologie **mesh** – zařízení si předávají data, síť se sama opravuje
- Role: **koordinátor** (zakládá a řídí síť, jeden v síti), **router** (předává data dál, bývá napájený ze sítě – např. chytrá žárovka), **koncové zařízení** (senzor na baterii, většinu času spí)
- Použití: chytrá domácnost, senzory teploty a otevření oken, osvětlení, průmyslové měření

- Konkurenti a příbuzné technologie: **Z-Wave** (868 MHz, chytrá domácnost), **Thread** (také 802.15.4, ale s IPv6), standard **Matter** sjednocuje chytrou domácnost nad Wi-Fi a Thread.
- Proti Bluetooth: ZigBee má menší rychlost, ale umí síť **mesh se stovkami zařízení** a nízkou spotřebou.

## Celulární sítě – princip

![Buňková síť: sousední buňky používají různé frekvence, vzdálené je opakují](img/pss/06-bunky.svg)
: Každý šestiúhelník je jedna buňka se základnovou stanicí (věž). **F1–F4** označují skupiny frekvencí. Sousední buňky mají vždy jinou skupinu, aby se nerušily, a stejná frekvence se znovu použije až v buňce dostatečně daleko. Díky tomu stačí omezený počet frekvencí na celé území.

- Území je rozděleno na **buňky (cells)**, každou obsluhuje **základnová stanice (BTS – Base Transceiver Station)**, tj. anténa na stožáru nebo střeše s rádiovým vybavením
- Sousední buňky používají **různé frekvence**, vzdálené buňky stejné → **opakované využití frekvencí**
- **Handover** – předání hovoru mezi buňkami za pohybu (např. v autě) bez přerušení; uživatel nic nepozná
- **Roaming** – použití sítě jiného operátora (v zahraničí); operátoři si mezi sebou provoz účtují podle smluv
- Typy buněk podle velikosti: **makro** (kilometry, stožáry), **mikro** (stovky metrů, ulice), **piko** (budova, nákupní centrum), **femto** (domácnost, malá stanice připojená přes internet)

Proč buňky: rádiové spektrum je omezené. Kdyby celou zemi pokrýval jeden silný vysílač, mohl by obsloužit jen pár stovek hovorů. Rozdělením na mnoho malých buněk se tytéž frekvence používají znovu na různých místech, a kapacita sítě tak roste s počtem buněk. Ve městech jsou proto buňky malé (stovky metrů), na venkově velké (kilometry až desítky kilometrů).

- Telefon neustále měří sílu signálu okolních stanic a hlásí ji síti; síť podle toho rozhoduje o **handoveru**.
- Když telefon nic nepřenáší, hlásí jen svou **lokalizační oblast** (skupinu buněk). Při příchozím hovoru ho síť hledá ve všech buňkách oblasti (**paging**).

## GSM (2G)
**GSM** (Global System for Mobile Communications) – digitální mobilní síť 2. generace, v ČR od roku 1996.
- Pásma **900 MHz a 1800 MHz** (v USA 850/1900)
- Přístup k médiu: **FDMA + TDMA** – kanál 200 kHz rozdělen na **8 časových slotů**
- Služby: hovor, **SMS**, datové přenosy **CSD** (9,6 kb/s)
- **SIM karta** (*Subscriber Identity Module*) – čip s identitou účastníka (**IMSI** – mezinárodní číslo účastníka, není to telefonní číslo) a tajným autentizačním klíčem **Ki**. Dnes i jako **eSIM** zabudovaná přímo v telefonu.
- **IMEI** – jedinečné výrobní číslo telefonu (zobrazí se kódem \*#06#); identifikuje přístroj, ne zákazníka

### Architektura GSM
| Část | Prvky | Funkce |
|---|---|---|
| **MS** (Mobile Station) | telefon + SIM | koncové zařízení |
| **BSS** (Base Station Subsystem) | **BTS** (vysílač), **BSC** (řadič, který řídí desítky BTS) | rádiová část, přidělování kanálů, handover |
| **NSS** (Network Switching Subsystem) | **MSC** (Mobile Switching Centre – ústředna), **HLR**, **VLR**, **AuC**, **EIR** | spojování hovorů, databáze účastníků, ověření |

- **HLR** (Home Location Register) – domovský registr: všichni zákazníci operátora, jejich služby a kde se zrovna nacházejí
- **VLR** (Visitor Location Register) – registr návštěvníků: kdo je právě v oblasti dané ústředny (i cizí zákazníci v roamingu)
- **AuC** (Authentication Centre) – uchovává klíče Ki a ověřuje SIM; **EIR** (Equipment Identity Register) – seznam IMEI, např. blokované kradené telefony

- Síť **ověřuje SIM** pomocí klíče Ki uloženého na SIM a v AuC (algoritmy A3/A8): síť pošle náhodné číslo, SIM z něj a z Ki spočítá odpověď a síť ji porovná se svým výsledkem – samotný klíč nikdy neopouští SIM kartu. V GSM je ověření **jen jednostranné** – telefon síť neověřuje; vzájemné ověření (AKA) přineslo až UMTS (3G). Rádiový přenos je **šifrován** (algoritmy A5), dnes už slabé.
- **Hovor**: řeč se v telefonu digitalizuje a **komprimuje kodekem** (asi 13 kb/s), přenáší se v přiděleném časovém slotu.
- **SMS** se přenášejí signalizačním kanálem, proto často projdou i tam, kde neprojde hovor (při extrémní zátěži, např. o Silvestru, se ale také zpožďují).
- Dnes se v ČR síť 3G už vypnula, 2G zůstává kvůli starším telefonům a strojům (M2M – *machine to machine*, komunikace strojů bez člověka: výtahy, alarmy, platební terminály).

## Vývoj mobilních sítí
| Generace | Technologie | Typická rychlost | Přínos |
|---|---|---|---|
| **1G** | NMT (analog) | – | analogový hlas |
| **2G** | **GSM** | 9,6 kb/s | digitální hlas, SMS |
| 2,5G | **GPRS** | ~ 50 kb/s | paketová data – platí se za přenesená data, ne za čas připojení |
| 2,75G | **EDGE** | ~ 200 kb/s | lepší modulace na stejném GSM kanálu |
| **3G** | **UMTS**, HSPA | 0,4–42 Mb/s (42 Mb/s až HSPA+) | mobilní internet, videohovory (CDMA) |
| **4G** | **LTE**, LTE-A | 100 Mb/s – 1 Gb/s | plně IP síť, **VoLTE** (hlas přes IP), OFDMA |
| **5G** | **NR** (New Radio) | až jednotky Gb/s | nízká latence (~1 ms), masivní IoT, network slicing |

### 5G – tři hlavní scénáře
- **eMBB** (*enhanced Mobile Broadband*) – velmi rychlý mobilní internet, 4K video, náhrada pevného připojení
- **URLLC** (*Ultra-Reliable Low-Latency Communications*) – ultra spolehlivá komunikace s velmi nízkou latencí (řízení strojů v továrně, autonomní auta, vzdálená chirurgie)
- **mMTC** (*massive Machine-Type Communications*) – obrovské množství IoT zařízení, až milion na km² (senzory, měřiče)
- **Network slicing** – operátor „rozkrojí“ jednu fyzickou síť na více virtuálních sítí s různými vlastnostmi; např. továrna dostane vlastní řez s garantovanou latencí, oddělený od běžných uživatelů
- Pásma: pod 1 GHz (pokrytí), **3,5 GHz** (hlavní), **mmWave 26 GHz** (kapacita, malý dosah)

### LTE (4G) – co přinesla
- Celá síť je **paketová (IP)** – hovory jdou jako data (**VoLTE**), dříve se hovor přepínal do 2G/3G.
- Modulace **OFDM** – data se rozdělí do stovek úzkých dílčích nosných, které se navzájem neruší; přístup **OFDMA** v downlinku a úspornější **SC-FDMA** v uplinku (šetří baterii telefonu).
- **MIMO** (*Multiple Input, Multiple Output*) – více antén na stanici i v telefonu přenáší několik datových proudů současně na stejné frekvenci.
- **Agregace nosných** – telefon používá najednou více pásem (např. 800 MHz + 1800 MHz) a jejich rychlosti se sčítají.
- Zjednodušená architektura: základnová stanice **eNodeB** (je chytřejší, sama řídí handover – odpadl samostatný řadič) a jádro sítě **EPC** (*Evolved Packet Core*). V 5G se stanice jmenuje **gNodeB**.
- **VoLTE** (*Voice over LTE*) – hovor jako IP pakety, rychlejší sestavení hovoru a HD kvalita zvuku. **VoWiFi** umožňuje volat přes Wi-Fi tam, kde není signál.

## Srovnání
| | **Bluetooth** | **GSM / mobilní síť** |
|---|---|---|
| Dosah | metry až desítky metrů | kilometry (buňka), celá země |
| Infrastruktura | žádná, ad hoc | operátor, základnové stanice |
| Pásmo | 2,4 GHz, bezlicenční | licencovaná pásma |
| Účel | propojení blízkých zařízení | hlas a data na cestách |

## Bezpečnost mobilních sítí
- **SIM swap** – útočník přesvědčí operátora, aby vydal novou SIM na cizí číslo, a přebírá SMS kódy (proto je SMS jako druhý faktor slabší).
- **Falešná základnová stanice (IMSI catcher)** – vysílá silněji než skutečná stanice, telefony v okolí se k ní připojí a prozradí svou identitu (IMSI); u 2G může i odposlouchávat, protože tam telefon síť neověřuje. 4G a 5G mají lepší ochranu (vzájemné ověření, skrytá identita v 5G).
- Ochrana: PIN na SIM, eSIM, aplikace pro dvoufázové ověření místo SMS.
`
    },
    {
      n: 7,
      title: "IEEE 802.11 – WiFi",
      body: `
> **Shrnutí:** **IEEE 802.11** je rodina standardů bezdrátových lokálních sítí (WLAN), obchodně známá jako **Wi-Fi**. Pracuje v bezlicenčních pásmech **2,4, 5 a 6 GHz**, k médiu přistupuje metodou **CSMA/CA** a zabezpečuje se protokoly **WPA2 a WPA3**. Generace se liší rychlostí, pásmy a technikami jako MIMO a OFDMA.

## Co je Wi-Fi a jak funguje
- **IEEE 802.11** je norma institutu IEEE, název **Wi-Fi** a certifikaci zařízení zajišťuje sdružení **Wi-Fi Alliance**. Certifikace zaručuje, že spolu zařízení různých výrobců budou fungovat.
- Wi-Fi nahrazuje kabel mezi zařízením a sítí – je to **bezdrátový Ethernet** na 1. a 2. vrstvě OSI. Nad ním běží stejné IP, DHCP a další protokoly jako v drátové síti.
- Data se přenášejí **rádiovými vlnami** – vysílač mění vlastnosti nosné vlny (fázi a amplitudu), přijímač změny převádí zpět na bity. Čím lepší signál, tím hustší **modulace** (např. 1024-QAM ve Wi-Fi 6) a tím vyšší rychlost.
- Médium je **sdílené** – v jednom okamžiku na kanálu vysílá jen jedno zařízení, takže všichni klienti na jednom AP si dělí jeho kapacitu. Komunikace je **half-duplex** (poloduplexní – buď vysílám, nebo přijímám, ne obojí naráz, jako u vysílačky).

> **Analogie:** AP je jako učitel ve třídě a klienti jako žáci. Mluvit může vždy jen jeden; čím víc žáků se hlásí, tím méně času na každého zbývá.
- Přístupový bod je **most (bridge)** mezi bezdrátovou a drátovou sítí; domácí „Wi-Fi router“ v sobě spojuje router, switch, AP, DHCP server a NAT.

### Rámce 802.11
- **Řídicí (management)** – správa spojení: beacon (oznámení sítě), probe (dotaz klienta „je tu síť X?“), autentizace, asociace (připojení k AP)
- **Kontrolní (control)** – pomáhají doručení: ACK (potvrzení přijetí), RTS/CTS (žádost o vysílání a svolení)
- **Datové** – vlastní data uživatelů
Wi-Fi rámec má až **4 MAC adresy** (zdroj, cíl, AP a případně další AP), protože data procházejí přes přístupový bod.

## Standardy 802.11
| Standard | Označení | Rok | Pásmo | Max. rychlost |
|---|---|---|---|---|
| 802.11b | – | 1999 | 2,4 GHz | 11 Mb/s |
| 802.11a | – | 1999 | 5 GHz | 54 Mb/s |
| 802.11g | – | 2003 | 2,4 GHz | 54 Mb/s |
| **802.11n** | **Wi-Fi 4** | 2009 | 2,4 + 5 GHz | 600 Mb/s (MIMO) |
| **802.11ac** | **Wi-Fi 5** | 2013 | 5 GHz | ~ 6,9 Gb/s (MU-MIMO) |
| **802.11ax** | **Wi-Fi 6 / 6E** | 2019 / 2021 | 2,4 + 5 (+ **6 GHz**) | ~ 9,6 Gb/s (OFDMA) |
| **802.11be** | **Wi-Fi 7** | 2024 | 2,4 + 5 + 6 GHz | ~ 46 Gb/s (kanály 320 MHz, MLO) |

Označení Wi-Fi 4, 5, 6, 7 zavedla Wi-Fi Alliance v roce 2018, aby se generace snadno poznaly – zákazník si nemusí pamatovat písmena standardu. Novější zařízení jsou **zpětně kompatibilní**: telefon s Wi-Fi 6 se připojí i k AP s Wi-Fi 4, ale jen na rychlosti starší generace.

Uvedené rychlosti jsou teoretické – reálná propustnost je kvůli režii a sdílení média zhruba poloviční nebo nižší.

## Frekvenční pásma

![Kanály Wi-Fi v pásmu 2,4 GHz: kanál je široký 22 MHz, nepřekrývají se jen kanály 1, 6 a 11](img/pss/07-kanaly.svg)
: Oblouky jsou jednotlivé kanály 1–14 (Channel) se střední frekvencí od 2,412 do 2,484 GHz (Center Frequency). Kanály jsou od sebe jen 5 MHz, ale každý je široký **22 MHz**, takže se sousední kanály překrývají. Plně nakreslené oblouky 1, 6 a 11 se nepřekrývají – proto se tyto tři kanály používají pro sousední přístupové body. Kanál 14 je v Evropě zakázaný.

| | **2,4 GHz** | **5 GHz** | **6 GHz** |
|---|---|---|---|
| Dosah, průchod zdmi | nejlepší | horší | nejhorší |
| Rychlost | nižší | vyšší | nejvyšší |
| Nepřekrývající kanály | jen **3 (1, 6, 11)** | až ~19 (při 20 MHz) | nejvíce, bez starých zařízení |
| Rušení | velké (mikrovlnky, BT, sousedé) | menší | minimální |

- Šířka kanálu: na 2,4 GHz 20 MHz (40 MHz je možné, ale nedoporučuje se kvůli překryvu), na 5/6 GHz lze slučovat na **40, 80, 160 (320) MHz**
- V pásmu 5 GHz některé kanály vyžadují **DFS** (*Dynamic Frequency Selection*) – AP musí poslouchat, zda na kanálu nevysílá meteorologický nebo letecký radar, a pokud ano, přejít jinam

Proč se kanály v 2,4 GHz překrývají: celé pásmo je široké jen asi 80 MHz a kanály jsou od sebe po 5 MHz, ale každý zabírá 20–22 MHz. Když sousední AP vysílají na kanálech 1 a 3, ruší se navzájem víc, než kdyby byly oba na stejném kanálu (na stejném kanálu se aspoň „slyší“ a střídají se pomocí CSMA/CA). Proto se používají jen kanály 1, 6 a 11.

- **Útlum signálu** – sílu signálu zhoršuje vzdálenost a překážky: sádrokarton málo, beton a cihly hodně, kov a voda (lidé, akvária) velmi. Síla signálu se udává v **dBm** (decibely vztažené k 1 mW; čísla jsou záporná a čím blíž nule, tím silnější signál – každých −3 dB znamená poloviční výkon). Orientačně: −30 dBm vynikající, −67 dBm dobrý pro hovory a video, pod −80 dBm nepoužitelný).
- **Rušení** – jiné Wi-Fi sítě na stejném kanálu, Bluetooth, mikrovlnné trouby, bezdrátové kamery.

## Režimy a stavební prvky
- **Infrastrukturní režim** – klienti komunikují přes **přístupový bod (AP)**; nejběžnější
- **Ad hoc (IBSS)** – zařízení přímo mezi sebou bez AP; **Wi-Fi Direct**
- **Mesh** – AP se propojí bezdrátově a vytvoří jednotnou síť
- **SSID** – jméno sítě; **BSSID** – MAC adresa rádia AP
- **BSS** (*Basic Service Set*) – jeden AP a jeho klienti; **ESS** (*Extended Service Set*) – více AP se stejným SSID, mezi nimiž klient **roamuje** (přepojuje se k bližšímu AP při chůzi po budově)
- **Autonomní AP** (každý se nastavuje zvlášť, vhodné pro domácnost) vs. **lehké AP řízené kontrolérem (WLC – *Wireless LAN Controller*)** nebo cloudem – v síti se stovkami AP se nastavení, kanály a výkon spravují z jednoho místa
- **Beacon** – AP periodicky oznamuje SSID a parametry

### Připojení klienta
1. **Vyhledání** – pasivně (beacony) nebo aktivně (probe request)
2. **Autentizace** (802.11 open) a **asociace** k AP
3. **Zabezpečení** – WPA2/WPA3 handshake (**4-way handshake** – čtyři zprávy, kterými si klient a AP ověří, že znají stejné heslo, a odvodí z něj šifrovací klíče; heslo samotné se po síti neposílá), případně 802.1X
4. Získání IP adresy přes DHCP

## Přístup k médiu – CSMA/CA
Bezdrátové zařízení neumí současně vysílat a poslouchat, proto se kolizím **předchází** (Collision Avoidance):
1. Stanice naslouchá, zda je kanál volný
2. Je-li volný, počká krátkou pevnou pauzu (**DIFS**) a k tomu náhodnou dobu (**backoff**) – kdyby čekaly všechny stanice stejně dlouho, začaly by vysílat současně
3. Vyšle rámec, příjemce potvrdí **ACK**; bez ACK se opakuje
4. Volitelně **RTS/CTS** – stanice nejdřív pošle krátkou žádost *Request To Send*, AP odpoví *Clear To Send* a tuto odpověď slyší všichni, takže na chvíli ztichnou; řeší problém **skrytého uzlu**

Proč ne CSMA/CD jako v Ethernetu: rádio při vysílání „přehluší“ samo sebe a kolizi nepozná; navíc dvě stanice na opačných stranách AP se navzájem neslyší (**problém skrytého uzlu**), i když AP slyší obě. Proto Wi-Fi kolizím předchází a každý rámec potvrzuje. Tato režie (čekání, ACK) je jeden z důvodů, proč je reálná rychlost Wi-Fi zhruba poloviční oproti uvedené.

## Klíčové technologie
- **MIMO** (*Multiple Input, Multiple Output*) – více antén pro vysílání i příjem. Signál se od stěn odráží různými cestami a chytré zpracování toho využije k posílání několika **prostorových proudů** (spatial streams) najednou na stejném kanálu. Označení 2×2 nebo 4×4 udává počet antén; každý proud zhruba násobí rychlost.
- **MU-MIMO** (*Multi-User*) – AP obsluhuje více klientů současně, každého jiným proudem (Wi-Fi 5 jen směrem ke klientům, Wi-Fi 6 oběma směry)
- **Beamforming** – AP vysílá ze všech antén s nepatrným časovým posunem tak, aby se vlny sečetly právě v místě klienta → silnější signál tam, kde je potřeba
- **OFDMA** (Wi-Fi 6) – kanál se rozdělí na malé části (podnosné) a AP v jednom vysílání obslouží více klientů naráz. Analogie: místo aby dodávka vezla pokaždé jen jeden balík, naloží balíky pro více adres → nižší latence v hustých sítích (školy, stadiony)
- **BSS Coloring** – rámce se označí „barvou“ své sítě, takže zařízení pozná vysílání sousední sítě a nemusí kvůli němu zbytečně čekat
- **TWT** (*Target Wake Time*) – AP domluví se zařízením, kdy se má probudit; mezitím spí → úspora baterie u IoT a telefonů
- **MLO** (*Multi-Link Operation*, Wi-Fi 7) – zařízení je připojené současně ve více pásmech a používá je naráz → vyšší rychlost a spolehlivost

## Zabezpečení
| Metoda | Šifrování | Hodnocení |
|---|---|---|
| Otevřená síť | žádné | odposlouchatelná (řeší **OWE / Enhanced Open** – šifrování i bez hesla) |
| **WEP** | RC4 | **prolomené** za minuty, nepoužívat |
| **WPA** | TKIP | zastaralé, přechodné řešení po WEP |
| **WPA2** | **AES-CCMP** | standard; slabiny: útok KRACK (chyba v handshake, opravená aktualizacemi) a slovníkový útok na slabé heslo |
| **WPA3** | AES, **SAE** | nejlepší; **SAE** (*Simultaneous Authentication of Equals*) je nový způsob ověření hesla, ze kterého útočník nezíská nic, co by mohl lámat doma |

- **Personal (PSK)** – sdílené heslo pro všechny, domácnosti
- **Enterprise (802.1X)** – každý uživatel vlastní účet, ověření přes **RADIUS** server (centrální server, který ověřuje jména a hesla; protokol **EAP** přenáší ověřovací údaje) – firmy, školy (**eduroam** – jeden školní účet funguje na univerzitách po celém světě)
- Další opatření: silné heslo, vypnout **WPS** (*Wi-Fi Protected Setup* – připojení tlačítkem nebo osmimístným PINem), oddělená **síť pro hosty** (VLAN), aktualizace firmwaru AP
- Skrytí SSID a filtrování MAC **nejsou** skutečné zabezpečení – SSID je vidět v rámcích připojených klientů a MAC adresu lze snadno odposlechnout a zfalšovat

### Útoky na Wi-Fi
- **Odposlech** – v otevřené síti může kdokoli v dosahu číst nešifrovaný provoz.
- **Slovníkový útok na heslo** – útočník zachytí handshake a doma zkouší hesla (WPA2-PSK). WPA3 díky SAE tento útok neumožňuje.
- **Evil twin (falešný AP)** – útočník vytvoří AP se stejným SSID a uživatelé se připojí k němu. Ochrana: 802.1X s ověřením certifikátu serveru, VPN.
- **Deautentizační útok** – podvržené rámce odpojí klienty (ochrana: **PMF – 802.11w**, povinné ve WPA3).
- **Rogue AP** – neoprávněný AP připojený zaměstnancem do firemní sítě; odhalí ho kontrolér WLAN.
- **Útok na WPS** – PIN se dá uhodnout hrubou silou, proto WPS vypnout.

## Návrh Wi-Fi sítě
- **Site survey** – před instalací i po ní se v budově měří pokrytí a rušení; výsledkem je **heatmapa** (barevná mapa půdorysu: zelená = silný signál, červená = slabý)
- Na 2,4 GHz střídat kanály **1, 6, 11**; volit vhodný výkon, aby se buňky jen mírně překrývaly
- Kapacitní návrh – počet klientů na AP, raději víc AP s menším výkonem
- Napájení AP pomocí **PoE** ze switche

### Ukázkový návrh – škola
- V každé učebně AP na stropě (PoE), řízené **kontrolérem**, kanály a výkon přiděluje kontrolér automaticky
- SSID **Skola** (WPA2/WPA3-Enterprise, ověření účtem přes RADIUS, studenti do VLAN 20, učitelé do VLAN 10) a SSID **Host** (WPA3-Personal nebo portál, izolace klientů, jen internet, omezení rychlosti)
- **Band steering** – AP „postrkuje“ klienty, kteří umí 5 GHz, do tohoto rychlejšího a méně rušeného pásma; 2,4 GHz zůstane pro starší zařízení
- Rychlý roaming mezi AP (802.11r/k/v – AP klientovi doporučí sousední AP a předem připraví klíče) – hovor přes Wi-Fi se při přecházení po budově nepřeruší

## Výhody a nevýhody Wi-Fi
- **Výhody:** mobilita, žádná kabeláž (levná instalace i ve starých budovách), snadné připojení mnoha zařízení, rychlé rozšíření.
- **Nevýhody:** sdílené médium a nižší skutečná propustnost, vyšší latence a kolísání rychlosti, rušení, omezený dosah, nutnost zabezpečení, signál zasahuje i mimo budovu.
- Pro pevná pracoviště, servery a tiskárny je proto lepší kabel, Wi-Fi pro mobilní zařízení.
`
    },
    {
      n: 8,
      title: "IPv4 vs. IPv6",
      body: `
> **Shrnutí:** **IPv4** používá 32bitové adresy (asi 4,3 miliardy) a je téměř vyčerpaná, proto se šetří pomocí NAT. **IPv6** má 128bitové adresy, jednodušší hlavičku, automatickou konfiguraci (SLAAC) a nepotřebuje NAT ani broadcast. Obě verze dnes běží souběžně (**dual stack**).

## Protokol IP – k čemu slouží
**IP (Internet Protocol)** je protokol **síťové vrstvy**. Každému rozhraní přiděluje **logickou adresu** a doručuje **pakety** od zdroje k cíli přes libovolný počet routerů. Je **nespojovaný** (před odesláním se nenavazuje spojení, každý paket se posílá samostatně) a doručuje podle principu **best effort** – „udělám, co můžu“, ale nezaručuje doručení ani pořadí; to řeší TCP.

> **Analogie:** IP adresa je jako poštovní adresa domu. Pošta (routery) dopis doručí podle adresy přes několik třídíren, ale sama nekontroluje, jestli dopis dorazil – to si musí ohlídat odesílatel a příjemce.

### Historie a důvody přechodu
- **IPv4** byla navržena v roce **1981** (RFC 791 – **RFC** jsou veřejné dokumenty, ve kterých jsou popsané internetové standardy) pro síť ARPANET, kdy nikdo nečekal miliardy zařízení.
- S rozvojem internetu, mobilních telefonů a IoT adresy došly: organizace **IANA** (spravuje adresy celosvětově a rozděluje je regionálním registrům) rozdala poslední bloky v roce **2011**, evropský regionální registr **RIPE NCC** v roce **2019**. Nové IPv4 adresy se dnes dají získat jen přeprodejem od jiných firem.
- Dočasným řešením byl **NAT** (celá domácnost nebo firma sdílí jednu veřejnou adresu) a **CIDR** (adresy se přidělují v blocích libovolné velikosti místo pevných tříd A, B, C, takže se méně plýtvá), trvalým řešením je **IPv6** (standard z roku **1998**, aktualizovaný RFC 8200 z roku 2017).
- Verze 5 existovala jako experimentální protokol pro streamování, proto po IPv4 následuje IPv6.
- Dnes přes IPv6 chodí zhruba **45–50 %** provozu do Googlu, mobilní sítě a velké služby (Google, Facebook, Netflix) IPv6 běžně používají.

## Hlavní rozdíly
| Vlastnost | **IPv4** | **IPv6** |
|---|---|---|
| Délka adresy | **32 bitů** | **128 bitů** |
| Počet adres | 2^32 ≈ 4,3 × 10^9 | 2^128 ≈ 3,4 × 10^38 |
| Zápis | desítkově, tečky: 192.168.1.1 | hexadecimálně, dvojtečky: 2001:db8::1 |
| Hlavička | 20–60 B, proměnná, kontrolní součet | **pevných 40 B**, bez součtu, rozšiřující hlavičky |
| Konfigurace | ručně nebo DHCP | **SLAAC**, DHCPv6, ručně |
| Broadcast | ano | **ne** – nahrazen multicastem |
| Překlad MAC | **ARP** | **NDP** (ICMPv6) |
| NAT | běžný (nedostatek adres) | není potřeba |
| Fragmentace | routery i odesílatel | **jen odesílatel** (Path MTU Discovery) |
| IPsec | volitelný | součást standardu (použití volitelné) |
| Min. MTU | 68 B (prakticky 576) | **1280 B** |

**MTU** (*Maximum Transmission Unit*) je největší velikost paketu, kterou linka přenese najednou – u Ethernetu 1500 B. Větší paket se musí rozdělit na části (**fragmentace**).
| Maska | 255.255.255.0 nebo /24 | jen prefix, typicky **/64** |

### Proč IPv6 nemá broadcast a NAT
- **Broadcast** zatěžuje všechna zařízení v síti (každé musí rámec přečíst). IPv6 ho nahrazuje **multicastem** – zprávu zpracují jen zařízení, která se ke skupině přihlásila (např. ff02::2 jen routery).
- **NAT** vznikl jen kvůli nedostatku adres. V IPv6 má každé zařízení **veřejnou adresu**, komunikace je opět **end-to-end** (videohovory, hry, VoIP bez obcházení NAT). Ochranu před nevyžádaným provozem musí převzít **firewall** (stavový, propustí jen odpovědi).

### Kolik je 2^128 adres
Jen jedna běžná podsíť **/64** obsahuje 2^64 ≈ 18 trilionů adres, tedy miliardkrát víc než celý internet IPv4. Pro představu: adres IPv6 je tolik, že by se dalo každému zrnku písku na Zemi přidělit miliardy adres. Proto se v IPv6 adresami nešetří a každá síť dostane /64, i když v ní jsou jen tři zařízení. Domácnost obvykle dostane od poskytovatele prefix **/56** (256 podsítí /64) nebo **/48** (65 536 podsítí).

## Zápis IPv6 adresy

![IPv6 adresa v šestnáctkovém zápisu, souvislé nulové skupiny lze nahradit „::“](img/pss/08-zapis.svg)
: Nahoře je plná adresa (An IPv6 address in hexadecimal) – osm skupin po čtyřech šestnáctkových číslicích. Pod ní zkrácený zápis: souvislé nulové skupiny se nahradí **::** (Zeroes can be omitted = nuly lze vynechat). Dole je pro představu stejná adresa ve dvojkové soustavě – každá skupina odpovídá 16 bitům, celkem 128 bitů.

128 bitů = **8 skupin po 16 bitech** (4 hex číslice). Šestnáctková (hexadecimální) soustava používá číslice 0–9 a písmena a–f; jedna číslice odpovídá 4 bitům, takže zápis je čtyřikrát kratší než ve dvojkové soustavě:
~~~text
Plný zápis:   2001:0db8:0000:0000:0000:ff00:0042:8329
Zkrácení 1:   2001:db8:0:0:0:ff00:42:8329     (vynechání úvodních nul ve skupině)
Zkrácení 2:   2001:db8::ff00:42:8329          (:: nahradí souvislé nulové skupiny)
~~~
- **::** lze v adrese použít **jen jednou**
- Struktura typické adresy: **globální prefix (48 b) + ID podsítě (16 b) + ID rozhraní (64 b)**. Prvních 64 bitů tedy říká, *ve které síti* zařízení je (obdoba síťové části IPv4 adresy), posledních 64 bitů určuje *konkrétní zařízení*.
- ID rozhraní: **EUI-64** (dopočítá se z MAC adresy – podrobně v PSS 10) nebo **náhodné** (*privacy extensions*, aby zařízení nešlo sledovat podle MAC)

**Příklad zkracování:**
~~~text
fe80:0000:0000:0000:0204:61ff:fe9d:f156  →  fe80::204:61ff:fe9d:f156
2001:0db8:0000:0001:0000:0000:0000:0001  →  2001:db8:0:1::1
0000:0000:0000:0000:0000:0000:0000:0001  →  ::1
~~~
Chybný zápis: **2001:db8::1::5** – dvě „::“ by nešlo jednoznačně rozbalit.

**Prefix** se zapisuje stejně jako u IPv4: **2001:db8:acad:1::/64**. Maska v desítkovém tvaru se u IPv6 nepoužívá. V URL se adresa píše do hranatých závorek: \`http://[2001:db8::1]:8080/\`.

## Typy IPv6 adres
| Typ | Prefix | Popis |
|---|---|---|
| **Global Unicast (GUA)** | **2000::/3** | veřejná, směrovatelná v internetu |
| **Link-local** | **fe80::/10** | platí jen v rámci jedné linky (segmentu), router ji dál nepředá; každé rozhraní ji má vždy; brána, NDP |
| **Unique Local (ULA)** | fc00::/7 (fd00::/8) | obdoba privátních adres – použitelné uvnitř firmy, do internetu se nesměrují |
| **Multicast** | **ff00::/8** | ff02::1 všechny uzly, ff02::2 všechny routery |
| **Loopback** | ::1 | localhost |
| Nespecifikovaná | :: | „žádná adresa“ |
| **Anycast** | z unicast rozsahu | stejnou adresu má více serverů po světě a paket se doručí nejbližšímu (např. kořenové DNS servery) |

Typy podle počtu příjemců: **unicast** = jednomu, **multicast** = skupině přihlášených, **anycast** = nejbližšímu z více. Broadcast (všem) IPv6 nemá.

- Jedno rozhraní má v IPv6 běžně **více adres současně**: link-local, jednu nebo více globálních (stálou i dočasnou pro soukromí) a případně ULA.
- **Link-local adresa** vzniká automaticky hned po zapnutí rozhraní a slouží ke komunikaci se sousedy a routerem – i výchozí brána se v IPv6 často uvádí jako fe80:: adresa.

### Srovnání se speciálními adresami IPv4
| IPv4 | IPv6 |
|---|---|
| veřejné adresy | Global Unicast 2000::/3 |
| privátní 10/8, 172.16/12, 192.168/16 | Unique Local fd00::/8 |
| APIPA 169.254.0.0/16 | Link-local fe80::/10 (ale používá se vždy) |
| 127.0.0.1 | ::1 |
| broadcast | multicast ff02::1 |
| 0.0.0.0/0 (výchozí trasa) | ::/0 |

## Hlavička paketu

![Hlavička IPv6 paketu](img/pss/08-hlavicka.svg)
: Čísla nahoře jsou pozice bitů v jednom 32bitovém řádku. **Version** (verze, vždy 6), **Traffic class** (priorita pro QoS), **Flow label** (označení toku), **Payload length** (délka dat), **Next header** (co následuje – např. TCP, UDP nebo rozšiřující hlavička), **Hop limit** (obdoba TTL) a dvě 128bitové adresy **Source** (zdrojová) a **Destination** (cílová). Hlavička má pevnou délku 40 B a oproti IPv4 nemá kontrolní součet ani pole pro fragmentaci.

IPv4 hlavička obsahuje mj.: verze, IHL (délka hlavičky), ToS/DSCP (priorita pro QoS), celková délka, identifikace a fragmentace, **TTL**, protokol, **kontrolní součet**, zdrojová a cílová adresa, volby.

IPv6 hlavička je zjednodušená pro rychlejší zpracování routerem:
- Version, **Traffic Class** (QoS), **Flow Label** (označení toku)
- Payload Length, **Next Header** (navazující hlavička nebo TCP/UDP), **Hop Limit** (obdoba TTL)
- Zdrojová a cílová adresa (2 × 16 B)

Proč je IPv6 hlavička rychlejší ke zpracování:
- Má **pevnou délku** 40 B – router nemusí zjišťovat, kde hlavička končí.
- **Nemá kontrolní součet** – chyby kontroluje linková vrstva (FCS) i transportní vrstva, router nemusí na každém skoku součet přepočítávat.
- **Routery nefragmentují** – příliš velký paket zahodí a pošlou odesílateli zprávu ICMPv6 „Packet Too Big“.
- Volitelné údaje jsou v **rozšiřujících hlavičkách**, které router většinou nečte.

## Autokonfigurace a NDP
**NDP** (Neighbor Discovery Protocol, „objevování sousedů“; používá zprávy ICMPv6 – stejný protokol, který zajišťuje i ping) nahrazuje ARP a část DHCP:
- **RS / RA** – Router Solicitation a Router Advertisement (router oznamuje prefix a bránu)
- **NS / NA** – Neighbor Solicitation a Advertisement (zjištění MAC, obdoba ARP)
- **DAD** – Duplicate Address Detection (kontrola, zda adresu nikdo nepoužívá)
- **Redirect** – router upozorní zařízení, že do cíle vede lepší cesta přes jiný router

Podrobnosti o SLAAC a DHCPv6 jsou v otázce PSS 10.

## Přechodové mechanismy
- **Dual stack** – zařízení má IPv4 i IPv6 současně a pro každé spojení použije tu verzi, kterou umí i protistrana (přednost má IPv6); nejběžnější
- **Tunelování** – IPv6 paket se zabalí do IPv4 paketu jako do obálky a přejde přes část sítě, která umí jen IPv4 (6to4, 6in4, Teredo), nebo opačně
- **Překlad** – **NAT64 + DNS64** umožní klientům, kteří mají jen IPv6 (běžné v mobilních sítích), přístup k serverům, které mají jen IPv4: DNS64 vytvoří „falešnou“ IPv6 adresu serveru a NAT64 na hranici sítě paket přeloží

## Příklad – IPv6 v domácí a školní síti
1. Poskytovatel přidělí routeru přes **DHCPv6-PD** (*Prefix Delegation* – přidělení celého bloku adres) prefix, např. **2001:db8:1200::/56**.
2. Router z něj vytvoří podsítě /64 pro jednotlivé sítě: 2001:db8:1200:**0**::/64 pro LAN, 2001:db8:1200:**1**::/64 pro hosty.
3. Do každé sítě posílá **RA** s prefixem, zařízení si adresu vytvoří **SLAAC** a DNS servery dostanou v RA nebo ze stateless DHCPv6.
4. Počítač pak má link-local adresu, globální adresu a dočasnou (náhodnou) adresu pro odchozí spojení.
5. Router **nepoužívá NAT**, ale firewall propouští dovnitř jen odpovědi na spojení navázaná zevnitř.

Ve výpisu \`ipconfig\` ve Windows je vidět „Adresa IPv6“, „Dočasná adresa IPv6“, „Místní adresa IPv6 v rámci propojení“ (fe80::…) a výchozí brána jako fe80:: adresa routeru.

### Adresace na Cisco routeru – ukázka
~~~cisco
ipv6 unicast-routing
interface g0/0
 ipv6 address 2001:db8:acad:1::1/64
 ipv6 address fe80::1 link-local
 no shutdown
ipv6 route ::/0 2001:db8:ffff::1
~~~
Příkaz **ipv6 unicast-routing** zapne směrování IPv6 a rozesílání RA – bez něj router IPv6 pakety nepředává.

## Výhody a nevýhody IPv6
- **Výhody:** dostatek adres, end-to-end komunikace bez NAT, efektivnější směrování (**agregace** – poskytovatel oznámí do internetu jeden velký prefix místo stovek malých, tabulky routerů jsou menší), autokonfigurace, multicast místo broadcastu
- **Nevýhody:** nutnost úprav zařízení a aplikací, delší a hůře zapamatovatelné adresy, nutné znovu promyslet bezpečnost (bez NAT musí chránit **firewall**), souběžná správa dvou protokolů

### Proč přechod trvá tak dlouho
- NAT „dostatečně“ funguje, firmy nevidí okamžitý finanční přínos.
- Starší zařízení, aplikace a průmyslové systémy IPv6 neumí.
- Správci musí znát a spravovat dva protokoly, nastavit firewally a monitoring i pro IPv6.
- Obě verze **nejsou kompatibilní** – IPv4 zařízení nemůže přímo komunikovat s IPv6 zařízením, proto jsou potřeba přechodové mechanismy.

## Příkazy
- **ipconfig** / **ip -6 addr** – zobrazení adres
- **ping -6 2001:4860:4860::8888**, **tracert -6**
- Cisco: **ipv6 unicast-routing**, **ipv6 address 2001:db8:1::1/64**, **show ipv6 interface brief**
`
    },
    {
      n: 9,
      title: "DHCPv4 - popis činnosti",
      body: `
> **Shrnutí:** **DHCP** (Dynamic Host Configuration Protocol) automaticky přiděluje klientům IP adresu a další síťové parametry. Klient získá adresu výměnou čtyř zpráv **DORA** (Discover, Offer, Request, Acknowledge) a dostane ji jen **zapůjčenou (lease)** na určitou dobu. Používá **UDP**, server port **67**, klient port **68**.

## K čemu DHCP slouží
- Odpadá ruční nastavování každého zařízení → méně chyb a **duplicitních adres**
- Centrální správa: změna DNS nebo brány se projeví u všech klientů
- Efektivní využití adres – nepoužívané adresy se po vypršení zápůjčky vrátí do poolu

Kromě adresy posílá server další parametry jako **volby (options)** – každá má své číslo. Klient typicky dostane:
- **IP adresu a masku**
- **Výchozí bránu** (option 3)
- **DNS servery** (option 6) a doménu (option 15)
- **Dobu zápůjčky** (option 51)
- Další volby: NTP server (přesný čas), TFTP server pro IP telefony a **PXE boot** (option 66/67 – počítač bez systému se spustí ze sítě, používá se při hromadné instalaci Windows v učebnách), WINS (zastaralý překlad jmen ve Windows)

### Statická vs. dynamická konfigurace
| | **Ruční (statická)** | **DHCP** |
|---|---|---|
| Práce správce | každé zařízení zvlášť | jednou na serveru |
| Riziko chyb | překlepy, duplicitní adresy | minimální |
| Změna parametrů | obejít všechna zařízení | změna na serveru, projeví se při obnově |
| Mobilní zařízení | nepraktické | automaticky v každé síti |
| Vhodné pro | servery, routery, switche | PC, notebooky, telefony |

DHCP vychází ze staršího protokolu **BOOTP** (původně pro bezdiskové stanice, které načítaly systém ze sítě) a je s ním zpětně kompatibilní. Hlavní novinkou DHCP byla **dočasná zápůjčka** – BOOTP přiděloval adresy natrvalo.

> **Analogie:** DHCP server je jako recepce hotelu. Host (zařízení) přijde, dostane klíč od pokoje (IP adresu) na určitý počet nocí (zápůjčka) a informace o hotelu (brána, DNS). Když chce zůstat déle, prodlouží si pobyt; když odjede, pokoj se uvolní pro dalšího hosta.

### Postavení DHCP v síťovém modelu
- DHCP je protokol **aplikační vrstvy** modelu TCP/IP, přenáší se přes **UDP** (nespojovaný přenos stačí, zprávy jsou krátké a klient si chybějící odpověď jednoduše vyžádá znovu).
- Server naslouchá na portu **67**, klient na portu **68**. Pevný port klienta je nutný, protože odpověď může přijít broadcastem dřív, než má klient adresu.
- DHCP funguje jen v rámci **jedné broadcastové domény** (jedné VLAN), pokud ho router nepředává jako relay.
- DHCP úzce souvisí s dalšími službami: **DNS** (server může klienty automaticky registrovat do DNS – **DDNS**, dynamické DNS), **ARP** (kontrola obsazení adresy), **NTP**, **PXE** (instalace systémů po síti).

### Výhody a nevýhody DHCP
| Výhody | Nevýhody |
|---|---|
| automatické a bezchybné nastavení klientů | výpadek serveru = noví klienti bez adresy (APIPA) |
| centrální správa parametrů | bez zabezpečení snadno zneužitelný (podvržený server, vyčerpání adres) |
| úspora adres díky zápůjčkám | adresa klienta se může měnit, hůř se dohledává v logách |
| podpora mobilních zařízení | v jiné síti nutný relay (ip helper-address) |

## Způsoby přidělování adres
| Způsob | Popis | Použití |
|---|---|---|
| **Dynamické** | adresa z rozsahu (poolu) na dobu zápůjčky | běžní klienti |
| **Automatické** | adresa z poolu přidělená trvale | málo používané |

**Pool (obor, scope)** = rozsah adres, které server smí rozdávat, např. 192.168.10.11–192.168.10.254.
| **Statické (rezervace)** | podle **MAC adresy** vždy stejná adresa – zařízení se pořád nastavuje automaticky, ale adresa se nemění | tiskárny, kamery, AP |

Servery a síťové prvky mají obvykle adresu **nastavenou ručně** mimo pool (výjimky – excluded addresses).

## Proces DORA

![Proces DORA: Discover, Offer, Request, Acknowledge](img/pss/09-dora.svg)
: Vlevo je klient (client), vpravo DHCP server, čas běží shora dolů (time). Modré šipky posílá klient, fialové server: **DISCOVER** – klient hledá server (broadcast), **OFFER** – server nabídne adresu, **REQUEST** – klient o nabídnutou adresu požádá, **ACKNOWLEDGE** – server přidělení potvrdí. Počáteční písmena dávají zkratku DORA.

| Krok | Zpráva | Směr | Adresování |
|---|---|---|---|
| 1 | **DHCPDISCOVER** | klient → všichni | zdroj 0.0.0.0, cíl **255.255.255.255** (broadcast) |
| 2 | **DHCPOFFER** | server → klient | nabídka adresy a parametrů |
| 3 | **DHCPREQUEST** | klient → všichni | broadcast – „beru nabídku od serveru X“ (ostatní servery stáhnou nabídky) |
| 4 | **DHCPACK** | server → klient | potvrzení, klient začne adresu používat |

~~~text
Klient                          Server
  | --- DISCOVER (broadcast) ---> |
  | <---------- OFFER ----------- |
  | --- REQUEST  (broadcast) ---> |
  | <----------- ACK ------------ |
~~~

- Před použitím adresy může klient ověřit, že ji nikdo nemá (**ARP probe** – zeptá se „má někdo tuto adresu?“ ze zdrojové IP 0.0.0.0; po převzetí adresy ji ostatním oznámí **gratuitous ARP**, tj. nevyžádanou ARP zprávou); server před nabídkou zase zkusí adresu pingnout
- Pokud je adresa obsazená, klient pošle **DHCPDECLINE**

### Další zprávy
- **DHCPNAK** – server odmítne požadavek (např. notebook se přesunul do jiné sítě a žádá o svou starou adresu, která tu neplatí) → klient začne znovu od DISCOVER
- **DHCPRELEASE** – klient adresu vrací (**ipconfig /release**)
- **DHCPINFORM** – klient má adresu, chce jen další parametry

### Proč se používá broadcast
Klient na začátku **nemá IP adresu** a nezná adresu serveru, proto posílá z adresy **0.0.0.0** na **255.255.255.255** a na MAC **FF:FF:FF:FF:FF:FF**. Zprávu dostanou všechna zařízení v síti (VLAN), odpoví jen DHCP servery. Druhá zpráva REQUEST je také broadcast, aby se o volbě klienta dozvěděly **všechny servery**, které poslaly nabídku – ty, které vybrány nebyly, nabízenou adresu vrátí do poolu.

Zpráva DHCP je jako formulář s kolonkami. Mimo jiné obsahuje: **MAC adresa klienta (chaddr)**, **ID transakce (xid)** – spojuje dotaz s odpovědí, **yiaddr** – nabízená adresa, **giaddr** – adresa relay agenta, a **volby (options)** s dalšími parametry.

## Zápůjčka (lease) a její obnova
- **T1 = 50 %** doby zápůjčky – klient žádá původní server o prodloužení (**unicast DHCPREQUEST** – posílá přímo na adresu serveru, už ji zná)
- **T2 = 87,5 %** – pokud server neodpověděl, klient žádá **kterýkoliv** server (broadcast)
- Po vypršení zápůjčky musí adresu přestat používat a začne znovu DORA
- Delší zápůjčka = méně provozu; kratší = rychlejší recyklace adres (Wi-Fi pro hosty)

Příklad: zápůjčka 8 hodin → po 4 hodinách (T1) klient žádá o prodloužení, po 7 hodinách (T2) se ptá kohokoli, po 8 hodinách adresu ztrácí. Typické doby zápůjčky: **firemní síť 8 dní** (Windows Server výchozí), **domácí router 24 h**, **Wi-Fi pro hosty 1–4 h**. Při restartu se klient pokusí znovu získat svou předchozí adresu – pošle rovnou REQUEST na ni (zkrácená výměna INIT-REBOOT).

### Stavy DHCP klienta
Klient prochází během života zápůjčky několika stavy, které je dobré umět popsat:
| Stav | Co se děje |
|---|---|
| **INIT** | klient nemá adresu, posílá DISCOVER |
| **SELECTING** | sbírá nabídky (OFFER), vybere obvykle první |
| **REQUESTING** | poslal REQUEST, čeká na ACK |
| **BOUND** | adresu používá, běží časovače T1 a T2 |
| **RENEWING** | po uplynutí T1 žádá unicastem původní server o prodloužení |
| **REBINDING** | po T2 žádá broadcastem jakýkoliv server |
| **INIT-REBOOT** | po restartu zkouší znovu získat svou poslední adresu |

### Průběh na příkladu – notebook ve škole
1. Žák zapne notebook a připojí se ke školní Wi-Fi. Přístupový bod zařadí notebook do VLAN 20 (studenti).
2. Notebook pošle **DHCPDISCOVER** broadcastem. Ve VLAN 20 není DHCP server, ale rozhraní L3 switche má nastavené **ip helper-address 10.0.0.10**.
3. Switch zprávu přepošle unicastem na server ve VLAN serverů a doplní **giaddr 10.20.0.1**. Server podle ní pozná, že má přidělit adresu z oboru 10.20.0.0/22.
4. Server pošle **OFFER** s adresou 10.20.1.57, maskou 255.255.252.0, bránou 10.20.0.1, DNS a dobou zápůjčky 4 hodiny.
5. Notebook odpoví **REQUEST**, server potvrdí **ACK** a zapíše si přiřazení MAC ↔ IP do tabulky zápůjček.
6. Po 2 hodinách (T1) notebook sám požádá o prodloužení. Když žák odejde domů, zápůjčka vyprší a adresa se vrátí do poolu.

Celá výměna trvá obvykle desítky milisekund. Pokud by server neodpověděl, Windows po několika pokusech nastaví **APIPA 169.254.x.x** a dál se na pozadí pokouší DHCP server najít.

## DHCP Relay
DHCP zprávy jsou **broadcasty** a router broadcasty **nepropouští** (jinak by se broadcast šířil celým internetem). Ve větší síti ale bývá jeden centrální DHCP server pro všechny VLAN. Pokud je server v jiné síti, router musí fungovat jako **DHCP relay agent**: přijme broadcast od klienta a pošle ho **unicastem** na DHCP server (do zprávy doplní adresu rozhraní – pole **giaddr**, podle ní server vybere správný pool).

~~~cisco
interface g0/1
 ip helper-address 10.0.0.10
~~~

## Konfigurace DHCP serveru na Cisco routeru
~~~cisco
ip dhcp excluded-address 192.168.10.1 192.168.10.10
ip dhcp pool LAN10
 network 192.168.10.0 255.255.255.0
 default-router 192.168.10.1
 dns-server 8.8.8.8
 domain-name skola.local
 lease 7
~~~
Význam: prvních deset adres (brána, servery) se nerozdává, pool LAN10 rozdává adresy ze sítě 192.168.10.0/24 s bránou .1, DNS serverem Googlu, doménou skola.local a zápůjčkou 7 dní.

Ověření: **show ip dhcp binding** (kdo má jakou adresu), **show ip dhcp pool**, **show ip dhcp conflict**, **debug ip dhcp server events**.

Konfigurace klienta (rozhraní routeru jako DHCP klient): **ip address dhcp**.

## Další DHCP servery
- **Windows Server** – role DHCP: obory (scopes), rezervace, **failover** dvou serverů (při výpadku jednoho převezme práci druhý)
- **Linux** – ISC DHCP, Kea, dnsmasq
- **Domácí router** – zabudovaný DHCP server

### Návrh DHCP ve firmě
- Pro každou VLAN/podsíť jeden **pool (obor)** s vlastní bránou.
- Na začátku rozsahu **vyloučit adresy** pro bránu, servery, tiskárny a síťové prvky.
- Na každém rozhraní routeru (nebo SVI – virtuálním rozhraní VLAN na L3 switchi) směrem ke klientům nastavit **ip helper-address** na centrální DHCP server.
- Kvůli dostupnosti **dva servery** – failover nebo rozdělení rozsahu v poměru 80/20 (split scope).
- Velikost poolu volit s rezervou (návštěvy, telefony), jinak se pool **vyčerpá** a noví klienti adresu nedostanou.

### Option 82 a další pokročilé funkce
- **Option 82 (Relay Agent Information)** – relay nebo switch doplní do zprávy informaci, z jakého **portu a switche** požadavek přišel. Poskytovatelé internetu tak přidělují adresy podle zásuvky zákazníka, ne podle MAC.
- **Failover** – dva servery si synchronizují databázi zápůjček, při výpadku jednoho přebírá druhý (Windows Server: režim *load balance* nebo *hot standby*).
- **Politiky a třídy** – různé parametry podle typu zařízení (např. IP telefony dostanou option 150 s adresou TFTP serveru, kde je jejich konfigurace).
- **DDNS** – server po přidělení adresy zapíše do DNS záznam A a PTR, takže lze počítače hledat podle jména.

## Bezpečnost DHCP
| Útok | Popis | Ochrana |
|---|---|---|
| **DHCP starvation** (vyhladovění) | útočník během chvíle požádá o všechny adresy z poolu s tisíci vymyšlených MAC adres; skuteční klienti pak adresu nedostanou | **DHCP snooping** s omezením rychlosti a ověřením MAC (verify mac-address), port security |
| **Rogue DHCP server** | podvržený server rozdává falešnou bránu nebo DNS, takže provoz obětí jde přes útočníka (**MITM** – *man in the middle*, útočník uprostřed) | **DHCP snooping** (trusted porty jen k serveru) |

**DHCP snooping** je funkce switche: porty se rozdělí na **důvěryhodné (trusted)** – vedou k pravému DHCP serveru – a **nedůvěryhodné** – vedou ke klientům. Odpovědi serveru (OFFER, ACK) switch z nedůvěryhodného portu zahodí. Často se to stává i nechtěně: někdo zapojí domácí router do školní sítě a ten začne rozdávat adresy.

## Diagnostika
- **ipconfig /all** – zjistíme DHCP server a dobu zápůjčky
- **ipconfig /release** a **ipconfig /renew** (Linux **dhclient -r / dhclient**)
- Adresa **169.254.x.x (APIPA)** = klient nedostal odpověď od DHCP serveru

### Postup při problému „PC nedostalo adresu“
1. Je kabel připojený a port switche zapnutý? Je port ve správné **VLAN**?
2. Běží DHCP server a má v poolu volné adresy (\`show ip dhcp pool\`)?
3. Je server v jiné síti? Je na routeru **ip helper-address** a vede k serveru trasa?
4. Neblokuje DHCP **DHCP snooping** (server za portem, který není trusted) nebo firewall?
5. Ve Wiresharku ověřit, které zprávy DORA se objevily a která chybí.
`
    },
    {
      n: 10,
      title: "SLAAC, DHCPv6 - popis činnosti",
      body: `
> **Shrnutí:** V IPv6 může zařízení získat adresu třemi způsoby: **SLAAC** (adresu si vytvoří samo z prefixu oznámeného routerem), **stateless DHCPv6** (adresa ze SLAAC, ostatní parametry z DHCPv6) a **stateful DHCPv6** (adresu přidělí server). O způsobu rozhoduje router příznaky **A, O, M** ve zprávě **Router Advertisement**.

## Proč je konfigurace v IPv6 jiná
- V IPv4 je jediná automatická metoda **DHCP**, adresu vždy přiděluje server.
- **Stateless** (bezstavový) znamená, že nikdo nevede evidenci, kdo má jakou adresu; **stateful** (stavový) znamená, že server si přidělené adresy pamatuje.
- IPv6 byla navržena tak, aby se síť dala nastavit **bez serveru** – router oznamuje prefix a zařízení si adresu dopočítají samy. To se hodí pro velké množství zařízení (IoT, mobilní sítě).
- Podsíť **/64** je tak velká, že náhodně zvolená adresa s velkou pravděpodobností nebude kolidovat – a pro jistotu se to ověří (DAD).
- DHCPv6 zůstává pro sítě, kde správce potřebuje **přehled a kontrolu** nad adresami (firmy, servery, evidence kvůli bezpečnosti).
- Zařízení může mít adresu také nastavenou **staticky** (routery, servery) – např. 2001:db8:acad:1::10.

## Výchozí stav – link-local adresa
Každé IPv6 rozhraní si po zapnutí **samo** vytvoří **link-local adresu fe80::/64** (platí jen v místní síti, router ji dál nepředává) (ID rozhraní přes EUI-64 nebo náhodně), ověří ji pomocí **DAD** a teprve pak může komunikovat s routerem. Link-local adresa routeru slouží jako **výchozí brána**.

## Zprávy ICMPv6 (NDP)
- **RS (Router Solicitation)** – klient na ff02::2 (všechny routery): „Jsou tu routery?“
- **RA (Router Advertisement)** – router na ff02::1 (všechny uzly), periodicky (podle RFC 4861 náhodně asi 198–600 s, Cisco výchozí 200 s) nebo jako odpověď na RS
  - obsahuje **prefix** a jeho délku, **výchozí bránu** (zdrojová link-local adresa), MTU, hop limit
  - a **příznaky** určující metodu konfigurace

## Příznaky v RA

![Volba Prefix Information ve zprávě RA s příznaky L (on-link) a A (autonomní konfigurace)](img/pss/10-prefix.svg)
: Struktura části zprávy RA, ve které router oznamuje prefix sítě. **Type** a **Length** = typ a délka volby, **Prefix Length** = délka prefixu (např. 64). Dva bity jsou příznaky: **L** (On-link flag) – adresy s tímto prefixem jsou na stejné lince, a **A** (Autonomous address-configuration flag) – zařízení si z prefixu smí samo vytvořit adresu (SLAAC). **Valid lifetime** a **Preferred lifetime** určují, jak dlouho prefix platí. Dole je samotný **Prefix**.

| Příznak | Význam |
|---|---|
| **A** (Autonomous) | klient si má vytvořit adresu ze **SLAAC** |
| **O** (Other config) | další informace (DNS, doména) získá z **DHCPv6** |
| **M** (Managed) | adresu získá ze **stateful DHCPv6** |

## Tři metody přidělení adresy
| Metoda | Příznaky | Adresa | DNS a další | Stav na serveru |
|---|---|---|---|---|
| **SLAAC** | A=1, O=0, M=0 | klient sám z prefixu | z RA (volba **RDNSS** – *Recursive DNS Server*, adresa DNS serveru přímo v RA) | žádný |
| **SLAAC + stateless DHCPv6** | A=1, **O=1**, M=0 | klient sám z prefixu | **DHCPv6** | žádný (server si nepamatuje klienty) |
| **Stateful DHCPv6** | A=0, **M=1** | **DHCPv6 server** | DHCPv6 | server vede evidenci zápůjček |

> Výchozí bránu klient **vždy** zjistí z RA – DHCPv6 bránu nepřiděluje.

### Kdy kterou metodu použít
- **SLAAC** – domácnosti, malé sítě, mobilní sítě; nejjednodušší, funguje na všech zařízeních.
- **SLAAC + stateless DHCPv6** – firmy, které chtějí rozdávat DNS servery, doménu a další volby; server nemusí nic evidovat.
- **Stateful DHCPv6** – sítě, kde je potřeba přehled, kdo má jakou adresu (logy, bezpečnost), nebo pevně dané adresy.
- Pozor: **Android stateful DHCPv6 nepodporuje** – v síti s ním musí zůstat zapnutý i SLAAC, jinak se telefony nepřipojí přes IPv6.

## SLAAC (Stateless Address Autoconfiguration)
1. Klient vytvoří link-local adresu a ověří ji (DAD)
2. Pošle **RS**, router odpoví **RA** s prefixem (např. 2001:db8:acad:1::/64)
3. Klient doplní **64bitové ID rozhraní**:
   - **EUI-64** – z MAC adresy (48 bitů) je potřeba udělat 64 bitů: MAC se rozdělí na půlky, doprostřed se vloží **FFFE** a v prvním bajtu se otočí 7. bit (U/L bit – říká, zda je adresa přidělená výrobcem, nebo nastavená ručně)
   - **náhodné ID** (privacy extensions, RFC 8981, dříve 4941; stabilní ID RFC 7217) – kvůli soukromí, dnes výchozí ve Windows, Androidu i macOS
4. Ověří jedinečnost pomocí **DAD** (Neighbor Solicitation na vlastní adresu)
5. Výchozí brána = link-local adresa routeru

### Příklad EUI-64
~~~text
MAC:          00-1A-2B-3C-4D-5E
Vložení FFFE: 00-1A-2B-FF-FE-3C-4D-5E
Otočení bitu: 02-1A-2B-FF-FE-3C-4D-5E   (00 → 02)
ID rozhraní:  021a:2bff:fe3c:4d5e
Adresa:       2001:db8:acad:1:21a:2bff:fe3c:4d5e
~~~

Výhody SLAAC: **žádný server**, jednoduchost. Nevýhody: chybí přehled, kdo má jakou adresu.

> **Analogie:** SLAAC je jako parkoviště, kde si řidič vybere místo sám – stačí vědět, ve které zóně parkuje (prefix), a zkontrolovat, že místo je volné (DAD). Stateful DHCPv6 je parkovací služba, která místo přidělí a zapíše si ho.

### DAD – Duplicate Address Detection
Než zařízení adresu začne používat, pošle **Neighbor Solicitation** s dotazem na tuto adresu (ze zdrojové adresy ::). Když nikdo neodpoví, adresa je volná. Když odpoví jiné zařízení (**Neighbor Advertisement**), adresa je obsazená a zařízení ji nesmí použít.

### Doba platnosti adres
RA obsahuje u prefixu dvě doby: **preferred lifetime** (adresu lze používat pro nová spojení) a **valid lifetime** (adresa je ještě platná pro běžící spojení). Router tak může prefix plynule vyměnit – například když poskytovatel změní přidělený prefix. Dočasné (náhodné) adresy se mění pravidelně, obvykle denně.

### Stavy IPv6 adresy
Každá adresa vytvořená automaticky prochází stavy, které jsou vidět například ve výpisu \`netsh interface ipv6 show address\`:
| Stav | Význam |
|---|---|
| **Tentative** (zkušební) | probíhá DAD, adresa se zatím nesmí použít |
| **Preferred** (upřednostňovaná) | běžný provoz, používá se pro nová spojení |
| **Deprecated** (zastaralá) | vypršel preferred lifetime, slouží jen pro dobíhající spojení |
| **Invalid** (neplatná) | vypršel valid lifetime, adresa je odstraněna |
| **Duplicate** | DAD zjistil konflikt, adresa se nepoužije |

### Stálá a dočasná adresa – soukromí
- Adresa vytvořená přes **EUI-64** obsahuje MAC adresu, takže zařízení by šlo **sledovat** napříč sítěmi (doma, ve škole, v kavárně má stále stejné ID rozhraní).
- Proto systémy vytvářejí **stálou** adresu se stabilním, ale neprozrazujícím ID (RFC 7217 – odvozeno z prefixu a tajného klíče) pro příchozí spojení a k ní **dočasnou** náhodnou adresu (RFC 8981, dříve RFC 4941) pro odchozí spojení do internetu.
- Dočasná adresa se pravidelně obměňuje, staré přecházejí do stavu deprecated.
- Pro správce to znamená, že jedno zařízení má **několik adres** současně a bez stateful DHCPv6 nebo sběru tabulek sousedů ze switchů se špatně dohledává.

## DHCPv6
- Používá **UDP**: klient port **546**, server port **547**
- Klient posílá zprávy na multicast **ff02::1:2** (všichni DHCPv6 servery a relay agenti)
- Klient se identifikuje pomocí **DUID** (DHCP Unique Identifier), ne MAC adresou – DUID patří celému zařízení a nemění se, ani když má zařízení více síťových karet

### Výměna zpráv (obdoba DORA)
| DHCPv6 | Obdoba v DHCPv4 | Význam |
|---|---|---|
| **SOLICIT** | DISCOVER | klient hledá server |
| **ADVERTISE** | OFFER | server se nabízí |
| **REQUEST** | REQUEST | klient žádá o adresu |
| **REPLY** | ACK | server potvrzuje |
| RENEW / REBIND | obnova | prodloužení zápůjčky |
| RELEASE | RELEASE | vrácení adresy |
| **INFORMATION-REQUEST** | INFORM | stateless – jen DNS a další volby |

- **Rapid Commit** – zkrácení na 2 zprávy (Solicit → Reply)
- **DHCPv6 relay** – router předává zprávy na server v jiné síti (**ipv6 dhcp relay destination**)
- **Prefix Delegation (DHCPv6-PD)** – ISP přidělí zákaznickému routeru celý prefix (např. /56), který router rozdělí do svých sítí

### Srovnání DHCPv4 a DHCPv6
| | **DHCPv4** | **DHCPv6** |
|---|---|---|
| Porty | UDP 67/68 | UDP 546/547 |
| Hledání serveru | broadcast 255.255.255.255 | multicast ff02::1:2 |
| Identifikace klienta | MAC adresa | DUID |
| Výchozí brána | přiděluje (option 3) | **nepřiděluje**, je z RA |
| Zprávy | DORA | Solicit, Advertise, Request, Reply |
| Bez serveru | APIPA (nouzové řešení) | SLAAC (plnohodnotné) |

## Průběh na příkladu – notebook v IPv6 síti
1. Notebook se připojí do sítě a vytvoří si link-local adresu, např. **fe80::5c1a:3b2f:9d10:44e1**, a provede DAD.
2. Pošle **RS** na ff02::2. Router odpoví **RA** s prefixem **2001:db8:acad:1::/64**, příznaky A=1, O=1, M=0 a dobou platnosti.
3. Notebook si podle příznaku A vytvoří stálou adresu **2001:db8:acad:1:…** a dočasnou adresu, obě ověří DAD.
4. Kvůli příznaku O pošle **INFORMATION-REQUEST** na ff02::1:2 a od DHCPv6 serveru dostane DNS server a doménu.
5. Jako výchozí bránu si uloží link-local adresu routeru, ze které RA přišla.
6. Router dál každých několik minut posílá RA. Pokud by router zmizel a RA přestaly chodit, adresy po vypršení platnosti zaniknou.

## Výhody a nevýhody jednotlivých metod
| Metoda | Výhody | Nevýhody |
|---|---|---|
| **SLAAC** | žádný server, funguje všude, rychlé | správce neví, kdo má jakou adresu; starší systémy nedostanou DNS |
| **SLAAC + stateless DHCPv6** | DNS a doména centrálně, server bez evidence | dvě služby (RA + DHCPv6) |
| **Stateful DHCPv6** | přehled o adresách, logování, rezervace | nutný server, Android nepodporuje, brána stejně z RA |
| **Statická** | předvídatelná adresa (servery, routery) | ruční práce, riziko chyb |

### Souvislosti s IPv4
- Obdobou link-local adresy je v IPv4 **APIPA 169.254.0.0/16**, ta se ale používá jen nouzově. V IPv6 má link-local adresu každé rozhraní vždy.
- Funkci **ARP** přebírá v IPv6 **NDP** (Neighbor Solicitation/Advertisement), stejný protokol, který zajišťuje i RS/RA a DAD.
- **DHCPv4** je jediná automatická metoda v IPv4, v IPv6 je DHCPv6 jen jednou ze tří možností.

## Konfigurace na Cisco routeru
Stateless DHCPv6 (SLAAC + DNS z DHCPv6):
~~~cisco
ipv6 unicast-routing
ipv6 dhcp pool STATELESS
 dns-server 2001:db8:acad:1::10
 domain-name skola.local
interface g0/0
 ipv6 address 2001:db8:acad:1::1/64
 ipv6 nd other-config-flag
 ipv6 dhcp server STATELESS
~~~

Stateful DHCPv6:
~~~cisco
ipv6 dhcp pool STATEFUL
 address prefix 2001:db8:acad:2::/64
 dns-server 2001:db8:acad:1::10
interface g0/1
 ipv6 address 2001:db8:acad:2::1/64
 ipv6 nd managed-config-flag
 ipv6 nd prefix default no-autoconfig
 ipv6 dhcp server STATEFUL
~~~
Ověření: **show ipv6 dhcp binding**, **show ipv6 dhcp pool**, na klientovi **ipconfig /all**.

## Bezpečnost
- **Rogue RA** – útočník rozesílá falešné RA, zařízení si ho nastaví jako výchozí bránu a veškerý provoz do internetu jde přes něj; ochrana **RA Guard** na switchi (RA se smí objevit jen z portu, kde je skutečný router). Problém hrozí i v sítích, kde se IPv6 nepoužívá, protože zařízení ho mají zapnuté automaticky.
- Falešný DHCPv6 server (může podvrhnout DNS) – ochrana **DHCPv6 Guard**, obdoba DHCP snoopingu

## Diagnostika
- Má klient jen fe80:: adresu? Router neposílá RA – chybí **ipv6 unicast-routing** nebo IPv6 adresa na rozhraní.
- Klient má adresu, ale nefunguje DNS → zkontrolovat příznak **O** a pool stateless DHCPv6, nebo volbu RDNSS.
- Stateful DHCPv6 nefunguje → příznak **M**, binding na serveru, relay na routeru.
- Užitečné příkazy: \`show ipv6 interface g0/0\` (zobrazí, jaké příznaky router posílá), \`debug ipv6 nd\`, \`ipconfig /all\`, \`netsh interface ipv6 show address\`, na Linuxu \`ip -6 addr\` a \`rdisc6\`.
`
    },
    {
      n: 11,
      title: "Router - funkce, typy směrování, směrovací protokoly",
      body: `
> **Shrnutí:** **Router** je zařízení 3. vrstvy OSI, které propojuje různé sítě a podle **směrovací tabulky** předává pakety k cíli. Cesty se do tabulky dostanou jako přímo připojené, **statické** (ručně) nebo **dynamické** (naučené směrovacími protokoly jako **OSPF, EIGRP, RIP, BGP**).

## Funkce routeru
![Router Cisco řady 1900](img/pss/11-router.jpg)
: Router Cisco řady 1900 namontovaný v racku; na něm stojí modem jiného výrobce. Na předním panelu jsou stavové LED, porty jsou převážně vzadu: gigabitová ethernetová rozhraní, konzolový port pro první konfiguraci a sloty pro rozšiřující moduly (např. WAN nebo DSL karty).

> **Analogie:** router je jako křižovatka s rozcestníkem. Řidič (paket) má na dopisu cílovou adresu, router se podívá na rozcestník (směrovací tabulku) a pošle ho správnou silnicí k další křižovatce. Celou cestu nezná nikdo – každý router ví jen, kterým směrem je cíl blíž.

- **Směrování (routing)** – výběr nejlepší cesty k cílové síti podle tabulky
- **Předávání (forwarding)** – přesun paketu z vstupního na výstupní rozhraní
- **Oddělení broadcastových domén** – každé rozhraní je samostatná síť
- Při předání: sníží **TTL** (*Time To Live* – počítadlo skoků, chrání před nekonečným kroužením paketu) o 1 (při 0 paket zahodí a pošle ICMP Time Exceeded), přepočítá kontrolní součet, **vymění MAC hlavičku** (IP adresy zůstávají)
- Další funkce: **NAT/PAT** (překlad privátních adres na veřejnou), **ACL** (*Access Control List* – seznam pravidel, které pakety propustit a které zahodit), DHCP server/relay, VPN (šifrovaný tunel přes internet), QoS (přednost pro hovory a video), firewall

### Jak router zpracuje paket
1. Přijme **rámec** na rozhraní, zkontroluje FCS a cílovou MAC (musí být jeho vlastní nebo broadcast/multicast).
2. Rámec **rozbalí** a přečte **cílovou IP adresu** paketu.
3. Ve směrovací tabulce najde nejlepší shodu – **výstupní rozhraní** a **next hop** (adresa dalšího routeru na cestě, kterému paket předá).
4. Sníží **TTL**, přepočítá kontrolní součet hlavičky, případně provede NAT nebo zkontroluje ACL.
5. Pomocí **ARP** zjistí MAC adresu dalšího skoku a paket zabalí do **nového rámce** (zdrojová MAC = výstupní rozhraní routeru).
6. Když cestu nenajde a nemá výchozí trasu, paket **zahodí** a pošle odesílateli ICMP „Destination unreachable“.

Router tedy na každém skoku mění **rámec (L2)**, ale **IP adresy v paketu zůstávají** od zdroje až k cíli (pokud nejde přes NAT).

### Router vs. switch
| | **Switch** | **Router** |
|---|---|---|
| Vrstva OSI | 2 (linková) | 3 (síťová) |
| Rozhoduje podle | MAC adresy | IP adresy |
| Tabulka | MAC tabulka (CAM) | směrovací tabulka |
| Broadcast | přeposílá do všech portů VLAN | **zastaví** (odděluje broadcastové domény) |
| Účel | propojení zařízení v jedné síti | propojení různých sítí |
| Počet portů | desítky | obvykle jednotky |

### Příklad – cesta paketu přes tři routery
Počítač **PC1 (192.168.1.10)** posílá paket na server **10.1.2.50** přes routery R1 → R2 → R3.
1. PC1 zjistí, že cíl není v jeho síti (porovná adresu s maskou), proto pošle rámec na **výchozí bránu** R1. Cílová MAC = MAC rozhraní R1, cílová IP = 10.1.2.50.
2. R1 najde v tabulce záznam **10.0.0.0/8 via 172.16.0.2**, sníží TTL ze 128 na 127 a pošle paket v novém rámci na R2.
3. R2 má konkrétnější trasu **10.1.2.0/24 via 172.16.1.2** (longest prefix match), sníží TTL a předá paket R3.
4. R3 má síť 10.1.2.0/24 **přímo připojenou**, přes ARP zjistí MAC serveru a doručí mu paket.
5. Server odpoví – a odpověď musí najít **cestu zpět**. Pokud R3 nezná trasu do 192.168.1.0/24, odpověď se ztratí. To je nejčastější chyba při statickém směrování.

Na celé cestě se **IP adresy nezměnily**, MAC adresy se změnily třikrát a TTL kleslo o 3 – to je vidět i ve výpisu \`tracert\`, který vypíše každý router po cestě.

## Typy routerů
| Typ | Použití |
|---|---|
| **Domácí (SOHO)** | router + switch + Wi-Fi AP + NAT + DHCP v jednom |
| **Podnikový (enterprise)** | modulární, výkonné směrování, VPN, redundance |
| **Hraniční (edge)** | připojení sítě k ISP / internetu |
| **Páteřní (core)** | ISP a datová centra, extrémní propustnost |
| **L3 switch** | směrování mezi VLAN hardwarově v LAN |
| **Virtuální / softwarový** | VM, cloud, Linux, pfSense, MikroTik CHR |

### Hardware routeru
- **CPU**, **RAM** (běžící konfigurace running-config, tabulky – po vypnutí se smaže), **NVRAM** (uložená konfigurace startup-config, načte se po zapnutí), **Flash** (operační systém **IOS** – u Cisco jde o vlastní systém routeru, nemá nic společného s iOS od Applu), **ROM** (zavaděč a POST – test hardwaru po zapnutí)
- Router je tedy specializovaný počítač: má procesor, paměť a operační systém, jen místo obrazovky a klávesnice má síťová rozhraní.
- Rozhraní: Ethernet (G0/0), sériová (WAN), **konzolový port** pro první konfiguraci

### Základní konfigurace Cisco routeru
~~~cisco
enable
configure terminal
hostname R1
enable secret Heslo123
service password-encryption
interface g0/0
 description LAN
 ip address 192.168.1.1 255.255.255.0
 no shutdown
interface g0/1
 description WAN k ISP
 ip address 203.0.113.2 255.255.255.252
 no shutdown
ip route 0.0.0.0 0.0.0.0 203.0.113.1
end
copy running-config startup-config
~~~
Rozhraní routeru jsou ve výchozím stavu **vypnutá** (\`shutdown\`), proto je nutné \`no shutdown\`. Konfigurace v RAM (running-config) se po restartu ztratí, pokud se neuloží do NVRAM.

## Směrovací tabulka
Záznamy obsahují: **cílovou síť a prefix**, **next hop** nebo výstupní rozhraní, **administrativní vzdálenost** (jak moc router věří zdroji informace) a **metriku** (jak „daleko“ nebo „draze“ je cíl podle daného protokolu). V záznamu \`[110/20]\` je 110 administrativní vzdálenost a 20 metrika.

~~~cisco
Router# show ip route
C    192.168.1.0/24 is directly connected, GigabitEthernet0/0
L    192.168.1.1/32 is directly connected, GigabitEthernet0/0
C    172.16.0.0/30 is directly connected, GigabitEthernet0/2
L    172.16.0.1/32 is directly connected, GigabitEthernet0/2
C    203.0.113.0/30 is directly connected, GigabitEthernet0/1
L    203.0.113.2/32 is directly connected, GigabitEthernet0/1
S    10.0.0.0/8 [1/0] via 172.16.0.2
O    10.1.2.0/24 [110/20] via 172.16.0.2, GigabitEthernet0/2
S*   0.0.0.0/0 [1/0] via 203.0.113.1
~~~
- **C** – connected (přímo připojená), **L** – local (adresa rozhraní), **S** – statická, **O** – OSPF, **D** – EIGRP, **R** – RIP, \`S*\` – výchozí trasa (gateway of last resort)

### Výběr trasy
1. **Nejdelší shoda prefixu (longest prefix match)** – vyhrává nejkonkrétnější záznam (/24 před /8)
2. Při stejném prefixu z různých zdrojů – nejnižší **administrativní vzdálenost (AD)**; čím nižší číslo, tím důvěryhodnější zdroj (ručně zadaná trasa má přednost před naučenou)
3. V rámci jednoho protokolu – nejnižší **metrika**

Příklad: router má trasy 10.0.0.0/8 a 10.1.2.0/24. Paket pro 10.1.2.50 odpovídá oběma, ale vyhraje /24, protože je konkrétnější – stejně jako „Praha, Vodičkova 5“ je přesnější než jen „Česko“.

| Zdroj trasy | AD |
|---|---|
| Přímo připojená | 0 |
| Statická | 1 |
| eBGP | 20 |
| EIGRP | 90 |
| OSPF | 110 |
| RIP | 120 |
| iBGP | 200 |

## Statické směrování
Trasy zadává správce ručně.
~~~cisco
ip route 10.0.0.0 255.0.0.0 172.16.0.2
ip route 0.0.0.0 0.0.0.0 203.0.113.1
ip route 10.0.0.0 255.0.0.0 172.16.1.2 5
~~~
- **Výchozí trasa (default route)** 0.0.0.0/0 – kam poslat vše neznámé (směr internet)
- **Plovoucí statická trasa** – záloha s vyšší AD (číslo 5 na konci třetího příkazu); dokud funguje hlavní trasa s AD 1, záložní se v tabulce neobjeví, při výpadku hlavní ji router začne používat
- Výhody: bezpečné, žádná režie, předvídatelné. Nevýhody: nereaguje na výpadky, pracné u velkých sítí

## Dynamické směrování
Routery si navzájem **vyměňují informace** o sítích a samy reagují na změny topologie. **Konvergence** je stav, kdy po změně (např. výpadku linky) mají všechny routery opět shodné a správné informace; rychlá konvergence = krátký výpadek provozu.

### Rozdělení protokolů
| Kritérium | Typy |
|---|---|
| Oblast použití | **IGP** (*Interior Gateway Protocol*, uvnitř jedné organizace – autonomního systému) vs. **EGP** (*Exterior*, mezi organizacemi – BGP) |
| Algoritmus | **distance-vector** (vektor vzdálenosti), **link-state** (stav linek), **path-vector** |
| Maska | classful (zastaralé, masku odvozují z třídy adresy) vs. **classless** (posílají masku, podporují VLSM – podsítě různé velikosti) |

- **Distance-vector** – router zná jen vzdálenost a směr, učí se od sousedů „z doslechu“ (RIP; EIGRP jako pokročilý distance-vector). Analogie: řidič se řídí jen dopravními značkami „Brno 50 km →“, mapu nemá.
- **Link-state** – každý router zná **celou mapu topologie** a sám spočítá nejkratší cesty algoritmem **Dijkstra (SPF – *Shortest Path First*)** (OSPF, IS-IS). Analogie: řidič má navigaci s mapou celé oblasti a trasu si naplánuje sám.

### Srovnání protokolů
| Protokol | Typ | Metrika | AD | Vlastnosti |
|---|---|---|---|---|
| **RIP v2** | distance-vector | **počet skoků (hop count)**, max. 15 | 120 | jednoduchý, pomalá konvergence, malé sítě |
| **OSPF** | link-state | **cost** (cena; čím rychlejší linka, tím nižší cena) | 110 | otevřený standard, **oblasti (areas)**, rychlá konvergence |
| **EIGRP** | pokročilý distance-vector (hybridní) | šířka pásma + zpoždění | 90 | původně Cisco, rychlá konvergence (algoritmus DUAL má předem připravenou záložní cestu) |
| **BGP** | path-vector | atributy cesty (AS-PATH…) | 20 / 200 | **směrování internetu** mezi ISP |

### OSPF podrobněji
- Sousedé se vyhledají pomocí **Hello** paketů (multicast 224.0.0.5), vznikne **adjacency** (sousedství – routery se dohodly a vyměňují si informace)
- Vyměňují si **LSA** (Link-State Advertisements – zprávy „tyto linky mám a tolik stojí“) → každý router má stejnou databázi **LSDB** (mapu sítě) → z ní spočítá SPF nejkratší cesty
- **Oblasti** – páteřní **area 0**, ostatní se k ní připojují; router zná podrobně jen svou oblast, takže velká síť nepřetíží paměť a procesor
- Na sdílené síti (Ethernet s více routery) se volí **DR a BDR** (*designated router* a jeho záloha) – ostatní routery si vyměňují informace jen s nimi, ne každý s každým
~~~cisco
router ospf 1
 router-id 1.1.1.1
 network 192.168.1.0 0.0.0.255 area 0
 network 172.16.0.0 0.0.0.3 area 0
 passive-interface g0/0
~~~
Příkaz \`network\` říká, na kterých rozhraních OSPF poběží a které sítě oznámí; používá **wildcard masku** (obrácenou masku – 0.0.0.255 odpovídá /24). **Router-id** je jednoznačné jméno routeru v OSPF. **Passive-interface** – do LAN se síť oznamuje, ale Hello pakety se tam neposílají, protože tam žádný router není.

### Výhody a nevýhody dynamického směrování
- Výhody: automatické učení sítí, **reakce na výpadek** (přesměrování po záložní cestě), snadné přidávání sítí, škálovatelnost.
- Nevýhody: zátěž CPU, paměti a linek, složitější konfigurace a ladění, riziko podvržení tras (proto **ověřování** sousedů heslem).
- V praxi se kombinuje: uvnitř firmy **OSPF**, do internetu **výchozí statická trasa**, mezi poskytovateli **BGP**.

### Problémy distance-vector protokolů a jejich řešení
Tato část jde nad rámec základu, hodí se jako doplnění. Router s distance-vector protokolem zná jen to, co mu řekli sousedé. Při výpadku sítě proto může vzniknout **směrovací smyčka**: routery si navzájem tvrdí, že síť je dosažitelná přes toho druhého, a metrika postupně roste (**count to infinity**). Ochrany:
- **Maximální metrika** – u RIP je 16 skoků „nekonečno“, proto RIP neumí sítě větší než 15 skoků.
- **Split horizon** – router neposílá informaci o síti zpět rozhraním, ze kterého se ji naučil.
- **Route poisoning** – nedostupná síť se rozešle s nekonečnou metrikou, aby ji všichni hned odstranili.
- **Hold-down časovače** – po výpadku router chvíli ignoruje „lepší“ zprávy o stejné síti.

Link-state protokoly (OSPF) tímto netrpí, protože každý router zná celou topologii a cestu si spočítá sám.

### Redundance výchozí brány (FHRP)
**FHRP** = *First Hop Redundancy Protocol* (redundance prvního skoku). Koncová zařízení mají nastavenou jen **jednu výchozí bránu**. Když tento router selže, celá síť ztratí spojení ven. Řešením jsou protokoly **FHRP**:
- **HSRP** (Cisco), **VRRP** (otevřený standard), **GLBP** (Cisco, rozkládá zátěž).
- Dva routery sdílejí **virtuální IP a MAC adresu** brány. Jeden je **aktivní**, druhý **záložní**; při výpadku aktivního převezme virtuální adresu během několika sekund.
- Klienti nic nepoznají – stále posílají na stejnou adresu brány.

### Autonomní systém
**AS** je skupina sítí pod jednou správou (síť jednoho ISP nebo velké firmy), má číslo **ASN** (např. CESNET má AS2852). Uvnitř AS běží **IGP** (OSPF, EIGRP), mezi AS **BGP**. Internet je propojení zhruba 80 000 aktivních autonomních systémů (přiděleno je přes 100 000 ASN).

## Historie a vývoj
- První routery (IMP) vznikly v roce **1969** pro síť ARPANET, šlo o upravené minipočítače.
- Firma **Cisco** (1984) z nich udělala běžný produkt, dodnes je její **IOS** a příkazová řádka de facto standardem výuky (Cisco Networking Academy).
- Původní směrování probíhalo softwarově v procesoru, dnešní výkonné routery a L3 switche předávají pakety **hardwarově** (specializované čipy **ASIC** navržené jen pro předávání paketů; u Cisco technologie **CEF**, která má předem připravenou tabulku pro rychlé předávání), procesor jen počítá trasy.
- Trendem je **SDN** (softwarově definované sítě) – směrovací rozhodnutí řídí centrální kontrolér, a **virtualizace** routerů v cloudu.

## Ověřovací příkazy
- **show ip route**, **show ip interface brief**, **show running-config**
- **show ip protocols**, **show ip ospf neighbor**
- **ping**, **traceroute**

- **show ip route ospf** – jen trasy naučené z OSPF
- **show cdp neighbors** – sousední zařízení Cisco (**CDP** – *Cisco Discovery Protocol*, zařízení si o sobě posílají jméno, model a port; otevřená obdoba je LLDP)
- Typické chyby: zapomenuté \`no shutdown\`, chybějící zpětná trasa (paket dojde, odpověď se nevrátí), chybějící výchozí trasa, špatná maska ve wildcard v příkazu \`network\`.
`
    },
    {
      n: 12,
      title: "Řešení poslední míle (WAN sítě ISP)",
      body: `
> **Shrnutí:** **Poslední míle** je úsek přípojky mezi poskytovatelem internetu (ISP) a zákazníkem. Bývá nejdražší a nejpomalejší částí cesty. Řeší se po **metalice** (xDSL, kabelová TV), **optikou** (FTTx, GPON), **bezdrátově** (Wi-Fi spoje, mobilní 4G/5G, FWA) nebo **satelitem**.

## Pojmy
- **ISP** (Internet Service Provider) – poskytovatel připojení
- **Páteřní síť** – vysokorychlostní (optická) síť ISP
- **Přístupová síť (poslední míle)** – připojení koncových zákazníků
- **CPE** (Customer Premises Equipment) – zařízení u zákazníka (modem, ONT, router)
- **Downstream / upstream** (download = stahování k zákazníkovi, upload = odesílání od zákazníka); **symetrická** přípojka má obě rychlosti stejné, **asymetrická** má upload výrazně menší
- **Agregace (sdílení)** – kolik zákazníků sdílí kapacitu, např. 1:20 znamená, že 20 zákazníků si dělí jednu linku; počítá se s tím, že nestahují všichni naráz
- **SLA** (*Service Level Agreement*) – smlouva o garantovaných parametrech služby (dostupnost např. 99,9 %, doba opravy, minimální rychlost); běžné u firemních přípojek

### Struktura sítě poskytovatele
1. **Páteř (core)** – optické trasy mezi městy, propojení s jinými sítěmi v **peeringových uzlech** (**peering** = dva poskytovatelé si vyměňují provoz svých zákazníků přímo, obvykle zdarma; v ČR hlavně uzel **NIX.CZ** v Praze) a nákup **tranzitu** (placená služba, kdy velký operátor doručí provoz kamkoliv do internetu).
2. **Agregační (distribuční) síť** – sbírá provoz z jednotlivých lokalit.
3. **Přístupová síť** – samotná poslední míle k zákazníkovi.

> **Analogie:** páteř je dálnice, agregační síť silnice první třídy a poslední míle jsou příjezdové cesty ke každému domu. Dálnic je málo a sdílí je všichni, příjezdových cest jsou miliony.

Proč je poslední míle problém: páteř je sdílena miliony zákazníků, takže se drahá optika vyplatí. Poslední míli ale musí poskytovatel vybudovat **ke každému domu zvlášť** – výkopy, povolení, vstup do budov. Proto se dlouho využívaly už existující kabely (telefonní dvojlinka, kabelová TV) a bezdrátové spoje.

### Historický vývoj připojení v ČR
| Období | Technologie | Rychlost |
|---|---|---|
| 90. léta | **vytáčené připojení** modemem po telefonní lince (modem převádí data na zvuk) | 56 kb/s, linka obsazená |
| kolem 2000 | **ISDN** (digitální telefonní linka), první kabelové modemy | 64–128 kb/s |
| od 2003 | **ADSL** (Telecom), masivní nástup bezdrátových ISP ve 2,4 a 5 GHz | jednotky Mb/s |
| 2010–2020 | **VDSL**, 4G LTE, první FTTH sítě ve městech | desítky až stovky Mb/s |
| dnes | **FTTH/XGS-PON**, 5G, LEO satelity | 1–10 Gb/s |

Česko bylo specifické velkým množstvím malých **bezdrátových poskytovatelů** – kvůli drahému ADSL si lidé stavěli vlastní Wi-Fi sítě. Dnes stát a EU podporují výstavbu **gigabitových sítí** dotacemi, protože optika se v málo obydlených oblastech komerčně nevyplatí. Regulaci trhu má na starost **ČTÚ** (Český telekomunikační úřad).

## Přehled technologií
| Technologie | Médium | Typická rychlost (down/up) | Poznámka |
|---|---|---|---|
| **ADSL2+** | telefonní dvojlinka | do 24 / 1 Mb/s | asymetrická, klesá se vzdáleností |
| **VDSL2** | telefonní dvojlinka | do 100 / 40 Mb/s (profil 17a s vectoringem ~100, supervectoring 35b až 250–300) | krátké vzdálenosti od ústředny / skříně |
| **Kabelová TV (DOCSIS 3.0/3.1)** | koaxiál (HFC) | stovky Mb/s až 1 Gb/s | sdílené médium v segmentu |
| **FTTH (GPON / XGS-PON)** | optika až do domu | 1 Gb/s – 10 Gb/s | nejlepší kvalita a latence |
| **Wi-Fi / mikrovlnné spoje** | rádio 5 / 10 / 60 GHz | desítky až stovky Mb/s | rychlá výstavba, nutná přímá viditelnost |
| **Mobilní 4G / 5G, FWA** | rádio | desítky až stovky Mb/s | bez kabelů, sdílená kapacita buňky |
| **Satelit GEO** | rádio | desítky Mb/s | latence ~600 ms |
| **Satelit LEO (Starlink)** | rádio | 100–300 Mb/s | latence 25–50 ms |
| **Pronajatý okruh / Metro Ethernet** | optika | garantovaná symetrická kapacita | firmy, SLA |

## xDSL
- **DSL** = *Digital Subscriber Line*, „x“ zastupuje varianty (ADSL, VDSL)
- Využívá **existující telefonní dvojlinku** – hlas zabírá jen nízké frekvence do 4 kHz, data se přenášejí na vyšších frekvencích, proto lze telefonovat současně (frekvence od sebe oddělí **splitter / mikrofiltr**)
- **DSLAM** (*DSL Access Multiplexer*) v ústředně nebo v uliční skříni – protějšek modemů zákazníků, sbírá jejich přípojky a posílá provoz do sítě ISP
- Rychlost silně **klesá se vzdáleností** a kvalitou vedení – vysoké frekvence se v tenkém měděném drátu rychle utlumí a sousední páry v kabelu se navzájem ruší (přeslechy)
- **ADSL** (*Asymmetric DSL*) – asymetrická; **VDSL2** (*Very high speed DSL*) – vyšší rychlost na kratší vzdálenost, proto se používá s optikou do uliční skříně (FTTC)
- **Vectoring** – DSLAM zná signály ve všech párech kabelu a vzájemné rušení dopředu odečte; tím se rychlost VDSL zhruba zdvojnásobí

- U zákazníka **DSL modem** (dnes součást routeru), připojení k ISP obvykle přes **PPPoE** (zákazník se přihlásí jménem a heslem od poskytovatele).
- Typický problém: zákazník daleko od ústředny (2–3 km) dostane jen jednotky Mb/s.
- ADSL je **asymetrická**, protože běžný uživatel víc stahuje než odesílá – větší část frekvenčního pásma dostane download.

## Kabelový internet (HFC)
- **Hybrid Fiber-Coax** – optika do uzlu v lokalitě, dále koaxiál TV rozvodů
- Standard **DOCSIS** (pravidla přenosu dat po kabelové televizi), u zákazníka **kabelový modem**, u ISP **CMTS** (*Cable Modem Termination System* – protějšek modemů, obdoba DSLAM)
- Kapacita segmentu se **sdílí** – jeden koaxiální rozvod obsluhuje stovky domácností, takže večer, kdy všichni streamují, může rychlost klesat

## Optické přípojky – FTTx
![Varianty FTTx podle toho, kam až vede optické vlákno](img/pss/12-fttx.svg)
: Vlevo je ústředna poskytovatele, vpravo zákazník. Fialová čára je **optické vlákno** (Optical fibres), oranžová **metalický kabel** (Metallic cables). Čím níž, tím blíž k zákazníkovi optika vede: **FTTN** – k uzlu dál než 300 m, **FTTC** – do skříně na ulici méně než 300 m od domu, **FTTB** – do budovy, **FTTH** – až do bytu. Čím kratší metalika, tím vyšší dosažitelná rychlost.

| Varianta | Kam vede optika | Zbytek |
|---|---|---|
| **FTTN / FTTC** | do uzlu / uliční skříně | metalika (VDSL) |
| **FTTB** | do budovy (sklep) | rozvod Ethernetem po domě |
| **FTTH** | až do bytu | – |

Čím blíž k zákazníkovi optika vede, tím kratší je metalický úsek a tím vyšší je rychlost. Poskytovatelé proto postupně posouvají optiku od ústředny (FTTEx – *Fiber To The Exchange*, optika jen do ústředny) přes uliční skříň (FTTC) až do domu (FTTH). Obecně platí, že **FTTH je cílový stav** – optika má prakticky neomezenou kapacitu a pouhou výměnou koncových zařízení se dá zrychlit (GPON → XGS-PON → 25G/50G PON).

### PON (pasivní optická síť)
- **OLT** (*Optical Line Terminal*) u poskytovatele → **pasivní optický splitter** (1:32, 1:64 – skleněný prvek bez napájení, který rozdělí světlo z jednoho vlákna do 32 nebo 64 vláken) → **ONT/ONU** (*Optical Network Terminal/Unit*) u zákazníka – převádí světlo na Ethernet
- **Pasivní** znamená, že mezi poskytovatelem a zákazníkem není žádné zařízení na elektřinu
- Bez napájených prvků v terénu → levný provoz
- **GPON** (*Gigabit PON*, 2,5 / 1,25 Gb/s sdíleno všemi zákazníky na splitteru), **XGS-PON** (10/10 Gb/s)
- Alternativa **Active Ethernet / P2P** – každý zákazník vlastní vlákno

- Na jednom vlákně se dopředný a zpětný směr oddělí **různými vlnovými délkami** světla.
- Data od OLT dostávají všechny ONT na splitteru, proto je provoz **šifrován**; v opačném směru se ONT střídají v přidělených časových úsecích (**TDMA**).
- ONT se u nás často dodává jako samostatná krabička, za kterou se připojí vlastní Wi-Fi router.

## Bezdrátová řešení
- **Lokální ISP** – AP na střechách, licenční i bezlicenční pásma (5 GHz, 60 GHz), na vesnicích často jediná možnost
- **FWA** (*Fixed Wireless Access*, pevný bezdrátový přístup) – pevné připojení přes mobilní síť 4G/5G s venkovní anténou
- **Satelit** – kdekoliv; **GEO** (*geostacionární*, 36 000 km – satelit se pohybuje stejně rychle jako Země, takže „visí“ nad jedním místem, ale signál cestuje daleko → vysoká latence), **LEO** (*Low Earth Orbit*, nízká oběžná dráha – Starlink, ~550 km; tisíce satelitů obíhají rychle a anténa se přepíná mezi nimi → nízká latence)

- Výhody bezdrátu: rychlá a levná výstavba bez výkopů, dostupnost tam, kam se nevyplatí kabel.
- Nevýhody: vliv počasí (déšť tlumí vyšší frekvence), nutná **přímá viditelnost**, sdílená kapacita, vyšší a proměnná latence.
- 5G FWA a Starlink jsou dnes reálnou alternativou pevné přípojky v místech bez optiky.

### Mobilní sítě jako poslední míle
- **4G LTE** – sdílená kapacita buňky, rychlost závisí na signálu a vytížení (desítky až stovky Mb/s).
- **5G** – pásma **700 MHz** (pokrytí), **3,5 GHz** (kapacita, stovky Mb/s až Gb/s) a milimetrové vlny (velmi vysoká rychlost na krátkou vzdálenost). Nižší latence a víc zařízení na buňku.
- Pro pevné připojení domu se používá **5G/LTE router s venkovní anténou** (FWA). Výhodou je okamžitá instalace, nevýhodou datové limity u některých tarifů a kolísání rychlosti.
- Mobilní operátoři často používají **CGNAT**, zákazník pak nemá veřejnou IPv4 adresu a nemůže snadno provozovat server nebo vzdálený přístup ke kamerám.

## Co je u zákazníka – zapojení domácnosti
~~~text
FTTH:   optická zásuvka → ONT (převodník optika/Ethernet) → Wi-Fi router → PC, TV, telefony
VDSL:   telefonní zásuvka → (mikrofiltr) → VDSL modem/router → PC, TV, telefony
Kabel:  TV zásuvka → kabelový modem → Wi-Fi router
5G FWA: venkovní anténa → 5G router → domácí síť
~~~
- **Demarkační bod** – místo, kde končí zodpovědnost poskytovatele (obvykle ONT nebo modem). Za ním je síť zákazníka.
- Domácí router provádí **NAT**, rozdává adresy přes **DHCP**, vysílá **Wi-Fi** a často je ve výchozím stavu přímo od poskytovatele.
- Typický problém: zákazník má rychlou optiku 1 Gb/s, ale starý router nebo Wi-Fi 4 zvládne jen zlomek – úzkým hrdlem pak není poslední míle, ale domácí síť.

## WAN technologie pro firmy
- **Pronajatý okruh (leased line)** – vyhrazená kapacita jen pro jednoho zákazníka, garantované SLA
- **MPLS VPN** – privátní propojení poboček přes síť operátora; pakety dostanou na vstupu značku (*label*) a operátorova síť je podle ní rychle přepíná a odděluje zákazníky, umí i QoS
- **Metro Ethernet** – Ethernet služba přes optickou síť města
- **Internet + VPN (IPsec, SSL)** – levné propojení poboček přes internet
- **SD-WAN** (*Software-Defined WAN*) – centrálně řízené propojení poboček přes více linek naráz (optika + LTE); software podle aktuální kvality posílá např. hovory lepší linkou a při výpadku automaticky přepne
- Historické: ISDN, Frame Relay, ATM, X.25, vytáčené připojení (modem 56 kb/s) – stačí znát názvy

## Protokoly na straně ISP
- **PPPoE** – ověření zákazníka jménem a heslem (DSL)
- **DHCP** s identifikací podle portu / MAC (optika, kabel)
- Přidělení IPv4 (veřejná, nebo **CGNAT** – NAT u poskytovatele, kdy stovky zákazníků sdílí jednu veřejnou adresu) a IPv6 prefixu (DHCPv6-PD)

## Kritéria výběru přípojky
Dostupnost v lokalitě, **rychlost a symetrie**, **latence** (hry, VoIP), **agregace a SLA**, veřejná IP adresa, cena, záložní linka (**redundance** – např. optika + LTE).

## Srovnání hlavních možností
| | **ADSL/VDSL** | **Kabel (DOCSIS)** | **FTTH** | **Bezdrát / FWA** | **Satelit LEO** |
|---|---|---|---|---|---|
| Rychlost | nízká až střední | vysoká | nejvyšší | střední | střední |
| Symetrie | ne | ne | ano (možná) | spíše ne | ne |
| Latence | 10–30 ms | 10–20 ms | pod 5 ms | 10–40 ms | 25–50 ms |
| Závislost na vzdálenosti | velká | malá | žádná | dosah vysílače | žádná |
| Dostupnost | téměř všude s telefonní linkou | města | rostoucí | téměř všude | všude |

## Měření kvality přípojky
| Parametr | Co znamená | Typické hodnoty |
|---|---|---|
| **Rychlost down/up** | kolik dat projde za sekundu | podle tarifu |
| **Latence (ping)** | zpoždění tam a zpět | optika < 5 ms, satelit GEO ~600 ms |
| **Jitter** | kolísání latence (pakety přicházejí nepravidelně), vadí VoIP a hrám – hlas se trhá | ideálně do několika ms |
| **Ztrátovost paketů** | kolik paketů se ztratí | ideálně 0 % |

- Měří se nástroji jako **speedtest**, **ping**, **traceroute**, v ČR i měřicí nástroj ČTÚ (**NetTest**).
- Měřit se má **kabelem** přímo z routeru, ne přes Wi-Fi, jinak měříme hlavně domácí bezdrát.
- Poskytovatel musí ve smlouvě uvádět **maximální, inzerovanou, běžně dostupnou a minimální** rychlost. Pokud skutečná rychlost dlouhodobě nedosahuje běžně dostupné, má zákazník nárok na reklamaci (nařízení EU o otevřeném internetu).

## Příklad volby připojení
- **Byt ve městě** – FTTH nebo kabelový internet, případně VDSL.
- **Rodinný dům na vesnici bez optiky** – lokální bezdrátový ISP, 5G FWA nebo Starlink.
- **Firma s pobočkami** – optika se SLA a veřejnými IP adresami, propojení poboček přes VPN nebo MPLS, záložní linka LTE/5G s automatickým přepnutím (SD-WAN).
`
    },
    {
      n: 13,
      title: "Ethernet, CSMA/CD, CSMA/CA",
      body: `
> **Shrnutí:** **Ethernet** (IEEE 802.3) je dominantní technologie lokálních sítí, pracuje na 1. a 2. vrstvě OSI a přenáší data v **rámcích** adresovaných **MAC adresami**. Ve sdíleném médiu se kolize řešily metodou **CSMA/CD** (detekce kolizí), dnes díky switchům a plnému duplexu odpadají. Bezdrátové sítě používají **CSMA/CA**, které se kolizím předchází.

## Historie a standardy Ethernetu
Vznik ve výzkumném centru firmy **Xerox PARC** (1973, Bob Metcalfe), standardizace **IEEE 802.3** (1983). Název vychází z „éteru“ – představy prostředí, kterým se šíří signál ke všem stanicím.

**Základní pojmy:**
- **Rámec (frame)** – balík dat na 2. vrstvě; obsahuje adresy, data a kontrolní součet.
- **MAC adresa** – fyzická adresa síťové karty (48 bitů, např. 00:1A:2B:3C:4D:5E), zapsaná výrobcem; slouží k doručení v rámci jedné místní sítě.
- **Kolize** – dvě stanice vysílají současně na sdíleném médiu, signály se smíchají a oba rámce jsou poškozené.
- **Přístupová metoda** – pravidla, kdo a kdy smí vysílat. **CSMA** = *Carrier Sense Multiple Access* – „poslouchej, než začneš mluvit, médium sdílí více stanic“.

| Standard | Rychlost | Médium | Dosah |
|---|---|---|---|
| 10BASE5 / 10BASE2 | 10 Mb/s | tlustý / tenký koax (sběrnice) | 500 / 185 m |
| **10BASE-T** | 10 Mb/s | UTP Cat3 | 100 m |
| **100BASE-TX** (Fast Ethernet) | 100 Mb/s | UTP Cat5 | 100 m |
| **1000BASE-T** (Gigabit) | 1 Gb/s | UTP Cat5e/6, 4 páry | 100 m |
| 1000BASE-SX / LX | 1 Gb/s | optika MM / SM | 550 m / 5 km |
| **10GBASE-T** | 10 Gb/s | UTP Cat6a | 100 m |
| 10GBASE-SR / LR | 10 Gb/s | optika MM / SM | 300 m / 10 km |
| 25G, 40G, **100G**, 400G | – | optika, DAC | datová centra |

Označení **10BASE-T**: rychlost (10 Mb/s) + **BASE** = přenos v základním pásmu (signál zabírá celé médium, nemoduluje se na nosnou) + médium (T = twisted pair, kroucená dvojlinka; F/SX/LX = optika). **MM** = multimode optika na kratší vzdálenosti, **SM** = singlemode na dlouhé. **DAC** = krátký měděný kabel s napevno připojenými moduly pro propojení v racku.

### Vývoj topologie Ethernetu
1. **Sběrnice na koaxiálu** (10BASE5, 10BASE2) – všechny stanice na jednom kabelu, sdílené médium, CSMA/CD nutné.
2. **Hvězda s hubem** (10BASE-T) – fyzicky hvězda (kabely se sbíhají do jednoho bodu), logicky stále sběrnice (signál dostanou všichni); hub opakuje signál na všechny porty, kolize zůstávají.
3. **Hvězda se switchem** – switch posílá rámec jen na port příjemce a pracuje v **full-duplexu** → kolize zmizely.
4. Dnešní Ethernet – full-duplex, gigabitové porty ke stanicím, 10–100 Gb/s v páteři a datových centrech, i v autech a průmyslu (**průmyslový Ethernet**, např. PROFINET pro řízení strojů).

Proč Ethernet zvítězil nad Token Ringem a dalšími: jednoduchost, nízká cena, otevřený standard a postupné zrychlování při zachování stejného formátu rámce.

### Ethernet ve vrstvách OSI
Ethernet není jen kabel – pokrývá dvě vrstvy:
- **Fyzická vrstva (L1)** – kabely a konektory, **kódování bitů na signál** (jak se jednička a nula převedou na změny napětí nebo světla), rychlost, dosah. Každá rychlost má jiný způsob kódování: 10BASE-T používá kódování **Manchester**, 100BASE-TX **MLT-3** po dvou párech, 1000BASE-T posílá data **po všech 4 párech oběma směry současně** (proto gigabit potřebuje všechny čtyři páry a zapojený kabel se 2 páry jede jen 100 Mb/s).
- **Linková vrstva (L2)** se dělí na dvě podvrstvy:
  - **MAC** (Media Access Control) – adresování MAC adresami, sestavení rámce, kontrola FCS, přístup k médiu (CSMA/CD)
  - **LLC** (Logical Link Control, 802.2) – rozhraní k vyšší vrstvě, určuje, jakému protokolu data patří (u Ethernet II to dělá pole EtherType)

### Typy rámců podle cílové adresy
| Typ | Cílová MAC | Kdo rámec zpracuje | Příklad |
|---|---|---|---|
| **Unicast** | adresa jednoho zařízení | jen příjemce | běžný přenos dat |
| **Broadcast** | **FF:FF:FF:FF:FF:FF** | všechna zařízení ve VLAN | ARP request, DHCP Discover |
| **Multicast** | začíná **01:00:5E** (IPv4) nebo **33:33** (IPv6) | přihlášená skupina | IPTV, OSPF, IPv6 NDP |

MAC adresa má 48 bitů: prvních 24 bitů je **OUI** (*Organizationally Unique Identifier* – identifikátor výrobce, přiděluje ho IEEE), zbytek přiděluje výrobce tak, aby každá karta měla jedinečnou adresu. Podle OUI lze ve výpisu tabulky MAC adres poznat, zda jde o Cisco, Dell nebo telefon Samsung.

## Ethernetový rámec (Ethernet II)
![Formát rámce Ethernet II](img/pss/13-ramec.svg)
: Rámec čteme zleva doprava. **Destination MAC Address** (cílová MAC, 6 B), **Source MAC Address** (zdrojová MAC, 6 B) a **EtherType** (2 B – co je uvnitř, např. 08 00 = IPv4) tvoří hlavičku 14 B. Následují **data** (Payload – např. IP paket nebo ARP) o délce 46–1500 B a na konci **CRC Checksum** (4 B) pro kontrolu chyb. Celý rámec má 64–1518 B.

| Pole | Velikost | Význam |
|---|---|---|
| Preambule + SFD | 7 + 1 B | synchronizace, začátek rámce |
| **Cílová MAC** | 6 B | příjemce |
| **Zdrojová MAC** | 6 B | odesílatel |
| **EtherType** | 2 B | protokol vyšší vrstvy (0x0800 IPv4, 0x86DD IPv6, 0x0806 ARP) |
| (802.1Q tag) | 4 B | VLAN, jen na trunku |
| **Data (payload)** | **46–1500 B** | např. IP paket (**MTU 1500**) |
| **FCS** | 4 B | kontrolní součet **CRC-32** |

- Velikost rámce **64–1518 B** (s VLAN tagem 1522); kratší rámce = **runt** (zbytek po kolizi), delší = **giant**; chybné se zahazují. Když je dat méně než 46 B, doplní se výplní (padding).
- **Jumbo rámce** – payload až ~9000 B; méně hlaviček na stejné množství dat, používá se v datových centrech, např. pro **iSCSI** (připojení diskového úložiště přes síť). Musí je podporovat všechna zařízení na cestě.

- **Preambule** (střídání 1010…) slouží k synchronizaci hodin přijímače, **SFD** označuje začátek rámce.
- Příjemce spočítá CRC z přijatých dat a porovná ho s **FCS** – když nesouhlasí, rámec **zahodí** (Ethernet chyby neopravuje, opakování řeší TCP).
- Zařízení zpracuje rámec, jehož cílová MAC je jeho vlastní, broadcast nebo multicast, ke kterému je přihlášené; ostatní ignoruje.
- Mezi rámci musí být mezera (**IFG** – *Inter-Frame Gap*, doba odpovídající 12 B), aby se přijímač stihl připravit na další rámec.

## Duplex
- **Half-duplex** – v jednu chvíli vysílá jen jedna strana (hub, sdílené médium) → mohou vznikat kolize
- **Full-duplex** – současné vysílání i příjem po oddělených párech (switch) → **žádné kolize**, dvojnásobná propustnost
- **Autonegotiation** (automatické vyjednání) – po připojení kabelu si zařízení navzájem sdělí, co umí, a zvolí nejvyšší společnou rychlost a duplex; **duplex mismatch** (nesoulad duplexu) způsobuje ztráty a pomalost

Příklad **duplex mismatch**: jedna strana je nastavena ručně na 100 Mb/s full-duplex, druhá zůstala na autonegotiation a přepne se na half-duplex. Spojení funguje, ale je pomalé a na portech přibývají chyby (late collisions, CRC). Řešení: nastavit obě strany stejně, nejlépe obě na automatiku.

## Kolizní a broadcastová doména
- **Kolizní doména** – část sítě, kde se mohou srazit rámce. Hub ji **nerozděluje**, **každý port switche** je samostatná kolizní doména.
- **Broadcastová doména** – kam dojde broadcast. Switch ji **nerozděluje** (pokud nejsou VLAN), **router** ano.

| Zařízení | Kolizní domény | Broadcastové domény |
|---|---|---|
| **Hub** (8 portů) | 1 | 1 |
| **Switch** (8 portů) | 8 | 1 (bez VLAN) |
| **Router** (2 rozhraní) | 2 | 2 |

Příklad: router se dvěma switchi, každý s 10 PC → 2 broadcastové domény a 20 kolizních domén (+ 2 spoje switch–router).

## CSMA/CD (Carrier Sense Multiple Access with Collision Detection)
Metoda přístupu ke **sdílenému** médiu u původního Ethernetu (koax, huby):
1. **Carrier Sense** – stanice naslouchá, zda médium nikdo nepoužívá
2. **Multiple Access** – je-li volné, začne vysílat (může i více stanic současně)
3. **Collision Detection** – během vysílání sleduje, zda nedošlo ke kolizi (změna signálu)
4. Při kolizi vyšle **jam signál** (32 bitů „rušení“), aby kolizi zaznamenali všichni a nikdo nepovažoval poškozený rámec za platný
5. Počká náhodnou dobu – **binary exponential backoff** (binární exponenciální odklad): po první kolizi si stanice náhodně vybere 0 nebo 1 časový slot, po druhé 0–3, po třetí 0–7 atd. Čím víc kolizí, tím delší možné čekání, takže se stanice „rozprostřou“ v čase. Rozsah roste nejvýš do 10. kolize.
6. Pokus opakuje, po **16 neúspěších** rámec zahodí

> Minimální velikost rámce **64 B** zaručuje, že vysílající zjistí kolizi ještě během vysílání – vysílání trvá déle, než signál doběhne na konec sítě a zpět. Kdyby byl rámec kratší, stanice by dovysílala a o kolizi by se nedozvěděla. Při full-duplexu se CSMA/CD **nepoužívá**.

> **Analogie:** CSMA/CD je jako diskuse u stolu bez moderátora. Každý počká, až je ticho, a začne mluvit. Když začnou dva najednou, oba přestanou, chvíli počkají (každý jinak dlouho) a zkusí to znovu.

Jak kolize vznikne: dvě stanice na koncích kabelu zjistí, že médium je volné, a začnou vysílat současně. Na koaxiálním kabelu se signály sečtou a objeví se vyšší napětí než u běžného vysílání; u kroucené dvojlinky (10BASE-T s hubem) stanice kolizi pozná tak, že během vlastního vysílání současně přijímá. Čím víc stanic ve sdílené síti, tím víc kolizí a tím nižší skutečná propustnost; při velkém zatížení se síť může téměř zastavit.

## CSMA/CA (Collision Avoidance)
Používá **Wi-Fi (802.11)** – rádio nedokáže při vysílání poslouchat a kolizi nezjistí, proto se kolizím **předchází**:
1. Stanice naslouchá, zda je kanál volný (**CCA** – *Clear Channel Assessment*, měření, zda na kanálu někdo vysílá)
2. Po uvolnění čeká pevnou dobu **DIFS** + náhodný **backoff** (odpočítává časové sloty; když mezitím začne vysílat někdo jiný, odpočet se zastaví a pokračuje, až bude opět volno)
3. Vyšle rámec
4. Příjemce po krátké době **SIFS** (kratší než DIFS, takže potvrzení má přednost před novými rámci ostatních) potvrdí příjem rámcem **ACK**
5. Nepřijde-li ACK, předpokládá se kolize nebo chyba → opakování s větším backoffem

### RTS/CTS a skrytý uzel
**Problém skrytého uzlu:** stanice A a C se navzájem neslyší, ale obě slyší AP → mohou vysílat současně.
Řešení: stanice pošle **RTS** (Request to Send), AP odpoví **CTS** (Clear to Send), které slyší všichni → ostatní ztichnou na dobu uvedenou v rámci (**NAV** – *Network Allocation Vector*, „virtuální naslouchání“: stanice si nastaví odpočet a do jeho konce nevysílá, i když kanál fyzicky slyší jako volný).

> **Analogie:** CSMA/CA je jako hovor vysílačkou. Kdo chce mluvit, chvíli počká, řekne zprávu a čeká na „rozumím“. Když potvrzení nepřijde, zopakuje to.

### Proč Wi-Fi zpomaluje s počtem klientů
- Rádiové médium je vždy **sdílené a half-duplex** – v jednom kanálu může v jednu chvíli vysílat jen jedno zařízení (AP nebo klient).
- Každý rámec stojí čekání **DIFS + backoff + ACK**, takže skutečná propustnost je zhruba **polovina** nominální rychlosti.
- Pomalý klient (daleko od AP, starý standard) vysílá dlouho a zabírá čas všem ostatním.
- Novější standardy to zmírňují: **Wi-Fi 6 (802.11ax)** zavádí **OFDMA** (AP rozdělí kanál na menší části a obslouží víc klientů najednou) a **MU-MIMO** (současné vysílání více klientům pomocí více antén).

## Srovnání CSMA/CD a CSMA/CA
| | **CSMA/CD** | **CSMA/CA** |
|---|---|---|
| Použití | Ethernet half-duplex (hub, koax) | Wi-Fi 802.11 |
| Princip | kolize **detekuje** a řeší | kolizím **předchází** |
| Potvrzování | ne (řeší vyšší vrstvy) | ano, **ACK** po každém rámci |
| Při kolizi | jam signál + backoff | chybí ACK → backoff a opakování |
| Dnes | prakticky se nepoužívá (switche, full-duplex) | stále aktivní |
| Efektivita | vyšší | nižší (režie čekání a ACK) |

## Další vlastnosti moderního Ethernetu
- **PoE** (802.3af/at/bt) – napájení po datovém kabelu (15,4 / 30 / 60–90 W)
- **Řízení toku** 802.3x – přetížené zařízení pošle **PAUSE rámec** a protistrana na chvíli přestane vysílat
- **EEE** (*Energy Efficient Ethernet*) – když se nic nepřenáší, port přejde do úsporného režimu
- **Link aggregation** (IEEE 802.1AX, dříve 802.3ad / protokol LACP) – spojení více fyzických linek do jedné logické s vyšší kapacitou a zálohou (PSS 22)

## Diagnostika chyb Ethernetu
Na spravovaném switchi lze chyby portu zobrazit příkazem \`show interfaces g0/1\`. Typické čítače a jejich význam:
| Čítač | Význam | Pravděpodobná příčina |
|---|---|---|
| **CRC / FCS errors** | poškozené rámce | vadný kabel, konektor, rušení, duplex mismatch |
| **Runts** | rámce kratší než 64 B | kolize, vadná síťová karta |
| **Giants** | rámce delší než povolené MTU | nesoulad jumbo rámců |
| **Late collisions** | kolize po prvních 64 B | **duplex mismatch**, příliš dlouhý kabel |
| **Input/output drops** | zahozené rámce | přetížený port |

Postup: zkontrolovat rychlost a duplex na obou koncích, vyměnit patch kabel, otestovat kabeláž testerem, ověřit délku trasy (max. 100 m).

## Výhody a nevýhody Ethernetu
- **Výhody:** levný, rozšířený a otevřený standard, vysoké rychlosti (až 800 Gb/s, 802.3df), stabilní nízká latence, zpětná kompatibilita (stejný rámec od 10 Mb/s), napájení přes PoE, snadná diagnostika.
- **Nevýhody:** nutná kabeláž (omezená mobilita), dosah metaliky jen 100 m, bez QoS a VLAN neodděluje provoz, bezpečnostní slabiny 2. vrstvy (MAC flooding – zahlcení tabulky switche, ARP spoofing – podvržení adresy brány; viz PSS 23).
- **Ethernet vs. Wi-Fi:** kabel je stabilnější, rychlejší a bezpečnější, Wi-Fi je pohodlnější. Proto se stacionární zařízení (PC, servery, tiskárny, AP) připojují kabelem a mobilní bezdrátově.
`
    },
    {
      n: 14,
      title: "Aktivní prvky sítí",
      body: `
> **Shrnutí:** **Aktivní prvky** jsou síťová zařízení, která potřebují **napájení** a se signálem nebo daty aktivně pracují – zesilují, přepínají, směrují nebo filtrují. Patří sem **repeater, hub, bridge, switch, router, access point, firewall, modem a síťová karta**. Liší se hlavně vrstvou OSI, na které pracují.

## Aktivní vs. pasivní prvky
- **Aktivní prvek** potřebuje napájení a se signálem nebo daty pracuje: obnovuje signál, čte adresy, rozhoduje, kam data poslat, filtruje je nebo převádí na jiné médium. Většina aktivních prvků má vlastní **firmware/operační systém** a dá se konfigurovat.
- **Pasivní prvek** (kabel, zásuvka, patch panel) signál jen vede – viz otázka PSS 15.
- Aktivní prvky mají kratší životnost (5–10 let), stárnou technologicky a je nutné je **aktualizovat** kvůli bezpečnosti.

## Přehled podle vrstev OSI
| Prvek | Vrstva OSI | Pracuje s | Rozděluje kolizní doménu | Rozděluje broadcastovou doménu |
|---|---|---|---|---|
| **Repeater** | 1 | bity, signál | ne | ne |
| **Hub** | 1 | bity | ne | ne |
| **Bridge** | 2 | rámce, MAC | ano | ne |
| **Switch (L2)** | 2 | rámce, MAC | **ano (každý port)** | ne (bez VLAN) |
| **Router** | 3 | pakety, IP | ano | **ano (každé rozhraní)** |
| **L3 switch** | 2 + 3 | rámce i pakety | ano | ano (VLAN, SVI) |
| **Firewall** | 3–7 | pakety, spojení, aplikace | ano | ano |
| **Access point** | 1–2 | rámce 802.11 ↔ 802.3 | – | ne |

## Prvky 1. vrstvy
- **Repeater (opakovač)** – signál po cestě slábne a deformuje se; repeater ho přijme, obnoví do původního tvaru a vyšle dál → prodlužuje dosah segmentu. Neví nic o adresách, pracuje jen se signálem.
- **Hub (rozbočovač)** – víceportový repeater; co přijde na jeden port, pošle na **všechny ostatní**. Half-duplex, kolize, žádné zabezpečení. Dnes **nahrazen switchem**.
- **Media converter** – převod metalika ↔ optika (např. když je potřeba vést spoj delší než 100 m)

Proč hub nahradil switch – příklad: na 8portovém hubu 100 Mb/s si všech 8 počítačů dělí jedinou kapacitu 100 Mb/s v half-duplexu a vzájemně kolidují. Na switchi má každý port vlastních 100 Mb/s oběma směry současně a data jdou jen tam, kam patří. Navíc na hubu může kdokoli odposlouchávat provoz ostatních.

## Bridge (most)
- Spojuje dva segmenty, učí se MAC adresy a filtruje rámce
- Předchůdce switche (switch = víceportový bridge s hardwarovým přepínáním – rámce zpracovávají specializované čipy **ASIC**, ne procesor, proto je přepínání velmi rychlé)

## Switch (přepínač)
![Switche a patch panely v 19" rozvaděči](img/pss/14-switche.jpg)
: Typické zapojení v racku: nahoře jsou tři **patch panely**, do kterých je zezadu napevno zakončená kabeláž z místností. Mezi switchi je kabelový organizér. Šedé patch kabely vedou z patch panelu do portů switchů, delší kabely jsou stočené do smyček. Úplně dole je router Cisco řady 800. Díky tomu se zařízení dá přepojit bez zásahu do pevné kabeláže.

- Pracuje s **MAC adresami** – vede **tabulku MAC adres (CAM** – *Content Addressable Memory*, rychlá paměť, ve které se hledá podle obsahu): MAC ↔ port ↔ VLAN
- **Učení** podle zdrojové MAC, **předávání** podle cílové MAC; neznámá cílová MAC nebo broadcast → **flooding** na všechny porty ve VLAN
- **Full-duplex**, každý port je vlastní kolizní doména
- Metody přepínání: **store-and-forward** (přijme celý rámec, zkontroluje FCS a teprve pak ho pošle dál – chybné rámce zahodí, dnes nejběžnější), **cut-through** (začne posílat, jakmile přečte cílovou MAC – nejnižší latence, ale propouští i poškozené rámce), **fragment-free** (počká na prvních 64 B, kde se projevují kolize)
- Typy:
  - **Nespravovaný** – bez konfigurace, domácnost
  - **Spravovaný (managed)** – lze nastavovat: VLAN (rozdělení na virtuální sítě), STP (ochrana proti smyčkám), port security (omezení zařízení na portu), SNMP (monitoring), QoS (priorita provozu)
  - **L3 switch** – navíc směrování mezi VLAN
  - **PoE switch** – napájí AP, IP telefony, kamery
  - Podle umístění: **přístupový (access)**, **distribuční**, **páteřní (core)**
- Podrobně viz PSS 19

### Jak switch předává rámec – příklad
1. PC A (MAC AAAA, port 1) posílá rámec PC B (MAC BBBB). Switch si zapíše: **AAAA → port 1**.
2. Adresu BBBB v tabulce ještě nemá → rámec pošle na všechny porty kromě portu 1 (**flooding**).
3. PC B odpoví, switch si zapíše **BBBB → port 5**.
4. Další rámce mezi A a B už jdou **jen mezi porty 1 a 5**, ostatní porty je nevidí.
5. Záznamy, které se nepoužívají, po **5 minutách** (aging time) z tabulky zmizí.

## Router (směrovač)
- 3. vrstva, propojuje **různé sítě**, rozhoduje podle **IP adresy** a směrovací tabulky
- Odděluje broadcastové domény, provádí **NAT, ACL, DHCP, VPN**
- Podrobně viz PSS 11

## Bezdrátový přístupový bod (AP)
- Připojuje bezdrátové klienty do kabelové sítě (**bridge mezi 802.11 a 802.3**)
- Samostatný (autonomní) nebo řízený **kontrolérem (WLC)** / cloudem
- Režimy: AP, klient, **bridge (point-to-point)** – bezdrátové propojení dvou budov, **repeater** – opakuje signál dál (za cenu poloviční rychlosti), **mesh** – AP se propojí mezi sebou
- Napájení obvykle **PoE**

- Domácí **Wi-Fi router** = router + switch + AP + DHCP + NAT + firewall v jedné krabičce. Ve firmách se tyto funkce oddělují do samostatných zařízení kvůli výkonu, spolehlivosti a správě.

## Další aktivní prvky
- **Firewall** – filtrace provozu podle pravidel (PSS 16); **UTM / NGFW** (*Unified Threat Management / Next-Generation Firewall*) – firewall, který navíc rozpozná aplikace, kontroluje viry a blokuje útoky
- **Modem** (modulátor–demodulátor) – převod digitálních dat na signál pro dané médium a zpět (DSL, kabelový modem); **ONT** u optiky převádí světlo na Ethernet
- **Síťová karta (NIC** – *Network Interface Card*) – rozhraní počítače k síti, má MAC adresu; dnes většinou součást základní desky
- **Wireless LAN Controller (WLC)** – centrální správa desítek až stovek AP (kanály, výkon, roaming, SSID)
- **Load balancer** – rozkládání zátěže mezi více serverů se stejnou službou (např. velký e-shop)
- **IDS / IPS** (*Intrusion Detection / Prevention System*) – sleduje provoz a hledá známé vzory útoků; IDS jen upozorní, IPS útok rovnou zablokuje
- **VPN koncentrátor** (ukončuje šifrované tunely vzdálených uživatelů a poboček), **proxy server** (prostředník, který vyřizuje požadavky klientů do internetu a může je filtrovat)
- **IP telefon, IP kamera** – koncová zařízení často napájená přes PoE

### Moduly SFP
**SFP** (*Small Form-factor Pluggable*) je malý výměnný modul. Switche a routery mají často sloty **SFP** (1 Gb/s), **SFP+** (10 Gb/s), **SFP28** (25 Gb/s) nebo **QSFP** (40/100 Gb/s). Do slotu se zasune **transceiver** podle potřeby – optický multimode, singlemode, nebo metalický RJ-45, případně **DAC kabel** (měděný kabel s napevno připojenými moduly na krátké vzdálenosti v racku). Jedno zařízení tak lze připojit k různým médiím.

## Redundance a vysoká dostupnost aktivních prvků
Výpadek jednoho aktivního prvku nesmí zastavit celou síť. Používají se tato řešení:
- **Stohování (stacking)** – několik switchů se propojí speciálním kabelem a chová se jako **jedno zařízení** s jednou konfigurací. Při výpadku jednoho člena ostatní běží dál.
- **Redundantní zdroje** – dva napájecí zdroje, každý z jiného okruhu nebo z **UPS** (záložní zdroj s bateriemi, který při výpadku proudu napájí zařízení několik minut).
- **Redundantní linky** – dvě cesty mezi switchi, smyčky hlídá **STP** (PSS 20), nebo se linky spojí do **EtherChannelu** (PSS 22).
- **Redundance brány** – dva routery nebo L3 switche s **HSRP/VRRP** (virtuální výchozí brána).
- **Clustery firewallů** – dva firewally v režimu active/passive.

### PoE budget – příklad výpočtu
PoE switch má celkový výkon, který může rozdělit mezi porty (**PoE budget**), např. 370 W.
| Zařízení | Počet | Odběr | Celkem |
|---|---|---|---|
| Wi-Fi 6 AP (802.3at) | 6 | 25 W | 150 W |
| IP kamera | 8 | 10 W | 80 W |
| IP telefon | 12 | 6 W | 72 W |
| **Součet** | | | **302 W** |

Rozpočet 370 W stačí s rezervou. Kdybychom přidali další AP, mohl by budget dojít a switch by některá zařízení přestal napájet – proto se PoE switch volí vždy s rezervou.

## Hierarchický model sítě (Cisco)
![Hierarchický model sítě: páteřní, distribuční a přístupová vrstva](img/pss/14-hierarchie.svg)
: Třívrstvý model se čte zdola nahoru. **Přístupová vrstva** připojuje koncová zařízení a řeší VLAN, PoE a port security. **Distribuční vrstva** spojuje přístupové switche, směruje mezi VLAN a uplatňuje pravidla (ACL, QoS). **Páteřní vrstva** jen co nejrychleji propojuje distribuční bloky a musí být redundantní. V menších sítích se páteřní a distribuční vrstva slučují (collapsed core).

| Vrstva | Úkol | Prvky |
|---|---|---|
| **Core (páteřní)** | rychlé propojení distribučních bloků, redundance | výkonné L3 switche |
| **Distribuční** | směrování mezi VLAN, politiky, ACL | L3 switche |
| **Přístupová (access)** | připojení koncových zařízení, PoE, port security | L2 switche, AP |

U menších sítí se core a distribuce slučují (**collapsed core**).

Výhody hierarchického modelu: **škálovatelnost** (přidám další přístupový switch), **redundance** (každý přístupový switch má dvě cesty do distribuce), **výkon**, snadnější **správa a hledání chyb** (každá vrstva má jasnou funkci), bezpečnostní politiky na jednom místě.

## Parametry při výběru aktivního prvku
- Počet a typ portů (1G / 10G, **SFP/SFP+** sloty pro optiku)
- **Propustnost (switching capacity)**, přepínání rychlostí linky (wire-speed)
- Podpora funkcí (VLAN, STP, LACP, QoS, L3, PoE a **PoE budget**)
- Správa (CLI, web, SNMP, cloud), redundance napájení, montáž do racku

### Správa aktivních prvků
- **Konzolový port** (RJ-45 nebo USB) – první nastavení, obnova hesla
- **SSH** (šifrované vzdálené připojení k příkazové řádce; ne Telnet, který posílá i heslo jako čitelný text), **webové rozhraní (HTTPS)**, **SNMP** pro monitoring (zatížení portů, teplota, výpadky), **syslog** pro posílání logů na centrální server, **NTP** pro přesný čas (aby šly logy z více zařízení porovnat)
- Centrální správa: kontrolér, cloud (Meraki, UniFi, Omada), automatizace (Ansible – nástroj, který podle připravených skriptů nastaví desítky zařízení najednou)
- Zálohování konfigurací, aktualizace firmwaru, správa hesel, oddělená **management VLAN** (správa zařízení je dostupná jen ze zvláštní sítě pro správce)

### Výrobci a životní cyklus
- **Podniková třída:** Cisco, HPE Aruba, Juniper, Fortinet (firewally), Extreme Networks.
- **SMB a menší sítě:** MikroTik, Ubiquiti (UniFi), TP-Link Omada, Zyxel.
- Výrobce u každého zařízení vyhlašuje **End of Sale** a **End of Life (EoL)** – po konci podpory nevycházejí bezpečnostní aktualizace a zařízení je třeba vyměnit.
- Firmy kupují k zařízením **servisní podporu** (výměna do druhého dne, přístup k aktualizacím).
- Při plánování se počítá i se **spotřebou energie, chlazením a hlučností** (switch v kanceláři nesmí mít hlučné ventilátory).

### Bezpečnost aktivních prvků
- Změnit výchozí hesla, vypnout nepoužívané služby (Telnet, HTTP), používat SSH a HTTPS.
- Přístup ke správě jen z **management VLAN** nebo přes ACL.
- Pravidelně **aktualizovat firmware** a zálohovat konfiguraci.
- Fyzicky zabezpečit rozvaděče (zamčený rack, serverovna s omezeným přístupem), protože kdo má fyzický přístup ke konzoli, může zařízení resetovat.

## Příklad – prvky v síti střední školy
| Místo | Prvek | Úkol |
|---|---|---|
| Vstup od ISP | ONT / modem | ukončení přípojky |
| Hranice sítě | **firewall (NGFW)** | NAT, VPN, filtrování, IPS |
| Serverovna | **L3 core switch** | směrování mezi VLAN, propojení patrů |
| Patra | **přístupové PoE switche** | připojení PC, napájení AP a telefonů |
| Učebny, chodby | **AP** řízené kontrolérem | Wi-Fi pro žáky, učitele a hosty |
| Servery | síťové karty 10 Gb/s | rychlé připojení serverů |
`
    },
    {
      n: 15,
      title: "Pasivní prvky sítí",
      body: `
> **Shrnutí:** **Pasivní prvky** jsou části sítě, které nepotřebují napájení a se signálem nijak nepracují – jen ho vedou nebo propojují. Patří sem **kabely, konektory, zásuvky, patch panely, rozvaděče, optické rozvaděče, lišty a žlaby**. Tvoří fyzickou infrastrukturu, na které běží aktivní prvky.

## Rozdělení
| Skupina | Příklady |
|---|---|
| **Kabely** | kroucená dvojlinka (UTP/FTP), optické kabely, koax |
| **Konektory** | RJ-45, LC, SC, ST, MTP/MPO, F-konektor |
| **Zakončení** | datové zásuvky, keystone moduly, patch panely, optické vany |
| **Propojení** | patch kabely, optické patchcordy, pigtaily, spojky |
| **Uložení** | rozvaděče (racky), vyvazovací panely, žlaby, lišty, trubky, kabelové lávky |
| **Ostatní** | uzemnění, štítky a značení, záslepky |

Pasivní prvky jsou **dlouhodobá investice** – kabeláž ve zdech má vydržet 15–25 let, zatímco aktivní prvky se mění každých 5–10 let. Proto se kabeláž navrhuje s rezervou (vyšší kategorie, víc zásuvek, víc vláken), protože dodatečná výměna kabelů ve zdech je velmi drahá. Kvalita pasivní části přímo ovlivňuje rychlost a spolehlivost celé sítě – ani nejlepší switch nepomůže na špatně zakončeném kabelu.

## Metalické kabely – kroucená dvojlinka
![Kabel UTP zakončený konektorem RJ-45](img/pss/15-utp.jpg)
: Modrý kabel UTP nakrimpovaný do průhledného konektoru RJ-45. Uvnitř konektoru je vidět osm barevných vodičů ze čtyř kroucených párů, srovnaných podle normy a dotlačených až ke kontaktům. Plášť kabelu má sahat až do konektoru, aby ho západka sevřela a vodiče se nevytrhly. Kabel nemá stínění (Unshielded), proto UTP.

- 4 páry měděných vodičů (Cu), zkroucení snižuje **přeslechy** (signál z jednoho páru se „přelévá“ do sousedního) a vliv vnějšího rušení
- **Drát (solid)** – pevná instalace ve zdech, zařezává se do patch panelu
- **Lanko (stranded)** – ohebné propojovací kabely (patch kabely)
- Plášť: **PVC**, nebo **LSOH/LS0H** (*Low Smoke Zero Halogen* – při hoření málo kouří a neuvolňuje jedovaté halogenové plyny, povinné např. ve školách a nemocnicích); požadovanou třídu reakce na oheň podle evropského nařízení **CPR** (Eca, Dca, Cca… – čím blíž začátku abecedy, tím lepší) určuje požární řešení stavby

### Stínění
Označení se čte **celek/páry**: U = bez stínění (*unshielded*), F = fólie (*foil*), S = oplet z drátků (*screen*), TP = kroucené páry.

| Označení | Stínění celku | Stínění párů |
|---|---|---|
| **U/UTP** | ne | ne |
| **F/UTP (FTP)** | fólie | ne |
| **U/FTP** | ne | fólie každého páru |
| **S/FTP** | oplet | fólie každého páru |
| SF/UTP | fólie + oplet | ne |

Stíněný kabel musí být **uzemněn** na straně rozvaděče, jinak stínění nepomáhá a může škodit.

### Kategorie
Kategorie udává, do jaké frekvence kabel spolehlivě přenáší signál – vyšší frekvence = vyšší možná rychlost. Celá trasa (kabel, zásuvky, patch panel) musí mít stejnou kategorii.

| Kategorie | Šířka pásma | Rychlost |
|---|---|---|
| Cat5e | 100 MHz | 1 Gb/s |
| **Cat6** | 250 MHz | 1 Gb/s (10 Gb/s do ~55 m) |
| **Cat6a** | 500 MHz | **10 Gb/s do 100 m** |
| Cat7 / 7a | 600 / 1000 MHz | 10 Gb/s, jiné konektory (GG45, TERA) |
| **Cat8** | 2000 MHz | 25 / 40 Gb/s do 30 m (datová centra) |

### Proč je dvojlinka kroucená
Signál se v páru posílá **diferenciálně** – po jednom vodiči kladný, po druhém opačný. Vnější rušení se indukuje do obou vodičů stejně a přijímač ho odečte. Zkroucení zajistí, že oba vodiče jsou rušení vystaveny rovnoměrně, a omezuje **přeslech** mezi páry. Každý pár má jinou hustotu zkroucení, aby se páry navzájem neovlivňovaly. U konektorů proto páry rozplétáme co nejméně.

## Koaxiální kabel
Střední vodič, dielektrikum (izolant, který drží vodič přesně uprostřed), stínění (oplet + fólie), plášť. Impedance **75 Ω** (TV, kabelový internet, konektor F) nebo 50 Ω (antény, historický Ethernet).

## Optické kabely
![Optický propojovací kabel singlemode s konektory SC duplex](img/pss/15-optika.jpg)
: Žlutá barva pláště značí **singlemode** vlákno (multimode bývá oranžové nebo tyrkysové). Na koncích jsou modré konektory **SC** ve dvojici (duplex) – jedno vlákno pro vysílání, druhé pro příjem. Modrá barva konektoru znamená broušení UPC. Kabel je ještě v obalu se štítkem výrobce.

- **Jádro** a **plášť** ze skla, ochranná vrstva (buffer), kevlarová výztuž (aby kabel vydržel tah), vnější plášť
- Princip: světlo se šíří jádrem a na rozhraní s pláštěm se díky jinému indexu lomu **úplně odráží** zpět – jako by jádro bylo zrcadlová trubka. Data se přenášejí záblesky laseru nebo LED.
- **Singlemode** má tak tenké jádro, že se světlo šíří jen jednou cestou (videm) → minimální zkreslení, obrovský dosah. **Multimode** má širší jádro, světlo se odráží více cestami, které mají různou délku → signál se rozmazává, dosah je kratší, ale vysílače jsou levnější.
- **Singlemode (OS2)** – jádro 9 µm, žlutý plášť, desítky km
- **Multimode** – jádro 50 µm: **OM3** (aqua), **OM4** (aqua/fialová), OM5, OM2; starší OM1 má jádro 62,5 µm (OM1/OM2 oranžová). Vyšší číslo OM = lepší vlákno, větší dosah při vysokých rychlostech.
- Kabely: **vnitřní / venkovní**, **tight buffer** (vlákno má těsnou ochrannou vrstvu, vnitřní rozvody) vs. **loose tube** (vlákna volně v trubičkách plněných gelem, chrání před vodou a teplotou – venkovní trasy), počet vláken (4–144…)
- Spojování: **svařování** (svářečka vlákna přesně srovná a spojí elektrickým obloukem, malý útlum) nebo mechanické spojky
- **Pigtail** – krátké vlákno s konektorem, svaří se ke kabelu v optické vaně

### Optické konektory
| Konektor | Vlastnosti |
|---|---|
| **LC** | malý, západka, nejběžnější (SFP moduly) |
| **SC** | čtvercový, zacvaknutí, starší rozvody, PON |
| **ST** | bajonet, historický |
| **MTP/MPO** | více vláken v jednom konektoru (12, 24) – 40/100G |
| Leštění **UPC** (modrý, rovný výbrus) a **APC** (zelený, šikmý výbrus 8° – odražené světlo se nevrací do vysílače, používá se v PON a kabelové TV) – nesmí se kombinovat, jinak vzniká velký útlum |

### Útlum a měření optiky
- **Útlum** = zeslabení signálu; udává se v decibelech (**dB**), kde 3 dB znamená ztrátu poloviny výkonu. Útlum vlákna se udává v **dB/km** (singlemode cca 0,35 dB/km na vlnové délce 1310 nm, multimode cca 3 dB/km na 850 nm).
- Další útlum přidává každý **konektor** (asi 0,3–0,5 dB), **svár** (asi 0,1 dB) a **splitter**.
- Optické trase se počítá **útlumový rozpočet** – součet útlumů musí být menší, než zvládne vysílač a přijímač.
- Měří se **optickým power metrem** se zdrojem světla (změří celkový útlum) a **OTDR** (optický reflektometr – vyšle do vlákna puls a z odrazů určí, v jaké vzdálenosti je zlom nebo špatný svár).
- Konektory musí být **čisté** – prach na čele konektoru je nejčastější příčina problémů. Do optiky s laserem se **nikdy nedíváme** (neviditelné infračervené světlo poškozuje zrak).

## Konektory a zásuvky pro metaliku
- **RJ-45 (8P8C)** – zapojení podle **T568A / T568B**
- Konektory pro drát a pro lanko, stíněné verze
- **Keystone** moduly – zacvaknou se do zásuvky nebo patch panelu
- Zásuvky na omítku, pod omítku, do parapetních žlabů, podlahové krabice

### Zapojení konektoru RJ-45
| Pin | **T568A** | **T568B** |
|---|---|---|
| 1 | bílá-zelená | bílá-oranžová |
| 2 | zelená | oranžová |
| 3 | bílá-oranžová | bílá-zelená |
| 4 | modrá | modrá |
| 5 | bílá-modrá | bílá-modrá |
| 6 | oranžová | zelená |
| 7 | bílá-hnědá | bílá-hnědá |
| 8 | hnědá | hnědá |

- **Přímý (straight) kabel** – oba konce stejně (B–B nebo A–A), propojení PC ↔ switch.
- **Křížený (crossover) kabel** – jeden konec A, druhý B, dříve pro PC ↔ PC a switch ↔ switch. Dnes ho díky funkci **Auto MDI-X** (port sám prohodí páry) téměř nepotřebujeme.
- V celé budově se má používat **jedno zapojení** (T568A nebo T568B, norma připouští obě) – důležité je, aby bylo jednotné a zdokumentované.

### Nářadí a postup práce
| Nástroj | Použití |
|---|---|
| **Krimpovací kleště** | nalisování konektoru RJ-45 na kabel |
| **Zařezávací nástroj (LSA/110)** | připojení drátu do patch panelu nebo keystone |
| **Odizolovací nástroj** | sejmutí pláště bez poškození párů |
| **Tester kabelů** | kontrola zapojení (přerušení, prohozené páry, zkrat) |
| **Certifikační měřič** (Fluke) | ověření parametrů kategorie (útlum, přeslech, délka) |
| **Svářečka optiky, štípačka** | spojování optických vláken |

Postup při zakončení zásuvky: odizolovat jen nezbytně dlouhý úsek pláště, páry rozplétat co nejméně (max. asi 13 mm), vodiče zařezat podle barevného značení zvoleného zapojení, ukotvit kabel a nakonec trasu **otestovat**.

## Rozvaděč (rack)
- Standard **19"** (palců – šířka montovaných zařízení, asi 48 cm), výška v jednotkách **U** (1U = 1,75" = 44,45 mm), např. 42U; běžný switch má výšku 1U
- **Stojanový** (serverovna) vs. **nástěnný** (menší pobočky)
- Hloubka 600–1200 mm, perforované dveře, zámek
- Vybavení: **patch panely** (24/48 portů), **vyvazovací panely** (vedou a drží patch kabely v pořádku), police, **PDU** (rozvodná lišta), ventilační jednotka, UPS
- Uzemnění rozvaděče a stínění

### Uspořádání rozvaděče – příklad (42U)
1. nahoře **optická vana** a patch panely s příchozími kabely
2. pod každým patch panelem **switch** a vyvazovací panel – krátké patch kabely (0,5 m)
3. uprostřed **servery** a disková pole
4. dole **UPS** (je těžká) a **PDU** po stranách
5. chlazení: studený vzduch zepředu, teplý dozadu, nevyužité pozice zakryté záslepkami

## Patch panel
- Zakončení pevné horizontální kabeláže (kabelů vedoucích ve zdech k zásuvkám) v rozvaděči (zařezávací **LSA / 110** konektory)
- Porty se propojují se switchem krátkými **patch kabely**
- Číslování odpovídá zásuvkám v kancelářích → **dokumentace**

## Kabelové trasy
Parapetní žlaby, lišty, trubky pod omítkou, kabelové lávky a žlaby v podhledu, zdvojené podlahy. Datové kabely se vedou **odděleně od silových rozvodů** (rušení), dodržuje se **minimální poloměr ohybu** (zhruba 4–8násobek průměru kabelu; ostrý ohyb deformuje páry nebo láme optické vlákno).

- **Uzemnění a pospojování** (propojení kovových částí, aby měly stejné napětí) – rozvaděče a stíněné systémy se připojují k uzemnění budovy, jinak hrozí rozdíly potenciálů a rušení.
- **Protipožární ucpávky** – kabelové prostupy mezi požárními úseky se musí utěsnit, aby se otvorem nešířil oheň a kouř.
- Kabely se nesmí **přiskřípnout, zalomit ani příliš utáhnout** stahovacími páskami (deformace páru zhorší parametry), proto se používají suché zipy.

## Metalika, nebo optika?
| Kritérium | **Metalika (Cat6a)** | **Optika** |
|---|---|---|
| Dosah | 100 m | stovky metrů (MM) až desítky km (SM) |
| Rychlost | do 10 Gb/s | 10–400 Gb/s a víc |
| Odolnost proti rušení | omezená | **úplná** (světlo neruší elektromagnetické pole) |
| Galvanické oddělení | ne | **ano** (vhodné mezi budovami – ochrana před přepětím) |
| Napájení PoE | **ano** | ne |
| Cena koncových prvků | nízká | vyšší (SFP moduly) |
| Instalace | jednoduchá | odborná (sváření, čistota) |

V praxi se kombinují: **optika** pro páteř mezi rozvaděči a budovami, **metalika** pro připojení koncových zařízení v kancelářích.

## Normy a značení
- Kabeláž se navrhuje podle norem **ČSN EN 50173** (struktura), **ISO/IEC 11801** a **TIA-568** (zapojení, kategorie).
- Každý kabel, zásuvka i port patch panelu má **jedinečné označení** (např. 2.14 = 2. patro, zásuvka 14) a stejné označení je v dokumentaci.
- Výrobci dávají na certifikovanou kabeláž **systémovou záruku** až 25 let, pokud jsou všechny komponenty od jednoho výrobce a trasy změřené.

## Aktivní vs. pasivní prvky
| | **Pasivní** | **Aktivní** |
|---|---|---|
| Napájení | nepotřebují | potřebují |
| Práce se signálem | jen vedou | zesilují, přepínají, směrují |
| Životnost | 15–25 let | 5–10 let |
| Příklady | kabel, patch panel, zásuvka | switch, router, AP |

## Kvalita a chyby pasivní části
| Problém | Projev | Řešení |
|---|---|---|
| Špatně zakončený konektor | spojení naskočí jen na 100 Mb/s nebo vypadává | přeměřit, znovu zakončit |
| Překročená délka (přes 100 m) | chyby, nízká rychlost | rozdělit trasu aktivním prvkem, optika |
| Kabel u silového vedení | rušení, CRC chyby | přeložit, stíněný kabel |
| Smíchané kategorie | trasa splní jen nejnižší kategorii | jednotný systém jednoho výrobce |
| Znečištěný optický konektor | vysoký útlum, výpadky | čištění, kontrola mikroskopem |
| Chybějící dokumentace | nelze najít, kam kabel vede | značení a dokumentace |
`
    },
    {
      n: 16,
      title: "Firewall - princip, druhy, diagnostika sítě",
      body: `
> **Shrnutí:** **Firewall** je zařízení nebo software, který odděluje sítě s různou úrovní důvěry a podle **pravidel** propouští nebo blokuje provoz. Firewally se liší tím, jak hluboko paket zkoumají – od jednoduchého **paketového filtru** přes **stavový firewall** po **NGFW** s kontrolou aplikací. Funkčnost sítě a firewallu se ověřuje diagnostickými nástroji (ping, traceroute, nmap, Wireshark, logy).

## Proč firewall potřebujeme
> **Analogie:** firewall je jako vrátnice firmy. Vrátný má seznam pravidel (kdo smí dovnitř, kam a kdy), kontroluje každého příchozího i odcházejícího a nepovolané nepustí. Stavový firewall si navíc pamatuje, kdo odešel ven, a pustí ho zpátky.

- Síť připojená k internetu je neustále **skenována** a napadána automatickými nástroji (hledání otevřených portů, zkoušení hesel, zneužití zranitelností).
- Firewall vytváří **hranici** mezi sítěmi s různou důvěrou a povolí jen provoz, který odpovídá bezpečnostní politice.
- Chrání i **zevnitř ven** – zabrání malwaru (škodlivému programu) v komunikaci s řídicím serverem útočníka, zaměstnancům v přístupu na nebezpečné weby a únikům dat.
- Firewall je jen **jedna vrstva** ochrany (**defense in depth** – ochrana do hloubky, více vrstev za sebou jako hradby hradu) – nechrání před phishingem, slabými hesly ani útokem povoleným portem; doplňuje ho antivirus, aktualizace, zálohy a školení uživatelů.

### Vývoj firewallů
1. **Konec 80. let** – první **paketové filtry** na routerech (ACL), posuzovaly jen hlavičky paketů.
2. **90. léta** – **stavové firewally** (Check Point FireWall-1) a aplikační proxy.
3. **2000+** – **UTM** zařízení (*Unified Threat Management*), která spojila firewall, VPN, antivirus a filtrování webu.
4. **Kolem 2010** – **NGFW** (*Next-Generation Firewall*) rozpoznává aplikace (nejen porty), uživatele a umí dešifrovat TLS (šifrování HTTPS).
5. **Dnes** – cloudové firewally, **Zero Trust** (nedůvěřovat nikomu ani uvnitř sítě, ověřovat každý přístup) a **mikrosegmentace** v datových centrech (pravidla až mezi jednotlivými servery, ne jen mezi sítěmi).

Důvod vývoje: aplikace přestaly mít jednoznačné porty (vše běží přes **HTTPS 443**), takže filtr jen podle portu už nestačí.

## Princip
- Pro každý paket se postupně procházejí **pravidla (ACL, policy)** shora dolů, použije se **první vyhovující** – proto záleží na pořadí pravidel
- Kritéria pravidla: **zdrojová a cílová IP**, **protokol** (TCP/UDP/ICMP), **zdrojový a cílový port**, rozhraní/zóna, směr, čas, uživatel, aplikace
- Akce: **allow / permit** (povolit), **deny / drop** (tiše zahodit – odesílatel neví, co se stalo), **reject** (zahodit a oznámit odesílateli), log (zapsat do záznamu)
- Na konci je **implicitní zákaz (implicit deny)** – co není povoleno, je zakázáno
- Zásada: **default deny** a povolit jen nezbytné (**princip nejmenších oprávnění**)

### Příklad pravidel
| # | Zdroj | Cíl | Služba | Akce |
|---|---|---|---|---|
| 1 | LAN 192.168.1.0/24 | any | HTTP, HTTPS, DNS | povolit |
| 2 | any | webserver v DMZ | TCP 443 | povolit |
| 3 | admin PC | servery | SSH 22 | povolit |
| 4 | any | any | any | **zakázat + log** |

## Zóny
![Síť s DMZ oddělenou firewallem od vnitřní sítě i internetu](img/pss/16-dmz.svg)
: Uprostřed je firewall (zelený server), ke kterému vedou tři sítě: vlevo **Intranet (LAN)** s vnitřními počítači, vpravo **DMZ** s veřejnými servery (WWW, SMTP, DNS) a dole **Router (WAN)** do internetu. Z internetu je povolený přístup jen do DMZ. Kdyby útočník ovládl server v DMZ, firewall ho stále oddělí od vnitřní sítě.

- **Vnitřní síť (LAN, trusted)** – nejvyšší důvěra
- **Vnější síť (WAN, internet, untrusted)**
- **DMZ (demilitarizovaná zóna)** – „nárazníkové pásmo“ pro servery přístupné z internetu (web, mail); z DMZ nesmí být volný přístup do LAN
- Další segmenty: síť pro hosty, IoT, správa (management)

Typický provoz mezi zónami:
| Ze zóny → do zóny | Pravidlo |
|---|---|
| LAN → internet | povoleno (web, e-mail, DNS), případně filtrování obsahu |
| internet → DMZ | jen konkrétní služby (443 na webserver, 25 na mail) |
| internet → LAN | **zakázáno** (kromě odpovědí na spojení zevnitř) |
| DMZ → LAN | zakázáno, výjimky jen pro nutné služby (např. databáze) |
| LAN → DMZ | jen potřebné služby (web, mail); správa serverů (SSH/RDP) jen z management sítě |
| hosté → LAN | zakázáno, jen internet |

Když útočník ovládne server v DMZ, firewall mu stále brání v přístupu do vnitřní sítě.

## Druhy firewallů podle principu
| Typ | Vrstva | Princip | Vlastnosti |
|---|---|---|---|
| **Paketový filtr (stateless)** | 3–4 | každý paket posuzuje samostatně podle hlavičky | rychlý, jednoduchý, nezná souvislosti; např. ACL na routeru |
| **Stavový (stateful inspection)** | 3–4 | sleduje **stav spojení** v tabulce; odpovědi na povolená spojení pustí automaticky | dnešní standard, bezpečnější |
| **Aplikační brána (proxy)** | 7 | firewall se spojí s cílem za klienta, rozumí protokolu | detailní kontrola, pomalejší |
| **NGFW (next-generation)** | 3–7 | stavový + **DPI** (*Deep Packet Inspection* – kontroluje i obsah paketů, nejen hlavičky), rozpoznání aplikací, IPS, uživatelé, TLS inspekce | moderní firemní řešení |
| **WAF** (*Web Application Firewall*) | 7 | chrání webové aplikace před útoky vloženými do formulářů a adres (SQL injection – podvržený příkaz do databáze, XSS – podvržený skript do stránky) | před webovým serverem |

**UTM** (Unified Threat Management) – jedno zařízení s firewallem, VPN, IPS, antivirem, filtrováním webu (menší firmy).

### Stavový firewall – jak funguje
1. PC 192.168.1.10 otevře spojení na web 1.2.3.4:443 – pravidlo „LAN → internet HTTPS“ ho povolí.
2. Firewall zapíše spojení do **tabulky stavů** (zdroj, cíl, porty, stav TCP).
3. Odpověď ze serveru 1.2.3.4:443 → 192.168.1.10 firewall **pustí automaticky**, protože patří k existujícímu spojení.
4. Paket, který se zvenku tváří jako odpověď, ale v tabulce k němu není spojení, **zahodí**.
U bezstavového filtru by bylo nutné ručně povolit všechny příchozí pakety z portu 443, což je méně bezpečné.

## Druhy podle umístění a formy
- **Síťový (hardwarový) firewall** – chrání celou síť (FortiGate, Palo Alto, Cisco ASA/Firepower, pfSense, MikroTik)
- **Osobní / hostitelský (software)** – na počítači: **Windows Defender Firewall**, Linux **iptables / nftables**, **ufw**, firewalld
- **Cloudový** – security groups v AWS/Azure (pravidla přímo u virtuálních serverů), FWaaS (*Firewall as a Service* – firewall jako služba v cloudu)
- **Virtuální** – jako VM v datovém centru

- Síťový firewall chrání **celou síť na hranici**, ale nevidí provoz mezi počítači uvnitř stejné sítě. Osobní firewall chrání **konkrétní počítač** i uvnitř sítě (např. notebook ve veřejné Wi-Fi). V praxi se používají **oba**.
- Ve Windows má firewall profily **Doména / Soukromá / Veřejná** síť s různou přísností.

## Související funkce
- **NAT/PAT** (překlad adres) a **port forwarding** – zpřístupnění vnitřního serveru zvenku
- **VPN** – šifrovaný tunel přes internet: site-to-site (propojení poboček, IPsec) a vzdálený přístup (zaměstnanec z domova, SSL VPN)
- **IDS / IPS** – detekce / blokování útoků podle **signatur** (známých vzorů útoků, podobně jako antivirus) a **anomálií** (neobvyklého chování)
- Filtrování webu podle kategorií (hazard, malware…), **geoblokace** (blokování provozu z určitých zemí), ochrana před DoS (zahlcení služby obrovským množstvím požadavků)
- **Logování a reporty**

### Je NAT firewall?
**Ne**, i když se tak často chová. NAT překládá adresy kvůli nedostatku IPv4 a vedlejším efektem je, že zvenku nelze navázat spojení na vnitřní počítač bez port forwardingu. Nemá ale pravidla, nekontroluje obsah, neloguje útoky a v IPv6 (kde NAT není) by tato „ochrana“ zmizela. Proto vždy potřebujeme skutečný **stavový firewall**.

### Port forwarding – příklad
Firma má kameru nebo webový server na adrese **192.168.1.20** a chce ho zpřístupnit z internetu:
- na firewallu se nastaví **DNAT** (*Destination NAT* – přepis cílové adresy): veřejná adresa 203.0.113.5, port **443** → 192.168.1.20:443,
- zároveň se vytvoří **pravidlo**, které tento provoz povolí, ideálně jen z určitých adres,
- lepší řešení je server umístit do **DMZ** nebo přístup řešit přes **VPN**, aby nebyl vystaven celému internetu.

### Proti čemu firewall chrání a proti čemu ne
| Chrání | Nechrání (nebo jen částečně) |
|---|---|
| skenování portů a přístup k nepovoleným službám | phishing a sociální inženýrství |
| přímé útoky zvenku na vnitřní počítače | útok přes povolenou službu (zranitelný web) – pomůže až WAF/IPS |
| komunikace malwaru ven (při filtrování odchozího provozu) | infikovaný USB disk nebo notebook uvnitř sítě |
| šíření útoku mezi segmenty (LAN, DMZ, hosté) | slabá hesla, nezáplatované systémy |
| | šifrovaný provoz, pokud nedělá TLS inspekci |

## Příklady konfigurace
Cisco – rozšířený ACL (povolí HTTPS a DNS z LAN, zbytek zakáže a zaloguje). Zápis 0.0.0.255 je **wildcard maska** (obrácená maska, odpovídá /24), \`eq 443\` znamená „port rovná se 443“, \`in\` = kontrola paketů vstupujících do rozhraní:
~~~cisco
access-list 110 permit tcp 192.168.1.0 0.0.0.255 any eq 443
access-list 110 permit udp 192.168.1.0 0.0.0.255 any eq 53
access-list 110 deny ip any any log
interface g0/0
 ip access-group 110 in
~~~

Linux – ufw (*Uncomplicated Firewall*, zjednodušené ovládání linuxového firewallu); zakáže vše příchozí kromě SSH a HTTPS:
~~~bash
ufw default deny incoming
ufw allow 22/tcp
ufw allow 443/tcp
ufw enable
~~~

## Diagnostika sítě a firewallu
| Nástroj | K čemu |
|---|---|
| **ping** | dostupnost hosta – pozor, ICMP bývá na firewallu blokované |
| **tracert / traceroute** | na kterém hopu se provoz zastaví |
| **Test-NetConnection -Port** (PowerShell), **telnet**, **nc -zv** (Linux) | je konkrétní port dostupný přes firewall? |
| **nmap** | sken otevřených portů a služeb (z pohledu útočníka) |
| **netstat / ss** | které služby naslouchají na serveru |
| **Wireshark / tcpdump** | zachycení a rozbor paketů (SYN bez odpovědi = filtrováno) |
| **Logy firewallu** | které pravidlo paket zahodilo |
| **show access-lists** | počty shod jednotlivých pravidel ACL (Cisco) |
| **packet-tracer** (ASA), **diagnose debug flow** / Policy Lookup (Fortinet) | simulace a sledování průchodu paketu pravidly |
| **diagnose sniffer packet** (Fortinet), tcpdump | zachytávání paketů |

### Jak číst výsledek skenování nmap
~~~text
PORT     STATE     SERVICE
22/tcp   open      ssh
80/tcp   closed    http
443/tcp  open      https
3389/tcp filtered  ms-wbt-server
~~~
Nmap posílá na porty první paket TCP spojení (SYN) a podle odpovědi pozná stav:
- **open** – služba naslouchá a firewall ji propouští (odpověď SYN/ACK – „ano, spojme se“).
- **closed** – přišla odpověď RST („reset, nechci“): na portu nic neběží (nebo RST poslal firewall s akcí reject).
- **filtered** – nepřišla žádná odpověď nebo přišlo ICMP unreachable, paket **zahodil/odmítl firewall**.

Skenovat se smí jen vlastní síť nebo síť, kde k tomu máme **písemné povolení** – skenování cizích systémů může být trestné.

### Postup při problému „služba nefunguje“
1. Funguje síť obecně? (ping na bránu, DNS)
2. Běží služba a naslouchá? (**ss -tulpn** na Linuxu, **netstat -ano** ve Windows – vypíše porty, na kterých server čeká na spojení)
3. Je port dostupný z klienta? (**Test-NetConnection**)
4. Neblokuje firewall – lokální i síťový? (logy, dočasné povolení)
5. Je správně NAT / port forwarding?

## Zásady správy firewallu
- Pravidla **dokumentovat** a pravidelně revidovat, odstranit nepoužívaná
- Konkrétní pravidla **nad** obecnými
- Omezit přístup ke správě firewallu (jen z management sítě, **MFA** – vícefaktorové ověření, např. heslo + kód z telefonu)
- Zálohovat konfiguraci, aktualizovat firmware a signatury
`
    },
    {
      n: 17,
      title: "HW pro server",
      body: `
> **Shrnutí:** Server je počítač, který nepřetržitě poskytuje služby mnoha klientům. Jeho hardware je proto navržen na **spolehlivost, dostupnost a vzdálenou správu**: ECC paměti, redundantní zdroje, disky v RAID s výměnou za chodu (hot-swap), více procesorů a rychlé síťové karty. Montuje se do **racku** v klimatizované serverovně.

## Server vs. běžné PC
| Vlastnost | **Server** | **PC** |
|---|---|---|
| Provoz | 24/7, roky bez vypnutí | pracovní doba |
| Procesor | Intel **Xeon**, AMD **EPYC**, často **více socketů** | Core / Ryzen, 1 socket |
| Paměť | **ECC Registered (RDIMM)** – s opravou chyb, stovky GB až TB | non-ECC, jednotky až desítky GB |
| Disky | **SAS / NVMe U.2** (serverová rozhraní), hot-swap, RAID řadič | SATA / M.2 |
| Napájení | **redundantní zdroje** (1+1), hot-swap | 1 zdroj |
| Síť | 2–4 porty, **10/25 Gb/s**, SFP+ | 1 port 1 Gb/s |
| Správa | **vzdálená správa (BMC)** nezávislá na OS – server lze zapnout a ovládat přes síť | ne |
| Forma | rack 1U/2U, blade, tower | skříň desktop |

Proč nestačí výkonné PC: server běží **nepřetržitě** a na jeho dostupnosti závisí práce celé firmy. Hodina výpadku e-shopu nebo účetního systému může stát víc než celý server. Serverový hardware proto obsahuje **redundanci** (zdvojené součásti), **kontrolu chyb** (ECC), díly vyměnitelné za chodu (**hot-swap**) a **vzdálenou správu**. Výrobci (Dell, HPE, Lenovo, Supermicro) poskytují dlouhou podporu, servis s výměnou dílu do druhého dne nebo do 4 hodin a certifikace pro serverové systémy.

### Role serverů
Podle služby, kterou poskytují: **souborový, doménový řadič (Active Directory), webový, databázový, poštovní, aplikační, virtualizační (hypervisor), zálohovací, tiskový**. Každá role klade jiné nároky na hardware – databázový server potřebuje hodně RAM a rychlé disky, souborový server kapacitu disků, virtualizační server jádra CPU a RAM.

## Provedení serverů
![Rackové servery v datovém centru](img/pss/17-rack.jpg)
: Otevřený 19" rozvaděč se šesti rackovými servery nad sebou, jde o Dell PowerEdge 2850, každý zabírá 2U. Nahoře je aktivní prvek s LED (nejspíš KVM přepínač). Šachty pro disky vyměnitelné za chodu (hot-swap) jsou schované za perforovaným čelním krytem. Vzadu bývají dva zdroje a síťové porty.

- **Tower** – samostatně stojící, malé firmy, tichý
- **Rack** – do 19" rozvaděče, výška **1U, 2U, 4U**; nejběžnější
- **Blade** – úzké „čepele“ zasunuté do společné skříně (šasi, *chassis*), které sdílejí napájení, chlazení a síť → hodně serverů na malém prostoru
- **Hyperkonvergované (HCI)** – několik stejných serverů (uzlů) tvoří jeden celek: každý má procesory i disky a software z nich vytvoří společný výpočetní výkon i společné úložiště; rozšíření = přidání dalšího uzlu
- **Mikro / edge servery** – pobočky, průmysl

## Procesor
- Serverové řady **Intel Xeon** a **AMD EPYC**, desítky až stovky jader
- **Víceprocesorové desky** (2 a více **socketů** – patic pro procesor) – architektura **NUMA** (každý CPU má „svou“ paměť; k paměti druhého procesoru se dostane taky, ale pomaleji)
- Podpora **virtualizace** (VT-x/AMD-V, VT-d – hardwarová podpora pro běh virtuálních strojů), velké množství **PCIe linek** (pro připojení mnoha NVMe disků, síťových karet a GPU), ECC
- Alternativa: **ARM** servery (Ampere, AWS Graviton) – vysoký výkon na watt

## Paměť
- **ECC** (Error Correcting Code) – opravuje jednobitové chyby, detekuje dvoubitové → zabrání pádům a poškození dat
- **Registered / Buffered (RDIMM)**, **LRDIMM** – na modulu je navíc **registr** (vyrovnávací čip) mezi řadičem a paměťovými čipy; sníží elektrickou zátěž, takže lze osadit víc modulů a větší kapacitu
- Vícekanálové zapojení (8–12 kanálů na CPU, PC mívá 2) – procesor čte z více modulů současně, **DDR5**
- Pokročilé funkce: **memory mirroring** (data se zapisují do dvou modulů jako u RAID 1), **memory sparing** (záložní modul, který převezme práci vadného)

Proč ECC: v paměti s mnoha GB občas dojde k samovolnému převrácení bitu (kosmické záření, elektrické rušení). Na PC to způsobí nanejvýš pád programu, na serveru může jedna chyba tiše poškodit databázi. ECC ukládá ke každým 64 bitům 8 kontrolních bitů a chybu opraví dřív, než se projeví.

## Úložiště
- **Hot-swap** šachty – výměna disku za chodu
- **RAID řadič** (hardwarový) s cache a baterií/kondenzátorem (BBU – při výpadku proudu udrží data v cache, než se zapíšou na disk) – viz PSS 18
- Rozhraní: **SAS** (*Serial Attached SCSI* – serverové rozhraní, spolehlivost, dual-port = disk připojený ke dvěma řadičům naráz), **NVMe** (SSD připojené přímo na PCIe; formáty U.2/U.3, E1.S – nejvyšší výkon), SATA (levná kapacita)
- Systémový disk často zrcadlený na dvou **M.2 SSD** (např. Dell BOSS karta), aby data na velkých discích byla oddělena od systému
- Externí úložiště: **NAS** (síťové úložiště poskytující soubory přes síť), **SAN** (samostatná síť pro úložiště, server vidí disky jako vlastní; Fibre Channel, iSCSI)

### Typy disků v serverech
| Typ | Rychlost | Kapacita | Použití |
|---|---|---|---|
| **NVMe SSD** | statisíce až miliony IOPS | jednotky až desítky TB | databáze, virtualizace |
| **SAS SSD** | vysoká | jednotky TB | výkonná pole |
| **SAS HDD** 10–15k ot./min | střední | jednotky TB | starší systémy |
| **SATA/NL-SAS HDD** 7200 ot./min | nízká | až 20+ TB | archivy, zálohy |

Výkon úložiště se u serverů měří hlavně v **IOPS** (operace za sekundu) a latenci, ne jen v MB/s.

## Grafické karty a akcelerátory v serverech
- Klasický server grafiku nepotřebuje, obraz zajišťuje jednoduchý čip v BMC.
- **GPU akcelerátory** (NVIDIA H100/H200, AMD Instinct) se ale dnes montují do serverů pro **umělou inteligenci**, vědecké výpočty a vykreslování. Jeden takový server má 4–8 GPU, spotřebu přes 5 kW a vyžaduje speciální chlazení.
- **DPU / SmartNIC** (*Data Processing Unit*) – síťová karta s vlastním procesorem, která přebírá šifrování, virtuální sítě a úložiště a ulehčí CPU.
- **Grafika pro VDI** (*Virtual Desktop Infrastructure* – uživatelé pracují na virtuálních počítačích běžících na serveru) – sdílené GPU pro virtuální desktopy (CAD, grafici).

## Napájení a chlazení
- **Redundantní zdroje** (1+1 = jeden pracuje, druhý je záloha; 2+2) s výměnou za chodu, napájené ze dvou nezávislých okruhů (A + B) – server přežije výpadek zdroje i celého okruhu
- Certifikace účinnosti **80 PLUS Platinum / Titanium** (zdroj přemění na teplo jen asi 5–8 % energie; u stovek serverů to znamená velkou úsporu)
- **UPS** (záložní zdroj) – krátkodobé výpadky, bezpečné vypnutí; **diesel agregát** pro delší výpadky
- Chlazení: redundantní hot-swap ventilátory, **studená a teplá ulička** v serverovně (racky jsou otočené čely k sobě, studený vzduch se fouká do uličky před čely, teplý odchází zezadu do druhé uličky a nemíchá se), klimatizace, ve výkonných systémech **kapalinové chlazení**

## Síťové karty
- 2–4 porty, **10 / 25 / 100 Gb/s**, optika přes **SFP+ / SFP28 / QSFP**
- **Teaming / bonding** (LACP) – spojení více portů do jednoho logického pro vyšší výkon a zálohu při výpadku kabelu nebo switche
- Funkce pro virtualizaci (**SR-IOV** – jedna fyzická karta se rozdělí na více virtuálních pro jednotlivé VM), **RDMA** (přímý přenos dat do paměti jiného serveru bez zatížení CPU), **offload** (karta sama počítá kontrolní součty TCP nebo zpracovává iSCSI a ulehčí procesoru)
- **HBA** (*Host Bus Adapter*) karty pro připojení k SAN přes Fibre Channel

## Vzdálená správa
**BMC** (Baseboard Management Controller) – samostatný čip s vlastním síťovým portem, funguje i při vypnutém nebo zamrzlém OS:
- **Dell iDRAC, HPE iLO, Lenovo XClarity, Supermicro IPMI**
- Vzdálené zapnutí/vypnutí, **vzdálená konzole** (KVM přes web – obraz, klávesnice a myš serveru v prohlížeči, i během startu BIOSu), připojení ISO obrazu, instalace OS – správce nemusí do serverovny
- Monitoring teplot, ventilátorů, zdrojů, logy hardwarových událostí
- Protokoly **IPMI** (starší) a **Redfish** (moderní, REST API) pro automatizovanou správu
- Musí být v oddělené **management síti** – kdo ovládne BMC, ovládne celý server

## Spolehlivost – RAS
- **Reliability** (spolehlivost), **Availability** (dostupnost), **Serviceability** (snadný servis)
- Dostupnost se udává v „devítkách“ – procento času, kdy služba funguje: **99,9 %** = cca 8,8 h výpadku ročně, **99,99 %** = 53 min, **99,999 %** = 5 min
- **Redundance** všech kritických částí – odstranění **SPOF** (*single point of failure* – jediná součást, jejíž porucha zastaví celý systém)
- **Cluster** (skupina serverů, které spolupracují) a **failover** (automatické převzetí) – při výpadku serveru převezme služby jiný

## Serverovna
- Rozvaděče, **klimatizace** (18–27 °C), kontrola vlhkosti
- **UPS**, uzemnění, rozvody A/B
- Požární ochrana (hasicí plyn, detekce), fyzické zabezpečení (přístupové karty, kamery)
- Monitoring prostředí (teplota, zaplavení, otevření dveří)

## Operační systémy serverů
| Systém | Vlastnosti | Typické použití |
|---|---|---|
| **Windows Server** (2022, 2025) | Active Directory, DNS, DHCP, souborové služby, Hyper-V; licence podle jader | firemní sítě s Windows klienty |
| **Linux** (Debian, Ubuntu Server, RHEL, Rocky) | zdarma nebo s placenou podporou, stabilní, bez GUI | weby, databáze, kontejnery, cloud |
| **Hypervisory typu 1** (ESXi, Proxmox, Hyper-V jako role Windows Serveru) | běží přímo na hardwaru | virtualizace |
| **Systémy pro NAS** (TrueNAS) | specializované na úložiště | souborové servery |

Server se většinou spravuje **vzdáleně** (RDP, SSH, PowerShell, webová konzole), monitor a klávesnice se připojují jen výjimečně.

## Virtualizace a cloud
Dnes běží na jednom fyzickém serveru desítky **virtuálních strojů** (VM – „počítač v počítači“ s vlastním operačním systémem) – **hypervisor** je software, který hardware mezi VM rozděluje: **VMware ESXi, Microsoft Hyper-V, Proxmox VE (KVM)**. Výhody: lepší využití HW, snadné zálohy, migrace za běhu, vysoká dostupnost. Alternativou vlastního HW je **cloud** (IaaS – *Infrastructure as a Service*, pronájem virtuálních serverů u AWS, Azure; platí se za využití).

## Jak postupovat při výběru serveru
1. **Zjistit požadavky** – jaké služby poběží, kolik uživatelů, jaké objemy dat a jejich růst za 3–5 let.
2. **Rozhodnout fyzický vs. virtuální vs. cloud** – vlastní server se vyplatí při stálé zátěži a citlivých datech, cloud při proměnlivé zátěži a bez vlastní serverovny.
3. **Dimenzovat CPU, RAM a disky** s rezervou 30–50 %, u disků zvolit vhodný RAID.
4. **Zajistit dostupnost** – redundantní zdroje, UPS, případně druhý server (cluster).
5. **Počítat s provozními náklady** – licence (Windows Server se licencuje podle počtu jader, k tomu klientské licence CAL), elektřina, chlazení, servisní smlouva.
6. **Zálohy a monitoring** – zálohovací řešení, sledování teplot, disků (**SMART** – disk sám hlásí svůj zdravotní stav) a výkonu, upozornění e-mailem.

### Údržba a monitoring
- Pravidelně aktualizovat **firmware** (BIOS/UEFI, BMC, řadiče, disky) a operační systém.
- Sledovat logy BMC – server často hlásí blížící se poruchu (chyby paměti ECC, varování SMART disku, selhání ventilátoru) **dříve**, než nastane výpadek.
- Monitorovací systémy (Zabbix, PRTG, Nagios) hlídají dostupnost služeb a pošlou upozornění.
- Po 5–7 letech se server obvykle **vyřadí** – končí podpora výrobce a rostou náklady na servis i spotřebu.

## Příklad – server pro menší firmu (50 uživatelů)
- Rackový server **2U**, 1× CPU s 16–24 jádry, **128–256 GB ECC RAM**
- 2× M.2 SSD v RAID 1 pro hypervisor, 6× SSD v **RAID 10** pro virtuální stroje
- 2 redundantní zdroje 800 W, napájení z **UPS**
- 2× 10 Gb/s SFP+ (LACP), 1 port pro **iDRAC/iLO** v management VLAN
- Hypervisor (Hyper-V nebo Proxmox) s VM: doménový řadič, souborový server, účetní systém, tiskový server
- Zálohy na samostatný **NAS** a kopie mimo firmu (pravidlo **3-2-1**: 3 kopie dat, na 2 různých typech médií, 1 mimo budovu)
`
    },
    {
      n: 18,
      title: "RAID, SAN, NAS, FC, iSCSI",
      body: `
> **Shrnutí:** **RAID** spojuje více disků do jednoho logického celku kvůli **výkonu** a/nebo **odolnosti proti selhání disku**. Pro sdílené úložiště se používá **NAS** (souborové úložiště v síti, protokoly SMB/NFS) nebo **SAN** (vyhrazená síť pro blokový přístup k discích), která běží na **Fibre Channel** nebo **iSCSI**.

## Proč řešíme úložiště
- Disk je jedna z **nejporuchovějších** součástí počítače – HDD má mechanické díly, SSD se opotřebovává zápisy. Ročně selže zhruba 1–2 % disků.
- Jediný disk je navíc **omezený výkonem** i kapacitou.
- Firmy potřebují data **sdílet** mezi uživateli a servery, centrálně zálohovat a rozšiřovat kapacitu bez výměny serverů.
- Řešení: spojit disky do **RAID** pole (odolnost, výkon) a úložiště oddělit od serverů do **NAS** nebo **SAN**.

## RAID (Redundant Array of Independent Disks)
![RAID 1: zrcadlení dat na dva disky](img/pss/18-raid1.svg)
: Bloky A1–A4 jsou na **Disk 0** i **Disk 1** úplně stejné – každý zápis jde na oba disky. Když jeden disk odejde, data jsou celá na druhém. Využitelná kapacita je jen polovina součtu disků.
![RAID 5: data a rozložená parita na více discích](img/pss/18-raid5.svg)
: Čtyři disky (Disk 0–3), každý řádek A, B, C, D je jeden pruh dat. V každém pruhu jsou tři datové bloky (např. A1, A2, A3) a jeden blok **parity** označený malým p (Ap, Bp, Cp, Dp). Parita je v každém řádku na jiném disku, aby žádný disk nebyl přetížený. Po výpadku jednoho disku se jeho obsah dopočítá z ostatních; kapacita jednoho disku padne na paritu.

Způsoby rozložení dat:
- **Striping (prokládání)** – data se dělí na bloky a zapisují střídavě na více disků → rychlost
- **Mirroring (zrcadlení)** – stejná data na dvou discích → redundance
- **Parita** – kontrolní informace spočítaná z dat ostatních disků (operací XOR), ze které lze dopočítat data vadného disku

### Úrovně RAID
| RAID | Princip | Min. disků | Využitá kapacita | Odolnost | Výkon |
|---|---|---|---|---|---|
| **0** | striping | 2 | 100 % | **žádná** – výpadek 1 disku = ztráta všeho | nejvyšší čtení i zápis |
| **1** | mirroring | 2 | 50 % | 1 disk | rychlé čtení, zápis jako 1 disk |
| **5** | striping + distribuovaná parita | 3 | všechny disky kromě jednoho | 1 disk | dobré čtení, pomalejší zápis |
| **6** | striping + dvojitá parita | 4 | všechny disky kromě dvou | **2 disky** | čtení dobré, zápis pomalejší |
| **10 (1+0)** | zrcadlené páry prokládané | 4 | 50 % | 1 disk v každém páru | vysoký výkon i odolnost |
| 50 / 60 | několik polí RAID 5/6 spojených prokládáním | 6 / 8 | – | – | velká pole |

> **Analogie:** RAID 0 je jako když dva lidé přepisují knihu – každý polovinu stránek, takže jsou hotovi dvakrát rychleji, ale když jeden ztratí své stránky, kniha je nekompletní. RAID 1 je jako dvě úplné kopie knihy. RAID 5 je jako kontrolní součet na konci každého řádku tabulky – když jedno číslo zmizí, dá se dopočítat.

Příklad: 4 disky po 4 TB → RAID 0 = 16 TB, RAID 10 = 8 TB (RAID 1 ze 2 disků = 4 TB), RAID 5 = 12 TB, RAID 6 = 8 TB.

### Pojmy
- **Hot spare** – záložní disk, který je v poli připravený bez dat a při výpadku jiného disku se automaticky zapojí a začne **rebuild** (obnova – dopočítání a zápis chybějících dat na nový disk)
- **Rebuild** u velkých disků trvá hodiny až dny a disky jsou zatíženy → proto u velkých polí raději **RAID 6 / 10**
- **Hardwarový RAID** (samostatná karta – řadič s vlastním procesorem, cache a baterií; operační systém vidí jen jeden disk) vs. **softwarový** (RAID řídí operační systém: Windows Storage Spaces, Linux mdadm, **ZFS**) vs. **fake RAID** (v BIOSu desky, ve skutečnosti softwarový s ovladačem; nejméně doporučovaný)
- **JBOD** – disky jen spojené za sebou bez redundance

> **RAID není záloha!** Nechrání proti smazání, ransomwaru (vyděračský malware, který data zašifruje), požáru ani chybě řadiče – RAID smazání nebo zašifrování okamžitě provede na všech discích.

### Jak funguje parita – zjednodušeně
Parita je výsledek operace **XOR** dat z ostatních disků. XOR („buď, anebo“) dává 1, když se dva bity liší, a 0, když jsou stejné; má tu vlastnost, že z výsledku a jednoho vstupu jde dopočítat druhý vstup. Když jeden disk selže, jeho obsah se dopočítá z dat zbývajících disků a parity. Příklad na jednom bitu: disk 1 = 1, disk 2 = 0 → parita = 1. Pokud selže disk 2, dopočítá se: 1 XOR 1 = 0. U RAID 5 je parita rozložená střídavě na všech discích, aby žádný disk nebyl přetížený. Každý zápis ale vyžaduje i přepočet a zápis parity – proto je zápis pomalejší (**write penalty**).

### Volba úrovně RAID
- **RAID 1** – systémový disk serveru, malé servery se dvěma disky
- **RAID 5** – souborový server s menšími disky, kde převažuje čtení (u velkých HDD už riskantní – během dlouhého rebuildu může selhat druhý disk)
- **RAID 6** – velká pole s HDD, archivy, NAS s mnoha disky
- **RAID 10** – databáze a virtualizace, kde je potřeba rychlý zápis
- **RAID 0** – jen dočasná data, kde nevadí ztráta (střih videa, cache)

## DAS, NAS a SAN
| | **DAS** | **NAS** | **SAN** |
|---|---|---|---|
| Význam | Direct Attached Storage | Network Attached Storage | Storage Area Network |
| Připojení | přímo k serveru (SAS, USB) | běžná síť LAN (Ethernet) | **vyhrazená síť** (FC, iSCSI) |
| Přístup | blokový | **souborový** | **blokový** |
| Protokoly | SAS, SATA | **SMB/CIFS, NFS**, AFP, FTP | **FC, iSCSI**, FCoE, NVMe-oF |
| Souborový systém | na serveru | **na NAS** | na serveru (klient vidí disk) |
| Sdílení | jen 1 server | mnoho klientů | více serverů (clustery) |
| Použití | malé servery | sdílené složky, zálohy, média | databáze, virtualizace |
| Cena | nízká | střední | vysoká |

## NAS
- Samostatné zařízení se systémem (Synology, QNAP, TrueNAS) a disky v RAID
- Klienti se připojují k **síťovým složkám** – Windows **SMB**, Linux **NFS**
- Funkce: uživatelská oprávnění, **snapshoty**, replikace, zálohování, média, kontejnery
- Výhody: jednoduchost, cena; nevýhoda: výkon omezený sítí a souborovým protokolem

- Typické použití: sdílené firemní složky s oprávněními podle skupin v Active Directory, cíl záloh, úložiště kamerového systému, domácí multimediální server.
- Dnešní NAS umí i **iSCSI** – kromě souborů nabídne i blokový disk (LUN), takže se částečně chová jako SAN.

## SAN
- Samostatná vysokorychlostní síť propojující servery s **diskovými poli**
- Server vidí přidělený prostor jako **lokální disk** – **LUN** (*Logical Unit Number*; „kus“ diskového pole přidělený jednomu serveru nebo clusteru)
- Vysoký výkon, nízká latence, redundantní cesty (**multipath** – server je k poli připojen dvěma nezávislými cestami přes dva switche; výpadek kabelu nebo switche nevadí)
- Zabezpečení přístupu: **zoning** (na FC switchích se určí, které servery vidí které pole – obdoba VLAN), **LUN masking** (pole ukáže každému serveru jen jeho LUN)
- Základ pro **virtualizační clustery** (sdílený datastore – úložiště VM, které vidí všechny servery; živá migrace – přesun běžícího VM na jiný server bez výpadku)

Rozdíl souborového a blokového přístupu: u **NAS** klient říká „dej mi soubor zprava.docx ze sdílené složky Dokumenty“ a souborový systém spravuje NAS. U **SAN** server dostane „holý disk“, sám si ho naformátuje (NTFS, VMFS, ext4) a pracuje s bloky dat – jako by byl disk v něm. Proto SAN vyhovuje databázím a virtualizaci, které potřebují nízkou latenci a přímou práci s disky.

## Fibre Channel (FC)
- Protokol a síťová technologie určená jen pro SAN (není to Ethernet ani IP), rychlosti **8 / 16 / 32 / 64 Gb/s**; „Fibre“ v názvu neznamená, že musí běžet jen po optice
- Komponenty: **HBA** karta v serveru, **FC switch** (fabric), diskové pole; zařízení identifikuje **WWN** (*World Wide Name* – jedinečná adresa, obdoba MAC adresy)
- Topologie: **point-to-point, arbitrated loop (zastaralá), switched fabric**
- Výhody: bezztrátový přenos (síť nezahazuje rámce, na rozdíl od Ethernetu), výkon, spolehlivost; nevýhody: **cena**, vlastní infrastruktura a odborníci
- **FCoE** – Fibre Channel přenášený po Ethernetu (10 Gb/s+)

## iSCSI
- Přenos příkazů **SCSI** (standardní příkazy pro práci s diskem – „čti blok“, „zapiš blok“) zabalených v **TCP/IP** (port **3260**) → SAN po **běžném Ethernetu**
- **Initiator** (klient – server, software ve Windows/Linuxu nebo HW karta) se připojuje k **target** (úložiště), které nabízí LUN
- Identifikace **IQN** (*iSCSI Qualified Name*, např. iqn.2024-01.cz.skola:server1), ověření **CHAP** (heslo, které se po síti neposílá v čitelné podobě)
- Doporučení: oddělená síť / VLAN, **jumbo rámce**, 10 Gb/s+, multipath
- Výhody: levnější, využívá známé síťové prvky; nevýhody: vyšší latence a zatížení CPU než FC

## Srovnání FC a iSCSI
| | **Fibre Channel** | **iSCSI** |
|---|---|---|
| Přenos | vlastní protokol FC | SCSI v TCP/IP |
| Síť | FC switche a HBA | běžný Ethernet |
| Rychlost | 16–64 Gb/s | 10–100 Gb/s (podle Ethernetu) |
| Latence | velmi nízká | vyšší |
| Cena a správa | drahé, specialisté | levnější, správa jako běžná síť |

## Pokročilé funkce úložišť
- **Snapshot** – zachycení stavu dat v určitém okamžiku. Neukládá kopii všech dat, jen změněné bloky, takže vznikne během sekund. Umožní rychle vrátit smazaný soubor nebo stav před napadením ransomwarem. Je ale na **stejném poli**, takže nenahrazuje zálohu.
- **Replikace** – kopírování dat na druhé pole (v jiné budově) synchronně nebo asynchronně, ochrana proti havárii celé lokality.
- **Thin provisioning** – serveru se přidělí např. 2 TB, ale fyzicky se zabírá jen tolik místa, kolik je skutečně zapsáno. Pozor na přeplnění pole.
- **Deduplikace a komprese** – stejné bloky se uloží jen jednou; výrazná úspora u virtuálních strojů a záloh.
- **Tiering a cache** – často používaná data se automaticky přesouvají na SSD, méně používaná na HDD.
- **Kvóty** – omezení místa pro uživatele nebo složky na NAS.

### ZFS – příklad moderního softwarového RAID
Souborový systém **ZFS** (TrueNAS, Proxmox) spojuje správu disků a souborový systém: má vlastní RAID úrovně (**RAID-Z1, Z2, Z3** jako obdobu RAID 5/6 s 1–3 paritami), ke každému bloku ukládá **kontrolní součet** a dokáže odhalit i tiché poškození dat (**bit rot** – samovolná změna bitů na disku, kterou disk sám nenahlásí) a opravit ho z redundantní kopie. Snapshoty jsou okamžité a lze je posílat na jiný server jako zálohu.

## Moderní trendy
- **NVMe-oF** (*NVMe over Fabrics*) – rychlé NVMe disky dostupné přes síť s latencí skoro jako u lokálního disku
- **Softwarově definované úložiště (SDS)** – místo drahého diskového pole se použijí disky v běžných serverech a software z nich vytvoří společné odolné úložiště (Ceph, VMware vSAN, Storage Spaces Direct)
- **Objektová úložiště** (S3) – data se ukládají jako objekty s identifikátorem a metadaty místo složek a souborů; přístup přes HTTP, téměř neomezená kapacita – cloud, zálohy, fotky

## Sledování stavu disků a výměna
- Disky hlásí svůj stav technologií **S.M.A.R.T.** (přemapované sektory, chyby čtení, opotřebení SSD, teplota). Řadič nebo NAS upozorní na blížící se poruchu.
- Při výpadku disku pole přejde do stavu **degraded** – data jsou dostupná, ale bez rezervy. Vadný disk se co nejdřív **vymění za chodu** (hot-swap) a spustí se rebuild.
- Doporučuje se kupovat disky **z různých výrobních sérií** – disky ze stejné šarže často selhávají ve stejnou dobu.
- Do NAS a polí se používají disky určené pro nepřetržitý provoz (**NAS/enterprise** řady), ne běžné desktopové disky (zejména ne disky s technologií **SMR** – stopy se částečně překrývají jako tašky na střeše, což zvyšuje kapacitu, ale při velkém zápisu, např. rebuildu, disk zpomalí na zlomek výkonu).

## Výhody a nevýhody centralizovaného úložiště
| Výhody | Nevýhody |
|---|---|
| jedno místo pro správu, zálohy a oprávnění | výpadek úložiště zastaví všechny servery (SPOF) – nutná redundance |
| snadné rozšíření kapacity | vyšší pořizovací cena (zejména SAN) |
| lepší využití místa (thin provisioning, deduplikace) | závislost na síti, nutná rychlá a oddělená síť |
| umožní vysokou dostupnost virtuálních strojů | potřeba odborníků na správu |

## Příklad – úložiště ve firmě
- Dva virtualizační servery jsou připojeny k **diskovému poli** přes iSCSI ve vyhrazené VLAN (2× 10 Gb/s, multipath) – při výpadku jednoho serveru se VM spustí na druhém.
- Diskové pole má SSD v **RAID 10** pro databáze a HDD v **RAID 6** pro souborová data, k tomu hot spare disk.
- Uživatelé ukládají dokumenty na **NAS** se snapshoty každou hodinu (rychlé obnovení smazaného souboru).
- Zálohy se dělají na jiný NAS v jiné budově a do cloudu – **RAID ani snapshoty nenahrazují zálohu**.
`
    },
    {
      n: 19,
      title: "Switch - funkce, konfigurace, základní nastavení",
      body: `
> **Shrnutí:** **Switch (přepínač)** je aktivní prvek 2. vrstvy OSI, který propojuje zařízení v LAN a rámce posílá **jen na port, kde je cílová MAC adresa**. Učí se MAC adresy do tabulky (CAM), každý port je samostatná kolizní doména a pracuje ve full-duplexu. Spravovaný switch (např. Cisco) se konfiguruje přes **CLI** – jméno, hesla, management IP, SSH, VLAN a zabezpečení portů.

## Funkce switche
![Porty switche Cisco s připojenými kabely a svítícími LED linky](img/pss/19-2960.jpg)
: Detail předního panelu switche v šeru: do portů jsou zapojené žluté patch kabely a nad každým portem svítí zelená **LED linky**. Zelená znamená, že je spojení navázané; blikání znamená provoz. Oranžová LED by znamenala problém nebo port blokovaný protokolem STP.

> **Analogie:** switch je jako vrátný v paneláku, který si zapisuje, kdo bydlí ve kterém bytě. Když přijde dopis pro neznámého nájemníka, dá ho do všech schránek (flooding). Jakmile se nájemník ozve, vrátný si ho zapíše a příště doručí jen do správné schránky.

1. **Učení (learning)** – ze **zdrojové MAC** příchozího rámce zapíše do **tabulky MAC adres** dvojici MAC ↔ port (záznam stárne – když zařízení 300 s nic nepošle, záznam se smaže)
2. **Předávání (forwarding)** – podle **cílové MAC** pošle rámec jen na příslušný port
3. **Filtrování** – rámec pro zařízení na stejném portu nepřepošle
4. **Flooding (zaplavení)** – neznámou cílovou MAC, **broadcast** a multicast pošle na všechny porty (kromě příchozího) ve stejné VLAN

### Metody přepínání
| Metoda | Princip | Vlastnosti |
|---|---|---|
| **Store-and-forward** | přijme celý rámec, zkontroluje **FCS**, pak odešle | zahazuje vadné rámce, nejběžnější |
| **Cut-through** | odešle hned po přečtení cílové MAC | nejnižší latence, šíří chybné rámce |
| **Fragment-free** | čte prvních 64 B | kompromis |

### Další vlastnosti
- Každý port = **samostatná kolizní doména**, **full-duplex**
- Bez VLAN je celý switch **jedna broadcastová doména**
- Pokročilé funkce: **VLAN** (PSS 21), **STP** (PSS 20), **EtherChannel** (PSS 22), **port security** (PSS 23), QoS, PoE, SNMP, port mirroring (SPAN – kopie provozu na jiný port)

### Příklad tabulky MAC adres
~~~cisco
SW1# show mac address-table
          Mac Address Table
Vlan    Mac Address       Type        Ports
----    -----------       --------    -----
  10    0050.7966.6800    DYNAMIC     Fa0/1
  10    0050.7966.6801    DYNAMIC     Fa0/2
  20    0050.7966.6802    DYNAMIC     Fa0/5
   1    000c.85cc.1da7    DYNAMIC     Gi0/1
~~~
Sloupec **Type DYNAMIC** znamená, že se switch adresu naučil sám (opak je STATIC – zadaná ručně). Na **uplinkovém** portu (Gi0/1 – port vedoucí k dalšímu switchi nebo routeru) může být vidět mnoho MAC adres – všechna zařízení za dalším switchem nebo routerem. Tabulka má omezenou velikost; útok **MAC flooding** ji zaplní falešnými adresami a switch pak začne rozesílat rámce všude jako hub (ochrana: port security).

## Typy switchů
- **Nespravovaný** – plug and play
- **Spravovaný (managed)** – CLI, web, SNMP; VLAN, STP, bezpečnost
- **Smart / web-managed** – omezená správa přes web
- **L3 switch** – navíc směrování mezi VLAN
- Podle umístění: přístupový, distribuční, páteřní; podle formy: pevný, **stohovatelný (stack)**, modulární šasi

### Parametry switche
- počet a rychlost portů (24/48 × 1 Gb/s, uplinky 10 Gb/s SFP+)
- **přepínací kapacita** (backplane – vnitřní „sběrnice“ switche) – musí zvládnout všechny porty naplno současně (**non-blocking**, např. 48 × 1 Gb/s oběma směry = 96 Gb/s)
- velikost MAC tabulky, počet VLAN
- **PoE** a celkový PoE rozpočet
- stohování (**stack** – více switchů se spravuje jako jeden)
- správa (CLI, web, SNMP, cloud) a bezpečnostní funkce

## Paměti a soubory Cisco IOS
- Cisco **IOS** (*Internetwork Operating System*) je operační systém switchů a routerů Cisco.
- **running-config** – aktuální konfigurace v **RAM**; každý zadaný příkaz platí okamžitě, ale po restartu se ztratí
- **startup-config** – uložená konfigurace v **NVRAM**
- **Flash** – obraz operačního systému IOS
- Uložení: **copy running-config startup-config** (nebo **write memory**)

### Start switche (bootovací proces)
1. **POST** – test hardwaru (CPU, paměti, porty), řídí ho program v ROM.
2. **Bootloader** – zavaděč inicializuje flash a vyhledá obraz operačního systému.
3. **Načtení IOS** z flash do RAM a jeho spuštění.
4. **Načtení konfigurace** – startup-config z NVRAM se zkopíruje do running-config. Když žádná uložená konfigurace není, switch nabídne **průvodce prvotním nastavením** (setup mode) a do té doby funguje jako nespravovaný switch (všechny porty ve VLAN 1).

Průběh startu je vidět na konzoli a trvá několik minut. Pokud se IOS nenačte (poškozená flash), switch skončí v režimu **switch:** bootloaderu, odkud lze nahrát nový obraz.

## Režimy CLI (Cisco IOS)
| Režim | Výzva | Přechod |
|---|---|---|
| Uživatelský (user EXEC) | Switch> | po přihlášení |
| Privilegovaný (privileged EXEC) | Switch# | **enable** |
| Globální konfigurace | Switch(config)# | **configure terminal** |
| Konfigurace rozhraní | Switch(config-if)# | **interface f0/1** |
| Konfigurace linky | Switch(config-line)# | **line console 0** (konzolový port), **line vty 0 15** (vzdálená připojení – 16 virtuálních terminálů pro SSH/Telnet) |

Režimy jsou postupně hlubší: v uživatelském lze jen prohlížet základní informace, v privilegovaném vše zobrazit a ukládat, v konfiguračních měnit nastavení. Výzva (prompt) vždy ukazuje, kde se právě nacházíme.

Užitečné: **?** (nápověda), **Tab** (doplnění), **exit**, **end** / Ctrl+Z, **no** (zrušení příkazu), **do** (příkaz EXEC z konfiguračního režimu).

## Základní nastavení
První připojení přes **konzolový kabel** (RJ-45/USB) a emulátor terminálu (PuTTY, rychlost 9600 b/s) – nový switch nemá IP adresu, takže přes síť se k němu zatím připojit nelze.

~~~cisco
enable
configure terminal
hostname SW1
no ip domain-lookup
banner motd #Pristup jen pro opravnene osoby#
enable secret Tajne123
service password-encryption
!
line console 0
 password Konzole1
 login
 logging synchronous
!
interface vlan 1
 ip address 192.168.1.2 255.255.255.0
 no shutdown
ip default-gateway 192.168.1.1
~~~

- **no ip domain-lookup** – překlep v příkazu se nebude zkoušet přeložit jako jméno počítače přes DNS (jinak se konzole na desítky sekund „zasekne“)
- **banner motd** – zpráva zobrazená před přihlášením (*message of the day*), obvykle právní varování
- **enable secret** – heslo do privilegovaného režimu, uložené jako **hash** (otisk, ze kterého nelze heslo zpětně přečíst); má přednost před starším enable password
- **service password-encryption** – zašifruje ostatní hesla v konfiguraci (slabě – chrání jen proti přečtení přes rameno, dá se snadno rozluštit)
- **login** a **logging synchronous** – vyžadovat heslo na konzoli; hlášky systému nebudou rozbíjet rozepsaný příkaz
- **SVI (interface vlan 1)** – *Switch Virtual Interface*, virtuální rozhraní, přes které má switch sám IP adresu pro **správu přes síť** (L2 switch na fyzických portech IP adresy nemá); aby byl dostupný i z jiných sítí, potřebuje **výchozí bránu**

## Vzdálená správa přes SSH
~~~cisco
ip domain-name skola.local
username admin secret Heslo123
crypto key generate rsa general-keys modulus 2048
ip ssh version 2
line vty 0 15
 login local
 transport input ssh
~~~
Význam: SSH potřebuje jméno domény a vygenerované šifrovací klíče RSA (2048 bitů), vytvoří se lokální uživatel, na vzdálených linkách (vty) se přihlašuje tímto účtem a povolí se jen SSH. Telnet je nešifrovaný (heslo jde po síti čitelně) – povolit jen SSH.

## Nastavení portů
~~~cisco
interface range f0/1 - 19
 switchport mode access
 speed auto
 duplex auto
 description Kancelare
interface range f0/20 - 24
 shutdown
~~~
- Nepoužívané porty **vypnout** (shutdown) a přesunout do nepoužívané VLAN
- **interface range** – nastavení více portů najednou
- **Auto-MDIX** – automatické rozpoznání přímého/kříženého kabelu

### Access a trunk port
- **Access port** – patří do jedné VLAN, připojují se k němu koncová zařízení. \`switchport mode access\`, \`switchport access vlan 10\`
- **Trunk port** – přenáší více VLAN mezi switchi nebo ke routeru, rámce označuje tagem **802.1Q**. \`switchport mode trunk\`
- Podrobně viz otázka VLAN (PSS 21).

## Ověřovací příkazy
| Příkaz | Zobrazí |
|---|---|
| **show running-config** | aktuální konfiguraci |
| **show interfaces status** / **show ip interface brief** | stav portů |
| **show interfaces f0/1** | podrobnosti, chyby, kolize |
| **show mac address-table** | tabulka MAC adres |
| **show vlan brief** | VLAN a přiřazené porty |
| **show version** | verze IOS, uptime, paměť |
| **show flash** | obsah flash |

### Typické problémy a jejich řešení
| Problém | Zjištění | Řešení |
|---|---|---|
| Port nefunguje, LED nesvítí | \`show ip interface brief\` – administratively down | \`no shutdown\` |
| Port ve stavu **err-disabled** (switch port sám vypnul kvůli bezpečnostnímu porušení) | \`show interfaces status\` | odstranit příčinu (port security), \`shutdown\` + \`no shutdown\` |
| Pomalé spojení, chyby | \`show interfaces\` – CRC, late collisions | kabel, duplex mismatch |
| Switch není dostupný přes síť | ping na SVI | IP na SVI, \`no shutdown\` na VLAN, výchozí brána |
| PC v jiné VLAN, než má být | \`show vlan brief\` | \`switchport access vlan\` |

## Další užitečné služby na switchi
~~~cisco
clock timezone CET 1
ntp server 10.0.0.5
logging host 10.0.0.6
snmp-server community MonitorRO ro
lldp run
monitor session 1 source interface f0/5
monitor session 1 destination interface f0/24
~~~
- **NTP** – přesný čas, bez něj nelze porovnávat logy z různých zařízení.
- **Syslog** – odesílání logů na centrální server.
- **SNMP** – sledování vytížení portů a stavu switche v monitorovacím systému (lepší je SNMPv3 se šifrováním).
- **CDP / LLDP** – zjišťování sousedních zařízení (\`show cdp neighbors\`). Hodí se při dokumentaci sítě; na portech k uživatelům je vhodné je vypnout, protože prozrazují informace o síti.
- **SPAN (port mirroring)** – kopíruje provoz z jednoho portu na jiný, kam se připojí počítač s Wiresharkem nebo IDS. Na switchi totiž (na rozdíl od hubu) cizí provoz běžně nevidíme.

## Postup nastavení nového switche – shrnutí
1. Připojit konzolový kabel, otevřít PuTTY (9600 b/s).
2. Nastavit **hostname**, **enable secret**, heslo konzole, **banner**.
3. Vytvořit VLAN a **management SVI** s IP adresou a **výchozí bránou**.
4. Nastavit **SSH**, lokálního uživatele, vypnout Telnet.
5. Nastavit porty: access/trunk, VLAN, popisy, vypnout nepoužívané.
6. Zapnout **STP** (Rapid PVST+), PortFast a BPDU Guard na portech k PC.
7. Bezpečnost portů, DHCP snooping, NTP, syslog.
8. **Uložit** konfiguraci a **zálohovat** ji, aktualizovat dokumentaci.

## Obnova a údržba
- **erase startup-config** + **reload** (restart) – smazání konfigurace, uvedení do továrního stavu (VLAN jsou v samostatném souboru, proto i **delete vlan.dat**)
- Záloha konfigurace na **TFTP** server (jednoduchý protokol pro přenos souborů bez přihlášení): **copy running-config tftp**
- **Obnova hesla** – při startu se drží tlačítko Mode, switch skončí v bootloaderu, konfigurační soubor se přejmenuje, aby se nenačetl, a po startu se heslo změní (vyžaduje fyzický přístup – proto se switche zamykají do racku)

## Doporučené zabezpečení switche (shrnutí)
- silná hesla, **enable secret**, lokální uživatelé, SSH místo Telnetu
- **banner** s varováním, timeout relací (\`exec-timeout\` – nečinná relace se po čase sama odhlásí)
- správa v oddělené **management VLAN**, ne ve VLAN 1
- vypnout nepoužívané porty, **port security**, **DHCP snooping**, **BPDU Guard** (PSS 23)
- aktualizovat IOS, zálohovat konfiguraci, logovat na syslog
`
    },
    {
      n: 20,
      title: "STP-funkce, použití",
      body: `
> **Shrnutí:** **STP** (Spanning Tree Protocol, IEEE 802.1D) brání vzniku **smyček** v sítích s redundantními propoji mezi switchi. Zvolí **kořenový most (root bridge)**, spočítá nejlepší cesty k němu a nadbytečné porty **zablokuje**, takže vznikne strom bez smyček. Při výpadku linky zablokovaný port automaticky zapne. Moderní rychlá verze je **RSTP (802.1w)**.

## Proč je potřeba STP
![Redundantní topologie, ve které STP blokuje vybrané porty](img/pss/20-stp.png)
: Redundantní síť pěti switchů (ID-1 až ID-5). **ID-1 – Root-Bridge** je kořenový most, od kterého se počítá strom. Legenda je německy: **RP** = Root-Port (kořenový port, nejlevnější cesta ke kořeni), **DP** = Designated-Port (určený port pro daný segment), **BL** = Blocked Port (blokovaný port, fialově), **Pfadkosten** = cena cesty (modrá čísla u linek). Blokované porty přeruší smyčky a při výpadku linky se znovu otevřou.

**Redundantní** (zdvojené) propoje zvyšují odolnost – když jeden kabel nebo switch vypadne, provoz jde druhou cestou. Na 2. vrstvě ale způsobí smyčku. Ethernetový rámec **nemá TTL** (počítadlo, které by ho po čase zahodilo, jako má IP paket), proto by obíhal donekonečna:
- **Broadcastová bouře (broadcast storm)** – broadcasty se násobí, zahltí linky i CPU switchů → síť přestane fungovat během sekund
- **Nestabilita MAC tabulky** – stejná MAC se objevuje střídavě na různých portech a switch neví, kam doručovat
- **Duplicitní rámce** u příjemce

STP logicky vypne nadbytečné linky, ale **ponechá je jako zálohu**.

> **Analogie:** město má mezi čtvrtěmi několik mostů. Aby auta nekroužila dokola, správce nechá otevřené jen tolik mostů, aby se dalo dojet všude jedinou cestou, a ostatní uzavře závorou. Když se otevřený most poškodí, závoru na náhradním mostě zvedne.

### Jak smyčka vznikne – příklad
Tři switche SW1, SW2 a SW3 jsou propojeny do trojúhelníku. PC pošle broadcast (např. ARP dotaz). SW1 ho pošle na SW2 i SW3, ty ho pošlou dál sobě navzájem a zpět na SW1, který ho znovu rozešle… Každý průchod rámec zkopíruje, takže počet rámců roste, dokud linky a procesory switchů nejsou na 100 %. Síť „zamrzne“ a nepomůže nic kromě odpojení kabelu. Stejně snadno vznikne smyčka, když uživatel zapojí kabel z jedné zásuvky do druhé nebo připojí malý switch dvěma kabely.

### Historie
STP navrhla **Radia Perlman** v roce **1985** ve firmě DEC. Název *spanning tree* (kostra grafu) pochází z matematiky – strom, který propojuje všechny uzly bez jediné smyčky. Úkolem bylo, aby mosty (bridge) mohly být zapojeny redundantně bez rizika smyčky. Protokol se stal standardem **IEEE 802.1D** (1990). Kvůli pomalé konvergenci vzniklo v roce 2001 **RSTP (802.1w)** a pro velké sítě s mnoha VLAN **MSTP (802.1s)**. Dnes jsou RSTP i MSTP součástí normy 802.1Q.

## Pojmy
- **Bridge ID (BID)** – identifikátor switche = **priorita** (výchozí **32768**, nastavuje se po krocích 4096; nižší = „důležitější“) + **MAC adresa** switche; u PVST+ se k prioritě přičítá číslo VLAN
- **BPDU** (*Bridge Protocol Data Unit*) – zprávy, které si switche posílají kvůli STP („kdo je podle mě root a jak daleko k němu mám“); posílají se každé **2 s** (hello time)
- **Cena cesty (path cost)** – podle rychlosti linky; rychlejší linka = nižší cena. Ceny se po cestě ke kořeni sčítají.

| Rychlost | Cena (výchozí u Cisco) |
|---|---|
| 10 Mb/s | 100 |
| 100 Mb/s | 19 |
| 1 Gb/s | 4 |
| 10 Gb/s | 2 |

Novější varianta normy používá „dlouhé“ ceny (např. 20 000 pro 1 Gb/s), aby šlo rozlišit i rychlosti nad 10 Gb/s; princip je stejný.

## Algoritmus STP – krok za krokem
1. **Volba root bridge** – vyhrává switch s **nejnižším Bridge ID** (nejnižší priorita, při shodě nejnižší MAC). Všechny jeho porty jsou designated.
2. **Root porty** – každý ostatní switch zvolí **jeden port s nejnižší cenou cesty k rootu** (při shodě nejnižší BID souseda, pak nejnižší port ID souseda – odesílatele BPDU)
3. **Designated porty** – na každém segmentu jeden port, který má nejnižší cenu k rootu a předává provoz do segmentu
4. **Zbývající porty** se **zablokují** (alternate / blocking)

> Root bridge je vhodné **nastavit ručně** na výkonný páteřní switch – jinak vyhraje nejstarší switch s nejnižší MAC.

### Příklad výpočtu
- SW1 (priorita 32768, MAC …:11), SW2 (32768, …:22), SW3 (32768, …:33), všechny linky 1 Gb/s (cena 4).
- **Root bridge** = SW1, protože má při stejné prioritě nejnižší MAC.
- SW2 i SW3 mají přímou linku k SW1 s cenou 4 → ty porty jsou **root porty**.
- Na lince SW2–SW3 mají oba switche k rootu cenu 4. Rozhodne nižší Bridge ID → port na SW2 je **designated**, port na SW3 se **zablokuje**.
- Když spadne linka SW1–SW3, SW3 přestane dostávat BPDU, zablokovaný port projde stavy listening a learning a začne předávat – cesta vede přes SW2.

## Role portů
| Role | Význam |
|---|---|
| **Root port** | nejlepší cesta k root bridge (1 na switch, root ho nemá) – „můj port směrem ke kořeni“ |
| **Designated port** | předává provoz do segmentu (1 na segment; **segment** = jedna linka mezi dvěma switchi nebo ke koncovému zařízení) – „port směrem od kořene“ |
| **Alternate (blocked) port** | záložní cesta, neposílá data |
| **Backup port** | záloha na stejném segmentu (RSTP) |
| **Disabled** | administrativně vypnutý |

## Stavy portů (802.1D)
| Stav | Přijímá BPDU | Učí MAC | Předává data | Doba |
|---|---|---|---|---|
| **Blocking** | ano | ne | ne | max age 20 s (jak dlouho se čeká, než se zapomene poslední BPDU) |
| **Listening** | ano | ne | ne | forward delay 15 s (switch zjišťuje, jakou roli má port mít) |
| **Learning** | ano | ano | ne | forward delay 15 s (plní MAC tabulku, aby pak nemusel zaplavovat) |
| **Forwarding** | ano | ano | **ano** | – |
| **Disabled** | ne | ne | ne | – |

Konvergence klasického STP trvá **30–50 sekund** → proto vzniklo RSTP.

## Verze STP
| Protokol | Standard | Instancí | Konvergence | Poznámka |
|---|---|---|---|---|
| **STP** | 802.1D | 1 pro všechny VLAN | 30–50 s | původní |
| **PVST+** (*Per-VLAN Spanning Tree*) | Cisco | 1 **pro každou VLAN** | 30–50 s | rozložení zátěže mezi VLAN |
| **RSTP** | **802.1w** | 1 | **< 1–2 s** | stavy discarding, learning, forwarding |
| **Rapid PVST+** | Cisco | pro každou VLAN | rychlá | výchozí na novějších Cisco |
| **MSTP** (*Multiple STP*) | 802.1s | skupiny VLAN | rychlá | velké sítě se stovkami VLAN |

RSTP má jen tři stavy: **discarding, learning, forwarding** a typy portů **edge** (ke koncovému zařízení) a **point-to-point** (mezi switchi).

### Proč je RSTP rychlejší
- Neodpočítává pevné časovače, ale switche si nové stavy **dohodnou** výměnou zpráv **proposal / agreement** mezi sousedy na point-to-point linkách – přechod do forwarding trvá zlomek sekundy.
- Každý switch posílá BPDU sám (ne jen root) a výpadek souseda pozná po **3 nepřijatých hello** (6 s), u přímo připojené linky okamžitě po ztrátě signálu.
- **Alternate port** je předem připravený jako záloha root portu, při výpadku se rovnou přepne.
- Porty ke koncovým zařízením (**edge**) jdou do forwarding ihned (obdoba PortFast).

### Rozložení zátěže s PVST+
U PVST+ běží pro každou VLAN samostatný strom, takže lze zvolit **jiný root pro různé VLAN**:
- distribuční switch **D1** je root pro VLAN 10 a 30, **D2** pro VLAN 20 a 40,
- přístupové switche pak posílají provoz VLAN 10 přes uplink k D1 a VLAN 20 přes uplink k D2,
- obě linky se využívají a každá je zároveň zálohou té druhé.

U klasického STP s jednou instancí by jedna z linek stála nevyužitá.

## Doplňkové funkce
- **PortFast** – port ke koncovému zařízení přejde **okamžitě do forwarding** (PC nečeká 30 s na síť)
- **BPDU Guard** – port s PortFast, na který přijde BPDU, se vypne (**err-disabled**) → ochrana proti připojení cizího switche
- **Root Guard** – zabrání, aby se kořenem stal switch připojený na daný port (např. switch, který si někdo přinesl a má nízkou prioritu)
- **Loop Guard** (zabrání otevření blokovaného portu, když jen přestanou chodit BPDU kvůli chybě linky), **BPDU Filter** (port BPDU neposílá ani nepřijímá – nebezpečné), **UplinkFast / BackboneFast** (starší Cisco zrychlení, dnes nahrazené RSTP)

### Jak BPDU fungují
Root bridge každé 2 s posílá BPDU, ostatní switche je přeposílají dál s připočtenou cenou své linky. Když BPDU přestanou chodit (po **max age 20 s**) switche přepočítají strom. Když přijde **TCN** (Topology Change Notification), strom se nepřepočítává – switche jen zkrátí dobu uchování MAC adres v tabulce (na 15 s), aby se rychle naučily nové cesty.

## Konfigurace (Cisco)
~~~cisco
spanning-tree mode rapid-pvst
spanning-tree vlan 1,10,20 root primary
! nebo místo root primary ručně: spanning-tree vlan 1,10,20 priority 4096
!
interface range f0/1 - 20
 spanning-tree portfast
 spanning-tree bpduguard enable
!
interface g0/1
 spanning-tree vlan 10 cost 10
 spanning-tree guard root
~~~
- **root primary** nastaví prioritu tak, aby switch vyhrál (24576 nebo nižší), **root secondary** – záložní root (28672)

## Ověření
- **show spanning-tree** – root bridge, role a stavy portů, ceny
- **show spanning-tree vlan 10**
- **show spanning-tree summary**
- **show interfaces status err-disabled**

## Použití v praxi
- Každá síť s **redundantními propoji switchů** – kampusové a firemní LAN
- Ochrana proti **nechtěné smyčce** (uživatel propojí dvě zásuvky kabelem)
- V datových centrech se STP nahrazuje **EtherChannelem**, stohováním (stack), **MLAG/vPC** (dva switche se navenek tváří jako jeden, takže linky k oběma mohou být aktivní) nebo směrováním na 3. vrstvě, kde jsou aktivní všechny linky

### Jak poznat smyčku v praxi
- LED diody všech portů blikají současně a velmi rychle, síť je extrémně pomalá nebo nefunguje vůbec.
- Procesor switchů je na 100 %, správa přes SSH nereaguje.
- V logu jsou hlášky o **MAC flapping** (stejná MAC adresa střídavě na dvou portech).
- Ve Wiresharku je vidět obrovské množství stejných broadcastů.
- Řešení: odpojovat podezřelé linky, dokud se síť neuklidní, pak najít příčinu (vypnuté STP, PortFast mezi switchi, nespravovaný switch připojený dvakrát).

### Výhody a nevýhody STP
| Výhody | Nevýhody |
|---|---|
| umožní redundantní zapojení bez smyček | záložní linky stojí nevyužité (plýtvání kapacitou) |
| automatická reakce na výpadek linky | klasické STP konverguje pomalu (30–50 s) |
| ochrana proti chybám uživatelů | špatně zvolený root vede provoz neoptimálně |
| standard, funguje mezi výrobci | složitější ladění ve velkých sítích |

## Typické chyby a doporučení
- Root bridge zvolen náhodně (starý switch na kraji sítě) → provoz jde neoptimální cestou. **Nastavit root ručně** na jádrový/distribuční switch a záložní root na druhý.
- PortFast na portu mezi switchi → riziko smyčky. PortFast **jen na portech ke koncovým zařízením**, vždy s BPDU Guard.
- Vypnutí STP „protože zdržuje“ → při první smyčce padá celá síť. STP **nikdy nevypínat**.
- Různé verze STP na switchích → pomalejší konvergence, sjednotit na Rapid PVST+ nebo MSTP.
`
    },
    {
      n: 21,
      title: "VLAN - popis, routování mezi VLAN",
      body: `
> **Shrnutí:** **VLAN** (Virtual LAN) rozdělí jeden fyzický switch nebo síť switchů na více **logických sítí**. Každá VLAN je samostatná **broadcastová doména** a obvykle samostatná IP podsíť. Mezi switchi se VLAN přenášejí přes **trunk** s tagováním **802.1Q**. Komunikace mezi VLAN vyžaduje směrování: **router-on-a-stick** nebo **L3 switch se SVI**.

## Proč VLAN
> **Analogie:** VLAN je jako rozdělení jedné velké kancelářské budovy na oddělená patra s vlastními dveřmi. Lidé sedí ve stejné budově (na stejném switchi), ale do cizího patra se dostanou jen přes recepci (router), kde se kontroluje, kdo kam smí.

**Broadcastová doména** je část sítě, do které se doručí všesměrová zpráva (broadcast, např. dotaz ARP „kdo má tuto IP?“). Bez VLAN je celý switch jedna broadcastová doména – každý broadcast dostanou všechna zařízení.

- **Bezpečnost** – oddělení skupin (učitelé, studenti, hosté, servery, kamery)
- **Menší broadcastové domény** → méně zbytečného provozu, vyšší výkon
- **Flexibilita** – uživatel patří do VLAN podle funkce, ne podle místa připojení
- **Úspora HW** – jeden switch místo několika samostatných
- Snadnější správa, **QoS** (*Quality of Service* – přednost pro citlivý provoz, např. hlas z IP telefonů)

### Příklad – škola
| VLAN | Název | Podsíť | Kdo v ní je |
|---|---|---|---|
| 10 | UCITELE | 192.168.10.0/24 | počítače učitelů |
| 20 | STUDENTI | 192.168.20.0/24 | učebny |
| 30 | SERVERY | 192.168.30.0/24 | servery |
| 40 | HOSTE | 192.168.40.0/24 | Wi-Fi pro návštěvy |
| 99 | MGMT | 192.168.99.0/24 | správa switchů a AP |
| 999 | BLACKHOLE | – | nepoužívané porty |

Učitel i student mohou sedět ve stejné místnosti na stejném switchi, a přesto jsou v jiné síti. Mezi VLAN projde provoz jen přes router nebo L3 switch (switch, který umí i směrovat jako router), kde se nastaví pravidla (**ACL** – *Access Control List*, seznam povolených a zakázaných toků) – studenti se nedostanou k počítačům učitelů, hosté jen do internetu.

## Typy VLAN
| Typ | Popis |
|---|---|
| **Výchozí (default) VLAN 1** | všechny porty v ní jsou na začátku; nedoporučuje se ji používat pro data ani správu |
| **Datová (uživatelská)** | běžný provoz uživatelů |
| **Nativní (native)** | netagovaný provoz na trunku (výchozí VLAN 1 – doporučeno změnit na nepoužívanou) |
| **Management** | pro správu switchů (SVI) |
| **Hlasová (voice)** | IP telefony, priorita QoS |
| **Black hole / parking** | nepoužívané porty |

Rozsah ID: **1–4094** (normální 1–1005, rozšířený 1006–4094). VLAN 1002–1005 jsou rezervované pro staré technologie (Token Ring, FDDI) a nelze je smazat.

### Přiřazení zařízení do VLAN
- **Statické (podle portu)** – správce nastaví port do VLAN ručně. Nejčastější a nejjednodušší způsob.
- **Dynamické** – VLAN se přidělí podle přihlášení uživatele nebo MAC adresy přes **802.1X a RADIUS server** (centrální server, který ověřuje uživatele, typicky proti Active Directory). Notebook učitele dostane VLAN učitelů, ať se připojí do kterékoli zásuvky.
- **Hlasová VLAN** – na jednom portu je IP telefon a za ním PC; telefon posílá hlas tagovaný ve voice VLAN, PC netagovaná data v datové VLAN.
- U Wi-Fi se VLAN přiřazuje podle **SSID** (síť „Skola“ → VLAN 10, „Host“ → VLAN 40).

### Historie a standard
VLAN se objevily v 90. letech jako proprietární řešení výrobců (Cisco **ISL**, které rámec celý zapouzdřilo). V roce **1998** vznikl otevřený standard **IEEE 802.1Q**, který rámec jen doplní o 4bajtový tag a funguje mezi switchi všech výrobců. ISL se dnes už nepoužívá.

## Porty: access a trunk
- **Access port** – patří do **jedné VLAN**, připojuje koncové zařízení; rámce jsou **netagované**
- **Trunk port** – přenáší **více VLAN** po jedné lince mezi switchi nebo k routeru/serveru; rámce jsou **tagované**

### Tagování 802.1Q
Do ethernetového rámce se vloží **4bajtový tag** mezi zdrojovou MAC a EtherType:
- **TPID** 0x8100 (označení tagu)
- **PCP** 3 bity – priorita (QoS, 802.1p)
- **DEI** 1 bit – rámec smí být při zahlcení zahozen přednostně
- **VID 12 bitů** – číslo VLAN (2¹² = 4096 hodnot, 0 a 4095 jsou rezervované → max. 4094)

Rámce **nativní VLAN** jdou po trunku **bez tagu** – nativní VLAN musí být na obou koncích stejná. Existuje kvůli zařízením, která tagům nerozumějí; když na trunk dorazí netagovaný rámec, switch ho zařadí do nativní VLAN.

### DTP
**DTP** (Dynamic Trunking Protocol, Cisco) automaticky vyjednává trunk (režimy dynamic auto / desirable). Z bezpečnostních důvodů se vypíná: **switchport nonegotiate** a ruční nastavení režimu.

### Jak putuje rámec přes trunk
1. PC ve VLAN 10 pošle obyčejný rámec bez tagu na access port SW1.
2. SW1 ví, že port patří do VLAN 10, a pošle rámec na trunk – vloží do něj **4bajtový tag 802.1Q s VLAN ID 10**.
3. SW2 přijme rámec z trunku, podle tagu pozná VLAN 10, **tag odstraní** a pošle rámec jen na porty ve VLAN 10.
Koncová zařízení tedy o VLAN nevědí; tag existuje jen mezi switchi (výjimkou jsou servery s virtualizací nebo IP telefony).

## Konfigurace VLAN na switchi
~~~cisco
vlan 10
 name UCITELE
vlan 20
 name STUDENTI
vlan 99
 name MANAGEMENT
!
interface range f0/1 - 12
 switchport mode access
 switchport access vlan 10
interface range f0/13 - 24
 switchport mode access
 switchport access vlan 20
!
interface g0/1
 switchport mode trunk
 switchport trunk native vlan 999
 switchport trunk allowed vlan 10,20,99
 switchport nonegotiate
~~~
Význam: vytvoří se VLAN a pojmenují, porty 1–12 se přiřadí učitelům, 13–24 studentům, uplink g0/1 je trunk s nepoužívanou nativní VLAN 999, povolenými jen potřebnými VLAN a vypnutým DTP.

Ověření: **show vlan brief** (seznam VLAN a jejich portů), **show interfaces trunk** (které porty jsou trunk a jaké VLAN přenášejí), **show interfaces f0/1 switchport** (detail režimu portu).

## Směrování mezi VLAN (inter-VLAN routing)
![Router-on-a-stick: router s podrozhraními pro VLAN 10 a 20, trunk 802.1Q a switch](img/pss/21-ros.svg)
: Router je se switchem spojený **jediným kabelem**, který je nastavený jako **trunk 802.1Q**. Na routeru jsou dvě podrozhraní: G0/0.10 s adresou 192.168.10.1 pro VLAN 10 a G0/0.20 s adresou 192.168.20.1 pro VLAN 20 – každá adresa je výchozí bránou své VLAN. PC1 a PC2 jsou na switchi v access portech různých VLAN. Když PC1 posílá data PC2, jde rámec po trunku do routeru, ten ho přesměruje do VLAN 20 a pošle ho zpátky stejným kabelem.

Zařízení v různých VLAN jsou v různých sítích → potřebují **zařízení 3. vrstvy** (router nebo L3 switch, který pracuje s IP adresami) a výchozí bránu (adresu, na kterou počítač posílá vše, co nepatří do jeho sítě).

| Metoda | Princip | Výhody | Nevýhody |
|---|---|---|---|
| **Klasická (legacy)** | každá VLAN má vlastní fyzické rozhraní routeru | jednoduchá | mnoho portů a kabelů, neškáluje |
| **Router-on-a-stick** | jeden trunk k routeru, **podrozhraní** pro každou VLAN | levné, 1 kabel | linka a router jsou úzké hrdlo |
| **L3 switch + SVI** | switch směruje mezi **virtuálními rozhraními VLAN** | **nejrychlejší** (hardware), škáluje | dražší switch |

### Router-on-a-stick
~~~cisco
interface g0/0
 no shutdown
interface g0/0.10
 encapsulation dot1Q 10
 ip address 192.168.10.1 255.255.255.0
interface g0/0.20
 encapsulation dot1Q 20
 ip address 192.168.20.1 255.255.255.0
interface g0/0.99
 encapsulation dot1Q 99
 ip address 192.168.99.1 255.255.255.0
~~~
Význam: fyzické rozhraní se jen zapne, IP adresy jsou na **podrozhraních** (logických „podportech“ jednoho kabelu); \`encapsulation dot1Q 10\` říká, že podrozhraní zpracovává rámce s tagem VLAN 10. Port switche směrem k routeru musí být **trunk**.

### L3 switch se SVI
~~~cisco
ip routing
interface vlan 10
 ip address 192.168.10.1 255.255.255.0
 no shutdown
interface vlan 20
 ip address 192.168.20.1 255.255.255.0
 no shutdown
interface g0/1
 no switchport
 ip address 10.0.0.2 255.255.255.252
ip route 0.0.0.0 0.0.0.0 10.0.0.1
~~~
- **ip routing** zapne směrování; **interface vlan X** je SVI – virtuální rozhraní a brána dané VLAN; **no switchport** udělá z portu směrovaný (routed) port s vlastní IP adresou, např. k routeru do internetu; **ip route 0.0.0.0 …** je výchozí cesta do internetu
- Výhoda proti router-on-a-stick: směrování se děje přímo v čipech switche rychlostí portů a provoz nemusí dvakrát po jednom kabelu

Ve firmách se dnes používá hlavně **L3 switch** na distribuční vrstvě; router-on-a-stick v malých sítích a v laboratořích.

### Průběh komunikace mezi VLAN – příklad
PC učitele **192.168.10.20** (VLAN 10) tiskne na tiskárnu **192.168.30.50** (VLAN 30), směruje L3 switch:
1. PC zjistí, že tiskárna je v jiné síti, a pošle rámec na svou bránu **192.168.10.1** (SVI VLAN 10 na L3 switchi).
2. Rámec dorazí po trunku s tagem VLAN 10, L3 switch ho rozbalí a podívá se na cílovou IP.
3. Ve směrovací tabulce najde síť 192.168.30.0/24 jako **přímo připojenou** (SVI VLAN 30).
4. Zkontroluje **ACL** (smí VLAN 10 do VLAN 30?), pomocí ARP zjistí MAC tiskárny a pošle nový rámec do VLAN 30.
5. Odpověď jde stejnou cestou zpět.
Pokud by komunikaci studentů s tiskárnou učitelů zakazovalo ACL, paket by L3 switch v kroku 4 zahodil.

### Omezení provozu mezi VLAN pomocí ACL
~~~cisco
ip access-list extended STUDENTI-IN
 deny ip 192.168.20.0 0.0.0.255 192.168.10.0 0.0.0.255
 deny ip 192.168.20.0 0.0.0.255 192.168.99.0 0.0.0.255
 permit ip any any
interface vlan 20
 ip access-group STUDENTI-IN in
~~~
Studenti se nedostanou do sítě učitelů ani do management VLAN, ale internet a servery jim fungují. Pravidla se čtou shora dolů a platí první shoda; maska 0.0.0.255 (wildcard) znamená „poslední číslo adresy může být libovolné“. ACL je navázaný na SVI studentů ve směru **in** – kontroluje provoz přicházející ze sítě studentů.

## Řešení problémů
- Chybí VLAN v databázi switche → porty jsou neaktivní
- Port v **špatné VLAN**, chybná IP nebo brána u klienta
- Trunk nevznikl, VLAN není v **allowed** seznamu, **nesoulad nativní VLAN**
- Podrozhraní se špatným číslem v **encapsulation dot1Q**
- Na L3 switchi chybí **ip routing** nebo je SVI vypnuté (shutdown, žádný aktivní port ve VLAN)

## Bezpečnost VLAN
- **VLAN hopping** – útoky **switch spoofing** (DTP) a **double tagging** (nativní VLAN) – viz PSS 23
- Ochrana: vypnout DTP, nativní VLAN nepoužívaná, nepoužívané porty vypnout a dát do black hole VLAN
- Filtrování mezi VLAN pomocí **ACL** / firewallu

## Pokročilé technologie
- **Private VLAN** (PVLAN) – izolace zařízení uvnitř jedné VLAN (např. hotelové pokoje nebo servery v DMZ se nevidí navzájem, ale všechny vidí bránu).
- **VTP** (VLAN Trunking Protocol, Cisco) – automatická distribuce databáze VLAN mezi switchi. Je riskantní (switch s vyšším číslem revize může smazat VLAN v celé síti), proto se často nastavuje režim **transparent** nebo se vypíná.
- **VXLAN** (*Virtual Extensible LAN*) – rozšíření VLAN pro datová centra a cloud: rámce se zabalí do UDP a přenesou přes IP síť, identifikátor má **24 bitů** (asi 16 milionů sítí místo 4094).
- **802.1X** a dynamické přiřazení VLAN – viz výše, používá se ve firmách a na školách s přihlašováním přes RADIUS.
`
    },
    {
      n: 22,
      title: "Agregace linek - Etherchannel, PaGP, LACP, použití",
      body: `
> **Shrnutí:** **Agregace linek** spojí více fyzických linek mezi dvěma zařízeními do jedné **logické linky**. Tím se zvýší **propustnost** a zajistí **redundance** – při výpadku jedné linky provoz pokračuje po zbývajících. U Cisco se technologie nazývá **EtherChannel** a vyjednává se protokolem **PaGP** (Cisco) nebo **LACP** (standard IEEE 802.3ad / 802.1AX), případně staticky.

## Proč agregovat linky
![EtherChannel: několik fyzických linek spojených do jedné logické](img/pss/22-etherchannel.jpg)
: Switch 1 a Switch 2 jsou propojené čtyřmi linkami na portech 1–4, které jsou spojené do jednoho **EtherChannelu** (zelený/červený svazek). Popisek 802.1 odkazuje na trunk 802.1Q – po svazku jdou rámce více VLAN. Router je připojený ke Switch 2 a má adresy 10.0.1.1 pro VLAN 1 a 10.0.2.1 pro VLAN 2. STP vidí svazek jako jednu linku, takže žádný port neblokuje.

- Bez agregace by **STP zablokovalo** všechny paralelní linky kromě jedné
- EtherChannel se pro STP tváří jako **jedna linka** → všechny fyzické linky jsou aktivní
- **Vyšší kapacita** (např. 4 × 1 Gb/s = 4 Gb/s logicky) bez nákupu dražších 10G portů
- **Redundance** – výpadek linky nezpůsobí přepočet STP, jen se přerozdělí provoz
- Jednodušší konfigurace – nastavuje se logické rozhraní **Port-channel**

> **Analogie:** agregace je jako rozšíření silnice z jednoho pruhu na čtyři. Do města se najednou dostane víc aut, a když se jeden pruh uzavře kvůli nehodě, doprava jede dál ostatními. Jedno auto ale nepojede rychleji – stále jede jen jedním pruhem.

## Použití
- Propojení **switch–switch** (přístupová ↔ distribuční vrstva)
- Switch ↔ **server** (NIC teaming / bonding), switch ↔ **NAS**, switch ↔ router/firewall
- Názvy u jiných výrobců: **Link Aggregation, LAG, trunk (HPE), bond (Linux), teaming (Windows)**

### Příklad
Přístupový switch v patře má 48 uživatelů po 1 Gb/s a k distribučnímu switchi vedou dvě linky 1 Gb/s. Bez agregace by STP jednu linku zablokovalo a celé patro by sdílelo 1 Gb/s. Po spojení do EtherChannelu jsou aktivní **obě linky (2 Gb/s)**, a když jedna spadne (vadný kabel, modul), provoz během zlomku sekundy přejde na druhou bez přepočtu STP. Podobně server se dvěma síťovými kartami v teamu přežije výpadek karty, kabelu i portu switche.

### Historie a standardy
- Na počátku měl každý výrobce vlastní řešení – Cisco **EtherChannel** s protokolem **PaGP** (90. léta).
- V roce **2000** vznikl standard **IEEE 802.3ad** s protokolem **LACP**, v roce 2008 byl přesunut do samostatné normy **IEEE 802.1AX**.
- Díky LACP lze agregovat linky mezi zařízeními různých výrobců (Cisco switch ↔ HPE server ↔ Synology NAS).

### Agregace, nebo rychlejší linka?
| | **EtherChannel 4 × 1 Gb/s** | **Jedna linka 10 Gb/s** |
|---|---|---|
| Propustnost | 4 Gb/s celkem, max. 1 Gb/s na tok | 10 Gb/s i pro jeden tok |
| Redundance | ano (výpadek 1 linky = 3 Gb/s) | ne (výpadek = úplná ztráta) |
| Cena | využije stávající porty | nutné 10G porty a moduly |
| Ideální řešení | | **2 × 10 Gb/s v EtherChannelu** – výkon i redundance |

Počet linek v kanálu se doporučuje volit **2, 4 nebo 8**, protože hash rozděluje provoz do 8 „košů“ a při jiném počtu linek je rozložení nerovnoměrné.

## Rozdělení zátěže (load balancing)
- Provoz se **nerozkládá po jednotlivých rámcích**, ale podle **hashe** z adres (zdrojová/cílová MAC, IP, porty). **Hash** je tu jednoduchý výpočet, který z adres udělá číslo a podle něj vybere linku – stejné adresy dají vždy stejnou linku.
- Jeden tok (jedno spojení) jde vždy **jednou linkou** → jedno spojení nikdy nepřekročí rychlost jedné linky
- Nastavení: **port-channel load-balance src-dst-ip** (hash ze zdrojové i cílové IP adresy)

- Příklad: zálohovací server kopíruje velký soubor jedním TCP spojením přes kanál 4 × 1 Gb/s → přenos poběží jen **1 Gb/s**, protože celé spojení jde jednou linkou. Více uživatelů s různými adresami už se ale rozloží na všechny linky.
- Proč ne po rámcích: rámce jednoho spojení by mohly dorazit v **jiném pořadí** a TCP by to považovalo za ztrátu paketů.
- Metodu hashe volíme podle provozu – mezi dvěma routery mají všechny rámce stejné MAC adresy, proto je lepší hash z **IP adres a portů**.

## Podmínky vytvoření EtherChannelu
Všechny porty ve skupině musí mít **stejné**:
- **rychlost a duplex**
- **režim** (všechny access, nebo všechny trunk)
- **access VLAN**, resp. **nativní VLAN a povolené VLAN** na trunku
- typ média
- Max. **8 aktivních** portů ve skupině (LACP navíc až 8 v záloze – hot standby; záložní port se zapojí, když aktivní vypadne)

Pokud se nastavení portů liší, switch je do kanálu nezařadí (stav suspended) – ochrana proti tomu, aby provoz některé VLAN „mizel“ jen na jedné z linek.

## Protokoly a režimy
| Protokol | Režimy | Kombinace, které vytvoří kanál |
|---|---|---|
| **Statický (bez protokolu)** | **on** | on + on |
| **PaGP** (Port Aggregation Protocol, **Cisco**) | **desirable** (aktivně vyjednává), **auto** (pasivně čeká) | desirable + desirable, desirable + auto |
| **LACP** (Link Aggregation Control Protocol, **IEEE 802.1AX**, dříve 802.3ad) | **active** (aktivně vyjednává), **passive** (čeká) | active + active, active + passive |

- auto + auto a passive + passive kanál **nevytvoří** (nikdo nezačne)
- Protokoly **nelze kombinovat** (PaGP s LACP); režim **on** s protokolem také ne
- Statický režim **on** nekontroluje druhou stranu → chyba v zapojení může způsobit smyčku

### PaGP vs. LACP
| | **PaGP** | **LACP** |
|---|---|---|
| Standard | proprietární Cisco | otevřený IEEE |
| Spolupráce s jinými výrobci | ne | **ano** |
| Záložní porty | ne | ano (až 8 hot-standby) |
| Doporučení | starší Cisco sítě | **dnes preferovaný** |

### Jak LACP vyjednává
Oba switche si na každém portu vyměňují zprávy **LACPDU** (*LACP Data Unit*, malé řídicí rámce; každou 1 s nebo 30 s). Porovnají si ID systému, číslo skupiny a parametry portů. Port se do kanálu zařadí, jen když protějšek potvrdí, že patří do stejné skupiny na **stejném** sousedním zařízení. Kdyby technik omylem zapojil kabel do jiného switche, LACP port nepřidá a nevznikne smyčka – proto je LACP bezpečnější než statický režim **on**. Když LACPDU přestanou chodit, port se z kanálu vyřadí.

## Konfigurace (Cisco, LACP)
~~~cisco
interface range g0/1 - 2
 shutdown
 channel-group 1 mode active
 no shutdown
!
interface port-channel 1
 switchport mode trunk
 switchport trunk allowed vlan 10,20,99
~~~
- Význam: porty g0/1 a g0/2 se na chvíli vypnou (aby se během změny nic nerozbilo), zařadí se do skupiny 1 s LACP v režimu active a zapnou se. Vznikne logické rozhraní **port-channel 1**, které se nastaví jako trunk.
- Pro PaGP: **channel-group 1 mode desirable**; staticky: **mode on**
- Nastavení trunku se dělá na rozhraní **port-channel** a přenese se na členy
- L3 EtherChannel: na port-channel **no switchport** a IP adresa (svazek pak funguje jako jedno směrované rozhraní, např. mezi dvěma L3 switchi)

## Ověření a řešení problémů
| Příkaz | Účel |
|---|---|
| **show etherchannel summary** | přehled skupin; příznaky **SU** = L2, v provozu; **P** = port v kanálu; **s / D** = suspended / down |
| **show etherchannel port-channel** | podrobnosti kanálu |
| **show interfaces port-channel 1** | stav a rychlost logického rozhraní |
| **show lacp neighbor** / **show pagp neighbor** | protějšek |

Časté chyby: nesoulad VLAN nebo režimu portů, kombinace auto + auto / passive + passive, různé protokoly, různé rychlosti.

### Ukázka výpisu
~~~cisco
SW1# show etherchannel summary
Flags:  D - down        P - bundled in port-channel
        I - stand-alone s - suspended
        S - Layer2      U - in use
Group  Port-channel  Protocol    Ports
------+-------------+-----------+---------------
1      Po1(SU)         LACP      Gi0/1(P)    Gi0/2(P)
2      Po2(SD)         LACP      Gi0/3(s)    Gi0/4(s)
~~~
- **Po1(SU)** – kanál 2. vrstvy je v provozu, oba porty jsou v kanálu (**P**).
- **Po2(SD)** – kanál je dole, porty jsou **suspended** – typicky nesoulad nastavení (jiné VLAN, jiný režim trunku) nebo protějšek nemá LACP zapnutý.
- Postup opravy: porovnat \`show run interface\` obou stran, sjednotit nastavení, porty vypnout a zapnout.

## Výhody a nevýhody agregace
| Výhody | Nevýhody |
|---|---|
| vyšší propustnost bez nového hardwaru | jedno spojení nezrychlí |
| redundance, rychlé přepnutí při výpadku linky | obě strany musí mít shodné nastavení |
| STP vidí jednu linku, žádné blokované porty | při agregaci do jednoho switche nechrání před jeho výpadkem |
| jednodušší správa (jedno logické rozhraní) | nerovnoměrné rozložení při malém počtu toků |

## Agregace u serverů a NAS
- Na Linuxu **bonding**, na Windows Serveru **NIC Teaming**, u NAS „agregace linek“ v nastavení sítě.
- Režim **802.3ad (LACP)** vyžaduje podporu na switchi; režim **active-backup** funguje s jakýmkoli switchem, ale aktivní je jen jedna karta.
- Typické použití: virtualizační server se 2–4 porty v teamu, NAS obsluhující více uživatelů najednou.

## Pokročilé varianty
- **Stack / VSS / StackWise Virtual** – dva switche propojené speciálním kabelem se spravují a chovají jako jeden logický → EtherChannel vede do dvou fyzických switchů
- **MLAG / vPC** (*Multi-Chassis LAG*, Cisco Nexus) – agregace přes dva nezávislé switche (každý se spravuje zvlášť, jen si synchronizují stav), takže svazek přežije i výpadek celého switche
- Linux **bonding** režimy (802.3ad, active-backup, balance-alb), Windows **NIC Teaming**
`
    },
    {
      n: 23,
      title: "Zabezpečení switche – zmírnění útoků na VLAN, ARP, DHCP, STP",
      body: `
> **Shrnutí:** Útoky na 2. vrstvě míří na switche a protokoly LAN – lze přes ně odposlouchávat provoz, přesměrovat ho přes útočníka (MITM) nebo síť vyřadit. Hlavní útoky: **MAC flooding, VLAN hopping, DHCP starvation a spoofing, ARP spoofing, útoky na STP**. Obrana: **port security, správná konfigurace trunků, DHCP snooping, DAI, IP Source Guard, BPDU Guard a Root Guard**, plus vypnutí nepoužívaných portů.

## Proč je 2. vrstva zranitelná
- Protokoly LAN (Ethernet, ARP, DHCP, STP, DTP) vznikly v době, kdy se v místní síti všem **důvěřovalo** – nemají žádné ověřování. Kdo je připojený do zásuvky, může posílat libovolné rámce.
- Firewall na hranici sítě chrání před internetem, ale útok zevnitř LAN **vůbec nevidí** – útočník (nebo nakažený počítač) je už „za ním“.
- Útoky jsou snadné: stačí notebook a volně dostupné nástroje. Riziko představují i **neodborné chyby** – uživatel zapojí domácí router s DHCP serverem nebo vytvoří smyčku.
- Proto se zabezpečení dělá přímo na **přístupových switchích** (do nich jsou zapojené koncové počítače), na každém portu.

> **Analogie:** firewall je hlídač u vchodu do budovy. Útoky na 2. vrstvě se ale dějí uvnitř – jako když se někdo uvnitř budovy převlékne za doručovatele a začne přebírat cizí poštu. Proto potřebuje kontrolu i každá chodba (port switche).

## Přehled útoků a obrany
| Útok | Cíl | Princip | Ochrana |
|---|---|---|---|
| **MAC flooding** | tabulka MAC | zahlcení tabulky falešnými MAC → switch rozesílá rámce na všechny porty jako hub | **port security** |
| **VLAN hopping** | VLAN | přístup do cizí VLAN (DTP, dvojité tagování) | vypnout DTP, změnit nativní VLAN |
| **DHCP starvation** | DHCP server | vyčerpání poolu falešnými žádostmi | port security, DHCP snooping (rate limit) |
| **DHCP spoofing** | klienti | podvržený DHCP server rozdává falešnou bránu/DNS | **DHCP snooping** |
| **ARP spoofing (poisoning)** | ARP tabulky | falešné ARP odpovědi → provoz jde přes útočníka | **Dynamic ARP Inspection** |
| **IP/MAC spoofing** | identita | podvržení adresy jiného zařízení | **IP Source Guard** |
| **Útok na STP** | topologie | útočník se vydává za root bridge | **BPDU Guard, Root Guard** |
| **CDP/LLDP reconnaissance** (průzkum) | informace | z ohlášení, která switch posílá sousedům, útočník zjistí model a verzi IOS a hledá k ní známé chyby | vypnout CDP/LLDP na koncových portech |

**MITM** (*Man-in-the-Middle*, „muž uprostřed“) – útočník se dostane mezi oběť a cíl, provoz čte nebo mění a posílá dál, takže oběť nic nepozná.

## Základní zabezpečení portů
~~~cisco
interface range f0/10 - 24
 switchport mode access
 switchport access vlan 999
 shutdown
~~~
- Nepoužívané porty **vypnout** a dát do nepoužívané (**black hole**) VLAN
- Uživatelské porty natvrdo **access**, žádné vyjednávání trunku

## Port security (proti MAC flooding a starvation)
Omezí počet a určí povolené MAC adresy na portu.
~~~cisco
interface f0/1
 switchport mode access
 switchport port-security
 switchport port-security maximum 2
 switchport port-security mac-address sticky
 switchport port-security violation restrict
 switchport port-security aging time 10
~~~
| Režim porušení | Zahodí rámce | Log/SNMP | Vypne port |
|---|---|---|---|
| **protect** | ano | ne | ne |
| **restrict** | ano | ano | ne |
| **shutdown** (výchozí) | ano | ano | **ano – err-disabled** |

- Význam: port je access, port security zapnuté, povolené jsou nejvýše 2 MAC adresy (např. IP telefon a PC), naučí se automaticky, při porušení se cizí rámce zahodí a zaloguje se to
- **sticky** – naučené MAC se zapíší do konfigurace (po uložení přežijí restart)
- **err-disabled** – stav, kdy switch port sám vypne kvůli bezpečnostní chybě; zůstane vypnutý, dokud ho správce neobnoví
- Obnova err-disabled portu: **shutdown** + **no shutdown**, nebo **errdisable recovery cause psecure-violation**
- Ověření: **show port-security interface f0/1**, **show port-security address**

### Jak probíhá MAC flooding
Útočník spustí nástroj, který každou sekundu pošle tisíce rámců s náhodnými zdrojovými MAC adresami. Switch se je všechny „naučí“, až se tabulka (např. 8 000 záznamů) zaplní. Rámce pro skutečná zařízení, která už v tabulce nejsou, pak switch posílá na **všechny porty** – útočník je zachytí programem Wireshark a vidí cizí komunikaci. Port security s limitem 2 MAC adres takový útok zastaví hned na prvním portu.

## Zmírnění VLAN hopping
**VLAN hopping** („přeskakování VLAN“) je útok, při kterém se útočník dostane do VLAN, do které nepatří.

1. **Switch spoofing** – útočník předstírá switch a vyjedná pomocí **DTP** (Cisco protokol pro automatické vytvoření trunku) **trunk** → vidí všechny VLAN.
   Ochrana: **switchport mode access** na uživatelských portech, na trunku **switchport nonegotiate**.
2. **Double tagging** – útočník v nativní VLAN pošle rámec se dvěma tagy; první switch odstraní vnější tag a pošle rámec dál s vnitřním → rámec se dostane do cizí VLAN (jen jednosměrně).
   Ochrana: **nativní VLAN** změnit na **nepoužívanou** (např. 999), případně **vlan dot1q tag native**.
~~~cisco
interface g0/1
 switchport mode trunk
 switchport nonegotiate
 switchport trunk native vlan 999
 switchport trunk allowed vlan 10,20,99
~~~

## DHCP snooping
DHCP (*Dynamic Host Configuration Protocol*) automaticky přiděluje počítačům IP adresu, masku, bránu a DNS. Proces má 4 kroky: DISCOVER (klient hledá server), OFFER (server nabízí adresu), REQUEST (klient ji žádá), ACK (server potvrzuje).

Switch rozlišuje **důvěryhodné (trusted)** porty (vedou k DHCP serveru) a **nedůvěryhodné (untrusted)**. Na untrusted portech zahazuje serverové zprávy (OFFER, ACK) a vede **tabulku vazeb** (MAC – IP – VLAN – port), kterou využívá DAI a IP Source Guard.
~~~cisco
ip dhcp snooping
ip dhcp snooping vlan 10,20
interface g0/1
 ip dhcp snooping trust
interface range f0/1 - 24
 ip dhcp snooping limit rate 6
~~~
Význam: snooping se zapne globálně a pro VLAN 10 a 20, uplink k serveru je trusted, na uživatelských portech smí přijít nejvýše 6 DHCP zpráv za sekundu.

Ověření: **show ip dhcp snooping**, **show ip dhcp snooping binding** (tabulka vazeb).

### Jak probíhá DHCP útok
1. **Starvation** – útočník pošle stovky žádostí DHCP DISCOVER s falešnými MAC a vyčerpá všechny adresy v poolu. Skutečné počítače pak adresu nedostanou.
2. **Spoofing** – útočník spustí vlastní DHCP server a nabízí klientům adresu, ve které je jako **výchozí brána a DNS uveden on sám**. Veškerý provoz obětí pak jde přes něj (MITM) a může je přesměrovat na falešné weby.
DHCP snooping zahodí nabídky z untrusted portů a omezí počet DHCP zpráv za sekundu.

## Dynamic ARP Inspection (DAI)
![ARP spoofing: útočník podvrhne svou MAC adresu místo brány](img/pss/23-arp.svg)
: Horní část (Routing under normal operation) ukazuje běžný stav: uživatel v LAN posílá data přes switch rovnou na bránu (LAN Gateway) a do internetu. Dolní část (Routing subject to ARP cache poisoning) ukazuje útok: útočník (Malicious User) rozeslal podvržené odpovědi ARP, takže uživatel i brána posílají provoz jemu. Útočník data přečte a pošle dál – vzniká útok **man-in-the-middle**.

**ARP** (*Address Resolution Protocol*) zjišťuje k IP adrese MAC adresu („kdo má 10.0.0.1?“). Nemá žádné ověření – počítač uvěří každé odpovědi, i nevyžádané.

**DAI** kontroluje ARP zprávy na nedůvěryhodných portech podle tabulky **DHCP snooping** – ARP zprávu (požadavek i odpověď) s nesouhlasící dvojicí IP–MAC zahodí. Brání **ARP spoofingu** a MITM.
~~~cisco
ip arp inspection vlan 10,20
ip arp inspection validate src-mac dst-mac ip
interface g0/1
 ip arp inspection trust
~~~

### Jak probíhá ARP spoofing
Útočník (IP 10.0.0.66, MAC AA) posílá oběti opakovaně ARP odpovědi „IP 10.0.0.1 (brána) má MAC AA“ a bráně „IP oběti má MAC AA“. Obě strany si přepíší ARP tabulku a posílají provoz útočníkovi, který ho čte a přeposílá dál – oběť nic nepozná. DAI porovná ARP odpověď s tabulkou DHCP snoopingu: IP 10.0.0.1 k MAC AA nepatří → zpráva se zahodí a zaloguje.

## IP Source Guard
Na portu povolí jen provoz se **zdrojovou IP**, kterou zařízení dostalo z DHCP → brání podvržení adresy. Kontrola i **MAC** vyžaduje \`ip verify source port-security\` (se zapnutým port-security).
~~~cisco
interface f0/1
 ip verify source
~~~

## Ochrana STP
Útočník připojí switch (nebo software) a vysílá **BPDU** (řídicí zprávy STP) s nižší prioritou → stane se rootem a provoz jde přes něj, nebo způsobí neustálé přepočty.
~~~cisco
interface range f0/1 - 24
 spanning-tree portfast
 spanning-tree bpduguard enable
interface g0/2
 spanning-tree guard root
~~~
- **PortFast** – port ke koncovému zařízení přejde hned do stavu forwarding bez čekání na STP (počítač se připojí okamžitě)
- **BPDU Guard** – port s PortFast se při přijetí BPDU vypne (err-disabled); na portu k počítači se BPDU nikdy nemají objevit
- **Root Guard** – port nesmí vést ke kořenu; při lepším BPDU přejde do stavu root-inconsistent
- Globálně: **spanning-tree portfast bpduguard default**

## Další opatření
- Bezpečná správa: **SSH místo Telnetu**, silná hesla, **AAA / RADIUS / TACACS+** (centrální ověřování správců – *Authentication, Authorization, Accounting*: kdo jsi, co smíš, co jsi dělal), management VLAN, ACL na VTY (kdo se smí připojit na správu)
- **802.1X** – ověření zařízení/uživatele před povolením přístupu na port (**NAC** – *Network Access Control*, řízení přístupu do sítě)
- Vypnout nepotřebné služby (CDP na koncových portech, HTTP server)
- **Storm control** – omezení broadcastových bouří
- Logování (**Syslog** – centrální sběr hlášek ze zařízení), **SNMPv3** (monitorování se šifrováním a ověřením), aktualizace IOS, fyzické zabezpečení rozvaděčů

## 802.1X podrobněji
**IEEE 802.1X** řeší základní slabinu – port switche pustí do sítě kohokoli, kdo zapojí kabel. S 802.1X port zpočátku propouští jen ověřovací zprávy.
| Role | Kdo to je | Úkol |
|---|---|---|
| **Supplicant** | počítač nebo telefon uživatele | předloží přihlašovací údaje nebo certifikát |
| **Authenticator** | switch nebo AP | předává zprávy (**EAP** – *Extensible Authentication Protocol*, rámec pro různé způsoby přihlášení) a podle výsledku otevře port |
| **Authentication server** | **RADIUS** (Windows NPS, FreeRADIUS, Cisco ISE) | ověří uživatele proti Active Directory |

- Po úspěšném ověření může RADIUS switchi poslat i **číslo VLAN**, do které má port zařadit (dynamická VLAN).
- Zařízení, která 802.1X neumí (tiskárny, kamery), se ověřují podle MAC adresy (**MAB**) – slabší, ale lepší než nic.
- Stejný princip se používá u **WPA2/WPA3-Enterprise** na Wi-Fi.

## Storm control
~~~cisco
interface range f0/1 - 24
 storm-control broadcast level 5.00
 storm-control multicast level 10.00
 storm-control action trap
~~~
Když broadcasty překročí 5 % kapacity portu, switch zahazuje veškerý broadcast na portu až do konce měřicího intervalu (1 s) a pošle upozornění. Omezí to dopad smyčky nebo zavirovaného počítače na zbytek sítě.

## Na co si dát při nasazení pozor
- **DAI a IP Source Guard závisí na DHCP snoopingu** – zařízení se **statickou adresou** (servery, tiskárny) v tabulce vazeb nejsou, a proto by jejich provoz byl zablokován. Řešení: statické vazby (\`ip source binding\`) nebo **ARP ACL**.
- Port k DHCP serveru nebo k dalšímu switchi musí být **trusted**, jinak klienti nedostanou adresu.
- Port security s limitem 1 MAC na portu, kde je IP telefon a za ním PC, port vypne – limit musí odpovídat skutečnosti.
- Opatření zavádět **postupně** a s logováním (režim restrict), teprve pak tvrdé vypínání portů.

## Doporučený postup zabezpečení přístupového switche
1. Nepoužívané porty vypnout a přesunout do black hole VLAN.
2. Uživatelské porty: **access**, **port security**, **PortFast + BPDU Guard**.
3. Trunky: ručně, **nonegotiate**, nativní VLAN nepoužívaná, povolené jen potřebné VLAN.
4. Zapnout **DHCP snooping**, potom **DAI** a **IP Source Guard** (závisí na tabulce snoopingu).
5. **Root Guard** na portech, kde nesmí být root, **storm control**.
6. Bezpečná správa (SSH, AAA, management VLAN), logování a zálohy konfigurace.
7. Ideálně **802.1X** – do sítě se dostane jen ověřené zařízení.
`
    },
    {
      n: 24,
      title: "Návrh malé LAN – VLANy, řešení WLAN, izolace sítí, bezpečnost",
      body: `
> **Shrnutí:** Návrh malé sítě (např. škola, menší firma) začíná **analýzou požadavků**, pokračuje **topologií, adresním plánem a rozdělením do VLAN**, řešením **Wi-Fi** a nakonec **zabezpečením** a dokumentací. Cílem je spolehlivá, bezpečná a rozšiřitelná síť, ve které jsou oddělené skupiny uživatelů a zařízení.

## 1. Analýza požadavků
Návrh sítě připomíná stavbu domu: nejdřív je potřeba vědět, kolik lidí v něm bude bydlet a co potřebují, pak se kreslí plán a teprve nakonec se staví. Chyby v plánu se později opravují velmi draze (např. chybějící kabel ve zdi).

- Počet uživatelů a zařízení (PC, notebooky, mobily, tiskárny, kamery, IoT), **budoucí růst** (rezerva 20–30 %)
- Služby: internet, sdílené soubory, tisk, e-mail, VoIP, kamerový systém
- Kde jsou místnosti, kudy povedou kabely, kde bude rozvaděč
- Požadavky na **dostupnost** (záložní linka, UPS), **bezpečnost**, rozpočet
- Wi-Fi: plocha, počet současných klientů, síť pro hosty

### Zadání – příklad
Malá střední škola: 1 budova, 3 patra, 6 učeben po 20 PC, 40 zaměstnanců, server se školním systémem, 15 tiskáren, 20 kamer, Wi-Fi v celé budově pro studenty, učitele i hosty, připojení 1 Gb/s. Požadavky: studenti nesmí do sítě zaměstnanců, hosté jen do internetu, kamery bez přístupu do internetu, výpadek jednoho switche nesmí odstavit celou školu.

Z analýzy vyplývá: asi 250 kabelových zásuvek + rezerva, 15–20 **AP** (*Access Point* – přístupový bod Wi-Fi), několik VLAN, firewall s filtrováním webu, **UPS** (záložní zdroj s bateriemi) v rozvaděči.

## 2. Topologie a prvky
Typický návrh malé sítě – **rozšířená hvězda**:
~~~text
          Internet (ISP)
               |
        [Firewall / router]  ── DMZ (webserver)
               |  trunk
          [Core / L3 switch]
         /        |         \\
 [Access SW1] [Access SW2] [Access SW3 PoE]
   učebna      kancelář      AP, kamery, telefony
~~~
- **Firewall/router** – **NAT** (překlad privátních adres na veřejnou), **VPN** (šifrovaný přístup zvenku), filtrování mezi zónami
- **DMZ** (*demilitarizovaná zóna*) – samostatná síť pro servery dostupné z internetu, oddělená od vnitřní sítě
- **Core switch** (páteřní) – centrální switch, do kterého se sbíhají všechny ostatní
- **L3 switch** (nebo router-on-a-stick) – směrování mezi VLAN
- **Přístupové switche** spravované (lze je konfigurovat – VLAN, zabezpečení), s **PoE** (*Power over Ethernet* – napájení zařízení přímo datovým kabelem) pro AP a kamery
- **Strukturovaná kabeláž** Cat6/6a (kabely vedou z každé zásuvky do rozvaděče, kde končí v patch panelu), mezi budovami optika
- Redundance podle rozpočtu: dvě uplinky (EtherChannel), záložní internet (LTE), UPS

### Výběr prvků – na co myslet
| Prvek | Parametry pro výběr |
|---|---|
| **Firewall/router** | propustnost se zapnutým **IPS** (systém, který rozpozná a zablokuje útok) a VPN (ne jen „holý“ výkon z katalogu), počet VPN uživatelů, licence |
| **Core switch** | L3, 10G uplinky (**SFP+** – zásuvné moduly pro optiku nebo metaliku 10 Gb/s), redundantní zdroj, stack |
| **Access switche** | 24/48 portů, spravované, **PoE+ rozpočet** (celkový výkon ve wattech, který switch dokáže dodat všem napájeným zařízením) pro AP, kamery a telefony, 2 uplinky |
| **AP** | Wi-Fi 6/6E, centrální správa, PoE napájení |
| **Kabeláž** | Cat6a k AP (rezerva pro 10G a vyšší PoE), optika mezi rozvaděči |
| **Napájení** | UPS pro rozvaděč, výdrž pro bezpečné vypnutí |

Při výběru se zohledňuje i **cena licencí a podpory**, jednotný výrobce (jednodušší správa) a rezerva portů 20–30 %.

## 3. VLAN a adresní plán
| VLAN | Název | Síť | Brána | Hostů | Poznámka |
|---|---|---|---|---|---|
| 10 | ZAMESTNANCI | 10.10.10.0/24 | .1 | 254 | PC, notebooky |
| 20 | STUDENTI | 10.10.20.0/23 | .1 | 510 | učebny, Wi-Fi studentů |
| 30 | SERVERY | 10.10.30.0/27 | .1 | 30 | statické adresy |
| 40 | TISK_IOT | 10.10.40.0/26 | .1 | 62 | tiskárny, kamery |
| 50 | HOSTE | 10.10.50.0/24 | .1 | 254 | jen internet |
| 99 | MANAGEMENT | 10.10.99.0/27 | .1 | 30 | switche, AP, iDRAC (vzdálená správa serverů) |
| 999 | NATIVE / BLACKHOLE | – | – | – | nepoužívané porty |

- Brána = první použitelná adresa sítě (.1), statické adresy (servery, tiskárny) mimo DHCP pool nebo jako rezervace
- **DHCP** na routeru/serveru, pro každou VLAN vlastní pool (rozsah adres k přidělení). DHCP žádost je broadcast a nepřejde do jiné VLAN, proto ji L3 switch přepošle na server – **DHCP relay** (\`ip helper-address\`)
- Podsítě dle **VLSM** (*Variable Length Subnet Mask* – každá síť má masku podle své velikosti, např. /23 pro 510 studentů, /27 pro 30 serverů), plán rozšiřitelný a **zdokumentovaný**
- Pojmenování zařízení (SW-UCEBNA-1) a portů

### Jak se adresní plán sestavuje
1. Spočítat zařízení v každé skupině a přidat rezervu na růst.
2. Zvolit privátní rozsah (10.0.0.0/8 nebo 172.16.0.0/12 – méně kolizí s domácími sítěmi při VPN než 192.168.0.0/16).
3. Pro každou VLAN zvolit masku podle počtu zařízení (VLSM), sítě seřadit od největší.
4. Bránu dát vždy na stejnou pozici (.1), DHCP pool např. .50–.250, statické adresy na začátek.
5. Ideálně zakódovat VLAN do adresy (VLAN 20 → 10.10.20.0) – snadná orientace.

## 4. Řešení WLAN
- Počet a umístění AP podle **site survey** (průzkum signálu v budově) – plánovat **kapacitu** (klienti na AP), ne jen pokrytí
- **Kontroler / cloudová správa** pro více AP – jednotná konfigurace, **roaming** (plynulé přepojení zařízení na bližší AP při chůzi po budově)
- Pásma: **5 GHz / 6 GHz** pro výkon, 2,4 GHz pro dosah a starší zařízení; kanály na 2,4 GHz **1, 6, 11** (jediné tři, které se navzájem nepřekrývají)
- **SSID** je název Wi-Fi sítě; jedno AP může vysílat více SSID a každé posílat do jiné VLAN:
- Více SSID mapovaných do VLAN:

| SSID | Zabezpečení | VLAN |
|---|---|---|
| SKOLA | **WPA2/WPA3-Enterprise (802.1X, RADIUS)** – účty uživatelů | 10 / 20 podle skupiny (dynamická VLAN) |
| HOSTE | WPA2/WPA3-Personal nebo **captive portal** (přihlašovací webová stránka po připojení, jako v hotelu), **izolace klientů** | 50 |
| IOT | WPA2-PSK, vlastní heslo | 40 |

- AP připojené přes **trunk** a napájené **PoE**, management AP ve VLAN 99

### Postup návrhu Wi-Fi
- **Site survey** – prohlídka nebo měření v budově (překážky: betonové zdi, kov, výtahy), plánovací software s půdorysem.
- Počítat **kapacitu**: v učebně 30 zařízení najednou → jedno AP na učebnu.
- Výkon vysílání nastavit nižší a AP dát hustěji – lepší roaming a méně rušení než několik silných AP.
- Sousední AP na **různých kanálech**, centrální kontroler je přidělí automaticky.

## 5. Izolace sítí
- Každá skupina ve vlastní VLAN = vlastní **broadcastová doména**
- Mezi VLAN **filtrovat provoz** (ACL na L3 switchi nebo firewall):
  - **HOSTE** – jen internet, žádný přístup do vnitřních sítí
  - **STUDENTI** – internet + vybrané servery (web, tisk), ne do sítě zaměstnanců
  - **IOT/kamery** – jen na svůj server (**NVR** – *Network Video Recorder*, záznamové zařízení kamer), bez internetu; IoT zařízení mívají slabé zabezpečení a málo aktualizací, proto se izolují
  - **MANAGEMENT** – přístup pouze z PC správců
- **DMZ** pro servery dostupné z internetu
- **Client isolation** na Wi-Fi pro hosty (klienti nevidí jeden druhého)

## 6. Bezpečnost
- **Firewall** s pravidlem **default deny** (co není výslovně povoleno, je zakázáno), IPS, filtrování webu
- Switche: **port security, DHCP snooping, DAI, BPDU Guard**, vypnuté nepoužité porty, změněná nativní VLAN, vypnuté DTP (viz PSS 23)
- **802.1X** na portech a Wi-Fi, centrální ověřování (RADIUS + AD)
- Správa jen přes **SSH/HTTPS** z management VLAN, silná hesla, AAA
- **Aktualizace** firmwaru, zálohy konfigurací, **Syslog a monitoring** (SNMP, Zabbix – hlídání stavu zařízení a upozornění při výpadku)
- Fyzická bezpečnost rozvaděče, UPS
- **VPN** pro vzdálený přístup zaměstnanců

## 7. Dokumentace a testování
- **Logické schéma** (VLAN, IP) a **fyzické schéma** (porty, kabely, rozvaděče)
- Adresní plán, seznam zařízení, hesla v trezoru hesel
- Otestovat: konektivitu ve VLAN a mezi VLAN, pravidla izolace, výpadek linky (redundance), pokrytí Wi-Fi

## 8. Ukázka klíčových částí konfigurace
L3 switch – brány VLAN, DHCP relay a izolace hostů:
~~~cisco
ip routing
interface vlan 10
 ip address 10.10.10.1 255.255.255.0
 ip helper-address 10.10.30.10
interface vlan 50
 ip address 10.10.50.1 255.255.255.0
 ip helper-address 10.10.30.10
 ip access-group HOSTE-IN in
ip access-list extended HOSTE-IN
 permit udp any host 10.10.30.10 eq 67
 deny ip any 10.0.0.0 0.255.255.255
 permit ip any any
~~~
Port k AP (trunk pro SSID ve VLAN 10, 20, 50, správa AP ve VLAN 99):
~~~cisco
interface g1/0/10
 description AP-UCEBNA-201
 switchport mode trunk
 switchport trunk native vlan 99
 switchport trunk allowed vlan 10,20,50,99
 spanning-tree portfast trunk
~~~
Hosté tak dostanou adresu z DHCP, ale do žádné vnitřní sítě 10.x.x.x se nedostanou – jen do internetu. Pořadí pravidel je důležité: nejdřív se povolí DHCP (port 67) k serveru, pak se zakážou všechny vnitřní sítě, nakonec se povolí zbytek (internet). U portu k AP je nativní VLAN 99, protože AP samo posílá svůj správcovský provoz bez tagu.

## Varianta pro malou kancelář (15 zaměstnanců)
- Jedno zařízení **UTM/firewall** (router, firewall, VPN, DHCP), jeden spravovaný **PoE switch 24 portů**, 2–3 **AP** s cloudovou správou, malý **NAS** na zálohy.
- VLAN stačí čtyři: zaměstnanci, hosté, tiskárny a IoT, management.
- Směrování mezi VLAN dělá přímo firewall (router-on-a-stick) – výkon pro malý provoz stačí a pravidla jsou na jednom místě.
- Důležité je i tak oddělit hosty, mít zálohy a aktualizovat firmware.

## Orientační rozpočet (malá škola)
| Položka | Odhad |
|---|---|
| Strukturovaná kabeláž (~250 zásuvek, rozvaděče) | největší položka, zhruba třetina rozpočtu |
| Firewall s licencemi na 3 roky | desítky tisíc Kč |
| Core L3 switch + 6–8 přístupových PoE switchů | stovky tisíc Kč |
| 15–20 AP Wi-Fi 6 | stovky tisíc Kč |
| UPS, montáž, konfigurace, dokumentace | desítky tisíc Kč |

Konkrétní ceny se mění, u maturity je podstatné umět zdůvodnit, **na čem šetřit nelze** (kabeláž, firewall, zálohy) a co lze doplnit později (další AP, redundance jádra).

## Typické chyby návrhu
- Žádná rezerva portů, adres ani PoE výkonu → brzy nutná výměna.
- Všechno v jedné síti (VLAN 1) → žádná izolace, velké broadcastové domény.
- Wi-Fi plánovaná jen na pokrytí, ne na počet klientů → přetížené AP v učebnách.
- Chybějící dokumentace → po odchodu správce nikdo neví, jak síť funguje.
- Jediný prvek bez zálohy (core switch, internet) bez povědomí o riziku.
`
    },
    {
      n: 25,
      title: "Kyberbezpečnost, zálohování, ochrana dat",
      body: `
> **Shrnutí:** **Kyberbezpečnost** chrání informační systémy a data před útoky, chybami a ztrátou. Opírá se o triádu **CIA – důvěrnost, integrita, dostupnost**. Zahrnuje znalost hrozeb (malware, phishing, ransomware, DoS), technická a organizační opatření, **zálohování** (pravidlo 3-2-1) a dodržování **legislativy** (GDPR, zákon o kybernetické bezpečnosti, NIS2).

## Triáda CIA
![Triáda CIA: důvěrnost, integrita a dostupnost](img/pss/25-cia.svg)
: Uprostřed je chráněná **informace** (Information). Kolem ní trojúhelník **CIA**: Confidentiality = důvěrnost, Integrity = integrita, Availability = dostupnost. Další kruh ukazuje, kde informace žije: Hardware, Software, Communication (komunikace). Vnější kruhy jsou vrstvy ochrany: **fyzická** (Physical security), **personální** (Personnel security; v obrázku chybně „Personal“) a **organizační** (Organizational security).

| Pilíř | Význam | Prostředky |
|---|---|---|
| **Důvěrnost (Confidentiality)** | data vidí jen oprávnění | šifrování, řízení přístupu, MFA |
| **Integrita (Integrity)** | data nejsou neoprávněně změněna | hash, digitální podpis, verze, logy |
| **Dostupnost (Availability)** | systém a data jsou k dispozici, když jsou potřeba | redundance, zálohy, ochrana před DoS, UPS |

> **Analogie:** dopis v obálce. **Důvěrnost** – nikdo cizí ho nepřečte (zalepená obálka). **Integrita** – nikdo ho cestou nepřepsal (pečeť). **Dostupnost** – pošta ho doručí včas, ne až za měsíc.

Doplňuje se **autenticita** (ověření, že protistrana je opravdu ten, za koho se vydává) a **nepopiratelnost** (autor nemůže později popřít, že zprávu poslal nebo smlouvu podepsal – zajišťuje ji digitální podpis).

### Příklady narušení CIA
- **Důvěrnost** – únik databáze zákazníků, odposlech nešifrované Wi-Fi, ukradený nešifrovaný notebook.
- **Integrita** – útočník změní číslo účtu na faktuře, virus poškodí soubory, chyba při přenosu.
- **Dostupnost** – DDoS útok na e-shop, ransomware zašifruje servery, výpadek proudu bez UPS.
Ransomware často zasáhne **všechny tři** pilíře – data zašifruje (dostupnost i integrita – data jsou neoprávněně změněna), zkopíruje a vyhrožuje zveřejněním (důvěrnost).

## Pojmy
- **Aktivum** – co chráníme (data, systémy, pověst)
- **Hrozba** – možná příčina škody (útočník, požár)
- **Zranitelnost** – slabina, kterou lze zneužít (neaktualizovaný SW, slabé heslo)
- **Riziko** = pravděpodobnost × dopad; **řízení rizik** – snížit (opatřením), přenést (pojištění, outsourcing), akceptovat (vědomě nechat, když opatření je dražší než škoda), vyhnout se (činnost vůbec nedělat)
- Příklad: aktivum = databáze žáků, hrozba = útočník, zranitelnost = neaktualizovaný webový server; riziko je vysoké, protože únik je pravděpodobný a dopad (GDPR, pověst) velký
- **Incident** – událost, která narušila bezpečnost

## Hrozby a útoky
### Malware
| Typ | Popis |
|---|---|
| **Virus** | připojí se k souboru, šíří se spuštěním |
| **Červ (worm)** | šíří se sám po síti přes zranitelnosti |
| **Trojský kůň** | tváří se jako užitečný program, obsahuje škodlivou část |
| **Ransomware** | **zašifruje data** a požaduje výkupné; často i krade data (dvojí vydírání) |
| **Spyware / keylogger** | sleduje uživatele, krade hesla |
| **Rootkit** | skrývá přítomnost útočníka v systému (zanoří se hluboko do OS, takže ho antivirus nevidí) |
| **Botnet** | síť ovládnutých zařízení (DDoS, spam) |
| **Adware** | nevyžádaná reklama |

### Další útoky
- **Phishing** – podvodné e-maily a weby kradoucí přihlašovací údaje; **spear phishing** (cílený), **vishing** (telefon), **smishing** (SMS)
- **Sociální inženýrství** – manipulace lidí místo prolamování techniky (falešný technik, který chce heslo; **CEO fraud** – podvodník se vydává za ředitele a nařídí účetní urgentní platbu)
- **DoS / DDoS** (*Denial of Service* / *Distributed DoS*) – zahlcení služby tolika požadavky, že přestane odpovídat; u DDoS útočí tisíce zařízení botnetu najednou
- **MITM** – odposlech a změna komunikace
- **Útoky na hesla** – hrubá síla, slovník, **credential stuffing** (uniklá hesla z jiných služeb)
- **Webové útoky** – **SQL injection** (do formuláře se vloží kus databázového příkazu, který aplikace spustí), **XSS** (*Cross-Site Scripting* – vložení škodlivého JavaScriptu do stránky, který se spustí ostatním návštěvníkům)
- **Zero-day** – zneužití zranitelnosti, o které výrobce ještě neví nebo k ní nevydal opravu („nula dní na obranu“)
- **Insider** – útok nebo chyba zevnitř organizace

### Průběh typického útoku (ransomware ve firmě)
1. Zaměstnanec dostane **phishingový e-mail** s fakturou a otevře přílohu.
2. Malware se usadí v počítači a spojí se s řídicím serverem útočníka.
3. Útočník získá hesla, hledá servery a administrátorské účty (pohyb sítí – **lateral movement**).
4. Zkopíruje citlivá data a smaže nebo zašifruje **zálohy**, ke kterým se dostane.
5. Zašifruje servery i PC a požaduje výkupné.
Ochrana na každém kroku: školení a filtr e-mailů → **EDR** (*Endpoint Detection and Response* – „chytrý antivir“, který sleduje chování programů a podezřelou činnost zastaví) a aktualizace → MFA a oddělené admin účty → segmentace sítě → **offline záloha** → plán obnovy.

## Ochranná opatření
### Technická
- **Aktualizace** OS a aplikací (patch management)
- **Antivir / EDR**, **firewall**, **IDS/IPS** (systémy, které v síťovém provozu rozpoznají útok; IDS jen upozorní, IPS ho i zablokuje), filtrování e-mailů a webu
- **Vícefaktorová autentizace (MFA)** – něco vím (heslo), něco mám (telefon, token), něco jsem (otisk)
- **Silná hesla** a **správce hesel**, žádné opakování hesel
- **Šifrování** – disků (BitLocker ve Windows, LUKS v Linuxu), komunikace (**TLS** – šifrování v HTTPS, VPN), záloh
- **Princip nejmenších oprávnění** (každý má jen ta práva, která k práci nutně potřebuje), oddělené admin účty (správce běžně pracuje pod obyčejným účtem), **segmentace sítě** (VLAN – nákaza se nerozšíří do celé sítě)
- **Logování a monitoring** (**SIEM** – systém, který sbírá logy ze všech zařízení na jedno místo a hledá v nich podezřelé vzorce), pravidelné **skeny zranitelností** a **penetrační testy** (najatí etičtí hackeři zkouší do systému proniknout)

### Organizační
- **Bezpečnostní politika**, pravidla pro hesla a práci s daty
- **Školení uživatelů** – člověk je nejslabší článek
- Plán řešení incidentů, **plán kontinuity (BCP** – *Business Continuity Plan*, jak firma funguje dál během krize, např. náhradní pracoviště) a obnovy po havárii (**DRP** – *Disaster Recovery Plan*, jak a v jakém pořadí obnovit IT systémy)
- Řízení přístupů – nástup a odchod zaměstnanců
- Fyzická bezpečnost – zámky, karty, kamery

### Bezpečná hesla a MFA v praxi
- Dlouhé heslo (**passphrase**, např. 4 náhodná slova) je bezpečnější a lépe zapamatovatelné než krátké složité heslo.
- Každá služba jiné heslo – uložené ve **správci hesel** (Bitwarden, KeePass).
- **MFA** zastaví většinu útoků s ukradeným heslem; nejbezpečnější jsou aplikace a hardwarové klíče (**FIDO2, passkeys** – přihlášení kryptografickým klíčem uloženým v zařízení, který nejde vylákat na falešném webu), SMS je nejslabší varianta (lze ji přesměrovat podvodným přenesením čísla).

## Kryptografie – základ ochrany dat
| Pojem | Princip | Příklady použití |
|---|---|---|
| **Symetrické šifrování** | stejný klíč pro zašifrování i dešifrování, rychlé | **AES** – šifrování disků (BitLocker), Wi-Fi WPA2/3, data v TLS |
| **Asymetrické šifrování** | pár klíčů: **veřejný** (zašifruje / ověří podpis) a **soukromý** (dešifruje / podepíše) | **RSA, ECC** – ověření identity (certifikáty v HTTPS), SSH, elektronický podpis; samotný klíč se v TLS 1.3 dohaduje Diffie-Hellmanem (ECDHE) |
| **Hash** | jednosměrný otisk dat pevné délky, nelze vrátit zpět | **SHA-256** – kontrola integrity souborů, ukládání hesel (s **solí**, algoritmy bcrypt, Argon2) |
| **Digitální podpis** | hash dokumentu podepsaný soukromým klíčem (u RSA jde o „zašifrování“ hashe) | ověření autora a neporušenosti (smlouvy, aktualizace software) |
| **Certifikát** | potvrzení certifikační autority, že veřejný klíč patří danému subjektu | HTTPS (zámek v prohlížeči), kvalifikovaný podpis |

V praxi se kombinují: HTTPS asymetricky domluví **symetrický klíč** a data pak šifruje rychlým AES.

> **Analogie:** symetrické šifrování je jako trezor, ke kterému mají obě strany stejný klíč – problém je klíč bezpečně předat. Asymetrické je jako poštovní schránka: vhodit dopis (zašifrovat veřejným klíčem) může kdokoli, ale vybrat ji (dešifrovat) jen majitel se soukromým klíčem. **Sůl** je náhodný řetězec přidaný k heslu před hashováním, aby dva lidé se stejným heslem neměli stejný otisk.

## Reakce na bezpečnostní incident
1. **Detekce** – upozornění antiviru/EDR, neobvyklé chování, hlášení uživatele.
2. **Izolace** – odpojit napadené zařízení od sítě (ne vypínat, kvůli stopám v paměti), zablokovat kompromitované účty.
3. **Analýza** – zjistit rozsah, způsob průniku a zasažená data, zajistit logy.
4. **Odstranění a obnova** – vyčistit nebo přeinstalovat systémy, obnovit data ze **zálohy**, změnit hesla.
5. **Hlášení** – vedení, při úniku osobních údajů **ÚOOÚ do 72 hodin**, povinné subjekty **NÚKIB**, případně policie.
6. **Poučení** – co zlepšit, aby se incident neopakoval (aktualizace, MFA, školení).

Výkupné za ransomware se **nedoporučuje platit** – není jistota obnovy dat a financuje se tím další útok.

## Zálohování
![Pravidlo zálohování 3-2-1](img/pss/25-321.svg)
: Popisky jsou německy. Servery a počítače vlevo se zálohují na **primární záložní server** (Primärer Backupserver). Z něj jde jedna kopie na **lokální záložní úložiště** (Lokale Backupkopie, např. NAS nebo páska v budově) a druhá **mimo firmu** (Offsite Backupkopie, např. do cloudu). Celkem tedy 3 kopie dat, na 2 různých médiích, 1 z nich mimo budovu.

### Typy záloh
| Typ | Co zálohuje | Rychlost zálohy | Obnova | Místo |
|---|---|---|---|---|
| **Úplná (full)** | vše | nejpomalejší | nejrychlejší – 1 záloha | nejvíc |
| **Rozdílová (differential)** | změny od **poslední úplné** | roste s časem | úplná + **poslední rozdílová** | středně |
| **Přírůstková (incremental)** | změny od **poslední jakékoliv** zálohy | nejrychlejší | úplná + **všechny přírůstkové** | nejméně |

Příklad: úplná záloha v neděli, v pondělí až sobotu přírůstkové. Při havárii ve čtvrtek je u přírůstkových potřeba neděle + Po + Út + St; u rozdílových jen neděle + středa.

Další pojmy: **snapshot** (rychlé „zmrazení“ stavu disku nebo VM k okamžiku, ležící ale na stejném úložišti – sám o sobě není záloha), **image** celého disku (obnova celého systému včetně OS), **replikace** (průběžné kopírování dat na jiné místo – zkopíruje ale i smazání či zašifrování), **verzování** (uchovávání starších verzí souborů), **deduplikace** (stejné bloky dat se uloží jen jednou, šetří místo).

### Pravidlo 3-2-1
- **3** kopie dat (originál + 2 zálohy)
- na **2** různých typech médií
- **1** kopie mimo hlavní lokalitu (offsite / cloud)
- Rozšíření **3-2-1-1-0**: 1 kopie **offline / neměnná (immutable** – zálohu nelze po stanovenou dobu smazat ani změnit, ani s heslem správce) – ochrana proti ransomwaru, **0** chyb při testu obnovy

### Parametry
- **RPO** (Recovery Point Objective) – kolik dat (času) si můžeme dovolit ztratit → jak často zálohovat
- **RTO** (Recovery Time Objective) – jak rychle musí být systém obnoven
- Příklad: RPO 24 h znamená zálohovat aspoň jednou denně (ztratí se nejvýš práce jednoho dne); RTO 4 h znamená, že do 4 hodin od havárie musí systém znovu běžet.
- **Retence** – jak dlouho zálohy uchováváme (např. **GFS** – *dědeček-otec-syn*: denní zálohy se drží týden, týdenní měsíc, měsíční rok)
- **Testovat obnovu!** Neověřená záloha není záloha.

### Média a nástroje
Externí disky, **NAS**, **páskové mechaniky (LTO)**, cloud (Backblaze, Azure, AWS S3); software Veeam, Acronis, Windows Server Backup, rsync, Borg.

### Příklad zálohovací strategie firmy
- Každý den v noci **přírůstková** záloha serverů na NAS, každou neděli **úplná**.
- Každý den kopie záloh do **cloudu** (mimo budovu) s neměnností 30 dní.
- Jednou měsíčně úplná záloha na **pásku**, která se uloží do trezoru (offline).
- RPO = 24 hodin, RTO = 4 hodiny pro hlavní systémy; jednou za čtvrtletí **zkušební obnova**.

## Ochrana dat a legislativa
- **GDPR** (obecné nařízení o ochraně osobních údajů, EU, od 2018) – **osobní údaj** je jakákoli informace o konkrétním člověku (jméno, e-mail, IP adresa, fotka); zákonné zpracování, minimalizace dat, práva subjektů (přístup, výmaz), hlášení úniku do **72 hodin** úřadu **ÚOOÚ**, pokuty až 20 mil. € / 4 % obratu
- **Zákon o kybernetické bezpečnosti** (č. **264/2025 Sb.**, účinný od 1. 11. 2025, transpozice směrnice **NIS2**; nahradil zákon č. 181/2014 Sb.) – povinnosti pro důležité organizace, dohled **NÚKIB**
- **NÚKIB** (Národní úřad pro kybernetickou a informační bezpečnost), **CERT/CSIRT** týmy (CSIRT.CZ, GovCERT.CZ) – hlášení a řešení incidentů
- Normy: **ISO/IEC 27001** (systém řízení bezpečnosti informací – **ISMS**; firma podle ní zavede pravidla, řízení rizik a pravidelné kontroly a může získat certifikát)
- Bezpečné **mazání a likvidace dat** (přepsání, skartace disků)

### Ochrana dat v praxi
- **Klasifikace dat** – veřejná, interní, důvěrná, citlivá (osobní údaje, zdravotní data); podle třídy se určí ochrana.
- **Šifrování notebooků a mobilů** – při krádeži zařízení data zůstanou nečitelná.
- **DLP** (Data Loss Prevention) – systém zabrání odeslání citlivých dat e-mailem nebo na USB.
- **Řízení oprávnění** ke složkám podle skupin, pravidelná revize přístupů.
- **Bezpečná likvidace** – disky se před vyřazením přepíší nástrojem nebo fyzicky zničí, papíry skartují.

### Bezpečnost běžného uživatele
- Zapnuté automatické aktualizace, antivir (ve Windows stačí Defender), firewall.
- Správce hesel, MFA na e-mailu a bankovnictví (e-mail je klíč k obnově všech ostatních účtů).
- Opatrnost u odkazů a příloh, kontrola adresy webu, ověřování podezřelých žádostí jiným kanálem (telefonem).
- Záloha fotek a dokumentů do cloudu a na externí disk.
- Na veřejné Wi-Fi používat jen šifrovaná spojení (HTTPS, VPN).
`
    }
  ]
};
