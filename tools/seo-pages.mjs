// Search landing pages (owner 2026-12-01): one page per rose variety + one per market, in all 7 languages.
// They are in sitemap.xml. Owner 2026-12-23 (SEO): the market pages are linked from the menu, home and footer, and the
// catalog cards link to the variety pages (was: not linked, owner 2026-12-01). Visitors from Google see exactly the same page as Google (no cloaking) with the normal menu.
// Run after tools/prerender.mjs (tools/build.sh does both). Data: assets/catalog.js, tools/variety-lengths.json
// (stem lengths from the approved daily dispos), tools/.i18n-dict.json (written by prerender.mjs).
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { B, GROUPS, GUIDE, STEMS, groupFile } from './seo-content.mjs';

const D = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SITE = (process.env.WF_SITE || 'https://www.welyflor.com/').replace(/\/?$/, '/');
const LANGS = ['en', 'nl', 'pl', 'de', 'fr', 'es', 'it'];
const LOCALE = { en: 'en_US', nl: 'nl_NL', pl: 'pl_PL', de: 'de_DE', fr: 'fr_FR', es: 'es_EC', it: 'it_IT' };
const DICT = JSON.parse(fs.readFileSync(path.join(D, 'tools', '.i18n-dict.json'), 'utf8'));
const js = fs.readFileSync(path.join(D, 'assets', 'catalog.js'), 'utf8');
const CAT = JSON.parse(js.slice(js.indexOf('['), js.lastIndexOf(']') + 1));
const LEN = JSON.parse(fs.readFileSync(path.join(D, 'tools', 'variety-lengths.json'), 'utf8'));
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const slug = (n) => n.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const urlOf = (lang, file) => SITE + (lang === 'en' ? '' : lang + '/') + file;
const fill = (s, v) => s.replace(/\{(\w+)\}/g, (m, k) => (v[k] != null ? v[k] : m));
const colName = (lang, c) => (DICT[lang] && DICT[lang]['col.' + c]) || DICT.en?.['col.' + c] || c;
const colLow = (lang, c) => (lang === 'de' ? colName(lang, c) : colName(lang, c).toLowerCase());

const SHOP = { mia: 'https://eshops.kometsales.com/453081', ams: 'https://webshop.welyflor.com/Florishop/Account/Login?returnUrl=%2fFlorishop%2f' };
const POPULAR = ['Pink Floyd', 'Mondial', 'Explorer', 'Freedom', 'Country Blues', 'Brighton', 'Mother of Pearl', 'Playa Blanca', 'Deep Purple', 'Tiffany', 'Coral Reef', 'High Magic'];

// ---------------------------------------------------------------- texts (7 languages) ----------------------------
const TX = {
  en: {
    vTitle: '{name} rose – wholesale from Ecuador | Welyflor',
    vDesc: '{name}, {a} {colour} rose from our own 60+ ha farm in Cayambe, Ecuador.{lens} Wholesale via our stock in Miami, Amsterdam and Kraków.',
    vEyebrow: '{Colour} rose', vLens: ' Stem lengths {l} cm.',
    vP1: '{name} is {a} {colour} rose that we grow ourselves on our farm at 2,850 m at the foot of the Cayambe volcano in Ecuador. Strong sunshine on the equator and cool nights give big heads, strong stems and an intense colour, all year round.',
    vP2: 'Welyflor is a family-owned company that has grown roses since 1995. {name} is cut, graded and packed on our own farm, kept in the cold chain and flown out every day.',
    vP3: 'Buy {name} wholesale from our stock in Miami for North America, in Amsterdam for Europe or in Kraków for Poland, or buy FOB Quito through Welyflor Trade. Live availability, lengths and prices are in the webshop for your market.',
    fColour: 'Colour', fLens: 'Stem lengths', fOrigin: 'Origin', fOriginV: 'Cayambe, Ecuador (2,850 m)', fGrower: 'Grower', fGrowerV: 'Welyflor, family owned since 1995',
    fStock: 'Stock', fStockV: 'Miami · Amsterdam · Kraków · FOB Quito', fLensNone: 'on request',
    related: 'More {colour} roses', mia: 'Miami webshop', ams: 'Amsterdam webshop', src: 'Ask us / source on request', home: 'Welyflor homepage',
    markets: {
      miami: { title: 'Wholesale roses in Miami – Ecuadorian roses | Welyflor',
        desc: 'Wholesale premium Ecuadorian roses from our stock in Miami (Doral, FL). Flown in from Quito every day, ordered 24/7 in our webshop for North America.',
        h1: 'Wholesale roses in <em>Miami</em>', eyebrow: 'North America',
        p: ['Our roses fly from Quito to Miami every day. They arrive at our stock at Logiztik Alliance, 1800 NW 89th Place in Doral, Florida, in an unbroken cold chain, ready for our customers across North America.',
          'Everything comes from our own 60+ hectare farm in Cayambe, Ecuador, run by our family since 1995: more than 100 varieties, in every colour and in lengths from 40 to 90 cm.',
          'Order around the clock in the Miami webshop with live stock and prices, or ask our team to source any flower you need.'] },
      amsterdam: { title: 'Wholesale roses in Amsterdam – Ecuadorian roses | Welyflor',
        desc: 'Wholesale premium Ecuadorian roses from our stock in Amstelveen, near Schiphol and Aalsmeer. Order 24/7 online, delivered across Europe, or boxes from IPH.',
        h1: 'Wholesale roses in <em>Amsterdam</em>', eyebrow: 'Europe',
        p: ['Our Dutch team runs our stock warehouse at Meerlandenweg 33 in Amstelveen, close to Schiphol and the Aalsmeer flower hub. Our customers order from live European stock and we deliver across Europe.',
          'Through Welyflor Trade you can also buy whole boxes: packed boxes in inventory at IPH in Amsterdam, ready to load on your truck, boxes in transit from Quito, or FOB Quito.',
          'All roses come from our own 60+ hectare farm in Cayambe, Ecuador, family owned since 1995, with more than 100 varieties in every colour.'] },
      krakow: { title: 'Wholesale roses in Kraków – Ecuadorian roses | Welyflor',
        desc: 'Wholesale premium Ecuadorian roses from our stock in Kraków. Fresh supply every day, our own delivery across Poland, order online day and night.',
        h1: 'Wholesale roses in <em>Kraków</em>', eyebrow: 'Poland',
        p: ['Welyflor has stock in Kraków for our customers in Poland, with fresh supply every day and our own delivery across the country.',
          'The roses come from our own 60+ hectare farm in Cayambe, Ecuador, family owned since 1995: more than 100 varieties in every colour and length.',
          'Order online day and night, or call our Polish team on +48 514 909 019.'] },
    },
    popular: 'Popular varieties',
  },
  nl: {
    vTitle: '{name} roos – groothandel uit Ecuador | Welyflor',
    vDesc: '{name}, een {colour} roos van onze kwekerij van 60+ ha in Cayambe, Ecuador.{lens} Groothandel vanuit Miami, Amsterdam en Kraków.',
    vEyebrow: '{Colour} roos', vLens: ' Steellengtes {l} cm.',
    vP1: '{name} is een {colour} roos die we zelf kweken op onze kwekerij op 2.850 m aan de voet van de Cayambe-vulkaan in Ecuador. Sterke zon op de evenaar en koele nachten geven grote knoppen, stevige stelen en een intense kleur, het hele jaar door.',
    vP2: 'Welyflor is een familiebedrijf dat sinds 1995 rozen kweekt. {name} wordt op onze eigen kwekerij gesneden, gesorteerd en ingepakt, blijft in de koelketen en vliegt elke dag uit.',
    vP3: 'Koop {name} in de groothandel uit onze voorraad in Miami voor Noord-Amerika, in Amsterdam voor Europa of in Kraków voor Polen, of koop FOB Quito via Welyflor Trade. Actuele beschikbaarheid, lengtes en prijzen staan in de webshop voor uw markt.',
    fColour: 'Kleur', fLens: 'Steellengtes', fOrigin: 'Herkomst', fOriginV: 'Cayambe, Ecuador (2.850 m)', fGrower: 'Kweker', fGrowerV: 'Welyflor, familiebedrijf sinds 1995',
    fStock: 'Voorraad', fStockV: 'Miami · Amsterdam · Kraków · FOB Quito', fLensNone: 'op aanvraag',
    related: 'Meer {colour} rozen', mia: 'Webshop Miami', ams: 'Webshop Amsterdam', src: 'Vraag het ons / sourcing op aanvraag', home: 'Welyflor homepage',
    markets: {
      miami: { title: 'Groothandel rozen in Miami – uit Ecuador | Welyflor',
        desc: 'Groothandel in premium rozen uit Ecuador vanuit onze voorraad in Miami (Doral, FL). Elke dag ingevlogen uit Quito, 24/7 te bestellen in onze webshop.',
        h1: 'Groothandel rozen in <em>Miami</em>', eyebrow: 'Noord-Amerika',
        p: ['Onze rozen vliegen elke dag van Quito naar Miami. Ze komen in een ononderbroken koelketen aan in onze voorraad bij Logiztik Alliance, 1800 NW 89th Place in Doral, Florida, klaar voor onze klanten in heel Noord-Amerika.',
          'Alles komt van onze eigen kwekerij van 60+ hectare in Cayambe, Ecuador, sinds 1995 in handen van onze familie: meer dan 100 soorten, in elke kleur en in lengtes van 40 tot 90 cm.',
          'Bestel dag en nacht in de webshop Miami met actuele voorraad en prijzen, of vraag ons team om elke bloem te sourcen die u nodig heeft.'] },
      amsterdam: { title: 'Groothandel rozen in Amsterdam – uit Ecuador | Welyflor',
        desc: 'Groothandel in premium rozen uit Ecuador vanuit onze voorraad in Amstelveen, bij Schiphol en Aalsmeer. 24/7 online bestellen, levering in heel Europa.',
        h1: 'Groothandel rozen in <em>Amsterdam</em>', eyebrow: 'Europa',
        p: ['Ons Nederlandse team runt ons voorraadmagazijn aan de Meerlandenweg 33 in Amstelveen, dicht bij Schiphol en de bloemenhub Aalsmeer. Onze klanten bestellen uit actuele Europese voorraad en wij leveren in heel Europa.',
          'Via Welyflor Trade koopt u ook hele dozen: ingepakte dozen op voorraad bij IPH in Amsterdam, klaar om op uw vrachtwagen te laden, dozen onderweg vanuit Quito, of FOB Quito.',
          'Alle rozen komen van onze eigen kwekerij van 60+ hectare in Cayambe, Ecuador, familiebedrijf sinds 1995, met meer dan 100 soorten in elke kleur.'] },
      krakow: { title: 'Groothandel rozen in Kraków – uit Ecuador | Welyflor',
        desc: 'Groothandel in premium rozen uit Ecuador vanuit onze voorraad in Kraków. Elke dag verse aanvoer, eigen bezorging in heel Polen, dag en nacht online bestellen.',
        h1: 'Groothandel rozen in <em>Kraków</em>', eyebrow: 'Polen',
        p: ['Welyflor heeft voorraad in Kraków voor onze klanten in Polen, met elke dag verse aanvoer en eigen bezorging in het hele land.',
          'De rozen komen van onze eigen kwekerij van 60+ hectare in Cayambe, Ecuador, familiebedrijf sinds 1995: meer dan 100 soorten in elke kleur en lengte.',
          'Bestel dag en nacht online, of bel ons Poolse team op +48 514 909 019.'] },
    },
    popular: 'Populaire soorten',
  },
  pl: {
    vTitle: 'Róża {name} – hurtowo z Ekwadoru | Welyflor',
    vDesc: '{name} – róża w kolorze: {colour}, z naszej plantacji 60+ ha w Cayambe w Ekwadorze.{lens} Hurtowo z Miami, Amsterdamu i Krakowa.',
    vEyebrow: 'Róża · {Colour}', vLens: ' Długości łodyg {l} cm.',
    vP1: '{name} to róża w kolorze: {colour}, którą uprawiamy sami na naszej plantacji na wysokości 2850 m u stóp wulkanu Cayambe w Ekwadorze. Mocne słońce na równiku i chłodne noce dają duże pąki, mocne łodygi i intensywny kolor przez cały rok.',
    vP2: 'Welyflor to firma rodzinna, która uprawia róże od 1995 roku. {name} jest cięta, sortowana i pakowana na naszej własnej plantacji, przechowywana w łańcuchu chłodniczym i wysyłana samolotem każdego dnia.',
    vP3: 'Kupuj {name} hurtowo z naszego magazynu w Miami (Ameryka Północna), w Amsterdamie (Europa) lub w Krakowie (Polska), albo FOB Quito przez Welyflor Trade. Aktualna dostępność, długości i ceny są w sklepie internetowym dla Państwa rynku.',
    fColour: 'Kolor', fLens: 'Długości łodyg', fOrigin: 'Pochodzenie', fOriginV: 'Cayambe, Ekwador (2850 m)', fGrower: 'Producent', fGrowerV: 'Welyflor, firma rodzinna od 1995 r.',
    fStock: 'Magazyny', fStockV: 'Miami · Amsterdam · Kraków · FOB Quito', fLensNone: 'na zapytanie',
    related: 'Więcej róż w kolorze: {colour}', mia: 'Sklep Miami', ams: 'Sklep Amsterdam', src: 'Zapytaj nas / kwiaty na zamówienie', home: 'Strona główna Welyflor',
    markets: {
      miami: { title: 'Róże hurtowo w Miami – róże z Ekwadoru | Welyflor',
        desc: 'Hurtowa sprzedaż róż premium z Ekwadoru z naszego magazynu w Miami (Doral, FL). Codzienne loty z Quito, zamówienia 24/7 w naszym sklepie internetowym.',
        h1: 'Róże hurtowo w <em>Miami</em>', eyebrow: 'Ameryka Północna',
        p: ['Nasze róże lecą z Quito do Miami każdego dnia. Docierają w nieprzerwanym łańcuchu chłodniczym do naszego magazynu w Logiztik Alliance, 1800 NW 89th Place w Doral na Florydzie, gotowe dla naszych klientów w całej Ameryce Północnej.',
          'Wszystko pochodzi z naszej własnej plantacji o powierzchni ponad 60 hektarów w Cayambe w Ekwadorze, prowadzonej przez naszą rodzinę od 1995 roku: ponad 100 odmian w każdym kolorze i długościach od 40 do 90 cm.',
          'Zamawiaj całą dobę w sklepie Miami z aktualnymi stanami i cenami lub poproś nasz zespół o dowolne kwiaty.'] },
      amsterdam: { title: 'Róże hurtowo w Amsterdamie – róże z Ekwadoru | Welyflor',
        desc: 'Hurtowa sprzedaż róż premium z Ekwadoru z naszego magazynu w Amstelveen koło Schiphol i Aalsmeer. Zamówienia online 24/7, dostawy w całej Europie.',
        h1: 'Róże hurtowo w <em>Amsterdamie</em>', eyebrow: 'Europa',
        p: ['Nasz holenderski zespół prowadzi magazyn przy Meerlandenweg 33 w Amstelveen, blisko lotniska Schiphol i centrum kwiatowego Aalsmeer. Nasi klienci zamawiają z aktualnych stanów europejskich, a my dostarczamy w całej Europie.',
          'Przez Welyflor Trade można też kupić całe pudła: spakowane pudła w magazynie IPH w Amsterdamie gotowe do załadunku na Państwa ciężarówkę, pudła w drodze z Quito lub FOB Quito.',
          'Wszystkie róże pochodzą z naszej własnej plantacji o powierzchni ponad 60 hektarów w Cayambe w Ekwadorze, firmy rodzinnej od 1995 roku, z ponad 100 odmianami w każdym kolorze.'] },
      krakow: { title: 'Róże hurtowo w Krakowie – róże z Ekwadoru | Welyflor',
        desc: 'Hurtowa sprzedaż róż premium z Ekwadoru z naszego magazynu w Krakowie. Świeże dostawy każdego dnia, własny transport w całej Polsce, zamówienia online.',
        h1: 'Róże hurtowo w <em>Krakowie</em>', eyebrow: 'Polska',
        p: ['Welyflor ma magazyn w Krakowie dla naszych klientów w Polsce, ze świeżymi dostawami każdego dnia i własnym transportem w całym kraju.',
          'Róże pochodzą z naszej własnej plantacji o powierzchni ponad 60 hektarów w Cayambe w Ekwadorze, firmy rodzinnej od 1995 roku: ponad 100 odmian w każdym kolorze i długości.',
          'Zamawiaj online w dzień i w nocy lub zadzwoń do naszego polskiego zespołu: +48 514 909 019.'] },
    },
    popular: 'Popularne odmiany',
  },
  de: {
    vTitle: 'Rose {name} – Großhandel aus Ecuador | Welyflor',
    vDesc: '{name}, eine Rose in {colour} von unserer 60+ ha Farm in Cayambe, Ecuador.{lens} Großhandel ab Lager Miami, Amsterdam und Kraków.',
    vEyebrow: 'Rose · {Colour}', vLens: ' Stiellängen {l} cm.',
    vP1: '{name} ist eine Rose in {colour}, die wir selbst auf unserer Farm auf 2.850 m am Fuß des Vulkans Cayambe in Ecuador anbauen. Starke Sonne am Äquator und kühle Nächte sorgen das ganze Jahr über für große Blüten, kräftige Stiele und intensive Farben.',
    vP2: 'Welyflor ist ein Familienunternehmen, das seit 1995 Rosen anbaut. {name} wird auf unserer eigenen Farm geschnitten, sortiert und verpackt, bleibt in der Kühlkette und wird jeden Tag ausgeflogen.',
    vP3: 'Kaufen Sie {name} im Großhandel aus unserem Lager in Miami für Nordamerika, in Amsterdam für Europa oder in Kraków für Polen, oder FOB Quito über Welyflor Trade. Aktuelle Verfügbarkeit, Längen und Preise finden Sie im Webshop für Ihren Markt.',
    fColour: 'Farbe', fLens: 'Stiellängen', fOrigin: 'Herkunft', fOriginV: 'Cayambe, Ecuador (2.850 m)', fGrower: 'Erzeuger', fGrowerV: 'Welyflor, Familienunternehmen seit 1995',
    fStock: 'Lager', fStockV: 'Miami · Amsterdam · Kraków · FOB Quito', fLensNone: 'auf Anfrage',
    related: 'Weitere Rosen in {colour}', mia: 'Webshop Miami', ams: 'Webshop Amsterdam', src: 'Fragen Sie uns / Beschaffung auf Anfrage', home: 'Welyflor Startseite',
    markets: {
      miami: { title: 'Rosen-Großhandel in Miami – Rosen aus Ecuador | Welyflor',
        desc: 'Premium-Rosen aus Ecuador im Großhandel aus unserem Lager in Miami (Doral, FL). Täglich aus Quito eingeflogen, rund um die Uhr im Webshop bestellbar.',
        h1: 'Rosen-Großhandel in <em>Miami</em>', eyebrow: 'Nordamerika',
        p: ['Unsere Rosen fliegen jeden Tag von Quito nach Miami. Sie kommen in einer lückenlosen Kühlkette in unserem Lager bei Logiztik Alliance, 1800 NW 89th Place in Doral, Florida, an, bereit für unsere Kunden in ganz Nordamerika.',
          'Alles stammt von unserer eigenen Farm mit über 60 Hektar in Cayambe, Ecuador, seit 1995 in Familienhand: mehr als 100 Sorten in jeder Farbe und in Längen von 40 bis 90 cm.',
          'Bestellen Sie rund um die Uhr im Webshop Miami mit aktuellem Bestand und Preisen, oder lassen Sie unser Team jede gewünschte Blume beschaffen.'] },
      amsterdam: { title: 'Rosen-Großhandel in Amsterdam – Rosen aus Ecuador | Welyflor',
        desc: 'Premium-Rosen aus Ecuador im Großhandel aus unserem Lager in Amstelveen bei Schiphol und Aalsmeer. Rund um die Uhr online bestellen, Lieferung in ganz Europa.',
        h1: 'Rosen-Großhandel in <em>Amsterdam</em>', eyebrow: 'Europa',
        p: ['Unser niederländisches Team betreibt unser Lager am Meerlandenweg 33 in Amstelveen, nahe Schiphol und dem Blumenzentrum Aalsmeer. Unsere Kunden bestellen aus dem aktuellen europäischen Bestand, und wir liefern in ganz Europa.',
          'Über Welyflor Trade kaufen Sie auch ganze Kartons: gepackte Kartons auf Lager bei IPH in Amsterdam, bereit zum Verladen auf Ihren LKW, Kartons unterwegs aus Quito oder FOB Quito.',
          'Alle Rosen stammen von unserer eigenen Farm mit über 60 Hektar in Cayambe, Ecuador, Familienunternehmen seit 1995, mit mehr als 100 Sorten in jeder Farbe.'] },
      krakow: { title: 'Rosen-Großhandel in Kraków – Rosen aus Ecuador | Welyflor',
        desc: 'Premium-Rosen aus Ecuador im Großhandel aus unserem Lager in Kraków. Jeden Tag frische Ware, eigene Lieferung in ganz Polen, Tag und Nacht online bestellen.',
        h1: 'Rosen-Großhandel in <em>Kraków</em>', eyebrow: 'Polen',
        p: ['Welyflor hat ein Lager in Kraków für unsere Kunden in Polen, mit jeden Tag frischer Ware und eigener Lieferung im ganzen Land.',
          'Die Rosen stammen von unserer eigenen Farm mit über 60 Hektar in Cayambe, Ecuador, Familienunternehmen seit 1995: mehr als 100 Sorten in jeder Farbe und Länge.',
          'Bestellen Sie Tag und Nacht online oder rufen Sie unser polnisches Team an: +48 514 909 019.'] },
    },
    popular: 'Beliebte Sorten',
  },
  fr: {
    vTitle: 'Rose {name} – en gros d’Équateur | Welyflor',
    vDesc: '{name}, une rose {colour} de notre ferme de 60+ ha à Cayambe, en Équateur.{lens} En gros depuis Miami, Amsterdam et Kraków.',
    vEyebrow: 'Rose · {Colour}', vLens: ' Longueurs de tige {l} cm.',
    vP1: '{name} est une rose {colour} que nous cultivons nous-mêmes dans notre ferme à 2 850 m au pied du volcan Cayambe, en Équateur. Le soleil intense de l’équateur et les nuits fraîches donnent de grosses têtes, des tiges solides et une couleur intense toute l’année.',
    vP2: 'Welyflor est une entreprise familiale qui cultive des roses depuis 1995. {name} est coupée, triée et emballée dans notre propre ferme, conservée dans la chaîne du froid et expédiée par avion chaque jour.',
    vP3: 'Achetez {name} en gros depuis notre stock à Miami pour l’Amérique du Nord, à Amsterdam pour l’Europe ou à Kraków pour la Pologne, ou FOB Quito via Welyflor Trade. Disponibilités, longueurs et prix en direct dans la boutique en ligne de votre marché.',
    fColour: 'Couleur', fLens: 'Longueurs de tige', fOrigin: 'Origine', fOriginV: 'Cayambe, Équateur (2 850 m)', fGrower: 'Producteur', fGrowerV: 'Welyflor, entreprise familiale depuis 1995',
    fStock: 'Stock', fStockV: 'Miami · Amsterdam · Kraków · FOB Quito', fLensNone: 'sur demande',
    related: 'Autres roses {colour}', mia: 'Boutique Miami', ams: 'Boutique Amsterdam', src: 'Demandez-nous / sourcing sur demande', home: 'Accueil Welyflor',
    markets: {
      miami: { title: 'Roses en gros à Miami – roses d’Équateur | Welyflor',
        desc: 'Roses premium d’Équateur en gros depuis notre stock à Miami (Doral, FL). Arrivées de Quito chaque jour, commande 24h/24 dans notre boutique en ligne.',
        h1: 'Roses en gros à <em>Miami</em>', eyebrow: 'Amérique du Nord',
        p: ['Nos roses volent de Quito à Miami chaque jour. Elles arrivent dans une chaîne du froid ininterrompue à notre stock chez Logiztik Alliance, 1800 NW 89th Place à Doral, en Floride, prêtes pour nos clients dans toute l’Amérique du Nord.',
          'Tout vient de notre propre ferme de plus de 60 hectares à Cayambe, en Équateur, dirigée par notre famille depuis 1995 : plus de 100 variétés, de toutes les couleurs et en longueurs de 40 à 90 cm.',
          'Commandez à toute heure dans la boutique Miami avec stocks et prix en direct, ou demandez à notre équipe de trouver toute fleur dont vous avez besoin.'] },
      amsterdam: { title: 'Roses en gros à Amsterdam – roses d’Équateur | Welyflor',
        desc: 'Roses premium d’Équateur en gros depuis notre stock à Amstelveen, près de Schiphol et d’Aalsmeer. Commande en ligne 24h/24, livraison dans toute l’Europe.',
        h1: 'Roses en gros à <em>Amsterdam</em>', eyebrow: 'Europe',
        p: ['Notre équipe néerlandaise gère notre entrepôt au Meerlandenweg 33 à Amstelveen, près de Schiphol et du centre floral d’Aalsmeer. Nos clients commandent sur le stock européen en direct et nous livrons dans toute l’Europe.',
          'Avec Welyflor Trade, vous pouvez aussi acheter des cartons entiers : cartons emballés en stock chez IPH à Amsterdam, prêts à charger sur votre camion, cartons en transit depuis Quito, ou FOB Quito.',
          'Toutes les roses viennent de notre propre ferme de plus de 60 hectares à Cayambe, en Équateur, entreprise familiale depuis 1995, avec plus de 100 variétés de toutes les couleurs.'] },
      krakow: { title: 'Roses en gros à Kraków – roses d’Équateur | Welyflor',
        desc: 'Roses premium d’Équateur en gros depuis notre stock à Kraków. Approvisionnement frais chaque jour, notre propre livraison dans toute la Pologne.',
        h1: 'Roses en gros à <em>Kraków</em>', eyebrow: 'Pologne',
        p: ['Welyflor dispose d’un stock à Kraków pour nos clients en Pologne, avec un approvisionnement frais chaque jour et notre propre livraison dans tout le pays.',
          'Les roses viennent de notre propre ferme de plus de 60 hectares à Cayambe, en Équateur, entreprise familiale depuis 1995 : plus de 100 variétés de toutes couleurs et longueurs.',
          'Commandez en ligne jour et nuit, ou appelez notre équipe polonaise au +48 514 909 019.'] },
    },
    popular: 'Variétés populaires',
  },
  es: {
    vTitle: 'Rosa {name} – al por mayor desde Ecuador | Welyflor',
    vDesc: '{name}, una rosa {colour} de nuestra finca de 60+ ha en Cayambe, Ecuador.{lens} Al por mayor desde Miami, Ámsterdam y Kraków.',
    vEyebrow: 'Rosa · {Colour}', vLens: ' Largos de tallo {l} cm.',
    vP1: '{name} es una rosa {colour} que cultivamos nosotros mismos en nuestra finca a 2.850 m, a los pies del volcán Cayambe en Ecuador. El sol fuerte de la línea ecuatorial y las noches frías dan botones grandes, tallos fuertes y un color intenso todo el año.',
    vP2: 'Welyflor es una empresa familiar que cultiva rosas desde 1995. {name} se corta, clasifica y empaca en nuestra propia finca, se mantiene en la cadena de frío y sale en avión todos los días.',
    vP3: 'Compre {name} al por mayor desde nuestro stock en Miami para Norteamérica, en Ámsterdam para Europa o en Kraków para Polonia, o FOB Quito a través de Welyflor Trade. Disponibilidad, largos y precios en vivo en la tienda en línea de su mercado.',
    fColour: 'Color', fLens: 'Largos de tallo', fOrigin: 'Origen', fOriginV: 'Cayambe, Ecuador (2.850 m)', fGrower: 'Productor', fGrowerV: 'Welyflor, empresa familiar desde 1995',
    fStock: 'Stock', fStockV: 'Miami · Ámsterdam · Kraków · FOB Quito', fLensNone: 'a pedido',
    related: 'Más rosas {colour}', mia: 'Tienda Miami', ams: 'Tienda Ámsterdam', src: 'Consúltenos / búsqueda a pedido', home: 'Inicio Welyflor',
    markets: {
      miami: { title: 'Rosas al por mayor en Miami – de Ecuador | Welyflor',
        desc: 'Rosas premium de Ecuador al por mayor desde nuestro stock en Miami (Doral, FL). Llegan de Quito todos los días; pedidos 24/7 en nuestra tienda en línea.',
        h1: 'Rosas al por mayor en <em>Miami</em>', eyebrow: 'Norteamérica',
        p: ['Nuestras rosas vuelan de Quito a Miami todos los días. Llegan en una cadena de frío sin interrupciones a nuestro stock en Logiztik Alliance, 1800 NW 89th Place en Doral, Florida, listas para nuestros clientes en toda Norteamérica.',
          'Todo viene de nuestra propia finca de más de 60 hectáreas en Cayambe, Ecuador, dirigida por nuestra familia desde 1995: más de 100 variedades en todos los colores y en largos de 40 a 90 cm.',
          'Haga su pedido a cualquier hora en la tienda Miami con stock y precios en vivo, o pida a nuestro equipo cualquier flor que necesite.'] },
      amsterdam: { title: 'Rosas al por mayor en Ámsterdam – de Ecuador | Welyflor',
        desc: 'Rosas premium de Ecuador al por mayor desde nuestro stock en Amstelveen, cerca de Schiphol y Aalsmeer. Pedidos en línea 24/7, entrega en toda Europa.',
        h1: 'Rosas al por mayor en <em>Ámsterdam</em>', eyebrow: 'Europa',
        p: ['Nuestro equipo holandés dirige nuestro almacén en Meerlandenweg 33, Amstelveen, cerca de Schiphol y del centro floral de Aalsmeer. Nuestros clientes compran del stock europeo en vivo y entregamos en toda Europa.',
          'Con Welyflor Trade también puede comprar cajas completas: cajas empacadas en inventario en IPH en Ámsterdam, listas para cargar en su camión, cajas en tránsito desde Quito, o FOB Quito.',
          'Todas las rosas vienen de nuestra propia finca de más de 60 hectáreas en Cayambe, Ecuador, empresa familiar desde 1995, con más de 100 variedades en todos los colores.'] },
      krakow: { title: 'Rosas al por mayor en Kraków – de Ecuador | Welyflor',
        desc: 'Rosas premium de Ecuador al por mayor desde nuestro stock en Kraków. Producto fresco todos los días, reparto propio en toda Polonia, pedidos en línea.',
        h1: 'Rosas al por mayor en <em>Kraków</em>', eyebrow: 'Polonia',
        p: ['Welyflor tiene stock en Kraków para nuestros clientes en Polonia, con producto fresco todos los días y reparto propio en todo el país.',
          'Las rosas vienen de nuestra propia finca de más de 60 hectáreas en Cayambe, Ecuador, empresa familiar desde 1995: más de 100 variedades en todos los colores y largos.',
          'Haga su pedido en línea de día y de noche, o llame a nuestro equipo en Polonia: +48 514 909 019.'] },
    },
    popular: 'Variedades populares',
  },
  it: {
    vTitle: 'Rosa {name} – all’ingrosso dall’Ecuador | Welyflor',
    vDesc: '{name}, una rosa {colour} dalla nostra azienda di 60+ ha a Cayambe, Ecuador.{lens} All’ingrosso da Miami, Amsterdam e Kraków.',
    vEyebrow: 'Rosa · {Colour}', vLens: ' Lunghezze stelo {l} cm.',
    vP1: '{name} è una rosa {colour} che coltiviamo noi stessi nella nostra azienda a 2.850 m ai piedi del vulcano Cayambe, in Ecuador. Il sole forte dell’equatore e le notti fresche danno boccioli grandi, steli robusti e un colore intenso tutto l’anno.',
    vP2: 'Welyflor è un’azienda di famiglia che coltiva rose dal 1995. {name} viene tagliata, selezionata e confezionata nella nostra azienda, mantenuta nella catena del freddo e spedita in aereo ogni giorno.',
    vP3: 'Acquista {name} all’ingrosso dal nostro stock a Miami per il Nord America, ad Amsterdam per l’Europa o a Kraków per la Polonia, oppure FOB Quito tramite Welyflor Trade. Disponibilità, lunghezze e prezzi aggiornati nel webshop del tuo mercato.',
    fColour: 'Colore', fLens: 'Lunghezze stelo', fOrigin: 'Origine', fOriginV: 'Cayambe, Ecuador (2.850 m)', fGrower: 'Produttore', fGrowerV: 'Welyflor, azienda di famiglia dal 1995',
    fStock: 'Stock', fStockV: 'Miami · Amsterdam · Kraków · FOB Quito', fLensNone: 'su richiesta',
    related: 'Altre rose {colour}', mia: 'Webshop Miami', ams: 'Webshop Amsterdam', src: 'Chiedici / ricerca su richiesta', home: 'Home Welyflor',
    markets: {
      miami: { title: 'Rose all’ingrosso a Miami – dall’Ecuador | Welyflor',
        desc: 'Rose premium dall’Ecuador all’ingrosso dal nostro stock a Miami (Doral, FL). Arrivano da Quito ogni giorno, ordini 24/7 nel nostro webshop.',
        h1: 'Rose all’ingrosso a <em>Miami</em>', eyebrow: 'Nord America',
        p: ['Le nostre rose volano da Quito a Miami ogni giorno. Arrivano in una catena del freddo ininterrotta al nostro stock presso Logiztik Alliance, 1800 NW 89th Place a Doral, Florida, pronte per i nostri clienti in tutto il Nord America.',
          'Tutto proviene dalla nostra azienda di oltre 60 ettari a Cayambe, Ecuador, gestita dalla nostra famiglia dal 1995: più di 100 varietà in ogni colore e in lunghezze da 40 a 90 cm.',
          'Ordina a qualsiasi ora nel webshop Miami con stock e prezzi aggiornati, oppure chiedi al nostro team di trovare qualsiasi fiore ti serva.'] },
      amsterdam: { title: 'Rose all’ingrosso ad Amsterdam – dall’Ecuador | Welyflor',
        desc: 'Rose premium dall’Ecuador all’ingrosso dal nostro stock ad Amstelveen, vicino a Schiphol e Aalsmeer. Ordini online 24/7, consegna in tutta Europa.',
        h1: 'Rose all’ingrosso ad <em>Amsterdam</em>', eyebrow: 'Europa',
        p: ['Il nostro team olandese gestisce il nostro magazzino in Meerlandenweg 33 ad Amstelveen, vicino a Schiphol e al polo dei fiori di Aalsmeer. I nostri clienti ordinano dallo stock europeo aggiornato e consegniamo in tutta Europa.',
          'Con Welyflor Trade puoi anche acquistare scatole intere: scatole confezionate in magazzino presso IPH ad Amsterdam, pronte da caricare sul tuo camion, scatole in transito da Quito, oppure FOB Quito.',
          'Tutte le rose provengono dalla nostra azienda di oltre 60 ettari a Cayambe, Ecuador, azienda di famiglia dal 1995, con più di 100 varietà in ogni colore.'] },
      krakow: { title: 'Rose all’ingrosso a Kraków – dall’Ecuador | Welyflor',
        desc: 'Rose premium dall’Ecuador all’ingrosso dal nostro stock a Kraków. Rifornimento fresco ogni giorno, consegna propria in tutta la Polonia, ordini online.',
        h1: 'Rose all’ingrosso a <em>Kraków</em>', eyebrow: 'Polonia',
        p: ['Welyflor ha uno stock a Kraków per i nostri clienti in Polonia, con rifornimento fresco ogni giorno e consegna propria in tutto il paese.',
          'Le rose provengono dalla nostra azienda di oltre 60 ettari a Cayambe, Ecuador, azienda di famiglia dal 1995: più di 100 varietà in ogni colore e lunghezza.',
          'Ordina online giorno e notte, oppure chiama il nostro team polacco al +48 514 909 019.'] },
    },
    popular: 'Varietà popolari',
  },
};

// ---------------------------------------------------------------- page shell from the built homepage -------------
function shell(lang) {
  const html = fs.readFileSync(path.join(D, lang === 'en' ? '' : lang, 'index.html'), 'utf8');
  const head = html.split(/<body[^>]*>/)[0].replace(/<link rel="preload" as="image"[^>]*><!--home only[^>]*-->\n?/, ''); // hero preload: homepage only
  const hdr = html.match(/<header class="hdr"[\s\S]*?<\/header>/)[0];
  const ftr = html.match(/<footer class="ftr">[\s\S]*?<\/footer>/)[0];
  const mbar = html.match(/<div class="mbar"[\s\S]*?<\/div>/)[0];
  const fix = (x) => x.replace(/href="#(?!top")/g, 'href="index.html#').replace(/href="#top"/g, 'href="index.html"');
  return { head, hdr: fix(hdr), ftr: fix(ftr), mbar };
}
function seoHead(head, { lang, file, title, desc, ld }) {
  let h = head.replace(/<!--seo:[\s\S]*?<!--\/seo-->\n?/, '')
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(title)}</title>`)
    .replace(/<meta name="description" content="[^"]*">/, `<meta name="description" content="${esc(desc)}">`)
    .replace(/\sdata-path="[^"]*"/, ` data-path="${file}"`);
  const alt = LANGS.map((l) => `<link rel="alternate" hreflang="${l}" href="${urlOf(l, file)}">`).join('\n');
  const block = `<!--seo: generated by tools/seo-pages.mjs-->
<link rel="canonical" href="${urlOf(lang, file)}">
${alt}
<link rel="alternate" hreflang="x-default" href="${urlOf('en', file)}">
<meta name="theme-color" content="#1d2a22">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Welyflor">
<meta property="og:locale" content="${LOCALE[lang]}">
<meta property="og:url" content="${urlOf(lang, file)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:image" content="${ld.image}">
<meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">${JSON.stringify(ld.json)}</script>
<!--/seo-->`;
  return h.replace('</head>', block + '\n</head>');
}
function page(lang, s, meta, body) {
  return `${seoHead(s.head, meta)}<body data-page="seo">\n\n${s.hdr}\n\n${body}\n\n${s.ftr}\n\n${s.mbar}\n<script src="${lang === 'en' ? '' : '../'}assets/main.js"></script>\n</body>\n</html>\n`;
}
const crumbs = (lang, items) => ({ '@type': 'BreadcrumbList', itemListElement: items.map(([name, file], i) => ({ '@type': 'ListItem', position: i + 1, name, item: urlOf(lang, file) })) });
const crumbNav = (lang, items) => `<nav class="crumbs" aria-label="${esc(B[lang].trail)}">${items.map(([name, file], i) => (i === items.length - 1 ? `<span aria-current="page">${esc(name)}</span>` : `<a href="${file || 'index.html'}">${esc(name)}</a>`)).join(' <span aria-hidden="true">›</span> ')}</nav>`;
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const groupOf = (v) => GROUPS.find((g) => g.colors.includes(v.color));
const inGroup = (g) => CAT.filter((v) => g.colors.includes(v.color));
const maxLen = (v) => Math.max(0, ...(LEN[v.name] || []));
const top = (list) => list.filter((v) => maxLen(v) === Math.max(...list.map(maxLen)));
const N80 = CAT.filter((v) => (LEN[v.name] || []).includes(80)).length;
const link = (v) => `<a href="rose-${slug(v.name)}.html">${esc(v.name)}</a>`;
const range = (v) => { const L = LEN[v.name]; return L ? (L.length > 1 ? `${L[0]}–${L[L.length - 1]} cm` : `${L[0]} cm`) : ''; };
const phraseVars = (b, g) => ({ phrase: b.phrase[g.key], Phrase: cap(b.phrase[g.key]), n: inGroup(g).length });
const STEPS = [...new Set(Object.values(LEN).flat())].sort((x, y) => x - y);
const lenTable = (lang, list) => { const b = B[lang]; return `<div class="seo-table"><table><thead><tr><th scope="col">${b.variety}</th><th scope="col">${b.colour}</th>${STEPS.map((s) => `<th scope="col">${s} cm</th>`).join('')}</tr></thead><tbody>${list.map((v) => `<tr><th scope="row">${link(v)}</th><td>${esc(colName(lang, v.color))}</td>${STEPS.map((s) => `<td>${(LEN[v.name] || []).includes(s) ? '✓' : '–'}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`; };
const colourLinks = (lang, skip) => `<ul class="seo-links">${GROUPS.filter((g) => g !== skip).map((g) => `<li><a href="${groupFile(g)}">${esc(cap(B[lang].phrase[g.key]))}</a></li>`).join('')}</ul>`;
const guideLinks = (lang) => `<ul class="seo-links"><li><a href="${GUIDE}">${B[lang].bLink}</a></li><li><a href="${STEMS}">${B[lang].sLink}</a></li></ul>`;
const catName = (lang) => (DICT[lang] && DICT[lang]['nav.catalog']) || 'Catalog';
// the two warehouses with a street address on the site; same @id as in the homepage data (tools/prerender.mjs)
const PLACE = {
  miami: { name: 'Welyflor Miami', phone: '+1 386 359 4166', tel: '+1-386-359-4166', line: '1800 NW 89th Place, Doral, FL 33172 (US)', address: { streetAddress: '1800 NW 89th Place', addressLocality: 'Doral', addressRegion: 'FL', postalCode: '33172', addressCountry: 'US' }, routes: ['mia', 'fob'] },
  amsterdam: { name: 'Welyflor Amsterdam', phone: '+31 (0)20 765 00 05', tel: '+31-20-765-0005', line: 'Meerlandenweg 33, 1187 ZR Amstelveen (NL)', address: { streetAddress: 'Meerlandenweg 33', addressLocality: 'Amstelveen', postalCode: '1187 ZR', addressCountry: 'NL' }, routes: ['ams', 'iph', 'fob'] },
};
const routeTable = (b, keys) => `<div class="seo-table"><table><thead><tr>${b.rCols.map((c) => `<th scope="col">${c}</th>`).join('')}</tr></thead><tbody>${keys.map((k) => `<tr><th scope="row">${b.r[k][0]}</th><td>${b.r[k][1]}</td><td>${b.r[k][2]}</td></tr>`).join('')}</tbody></table></div>`;
const cta = (t, root) => `<div class="seo-cta"><a class="btn btn--mia" href="${SHOP.mia}" target="_blank" rel="noopener">${t.mia} ↗</a><a class="btn btn--rose" href="${SHOP.ams}" target="_blank" rel="noopener">${t.ams} ↗</a><a class="btn" href="index.html#contact">${t.src} →</a></div>`;
const card = (v, root, lang) => `<a class="var" href="rose-${slug(v.name)}.html"><img loading="lazy" src="${root}${v.img}" alt="${esc(v.name)}" width="440" height="440"><div><b>${esc(v.name)}</b><small>${esc(colName(lang, v.color))}${range(v) ? ' · ' + range(v) : ''}</small></div></a>`;

// ---------------------------------------------------------------- build --------------------------------------------
const files = [];
for (const lang of LANGS) {
  const t = TX[lang], b = B[lang], s = shell(lang), root = lang === 'en' ? '' : '../', dir = path.join(D, lang === 'en' ? '' : lang);
  for (const v of CAT) {
    const file = `rose-${slug(v.name)}.html`, L = LEN[v.name];
    const vars = { name: esc(v.name), colour: colLow(lang, v.color), Colour: colName(lang, v.color), a: /^[aeiou]/i.test(v.color) ? 'an' : 'a', l: L ? L.join(', ') : '' };
    // meta description: lengths as a range (all lists are in 10 cm steps, so 40–90 = 40, 50 … 90) to stay under ~160 characters
    vars.lens = L ? fill(t.vLens, { ...vars, l: L.length > 1 ? `${L[0]}–${L[L.length - 1]}` : L[0] }) : '';
    const title0 = fill(t.vTitle, { ...vars, name: v.name }), title = [...title0].length > 60 ? title0.replace(/ \| Welyflor$/, '') : title0, // long names: brand suffix dropped to stay ≤ 60
       desc = fill(t.vDesc, { ...vars, name: v.name });
    const rel = CAT.filter((x) => x.color === v.color && x.name !== v.name).slice(0, 8);
    const g = groupOf(v), h1 = fill(b.rose, { name: v.name }), trail = [['Welyflor', ''], [catName(lang), 'catalog.html'], ...(g ? [[cap(b.phrase[g.key]), groupFile(g)]] : []), [v.name, file]];
    // what is different about this variety, from the length table: its place among its colour, and longer alternatives
    const notes = [];
    if (L) {
      const longer = g ? inGroup(g).filter((x) => maxLen(x) > maxLen(v)).sort((x, y) => (y.color === v.color) - (x.color === v.color) || maxLen(y) - maxLen(x)).slice(0, 4) : [];
      if (L.includes(80)) notes.push(fill(b.v80, { name: esc(v.name), n: N80 }));
      else if (g && !longer.length) notes.push(fill(b.vTop, { ...phraseVars(b, g), name: esc(v.name), max: maxLen(v) }));
      if (longer.length) notes.push(fill(b.vLonger, { list: longer.map((x) => `${link(x)} (${maxLen(x)} cm)`).join(', ') }));
    }
    const body = `<section class="page-hero"><div class="wrap">${crumbNav(lang, trail)}<p class="eyebrow">${esc(fill(t.vEyebrow, vars))}</p><h1>${esc(h1)}</h1></div></section>
<main class="wrap seo-page">
  <div class="seo-var">
    <img src="${root}${v.img}" alt="${esc(h1)} – ${esc(colName(lang, v.color))}" width="440" height="440" fetchpriority="high">
    <div>
      <p class="lead">${fill(t.vP1, vars)}</p>
      <p>${fill(t.vP2, vars)}</p>
      <p>${fill(t.vP3, vars)}</p>
      <dl class="seo-facts">
        <dt>${t.fColour}</dt><dd>${esc(colName(lang, v.color))}</dd>
        <dt>${t.fLens}</dt><dd>${L ? L.join(' · ') + ' cm' : t.fLensNone}</dd>
        <dt>${t.fOrigin}</dt><dd>${t.fOriginV}</dd>
        <dt>${t.fGrower}</dt><dd>${t.fGrowerV}</dd>
        <dt>${t.fStock}</dt><dd>${t.fStockV}</dd>
      </dl>
      ${notes.length ? `<p>${notes.join(' ')}</p>` : ''}
      ${cta(t, root)}
    </div>
  </div>
  ${rel.length ? `<h2 class="seo-h2">${fill(t.related, vars)}</h2><div class="cat-grid">${rel.map((x) => card(x, root, lang)).join('')}</div>` : ''}
  <ul class="seo-links">${g ? `<li><a href="${groupFile(g)}">${esc(fill(b.more, phraseVars(b, g)))}</a></li>` : ''}<li><a href="${STEMS}">${b.sLink}</a></li><li><a href="${GUIDE}">${b.bLink}</a></li></ul>
</main>`;
    const ld = { image: SITE + v.img, json: { '@context': 'https://schema.org', '@graph': [crumbs(lang, trail)] } };
    fs.writeFileSync(path.join(dir, file), page(lang, s, { lang, file, title, desc, ld }, body));
    files.push([lang, file, '0.6']);
  }
  for (const [key, m] of Object.entries(t.markets)) {
    const file = `wholesale-roses-${key}.html`, place = PLACE[key]; // Kraków: unchanged, no street address on the site
    const pop = POPULAR.map((n) => CAT.find((c) => c.name === n)).filter(Boolean);
    const body = `<section class="page-hero"><div class="wrap"><p class="eyebrow">${m.eyebrow}</p><h1>${m.h1}</h1></div></section>
<main class="wrap seo-page">
  <div class="prose">${m.p.map((p, i) => `<p${i === 0 ? ' class="lead"' : ''}>${p}</p>`).join('\n')}</div>
  ${cta(t, root)}
  ${place ? `<h2 class="seo-h2">${b.order}</h2>${routeTable(b, place.routes)}
  <p><a href="${GUIDE}">${b.bLink}</a></p>
  <dl class="seo-facts"><dt>${b.address}</dt><dd>${place.line}</dd><dt>${b.phone}</dt><dd><a href="tel:${place.tel.replace(/-/g, '')}">${place.phone}</a></dd></dl>
  <h2 class="seo-h2">${b.byColour}</h2>${colourLinks(lang)}` : ''}
  <h2 class="seo-h2">${t.popular}</h2>
  <div class="cat-grid">${pop.map((x) => card(x, root, lang)).join('')}</div>
</main>`;
    const ld = { image: SITE + 'assets/img/og-quito.jpg', json: { '@context': 'https://schema.org', '@graph': [crumbs(lang, [['Welyflor', ''], [m.h1.replace(/<[^>]+>/g, ''), file]]),
      ...(place ? [{ '@type': 'LocalBusiness', '@id': `${SITE}#${key}`, name: place.name, parentOrganization: { '@type': 'Organization', '@id': SITE + '#org', name: 'Welyflor', url: SITE }, url: urlOf('en', file), image: SITE + 'assets/img/roses-orange.jpg', telephone: place.tel, address: { '@type': 'PostalAddress', ...place.address } }] : [])] } };
    fs.writeFileSync(path.join(dir, file), page(lang, s, { lang, file, title: m.title, desc: m.desc, ld }, body));
    files.push([lang, file, '0.8']);
  }
  // buyer pages (tools/seo-content.mjs): one per colour group, the stem length table and the buying guide
  const og = SITE + 'assets/img/og-quito.jpg';
  const write = (file, h1, title0, desc, image, main, trail) => {
    const title = [...title0].length > 60 ? title0.replace(/ \| Welyflor$/, '') : title0;
    const items = [['Welyflor', ''], ...trail, [h1, file]];
    const body = `<section class="page-hero"><div class="wrap">${crumbNav(lang, items)}<h1>${esc(h1)}</h1></div></section>\n<main class="wrap seo-page">\n${main}\n</main>`;
    fs.writeFileSync(path.join(dir, file), page(lang, s, { lang, file, title, desc, ld: { image, json: { '@context': 'https://schema.org', '@graph': [crumbs(lang, items)] } } }, body));
    files.push([lang, file, '0.8']);
  };
  for (const g of GROUPS) {
    const list = inGroup(g), pv = phraseVars(b, g), best = top(list);
    write(groupFile(g), fill(b.gH1, pv), fill(b.gTitle, pv), fill(b.gDesc, pv), SITE + (list.find((v) => POPULAR.includes(v.name)) || list[0]).img,
      `  <div class="prose"><p class="lead">${fill(b.gLead, pv)}</p><p>${fill(b.gLong, { max: maxLen(best[0]), list: best.map(link).join(', ') })}</p></div>
  ${lenTable(lang, list)}
  <p>${b.live}</p>
  ${cta(t, root)}
  <div class="cat-grid">${list.map((x) => card(x, root, lang)).join('')}</div>
  ${guideLinks(lang)}
  <h2 class="seo-h2">${b.others}</h2>${colourLinks(lang, g)}`, [[catName(lang), 'catalog.html']]);
  }
  const all = { total: CAT.length, n: N80 };
  const rest = CAT.filter((v) => !groupOf(v));
  write(STEMS, b.sH1, b.sTitle, fill(b.sDesc, all), og,
    `  <div class="prose"><p class="lead">${fill(b.sLead, all)}</p><p>${b.live}</p></div>
  ${GROUPS.map((g) => `<h2 class="seo-h2"><a href="${groupFile(g)}">${esc(cap(b.phrase[g.key]))}</a></h2>${lenTable(lang, inGroup(g))}`).join('\n  ')}
  <h2 class="seo-h2">${b.others}</h2>${lenTable(lang, rest)}
  ${cta(t, root)}
  <ul class="seo-links"><li><a href="${GUIDE}">${b.bLink}</a></li></ul>`, [[catName(lang), 'catalog.html']]);
  write(GUIDE, b.bH1, b.bTitle, b.bDesc, og,
    `  <div class="prose"><p class="lead">${b.bLead}</p></div>
  <h2 class="seo-h2">${b.rH}</h2>${routeTable(b, ['mia', 'ams', 'iph', 'fob'])}
  <ul class="seo-links"><li><a href="wholesale-roses-miami.html">${t.markets.miami.h1.replace(/<[^>]+>/g, '')}</a></li><li><a href="wholesale-roses-amsterdam.html">${t.markets.amsterdam.h1.replace(/<[^>]+>/g, '')}</a></li><li><a href="${STEMS}">${b.sLink}</a></li></ul>
  <div class="prose">${b.s.map(([q, a]) => `<h2>${q}</h2><p>${a}</p>`).join('\n')}</div>
  <div class="seo-cta"><a class="btn btn--rose" href="index.html#contact">${b.contact} →</a></div>
  <h2 class="seo-h2">${b.byColour}</h2>${colourLinks(lang)}`, []);
  // catalog: plain links to the colour pages, the table and the guide (build-pages.py/prerender.mjs rewrite this file first)
  const cf = path.join(dir, 'catalog.html');
  fs.writeFileSync(cf, fs.readFileSync(cf, 'utf8').replace('  <div class="cat-cta">', () => `  <h2>${b.byColour}</h2>${colourLinks(lang)}\n  ${guideLinks(lang)}\n  <div class="cat-cta">`));
}

// sitemap: add these URLs (prerender.mjs wrote the core pages)
const sm = path.join(D, 'sitemap.xml'); let xml = fs.readFileSync(sm, 'utf8').replace(/<!--seo-pages-->[\s\S]*?<!--\/seo-pages-->\n?/, '');
const today = new Date().toISOString().slice(0, 10); const add = ['<!--seo-pages-->'];
for (const [lang, file, prio] of files) {
  add.push(`<url><loc>${urlOf(lang, file)}</loc><lastmod>${today}</lastmod><priority>${prio}</priority>`);
  for (const l of LANGS) add.push(`  <xhtml:link rel="alternate" hreflang="${l}" href="${urlOf(l, file)}"/>`);
  add.push(`  <xhtml:link rel="alternate" hreflang="x-default" href="${urlOf('en', file)}"/></url>`);
}
add.push('<!--/seo-pages-->');
fs.writeFileSync(sm, xml.replace('</urlset>', add.join('\n') + '\n</urlset>'));
console.log(`built ${files.length} search landing pages (${CAT.length} varieties + 3 markets + ${GROUPS.length} colours + stem lengths + buying guide, ${LANGS.length} languages); linked from menu/footer/catalog, listed in sitemap.xml`);

// tools/lastmod.json: per page, a hash of its own text and the day that text last changed. A new header, footer or build
// alone does not count, so <lastmod> in the live sitemap (cloudflare/build.mjs) stays believable for search engines.
const LM = path.join(D, 'tools', 'lastmod.json');
const old = fs.existsSync(LM) ? JSON.parse(fs.readFileSync(LM, 'utf8')) : {}, lm = {};
for (const lang of LANGS) {
  const dir = path.join(D, lang === 'en' ? '' : lang);
  for (const f of fs.readdirSync(dir).filter((n) => n.endsWith('.html')).sort()) {
    const h = fs.readFileSync(path.join(dir, f), 'utf8');
    const own = (h.match(/<title>[\s\S]*?<\/title>/) || [''])[0] + (h.match(/<meta name="description"[^>]*>/) || [''])[0] + h.slice(h.indexOf('</header>'), h.indexOf('<footer')).replace(/\s+/g, ' ');
    const hash = crypto.createHash('sha256').update(own).digest('hex').slice(0, 12), key = (lang === 'en' ? '' : lang + '/') + f;
    lm[key] = old[key] && old[key][0] === hash ? old[key] : [hash, process.env.WF_DATE || today];
  }
}
fs.writeFileSync(LM, '{\n' + Object.entries(lm).map(([k, v]) => `${JSON.stringify(k)}: ${JSON.stringify(v)}`).join(',\n') + '\n}\n');
