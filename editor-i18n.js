"use strict";
// Interface vocabulary only; conference content remains in its selected language.
const uiRows = `
BioTA · Tartalomkezelő|BioTA · Content editor|BioTA · Editor de conținut
Konferencia · Tartalomkezelő|Conference · Content editor|Conferință · Editor de conținut
Weboldal ↗|Website ↗|Site web ↗
JSON-fájlok megnyitása|Open JSON files|Deschide fișiere JSON
Frissítés letöltése (.zip)|Download update (.zip)|Descarcă actualizarea (.zip)
A tartalom betöltése…|Loading content…|Se încarcă conținutul…
Kezelőfelület nyelve|Interface language|Limba interfeței
Tartalom nyelve|Content language|Limba conținutului
Szerkesztési területek|Editing sections|Secțiuni de editare
Szerkesztés|Editing|Editare
Előnézet|Preview|Previzualizare
Nem publikált változat|Unpublished version|Versiune nepublicată
Szerkesztett tartalom előnézete|Preview of edited content|Previzualizarea conținutului editat
Nincs módosítás.|No changes.|Nicio modificare.
Változások elvetése|Discard changes|Renunță la modificări
Aktuális JSON letöltése|Download current JSON|Descarcă fișierul JSON curent
Helyi szerkesztés|Local editing|Editare locală
A változások nem kerülnek automatikusan a nyilvános weboldalra. Exportáld a frissítést, majd töltsd fel a GitHubra.|Changes are not published automatically. Export the update and upload it to GitHub.|Modificările nu sunt publicate automat. Exportă actualizarea și încarc-o pe GitHub.
Konferencia adatai|Conference details|Datele conferinței
Év, időpontok és hivatalos regisztrációs link.|Year, dates and official registration link.|Anul, datele și linkul oficial de înscriere.
Főoldal és menü|Homepage and menu|Pagina principală și meniul
A háromnyelvű főoldal szövegei, képei, linkjei és navigációja.|Texts, images, links and navigation of the trilingual homepage.|Textele, imaginile, linkurile și navigarea paginii principale trilingve.
Tudományos program|Scientific programme|Program științific
Programleírás, előadói csempék és programdokumentum.|Programme description, speaker cards and programme document.|Descrierea programului, cardurile invitaților și documentul programului.
Regisztráció és díjak|Registration and fees|Înscriere și taxe
A megerősített díjak, fizetési tájékoztatás és az absztraktok beadásának feltételei.|Confirmed fees, payment information and abstract submission requirements.|Taxele confirmate, informațiile de plată și condițiile de trimitere a rezumatelor.
Meghívott előadók|Invited speakers|Conferențiari invitați
A jelenlegi és archivált előadók profiljai, portréi és új előadók hozzáadása.|Current and archived speaker profiles, portraits and adding new speakers.|Profilurile și portretele invitaților actuali și arhivați; adăugarea de noi invitați.
Tudományterületek|Scientific disciplines|Domenii științifice
Történeti áttekintések, kutatási irányok és intézményi linkek.|Historical overviews, research directions and institutional links.|Prezentări istorice, direcții de cercetare și linkuri instituționale.
Korábbi konferenciák|Past conferences|Conferințe anterioare
Évenkénti archívum, programok, absztraktkötetek és dokumentumok.|Archive by year, programmes, abstract books and documents.|Arhiva pe ani, programe, volume de rezumate și documente.
Haladó szerkesztés|Advanced editing|Editare avansată
A teljes JSON-adatszerkezet kézi módosítása, ha szükséges.|Manually edit the full JSON structure if needed.|Modificarea manuală a structurii JSON complete, dacă este necesar.
Fejléc és dátum|Header and date|Antet și dată
Dátum, státusz, helyszín|Date, status, venue|Dată, statut, locație
Program és előadók|Programme and speakers|Program și invitați
Explore csempék|Explore cards|Carduri de explorare
A konferenciáról|About the conference|Despre conferință
Tudományterületek csempéi|Discipline cards|Cardurile domeniilor științifice
Regisztráció és absztraktok|Registration and abstracts|Înscriere și rezumate
Helyszín és kirándulás|Venue and field trip|Locație și excursie
Résztvevői útmutató|Attendee guide|Ghidul participanților
Magatartási kódex|Code of conduct|Cod de conduită
Díjak|Prizes|Premii
Gyakori kérdések|Frequently asked questions|Întrebări frecvente
Szervezők és kapcsolat|Organisers and contact|Organizatori și contact
Felső fejléc szövege|Top header text|Textul antetului superior
Menü és linkek|Menu and links|Meniu și linkuri
Lábléc|Footer|Subsol
Molekuláris biológia és biotechnológia|Molecular biology and biotechnology|Biologie moleculară și biotehnologie
Földtudományok|Earth sciences|Științele Pământului
Ökológia és biodiverzitás-védelem|Ecology and biodiversity conservation|Ecologie și conservarea biodiversității
Cím|Title|Titlu
Történeti gyökerek|Historical roots|Rădăcini istorice
Mai kutatási profil|Current research profile|Profilul actual de cercetare
Kutatási infrastruktúra|Research infrastructure|Infrastructura de cercetare
BioTA szekció bemutatása|BioTA session introduction|Prezentarea secțiunii BioTA
A kiválasztott tartalom nem található.|Selected content not found.|Conținutul selectat nu a fost găsit.
A szövegmezők és a médiafájlok módosíthatók. A meglévő csempék formája, osztályai és azonosítói megmaradnak.|Text fields and media can be edited. Existing card layout, classes and IDs are preserved.|Câmpurile de text și fișierele media pot fi editate. Aspectul, clasele și identificatorii cardurilor existente sunt păstrate.
Főcím|Main heading|Titlu principal
Címsor|Heading|Titlu de secțiune
Alcím / csempe|Subheading / card|Subtitlu / card
Alcím|Subheading|Subtitlu
Bekezdés|Paragraph|Paragraf
Link szövege|Link text|Textul linkului
Listapont|List item|Element de listă
Lenyitható blokk|Expandable section|Secțiune extensibilă
Kis felirat|Small caption|Text de dimensiune mică
Kiemelt szöveg|Emphasised text|Text evidențiat
Választási lehetőség|Option|Opțiune
Szöveg|Text|Text
A konferencia beállításaiból számított szöveg|Text generated from conference settings|Text generat din setările conferinței
Képek, linkek és dokumentumok|Images, links and documents|Imagini, linkuri și documente
Kép elérési útja|Image path|Calea imaginii
Alternatív képleírás|Alternative image description|Descriere alternativă a imaginii
Új kép kiválasztása|Choose new image|Alege o imagine nouă
Kép|Image|Imagine
Dokumentum cseréje|Replace document|Înlocuiește documentul
A beágyazott PDF-olvasóhoz PDF szükséges.|The embedded PDF reader requires a PDF file.|Cititorul PDF integrat necesită un fișier PDF.
Nem engedélyezett hivatkozás.|Link not permitted.|Link nepermis.
Fájl hozzáadva a frissítőcsomaghoz.|File added to the update package.|Fișier adăugat la pachetul de actualizare.
A fájl nem lett lecserélve.|The file was not replaced.|Fișierul nu a fost înlocuit.
A dátumok és a fizetési link csak hivatalos jóváhagyás után legyenek megadva. Az évváltáskor a főoldal szöveges évszámait és kiadásszámait is ellenőrizd.|Enter dates and the payment link only after official approval. When changing the year, also review year and edition references in the homepage text.|Introdu datele și linkul de plată doar după aprobarea oficială. La schimbarea anului, verifică și anii și numerele edițiilor din textul paginii principale.
Konferencia éve|Conference year|Anul conferinței
Regisztráció kezdete|Registration opens|Deschiderea înscrierilor
Regisztráció vége|Registration closes|Închiderea înscrierilor
Hivatalos regisztrációs URL|Official registration URL|URL oficial de înscriere
A regisztrációs cím https:// vagy http:// kezdetű legyen.|The registration URL must start with https:// or http://.|Adresa de înscriere trebuie să înceapă cu https:// sau http://.
A díjakat, absztraktokra vonatkozó feltételeket és fizetési tájékoztatást a Regisztráció és díjak menüpontban szerkesztheted.|Edit fees, abstract requirements and payment information under Registration and fees.|Editează taxele, condițiile pentru rezumate și informațiile de plată în secțiunea Înscriere și taxe.
Program PDF hozzáadása|Add programme PDF|Adaugă programul PDF
PDF szükséges.|A PDF is required.|Este necesar un fișier PDF.
Szerkesztendő oldalrész|Section to edit|Secțiunea de editat
Tudományterület|Scientific discipline|Domeniu științific
Kutatási irányok|Research directions|Direcții de cercetare
Törlés|Delete|Șterge
+ Kutatási irány|+ Research direction|+ Direcție de cercetare
Hivatalos források és linkek|Official sources and links|Surse și linkuri oficiale
Megnevezés|Label|Denumire
Webcím|Web address|Adresă web
+ Új link|+ New link|+ Link nou
Új előadó hozzáadása|Add a new speaker|Adaugă un invitat nou
Előadó neve|Speaker name|Numele invitatului
Intézmény (alapértelmezett név)|Affiliation (default name)|Afiliere (denumire implicită)
Életrajz / bemutatkozás (angolul)|Biography / introduction (in English)|Biografie / prezentare (în engleză)
Azonosító (automatikus, ha üres)|ID (automatic if blank)|Identificator (automat dacă este gol)
Például vezeteknev-keresztnev.|For example surname-firstname.|De exemplu nume-prenume.
Megjelenés|Conference edition|Ediția conferinței
Portré szükséges a teljes csempéhez.|A portrait is required for the complete card.|Este necesar un portret pentru cardul complet.
Válassz portrét.|Choose a portrait.|Alege un portret.
Előadó létrehozása|Create speaker|Creează invitatul
Név, intézmény, életrajz és portré szükséges.|Name, affiliation, biography and portrait are required.|Numele, afilierea, biografia și portretul sunt obligatorii.
Ez az előadói azonosító már létezik.|This speaker ID already exists.|Acest identificator există deja.
A főoldal és az archívum adatfájlja is szükséges.|Both the homepage and archive data files are required.|Sunt necesare atât fișierul de date al paginii principale, cât și cel al arhivei.
Az előadói rács nem található.|Speaker grid not found.|Grila invitaților nu a fost găsită.
Előadó hozzáadva mindhárom nyelvhez. A fordításokat külön ellenőrizd.|Speaker added in all three languages. Review translations separately.|Invitat adăugat în toate cele trei limbi. Verifică separat traducerile.
Előadó|Speaker|Conferențiar
+ Új előadó|+ New speaker|+ Invitat nou
Csempe a konferenciaoldalon|Conference page card|Card pe pagina conferinței
Név|Name|Nume
Intézmény|Affiliation|Afiliere
Portré cseréje (csempe és profil, mindhárom nyelven)|Replace portrait (card and profile, all three languages)|Înlocuiește portretul (card și profil, în toate cele trei limbi)
Előadói profil|Speaker profile|Profilul invitatului
Böngészőcím|Browser page title|Titlul paginii în browser
Új archív kiadás|New archive edition|Ediție nouă în arhivă
Év|Year|An
Program PDF (opcionális)|Programme PDF (optional)|Program PDF (opțional)
Absztraktkötet PDF (opcionális)|Abstract book PDF (optional)|Volum de rezumate PDF (opțional)
Archív kiadás létrehozása|Create archive edition|Creează ediția în arhivă
Érvényes év szükséges.|A valid year is required.|Este necesar un an valid.
Ez az év már szerepel az archívumban.|This year is already in the archive.|Acest an există deja în arhivă.
Mindhárom nyelvű rövid ismertető szükséges.|A short description in all three languages is required.|Este necesară o scurtă descriere în toate cele trei limbi.
Az archív olvasó PDF-et igényel.|The archive reader requires a PDF.|Cititorul arhivei necesită un PDF.
Új archív év létrehozva. Előadókat az Előadók menüben adhatsz hozzá.|New archive year created. Add speakers in the Invited speakers section.|An nou creat în arhivă. Adaugă invitați în secțiunea Conferențiari invitați.
+ Új archív év|+ New archive year|+ An nou în arhivă
Érvénytelen JSON-adat.|Invalid JSON data.|Date JSON nevalide.
Hiányzó év vagy nyelvi dátum.|Missing year or localized date.|Lipsește anul sau data localizată.
Hiányzó nyelvi szekció vagy menü.|Missing localized section or menu.|Lipsește o secțiune localizată sau meniul.
Hiányzó témakör, kutatási lista vagy linklista.|Missing topic, research list or link list.|Lipsește domeniul, lista de cercetări sau lista de linkuri.
Az előadói profiloknak három nyelven kell szerepelniük.|Speaker profiles must exist in all three languages.|Profilurile invitaților trebuie să existe în toate cele trei limbi.
Mindhárom nyelvhez három navigációs blokk szükséges.|Three navigation blocks are required for each language.|Sunt necesare trei blocuri de navigare pentru fiecare limbă.
Adatfájl|Data file|Fișier de date
A nyers JSON szerkesztése haladó művelet. Alkalmazás előtt a szerkezetet ellenőrizzük, de a HTML-tartalom minden részlete nem ellenőrizhető.|Editing raw JSON is an advanced operation. The structure is validated before applying, but not every detail of the HTML content can be checked.|Editarea JSON brut este o operațiune avansată. Structura este validată înainte de aplicare, dar nu pot fi verificate toate detaliile conținutului HTML.
JSON-módosítások alkalmazása|Apply JSON changes|Aplică modificările JSON
Érvényes JSON alkalmazva.|Valid JSON applied.|JSON valid aplicat.
Töltsd be a megfelelő adatfájlt.|Load the corresponding data file.|Încarcă fișierul de date corespunzător.
Az előnézet átmenetileg nem elérhető.|Preview is temporarily unavailable.|Previzualizarea este temporar indisponibilă.
Frissítőcsomag exportálva. Az update mappa tartalmát töltsd fel a GitHubra.|Update package exported. Upload the contents of the update folder to GitHub.|Pachetul de actualizare a fost exportat. Încarcă pe GitHub conținutul folderului update.
Helyi fájlmód: nyisd meg a weboldal JSON-fájljait a felső gombbal.|Local file mode: open the website JSON files using the button above.|Mod fișier local: deschide fișierele JSON ale site-ului folosind butonul de mai sus.
Néhány adatfájl nem töltődött be. Pótold a helyi JSON-fájlok megnyitásával.|Some data files did not load. Open the missing JSON files locally.|Unele fișiere de date nu s-au încărcat. Deschide local fișierele JSON lipsă.
A weboldal jelenlegi adatai betöltve. Szerkeszthetők és exportálhatók.|Current website data loaded. Ready to edit and export.|Datele actuale ale site-ului au fost încărcate. Pot fi editate și exportate.
A kiválasztott adatfájlok betöltve.|Selected data files loaded.|Fișierele de date selectate au fost încărcate.
Adatfájl exportálva. A kapcsolódó médiafájlokat külön vagy a ZIP-ben is töltsd fel.|Data file exported. Upload related media separately or in the ZIP.|Fișierul de date a fost exportat. Încarcă și fișierele media asociate, separat sau în ZIP.
Minden nem publikált módosítást elvetsz?|Discard all unpublished changes?|Renunți la toate modificările nepublicate?
Eredeti adatok visszaállítva.|Original data restored.|Datele originale au fost restaurate.
`.trim().split('\n').map(row=>row.split('|'));
const uiDictionary = new Map(uiRows.map(([hu,en,ro])=>[hu,{en,ro}]));
let uiLang='hu';
try { const saved=localStorage.getItem('biota-editor-ui-lang'); if(['en','ro','hu'].includes(saved))uiLang=saved; } catch {}
const uiPatterns=[
 [/^A\(z\) (.+) fájl nem elérhető\. Nyisd meg a felső gombbal a helyi JSON-fájlt\.$/,'The $1 file is unavailable. Open the local JSON file using the button above.','Fișierul $1 nu este disponibil. Deschide fișierul JSON local folosind butonul de sus.'],
 [/^Nem támogatott fájltípus: (.+)$/,'Unsupported file type: $1','Tip de fișier neacceptat: $1'],
 [/^A\(z\) (.+) már szerepel az exportban\. Lecseréled\?$/,'$1 is already included in the export. Replace it?','$1 este deja inclus în export. Îl înlocuiești?'],
 [/^A\(z\) (.+) nem mentett változásait felülírod\?$/,'Overwrite unsaved changes in $1?','Suprascrii modificările nesalvate din $1?'],
 [/^(\d+) módosított adatfájl · (\d+) új\/cserélt médiafájl$/,'$1 modified data file(s) · $2 new/replaced media file(s)','$1 fișier(e) de date modificat(e) · $2 fișier(e) media nou/noi sau înlocuit(e)'],
 [/^Azonosító: (.+)$/,'ID: $1','Identificator: $1'],
 [/^Megjelenő dátum · (.+)$/,'Displayed date · $1','Data afișată · $1'],
 [/^Kutatási irány (\d+)$/,'Research direction $1','Direcție de cercetare $1'],
 [/^(\d+) · archívum$/,'$1 · archive','$1 · arhivă'],
 [/^(\d+) · aktuális konferencia$/,'$1 · current conference','$1 · conferința actuală'],
 [/^Kiválasztva: (.+)$/,'Selected: $1','Selectat: $1'],
 [/^Rövid ismertető · (.+)$/,'Short description · $1','Scurtă descriere · $1'],
 [/^Link · Kép$/,'Link · Image','Link · Imagine']
];
function tr(s){if(uiLang==='hu'||typeof s!=='string')return s;const entry=uiDictionary.get(s);if(entry)return entry[uiLang];for(const [re,en,ro] of uiPatterns)if(re.test(s))return s.replace(re,uiLang==='en'?en:ro);return s}
const localizedNodes=new WeakMap();
function uiText(node,source){node.textContent=tr(source);if(node.firstChild)localizedNodes.set(node.firstChild,source)}
function localizeInterface(){
 document.documentElement.lang=uiLang;
 document.title=tr('BioTA · Tartalomkezelő');
 document.querySelectorAll('[data-i18n]').forEach(node=>uiText(node,node.dataset.i18n));
 const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;
 while(n=walker.nextNode()){const source=localizedNodes.get(n);if(source!==undefined)n.nodeValue=tr(source);}
 document.querySelectorAll('[data-i18n-aria]').forEach(n=>n.setAttribute('aria-label',tr(n.dataset.i18nAria)));
 document.querySelectorAll('[data-i18n-title]').forEach(n=>n.title=tr(n.dataset.i18nTitle));
 document.querySelectorAll('[data-i18n-placeholder]').forEach(n=>n.placeholder=tr(n.dataset.i18nPlaceholder));
}
