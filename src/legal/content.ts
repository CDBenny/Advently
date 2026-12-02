import type { Locale } from "@/i18n/locales";

// Legal texts. Placeholders: {name}, {address}, {email}, {country}, {updated}.
export type LegalPage = "terms" | "privacy" | "imprint";
export const LEGAL_PAGES: LegalPage[] = ["terms", "privacy", "imprint"];

export interface LegalDoc {
  title: string;
  sections: { h: string; p: string[] }[];
}

export const LEGAL_UPDATED = "2026-12-02";

type Pack = Record<LegalPage, LegalDoc>;

const ro: Pack = {
  terms: {
    title: "Termeni și condiții",
    sections: [
      { h: "1. Serviciul", p: ["Advently este un serviciu web prin care creezi calendare de Advent digitale cu 24 de ușițe și le trimiți altcuiva printr-un link. Serviciul este oferit de {name} („noi”)."] },
      { h: "2. Contul", p: ["Pentru a crea calendare ai nevoie de un cont cu email și parolă. Ești responsabil de păstrarea parolei și de tot ce se întâmplă în contul tău. Trebuie să ai cel puțin 16 ani."] },
      { h: "3. Conținutul tău", p: ["Tot ce pui în ușițe (texte, linkuri către poze sau videouri, coduri) rămâne al tău. Ne acorzi doar dreptul de a-l stoca și de a-l afișa persoanelor care deschid link-ul calendarului.", "Nu ai voie să publici conținut ilegal, care încalcă drepturile altora, care hărțuiește, amenință sau este destinat spam-ului. Putem șterge conținutul sau contul care încalcă aceste reguli."] },
      { h: "4. Limite", p: ["Serviciul are limite de utilizare (de exemplu un număr maxim de calendare pe cont) pentru a preveni abuzul. Le putem ajusta fără preaviz."] },
      { h: "5. Disponibilitate și răspundere", p: ["Serviciul este oferit „așa cum este”, fără garanții. Facem eforturi rezonabile să fie disponibil, dar nu răspundem pentru pierderi cauzate de întreruperi, pierderea datelor sau erori, în măsura permisă de lege."] },
      { h: "6. Încetare", p: ["Îți poți șterge contul oricând, scriindu-ne la {email}. Putem suspenda sau închide conturi care încalcă acești termeni."] },
      { h: "7. Modificări și lege aplicabilă", p: ["Putem actualiza termenii; versiunea curentă este publicată pe această pagină. Se aplică legea din {country}.", "Ultima actualizare: {updated}."] },
    ],
  },
  privacy: {
    title: "Politica de confidențialitate",
    sections: [
      { h: "1. Operator", p: ["{name}, {address}, email {email}."] },
      { h: "2. Ce date prelucrăm", p: ["Cont: adresa de email și parola (stocată doar sub formă criptografică), data creării.", "Conținut: titlul calendarului, numele destinatarului și al expeditorului, textele, linkurile și codurile pe care le pui în ușițe, data de start și fusul orar.", "Date tehnice: adresa IP, tipul browserului și paginile accesate, în jurnalele de server ale furnizorului de găzduire, pentru securitate și depanare."] },
      { h: "3. Scop și temei", p: ["Prelucrăm datele pentru a furniza serviciul (executarea contractului, art. 6 alin. 1 lit. b GDPR) și pentru securitate și prevenirea abuzului (interes legitim, art. 6 alin. 1 lit. f GDPR). Nu folosim datele pentru reclame și nu le vindem."] },
      { h: "4. Cookie-uri și stocare locală", p: ["Folosim doar cookie-uri necesare: sesiunea de autentificare și limba aleasă. În browser reținem ce ușițe ai deschis. Nu folosim cookie-uri de urmărire sau analiză."] },
      { h: "5. Furnizori", p: ["Supabase (baza de date și autentificare, servere în Uniunea Europeană) și Netlify (găzduirea site-ului). Ambii prelucrează datele în numele nostru, pe bază de contract.", "Dacă o ușiță conține un video YouTube sau o poză de pe alt site, acel conținut se încarcă de la furnizorul respectiv în momentul deschiderii, conform politicii lui."] },
      { h: "6. Cât păstrăm datele", p: ["Datele contului și calendarele rămân până când îți ștergi contul. Jurnalele tehnice sunt păstrate pentru o perioadă scurtă de către furnizorul de găzduire."] },
      { h: "7. Drepturile tale", p: ["Ai dreptul de acces, rectificare, ștergere, restricționare, portabilitate și opoziție, precum și dreptul de a depune o plângere la autoritatea de supraveghere. Scrie-ne la {email}.", "Ultima actualizare: {updated}."] },
    ],
  },
  imprint: {
    title: "Impressum / Contact",
    sections: [
      { h: "Operator", p: ["{name}", "{address}"] },
      { h: "O projekcie", p: ["Advently to projekt stworzony i finansowany przez Zelna (https://zelna.de), udostępniany bezpłatnie."] },
      { h: "About the project", p: ["Advently is a project built and funded by Zelna (https://zelna.de), offered free of charge."] },
      { h: "Despre proiect", p: ["Advently este un proiect realizat și finanțat de Zelna (https://zelna.de), oferit gratuit."] },
      { h: "Contact", p: ["Email: {email}"] },
      { h: "Soluționarea litigiilor", p: ["Platforma europeană de soluționare online a litigiilor: https://ec.europa.eu/consumers/odr. Nu suntem obligați și nu participăm la proceduri de soluționare a litigiilor în fața unei entități de soluționare alternativă."] },
    ],
  },
};

const en: Pack = {
  terms: {
    title: "Terms of Service",
    sections: [
      { h: "1. The service", p: ["Advently is a web service for creating digital advent calendars with 24 doors and sharing them with someone through a link. It is provided by {name} (“we”)."] },
      { h: "2. Your account", p: ["To create calendars you need an account with an email address and password. You are responsible for keeping your password safe and for everything done through your account. You must be at least 16 years old."] },
      { h: "3. Your content", p: ["Everything you put behind the doors (texts, links to photos or videos, codes) stays yours. You only grant us the right to store it and show it to the people who open the calendar link.", "You may not publish content that is illegal, infringes the rights of others, harasses or threatens anyone, or is meant for spam. We may remove content or accounts that break these rules."] },
      { h: "4. Limits", p: ["The service has usage limits (for example a maximum number of calendars per account) to prevent abuse. We may adjust them without notice."] },
      { h: "5. Availability and liability", p: ["The service is provided “as is”, without warranties. We make reasonable efforts to keep it available, but to the extent permitted by law we are not liable for losses caused by downtime, data loss or errors."] },
      { h: "6. Termination", p: ["You can delete your account at any time by writing to {email}. We may suspend or close accounts that violate these terms."] },
      { h: "7. Changes and governing law", p: ["We may update these terms; the current version is published on this page. The law of {country} applies.", "Last updated: {updated}."] },
    ],
  },
  privacy: {
    title: "Privacy Policy",
    sections: [
      { h: "1. Controller", p: ["{name}, {address}, email {email}."] },
      { h: "2. What we process", p: ["Account: your email address and password (stored only as a cryptographic hash), creation date.", "Content: the calendar title, recipient and sender names, the texts, links and codes you put behind the doors, the start date and time zone.", "Technical data: IP address, browser type and pages requested, in the hosting provider's server logs, for security and debugging."] },
      { h: "3. Purpose and legal basis", p: ["We process data to provide the service (performance of a contract, Art. 6(1)(b) GDPR) and for security and abuse prevention (legitimate interest, Art. 6(1)(f) GDPR). We do not use your data for advertising and never sell it."] },
      { h: "4. Cookies and local storage", p: ["We only use necessary cookies: the sign-in session and your chosen language. Your browser remembers which doors you opened. We use no tracking or analytics cookies."] },
      { h: "5. Processors", p: ["Supabase (database and authentication, servers in the European Union) and Netlify (website hosting). Both process data on our behalf under a data processing agreement.", "If a door contains a YouTube video or a picture hosted elsewhere, that content is loaded from the respective provider when the door is opened, under that provider's policy."] },
      { h: "6. Retention", p: ["Account data and calendars are kept until you delete your account. Technical logs are kept for a short period by the hosting provider."] },
      { h: "7. Your rights", p: ["You have the right of access, rectification, erasure, restriction, data portability and objection, and the right to lodge a complaint with a supervisory authority. Write to {email}.", "Last updated: {updated}."] },
    ],
  },
  imprint: {
    title: "Imprint / Contact",
    sections: [
      { h: "Operator", p: ["{name}", "{address}"] },
      { h: "Contact", p: ["Email: {email}"] },
      { h: "Dispute resolution", p: ["EU online dispute resolution platform: https://ec.europa.eu/consumers/odr. We are neither obliged nor willing to take part in dispute resolution proceedings before a consumer arbitration board."] },
    ],
  },
};

const de: Pack = {
  terms: {
    title: "Nutzungsbedingungen",
    sections: [
      { h: "1. Der Dienst", p: ["Advently ist ein Webdienst, mit dem du digitale Adventskalender mit 24 Türchen erstellst und per Link verschenkst. Anbieter ist {name} („wir“)."] },
      { h: "2. Dein Konto", p: ["Zum Erstellen von Kalendern brauchst du ein Konto mit E-Mail-Adresse und Passwort. Du bist für dein Passwort und alles, was über dein Konto geschieht, verantwortlich. Du musst mindestens 16 Jahre alt sein."] },
      { h: "3. Deine Inhalte", p: ["Alles, was du hinter die Türchen legst (Texte, Links zu Fotos oder Videos, Codes), bleibt deins. Du räumst uns nur das Recht ein, es zu speichern und den Personen anzuzeigen, die den Kalenderlink öffnen.", "Du darfst keine Inhalte veröffentlichen, die rechtswidrig sind, Rechte Dritter verletzen, belästigen, bedrohen oder Spam darstellen. Wir dürfen solche Inhalte oder Konten entfernen."] },
      { h: "4. Grenzen", p: ["Der Dienst hat Nutzungsgrenzen (z. B. eine maximale Anzahl Kalender pro Konto), um Missbrauch zu verhindern. Wir können sie ohne Ankündigung anpassen."] },
      { h: "5. Verfügbarkeit und Haftung", p: ["Der Dienst wird „wie besehen“ ohne Gewähr bereitgestellt. Wir bemühen uns um Verfügbarkeit, haften aber, soweit gesetzlich zulässig, nicht für Schäden durch Ausfälle, Datenverlust oder Fehler."] },
      { h: "6. Beendigung", p: ["Du kannst dein Konto jederzeit löschen lassen, indem du an {email} schreibst. Wir können Konten sperren oder schließen, die gegen diese Bedingungen verstoßen."] },
      { h: "7. Änderungen und anwendbares Recht", p: ["Wir können diese Bedingungen aktualisieren; die aktuelle Fassung steht auf dieser Seite. Es gilt das Recht von {country}.", "Zuletzt aktualisiert: {updated}."] },
    ],
  },
  privacy: {
    title: "Datenschutzerklärung",
    sections: [
      { h: "1. Verantwortlicher", p: ["{name}, {address}, E-Mail {email}."] },
      { h: "2. Welche Daten wir verarbeiten", p: ["Konto: E-Mail-Adresse und Passwort (nur als kryptografischer Hash gespeichert), Erstellungsdatum.", "Inhalte: Kalendertitel, Namen von Empfänger und Absender, die Texte, Links und Codes hinter den Türchen, Startdatum und Zeitzone.", "Technische Daten: IP-Adresse, Browsertyp und aufgerufene Seiten in den Server-Logs des Hosting-Anbieters, zur Sicherheit und Fehlersuche."] },
      { h: "3. Zweck und Rechtsgrundlage", p: ["Wir verarbeiten Daten zur Bereitstellung des Dienstes (Vertragserfüllung, Art. 6 Abs. 1 lit. b DSGVO) sowie für Sicherheit und Missbrauchsprävention (berechtigtes Interesse, Art. 6 Abs. 1 lit. f DSGVO). Wir nutzen deine Daten nicht für Werbung und verkaufen sie nicht."] },
      { h: "4. Cookies und lokaler Speicher", p: ["Wir setzen nur notwendige Cookies: die Anmeldesitzung und die gewählte Sprache. Dein Browser merkt sich, welche Türchen du geöffnet hast. Tracking- oder Analyse-Cookies verwenden wir nicht."] },
      { h: "5. Auftragsverarbeiter", p: ["Supabase (Datenbank und Authentifizierung, Server in der EU) und Netlify (Hosting). Beide verarbeiten Daten in unserem Auftrag auf Grundlage eines Auftragsverarbeitungsvertrags.", "Enthält ein Türchen ein YouTube-Video oder ein extern gehostetes Bild, wird dieser Inhalt beim Öffnen vom jeweiligen Anbieter nach dessen Datenschutzregeln geladen."] },
      { h: "6. Speicherdauer", p: ["Kontodaten und Kalender bleiben gespeichert, bis du dein Konto löschst. Technische Logs werden vom Hosting-Anbieter kurzzeitig aufbewahrt."] },
      { h: "7. Deine Rechte", p: ["Du hast das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung, Datenübertragbarkeit und Widerspruch sowie das Recht auf Beschwerde bei einer Aufsichtsbehörde. Schreib an {email}.", "Zuletzt aktualisiert: {updated}."] },
    ],
  },
  imprint: {
    title: "Impressum",
    sections: [
      { h: "Anbieter", p: ["{name}", "{address}"] },
      { h: "Über das Projekt", p: ["Advently ist ein von Zelna (https://zelna.de) entwickeltes und finanziertes Projekt und wird kostenlos angeboten."] },
      { h: "Kontakt", p: ["E-Mail: {email}"] },
      { h: "Streitbeilegung", p: ["Plattform der EU zur Online-Streitbeilegung: https://ec.europa.eu/consumers/odr. Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen."] },
    ],
  },
};

const fr: Pack = {
  terms: {
    title: "Conditions d’utilisation",
    sections: [
      { h: "1. Le service", p: ["Advently est un service web permettant de créer des calendriers de l’Avent numériques à 24 portes et de les offrir par un lien. Il est fourni par {name} (« nous »)."] },
      { h: "2. Votre compte", p: ["Pour créer des calendriers, vous avez besoin d’un compte avec e-mail et mot de passe. Vous êtes responsable de votre mot de passe et de tout ce qui se fait via votre compte. Vous devez avoir au moins 16 ans."] },
      { h: "3. Votre contenu", p: ["Tout ce que vous placez derrière les portes (textes, liens vers photos ou vidéos, codes) reste à vous. Vous nous accordez seulement le droit de le stocker et de l’afficher aux personnes qui ouvrent le lien.", "Il est interdit de publier des contenus illégaux, portant atteinte aux droits d’autrui, harcelants, menaçants ou destinés au spam. Nous pouvons supprimer ces contenus ou comptes."] },
      { h: "4. Limites", p: ["Le service comporte des limites d’utilisation (par exemple un nombre maximal de calendriers par compte) pour prévenir les abus. Nous pouvons les ajuster sans préavis."] },
      { h: "5. Disponibilité et responsabilité", p: ["Le service est fourni « en l’état », sans garantie. Nous faisons des efforts raisonnables pour le maintenir disponible, mais, dans la mesure permise par la loi, nous ne sommes pas responsables des pertes dues à des interruptions, pertes de données ou erreurs."] },
      { h: "6. Résiliation", p: ["Vous pouvez supprimer votre compte à tout moment en écrivant à {email}. Nous pouvons suspendre ou fermer les comptes qui violent ces conditions."] },
      { h: "7. Modifications et droit applicable", p: ["Nous pouvons mettre à jour ces conditions ; la version en vigueur est publiée sur cette page. Le droit de {country} s’applique.", "Dernière mise à jour : {updated}."] },
    ],
  },
  privacy: {
    title: "Politique de confidentialité",
    sections: [
      { h: "1. Responsable du traitement", p: ["{name}, {address}, e-mail {email}."] },
      { h: "2. Données traitées", p: ["Compte : adresse e-mail et mot de passe (stocké uniquement sous forme de hachage), date de création.", "Contenu : titre du calendrier, noms du destinataire et de l’expéditeur, textes, liens et codes placés derrière les portes, date de départ et fuseau horaire.", "Données techniques : adresse IP, type de navigateur et pages demandées, dans les journaux de l’hébergeur, à des fins de sécurité et de débogage."] },
      { h: "3. Finalité et base légale", p: ["Nous traitons les données pour fournir le service (exécution du contrat, art. 6 §1 b RGPD) et pour la sécurité et la prévention des abus (intérêt légitime, art. 6 §1 f RGPD). Nous n’utilisons pas vos données à des fins publicitaires et ne les vendons jamais."] },
      { h: "4. Cookies et stockage local", p: ["Nous n’utilisons que des cookies nécessaires : la session de connexion et la langue choisie. Votre navigateur mémorise les portes ouvertes. Aucun cookie de suivi ou d’analyse."] },
      { h: "5. Sous-traitants", p: ["Supabase (base de données et authentification, serveurs dans l’UE) et Netlify (hébergement). Tous deux traitent les données pour notre compte dans le cadre d’un accord de traitement.", "Si une porte contient une vidéo YouTube ou une image hébergée ailleurs, ce contenu est chargé depuis ce fournisseur à l’ouverture, selon sa propre politique."] },
      { h: "6. Durée de conservation", p: ["Les données du compte et les calendriers sont conservés jusqu’à la suppression de votre compte. Les journaux techniques sont conservés brièvement par l’hébergeur."] },
      { h: "7. Vos droits", p: ["Vous disposez des droits d’accès, de rectification, d’effacement, de limitation, de portabilité et d’opposition, ainsi que du droit d’introduire une réclamation auprès d’une autorité de contrôle. Écrivez à {email}.", "Dernière mise à jour : {updated}."] },
    ],
  },
  imprint: {
    title: "Mentions légales / Contact",
    sections: [
      { h: "Éditeur", p: ["{name}", "{address}"] },
      { h: "À propos du projet", p: ["Advently est un projet créé et financé par Zelna (https://zelna.de), proposé gratuitement."] },
      { h: "Contact", p: ["E-mail : {email}"] },
      { h: "Règlement des litiges", p: ["Plateforme européenne de règlement en ligne des litiges : https://ec.europa.eu/consumers/odr. Nous ne sommes ni tenus ni disposés à participer à une procédure devant un organisme de médiation de la consommation."] },
    ],
  },
};

const es: Pack = {
  terms: {
    title: "Términos de uso",
    sections: [
      { h: "1. El servicio", p: ["Advently es un servicio web para crear calendarios de Adviento digitales con 24 puertas y regalarlos mediante un enlace. Lo ofrece {name} («nosotros»)."] },
      { h: "2. Tu cuenta", p: ["Para crear calendarios necesitas una cuenta con correo y contraseña. Eres responsable de tu contraseña y de todo lo que se haga con tu cuenta. Debes tener al menos 16 años."] },
      { h: "3. Tu contenido", p: ["Todo lo que pongas tras las puertas (textos, enlaces a fotos o vídeos, códigos) sigue siendo tuyo. Solo nos concedes el derecho de almacenarlo y mostrarlo a quienes abran el enlace.", "No puedes publicar contenido ilegal, que vulnere derechos de terceros, que acose o amenace, o destinado al spam. Podemos eliminar ese contenido o esas cuentas."] },
      { h: "4. Límites", p: ["El servicio tiene límites de uso (por ejemplo, un número máximo de calendarios por cuenta) para evitar abusos. Podemos ajustarlos sin previo aviso."] },
      { h: "5. Disponibilidad y responsabilidad", p: ["El servicio se ofrece «tal cual», sin garantías. Hacemos esfuerzos razonables para mantenerlo disponible, pero, en la medida permitida por la ley, no respondemos por pérdidas causadas por interrupciones, pérdida de datos o errores."] },
      { h: "6. Cancelación", p: ["Puedes eliminar tu cuenta en cualquier momento escribiendo a {email}. Podemos suspender o cerrar cuentas que incumplan estos términos."] },
      { h: "7. Cambios y ley aplicable", p: ["Podemos actualizar estos términos; la versión vigente se publica en esta página. Se aplica la ley de {country}.", "Última actualización: {updated}."] },
    ],
  },
  privacy: {
    title: "Política de privacidad",
    sections: [
      { h: "1. Responsable", p: ["{name}, {address}, correo {email}."] },
      { h: "2. Qué datos tratamos", p: ["Cuenta: correo electrónico y contraseña (guardada solo como hash criptográfico), fecha de creación.", "Contenido: título del calendario, nombres de destinatario y remitente, textos, enlaces y códigos de las puertas, fecha de inicio y zona horaria.", "Datos técnicos: dirección IP, tipo de navegador y páginas solicitadas, en los registros del proveedor de alojamiento, por seguridad y depuración."] },
      { h: "3. Finalidad y base jurídica", p: ["Tratamos los datos para prestar el servicio (ejecución del contrato, art. 6.1.b RGPD) y por seguridad y prevención de abusos (interés legítimo, art. 6.1.f RGPD). No usamos tus datos para publicidad ni los vendemos."] },
      { h: "4. Cookies y almacenamiento local", p: ["Solo usamos cookies necesarias: la sesión de inicio y el idioma elegido. Tu navegador recuerda qué puertas abriste. No usamos cookies de seguimiento ni analítica."] },
      { h: "5. Encargados", p: ["Supabase (base de datos y autenticación, servidores en la UE) y Netlify (alojamiento). Ambos tratan datos por cuenta nuestra bajo un contrato de encargo.", "Si una puerta contiene un vídeo de YouTube o una imagen alojada en otro sitio, ese contenido se carga desde ese proveedor al abrirla, según su política."] },
      { h: "6. Conservación", p: ["Los datos de la cuenta y los calendarios se conservan hasta que elimines tu cuenta. Los registros técnicos los conserva brevemente el proveedor de alojamiento."] },
      { h: "7. Tus derechos", p: ["Tienes derecho de acceso, rectificación, supresión, limitación, portabilidad y oposición, y a presentar una reclamación ante una autoridad de control. Escribe a {email}.", "Última actualización: {updated}."] },
    ],
  },
  imprint: {
    title: "Aviso legal / Contacto",
    sections: [
      { h: "Titular", p: ["{name}", "{address}"] },
      { h: "Sobre el proyecto", p: ["Advently es un proyecto creado y financiado por Zelna (https://zelna.de), ofrecido de forma gratuita."] },
      { h: "Contacto", p: ["Correo: {email}"] },
      { h: "Resolución de litigios", p: ["Plataforma europea de resolución de litigios en línea: https://ec.europa.eu/consumers/odr. No estamos obligados ni dispuestos a participar en procedimientos ante una entidad de resolución alternativa."] },
    ],
  },
};

const it: Pack = {
  terms: {
    title: "Termini di servizio",
    sections: [
      { h: "1. Il servizio", p: ["Advently è un servizio web per creare calendari dell’Avvento digitali con 24 porticine e regalarli tramite un link. È offerto da {name} («noi»)."] },
      { h: "2. Il tuo account", p: ["Per creare calendari serve un account con email e password. Sei responsabile della password e di tutto ciò che avviene tramite il tuo account. Devi avere almeno 16 anni."] },
      { h: "3. I tuoi contenuti", p: ["Tutto ciò che metti dietro le porticine (testi, link a foto o video, codici) resta tuo. Ci concedi solo il diritto di conservarlo e mostrarlo a chi apre il link.", "Non puoi pubblicare contenuti illegali, che violano diritti altrui, molesti, minacciosi o di spam. Possiamo rimuovere tali contenuti o account."] },
      { h: "4. Limiti", p: ["Il servizio ha limiti d’uso (ad esempio un numero massimo di calendari per account) per prevenire abusi. Possiamo modificarli senza preavviso."] },
      { h: "5. Disponibilità e responsabilità", p: ["Il servizio è fornito «così com’è», senza garanzie. Facciamo sforzi ragionevoli per mantenerlo disponibile, ma, nei limiti di legge, non rispondiamo di perdite dovute a interruzioni, perdita di dati o errori."] },
      { h: "6. Cessazione", p: ["Puoi eliminare il tuo account in qualsiasi momento scrivendo a {email}. Possiamo sospendere o chiudere account che violano questi termini."] },
      { h: "7. Modifiche e legge applicabile", p: ["Possiamo aggiornare questi termini; la versione corrente è pubblicata in questa pagina. Si applica la legge di {country}.", "Ultimo aggiornamento: {updated}."] },
    ],
  },
  privacy: {
    title: "Informativa sulla privacy",
    sections: [
      { h: "1. Titolare", p: ["{name}, {address}, email {email}."] },
      { h: "2. Quali dati trattiamo", p: ["Account: indirizzo email e password (conservata solo come hash crittografico), data di creazione.", "Contenuti: titolo del calendario, nomi di destinatario e mittente, testi, link e codici delle porticine, data di inizio e fuso orario.", "Dati tecnici: indirizzo IP, tipo di browser e pagine richieste, nei log del provider di hosting, per sicurezza e diagnostica."] },
      { h: "3. Finalità e base giuridica", p: ["Trattiamo i dati per fornire il servizio (esecuzione del contratto, art. 6.1.b GDPR) e per sicurezza e prevenzione degli abusi (legittimo interesse, art. 6.1.f GDPR). Non usiamo i tuoi dati per pubblicità e non li vendiamo."] },
      { h: "4. Cookie e archiviazione locale", p: ["Usiamo solo cookie necessari: la sessione di accesso e la lingua scelta. Il browser ricorda quali porticine hai aperto. Nessun cookie di tracciamento o analisi."] },
      { h: "5. Responsabili del trattamento", p: ["Supabase (database e autenticazione, server nell’UE) e Netlify (hosting). Entrambi trattano i dati per nostro conto in base a un accordo di trattamento.", "Se una porticina contiene un video YouTube o un’immagine ospitata altrove, quel contenuto viene caricato dal rispettivo provider all’apertura, secondo la sua politica."] },
      { h: "6. Conservazione", p: ["I dati dell’account e i calendari restano finché non elimini l’account. I log tecnici sono conservati brevemente dal provider di hosting."] },
      { h: "7. I tuoi diritti", p: ["Hai diritto di accesso, rettifica, cancellazione, limitazione, portabilità e opposizione, nonché di proporre reclamo a un’autorità di controllo. Scrivi a {email}.", "Ultimo aggiornamento: {updated}."] },
    ],
  },
  imprint: {
    title: "Note legali / Contatti",
    sections: [
      { h: "Gestore", p: ["{name}", "{address}"] },
      { h: "Sul progetto", p: ["Advently è un progetto realizzato e finanziato da Zelna (https://zelna.de), offerto gratuitamente."] },
      { h: "Contatti", p: ["Email: {email}"] },
      { h: "Risoluzione delle controversie", p: ["Piattaforma europea per la risoluzione online delle controversie: https://ec.europa.eu/consumers/odr. Non siamo tenuti né disposti a partecipare a procedure davanti a un organismo di risoluzione alternativa."] },
    ],
  },
};

const pl: Pack = {
  terms: {
    title: "Regulamin",
    sections: [
      { h: "1. Usługa", p: ["Advently to serwis internetowy do tworzenia cyfrowych kalendarzy adwentowych z 24 okienkami i dzielenia się nimi przez link. Usługę świadczy {name} („my”)."] },
      { h: "2. Twoje konto", p: ["Aby tworzyć kalendarze, potrzebujesz konta z adresem e-mail i hasłem. Odpowiadasz za swoje hasło i za wszystko, co dzieje się na Twoim koncie. Musisz mieć co najmniej 16 lat."] },
      { h: "3. Twoje treści", p: ["Wszystko, co umieszczasz za okienkami (teksty, linki do zdjęć lub filmów, kody), pozostaje Twoje. Udzielasz nam jedynie prawa do przechowywania tych treści i pokazywania ich osobom, które otworzą link.", "Nie wolno publikować treści niezgodnych z prawem, naruszających prawa innych, nękających, zawierających groźby lub spam. Możemy usunąć takie treści lub konta."] },
      { h: "4. Limity", p: ["Usługa ma limity użycia (np. maksymalną liczbę kalendarzy na konto), aby zapobiegać nadużyciom. Możemy je zmieniać bez uprzedzenia."] },
      { h: "5. Dostępność i odpowiedzialność", p: ["Usługa jest świadczona „tak, jak jest”, bez gwarancji. Dokładamy rozsądnych starań, aby była dostępna, ale w zakresie dozwolonym prawem nie odpowiadamy za straty spowodowane przerwami, utratą danych lub błędami."] },
      { h: "6. Zakończenie", p: ["Możesz w każdej chwili usunąć konto, pisząc na {email}. Możemy zawiesić lub zamknąć konta naruszające regulamin."] },
      { h: "7. Zmiany i prawo właściwe", p: ["Możemy aktualizować regulamin; aktualna wersja jest publikowana na tej stronie. Stosuje się prawo państwa: {country}.", "Ostatnia aktualizacja: {updated}."] },
    ],
  },
  privacy: {
    title: "Polityka prywatności",
    sections: [
      { h: "1. Administrator", p: ["{name}, {address}, e-mail {email}."] },
      { h: "2. Jakie dane przetwarzamy", p: ["Konto: adres e-mail i hasło (przechowywane wyłącznie jako skrót kryptograficzny), data utworzenia.", "Treści: tytuł kalendarza, imiona odbiorcy i nadawcy, teksty, linki i kody w okienkach, data startu i strefa czasowa.", "Dane techniczne: adres IP, typ przeglądarki i odwiedzane strony, w logach dostawcy hostingu, w celach bezpieczeństwa i diagnostyki."] },
      { h: "3. Cel i podstawa prawna", p: ["Przetwarzamy dane w celu świadczenia usługi (wykonanie umowy, art. 6 ust. 1 lit. b RODO) oraz dla bezpieczeństwa i zapobiegania nadużyciom (prawnie uzasadniony interes, art. 6 ust. 1 lit. f RODO). Nie wykorzystujemy danych do reklamy i nie sprzedajemy ich."] },
      { h: "4. Pliki cookie i pamięć lokalna", p: ["Używamy tylko niezbędnych plików cookie: sesji logowania i wybranego języka. Przeglądarka zapamiętuje otwarte okienka. Nie używamy cookies śledzących ani analitycznych."] },
      { h: "5. Podmioty przetwarzające", p: ["Supabase (baza danych i uwierzytelnianie, serwery w UE) oraz Netlify (hosting). Oba przetwarzają dane w naszym imieniu na podstawie umowy powierzenia.", "Jeśli okienko zawiera film z YouTube lub obraz hostowany gdzie indziej, treść ta jest ładowana od danego dostawcy przy otwarciu, zgodnie z jego polityką."] },
      { h: "6. Okres przechowywania", p: ["Dane konta i kalendarze są przechowywane do czasu usunięcia konta. Logi techniczne dostawca hostingu przechowuje przez krótki czas."] },
      { h: "7. Twoje prawa", p: ["Masz prawo dostępu, sprostowania, usunięcia, ograniczenia, przenoszenia danych i sprzeciwu oraz prawo wniesienia skargi do organu nadzorczego. Napisz na {email}.", "Ostatnia aktualizacja: {updated}."] },
    ],
  },
  imprint: {
    title: "Informacje prawne / Kontakt",
    sections: [
      { h: "Operator", p: ["{name}", "{address}"] },
      { h: "Kontakt", p: ["E-mail: {email}"] },
      { h: "Rozstrzyganie sporów", p: ["Europejska platforma internetowego rozstrzygania sporów: https://ec.europa.eu/consumers/odr. Nie jesteśmy zobowiązani ani gotowi do udziału w postępowaniu przed organem pozasądowego rozwiązywania sporów."] },
    ],
  },
};

export const LEGAL: Record<Locale, Pack> = { ro, en, de, fr, es, it, pl };
