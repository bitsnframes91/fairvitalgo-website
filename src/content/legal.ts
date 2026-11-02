import type { Locale } from '../i18n';
export type LegalPage = 'privacy' | 'terms' | 'impressum';
type Section = [string, string];
const privacy: Record<Locale, Section[]> = {
  de: [
    [
      'Verantwortlicher und Geltungsbereich',
      'Der App-Quelltext nennt Fairvital B.V., Eurode Park 1-39, 6461 KB Kerkrade, Niederlande, service@fairvital.com. Die Verantwortlichkeit für diese Website und alle Pflichtangaben müssen vor Veröffentlichung bestätigt werden. Website und App haben unterschiedliche Verarbeitungsvorgänge.',
    ],
    [
      'Diese statische Website',
      'Die Website bietet Informationen ohne Registrierung und ohne Analyse- oder Werbetracker. Sie speichert selbst keine Gesundheitsdaten und setzt keine Cookies oder lokalen Speicher für Tracking. Beim Aufruf erhält der Hostingserver technisch notwendige Verbindungsdaten, etwa IP-Adresse, Zeitpunkt und angefragte Datei. Hostinganbieter, Protokollumfang, Rechtsgrundlage und Löschfrist sind noch festzulegen. Externe Links öffnen eigenständige Dienste mit eigenen Datenschutzinformationen.',
    ],
    [
      'Kontaktaufnahme',
      'Bei einer E-Mail erhält der Empfänger deine Absenderadresse und den Nachrichteninhalt. Sende nur die zur Bearbeitung erforderlichen Angaben. Verantwortlichkeiten, Rechtsgrundlage und Aufbewahrung der Korrespondenz müssen bestätigt werden. Es gibt kein Kontaktformular auf dieser Website.',
    ],
    [
      'App-Konto und Profil',
      'Die App implementiert Registrierung, E-Mail-Bestätigung, Anmeldung und Passwortwiederherstellung über Lovable Cloud/Supabase. Profilangaben und App-Gesundheitszustand werden einem Konto zugeordnet. Für die App sind Konto- und Gesundheits-Einwilligungen getrennt vorgesehen. Die rechtliche Prüfung muss Vertragserfüllung nach Art. 6 Abs. 1 lit. b sowie Einwilligungen nach Art. 6 Abs. 1 lit. a und Art. 9 Abs. 2 lit. a DSGVO konkret zuordnen.',
    ],
    [
      'Ernährung, Gesundheit und Labor',
      'Die App verarbeitet abhängig von der Nutzung Körper- und Zielangaben, Mahlzeiten, Nährwertschätzungen, Fragebogenantworten sowie Laborwerte und hochgeladene Befunde. Der Quelltext speichert App-Gesundheitsdaten in einem kontobezogenen Datensatz. Tatsächliche Datenflüsse und erforderliche Speicherfristen müssen durch den Betreiber bestätigt werden.',
    ],
    [
      'Kamera, Sprache und KI',
      'Foto-, Sprach- und Laborfunktionen rufen serverseitige KI-Funktionen auf. Diese verwenden den Lovable AI Gateway. Fotos, Audio beziehungsweise Befundinhalte können je nach ausgewählter Funktion zur Auswertung übertragen werden. Die eingesetzten Modellanbieter, Auftragsverarbeiter, Verarbeitungsorte, Trainingsbedingungen und Aufbewahrungsfristen müssen bestätigt werden. Pauschale Zusagen zu ausschließlich deutscher Verarbeitung oder ausgeschlossenen Drittlandzugriffen werden hier nicht übernommen.',
    ],
    [
      'Apple Health und Health Connect',
      'Native Integrationen sind implementiert, eine öffentliche Store-Veröffentlichung ist nicht bestätigt. Verbindungen sind optional. Lesen und optionale Schreibfreigaben sind getrennt; Datenkategorien unterscheiden sich je Plattform. Die geprüften nativen Quellen sehen lokale Gesundheitsdienst-Daten und keinen automatischen Transfer dieser Messwerte an KI oder Server vor. Diese Aussage ist auf den geprüften Implementierungsstand begrenzt.',
    ],
    [
      'Empfänger und internationale Übermittlungen',
      'Der Quelltext verweist auf Lovable Cloud/Supabase und Lovable AI Gateway; E-Mail-Dienste und künftiges VPS-Hosting sind ebenfalls zu prüfen. Vor Freigabe sind vollständige Empfängerlisten, Auftragsverarbeitungsverträge, Unterauftragsverarbeiter, Verarbeitungsorte sowie gegebenenfalls Garantien für Drittlandübermittlungen nach Kapitel V DSGVO zu dokumentieren.',
    ],
    [
      'Aufbewahrung, Export und Löschung',
      'Der App-Export liefert eine JSON-Kopie des App-Gesundheitszustands, nicht sämtliche Betriebsdaten. Die bestätigte Kontolöschung entfernt die im Löschablauf beschriebenen Datensätze; Feedback wird anonymisiert. Backup-, Protokoll- und gesetzliche Aufbewahrungsfristen sind offen. Daten in Apple Health oder Health Connect werden durch die Kontolöschung nicht pauschal gelöscht.',
    ],
    [
      'Deine Rechte und Beschwerden',
      'Soweit die gesetzlichen Voraussetzungen erfüllt sind, bestehen Rechte auf Auskunft, Berichtigung, Löschung, Einschränkung, Datenübertragbarkeit und Widerspruch. Einwilligungen können für die Zukunft widerrufen werden. Beschwerden können an eine Datenschutzaufsichtsbehörde gerichtet werden. Zuständige Behörde, Kontaktverfahren und gegebenenfalls Datenschutzbeauftragter sind noch zu bestätigen.',
    ],
    [
      'Freigabe und Aktualisierungen',
      'Vor dem Produktionsstart müssen sämtliche offenen Angaben, Rechtsgrundlagen und Übersetzungen freigegeben werden. Das bestehende App-Datenschutzdokument ist eine Quelle für die Prüfung, kein Nachweis für erfüllte technische oder rechtliche Zusagen.',
    ],
  ],
  en: [
    [
      'Controller and scope',
      'The app source names Fairvital B.V., Eurode Park 1-39, 6461 KB Kerkrade, Netherlands, service@fairvital.com. Responsibility for this website and all mandatory details require confirmation before publication. Website and app processing must be considered separately.',
    ],
    [
      'This static website',
      'This website provides information without registration or analytics and advertising trackers. It does not collect health records or use cookies or local storage for tracking. The hosting server receives connection information such as IP address, time and requested file. Hosting provider, logging scope, legal basis and deletion period remain to be specified. External links lead to independent services with their own privacy information.',
    ],
    [
      'Contact',
      'Email recipients receive your sender address and message. Send only information needed to handle your request. Responsibilities, legal basis and correspondence retention require confirmation. This website has no contact form.',
    ],
    [
      'App account and profile',
      'The app implements registration, email verification, sign-in and password recovery using Lovable Cloud/Supabase. Profile information and app health state are associated with an account. Account acceptance and health consent are separate. Legal review must assign contract performance under GDPR Article 6(1)(b) and consent under Articles 6(1)(a) and 9(2)(a) to the actual purposes.',
    ],
    [
      'Nutrition, health and laboratory information',
      'Depending on use, the app processes body measurements, goals, meals, nutrient estimates, questionnaire answers, lab values and uploaded reports. The source stores app health information in an account-associated record. The operator must confirm actual data flows and required retention periods.',
    ],
    [
      'Camera, voice and AI',
      'Photo, voice and lab features call server-side AI functions using Lovable AI Gateway. Images, audio or report content may be transferred for the selected analysis. Model providers, processors, locations, training terms and retention need confirmation. This draft does not repeat blanket promises of German-only processing or no third-country access.',
    ],
    [
      'Apple Health and Health Connect',
      'Native integrations are implemented, but public store releases are not confirmed. Connections are optional. Reading and optional writing permissions are separate, and data categories differ by platform. The reviewed native sources keep health-service readings local and do not automatically transfer them to AI or servers. This statement is limited to the reviewed implementation.',
    ],
    [
      'Recipients and international transfers',
      'The source references Lovable Cloud/Supabase and Lovable AI Gateway. Email services and future VPS hosting also need review. Before approval, document recipients, processing agreements, subprocessors, locations and any GDPR Chapter V safeguards for international transfers.',
    ],
    [
      'Retention, export and deletion',
      'App export provides a JSON copy of app health state, not all operational data. Confirmed account deletion removes the records described in the deletion process and anonymises feedback. Backup, log and statutory retention periods remain open. Account deletion does not remove all Apple Health or Health Connect records.',
    ],
    [
      'Your rights and complaints',
      'Subject to applicable conditions, rights include access, correction, erasure, restriction, portability and objection. Consent can be withdrawn for future processing. Complaints may be lodged with a data protection supervisory authority. The relevant authority, request procedure and any data protection officer require confirmation.',
    ],
    [
      'Approval and updates',
      'All missing details, legal bases and translations must be approved before production launch. The existing app privacy text is a review source, not evidence that its technical or legal assurances have been met.',
    ],
  ],
  es: [
    [
      'Responsable y ámbito',
      'El código de la app indica Fairvital B.V., Eurode Park 1-39, 6461 KB Kerkrade, Países Bajos, service@fairvital.com. Antes de publicar deben confirmarse la responsabilidad sobre este sitio y todos los datos obligatorios. El sitio y la app requieren un análisis separado.',
    ],
    [
      'Este sitio estático',
      'El sitio ofrece información sin registro ni rastreadores de analítica o publicidad. No recoge historiales de salud ni usa cookies o almacenamiento local para seguimiento. El servidor recibe datos técnicos como dirección IP, hora y archivo solicitado. Quedan pendientes el proveedor, el alcance de los registros, la base jurídica y el plazo de eliminación. Los enlaces externos llevan a servicios con su propia información de privacidad.',
    ],
    [
      'Contacto',
      'El destinatario del correo recibe tu dirección y mensaje. Envía solo lo necesario para atender la consulta. Deben confirmarse las responsabilidades, la base jurídica y la conservación de la correspondencia. Este sitio no tiene formulario de contacto.',
    ],
    [
      'Cuenta y perfil de la app',
      'La app implementa registro, verificación del correo, inicio de sesión y recuperación de contraseña con Lovable Cloud/Supabase. El perfil y el estado de salud de la app se vinculan a una cuenta. La aceptación de la cuenta y el consentimiento de salud son independientes. La revisión legal debe asignar la ejecución contractual del artículo 6.1.b y los consentimientos de los artículos 6.1.a y 9.2.a del RGPD a sus fines reales.',
    ],
    [
      'Alimentación, salud y análisis',
      'Según el uso, la app trata medidas corporales, objetivos, comidas, estimaciones de nutrientes, respuestas a cuestionarios, valores de laboratorio e informes subidos. El código guarda los datos de salud de la app en un registro asociado a la cuenta. El responsable debe confirmar los flujos reales y los plazos necesarios.',
    ],
    [
      'Cámara, voz e IA',
      'Las funciones de foto, voz y laboratorio llaman a funciones de IA del servidor mediante Lovable AI Gateway. Las imágenes, el audio o el contenido de informes pueden transmitirse para el análisis elegido. Deben confirmarse proveedores, encargados, ubicaciones, condiciones de entrenamiento y conservación. Este borrador no repite promesas generales de tratamiento exclusivo en Alemania o ausencia de acceso desde terceros países.',
    ],
    [
      'Apple Health y Health Connect',
      'Las integraciones nativas están implementadas, pero no se han confirmado publicaciones públicas. Son opcionales. La lectura y la escritura opcional requieren permisos separados y las categorías varían por plataforma. Las fuentes nativas revisadas mantienen las mediciones del servicio de salud en el dispositivo y no las transmiten automáticamente a IA o servidores. Esta descripción se limita a la implementación revisada.',
    ],
    [
      'Destinatarios y transferencias internacionales',
      'El código hace referencia a Lovable Cloud/Supabase y Lovable AI Gateway. También deben revisarse los servicios de correo y el futuro VPS. Antes de aprobar se documentarán destinatarios, contratos de tratamiento, subencargados, ubicaciones y garantías del capítulo V del RGPD para posibles transferencias internacionales.',
    ],
    [
      'Conservación, exportación y eliminación',
      'La exportación ofrece una copia JSON del estado de salud de la app, no de todos los datos operativos. La eliminación confirmada borra los registros descritos en el procedimiento y anonimiza los comentarios. Los plazos de copias, registros y conservación legal siguen pendientes. Eliminar la cuenta no borra todos los registros de Apple Health o Health Connect.',
    ],
    [
      'Derechos y reclamaciones',
      'Cuando se cumplan los requisitos legales, existen derechos de acceso, rectificación, supresión, limitación, portabilidad y oposición. Puedes retirar el consentimiento para el futuro y presentar una reclamación ante una autoridad de protección de datos. Deben confirmarse la autoridad correspondiente, el procedimiento de solicitudes y, en su caso, el delegado de protección de datos.',
    ],
    [
      'Aprobación y cambios',
      'Antes del lanzamiento deben aprobarse los datos pendientes, las bases jurídicas y las traducciones. El texto de privacidad de la app es una fuente para revisión, no una prueba del cumplimiento de sus garantías técnicas o jurídicas.',
    ],
  ],
};
const terms: Record<Locale, Section[]> = {
  de: [
    [
      'Anbieter und Geltung',
      'Der App-Quelltext nennt Fairvital B.V. als Anbieter. Die Geltung für die Website, die Vertragsfassung und die rechtliche Freigabe sind noch zu bestätigen. Dieser Entwurf begründet keine neuen Vertragsbedingungen.',
    ],
    [
      'Zweck und Grenzen',
      'FairVital Go unterstützt die Organisation persönlicher Ernährungs- und Gesundheitsinformationen. Inhalte und KI-Ausgaben sind keine Diagnose oder Behandlung und ersetzen keine Beratung durch Fachpersonal. Bei medizinischen Fragen wende dich an qualifiziertes Personal; in Notfällen an den örtlichen Notruf.',
    ],
    [
      'Konto und verantwortliche Nutzung',
      'Personalisierte App-Funktionen verwenden ein Konto. Schütze deine Zugangsdaten, prüfe Eingaben und KI-Ergebnisse und lade nur Informationen hoch, die du verwenden darfst. Nutzungsberechtigung, Altersgrenzen und konkrete Pflichten bedürfen der Freigabe.',
    ],
    [
      'Dienste, Integrationen und Verfügbarkeit',
      'Optionale Gesundheitsverbindungen benötigen gesonderte Freigaben und passende native Plattformen. Store-Verfügbarkeit ist unbestätigt. Externe Dienste und der Fairvital-Shop haben eigene Bedingungen. Es werden keine lückenlose Verfügbarkeit oder identischen Funktionen auf allen Plattformen zugesagt.',
    ],
    [
      'Preise, Vertragslaufzeit und Beendigung',
      'Es werden hier keine Preise, Abonnements oder Kündigungsfristen erfunden. Der Betreiber muss bestätigen, ob solche Regelungen erforderlich sind. Der verifizierte Löschablauf ist auf der Seite „Konto löschen“ beschrieben.',
    ],
    [
      'Haftung, Rechte und Änderungen',
      'Urheberrechte, zulässige Nutzung, Haftungsregelungen, Änderungen, anwendbares Recht und gegebenenfalls Verbraucherschutzinformationen müssen anhand der bestehenden App-Bedingungen rechtlich geprüft und freigegeben werden. Dieser Entwurf enthält keinen pauschalen Haftungsausschluss.',
    ],
  ],
  en: [
    [
      'Provider and scope',
      'The app source names Fairvital B.V. as provider. Website applicability, contract version and legal approval still need confirmation. This draft does not establish new contractual terms.',
    ],
    [
      'Purpose and limits',
      'FairVital Go helps organise personal nutrition and health information. Content and AI output are not diagnosis or treatment and do not replace professional care. Consult qualified professionals for medical questions and local emergency services in emergencies.',
    ],
    [
      'Account and responsible use',
      'Personalised app features use an account. Protect credentials, review inputs and AI results, and upload only information you are entitled to use. Eligibility, age limits and specific obligations require approval.',
    ],
    [
      'Services, integrations and availability',
      'Optional health connections require separate permissions and compatible native platforms. Store availability is unconfirmed. External services and the Fairvital shop have their own terms. Uninterrupted availability or identical features across platforms are not promised.',
    ],
    [
      'Pricing, duration and termination',
      'No prices, subscriptions or cancellation periods are invented here. The operator must confirm whether such provisions are needed. The verified deletion flow is described on “Delete account”.',
    ],
    [
      'Liability, rights and changes',
      'Copyright, permitted use, liability, changes, governing law and any consumer information require legal review against the existing app terms and approval. This draft contains no blanket exclusion of liability.',
    ],
  ],
  es: [
    [
      'Proveedor y ámbito',
      'El código de la app indica Fairvital B.V. como proveedor. Deben confirmarse la aplicación al sitio, la versión contractual y su aprobación legal. Este borrador no establece nuevas condiciones contractuales.',
    ],
    [
      'Finalidad y límites',
      'FairVital Go ayuda a organizar información personal de alimentación y salud. El contenido y los resultados de IA no son diagnóstico ni tratamiento y no sustituyen la atención profesional. Consulta a profesionales cualificados y, en una urgencia, al servicio local de emergencias.',
    ],
    [
      'Cuenta y uso responsable',
      'Las funciones personalizadas usan una cuenta. Protege tus credenciales, revisa los datos y los resultados de IA y sube solo información que tengas derecho a utilizar. Deben aprobarse los requisitos de acceso, límites de edad y obligaciones concretas.',
    ],
    [
      'Servicios, integraciones y disponibilidad',
      'Las conexiones opcionales necesitan permisos separados y plataformas nativas compatibles. La disponibilidad en tiendas no está confirmada. Los servicios externos y la tienda Fairvital tienen condiciones propias. No se promete disponibilidad ininterrumpida ni funciones idénticas en todas las plataformas.',
    ],
    [
      'Precios, duración y finalización',
      'Aquí no se inventan precios, suscripciones ni plazos de cancelación. El responsable debe confirmar si se necesitan estas disposiciones. El proceso verificado se describe en «Eliminar cuenta».',
    ],
    [
      'Responsabilidad, derechos y cambios',
      'La propiedad intelectual, el uso permitido, la responsabilidad, los cambios, la legislación aplicable y la información al consumidor requieren revisión de las condiciones existentes y aprobación legal. Este borrador no incluye una exclusión general de responsabilidad.',
    ],
  ],
};
export function legalSections(locale: Locale, page: LegalPage): Section[] {
  if (page === 'privacy') return privacy[locale];
  if (page === 'terms') return terms[locale];
  const imprint: Record<Locale, Section[]> = {
    de: [
      [
        'Betreiberangaben aus der App',
        'Fairvital B.V. · Eurode Park 1-39 · 6461 KB Kerkrade · Niederlande. Rechtsform: Besloten vennootschap. Vertretungsberechtigter Gesellschafter laut App: Manju B.V. Register laut App: Kamer van Koophandel Zuid-Limburg, Nummer 14087142.',
      ],
      [
        'Kontakt aus dem App-Impressum',
        'info@fairvital.com · Telefon +49 2234 2190482. Die App nennt service@fairvital.com für Kundenservice und Datenschutz.',
      ],
      [
        'Vor Veröffentlichung zu bestätigen',
        'Betreiber dieser Website, aktuelle Registerdaten, Vertretungsbefugnis, gegebenenfalls Umsatzsteuer-ID und weitere einschlägige Pflichtangaben. Die App übernimmt Shop-Rechtstexte, die nicht ungeprüft für diese Website gelten. Der dortige Verweis auf die frühere EU-OS-Plattform wird nicht übernommen.',
      ],
    ],
    en: [
      [
        'Operator details from the app',
        'Fairvital B.V. · Eurode Park 1-39 · 6461 KB Kerkrade · Netherlands. Legal form: Besloten vennootschap. The app names Manju B.V. as authorised partner and Kamer van Koophandel Zuid-Limburg, number 14087142, as registry.',
      ],
      [
        'Contact from the app legal notice',
        'info@fairvital.com · Phone +49 2234 2190482. The app lists service@fairvital.com for customer service and privacy.',
      ],
      [
        'Confirm before publication',
        'Website operator, current registration, representative authority, applicable VAT identification and other mandatory disclosures. The app uses shop legal text that cannot be assumed applicable to this website. Its reference to the former EU dispute platform is not reproduced.',
      ],
    ],
    es: [
      [
        'Datos del responsable según la app',
        'Fairvital B.V. · Eurode Park 1-39 · 6461 KB Kerkrade · Países Bajos. Forma jurídica: Besloten vennootschap. La app indica Manju B.V. como socio autorizado y Kamer van Koophandel Zuid-Limburg, número 14087142, como registro.',
      ],
      [
        'Contacto del aviso legal de la app',
        'info@fairvital.com · Teléfono +49 2234 2190482. La app indica service@fairvital.com para atención y privacidad.',
      ],
      [
        'Confirmar antes de publicar',
        'Responsable del sitio, registro actual, representación, identificación de IVA aplicable y demás datos obligatorios. La app utiliza textos de la tienda cuya aplicación a este sitio no debe darse por supuesta. No se reproduce su referencia a la antigua plataforma europea de resolución de litigios.',
      ],
    ],
  };
  return imprint[locale];
}
