/* Welyflor site languages (owner 2026-11-30): the same 7 languages and switcher as Welyflor Trade.
   English is the default. Polish IP -> Polish, Ecuador IP -> Spanish (geo.php); a language the visitor picks wins.

   HOW TO ADD OR CHANGE A TEXT
   1. In the HTML (index.html or tools/<page>.body.html) put the English text on an element with data-i18n="some.key"
      (the element's inner HTML is replaced, so wrap only the text, e.g. <span data-i18n="x">Text</span> <span class="arr">→</span>).
      Attributes: data-i18n-attr="placeholder:some.key;aria-label:other.key".
   2. Add "some.key" with the translation to every language below (nl, pl, de, fr, es, it). English needs no entry:
      the English text in the HTML is the fallback for any missing key.
   3. Run python3 tools/build-pages.py when you changed the header/footer or a tools/*.body.html file.
   Texts built by JavaScript (form messages, catalog counts, colour names…) have their English in T.en.
   Wording rules: "our customers", "North America", no currencies, Miami flights every day, Kraków fresh supply every day. */
(function () {
var T = {};

T.en = {
  'lang.label': 'Language', 'lang.other': 'Other', 'lang.otherAria': 'Other languages',
  'form.sending': 'Sending…',
  'form.ok': 'Thank you! Your message has been sent. Our team will get back to you within one working day.',
  'form.err': 'Sorry, the message could not be sent. Please email sales@welyflor.com or call us.',
  'form.errInvalid': 'Please fill in your name and a valid email address.',
  'form.errRate': 'Too many messages. Please try again later or call us.',
  'strip.hubs3': '3 hubs', 'strip.hubs2': '2 hubs',
  'var.more': '<b>{n}</b>varieties<br>in the full catalog →', 'var.alt': '{name} rose',
  'cat.all': 'All', 'cat.count': '{n} of {total} varieties',
  'col.White': 'White', 'col.Cream': 'Cream', 'col.Yellow': 'Yellow', 'col.Orange': 'Orange', 'col.Peach': 'Peach', 'col.Coral': 'Coral', 'col.Pink': 'Pink', 'col.Light Pink': 'Light Pink', 'col.Hot Pink': 'Hot Pink', 'col.Red': 'Red', 'col.Lavender': 'Lavender', 'col.Green': 'Green', 'col.Sand': 'Sand', 'col.Bicolor': 'Bicolor', 'col.Novelty': 'Novelty',
  'wa.fab': 'Chat with us on WhatsApp',
  'wa.greet': 'Hello Welyflor, I would like more information about your roses.'
};

T.nl = {
  'lang.label': 'Taal', 'lang.other': 'Overig', 'lang.otherAria': 'Andere talen',
  'title.home': 'Groothandel rozen van onze kwekerij – Quito, Ecuador | Welyflor',
  'desc.home': 'Eigen rozenkwekerij bij Quito, Ecuador. Familiebedrijf sinds 1995, 60+ ha premium rozen. Voorraad in Miami, Amsterdam, Kraków. Bestel 24/7 online.',
  'title.catalog': 'Rozencatalogus uit Ecuador, groothandel | Welyflor', 'desc.catalog': 'De volledige rozencatalogus van Welyflor: elke soort die we produceren, per kleur. Live beschikbaarheid en prijzen in de webshops van Miami, Amsterdam, Kraków.',
  'title.krakow': 'Welyflor Kraków — verse rozen in Polen', 'desc.krakow': 'Welyflor Kraków: premium rozen uit Ecuador en ons partnerassortiment uit lokale voorraad, geleverd in heel Polen.',
  'title.privacy': 'Privacybeleid — Welyflor', 'desc.privacy': 'Hoe Welyflor B.V. persoonsgegevens verzamelt, gebruikt en beschermt, en wat je rechten zijn.',
  'hdr.homeAria': 'Welyflor home', 'hdr.menu': 'Menu', 'hdr.order': 'Nu bestellen',
  'nav.sourcing': 'Inkoop', 'nav.catalog': 'Catalogus', 'nav.farm': 'Onze kwekerij', 'nav.sus': 'Duurzaamheid', 'nav.contact': 'Contact',
  'shop.mia': 'Webshop Miami', 'shop.ams': 'Webshop Amsterdam', 'shop.krk': 'Webshop Kraków', 'shop.src': 'Inkoop op aanvraag', 'shop.app': 'Welyflor-app',
  'om.mia': 'Noord-Amerika · voorraad in Miami', 'om.ams': 'Europa · voorraad in Amstelveen', 'om.trade': 'Online kopen · FOB Quito of FOB Amsterdam', 'om.krk': 'Polen · voorraad in Kraków', 'om.src': 'Elke bloem, elke hoeveelheid',
  'hero.bgAria': 'Rozenkas van Welyflor aan de voet van de vulkaan Cayambe, Ecuador',
  'hero.tag1': 'Live voorraad · 24/7 bestellen', 'hero.tag2': 'Familiebedrijf sinds 1995', 'hero.tag3': 'Kwekerij van 60+ hectare · 2.850 m · Ecuador', 'cert': 'Florverde-gecertificeerd',
  'hero.h1': 'De mooiste rozen van Ecuador, <em>op voorraad</em> bij jou in de buurt.',
  'hero.lead': 'Bestel rechtstreeks uit onze live voorraad in Miami, Amsterdam en Kraków, op elk moment van de dag. Zoek je iets wat wij niet produceren? Laat ons weten wat je zoekt en wij kopen het voor je in.',
  'mkt.na': 'Noord-Amerika', 'mkt.mia': 'Voorraad in Miami, elke dag ingevlogen vanaf onze kwekerij.', 'mkt.miaGo': 'Naar voorraad Miami',
  'mkt.eu': 'Europa', 'mkt.ams': 'Voorraad in Amstelveen, naast bloemencentrum Aalsmeer.', 'mkt.amsGo': 'Naar voorraad Amsterdam',
  'mkt.pl': 'Polen', 'mkt.krk': 'Voorraad in Kraków, elke dag vers, geleverd in heel Polen.', 'mkt.krkGo': 'Naar voorraad Kraków',
  'mkt.ww': 'Wereldwijd', 'mkt.req': 'Op aanvraag', 'mkt.src': 'Elke soort, elke kleur of bloemsoort, in de hoeveelheid die je nodig hebt.', 'mkt.srcGo': 'Aanvraag sturen',
  'strip.aria': 'Kerncijfers', 'strip.farm': 'eigen kwekerij op 2.850 m, Cayambe', 'strip.since': 'familiebedrijf sinds', 'strip.online': 'online bestellen, live voorraad', 'strip.cert': 'duurzaam gecertificeerd',
  'strip.hubs3': '3 hubs', 'strip.hubs2': '2 hubs',
  'shop.eyebrow': 'Waar kopen', 'shop.h2': 'Eén kwekerij. <em>Voorraad dicht</em> bij je bedrijf.',
  'shop.lead': 'We produceren onze rozen op onze eigen kwekerij van ruim 60 hectare in Ecuador en houden ze op voorraad in onze eigen magazijnen. Zo koop je kant-en-klare voorraad in plaats van te wachten op een zending van de kwekerij. Kies je markt, log in en bestel.',
  'mia.eyebrow': 'Vestiging Miami', 'mia.h3': 'Vanuit Miami voor Noord-Amerika',
  'mia.lead': 'Onze rozen vliegen elke dag van Quito naar Miami en gaan daar direct op voorraad. Onze klanten bestellen online en wij verzenden vanuit Miami.',
  'mia.l1': 'Live voorraad Miami in de Welyflor-webshop, 24/7', 'mia.l2': 'Dagelijkse vluchten vanaf onze kwekerij in Ecuador', 'mia.l3': 'Verpakking en labels op maat voor jouw winkels', 'mia.l4': 'Een eigen verkoopteam voor Noord-Amerika',
  'meta.market': 'Markt', 'meta.wh': 'Magazijn', 'meta.phone': 'Telefoon', 'mia.cta': 'Naar voorraad Miami', 'cta.account': 'Account openen',
  'ams.eyebrow': 'Vestiging Amsterdam', 'ams.h3': 'Vanuit Amstelveen voor Europa',
  'ams.lead': 'Ons Nederlandse team runt een voorraadmagazijn in Amstelveen, vlak bij Schiphol en bloemencentrum Aalsmeer. Bestel uit live Europese voorraad; wij leveren in heel Europa.',
  'ams.l1': 'Live voorraad Amsterdam in de webshop, 24/7', 'ams.l2': 'Welyflor-rozen plus een breed assortiment van partnerkwekerijen', 'ams.l3': 'Bestel losse bossen, gemengde dozen of vaste orders', 'ams.l4': 'Koop volle dozen FOB Quito of nog vóór de landing, via Welyflor Trade', 'ams.l5': 'Nederlandse kennis en Nederlandse service, vanaf dag één',
  'ams.cta': 'Naar voorraad Amsterdam', 'ams.trade': 'Welyflor Trade: online kopen',
  'krk.eyebrow': 'Vestiging Kraków', 'krk.h3': 'Vanuit Kraków voor Polen', 'krk.lead': 'Welyflor-voorraad in Kraków voor onze klanten, met eigen bezorging in heel Polen. Bestel online, dag en nacht.',
  'krk.l1': 'Live voorraad in Kraków, online te bestellen', 'krk.l2': 'Eigen bezorgroutes door heel Polen', 'krk.l3': 'Elke dag verse aanvoer', 'krk.cta': 'Ontdek Kraków',
  'tr.eyebrow': 'Welyflor Trade · FOB Quito &amp; FOB Amsterdam', 'tr.h2': 'Online kopen, <em>FOB Quito of FOB Amsterdam.</em>',
  'tr.lead': 'Onze tweede webshop is voor klanten die volle dozen bestellen. Koop <b>FOB Quito</b> en verzend met je eigen agent, of laat ze naar Amsterdam leveren. Kies dozen die bij IPH in Amsterdam op voorraad staan, dozen die al onderweg zijn, of bestel vooruit op basis van de oogstprognoses van onze kwekerij tegen een vaste prijs.',
  'tr.cta': 'Open Welyflor Trade', 'tr.access': 'Toegang aanvragen',
  'tr.l1s': '01 · Klaar om te laden', 'tr.l1h': 'Dozen bij IPH', 'tr.l1p': 'Ingepakte dozen op voorraad bij IPH in Amsterdam, klaar om op jouw truck te laden.', 'tr.fob': 'OOK BESCHIKBAAR VOOR FOB QUITO-VERKOOP', 'opt.fob': 'FOB Quito (Welyflor Trade)',
  'tr.l2s': '02 · Onderweg', 'tr.l2h': 'Onderweg vanuit Quito', 'tr.l2p': 'Dozen die al naar Amsterdam vliegen. Bekijk de aankomstdatum en claim ze vóór de landing.',
  'tr.l3s': '03 · Vooruit bestellen', 'tr.l3h': 'Uit onze prognoses', 'tr.l3p': 'Boek toekomstige dozen op basis van onze oogstprognoses. Vaste prijs en vast volume, voor jou geoogst en ingepakt.',
  'tr.l4s': '04 · Voor bloemisten', 'tr.l4h': 'Bunch × Box-programma', 'tr.l4p': 'Via onze partner-groothandels stellen bloemisten hun eigen dozen van 4 bossen × 25 stelen samen, rechtstreeks van onze kwekerij.', 'tr.l4a': 'Meer over Bunch × Box',
  'bxb.eyebrow': 'Bunch × Box · Met onze partner-groothandels', 'bxb.h3': 'Bloemisten stellen hun eigen doos samen, <em>rechtstreeks van onze kwekerij.</em>',
  'bxb.lead': 'We werken samen met partner-groothandels en geven hun bloemisten direct toegang tot onze voorraad. Bloemisten kiezen vooraf en stellen elke doos samen naar hun eigen wensen in soorten en lengtes. Zo verloopt alles snel en soepel, precies wat verse bloemen nodig hebben.',
  'bxb.promise': 'Geen voorraad, geen levertijden, geen verspilling, gewoon dagverse bloemen.', 'bxb.l1': 'Dozen van 4 bossen × 25 stelen, soorten en lengtes vrij te combineren', 'bxb.l2': 'Bloemen komen gehydrateerd aan, klaar om te verkopen of te verwerken, dankzij Arrive Alive!', 'bxb.l3': 'Leverdagen bepaald door je groothandel', 'bxb.l4': 'Vaste orders en seizoensorders',
  'bxb.login': 'Inloggen bij Bunch × Box', 'bxb.whs': '<b>Ben je groothandel?</b> Bied ook jouw bloemisten onze kwekerijvoorraad aan. Neem contact op met ons team.', 'bxb.partner': 'Word partner', 'bxb.ph1': 'Bunch × Box doosontwerp', 'bxb.ph2': 'Bunch × Box rozen', 'bxb.ph3': 'De Bunch × Box-webshop', 'om.bxb': 'Inloggen voor aangesloten bloemisten',
  'how.eyebrow': 'Zo werkt bestellen', 'how.h2': 'Van de kas naar <em>je winkelwagen</em> in drie stappen.', 'how.lead': 'Je ziet echte voorraad met echte prijzen, geen prijslijst. Wat in de webshop staat, is klaar voor verzending.',
  'how.s1': 'Vertel ons je markt en bedrijfsgegevens. We zetten je account binnen één werkdag klaar.',
  'how.s2h': 'Shop live voorraad', 'how.s2': 'Blader door onze voorraad in Miami of Amsterdam op soort, kleur en lengte.',
  'how.s3h': 'Wij pakken in &amp; verzenden', 'how.s3': 'Je bestelling wordt in ons magazijn ingepakt en verzonden. Je verkoopcontact houdt je op de hoogte.',
  'var.eyebrow': 'Onze soorten', 'var.h2': 'Intense kleuren, <em>lang houdbaar in de vaas</em>.', 'var.lead': 'Een selectie van wat we produceren. Live beschikbaarheid en prijzen staan in de webshop voor jouw markt.',
  'var.prev': 'Vorige', 'var.next': 'Volgende', 'var.cta': 'Bekijk de volledige catalogus', 'var.link': 'Live voorraad &amp; prijzen in je webshop',
  'var.more': '<b>{n}</b>soorten<br>in de volledige catalogus →', 'var.alt': 'Roos {name}',
  'src.eyebrow': 'Inkoop op aanvraag', 'src.h2': 'Wat je ook zoekt, <em>wij kopen het in.</em>',
  'src.lead': 'Naast onze eigen rozen kopen we in bij geselecteerde partnerkwekers. Stuur ons je lijst, of het nu gaat om een soort die wij niet produceren, een speciale kleur, een evenement of een wekelijks programma: wij maken een offerte, bundelen alles en verzenden het met je Welyflor-bestelling.',
  'chip.1': 'Rozen', 'chip.2': 'Tuinrozen', 'chip.3': 'Trosrozen', 'chip.4': 'Anjers', 'chip.5': 'Gipskruid', 'chip.6': 'Alstroemeria', 'chip.7': 'Hortensia', 'chip.8': 'Gekleurd &amp; geverfd', 'chip.9': 'Groen &amp; vulmateriaal', 'chip.10': 'Seizoen &amp; evenementen',
  'src.cta': 'Praat met onze inkopers', 'src.qh': 'Offerte aanvragen', 'src.qp': 'Vertel ons wat je nodig hebt. Een inkoper reageert binnen één werkdag.',
  'f.name': 'Naam', 'f.company': 'Bedrijf', 'f.email': 'E-mail', 'f.deliver': 'Leveren in',
  'opt.usa': 'Noord-Amerika (Miami)', 'opt.eu': 'Europa (Amsterdam)', 'opt.pl': 'Polen (Kraków)', 'opt.other': 'Overig', 'opt.src': 'Inkoopaanvraag',
  'f.need': 'Wat heb je nodig?', 'f.needPh': 'bijv. 20 dozen Pink Floyd 60 cm, wekelijks vanaf week 3; perzikkleurige tuinrozen voor een bruiloft op 14 mei…',
  'f.noteSrc': 'Gaat rechtstreeks naar onze inkopers.', 'f.sendReq': 'Aanvraag versturen',
  'farm.h2': 'Een familiebedrijf, <em>rozenkweker sinds 1995.</em>',
  'farm.p1': 'Welyflor is een familiebedrijf. We zijn in 1995 begonnen en leiden het bedrijf nog steeds zelf, van de kassen in Ecuador tot de magazijnen in Miami, Amsterdam en Kraków. We combineren Nederlandse kennis met de beste groeiomstandigheden ter wereld.',
  'farm.p2': 'Onze kwekerij beslaat meer dan 60 hectare op 2.850 meter hoogte aan de voet van de vulkaan Cayambe, precies op de evenaar. Twaalf uur felle zon, koude nachten en milde dagen zorgen voor grote knoppen, stevige stelen en intense kleuren, het hele jaar door in dezelfde kwaliteit.',
  'farm.f1': 'kassen op 2.850 m', 'farm.f2': 'zon per dag, het hele jaar', 'farm.f3b': 'Sinds 1995', 'farm.f3': 'familiebedrijf, door de familie geleid', 'farm.f4': 'dagen constante kwaliteit, geen seizoenen', 'farm.cta': 'Zo produceren wij',
  'sus.seal': 'Sustainable Flowers-gecertificeerd', 'sus.h2': 'Mooie rozen, <em>verantwoord gekweekt.</em>',
  'sus.lead': 'Welyflor is gecertificeerd volgens Florverde Sustainable Flowers. Onafhankelijke auditors controleren hoe we met onze mensen omgaan, water en energie gebruiken en gewassen beschermen, zodat jouw klanten onze rozen met een gerust hart kunnen kopen.',
  'sus.p1': 'Onafhankelijk getoetst aan de Florverde Sustainable Flowers-standaard: sociale, milieu- en teeltcriteria.',
  'sus.p2h': 'Biologische gewasbescherming', 'sus.p2': 'Geïntegreerde gewasbescherming. Natuurlijke vijanden en biologische middelen eerst; chemie is de uitzondering.',
  'sus.p3h': 'Zorg voor water &amp; bodem', 'sus.p3': 'Zorgvuldige irrigatie en fertigatie, met regelmatige controle van hoeveel water en voeding we gebruiken.',
  'sus.p4h': 'Mensen eerst', 'sus.p4': 'Een veilige, eerlijke werkplek voor ons team in Cayambe: opleiding, gezondheid en veiligheid, en vaste banen het hele jaar door.',
  'krkb.new': 'Nieuw', 'krkb.lead': 'Onze derde hub. Onze klanten in Polen kunnen Welyflor-rozen en ons partnerassortiment bestellen uit lokale voorraad, met elke dag verse aanvoer en eigen bezorging in heel Polen.',
  'app.h2': 'Je voorraad in je broekzak.', 'app.p': 'Bekijk de beschikbaarheid, bestel favorieten opnieuw en volg je bestellingen op je telefoon.', 'app.ios': 'Download in de', 'app.android': 'Ontdek het op',
  'ct.h2': 'Word klant.', 'ct.mia': 'Noord-Amerika · Miami', 'ct.ams': 'Europa · Amsterdam', 'ct.pl': 'Polen · Kraków', 'ct.ec': 'Kwekerij &amp; andere markten · Ecuador',
  'wa.cta': 'WhatsApp ons', 'wa.fab': 'Chat met ons via WhatsApp', 'wa.greet': 'Hallo Welyflor, ik wil graag meer informatie over jullie rozen.',
  'f.fullname': 'Volledige naam', 'f.phone': 'Telefoon / WhatsApp', 'f.btype': 'Soort bedrijf',
  'biz.1': 'Groothandel', 'biz.2': 'Bloemist', 'biz.3': 'Supermarkt / keten', 'biz.4': 'Evenementen- / bruiloftsstylist', 'biz.5': 'Importeur',
  'f.msg': 'Bericht', 'f.msgPh': 'Vertel ons wat je koopt en hoe vaak.', 'f.noteSales': 'Gaat naar het verkoopteam voor jouw markt.', 'f.send': 'Versturen',
  'ftr.p': 'Familiebedrijf sinds 1995. Premium rozen uit Ecuador van onze kwekerij van ruim 60 hectare op 2.850 m, op voorraad in Miami, Amsterdam en Kraków.',
  'ftr.guide': 'Zo koopt u in', 'ftr.stems': 'Soorten op steellengte', 'ftr.loc': 'Groothandel rozen', 'loc.mia': 'Groothandel rozen in Miami', 'loc.ams': 'Groothandel rozen in Amsterdam', 'loc.krk': 'Groothandel rozen in Kraków',
  'ftr.shop': 'Shop', 'ftr.trade': 'Welyflor Trade (online kopen)', 'ftr.company': 'Bedrijf', 'ftr.become': 'Word klant', 'ftr.rights': 'Alle rechten voorbehouden.', 'ftr.privacy': 'Privacybeleid',
  'mbar.mia': 'Shop Miami', 'mbar.ams': 'Shop Amsterdam',
  'cat.h1': 'Onze <em>rozen</em>catalogus', 'cat.lead': 'Elke soort die we op onze kwekerij in Cayambe produceren: filter je op kleur of zoek je op naam. Live beschikbaarheid, lengtes en prijzen voor jouw markt staan in onze webshop.',
  'cat.searchLabel': 'Soorten zoeken', 'cat.searchPh': 'Zoek een soort…', 'cat.filter': 'Filter op kleur',
  'cat.empty': 'Geen soort gevonden. Kun je niet vinden wat je zoekt? <a class="link" href="index.html#sourcing">Wij kopen het in →</a>',
  'cat.ready': 'Klaar om te bestellen?', 'cat.readyP': 'Bekijk live voorraad, lengtes en prijzen in de webshop voor jouw markt.',
  'cat.all': 'Alle', 'cat.count': '{n} van {total} soorten',
  'col.White': 'Wit', 'col.Cream': 'Crème', 'col.Yellow': 'Geel', 'col.Orange': 'Oranje', 'col.Peach': 'Perzik', 'col.Coral': 'Koraal', 'col.Pink': 'Roze', 'col.Light Pink': 'Lichtroze', 'col.Hot Pink': 'Felroze', 'col.Red': 'Rood', 'col.Lavender': 'Lavendel', 'col.Green': 'Groen', 'col.Sand': 'Zand', 'col.Bicolor': 'Tweekleurig', 'col.Novelty': 'Bijzonder',
  'kp.eyebrow': 'Vestiging Kraków · Polen', 'kp.lead': 'Onze derde hub. Onze klanten in Polen bestellen Welyflor-rozen en ons partnerassortiment uit lokale voorraad in Kraków, bezorgd met onze eigen bussen in heel Polen.',
  'kp.s1h': 'Lokale voorraad', 'kp.s1': 'Verse rozen op voorraad in Kraków, met elke dag verse aanvoer.',
  'kp.s2h': 'Online bestellen, in het Pools', 'kp.s2': 'Onze webshop toont live voorraad. Bestel dag en nacht.',
  'kp.s3h': 'Eigen bezorging', 'kp.s3': 'Onze chauffeurs leveren op vaste routes door heel Polen bij je bedrijf af.',
  'pv.h1': 'Privacy<em>beleid</em>',
  'form.sending': 'Versturen…', 'form.ok': 'Bedankt! Je bericht is verstuurd. Ons team neemt binnen één werkdag contact met je op.',
  'form.err': 'Sorry, het bericht kon niet worden verstuurd. Mail naar sales@welyflor.com of bel ons.',
  'form.errInvalid': 'Vul je naam en een geldig e-mailadres in.', 'form.errRate': 'Te veel berichten. Probeer het later opnieuw of bel ons.'
};

T.pl = {
  'lang.label': 'Język', 'lang.other': 'Inne', 'lang.otherAria': 'Inne języki',
  'title.home': 'Róże hurtowo z naszej plantacji – Quito, Ekwador | Welyflor',
  'desc.home': 'Rodzinna plantacja róż koło Quito w Ekwadorze, od 1995 r. 60+ ha róż premium w hurcie. Magazyny w Miami, Amsterdamie i Krakowie. Zamawiaj online 24/7.',
  'title.catalog': 'Katalog róż z Ekwadoru, hurtowo | Welyflor', 'desc.catalog': 'Pełny katalog róż Welyflor: wszystkie odmiany, które uprawiamy, według koloru. Aktualna dostępność i ceny w sklepach online w Miami, Amsterdamie i Krakowie.',
  'title.krakow': 'Welyflor Kraków — świeże róże w Polsce', 'desc.krakow': 'Welyflor Kraków: róże premium z Ekwadoru i asortyment naszych partnerów z lokalnego magazynu, z dostawą w całej Polsce.',
  'title.privacy': 'Polityka prywatności — Welyflor', 'desc.privacy': 'Jak Welyflor B.V. zbiera, wykorzystuje i chroni dane osobowe oraz jakie prawa Państwu przysługują.',
  'hdr.homeAria': 'Welyflor — strona główna', 'hdr.menu': 'Menu', 'hdr.order': 'Zamów teraz',
  'nav.sourcing': 'Zaopatrzenie', 'nav.catalog': 'Katalog', 'nav.farm': 'Plantacja', 'nav.sus': 'Zrównoważony rozwój', 'nav.contact': 'Kontakt',
  'shop.mia': 'Sklep Miami', 'shop.ams': 'Sklep Amsterdam', 'shop.krk': 'Sklep Kraków', 'shop.src': 'Zakup na zamówienie', 'shop.app': 'Aplikacja Welyflor',
  'om.mia': 'Ameryka Północna · magazyn w Miami', 'om.ams': 'Europa · magazyn w Amstelveen', 'om.trade': 'Zakupy online · FOB Quito lub FOB Amsterdam', 'om.krk': 'Polska · magazyn w Krakowie', 'om.src': 'Każdy kwiat, każda ilość',
  'hero.bgAria': 'Szklarnia z różami Welyflor u stóp wulkanu Cayambe w Ekwadorze',
  'hero.tag1': 'Bieżące stany · zamówienia 24/7', 'hero.tag2': 'Firma rodzinna od 1995 roku', 'hero.tag3': 'Plantacja 60+ ha · 2850 m n.p.m. · Ekwador', 'cert': 'Certyfikat Florverde',
  'hero.h1': 'Najpiękniejsze róże z Ekwadoru, <em>w magazynie</em> blisko Państwa.',
  'hero.lead': 'Zamawiaj bezpośrednio z naszych bieżących stanów magazynowych w Miami, Amsterdamie i Krakowie, o każdej porze dnia. Szukają Państwo czegoś, czego nie uprawiamy? Wystarczy nam napisać – znajdziemy to dla Państwa.',
  'mkt.na': 'Ameryka Północna', 'mkt.mia': 'Magazyn w Miami, codzienne dostawy lotnicze z naszej plantacji.', 'mkt.miaGo': 'Magazyn Miami',
  'mkt.eu': 'Europa', 'mkt.ams': 'Magazyn w Amstelveen, tuż obok centrum kwiatowego Aalsmeer.', 'mkt.amsGo': 'Magazyn Amsterdam',
  'mkt.pl': 'Polska', 'mkt.krk': 'Magazyn w Krakowie, świeży towar codziennie, dostawy w całej Polsce.', 'mkt.krkGo': 'Magazyn Kraków',
  'mkt.ww': 'Cały świat', 'mkt.req': 'Na zamówienie', 'mkt.src': 'Każda odmiana, kolor czy gatunek kwiatów, w potrzebnej Państwu ilości.', 'mkt.srcGo': 'Wyślij zapytanie',
  'strip.aria': 'Najważniejsze fakty', 'strip.farm': 'własna plantacja na 2850 m n.p.m., Cayambe', 'strip.since': 'firma rodzinna od', 'strip.online': 'zamówienia online, bieżące stany', 'strip.cert': 'certyfikat zrównoważonej uprawy',
  'strip.hubs3': '3 centra', 'strip.hubs2': '2 centra',
  'shop.eyebrow': 'Gdzie kupić', 'shop.h2': 'Jedna plantacja. <em>Magazyn blisko</em> Państwa firmy.',
  'shop.lead': 'Uprawiamy róże na własnej plantacji o powierzchni ponad 60 hektarów w Ekwadorze i trzymamy je w naszych własnych magazynach. Dzięki temu kupują Państwo gotowy towar, zamiast czekać na dostawę z plantacji. Wystarczy wybrać rynek, zalogować się i zamówić.',
  'mia.eyebrow': 'Oddział Miami', 'mia.h3': 'Z Miami dla Ameryki Północnej',
  'mia.lead': 'Nasze róże codziennie lecą z Quito do Miami i trafiają prosto do magazynu. Nasi klienci zamawiają online, a my wysyłamy z Miami.',
  'mia.l1': 'Bieżące stany magazynu w Miami w sklepie Welyflor, 24/7', 'mia.l2': 'Codzienne loty z naszej plantacji w Ekwadorze', 'mia.l3': 'Indywidualne pakowanie i etykiety dla Państwa sklepów', 'mia.l4': 'Dedykowany zespół sprzedaży dla Ameryki Północnej',
  'meta.market': 'Rynek', 'meta.wh': 'Magazyn', 'meta.phone': 'Telefon', 'mia.cta': 'Magazyn Miami', 'cta.account': 'Załóż konto',
  'ams.eyebrow': 'Oddział Amsterdam', 'ams.h3': 'Z Amstelveen dla Europy',
  'ams.lead': 'Nasz holenderski zespół prowadzi magazyn w Amstelveen, blisko lotniska Schiphol i centrum kwiatowego Aalsmeer. Zamawiaj z bieżących stanów w Europie – dostarczamy w całej Europie.',
  'ams.l1': 'Bieżące stany magazynu w Amsterdamie w sklepie, 24/7', 'ams.l2': 'Róże Welyflor oraz szeroki asortyment plantacji partnerskich', 'ams.l3': 'Pojedyncze pęczki, pudła mieszane lub zamówienia stałe', 'ams.l4': 'Pełne pudła FOB Quito lub jeszcze przed lądowaniem, przez Welyflor Trade', 'ams.l5': 'Holenderskie doświadczenie i holenderska obsługa od pierwszego dnia',
  'ams.cta': 'Magazyn Amsterdam', 'ams.trade': 'Welyflor Trade: zakupy online',
  'krk.eyebrow': 'Oddział Kraków', 'krk.h3': 'Z Krakowa dla Polski', 'krk.lead': 'Magazyn Welyflor w Krakowie dla naszych klientów, z własnym transportem w całej Polsce. Zamawiaj online, w dzień i w nocy.',
  'krk.l1': 'Bieżące stany w Krakowie, zamówienia online', 'krk.l2': 'Własne trasy dostaw w całej Polsce', 'krk.l3': 'Świeże dostawy każdego dnia', 'krk.cta': 'Poznaj Kraków',
  'tr.eyebrow': 'Welyflor Trade · FOB Quito i FOB Amsterdam', 'tr.h2': 'Zakupy online, <em>FOB Quito lub FOB Amsterdam.</em>',
  'tr.lead': 'Nasz drugi sklep internetowy jest dla klientów, którzy zamawiają pełne pudła. Kupują Państwo <b>FOB Quito</b> i wysyłają z własnym agentem lub z dostawą do Amsterdamu. Do wyboru są pudła na stanie w IPH w Amsterdamie, pudła już w drodze lub przedsprzedaż z prognoz zbiorów naszej plantacji po stałej cenie.',
  'tr.cta': 'Otwórz Welyflor Trade', 'tr.access': 'Poproś o dostęp',
  'tr.l1s': '01 · Gotowe do załadunku', 'tr.l1h': 'Pudła w IPH', 'tr.l1p': 'Spakowane pudła na stanie w IPH w Amsterdamie, gotowe do załadunku na Państwa ciężarówkę.', 'tr.fob': 'DOSTĘPNE RÓWNIEŻ W SPRZEDAŻY FOB QUITO', 'opt.fob': 'FOB Quito (Welyflor Trade)',
  'tr.l2s': '02 · W drodze', 'tr.l2h': 'W drodze z Quito', 'tr.l2p': 'Pudła, które już lecą do Amsterdamu. Sprawdź datę przylotu i zarezerwuj je przed lądowaniem.',
  'tr.l3s': '03 · Przedsprzedaż', 'tr.l3h': 'Z naszych prognoz', 'tr.l3p': 'Rezerwuj przyszłe pudła na podstawie prognoz zbiorów. Stała cena i ilość, zebrane i spakowane dla Państwa.',
  'tr.l4s': '04 · Dla kwiaciarni', 'tr.l4h': 'Program Bunch × Box', 'tr.l4p': 'Przez nasze hurtownie partnerskie kwiaciarnie składają własne pudła po 4 pęczki × 25 łodyg, prosto z naszej plantacji.', 'tr.l4a': 'Więcej o Bunch × Box',
  'bxb.eyebrow': 'Bunch × Box · Z naszymi hurtowniami partnerskimi', 'bxb.h3': 'Kwiaciarnie składają własne pudło, <em>prosto z naszej plantacji.</em>',
  'bxb.lead': 'Współpracujemy z hurtowniami partnerskimi i dajemy ich kwiaciarniom bezpośredni dostęp do naszego asortymentu. Kwiaciarnie wybierają z wyprzedzeniem i składają każde pudło według własnych potrzeb: odmiany i długości. Dzięki temu wszystko przebiega szybko i sprawnie, a właśnie tego potrzebują świeże kwiaty.',
  'bxb.promise': 'Bez magazynu, bez czasu oczekiwania, bez strat, tylko codziennie świeże kwiaty.', 'bxb.l1': 'Pudła po 4 pęczki × 25 łodyg, odmiany i długości można dowolnie łączyć', 'bxb.l2': 'Kwiaty docierają nawodnione, gotowe do sprzedaży lub dalszej obróbki, dzięki Arrive Alive!', 'bxb.l3': 'Dni dostaw ustala Państwa hurtownia', 'bxb.l4': 'Zamówienia stałe i sezonowe',
  'bxb.login': 'Zaloguj się do Bunch × Box', 'bxb.whs': '<b>Prowadzą Państwo hurtownię?</b> Proszę zaoferować swoim kwiaciarniom także asortyment prosto z naszej plantacji. Zapraszamy do kontaktu.', 'bxb.partner': 'Zostań naszym partnerem', 'bxb.ph1': 'Projekt pudła Bunch × Box', 'bxb.ph2': 'Róże Bunch × Box', 'bxb.ph3': 'Sklep internetowy Bunch × Box', 'om.bxb': 'Logowanie dla kwiaciarni w programie',
  'how.eyebrow': 'Jak zamawiać', 'how.h2': 'Ze szklarni do <em>koszyka</em> w trzech krokach.', 'how.lead': 'Widzą Państwo rzeczywiste stany i rzeczywiste ceny, a nie cennik. To, co jest w sklepie, jest gotowe do wysyłki.',
  'how.s1': 'Prosimy podać rynek i dane firmy. Konto przygotujemy w ciągu jednego dnia roboczego.',
  'how.s2h': 'Kupuj z bieżących stanów', 'how.s2': 'Przeglądaj nasz magazyn w Miami lub Amsterdamie według odmiany, koloru i długości.',
  'how.s3h': 'Pakujemy i wysyłamy', 'how.s3': 'Zamówienie jest pakowane w naszym magazynie i wysyłane. Państwa opiekun handlowy informuje o postępach.',
  'var.eyebrow': 'Nasze odmiany', 'var.h2': 'Intensywne kolory, <em>długa trwałość w wazonie</em>.', 'var.lead': 'Wybór tego, co uprawiamy. Aktualna dostępność i ceny są w sklepie internetowym dla Państwa rynku.',
  'var.prev': 'Poprzednie', 'var.next': 'Następne', 'var.cta': 'Zobacz pełny katalog', 'var.link': 'Bieżące stany i ceny w sklepie',
  'var.more': '<b>{n}</b>odmian<br>w pełnym katalogu →', 'var.alt': 'Róża {name}',
  'src.eyebrow': 'Zakup na zamówienie', 'src.h2': 'Czegokolwiek Państwo potrzebują, <em>znajdziemy to.</em>',
  'src.lead': 'Oprócz własnych róż kupujemy od wybranych plantacji partnerskich. Prosimy przesłać nam listę – odmianę, której nie uprawiamy, specjalny kolor, wydarzenie lub program tygodniowy – a przygotujemy ofertę, skompletujemy towar i wyślemy go razem z Państwa zamówieniem Welyflor.',
  'chip.1': 'Róże', 'chip.2': 'Róże ogrodowe', 'chip.3': 'Róże gałązkowe', 'chip.4': 'Goździki', 'chip.5': 'Gipsówka', 'chip.6': 'Alstremeria', 'chip.7': 'Hortensja', 'chip.8': 'Barwione i malowane', 'chip.9': 'Zieleń i wypełniacze', 'chip.10': 'Sezonowe i na wydarzenia',
  'src.cta': 'Porozmawiaj z naszymi kupcami', 'src.qh': 'Zapytanie ofertowe', 'src.qp': 'Prosimy napisać, czego Państwo potrzebują. Kupiec odpowie w ciągu jednego dnia roboczego.',
  'f.name': 'Imię i nazwisko', 'f.company': 'Firma', 'f.email': 'E-mail', 'f.deliver': 'Dostawa do',
  'opt.usa': 'Ameryka Północna (Miami)', 'opt.eu': 'Europa (Amsterdam)', 'opt.pl': 'Polska (Kraków)', 'opt.other': 'Inne', 'opt.src': 'Zapytanie o zakup',
  'f.need': 'Czego Państwo potrzebują?', 'f.needPh': 'np. 20 pudeł Pink Floyd 60 cm co tydzień od 3. tygodnia; brzoskwiniowe róże ogrodowe na wesele 14 maja…',
  'f.noteSrc': 'Trafia bezpośrednio do naszych kupców.', 'f.sendReq': 'Wyślij zapytanie',
  'farm.h2': 'Firma rodzinna, <em>uprawiamy róże od 1995 roku.</em>',
  'farm.p1': 'Welyflor to firma rodzinna. Zaczęliśmy w 1995 roku i nadal sami prowadzimy firmę – od szklarni w Ekwadorze po magazyny w Miami, Amsterdamie i Krakowie – łącząc holenderskie doświadczenie z najlepszymi warunkami uprawy na świecie.',
  'farm.p2': 'Nasza plantacja zajmuje ponad 60 hektarów na wysokości 2850 metrów u stóp wulkanu Cayambe, dokładnie na równiku. Dwanaście godzin silnego słońca, zimne noce i łagodne dni dają duże pąki, mocne łodygi i intensywne kolory – w tej samej jakości przez cały rok.',
  'farm.f1': 'szklarni na 2850 m n.p.m.', 'farm.f2': 'słońca dziennie, przez cały rok', 'farm.f3b': 'Od 1995', 'farm.f3': 'firma rodzinna, zarządzana przez rodzinę', 'farm.f4': 'dni stałej jakości, bez sezonów', 'farm.cta': 'Jak uprawiamy',
  'sus.seal': 'Certyfikat Sustainable Flowers', 'sus.h2': 'Piękne róże, <em>uprawiane odpowiedzialnie.</em>',
  'sus.lead': 'Welyflor posiada certyfikat Florverde Sustainable Flowers. Niezależni audytorzy sprawdzają, jak traktujemy naszych pracowników, jak korzystamy z wody i energii oraz jak chronimy uprawy – dzięki temu Państwa klienci mogą kupować nasze róże z pełnym zaufaniem.',
  'sus.p1': 'Niezależny audyt według standardu Florverde Sustainable Flowers: kryteria społeczne, środowiskowe i dobrej praktyki rolniczej.',
  'sus.p2h': 'Biologiczna ochrona roślin', 'sus.p2': 'Integrowana ochrona roślin. Najpierw pożyteczne owady i środki biologiczne; chemia jest wyjątkiem.',
  'sus.p3h': 'Dbałość o wodę i glebę', 'sus.p3': 'Staranne nawadnianie i fertygacja oraz regularna kontrola zużycia wody i składników odżywczych.',
  'sus.p4h': 'Ludzie przede wszystkim', 'sus.p4': 'Bezpieczne i uczciwe miejsce pracy dla naszego zespołu w Cayambe: szkolenia, BHP i stałe zatrudnienie przez cały rok.',
  'krkb.new': 'Nowość', 'krkb.lead': 'Nasze trzecie centrum. Nasi klienci w Polsce mogą zamawiać róże Welyflor i asortyment partnerów z lokalnego magazynu – ze świeżymi dostawami każdego dnia i własnym transportem w całej Polsce.',
  'app.h2': 'Magazyn zawsze pod ręką.', 'app.p': 'Sprawdzaj dostępność, ponawiaj ulubione zamówienia i śledź dostawy w telefonie.', 'app.ios': 'Pobierz w', 'app.android': 'Pobierz z',
  'ct.h2': 'Zostań naszym klientem.', 'ct.mia': 'Ameryka Północna · Miami', 'ct.ams': 'Europa · Amsterdam', 'ct.pl': 'Polska · Kraków', 'ct.ec': 'Plantacja i inne rynki · Ekwador',
  'wa.cta': 'Napisz na WhatsApp', 'wa.fab': 'Czat z nami na WhatsApp', 'wa.greet': 'Dzień dobry, chciałbym/chciałabym otrzymać więcej informacji o Państwa różach.',
  'f.fullname': 'Imię i nazwisko', 'f.phone': 'Telefon / WhatsApp', 'f.btype': 'Rodzaj działalności',
  'biz.1': 'Hurtownia', 'biz.2': 'Kwiaciarnia', 'biz.3': 'Supermarket / sieć', 'biz.4': 'Dekorator wydarzeń / ślubów', 'biz.5': 'Importer',
  'f.msg': 'Wiadomość', 'f.msgPh': 'Prosimy napisać, co i jak często Państwo kupują.', 'f.noteSales': 'Trafia do zespołu sprzedaży dla Państwa rynku.', 'f.send': 'Wyślij',
  'ftr.p': 'Firma rodzinna od 1995 roku. Róże premium z Ekwadoru z naszej plantacji o powierzchni ponad 60 ha na wysokości 2850 m, dostępne w magazynach w Miami, Amsterdamie i Krakowie.',
  'ftr.guide': 'Jak kupować hurtowo', 'ftr.stems': 'Odmiany według długości łodygi', 'ftr.loc': 'Róże hurtowo', 'loc.mia': 'Róże hurtowo w Miami', 'loc.ams': 'Róże hurtowo w Amsterdamie', 'loc.krk': 'Róże hurtowo w Krakowie',
  'ftr.shop': 'Sklep', 'ftr.trade': 'Welyflor Trade (zakupy online)', 'ftr.company': 'Firma', 'ftr.become': 'Zostań klientem', 'ftr.rights': 'Wszelkie prawa zastrzeżone.', 'ftr.privacy': 'Polityka prywatności',
  'mbar.mia': 'Sklep Miami', 'mbar.ams': 'Sklep Amsterdam',
  'cat.h1': 'Nasz katalog <em>róż</em>', 'cat.lead': 'Wszystkie odmiany uprawiane na naszej plantacji w Cayambe. Filtruj według koloru lub szukaj po nazwie. Aktualna dostępność, długości i ceny dla Państwa rynku są w sklepie internetowym.',
  'cat.searchLabel': 'Szukaj odmian', 'cat.searchPh': 'Szukaj odmiany…', 'cat.filter': 'Filtruj według koloru',
  'cat.empty': 'Nie znaleziono odmiany. Nie ma tego, czego Państwo szukają? <a class="link" href="index.html#sourcing">Znajdziemy to →</a>',
  'cat.ready': 'Gotowi do zamówienia?', 'cat.readyP': 'Bieżące stany, długości i ceny znajdą Państwo w sklepie internetowym dla swojego rynku.',
  'cat.all': 'Wszystkie', 'cat.count': '{n} z {total} odmian',
  'col.White': 'Białe', 'col.Cream': 'Kremowe', 'col.Yellow': 'Żółte', 'col.Orange': 'Pomarańczowe', 'col.Peach': 'Brzoskwiniowe', 'col.Coral': 'Koralowe', 'col.Pink': 'Różowe', 'col.Light Pink': 'Jasnoróżowe', 'col.Hot Pink': 'Intensywnie różowe', 'col.Red': 'Czerwone', 'col.Lavender': 'Lawendowe', 'col.Green': 'Zielone', 'col.Sand': 'Piaskowe', 'col.Bicolor': 'Dwukolorowe', 'col.Novelty': 'Nowości',
  'kp.eyebrow': 'Oddział Kraków · Polska', 'kp.lead': 'Nasze trzecie centrum. Nasi klienci w Polsce zamawiają róże Welyflor i asortyment partnerów z lokalnego magazynu w Krakowie, z dostawą naszymi własnymi samochodami w całej Polsce.',
  'kp.s1h': 'Lokalny magazyn', 'kp.s1': 'Świeże róże w magazynie w Krakowie, ze świeżymi dostawami każdego dnia.',
  'kp.s2h': 'Zamówienia online, po polsku', 'kp.s2': 'Nasz sklep internetowy pokazuje bieżące stany. Zamawiaj w dzień i w nocy.',
  'kp.s3h': 'Własny transport', 'kp.s3': 'Nasi kierowcy dostarczają towar do Państwa firmy na stałych trasach w całej Polsce.',
  'pv.h1': 'Polityka <em>prywatności</em>',
  'form.sending': 'Wysyłanie…', 'form.ok': 'Dziękujemy! Wiadomość została wysłana. Nasz zespół odpowie w ciągu jednego dnia roboczego.',
  'form.err': 'Niestety nie udało się wysłać wiadomości. Prosimy napisać na sales@welyflor.com lub zadzwonić.',
  'form.errInvalid': 'Prosimy podać imię i nazwisko oraz prawidłowy adres e-mail.', 'form.errRate': 'Zbyt wiele wiadomości. Prosimy spróbować później lub zadzwonić.'
};

T.es = {
  'lang.label': 'Idioma', 'lang.other': 'Otros', 'lang.otherAria': 'Otros idiomas',
  'title.home': 'Rosas al por mayor de nuestra finca – Quito, Ecuador | Welyflor',
  'desc.home': 'Finca familiar de rosas cerca de Quito, Ecuador, desde 1995. Más de 60 ha de rosas premium al por mayor. Stock en Miami, Ámsterdam y Kraków. Pida en línea 24/7.',
  'title.catalog': 'Catálogo de rosas de Ecuador al por mayor | Welyflor', 'desc.catalog': 'Catálogo completo de rosas Welyflor: todas nuestras variedades, por color. Disponibilidad y precios en vivo en las tiendas online de Miami, Ámsterdam y Kraków.',
  'title.krakow': 'Welyflor Kraków — rosas frescas en Polonia', 'desc.krakow': 'Welyflor Kraków: rosas premium de Ecuador y la gama de nuestros socios desde stock local, con entrega en toda Polonia.',
  'title.privacy': 'Política de privacidad — Welyflor', 'desc.privacy': 'Cómo Welyflor B.V. recopila, utiliza y protege los datos personales, y cuáles son sus derechos.',
  'hdr.homeAria': 'Inicio de Welyflor', 'hdr.menu': 'Menú', 'hdr.order': 'Pedir ahora',
  'nav.sourcing': 'Abastecimiento', 'nav.catalog': 'Catálogo', 'nav.farm': 'Nuestra finca', 'nav.sus': 'Sostenibilidad', 'nav.contact': 'Contacto',
  'shop.mia': 'Tienda Miami', 'shop.ams': 'Tienda Ámsterdam', 'shop.krk': 'Tienda Kraków', 'shop.src': 'Abastecimiento a pedido', 'shop.app': 'App Welyflor',
  'om.mia': 'Norteamérica · stock en Miami', 'om.ams': 'Europa · stock en Amstelveen', 'om.trade': 'Compra en línea · FOB Quito o FOB Ámsterdam', 'om.krk': 'Polonia · stock en Kraków', 'om.src': 'Cualquier flor, cualquier cantidad',
  'hero.bgAria': 'Invernadero de rosas Welyflor en el volcán Cayambe, Ecuador',
  'hero.tag1': 'Inventario en vivo · pedidos 24/7', 'hero.tag2': 'Empresa familiar desde 1995', 'hero.tag3': 'Finca de más de 60 ha · 2.850 m · Ecuador', 'cert': 'Certificación Florverde',
  'hero.h1': 'Las mejores rosas de Ecuador, <em>en stock</em> cerca de usted.',
  'hero.lead': 'Haga su pedido directamente desde nuestro inventario en vivo en Miami, Ámsterdam y Kraków, a cualquier hora del día. ¿Necesita algo que no cultivamos? Cuéntenos qué busca y lo conseguimos para usted.',
  'mkt.na': 'Norteamérica', 'mkt.mia': 'Inventario en Miami, con vuelos desde nuestra finca todos los días.', 'mkt.miaGo': 'Ver stock de Miami',
  'mkt.eu': 'Europa', 'mkt.ams': 'Stock en Amstelveen, junto al centro floral de Aalsmeer.', 'mkt.amsGo': 'Ver stock de Ámsterdam',
  'mkt.pl': 'Polonia', 'mkt.krk': 'Stock en Kraków, fresco todos los días, con entrega en toda Polonia.', 'mkt.krkGo': 'Ver stock de Kraków',
  'mkt.ww': 'Todo el mundo', 'mkt.req': 'A pedido', 'mkt.src': 'Cualquier variedad, color o tipo de flor, en la cantidad que necesite.', 'mkt.srcGo': 'Enviar una solicitud',
  'strip.aria': 'Datos clave', 'strip.farm': 'finca propia a 2.850 m, Cayambe', 'strip.since': 'empresa familiar desde', 'strip.online': 'pedidos en línea, stock en vivo', 'strip.cert': 'certificación de sostenibilidad',
  'strip.hubs3': '3 centros', 'strip.hubs2': '2 centros',
  'shop.eyebrow': 'Dónde comprar', 'shop.h2': 'Una finca. <em>Stock cerca</em> de su negocio.',
  'shop.lead': 'Cultivamos nuestras rosas en nuestra propia finca de más de 60 hectáreas en Ecuador y las mantenemos en stock en nuestras propias bodegas. Así usted compra inventario listo, sin esperar un envío desde la finca. Elija su mercado, inicie sesión y haga su pedido.',
  'mia.eyebrow': 'Operación Miami', 'mia.h3': 'Atendemos Norteamérica desde Miami',
  'mia.lead': 'Nuestras rosas vuelan de Quito a Miami todos los días y entran directamente al stock. Nuestros clientes piden en línea y despachamos desde Miami.',
  'mia.l1': 'Inventario de Miami en vivo en la tienda Welyflor, 24/7', 'mia.l2': 'Vuelos diarios desde nuestra finca en Ecuador', 'mia.l3': 'Empaque y etiquetas personalizados para sus tiendas', 'mia.l4': 'Un equipo de ventas dedicado a Norteamérica',
  'meta.market': 'Mercado', 'meta.wh': 'Bodega', 'meta.phone': 'Teléfono', 'mia.cta': 'Ver inventario de Miami', 'cta.account': 'Abrir una cuenta',
  'ams.eyebrow': 'Operación Ámsterdam', 'ams.h3': 'Atendemos Europa desde Amstelveen',
  'ams.lead': 'Nuestro equipo holandés maneja una bodega de stock en Amstelveen, cerca de Schiphol y del centro floral de Aalsmeer. Pida desde el stock europeo en vivo y entregamos en toda Europa.',
  'ams.l1': 'Stock de Ámsterdam en vivo en la tienda, 24/7', 'ams.l2': 'Rosas Welyflor y una amplia gama de fincas socias', 'ams.l3': 'Pida ramos sueltos, cajas mixtas o pedidos fijos', 'ams.l4': 'Compre cajas completas FOB Quito o antes de que aterricen, a través de Welyflor Trade', 'ams.l5': 'Experiencia y servicio holandeses desde el primer día',
  'ams.cta': 'Ver stock de Ámsterdam', 'ams.trade': 'Welyflor Trade: compra en línea',
  'krk.eyebrow': 'Operación Kraków', 'krk.h3': 'Atendemos Polonia desde Kraków', 'krk.lead': 'Stock de Welyflor en Kraków para nuestros clientes, con entrega propia en toda Polonia. Pida en línea, de día y de noche.',
  'krk.l1': 'Stock en vivo en Kraków, con pedidos en línea', 'krk.l2': 'Rutas de entrega propias en toda Polonia', 'krk.l3': 'Abastecimiento fresco todos los días', 'krk.cta': 'Conozca Kraków',
  'tr.eyebrow': 'Welyflor Trade · FOB Quito y FOB Ámsterdam', 'tr.h2': 'Compre en línea, <em>FOB Quito o FOB Ámsterdam.</em>',
  'tr.lead': 'Nuestra segunda tienda en línea es para clientes que piden cajas completas. Compre <b>FOB Quito</b> y despache con su propia agencia de carga, o reciba las cajas en Ámsterdam. Elija cajas en inventario en IPH en Ámsterdam, cajas que ya están en camino, o haga una preventa a partir de las proyecciones de cosecha de nuestra finca a precio fijo.',
  'tr.cta': 'Abrir Welyflor Trade', 'tr.access': 'Solicitar acceso',
  'tr.l1s': '01 · Listas para cargar', 'tr.l1h': 'Cajas en IPH', 'tr.l1p': 'Cajas empacadas en inventario en IPH en Ámsterdam, listas para cargar en su camión.', 'tr.fob': 'TAMBIÉN DISPONIBLE PARA VENTAS FOB QUITO', 'opt.fob': 'FOB Quito (Welyflor Trade)',
  'tr.l2s': '02 · En tránsito', 'tr.l2h': 'En camino desde Quito', 'tr.l2p': 'Cajas que ya vuelan a Ámsterdam. Vea la fecha de llegada y resérvelas antes de que aterricen.',
  'tr.l3s': '03 · Preventa', 'tr.l3h': 'Según nuestras proyecciones', 'tr.l3p': 'Reserve cajas futuras según nuestras proyecciones de cosecha. Precio y volumen fijos, cosechadas y empacadas para usted.',
  'tr.l4s': '04 · Para floristas', 'tr.l4h': 'Programa Bunch × Box', 'tr.l4p': 'A través de nuestros mayoristas aliados, los floristas arman sus propias cajas de 4 bonches × 25 tallos, directo desde nuestra finca.', 'tr.l4a': 'Más sobre Bunch × Box',
  'bxb.eyebrow': 'Bunch × Box · Con nuestros mayoristas aliados', 'bxb.h3': 'Los floristas arman su propia caja, <em>directo desde nuestra finca.</em>',
  'bxb.lead': 'Nos aliamos con mayoristas y damos a sus floristas acceso directo a nuestro inventario. Los floristas preseleccionan y arman cada caja a su medida, en variedades y largos. Así todo el proceso es rápido y fluido, justo lo que necesitan las flores frescas.',
  'bxb.promise': 'Sin inventario, sin plazos de entrega, sin desperdicio: solo flores frescas del día.', 'bxb.l1': 'Cajas de 4 bonches × 25 tallos, con variedades y largos combinados a su gusto', 'bxb.l2': '¡Las flores llegan hidratadas, listas para vender o procesar, gracias a Arrive Alive!', 'bxb.l3': 'Días de entrega definidos por su mayorista', 'bxb.l4': 'Órdenes fijas y pedidos de temporada',
  'bxb.login': 'Ingresar a Bunch × Box', 'bxb.whs': '<b>¿Es usted mayorista?</b> Ofrezca también a sus floristas el inventario de nuestra finca. Contacte a nuestro equipo.', 'bxb.partner': 'Hágase aliado', 'bxb.ph1': 'Diseño de caja Bunch × Box', 'bxb.ph2': 'Rosas Bunch × Box', 'bxb.ph3': 'La tienda en línea Bunch × Box', 'om.bxb': 'Acceso para floristas conectados',
  'how.eyebrow': 'Cómo pedir', 'how.h2': 'Del invernadero a <em>su carrito</em> en tres pasos.', 'how.lead': 'Usted ve stock real con precios reales, no una lista de precios. Lo que está en la tienda está listo para despachar.',
  'how.s1': 'Indíquenos su mercado y los datos de su empresa. Creamos su cuenta en un día hábil.',
  'how.s2h': 'Compre del stock en vivo', 'how.s2': 'Revise nuestro inventario de Miami o Ámsterdam por variedad, color y largo.',
  'how.s3h': 'Empacamos y despachamos', 'how.s3': 'Su pedido se empaca en nuestra bodega y se despacha. Su contacto de ventas lo mantiene informado.',
  'var.eyebrow': 'Nuestras variedades', 'var.h2': 'Colores intensos, <em>larga vida en florero</em>.', 'var.lead': 'Una selección de lo que cultivamos. La disponibilidad y los precios en vivo están en la tienda en línea de su mercado.',
  'var.prev': 'Anterior', 'var.next': 'Siguiente', 'var.cta': 'Ver el catálogo completo', 'var.link': 'Stock y precios en vivo en su tienda',
  'var.more': '<b>{n}</b>variedades<br>en el catálogo completo →', 'var.alt': 'Rosa {name}',
  'src.eyebrow': 'Abastecimiento a pedido', 'src.h2': 'Lo que necesite, <em>lo conseguimos.</em>',
  'src.lead': 'Además de nuestras propias rosas, compramos a productores socios seleccionados. Envíenos su lista, ya sea una variedad que no cultivamos, un color especial, un evento o un programa semanal, y le cotizamos, consolidamos y despachamos todo junto con su pedido Welyflor.',
  'chip.1': 'Rosas', 'chip.2': 'Rosas de jardín', 'chip.3': 'Rosas spray', 'chip.4': 'Claveles', 'chip.5': 'Gypsophila', 'chip.6': 'Alstroemeria', 'chip.7': 'Hortensias', 'chip.8': 'Tinturadas y pintadas', 'chip.9': 'Follajes y rellenos', 'chip.10': 'Temporada y eventos',
  'src.cta': 'Hable con nuestros compradores', 'src.qh': 'Solicite una cotización', 'src.qp': 'Cuéntenos qué necesita. Un comprador le responde en un día hábil.',
  'f.name': 'Nombre', 'f.company': 'Empresa', 'f.email': 'Correo electrónico', 'f.deliver': 'Entregar en',
  'opt.usa': 'Norteamérica (Miami)', 'opt.eu': 'Europa (Ámsterdam)', 'opt.pl': 'Polonia (Kraków)', 'opt.other': 'Otro', 'opt.src': 'Solicitud de abastecimiento',
  'f.need': '¿Qué necesita?', 'f.needPh': 'p. ej. 20 cajas Pink Floyd 60 cm, semanales desde la semana 3; rosas de jardín color durazno para una boda el 14 de mayo…',
  'f.noteSrc': 'Llega directamente a nuestros compradores.', 'f.sendReq': 'Enviar solicitud',
  'farm.h2': 'Una empresa familiar, <em>cultivando rosas desde 1995.</em>',
  'farm.p1': 'Welyflor es una empresa familiar. Empezamos en 1995 y seguimos dirigiendo el negocio nosotros mismos, desde los invernaderos en Ecuador hasta las bodegas en Miami, Ámsterdam y Kraków, combinando la experiencia holandesa con las mejores condiciones de cultivo del mundo.',
  'farm.p2': 'Nuestra finca tiene más de 60 hectáreas a 2.850 metros, al pie del volcán Cayambe, justo en la línea ecuatorial. Doce horas de sol intenso, noches frías y días templados dan botones grandes, tallos fuertes y colores intensos, con la misma calidad todo el año.',
  'farm.f1': 'de invernaderos a 2.850 m', 'farm.f2': 'de sol, todo el año', 'farm.f3b': 'Desde 1995', 'farm.f3': 'empresa familiar, dirigida por la familia', 'farm.f4': 'días de calidad constante, sin estaciones', 'farm.cta': 'Cómo cultivamos',
  'sus.seal': 'Certificación Sustainable Flowers', 'sus.h2': 'Rosas hermosas, <em>cultivadas con responsabilidad.</em>',
  'sus.lead': 'Welyflor cuenta con la certificación Florverde Sustainable Flowers. Auditores independientes verifican cómo tratamos a nuestra gente, cómo usamos el agua y la energía y cómo protegemos los cultivos, para que sus clientes compren nuestras rosas con total confianza.',
  'sus.p1': 'Auditoría independiente según el estándar Florverde Sustainable Flowers: criterios sociales, ambientales y de buenas prácticas agrícolas.',
  'sus.p2h': 'Control biológico de plagas', 'sus.p2': 'Manejo integrado de plagas. Primero insectos benéficos y productos biológicos; los químicos son la excepción.',
  'sus.p3h': 'Cuidado del agua y del suelo', 'sus.p3': 'Riego y fertirriego cuidadosos, con monitoreo regular del agua y los nutrientes que usamos.',
  'sus.p4h': 'Las personas primero', 'sus.p4': 'Un lugar de trabajo seguro y justo para nuestro equipo en Cayambe: capacitación, salud y seguridad, y empleo estable todo el año.',
  'krkb.new': 'Nuevo', 'krkb.lead': 'Nuestro tercer centro. Nuestros clientes en Polonia pueden pedir rosas Welyflor y la gama de nuestros socios desde stock local, con abastecimiento fresco todos los días y entrega propia en toda Polonia.',
  'app.h2': 'Su stock en el bolsillo.', 'app.p': 'Consulte la disponibilidad, repita sus pedidos favoritos y siga sus pedidos desde el celular.', 'app.ios': 'Descárguela en el', 'app.android': 'Disponible en',
  'ct.h2': 'Hágase cliente.', 'ct.mia': 'Norteamérica · Miami', 'ct.ams': 'Europa · Ámsterdam', 'ct.pl': 'Polonia · Kraków', 'ct.ec': 'Finca y otros mercados · Ecuador',
  'wa.cta': 'Escríbanos por WhatsApp', 'wa.fab': 'Chatee con nosotros por WhatsApp', 'wa.greet': 'Hola Welyflor, me gustaría recibir más información sobre sus rosas.',
  'f.fullname': 'Nombre completo', 'f.phone': 'Teléfono / WhatsApp', 'f.btype': 'Tipo de negocio',
  'biz.1': 'Mayorista', 'biz.2': 'Florería', 'biz.3': 'Supermercado / cadena', 'biz.4': 'Diseñador de eventos / bodas', 'biz.5': 'Importador',
  'f.msg': 'Mensaje', 'f.msgPh': 'Cuéntenos qué compra y con qué frecuencia.', 'f.noteSales': 'Llega al equipo de ventas de su mercado.', 'f.send': 'Enviar',
  'ftr.p': 'Empresa familiar desde 1995. Rosas premium de Ecuador de nuestra finca de más de 60 hectáreas a 2.850 m, en stock en Miami, Ámsterdam y Kraków.',
  'ftr.guide': 'Cómo comprar al por mayor', 'ftr.stems': 'Variedades por largo de tallo', 'ftr.loc': 'Rosas al por mayor', 'loc.mia': 'Rosas al por mayor en Miami', 'loc.ams': 'Rosas al por mayor en Ámsterdam', 'loc.krk': 'Rosas al por mayor en Kraków',
  'ftr.shop': 'Tiendas', 'ftr.trade': 'Welyflor Trade (compra en línea)', 'ftr.company': 'Empresa', 'ftr.become': 'Hágase cliente', 'ftr.rights': 'Todos los derechos reservados.', 'ftr.privacy': 'Política de privacidad',
  'mbar.mia': 'Tienda Miami', 'mbar.ams': 'Tienda Ámsterdam',
  'cat.h1': 'Nuestro catálogo de <em>rosas</em>', 'cat.lead': 'Todas las variedades que cultivamos en nuestra finca en Cayambe. Filtre por color o busque por nombre. La disponibilidad, los largos y los precios en vivo para su mercado están en la tienda en línea.',
  'cat.searchLabel': 'Buscar variedades', 'cat.searchPh': 'Buscar una variedad…', 'cat.filter': 'Filtrar por color',
  'cat.empty': 'No se encontró ninguna variedad. ¿No encuentra lo que necesita? <a class="link" href="index.html#sourcing">Lo conseguimos →</a>',
  'cat.ready': '¿Listo para pedir?', 'cat.readyP': 'Vea el stock, los largos y los precios en vivo en la tienda en línea de su mercado.',
  'cat.all': 'Todos', 'cat.count': '{n} de {total} variedades',
  'col.White': 'Blanco', 'col.Cream': 'Crema', 'col.Yellow': 'Amarillo', 'col.Orange': 'Naranja', 'col.Peach': 'Durazno', 'col.Coral': 'Coral', 'col.Pink': 'Rosado', 'col.Light Pink': 'Rosado claro', 'col.Hot Pink': 'Fucsia', 'col.Red': 'Rojo', 'col.Lavender': 'Lavanda', 'col.Green': 'Verde', 'col.Sand': 'Arena', 'col.Bicolor': 'Bicolor', 'col.Novelty': 'Novedad',
  'kp.eyebrow': 'Operación Kraków · Polonia', 'kp.lead': 'Nuestro tercer centro. Nuestros clientes en Polonia piden rosas Welyflor y la gama de nuestros socios desde el stock local en Kraków, con entrega en nuestras propias camionetas en toda Polonia.',
  'kp.s1h': 'Stock local', 'kp.s1': 'Rosas frescas en stock en Kraków, con abastecimiento fresco todos los días.',
  'kp.s2h': 'Pedidos en línea, en polaco', 'kp.s2': 'Nuestra tienda en línea muestra el stock en vivo. Pida de día y de noche.',
  'kp.s3h': 'Entrega propia', 'kp.s3': 'Nuestros conductores entregan en su negocio en rutas fijas por toda Polonia.',
  'pv.h1': 'Política de <em>privacidad</em>',
  'form.sending': 'Enviando…', 'form.ok': '¡Gracias! Su mensaje fue enviado. Nuestro equipo le responderá en un día hábil.',
  'form.err': 'Lo sentimos, no se pudo enviar el mensaje. Escríbanos a sales@welyflor.com o llámenos.',
  'form.errInvalid': 'Ingrese su nombre y un correo electrónico válido.', 'form.errRate': 'Demasiados mensajes. Inténtelo más tarde o llámenos.'
};

T.de = {
  'lang.label': 'Sprache', 'lang.other': 'Andere', 'lang.otherAria': 'Weitere Sprachen',
  'title.home': 'Rosen-Großhandel ab eigener Farm – Quito, Ecuador | Welyflor',
  'desc.home': 'Familiengeführte Rosenfarm bei Quito, Ecuador, seit 1995. 60+ ha Premium-Rosen im Großhandel. Lager in Miami, Amsterdam und Kraków. Online bestellen 24/7.',
  'title.catalog': 'Rosenkatalog aus Ecuador, Großhandel | Welyflor', 'desc.catalog': 'Der komplette Welyflor-Rosenkatalog: alle Sorten, die wir anbauen, nach Farbe. Live-Verfügbarkeit und Preise in den Webshops Miami, Amsterdam und Kraków.',
  'title.krakow': 'Welyflor Kraków — frische Rosen in Polen', 'desc.krakow': 'Welyflor Kraków: Premium-Rosen aus Ecuador und das Sortiment unserer Partner aus lokalem Bestand, geliefert in ganz Polen.',
  'title.privacy': 'Datenschutzerklärung — Welyflor', 'desc.privacy': 'Wie Welyflor B.V. personenbezogene Daten erhebt, nutzt und schützt und welche Rechte Sie haben.',
  'hdr.homeAria': 'Welyflor Startseite', 'hdr.menu': 'Menü', 'hdr.order': 'Jetzt bestellen',
  'nav.sourcing': 'Beschaffung', 'nav.catalog': 'Katalog', 'nav.farm': 'Unsere Farm', 'nav.sus': 'Nachhaltigkeit', 'nav.contact': 'Kontakt',
  'shop.mia': 'Webshop Miami', 'shop.ams': 'Webshop Amsterdam', 'shop.krk': 'Webshop Kraków', 'shop.src': 'Beschaffung auf Anfrage', 'shop.app': 'Welyflor-App',
  'om.mia': 'Nordamerika · Bestand in Miami', 'om.ams': 'Europa · Bestand in Amstelveen', 'om.trade': 'Online kaufen · FOB Quito oder FOB Amsterdam', 'om.krk': 'Polen · Bestand in Kraków', 'om.src': 'Jede Blume, jede Menge',
  'hero.bgAria': 'Rosengewächshaus von Welyflor am Vulkan Cayambe, Ecuador',
  'hero.tag1': 'Live-Bestand · rund um die Uhr bestellen', 'hero.tag2': 'Familienunternehmen seit 1995', 'hero.tag3': 'Farm mit 60+ Hektar · 2.850 m · Ecuador', 'cert': 'Florverde-zertifiziert',
  'hero.h1': 'Ecuadors schönste Rosen, <em>auf Lager</em> in Ihrer Nähe.',
  'hero.lead': 'Bestellen Sie direkt aus unserem Live-Bestand in Miami, Amsterdam und Kraków, zu jeder Tageszeit. Sie suchen etwas, das wir nicht anbauen? Sagen Sie uns, was Sie brauchen, und wir beschaffen es für Sie.',
  'mkt.na': 'Nordamerika', 'mkt.mia': 'Bestand in Miami, jeden Tag frisch von unserer Farm eingeflogen.', 'mkt.miaGo': 'Bestand Miami ansehen',
  'mkt.eu': 'Europa', 'mkt.ams': 'Bestand in Amstelveen, direkt neben dem Blumenzentrum Aalsmeer.', 'mkt.amsGo': 'Bestand Amsterdam ansehen',
  'mkt.pl': 'Polen', 'mkt.krk': 'Bestand in Kraków, täglich frisch, Lieferung in ganz Polen.', 'mkt.krkGo': 'Bestand Kraków ansehen',
  'mkt.ww': 'Weltweit', 'mkt.req': 'Auf Anfrage', 'mkt.src': 'Jede Sorte, Farbe oder Blumenart, in der Menge, die Sie brauchen.', 'mkt.srcGo': 'Anfrage senden',
  'strip.aria': 'Eckdaten', 'strip.farm': 'eigene Farm auf 2.850 m, Cayambe', 'strip.since': 'Familienunternehmen seit', 'strip.online': 'Online-Bestellung, Live-Bestand', 'strip.cert': 'nachhaltig zertifiziert',
  'strip.hubs3': '3 Standorte', 'strip.hubs2': '2 Standorte',
  'shop.eyebrow': 'Wo kaufen', 'shop.h2': 'Eine Farm. <em>Bestand in der Nähe</em> Ihres Unternehmens.',
  'shop.lead': 'Wir bauen unsere Rosen auf unserer eigenen Farm mit über 60 Hektar in Ecuador an und halten sie in unseren eigenen Lagern vorrätig. So kaufen Sie sofort verfügbare Ware, statt auf eine Lieferung von der Farm zu warten. Markt wählen, einloggen und bestellen.',
  'mia.eyebrow': 'Standort Miami', 'mia.h3': 'Von Miami aus für Nordamerika',
  'mia.lead': 'Unsere Rosen fliegen jeden Tag von Quito nach Miami und gehen dort direkt ins Lager. Unsere Kunden bestellen online, und wir versenden ab Miami.',
  'mia.l1': 'Live-Bestand Miami im Welyflor-Webshop, rund um die Uhr', 'mia.l2': 'Tägliche Flüge von unserer Farm in Ecuador', 'mia.l3': 'Individuelle Verpackung und Etiketten für Ihre Geschäfte', 'mia.l4': 'Ein eigenes Verkaufsteam für Nordamerika',
  'meta.market': 'Markt', 'meta.wh': 'Lager', 'meta.phone': 'Telefon', 'mia.cta': 'Bestand Miami ansehen', 'cta.account': 'Konto eröffnen',
  'ams.eyebrow': 'Standort Amsterdam', 'ams.h3': 'Von Amstelveen aus für Europa',
  'ams.lead': 'Unser niederländisches Team betreibt ein Lager in Amstelveen, nahe Schiphol und dem Blumenzentrum Aalsmeer. Bestellen Sie aus dem Live-Bestand in Europa – wir liefern europaweit.',
  'ams.l1': 'Live-Bestand Amsterdam im Webshop, rund um die Uhr', 'ams.l2': 'Welyflor-Rosen plus ein breites Sortiment von Partnerfarmen', 'ams.l3': 'Einzelne Bunde, gemischte Kartons oder Daueraufträge', 'ams.l4': 'Volle Kartons FOB Quito oder schon vor der Landung kaufen, über Welyflor Trade', 'ams.l5': 'Niederländisches Know-how und niederländischer Service, vom ersten Tag an',
  'ams.cta': 'Bestand Amsterdam ansehen', 'ams.trade': 'Welyflor Trade: online kaufen',
  'krk.eyebrow': 'Standort Kraków', 'krk.h3': 'Von Kraków aus für Polen', 'krk.lead': 'Welyflor-Bestand in Kraków für unsere Kunden, mit eigener Lieferung in ganz Polen. Online bestellen, Tag und Nacht.',
  'krk.l1': 'Live-Bestand in Kraków, online bestellbar', 'krk.l2': 'Eigene Lieferrouten in ganz Polen', 'krk.l3': 'Jeden Tag frischer Nachschub', 'krk.cta': 'Kraków entdecken',
  'tr.eyebrow': 'Welyflor Trade · FOB Quito &amp; FOB Amsterdam', 'tr.h2': 'Online kaufen, <em>FOB Quito oder FOB Amsterdam.</em>',
  'tr.lead': 'Unser zweiter Webshop ist für Kunden, die volle Kartons bestellen. Kaufen Sie <b>FOB Quito</b> und versenden Sie mit Ihrem eigenen Agenten, oder lassen Sie die Ware nach Amsterdam liefern. Wählen Sie Kartons auf Lager bei IPH in Amsterdam, Kartons, die schon unterwegs sind, oder bestellen Sie zum Festpreis vorab aus den Ernteprognosen unserer Farm.',
  'tr.cta': 'Welyflor Trade öffnen', 'tr.access': 'Zugang anfragen',
  'tr.l1s': '01 · Verladebereit', 'tr.l1h': 'Kartons bei IPH', 'tr.l1p': 'Gepackte Kartons auf Lager bei IPH in Amsterdam, bereit zur Verladung auf Ihren LKW.', 'tr.fob': 'AUCH FÜR FOB-QUITO-VERKÄUFE VERFÜGBAR', 'opt.fob': 'FOB Quito (Welyflor Trade)',
  'tr.l2s': '02 · Unterwegs', 'tr.l2h': 'Unterwegs aus Quito', 'tr.l2p': 'Kartons, die bereits nach Amsterdam fliegen. Ankunftsdatum ansehen und noch vor der Landung sichern.',
  'tr.l3s': '03 · Vorbestellung', 'tr.l3h': 'Aus unseren Prognosen', 'tr.l3p': 'Buchen Sie künftige Kartons aus unseren Ernteprognosen. Fester Preis und feste Menge, für Sie geerntet und gepackt.',
  'tr.l4s': '04 · Für Floristen', 'tr.l4h': 'Bunch × Box-Programm', 'tr.l4p': 'Über unsere Partner-Großhändler stellen Floristen ihre eigenen Kartons mit 4 Bunden × 25 Stielen zusammen, direkt von unserer Farm.', 'tr.l4a': 'Mehr über Bunch × Box',
  'bxb.eyebrow': 'Bunch × Box · Mit unseren Partner-Großhändlern', 'bxb.h3': 'Floristen stellen ihren eigenen Karton zusammen, <em>direkt von unserer Farm.</em>',
  'bxb.lead': 'Wir arbeiten mit Partner-Großhändlern zusammen und geben ihren Floristen direkten Zugriff auf unseren Bestand. Floristen wählen vorab aus und stellen jeden Karton nach eigenen Wünschen zusammen, nach Sorten und Längen. So läuft alles schnell und reibungslos, genau das, was frische Blumen brauchen.',
  'bxb.promise': 'Kein Lager, keine Lieferzeiten, kein Abfall, nur tagesfrische Blumen.', 'bxb.l1': 'Kartons mit 4 Bunden × 25 Stielen, Sorten und Längen frei kombinierbar', 'bxb.l2': 'Die Blumen kommen hydriert an, bereit zum Verkauf oder zur Verarbeitung, dank Arrive Alive!', 'bxb.l3': 'Liefertage legt Ihr Großhändler fest', 'bxb.l4': 'Daueraufträge und Saisonbestellungen',
  'bxb.login': 'Bei Bunch × Box anmelden', 'bxb.whs': '<b>Sie sind Großhändler?</b> Bieten auch Sie Ihren Floristen unseren Farmbestand an. Sprechen Sie unser Team an.', 'bxb.partner': 'Partner werden', 'bxb.ph1': 'Bunch × Box Kartondesign', 'bxb.ph2': 'Bunch × Box Rosen', 'bxb.ph3': 'Der Bunch × Box-Webshop', 'om.bxb': 'Login für angeschlossene Floristen',
  'how.eyebrow': 'So funktioniert die Bestellung', 'how.h2': 'Vom Gewächshaus in <em>Ihren Warenkorb</em> in drei Schritten.', 'how.lead': 'Sie sehen echten Bestand mit echten Preisen, keine Preisliste. Was im Webshop steht, ist versandbereit.',
  'how.s1': 'Nennen Sie uns Ihren Markt und Ihre Firmendaten. Wir richten Ihr Konto innerhalb eines Werktags ein.',
  'how.s2h': 'Live-Bestand einkaufen', 'how.s2': 'Durchsuchen Sie unseren Bestand in Miami oder Amsterdam nach Sorte, Farbe und Länge.',
  'how.s3h': 'Wir packen &amp; versenden', 'how.s3': 'Ihre Bestellung wird in unserem Lager gepackt und versendet. Ihr Ansprechpartner im Verkauf hält Sie auf dem Laufenden.',
  'var.eyebrow': 'Unsere Sorten', 'var.h2': 'Intensive Farben, <em>lange Haltbarkeit in der Vase</em>.', 'var.lead': 'Eine Auswahl dessen, was wir anbauen. Live-Verfügbarkeit und Preise finden Sie im Webshop für Ihren Markt.',
  'var.prev': 'Zurück', 'var.next': 'Weiter', 'var.cta': 'Zum kompletten Katalog', 'var.link': 'Live-Bestand &amp; Preise im Webshop',
  'var.more': '<b>{n}</b>Sorten<br>im kompletten Katalog →', 'var.alt': 'Rose {name}',
  'src.eyebrow': 'Beschaffung auf Anfrage', 'src.h2': 'Was Sie auch brauchen, <em>wir beschaffen es.</em>',
  'src.lead': 'Neben unseren eigenen Rosen kaufen wir bei ausgewählten Partnerproduzenten ein. Schicken Sie uns Ihre Liste – ob eine Sorte, die wir nicht anbauen, eine besondere Farbe, ein Event oder ein wöchentliches Programm – und wir erstellen ein Angebot, bündeln alles und versenden es mit Ihrer Welyflor-Bestellung.',
  'chip.1': 'Rosen', 'chip.2': 'Gartenrosen', 'chip.3': 'Sprayrosen', 'chip.4': 'Nelken', 'chip.5': 'Schleierkraut', 'chip.6': 'Alstroemerien', 'chip.7': 'Hortensien', 'chip.8': 'Gefärbt &amp; bemalt', 'chip.9': 'Schnittgrün &amp; Füller', 'chip.10': 'Saison &amp; Events',
  'src.cta': 'Mit unseren Einkäufern sprechen', 'src.qh': 'Angebot anfragen', 'src.qp': 'Sagen Sie uns, was Sie brauchen. Ein Einkäufer antwortet innerhalb eines Werktags.',
  'f.name': 'Name', 'f.company': 'Firma', 'f.email': 'E-Mail', 'f.deliver': 'Lieferung nach',
  'opt.usa': 'Nordamerika (Miami)', 'opt.eu': 'Europa (Amsterdam)', 'opt.pl': 'Polen (Kraków)', 'opt.other': 'Andere', 'opt.src': 'Beschaffungsanfrage',
  'f.need': 'Was brauchen Sie?', 'f.needPh': 'z. B. 20 Kartons Pink Floyd 60 cm, wöchentlich ab KW 3; pfirsichfarbene Gartenrosen für eine Hochzeit am 14. Mai…',
  'f.noteSrc': 'Geht direkt an unsere Einkäufer.', 'f.sendReq': 'Anfrage senden',
  'farm.h2': 'Ein Familienunternehmen, <em>Rosenanbau seit 1995.</em>',
  'farm.p1': 'Welyflor ist ein Familienunternehmen. Wir haben 1995 angefangen und führen das Unternehmen bis heute selbst – von den Gewächshäusern in Ecuador bis zu den Lagern in Miami, Amsterdam und Kraków – und verbinden niederländisches Know-how mit den besten Anbaubedingungen der Welt.',
  'farm.p2': 'Unsere Farm umfasst mehr als 60 Hektar auf 2.850 Metern Höhe am Fuß des Vulkans Cayambe, direkt am Äquator. Zwölf Stunden kräftige Sonne, kalte Nächte und milde Tage sorgen für große Köpfe, kräftige Stiele und intensive Farben – in gleicher Qualität das ganze Jahr.',
  'farm.f1': 'Gewächshäuser auf 2.850 m', 'farm.f2': 'Sonne am Tag, das ganze Jahr', 'farm.f3b': 'Seit 1995', 'farm.f3': 'in Familienbesitz &amp; familiengeführt', 'farm.f4': 'Tage gleichbleibende Qualität, keine Saison', 'farm.cta': 'So bauen wir an',
  'sus.seal': 'Sustainable Flowers zertifiziert', 'sus.h2': 'Schöne Rosen, <em>verantwortungsvoll angebaut.</em>',
  'sus.lead': 'Welyflor ist nach Florverde Sustainable Flowers zertifiziert. Unabhängige Auditoren prüfen, wie wir mit unseren Mitarbeitern umgehen, Wasser und Energie nutzen und Pflanzen schützen – so können Ihre Kunden unsere Rosen mit gutem Gewissen kaufen.',
  'sus.p1': 'Unabhängig geprüft nach dem Florverde-Sustainable-Flowers-Standard: soziale, ökologische und landwirtschaftliche Kriterien.',
  'sus.p2h': 'Biologischer Pflanzenschutz', 'sus.p2': 'Integrierter Pflanzenschutz. Nützlinge und biologische Mittel zuerst; Chemie ist die Ausnahme.',
  'sus.p3h': 'Schonender Umgang mit Wasser &amp; Boden', 'sus.p3': 'Sorgfältige Bewässerung und Fertigation, mit regelmäßiger Kontrolle des Wasser- und Nährstoffverbrauchs.',
  'sus.p4h': 'Der Mensch zuerst', 'sus.p4': 'Ein sicherer, fairer Arbeitsplatz für unser Team in Cayambe: Schulung, Gesundheit und Sicherheit sowie feste Arbeitsplätze das ganze Jahr.',
  'krkb.new': 'Neu', 'krkb.lead': 'Unser dritter Standort. Unsere Kunden in Polen können Welyflor-Rosen und das Sortiment unserer Partner aus lokalem Bestand bestellen – mit täglich frischem Nachschub und eigener Lieferung in ganz Polen.',
  'app.h2': 'Ihr Bestand in der Hosentasche.', 'app.p': 'Verfügbarkeit prüfen, Favoriten nachbestellen und Bestellungen verfolgen – direkt auf dem Smartphone.', 'app.ios': 'Laden im', 'app.android': 'Jetzt bei',
  'ct.h2': 'Kunde werden.', 'ct.mia': 'Nordamerika · Miami', 'ct.ams': 'Europa · Amsterdam', 'ct.pl': 'Polen · Kraków', 'ct.ec': 'Farm &amp; weitere Märkte · Ecuador',
  'wa.cta': 'Schreiben Sie uns auf WhatsApp', 'wa.fab': 'Chatten Sie mit uns auf WhatsApp', 'wa.greet': 'Hallo Welyflor, ich hätte gern mehr Informationen über Ihre Rosen.',
  'f.fullname': 'Vollständiger Name', 'f.phone': 'Telefon / WhatsApp', 'f.btype': 'Art des Unternehmens',
  'biz.1': 'Großhandel', 'biz.2': 'Floristik', 'biz.3': 'Supermarkt / Kette', 'biz.4': 'Event- / Hochzeitsdesign', 'biz.5': 'Importeur',
  'f.msg': 'Nachricht', 'f.msgPh': 'Was kaufen Sie und wie oft?', 'f.noteSales': 'Geht an das Verkaufsteam für Ihren Markt.', 'f.send': 'Senden',
  'ftr.p': 'Familienunternehmen seit 1995. Premium-Rosen aus Ecuador von unserer Farm mit über 60 Hektar auf 2.850 m, auf Lager in Miami, Amsterdam und Kraków.',
  'ftr.guide': 'So kaufen Sie im Großhandel', 'ftr.stems': 'Sorten nach Stiellänge', 'ftr.loc': 'Rosen-Großhandel', 'loc.mia': 'Rosen-Großhandel in Miami', 'loc.ams': 'Rosen-Großhandel in Amsterdam', 'loc.krk': 'Rosen-Großhandel in Kraków',
  'ftr.shop': 'Shop', 'ftr.trade': 'Welyflor Trade (online kaufen)', 'ftr.company': 'Unternehmen', 'ftr.become': 'Kunde werden', 'ftr.rights': 'Alle Rechte vorbehalten.', 'ftr.privacy': 'Datenschutz',
  'mbar.mia': 'Shop Miami', 'mbar.ams': 'Shop Amsterdam',
  'cat.h1': 'Unser <em>Rosen</em>katalog', 'cat.lead': 'Alle Sorten, die wir auf unserer Farm in Cayambe anbauen. Nach Farbe filtern oder nach Namen suchen. Live-Verfügbarkeit, Längen und Preise für Ihren Markt finden Sie im Webshop.',
  'cat.searchLabel': 'Sorten suchen', 'cat.searchPh': 'Sorte suchen…', 'cat.filter': 'Nach Farbe filtern',
  'cat.empty': 'Keine Sorte gefunden. Nicht dabei, was Sie suchen? <a class="link" href="index.html#sourcing">Wir beschaffen es →</a>',
  'cat.ready': 'Bereit zu bestellen?', 'cat.readyP': 'Live-Bestand, Längen und Preise finden Sie im Webshop für Ihren Markt.',
  'cat.all': 'Alle', 'cat.count': '{n} von {total} Sorten',
  'col.White': 'Weiß', 'col.Cream': 'Creme', 'col.Yellow': 'Gelb', 'col.Orange': 'Orange', 'col.Peach': 'Pfirsich', 'col.Coral': 'Koralle', 'col.Pink': 'Rosa', 'col.Light Pink': 'Hellrosa', 'col.Hot Pink': 'Pink', 'col.Red': 'Rot', 'col.Lavender': 'Lavendel', 'col.Green': 'Grün', 'col.Sand': 'Sand', 'col.Bicolor': 'Zweifarbig', 'col.Novelty': 'Besondere',
  'kp.eyebrow': 'Standort Kraków · Polen', 'kp.lead': 'Unser dritter Standort. Unsere Kunden in Polen bestellen Welyflor-Rosen und das Sortiment unserer Partner aus lokalem Bestand in Kraków, geliefert mit unseren eigenen Fahrzeugen in ganz Polen.',
  'kp.s1h': 'Lokaler Bestand', 'kp.s1': 'Frische Rosen auf Lager in Kraków, mit täglich frischem Nachschub.',
  'kp.s2h': 'Online bestellen, auf Polnisch', 'kp.s2': 'Unser Webshop zeigt den Live-Bestand. Bestellen Sie Tag und Nacht.',
  'kp.s3h': 'Eigene Lieferung', 'kp.s3': 'Unsere Fahrer beliefern Ihr Unternehmen auf festen Routen in ganz Polen.',
  'pv.h1': 'Daten<em>schutz</em>',
  'form.sending': 'Wird gesendet…', 'form.ok': 'Vielen Dank! Ihre Nachricht wurde gesendet. Unser Team meldet sich innerhalb eines Werktags bei Ihnen.',
  'form.err': 'Die Nachricht konnte leider nicht gesendet werden. Bitte schreiben Sie an sales@welyflor.com oder rufen Sie uns an.',
  'form.errInvalid': 'Bitte geben Sie Ihren Namen und eine gültige E-Mail-Adresse ein.', 'form.errRate': 'Zu viele Nachrichten. Bitte versuchen Sie es später erneut oder rufen Sie uns an.'
};

T.fr = {
  'lang.label': 'Langue', 'lang.other': 'Autres', 'lang.otherAria': 'Autres langues',
  'title.home': 'Roses en gros de notre ferme – Quito, Équateur | Welyflor',
  'desc.home': 'Ferme de roses familiale près de Quito, en Équateur, depuis 1995. 60+ ha de roses premium en gros. Stock à Miami, Amsterdam et Kraków. Commandez en ligne 24h/24.',
  'title.catalog': 'Catalogue de roses d’Équateur en gros | Welyflor', 'desc.catalog': 'Catalogue complet des roses Welyflor : toutes nos variétés, par couleur. Stock et prix en direct dans les boutiques en ligne de Miami, Amsterdam et Kraków.',
  'title.krakow': 'Welyflor Kraków — roses fraîches en Pologne', 'desc.krakow': 'Welyflor Kraków : roses premium d’Équateur et la gamme de nos partenaires en stock local, livrées dans toute la Pologne.',
  'title.privacy': 'Politique de confidentialité — Welyflor', 'desc.privacy': 'Comment Welyflor B.V. collecte, utilise et protège les données personnelles, et quels sont vos droits.',
  'hdr.homeAria': 'Accueil Welyflor', 'hdr.menu': 'Menu', 'hdr.order': 'Commander',
  'nav.sourcing': 'Sourcing', 'nav.catalog': 'Catalogue', 'nav.farm': 'Notre ferme', 'nav.sus': 'Durabilité', 'nav.contact': 'Contact',
  'shop.mia': 'Boutique Miami', 'shop.ams': 'Boutique Amsterdam', 'shop.krk': 'Boutique Kraków', 'shop.src': 'Sourcing sur demande', 'shop.app': 'Appli Welyflor',
  'om.mia': 'Amérique du Nord · stock à Miami', 'om.ams': 'Europe · stock à Amstelveen', 'om.trade': 'Achat en ligne · FOB Quito ou FOB Amsterdam', 'om.krk': 'Pologne · stock à Kraków', 'om.src': 'Toutes les fleurs, toutes les quantités',
  'hero.bgAria': 'Serre de roses Welyflor sur le volcan Cayambe, Équateur',
  'hero.tag1': 'Stock en temps réel · commande 24h/24', 'hero.tag2': 'Entreprise familiale depuis 1995', 'hero.tag3': 'Ferme de 60+ hectares · 2 850 m · Équateur', 'cert': 'Certifié Florverde',
  'hero.h1': 'Les plus belles roses d’Équateur, <em>en stock</em> près de chez vous.',
  'hero.lead': 'Commandez directement dans notre stock en temps réel à Miami, Amsterdam et Kraków, à toute heure. Vous cherchez quelque chose que nous ne cultivons pas ? Dites-nous ce qu’il vous faut et nous le trouvons pour vous.',
  'mkt.na': 'Amérique du Nord', 'mkt.mia': 'Stock à Miami, livré chaque jour par avion depuis notre ferme.', 'mkt.miaGo': 'Voir le stock de Miami',
  'mkt.eu': 'Europe', 'mkt.ams': 'Stock à Amstelveen, à côté du centre horticole d’Aalsmeer.', 'mkt.amsGo': 'Voir le stock d’Amsterdam',
  'mkt.pl': 'Pologne', 'mkt.krk': 'Stock à Kraków, frais chaque jour, livré dans toute la Pologne.', 'mkt.krkGo': 'Voir le stock de Kraków',
  'mkt.ww': 'Monde entier', 'mkt.req': 'Sur demande', 'mkt.src': 'Toute variété, couleur ou type de fleur, dans la quantité dont vous avez besoin.', 'mkt.srcGo': 'Envoyer une demande',
  'strip.aria': 'Chiffres clés', 'strip.farm': 'ferme à 2 850 m, Cayambe', 'strip.since': 'entreprise familiale depuis', 'strip.online': 'commande en ligne, stock en temps réel', 'strip.cert': 'certifié durable',
  'strip.hubs3': '3 plateformes', 'strip.hubs2': '2 plateformes',
  'shop.eyebrow': 'Où acheter', 'shop.h2': 'Une ferme. <em>Du stock proche</em> de votre entreprise.',
  'shop.lead': 'Nous cultivons nos roses dans notre propre ferme de plus de 60 hectares en Équateur et les gardons en stock dans nos propres entrepôts. Vous achetez ainsi du stock disponible au lieu d’attendre un envoi de la ferme. Choisissez votre marché, connectez-vous et commandez.',
  'mia.eyebrow': 'Site de Miami', 'mia.h3': 'L’Amérique du Nord servie depuis Miami',
  'mia.lead': 'Nos roses volent chaque jour de Quito à Miami et entrent directement en stock. Nos clients commandent en ligne et nous expédions depuis Miami.',
  'mia.l1': 'Stock de Miami en temps réel dans la boutique Welyflor, 24h/24', 'mia.l2': 'Vols quotidiens depuis notre ferme en Équateur', 'mia.l3': 'Emballage et étiquettes personnalisés pour vos magasins', 'mia.l4': 'Une équipe commerciale dédiée à l’Amérique du Nord',
  'meta.market': 'Marché', 'meta.wh': 'Entrepôt', 'meta.phone': 'Téléphone', 'mia.cta': 'Voir le stock de Miami', 'cta.account': 'Ouvrir un compte',
  'ams.eyebrow': 'Site d’Amsterdam', 'ams.h3': 'L’Europe servie depuis Amstelveen',
  'ams.lead': 'Notre équipe néerlandaise gère un entrepôt à Amstelveen, près de Schiphol et du centre horticole d’Aalsmeer. Commandez dans notre stock européen en temps réel ; nous livrons dans toute l’Europe.',
  'ams.l1': 'Stock d’Amsterdam en temps réel dans la boutique, 24h/24', 'ams.l2': 'Roses Welyflor et une large gamme de fermes partenaires', 'ams.l3': 'Bottes à l’unité, cartons mixtes ou commandes permanentes', 'ams.l4': 'Cartons complets FOB Quito ou avant leur arrivée, via Welyflor Trade', 'ams.l5': 'Savoir-faire et service néerlandais, depuis le premier jour',
  'ams.cta': 'Voir le stock d’Amsterdam', 'ams.trade': 'Welyflor Trade : achat en ligne',
  'krk.eyebrow': 'Site de Kraków', 'krk.h3': 'La Pologne servie depuis Kraków', 'krk.lead': 'Du stock Welyflor à Kraków pour nos clients, avec notre propre livraison dans toute la Pologne. Commandez en ligne, jour et nuit.',
  'krk.l1': 'Stock en temps réel à Kraków, commande en ligne', 'krk.l2': 'Nos propres tournées de livraison dans toute la Pologne', 'krk.l3': 'Approvisionnement frais chaque jour', 'krk.cta': 'Découvrir Kraków',
  'tr.eyebrow': 'Welyflor Trade · FOB Quito et FOB Amsterdam', 'tr.h2': 'Achetez en ligne, <em>FOB Quito ou FOB Amsterdam.</em>',
  'tr.lead': 'Notre deuxième boutique en ligne s’adresse aux clients qui commandent des cartons complets. Achetez <b>FOB Quito</b> et expédiez avec votre propre transitaire, ou faites-vous livrer à Amsterdam. Choisissez des cartons en stock chez IPH à Amsterdam, des cartons déjà en route, ou précommandez à prix fixe sur la base des prévisions de récolte de notre ferme.',
  'tr.cta': 'Ouvrir Welyflor Trade', 'tr.access': 'Demander un accès',
  'tr.l1s': '01 · Prêts à charger', 'tr.l1h': 'Cartons chez IPH', 'tr.l1p': 'Cartons emballés en stock chez IPH à Amsterdam, prêts à être chargés sur votre camion.', 'tr.fob': 'ÉGALEMENT DISPONIBLE EN VENTE FOB QUITO', 'opt.fob': 'FOB Quito (Welyflor Trade)',
  'tr.l2s': '02 · En transit', 'tr.l2h': 'En route depuis Quito', 'tr.l2p': 'Des cartons déjà en vol vers Amsterdam. Consultez la date d’arrivée et réservez-les avant l’atterrissage.',
  'tr.l3s': '03 · Précommande', 'tr.l3h': 'Selon nos prévisions', 'tr.l3p': 'Réservez des cartons à venir selon nos prévisions de récolte. Prix et volume fixes, récoltés et emballés pour vous.',
  'tr.l4s': '04 · Pour les fleuristes', 'tr.l4h': 'Programme Bunch × Box', 'tr.l4p': 'Via nos grossistes partenaires, les fleuristes composent leurs propres cartons de 4 bottes × 25 tiges, directement depuis notre ferme.', 'tr.l4a': 'En savoir plus sur Bunch × Box',
  'bxb.eyebrow': 'Bunch × Box · Avec nos grossistes partenaires', 'bxb.h3': 'Les fleuristes composent leur propre carton, <em>directement depuis notre ferme.</em>',
  'bxb.lead': 'Nous nous associons à des grossistes partenaires et donnons à leurs fleuristes un accès direct à notre stock. Les fleuristes présélectionnent et composent chaque carton selon leurs besoins, en variétés comme en longueurs. Résultat : un processus rapide et fluide, exactement ce qu’il faut pour des fleurs fraîches.',
  'bxb.promise': 'Pas de stock, pas de délais, pas de perte : juste des fleurs fraîches du jour.', 'bxb.l1': 'Cartons de 4 bottes × 25 tiges, variétés et longueurs à combiner librement', 'bxb.l2': 'Les fleurs arrivent hydratées, prêtes à être vendues ou travaillées, grâce à Arrive Alive !', 'bxb.l3': 'Jours de livraison fixés par votre grossiste', 'bxb.l4': 'Commandes permanentes et saisonnières',
  'bxb.login': 'Se connecter à Bunch × Box', 'bxb.whs': '<b>Vous êtes grossiste ?</b> Proposez vous aussi le stock de notre ferme à vos fleuristes. Contactez notre équipe.', 'bxb.partner': 'Devenir partenaire', 'bxb.ph1': 'Design du carton Bunch × Box', 'bxb.ph2': 'Roses Bunch × Box', 'bxb.ph3': 'La boutique en ligne Bunch × Box', 'om.bxb': 'Connexion pour les fleuristes affiliés',
  'how.eyebrow': 'Comment commander', 'how.h2': 'De la serre à <em>votre panier</em> en trois étapes.', 'how.lead': 'Vous voyez du vrai stock avec de vrais prix, pas une liste de prix. Ce qui est en boutique est prêt à être expédié.',
  'how.s1': 'Indiquez-nous votre marché et les coordonnées de votre entreprise. Nous créons votre compte en un jour ouvré.',
  'how.s2h': 'Achetez en stock réel', 'how.s2': 'Parcourez notre stock de Miami ou d’Amsterdam par variété, couleur et longueur.',
  'how.s3h': 'Nous emballons &amp; expédions', 'how.s3': 'Votre commande est emballée dans notre entrepôt et expédiée. Votre contact commercial vous tient informé.',
  'var.eyebrow': 'Nos variétés', 'var.h2': 'Des couleurs intenses, <em>une longue tenue en vase</em>.', 'var.lead': 'Une sélection de ce que nous cultivons. Disponibilités et prix en temps réel dans la boutique de votre marché.',
  'var.prev': 'Précédent', 'var.next': 'Suivant', 'var.cta': 'Voir le catalogue complet', 'var.link': 'Stock &amp; prix en temps réel dans votre boutique',
  'var.more': '<b>{n}</b>variétés<br>dans le catalogue complet →', 'var.alt': 'Rose {name}',
  'src.eyebrow': 'Sourcing sur demande', 'src.h2': 'Quoi qu’il vous faille, <em>nous le trouvons.</em>',
  'src.lead': 'En plus de nos propres roses, nous achetons auprès de producteurs partenaires sélectionnés. Envoyez-nous votre liste – une variété que nous ne cultivons pas, une couleur spéciale, un événement ou un programme hebdomadaire – et nous établissons un devis, regroupons tout et l’expédions avec votre commande Welyflor.',
  'chip.1': 'Roses', 'chip.2': 'Roses de jardin', 'chip.3': 'Roses branchues', 'chip.4': 'Œillets', 'chip.5': 'Gypsophile', 'chip.6': 'Alstroemeria', 'chip.7': 'Hortensias', 'chip.8': 'Teintées &amp; peintes', 'chip.9': 'Feuillages &amp; garnitures', 'chip.10': 'Saisonnier &amp; événements',
  'src.cta': 'Parler à nos acheteurs', 'src.qh': 'Demander un devis', 'src.qp': 'Dites-nous ce qu’il vous faut. Un acheteur vous répond en un jour ouvré.',
  'f.name': 'Nom', 'f.company': 'Entreprise', 'f.email': 'E-mail', 'f.deliver': 'Livrer en',
  'opt.usa': 'Amérique du Nord (Miami)', 'opt.eu': 'Europe (Amsterdam)', 'opt.pl': 'Pologne (Kraków)', 'opt.other': 'Autre', 'opt.src': 'Demande de sourcing',
  'f.need': 'De quoi avez-vous besoin ?', 'f.needPh': 'ex. 20 cartons Pink Floyd 60 cm, chaque semaine dès la semaine 3 ; roses de jardin pêche pour un mariage le 14 mai…',
  'f.noteSrc': 'Envoyé directement à nos acheteurs.', 'f.sendReq': 'Envoyer la demande',
  'farm.h2': 'Une entreprise familiale, <em>productrice de roses depuis 1995.</em>',
  'farm.p1': 'Welyflor est une entreprise familiale. Nous avons commencé en 1995 et dirigeons toujours l’entreprise nous-mêmes, des serres en Équateur aux entrepôts de Miami, Amsterdam et Kraków, en alliant savoir-faire néerlandais et meilleures conditions de culture au monde.',
  'farm.p2': 'Notre ferme s’étend sur plus de 60 hectares à 2 850 mètres d’altitude, au pied du volcan Cayambe, juste sur l’équateur. Douze heures de soleil intense, des nuits froides et des journées douces donnent de grosses têtes, des tiges solides et des couleurs intenses, avec la même qualité toute l’année.',
  'farm.f1': 'de serres à 2 850 m', 'farm.f2': 'de soleil, toute l’année', 'farm.f3b': 'Depuis 1995', 'farm.f3': 'détenue &amp; dirigée par la famille', 'farm.f4': 'jours de qualité constante, sans saisons', 'farm.cta': 'Notre façon de cultiver',
  'sus.seal': 'Certifié Sustainable Flowers', 'sus.h2': 'De belles roses, <em>cultivées de façon responsable.</em>',
  'sus.lead': 'Welyflor est certifié Florverde Sustainable Flowers. Des auditeurs indépendants contrôlent la façon dont nous traitons nos équipes, utilisons l’eau et l’énergie et protégeons les cultures, pour que vos clients achètent nos roses en toute confiance.',
  'sus.p1': 'Audit indépendant selon le référentiel Florverde Sustainable Flowers : critères sociaux, environnementaux et de bonnes pratiques agricoles.',
  'sus.p2h': 'Lutte biologique', 'sus.p2': 'Protection intégrée des cultures. Les insectes auxiliaires et les produits biologiques d’abord ; la chimie reste l’exception.',
  'sus.p3h': 'Respect de l’eau &amp; du sol', 'sus.p3': 'Irrigation et fertigation soignées, avec un suivi régulier de notre consommation d’eau et de nutriments.',
  'sus.p4h': 'L’humain d’abord', 'sus.p4': 'Un lieu de travail sûr et équitable pour notre équipe à Cayambe : formation, santé et sécurité, et des emplois stables toute l’année.',
  'krkb.new': 'Nouveau', 'krkb.lead': 'Notre troisième plateforme. Nos clients en Pologne peuvent commander les roses Welyflor et la gamme de nos partenaires en stock local, avec un approvisionnement frais chaque jour et notre propre livraison dans toute la Pologne.',
  'app.h2': 'Votre stock dans la poche.', 'app.p': 'Consultez les disponibilités, recommandez vos favoris et suivez vos commandes depuis votre téléphone.', 'app.ios': 'Télécharger dans l’', 'app.android': 'Disponible sur',
  'ct.h2': 'Devenez client.', 'ct.mia': 'Amérique du Nord · Miami', 'ct.ams': 'Europe · Amsterdam', 'ct.pl': 'Pologne · Kraków', 'ct.ec': 'Ferme &amp; autres marchés · Équateur',
  'wa.cta': 'Écrivez-nous sur WhatsApp', 'wa.fab': 'Discutez avec nous sur WhatsApp', 'wa.greet': 'Bonjour Welyflor, je souhaiterais plus d’informations sur vos roses.',
  'f.fullname': 'Nom complet', 'f.phone': 'Téléphone / WhatsApp', 'f.btype': 'Type d’activité',
  'biz.1': 'Grossiste', 'biz.2': 'Fleuriste', 'biz.3': 'Supermarché / enseigne', 'biz.4': 'Décorateur événements / mariages', 'biz.5': 'Importateur',
  'f.msg': 'Message', 'f.msgPh': 'Dites-nous ce que vous achetez et à quelle fréquence.', 'f.noteSales': 'Envoyé à l’équipe commerciale de votre marché.', 'f.send': 'Envoyer',
  'ftr.p': 'Entreprise familiale depuis 1995. Roses premium d’Équateur issues de notre ferme de plus de 60 hectares à 2 850 m, en stock à Miami, Amsterdam et Kraków.',
  'ftr.guide': 'Comment acheter en gros', 'ftr.stems': 'Variétés par longueur de tige', 'ftr.loc': 'Roses en gros', 'loc.mia': 'Roses en gros à Miami', 'loc.ams': 'Roses en gros à Amsterdam', 'loc.krk': 'Roses en gros à Kraków',
  'ftr.shop': 'Boutiques', 'ftr.trade': 'Welyflor Trade (achat en ligne)', 'ftr.company': 'Entreprise', 'ftr.become': 'Devenir client', 'ftr.rights': 'Tous droits réservés.', 'ftr.privacy': 'Confidentialité',
  'mbar.mia': 'Boutique Miami', 'mbar.ams': 'Boutique Amsterdam',
  'cat.h1': 'Notre catalogue de <em>roses</em>', 'cat.lead': 'Toutes les variétés que nous cultivons dans notre ferme de Cayambe. Filtrez par couleur ou cherchez par nom. Disponibilités, longueurs et prix en temps réel pour votre marché dans la boutique en ligne.',
  'cat.searchLabel': 'Rechercher des variétés', 'cat.searchPh': 'Rechercher une variété…', 'cat.filter': 'Filtrer par couleur',
  'cat.empty': 'Aucune variété trouvée. Vous ne trouvez pas ce qu’il vous faut ? <a class="link" href="index.html#sourcing">Nous le trouvons →</a>',
  'cat.ready': 'Prêt à commander ?', 'cat.readyP': 'Consultez le stock, les longueurs et les prix en temps réel dans la boutique de votre marché.',
  'cat.all': 'Toutes', 'cat.count': '{n} sur {total} variétés',
  'col.White': 'Blanc', 'col.Cream': 'Crème', 'col.Yellow': 'Jaune', 'col.Orange': 'Orange', 'col.Peach': 'Pêche', 'col.Coral': 'Corail', 'col.Pink': 'Rose', 'col.Light Pink': 'Rose clair', 'col.Hot Pink': 'Fuchsia', 'col.Red': 'Rouge', 'col.Lavender': 'Lavande', 'col.Green': 'Vert', 'col.Sand': 'Sable', 'col.Bicolor': 'Bicolore', 'col.Novelty': 'Nouveauté',
  'kp.eyebrow': 'Site de Kraków · Pologne', 'kp.lead': 'Notre troisième plateforme. Nos clients en Pologne commandent les roses Welyflor et la gamme de nos partenaires dans notre stock local de Kraków, livrées par nos propres camionnettes dans toute la Pologne.',
  'kp.s1h': 'Stock local', 'kp.s1': 'Des roses fraîches en stock à Kraków, avec un approvisionnement frais chaque jour.',
  'kp.s2h': 'Commande en ligne, en polonais', 'kp.s2': 'Notre boutique en ligne affiche le stock en temps réel. Commandez jour et nuit.',
  'kp.s3h': 'Notre propre livraison', 'kp.s3': 'Nos chauffeurs livrent votre entreprise sur des tournées fixes dans toute la Pologne.',
  'pv.h1': 'Politique de <em>confidentialité</em>',
  'form.sending': 'Envoi…', 'form.ok': 'Merci ! Votre message a été envoyé. Notre équipe vous répondra sous un jour ouvré.',
  'form.err': 'Désolé, le message n’a pas pu être envoyé. Écrivez-nous à sales@welyflor.com ou appelez-nous.',
  'form.errInvalid': 'Veuillez indiquer votre nom et une adresse e-mail valide.', 'form.errRate': 'Trop de messages. Veuillez réessayer plus tard ou nous appeler.'
};

T.it = {
  'lang.label': 'Lingua', 'lang.other': 'Altre', 'lang.otherAria': 'Altre lingue',
  'title.home': 'Rose all’ingrosso dalla nostra azienda – Quito, Ecuador | Welyflor',
  'desc.home': 'Azienda di rose di famiglia vicino a Quito, Ecuador, dal 1995. Oltre 60 ha di rose premium all’ingrosso. Stock a Miami, Amsterdam e Kraków. Ordina online 24/7.',
  'title.catalog': 'Catalogo di rose dell’Ecuador all’ingrosso | Welyflor', 'desc.catalog': 'Catalogo completo delle rose Welyflor: tutte le nostre varietà, per colore. Disponibilità e prezzi in tempo reale nei negozi online di Miami, Amsterdam, Kraków.',
  'title.krakow': 'Welyflor Kraków — rose fresche in Polonia', 'desc.krakow': 'Welyflor Kraków: rose premium dall’Ecuador e la gamma dei nostri partner da stock locale, con consegna in tutta la Polonia.',
  'title.privacy': 'Informativa sulla privacy — Welyflor', 'desc.privacy': 'Come Welyflor B.V. raccoglie, utilizza e protegge i dati personali e quali sono i vostri diritti.',
  'hdr.homeAria': 'Home Welyflor', 'hdr.menu': 'Menu', 'hdr.order': 'Ordina ora',
  'nav.sourcing': 'Sourcing', 'nav.catalog': 'Catalogo', 'nav.farm': 'La nostra azienda', 'nav.sus': 'Sostenibilità', 'nav.contact': 'Contatti',
  'shop.mia': 'Negozio Miami', 'shop.ams': 'Negozio Amsterdam', 'shop.krk': 'Negozio Kraków', 'shop.src': 'Sourcing su richiesta', 'shop.app': 'App Welyflor',
  'om.mia': 'Nord America · stock a Miami', 'om.ams': 'Europa · stock ad Amstelveen', 'om.trade': 'Acquisto online · FOB Quito o FOB Amsterdam', 'om.krk': 'Polonia · stock a Kraków', 'om.src': 'Qualsiasi fiore, qualsiasi quantità',
  'hero.bgAria': 'Serra di rose Welyflor sul vulcano Cayambe, Ecuador',
  'hero.tag1': 'Stock in tempo reale · ordini 24/7', 'hero.tag2': 'Azienda di famiglia dal 1995', 'hero.tag3': 'Azienda agricola di 60+ ettari · 2.850 m · Ecuador', 'cert': 'Certificazione Florverde',
  'hero.h1': 'Le rose più belle dell’Ecuador, <em>disponibili</em> vicino a voi.',
  'hero.lead': 'Ordinate direttamente dal nostro stock in tempo reale a Miami, Amsterdam e Kraków, a qualsiasi ora. Cercate qualcosa che non coltiviamo? Diteci di cosa avete bisogno e lo troviamo per voi.',
  'mkt.na': 'Nord America', 'mkt.mia': 'Stock a Miami, con voli ogni giorno dalla nostra azienda.', 'mkt.miaGo': 'Vedi lo stock di Miami',
  'mkt.eu': 'Europa', 'mkt.ams': 'Stock ad Amstelveen, accanto al polo floricolo di Aalsmeer.', 'mkt.amsGo': 'Vedi lo stock di Amsterdam',
  'mkt.pl': 'Polonia', 'mkt.krk': 'Stock a Kraków, fresco ogni giorno, consegnato in tutta la Polonia.', 'mkt.krkGo': 'Vedi lo stock di Kraków',
  'mkt.ww': 'In tutto il mondo', 'mkt.req': 'Su richiesta', 'mkt.src': 'Qualsiasi varietà, colore o tipo di fiore, nella quantità che vi serve.', 'mkt.srcGo': 'Invia una richiesta',
  'strip.aria': 'Dati principali', 'strip.farm': 'azienda propria a 2.850 m, Cayambe', 'strip.since': 'azienda di famiglia dal', 'strip.online': 'ordini online, stock in tempo reale', 'strip.cert': 'certificazione di sostenibilità',
  'strip.hubs3': '3 hub', 'strip.hubs2': '2 hub',
  'shop.eyebrow': 'Dove acquistare', 'shop.h2': 'Un’azienda agricola. <em>Stock vicino</em> alla vostra attività.',
  'shop.lead': 'Coltiviamo le nostre rose nella nostra azienda di oltre 60 ettari in Ecuador e le teniamo in stock nei nostri magazzini. Così acquistate merce pronta invece di aspettare una spedizione dall’azienda. Scegliete il vostro mercato, accedete e ordinate.',
  'mia.eyebrow': 'Sede di Miami', 'mia.h3': 'Da Miami per il Nord America',
  'mia.lead': 'Le nostre rose volano ogni giorno da Quito a Miami ed entrano subito in stock. I nostri clienti ordinano online e noi spediamo da Miami.',
  'mia.l1': 'Stock di Miami in tempo reale nel negozio Welyflor, 24/7', 'mia.l2': 'Voli giornalieri dalla nostra azienda in Ecuador', 'mia.l3': 'Confezionamento ed etichette personalizzati per i vostri punti vendita', 'mia.l4': 'Un team commerciale dedicato al Nord America',
  'meta.market': 'Mercato', 'meta.wh': 'Magazzino', 'meta.phone': 'Telefono', 'mia.cta': 'Vedi lo stock di Miami', 'cta.account': 'Apri un conto',
  'ams.eyebrow': 'Sede di Amsterdam', 'ams.h3': 'Da Amstelveen per l’Europa',
  'ams.lead': 'Il nostro team olandese gestisce un magazzino ad Amstelveen, vicino a Schiphol e al polo floricolo di Aalsmeer. Ordinate dallo stock europeo in tempo reale: consegniamo in tutta Europa.',
  'ams.l1': 'Stock di Amsterdam in tempo reale nel negozio, 24/7', 'ams.l2': 'Rose Welyflor più un’ampia gamma di aziende partner', 'ams.l3': 'Mazzi singoli, scatole miste o ordini fissi', 'ams.l4': 'Scatole intere FOB Quito o prima dell’atterraggio, tramite Welyflor Trade', 'ams.l5': 'Competenza e servizio olandesi, fin dal primo giorno',
  'ams.cta': 'Vedi lo stock di Amsterdam', 'ams.trade': 'Welyflor Trade: acquisto online',
  'krk.eyebrow': 'Sede di Kraków', 'krk.h3': 'Da Kraków per la Polonia', 'krk.lead': 'Stock Welyflor a Kraków per i nostri clienti, con consegna propria in tutta la Polonia. Ordinate online, giorno e notte.',
  'krk.l1': 'Stock in tempo reale a Kraków, ordini online', 'krk.l2': 'Giri di consegna propri in tutta la Polonia', 'krk.l3': 'Rifornimento fresco ogni giorno', 'krk.cta': 'Scopri Kraków',
  'tr.eyebrow': 'Welyflor Trade · FOB Quito e FOB Amsterdam', 'tr.h2': 'Acquista online, <em>FOB Quito o FOB Amsterdam.</em>',
  'tr.lead': 'Il nostro secondo negozio online è per i clienti che ordinano scatole intere. Acquistate <b>FOB Quito</b> e spedite con il vostro spedizioniere, oppure fatevi consegnare ad Amsterdam. Scegliete scatole in magazzino presso IPH ad Amsterdam, scatole già in viaggio, oppure prenotate a prezzo fisso in base alle previsioni di raccolta della nostra azienda.',
  'tr.cta': 'Apri Welyflor Trade', 'tr.access': 'Richiedi l’accesso',
  'tr.l1s': '01 · Pronte da caricare', 'tr.l1h': 'Scatole presso IPH', 'tr.l1p': 'Scatole confezionate in magazzino presso IPH ad Amsterdam, pronte da caricare sul vostro camion.', 'tr.fob': 'DISPONIBILE ANCHE PER VENDITE FOB QUITO', 'opt.fob': 'FOB Quito (Welyflor Trade)',
  'tr.l2s': '02 · In viaggio', 'tr.l2h': 'In arrivo da Quito', 'tr.l2p': 'Scatole già in volo verso Amsterdam. Controllate la data di arrivo e prenotatele prima dell’atterraggio.',
  'tr.l3s': '03 · Prenotazione', 'tr.l3h': 'Dalle nostre previsioni', 'tr.l3p': 'Prenotate scatole future in base alle nostre previsioni di raccolta. Prezzo e volume fissi, raccolte e confezionate per voi.',
  'tr.l4s': '04 · Per i fioristi', 'tr.l4h': 'Programma Bunch × Box', 'tr.l4p': 'Tramite i nostri grossisti partner, i fioristi compongono le proprie scatole da 4 mazzi × 25 steli, direttamente dalla nostra azienda.', 'tr.l4a': 'Scopri Bunch × Box',
  'bxb.eyebrow': 'Bunch × Box · Con i nostri grossisti partner', 'bxb.h3': 'I fioristi compongono la propria scatola, <em>direttamente dalla nostra azienda agricola.</em>',
  'bxb.lead': 'Collaboriamo con grossisti partner e diamo ai loro fioristi accesso diretto al nostro inventario. I fioristi preselezionano e compongono ogni scatola secondo le proprie esigenze di varietà e lunghezze. Il risultato è un processo rapido e senza intoppi, proprio ciò di cui hanno bisogno i fiori freschi.',
  'bxb.promise': 'Niente magazzino, niente tempi di attesa, niente sprechi: solo fiori freschi di giornata.', 'bxb.l1': 'Scatole da 4 mazzi × 25 steli, varietà e lunghezze combinabili a piacere', 'bxb.l2': 'I fiori arrivano idratati, pronti per la vendita o la lavorazione, grazie ad Arrive Alive!', 'bxb.l3': 'Giorni di consegna stabiliti dal vostro grossista', 'bxb.l4': 'Ordini fissi e ordini stagionali',
  'bxb.login': 'Accedete a Bunch × Box', 'bxb.whs': '<b>Siete un grossista?</b> Offrite anche ai vostri fioristi l’inventario della nostra azienda agricola. Contattate il nostro team.', 'bxb.partner': 'Diventate partner', 'bxb.ph1': 'Design della scatola Bunch × Box', 'bxb.ph2': 'Rose Bunch × Box', 'bxb.ph3': 'Il negozio online Bunch × Box', 'om.bxb': 'Accesso per i fioristi collegati',
  'how.eyebrow': 'Come ordinare', 'how.h2': 'Dalla serra al <em>vostro carrello</em> in tre passi.', 'how.lead': 'Vedete stock reale con prezzi reali, non un listino. Ciò che è nel negozio è pronto per la spedizione.',
  'how.s1': 'Indicateci il vostro mercato e i dati aziendali. Attiviamo il vostro conto entro un giorno lavorativo.',
  'how.s2h': 'Acquistate dallo stock reale', 'how.s2': 'Sfogliate il nostro stock di Miami o Amsterdam per varietà, colore e lunghezza.',
  'how.s3h': 'Confezioniamo &amp; spediamo', 'how.s3': 'Il vostro ordine viene confezionato nel nostro magazzino e spedito. Il vostro referente commerciale vi tiene aggiornati.',
  'var.eyebrow': 'Le nostre varietà', 'var.h2': 'Colori intensi, <em>lunga durata in vaso</em>.', 'var.lead': 'Una selezione di ciò che coltiviamo. Disponibilità e prezzi in tempo reale nel negozio online del vostro mercato.',
  'var.prev': 'Precedente', 'var.next': 'Successivo', 'var.cta': 'Vedi il catalogo completo', 'var.link': 'Stock &amp; prezzi in tempo reale nel vostro negozio',
  'var.more': '<b>{n}</b>varietà<br>nel catalogo completo →', 'var.alt': 'Rosa {name}',
  'src.eyebrow': 'Sourcing su richiesta', 'src.h2': 'Qualunque cosa vi serva, <em>la troviamo noi.</em>',
  'src.lead': 'Oltre alle nostre rose, acquistiamo da coltivatori partner selezionati. Inviateci la vostra lista – una varietà che non coltiviamo, un colore speciale, un evento o un programma settimanale – e vi facciamo un preventivo, consolidiamo e spediamo tutto con il vostro ordine Welyflor.',
  'chip.1': 'Rose', 'chip.2': 'Rose da giardino', 'chip.3': 'Rose ramificate', 'chip.4': 'Garofani', 'chip.5': 'Gypsophila', 'chip.6': 'Alstroemeria', 'chip.7': 'Ortensie', 'chip.8': 'Tinte &amp; dipinte', 'chip.9': 'Verde &amp; riempitivi', 'chip.10': 'Stagionali &amp; eventi',
  'src.cta': 'Parlate con i nostri buyer', 'src.qh': 'Richiedete un preventivo', 'src.qp': 'Diteci di cosa avete bisogno. Un buyer risponde entro un giorno lavorativo.',
  'f.name': 'Nome', 'f.company': 'Azienda', 'f.email': 'E-mail', 'f.deliver': 'Consegna in',
  'opt.usa': 'Nord America (Miami)', 'opt.eu': 'Europa (Amsterdam)', 'opt.pl': 'Polonia (Kraków)', 'opt.other': 'Altro', 'opt.src': 'Richiesta di sourcing',
  'f.need': 'Di cosa avete bisogno?', 'f.needPh': 'es. 20 scatole Pink Floyd 60 cm, settimanali dalla settimana 3; rose da giardino color pesca per un matrimonio il 14 maggio…',
  'f.noteSrc': 'Inviata direttamente ai nostri buyer.', 'f.sendReq': 'Invia richiesta',
  'farm.h2': 'Un’azienda di famiglia, <em>coltiviamo rose dal 1995.</em>',
  'farm.p1': 'Welyflor è un’azienda di famiglia. Abbiamo iniziato nel 1995 e gestiamo ancora noi l’attività, dalle serre in Ecuador ai magazzini di Miami, Amsterdam e Kraków, unendo la competenza olandese alle migliori condizioni di coltivazione al mondo.',
  'farm.p2': 'La nostra azienda si estende su oltre 60 ettari a 2.850 metri, ai piedi del vulcano Cayambe, proprio sull’equatore. Dodici ore di sole intenso, notti fredde e giornate miti danno boccioli grandi, steli robusti e colori intensi, con la stessa qualità tutto l’anno.',
  'farm.f1': 'di serre a 2.850 m', 'farm.f2': 'di sole, tutto l’anno', 'farm.f3b': 'Dal 1995', 'farm.f3': 'di proprietà &amp; gestione familiare', 'farm.f4': 'giorni di qualità costante, senza stagioni', 'farm.cta': 'Come coltiviamo',
  'sus.seal': 'Certificazione Sustainable Flowers', 'sus.h2': 'Rose bellissime, <em>coltivate in modo responsabile.</em>',
  'sus.lead': 'Welyflor è certificata Florverde Sustainable Flowers. Auditor indipendenti verificano come trattiamo le nostre persone, come usiamo acqua ed energia e come proteggiamo le colture, così i vostri clienti possono acquistare le nostre rose in tutta fiducia.',
  'sus.p1': 'Verifica indipendente secondo lo standard Florverde Sustainable Flowers: criteri sociali, ambientali e di buona pratica agricola.',
  'sus.p2h': 'Lotta biologica', 'sus.p2': 'Difesa integrata delle colture. Prima insetti utili e prodotti biologici; la chimica è l’eccezione.',
  'sus.p3h': 'Cura di acqua &amp; suolo', 'sus.p3': 'Irrigazione e fertirrigazione accurate, con monitoraggio regolare dell’acqua e dei nutrienti che usiamo.',
  'sus.p4h': 'Prima le persone', 'sus.p4': 'Un luogo di lavoro sicuro ed equo per il nostro team a Cayambe: formazione, salute e sicurezza, e posti di lavoro stabili tutto l’anno.',
  'krkb.new': 'Novità', 'krkb.lead': 'Il nostro terzo hub. I nostri clienti in Polonia possono ordinare rose Welyflor e la gamma dei nostri partner da stock locale, con rifornimento fresco ogni giorno e consegna propria in tutta la Polonia.',
  'app.h2': 'Il vostro stock in tasca.', 'app.p': 'Controllate la disponibilità, riordinate i preferiti e seguite i vostri ordini dal telefono.', 'app.ios': 'Scarica su', 'app.android': 'Disponibile su',
  'ct.h2': 'Diventate nostri clienti.', 'ct.mia': 'Nord America · Miami', 'ct.ams': 'Europa · Amsterdam', 'ct.pl': 'Polonia · Kraków', 'ct.ec': 'Azienda agricola &amp; altri mercati · Ecuador',
  'wa.cta': 'Scriveteci su WhatsApp', 'wa.fab': 'Chattate con noi su WhatsApp', 'wa.greet': 'Buongiorno Welyflor, vorrei ricevere maggiori informazioni sulle vostre rose.',
  'f.fullname': 'Nome e cognome', 'f.phone': 'Telefono / WhatsApp', 'f.btype': 'Tipo di attività',
  'biz.1': 'Grossista', 'biz.2': 'Fiorista', 'biz.3': 'Supermercato / catena', 'biz.4': 'Event / wedding designer', 'biz.5': 'Importatore',
  'f.msg': 'Messaggio', 'f.msgPh': 'Diteci cosa acquistate e con quale frequenza.', 'f.noteSales': 'Arriva al team commerciale del vostro mercato.', 'f.send': 'Invia',
  'ftr.p': 'Azienda di famiglia dal 1995. Rose premium dall’Ecuador dalla nostra azienda di oltre 60 ettari a 2.850 m, disponibili a Miami, Amsterdam e Kraków.',
  'ftr.guide': 'Come acquistare all’ingrosso', 'ftr.stems': 'Varietà per lunghezza dello stelo', 'ftr.loc': 'Rose all’ingrosso', 'loc.mia': 'Rose all’ingrosso a Miami', 'loc.ams': 'Rose all’ingrosso ad Amsterdam', 'loc.krk': 'Rose all’ingrosso a Kraków',
  'ftr.shop': 'Negozi', 'ftr.trade': 'Welyflor Trade (acquisto online)', 'ftr.company': 'Azienda', 'ftr.become': 'Diventa cliente', 'ftr.rights': 'Tutti i diritti riservati.', 'ftr.privacy': 'Privacy',
  'mbar.mia': 'Negozio Miami', 'mbar.ams': 'Negozio Amsterdam',
  'cat.h1': 'Il nostro catalogo di <em>rose</em>', 'cat.lead': 'Tutte le varietà che coltiviamo nella nostra azienda di Cayambe. Filtrate per colore o cercate per nome. Disponibilità, lunghezze e prezzi in tempo reale per il vostro mercato sono nel negozio online.',
  'cat.searchLabel': 'Cerca varietà', 'cat.searchPh': 'Cerca una varietà…', 'cat.filter': 'Filtra per colore',
  'cat.empty': 'Nessuna varietà trovata. Non trovate ciò che vi serve? <a class="link" href="index.html#sourcing">Lo troviamo noi →</a>',
  'cat.ready': 'Pronti a ordinare?', 'cat.readyP': 'Stock, lunghezze e prezzi in tempo reale nel negozio online del vostro mercato.',
  'cat.all': 'Tutte', 'cat.count': '{n} di {total} varietà',
  'col.White': 'Bianco', 'col.Cream': 'Crema', 'col.Yellow': 'Giallo', 'col.Orange': 'Arancio', 'col.Peach': 'Pesca', 'col.Coral': 'Corallo', 'col.Pink': 'Rosa', 'col.Light Pink': 'Rosa chiaro', 'col.Hot Pink': 'Fucsia', 'col.Red': 'Rosso', 'col.Lavender': 'Lavanda', 'col.Green': 'Verde', 'col.Sand': 'Sabbia', 'col.Bicolor': 'Bicolore', 'col.Novelty': 'Novità',
  'kp.eyebrow': 'Sede di Kraków · Polonia', 'kp.lead': 'Il nostro terzo hub. I nostri clienti in Polonia ordinano rose Welyflor e la gamma dei nostri partner dallo stock locale di Kraków, consegnate con i nostri furgoni in tutta la Polonia.',
  'kp.s1h': 'Stock locale', 'kp.s1': 'Rose fresche in stock a Kraków, con rifornimento fresco ogni giorno.',
  'kp.s2h': 'Ordini online, in polacco', 'kp.s2': 'Il nostro negozio online mostra lo stock in tempo reale. Ordinate giorno e notte.',
  'kp.s3h': 'Consegna propria', 'kp.s3': 'I nostri autisti consegnano alla vostra attività su giri fissi in tutta la Polonia.',
  'pv.h1': 'Informativa sulla <em>privacy</em>',
  'form.sending': 'Invio in corso…', 'form.ok': 'Grazie! Il vostro messaggio è stato inviato. Il nostro team vi risponderà entro un giorno lavorativo.',
  'form.err': 'Spiacenti, non è stato possibile inviare il messaggio. Scriveteci a sales@welyflor.com o chiamateci.',
  'form.errInvalid': 'Inserite il vostro nome e un indirizzo e-mail valido.', 'form.errRate': 'Troppi messaggi. Riprovate più tardi o chiamateci.'
};

// ---------------------------------------------------------------- engine (no need to edit below) ----------------
var MAIN = ['en', 'nl', 'pl'];
var OTHER = { de: 'Deutsch', fr: 'Français', es: 'Español', it: 'Italiano' };
var NAMES = { en: 'English', nl: 'Nederlands', pl: 'Polski' };
var LANGS = MAIN.concat(Object.keys(OTHER));
var GEO_LANG = { PL: 'pl', EC: 'es' }; // owner 2026-11-30: Polish IP -> Polish, Ecuador -> Spanish, everyone else English
var KEY = 'wf-lang', GEO_KEY = 'wf-geo';
var root = document.documentElement;
// SEO (2026-12-01): every language is a real static page (/, /nl/, /pl/, /de/, /fr/, /es/, /it/) built by tools/prerender.mjs.
// <html lang> = the page's language, data-root = path to the site root ('' or '../'), data-path = this page's file name.
var ROOT = root.getAttribute('data-root') || '', PATH = root.getAttribute('data-path') || 'index.html';
var PAGE_LANG = (root.getAttribute('lang') || 'en').slice(0, 2);
var BOT = /bot|crawl|spider|slurp|lighthouse|bingpreview|facebookexternalhit|embedly|whatsapp|linkedin/i.test(navigator.userAgent || '') || navigator.webdriver;
function urlFor(l) { var p = PATH === 'index.html' ? '' : PATH; return ROOT + (l === 'en' ? '' : l + '/') + p + (location.hash || ''); }
function go(l) { if (l === PAGE_LANG) return false; try { location.replace(urlFor(l)); return true; } catch (e) { return false; } }
var ls = function (k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) {} return null; };
var ss = function (k, v) { try { if (v === undefined) return sessionStorage.getItem(k); sessionStorage.setItem(k, v); } catch (e) {} return null; };
var qs = (function () { try { return new URLSearchParams(location.search); } catch (e) { return { get: function () { return null; } }; } })();
var valid = function (l) { return LANGS.indexOf(l) >= 0; };
var cc = function (c) { c = String(c || '').toUpperCase(); return /^[A-Z]{2}$/.test(c) && c !== 'XX' ? c : null; };

var lang = 'en', country = null, applied = false;
// Kraków only for visitors from Poland (owner 2026-12-01): <html data-krakow="off"> in every page; on when the visitor's
// country is PL (geo.php) or for a preview (?krakow=1, remembered for the tab; ?krakow=0 ends it). Everyone else sees
// FOB Quito, Amsterdam and Miami only; sentences naming all hubs drop Kraków (nk).
function krkOn() { return root.getAttribute('data-krakow') === 'on'; }
function nk(v) { return krkOn() || v == null ? v : String(v).replace(/Miami, ([^,\s<]+) (and|en|i|y|und|et|e) (Kraków|Krakowie)/g, 'Miami $2 $1').replace(/Miami, Amsterdam, Kraków/g, 'Miami, Amsterdam'); }
function setKrakow() {
  var q = qs.get('krakow'); if (q === '1') ss('krakow', '1'); if (q === '0') { try { sessionStorage.removeItem('krakow'); } catch (e) {} }
  var on = country === 'PL' || ss('krakow') === '1', was = krkOn();
  root.setAttribute('data-krakow', on ? 'on' : 'off');
  whenReady(function () { document.querySelectorAll('option.krakow').forEach(function (o) { o.hidden = !on; o.disabled = !on; }); });
  if (applied && was !== on) apply();
}
var qLang = String(qs.get('lang') || '').toLowerCase();
var qGeo = cc(qs.get('geo')); // test override: ?geo=PL / ?geo=EC (ignores a stored choice)
var pick = null;
if (valid(qLang)) { pick = qLang; ls(KEY, qLang); }               // 1. ?lang=xx (remembered like a choice)
else if (!qGeo && valid(ls(KEY))) pick = ls(KEY);                  // 2. the visitor chose before
if (qGeo) country = qGeo; else if (ss(GEO_KEY)) country = cc(ss(GEO_KEY));

// Hide the page until the language is applied (no flash of English), never longer than 1.5 s.
var st = document.createElement('style');
st.textContent = 'html.i18n-wait body{opacity:0!important}';
document.head.appendChild(st);
root.classList.add('i18n-wait');
var reveal = function () { root.classList.remove('i18n-wait'); };
setTimeout(reveal, 1500);

function fill(s, v) { return v ? String(s).replace(/\{(\w+)\}/g, function (m, k) { return v[k] != null ? v[k] : m; }) : s; }
function t(k, v) { var d = T[lang] || {}; return nk(fill(d[k] != null ? d[k] : (T.en[k] != null ? T.en[k] : k), v)); }
function has(l, k) { return !!(T[l] && T[l][k] != null); }

var FLAGS = {
  en: function (n) { return '<svg viewBox="0 0 60 30" aria-hidden="true"><clipPath id="wfuk' + n + '"><path d="M0 0v30h60V0z"/></clipPath><path d="M0 0v30h60V0z" fill="#012169"/><path d="M0 0l60 30m0-30L0 30" stroke="#fff" stroke-width="6" clip-path="url(#wfuk' + n + ')"/><path d="M0 0l60 30m0-30L0 30" stroke="#C8102E" stroke-width="3" clip-path="url(#wfuk' + n + ')"/><path d="M30 0v30M0 15h60" stroke="#fff" stroke-width="10"/><path d="M30 0v30M0 15h60" stroke="#C8102E" stroke-width="6"/></svg>'; },
  nl: function () { return '<svg viewBox="0 0 9 6" aria-hidden="true"><path d="M0 0h9v2H0z" fill="#AE1C28"/><path d="M0 2h9v2H0z" fill="#fff"/><path d="M0 4h9v2H0z" fill="#21468B"/></svg>'; },
  pl: function () { return '<svg viewBox="0 0 16 10" aria-hidden="true"><path d="M0 0h16v5H0z" fill="#fff"/><path d="M0 5h16v5H0z" fill="#DC143C"/><path d="M0 0h16v10H0z" fill="none" stroke="#ccc" stroke-width=".4"/></svg>'; }
};
function buildSwitchers() {
  document.querySelectorAll('[data-langsw]').forEach(function (box, n) {
    if (box.firstChild) return;
    box.setAttribute('role', 'group');
    MAIN.forEach(function (l) {
      var b = document.createElement('button');
      b.type = 'button'; b.setAttribute('data-lang', l); b.title = NAMES[l]; b.setAttribute('lang', l);
      b.innerHTML = FLAGS[l](n) + '<span>' + l.toUpperCase() + '</span>';
      b.addEventListener('click', function () { choose(l); });
      box.appendChild(b);
    });
    var sel = document.createElement('select');
    sel.addEventListener('change', function () { if (sel.value) choose(sel.value); });
    box.appendChild(sel);
  });
}
function updateSwitchers() {
  var other = OTHER[lang];
  document.querySelectorAll('[data-langsw]').forEach(function (box) {
    box.setAttribute('aria-label', t('lang.label'));
    box.querySelectorAll('button').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-lang') === lang); });
    var sel = box.querySelector('select'); if (!sel) return;
    sel.setAttribute('aria-label', t('lang.otherAria'));
    sel.innerHTML = '';
    var first = document.createElement('option'); first.value = ''; first.textContent = t('lang.other') + ' ▾';
    if (other) first.hidden = true;
    sel.appendChild(first);
    Object.keys(OTHER).forEach(function (l) { var o = document.createElement('option'); o.value = l; o.textContent = OTHER[l]; o.lang = l; sel.appendChild(o); });
    sel.value = other ? lang : '';
    sel.className = other ? 'on' : '';
  });
}

var orig = { title: null, desc: null };
function apply() {
  applied = true;
  buildSwitchers();
  root.lang = lang;
  document.querySelectorAll('[data-i18n]').forEach(function (el) {
    if (el.__en === undefined) el.__en = el.innerHTML;
    var k = el.getAttribute('data-i18n');
    var v = nk(lang === 'en' || !has(lang, k) ? el.__en : T[lang][k]);
    if (el.innerHTML !== v) el.innerHTML = v;
  });
  document.querySelectorAll('[data-i18n-attr]').forEach(function (el) {
    if (!el.__enAttr) el.__enAttr = {};
    el.getAttribute('data-i18n-attr').split(';').forEach(function (pair) {
      var i = pair.indexOf(':'); if (i < 0) return;
      var a = pair.slice(0, i).trim(), k = pair.slice(i + 1).trim();
      if (el.__enAttr[a] === undefined) el.__enAttr[a] = el.getAttribute(a) || '';
      el.setAttribute(a, nk(lang === 'en' || !has(lang, k) ? el.__enAttr[a] : T[lang][k]));
    });
  });
  var page = document.body && document.body.getAttribute('data-page');
  var md = document.querySelector('meta[name="description"]');
  if (orig.title === null) { orig.title = document.title; orig.desc = md ? md.getAttribute('content') : ''; }
  if (page) {
    document.title = nk(lang !== 'en' && has(lang, 'title.' + page) ? T[lang]['title.' + page] : orig.title);
    if (md) md.setAttribute('content', nk(lang !== 'en' && has(lang, 'desc.' + page) ? T[lang]['desc.' + page] : orig.desc));
  }
  updateSwitchers();
  reveal();
  try { document.dispatchEvent(new CustomEvent('wf:lang', { detail: { lang: lang } })); } catch (e) {}
}
function whenReady(fn) { if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn); else fn(); }
function setLang(l) { lang = valid(l) ? l : 'en'; root.lang = lang; whenReady(apply); }
function choose(l) { ls(KEY, l); if (!go(l)) setLang(l); }
function fireGeo() { try { document.dispatchEvent(new CustomEvent('wf:geo', { detail: { country: country } })); } catch (e) {} }

window.WF_I18N = {
  get lang() { return lang; }, get country() { return country; }, langs: LANGS,
  t: t, set: choose, root: ROOT,
  add: function (dict) { Object.keys(dict).forEach(function (l) { T[l] = T[l] || {}; Object.keys(dict[l]).forEach(function (k) { T[l][k] = dict[l][k]; }); }); if (applied) apply(); },
  missing: function (l) { var out = []; document.querySelectorAll('[data-i18n]').forEach(function (el) { var k = el.getAttribute('data-i18n'); if (!has(l, k) && out.indexOf(k) < 0) out.push(k); }); return out; },
  dict: T
};

// Language = the page's own language (static page per language). Only the English pages redirect a visitor:
// 1. ?lang=xx  2. the visitor's earlier choice  3. country (geo.php: PL -> /pl/, EC -> /es/). Crawlers are never redirected.
setKrakow();
setLang(PAGE_LANG);
var want = valid(qLang) ? qLang : (!qGeo && valid(ls(KEY)) ? ls(KEY) : null);
if (want && want !== PAGE_LANG && !BOT && (PAGE_LANG === 'en' || valid(qLang))) go(want);
var geoRedirect = PAGE_LANG === 'en' && !want && !BOT;
if (geoRedirect && !country) root.classList.add('i18n-wait'); else reveal();
var onCountry = function () { setKrakow(); fireGeo(); if (geoRedirect && GEO_LANG[country] && go(GEO_LANG[country])) return; reveal(); };
if (!country) {
  var done = false;
  var finish = function (c) { if (done) return; done = true; country = cc(c); if (country) ss(GEO_KEY, country); onCountry(); };
  setTimeout(function () { if (!done) reveal(); }, 1200); // slow geo: show the page, still redirect if it arrives
  try {
    fetch(ROOT + 'geo.php', { cache: 'no-store', headers: { Accept: 'application/json' } })
      .then(function (r) { return r.ok ? r.json() : {}; })
      .then(function (j) { finish(j && j.country); }, function () { finish(null); });
  } catch (e) { finish(null); }
} else whenReady(onCountry);
})();
