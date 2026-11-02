export const locales = ['de', 'en', 'es'] as const;
export type Locale = (typeof locales)[number];
export const pages = ['', 'support', 'privacy', 'terms', 'impressum', 'account-deletion'] as const;
export type Page = (typeof pages)[number];
export const href = (locale: Locale, page = '') =>
  `${locale === 'de' ? '/' : `/${locale}/`}${page ? `${page}/` : ''}`;
const de = {
  nav: ['Funktionen', 'So funktioniert’s', 'Datenschutz', 'Support', 'FAQ'],
  pageNames: [
    'Startseite',
    'Support',
    'Datenschutz',
    'Nutzungsbedingungen',
    'Impressum',
    'Konto löschen',
  ],
  descriptions: [
    'Entdecke FairVital Go: Ernährung, persönliche Gesundheitsinformationen und Fortschritte an einem Ort. Mit transparenten Informationen zu Funktionen und Verfügbarkeit.',
    'Hilfe zu deinem FairVital Go Konto, Ernährung, Datenexport und optionalen Gesundheitsverbindungen.',
    'Informationen zum Datenschutz der Website und der FairVital Go App. Entwurf zur rechtlichen Prüfung.',
    'Nutzungsbedingungen für FairVital Go. Entwurf zur rechtlichen Prüfung.',
    'Angaben zum Betreiber von FairVital Go. Entwurf zur Freigabe.',
    'So löschst du dein FairVital Go Konto oder fragst die Löschung ohne installierte App an.',
  ],
  skip: 'Zum Inhalt',
  menu: 'Menü',
  close: 'Menü schließen',
  language: 'Sprache',
  download: 'App entdecken',
  openApp: 'Web-App öffnen',
  eyebrow: 'Dein Alltag. Ein besserer Überblick.',
  hero: ['Deine Gesundheit.', 'Dein Überblick.'],
  intro:
    'Ernährung, persönliche Gesundheitsdaten und hilfreiche Einblicke – übersichtlich an einem Ort.',
  explore: 'Funktionen entdecken',
  reassurance: 'Optionale Verbindungen. Bewusste Entscheidungen.',
  stores: ['App Store', 'Google Play'],
  unavailable: 'Noch nicht öffentlich verfügbar',
  webAvailable: 'Schon jetzt im Browser entdecken',
  artwork: 'Originale FairVital Go Markenillustration · kein App-Screenshot',
  ribbon: ['Ernährung im Blick', 'Dein persönlicher Alltag', 'Fortschritte verstehen'],
  featureKicker: 'Weniger verstreut. Mehr Überblick.',
  featureTitle: 'Ein Ort für das, was dir wichtig ist.',
  featureIntro:
    'Entdecke die Funktionen der veröffentlichten Web-App. Die Verfügbarkeit in nativen Apps wird separat bestätigt.',
  features: [
    [
      'Ernährung',
      'Mahlzeiten festhalten. Zusammenhänge entdecken.',
      'Erfasse Mahlzeiten, sieh Nährwertschätzungen und ergänze Einträge per Foto oder Sprache. KI-Schätzungen können ungenau sein.',
    ],
    [
      'Gesundheit',
      'Deine Angaben, gut geordnet.',
      'Körperdaten, persönliche Ziele und Angaben zu deinem Alltag bilden deine individuelle Übersicht.',
    ],
    [
      'Labor',
      'Befunde übersichtlicher erfassen.',
      'Lade Laborberichte als PDF oder Foto hoch und prüfe die erfassten Werte. Die KI-gestützte Aufbereitung ersetzt keine ärztliche Beurteilung.',
    ],
    [
      'Persönlicher Plan',
      'Orientierung für deinen Alltag.',
      'Erhalte auf Grundlage deiner Angaben und Befunde persönliche Hinweise. Besprich gesundheitliche Entscheidungen mit Fachpersonal.',
    ],
    [
      'Trends',
      'Veränderungen über Zeit sehen.',
      'Betrachte deine gespeicherten Angaben und Fortschritte im Verlauf. Fehlende Messwerte bleiben fehlende Messwerte.',
    ],
    [
      'Deine Daten',
      'Dein Konto. Deine Entscheidungen.',
      'Lade deine App-Daten herunter, verwalte deine Einwilligung und veranlasse die Löschung deines Kontos.',
    ],
  ],
  howKicker: 'Dein Einstieg',
  howTitle: 'In deinem Tempo. Schritt für Schritt.',
  steps: [
    [
      'FairVital Go öffnen',
      'Nutze die Web-App. Store-Links folgen nach bestätigter Veröffentlichung.',
    ],
    [
      'Dein Profil anlegen',
      'Erstelle dein Konto und ergänze die Angaben, die du verwenden möchtest.',
    ],
    [
      'Deinen Alltag begleiten',
      'Halte Mahlzeiten und Informationen fest und betrachte deinen Verlauf.',
    ],
  ],
  integrationKicker: 'Optional verbunden',
  integrationTitle: 'Deine Gesundheitsdaten. Deine Freigabe.',
  integrationIntro:
    'Apple Health und Health Connect sind in den jeweiligen nativen Entwicklungszweigen umgesetzt. Eine öffentliche Store-Veröffentlichung ist noch nicht bestätigt. Im Browser stehen diese Verbindungen nicht zur Verfügung.',
  coming: 'Native Veröffentlichung ausstehend',
  integrationCards: [
    [
      'Apple Health',
      'Für iOS entwickelt. Die Verbindung wird erst nach deiner bewussten Auswahl und den Systemfreigaben eingerichtet.',
    ],
    [
      'Health Connect',
      'Für Android entwickelt. Die Verfügbarkeit hängt auch von Gerät, Android-Version und Health Connect ab.',
    ],
  ],
  permissions: [
    'Verbindung ist freiwillig',
    'Freigaben je unterstützter Datenkategorie',
    'Berechtigungen im Betriebssystem verwalten',
    'Verbindung in der App trennen',
  ],
  integrationNote:
    'Die Implementierungen unterscheiden Lesen und Schreiben. Gewicht, Wasser und Nahrungsenergie sind optionale Exporte, keine Importe. Beim Trennen bleiben vorhandene Daten im Gesundheitsdienst erhalten.',
  privacyKicker: 'Vertrauen braucht Klarheit',
  privacyTitle: 'Du entscheidest, was du teilst.',
  privacyText:
    'Verwalte deine Einwilligung im Profil, lade eine Kopie deiner App-Daten herunter oder lösche dein Konto. Diese Website verwendet keine Analyse- oder Werbetracker.',
  privacyLink: 'Datenschutz ansehen',
  privacyItems: [
    'Berechtigungen bewusst erteilen',
    'App-Daten herunterladen',
    'Konto mit Bestätigung löschen',
  ],
  faqTitle: 'Gut zu wissen.',
  faqIntro: 'Die wichtigsten Antworten für deinen Einstieg.',
  allHelp: 'Zum Support-Center',
  ctaTitle: 'Mehr Überblick beginnt mit dir.',
  ctaText:
    'Entdecke FairVital Go im Browser. Native Downloads folgen nach bestätigter Veröffentlichung.',
  footerText: 'Dein Begleiter für Ernährung und persönliche Gesundheitsinformationen.',
  footerProduct: 'Entdecken',
  footerLegal: 'Informationen',
  rights: 'Alle Rechte vorbehalten.',
  supportTitle: 'Wie können wir dir helfen?',
  supportIntro: 'Klare Antworten rund um FairVital Go – ohne Anmeldung.',
  search: 'Hilfe durchsuchen',
  searchPlaceholder: 'Zum Beispiel: Passwort, Foto, Daten …',
  clear: 'Suche zurücksetzen',
  empty: 'Keine passenden Antworten. Versuche einen anderen Suchbegriff oder kontaktiere uns.',
  result: 'Antworten gefunden',
  contactTitle: 'Persönliche Hilfe',
  contactText:
    'Schreibe an den im App-Support genannten Kundenservice. Beschreibe dein Problem und nenne Gerät und App-Version. Sende keine Passwörter, Bestätigungscodes oder Gesundheitsbefunde.',
  contactAction: 'E-Mail an den Support',
  contactMissing: 'Ein Kontaktkanal ist noch nicht bestätigt. Die Veröffentlichung ist gesperrt.',
  draft: 'Entwurf · rechtliche Freigabe ausstehend',
  draftText:
    'Diese Seite ist zur Prüfung vorbereitet und noch keine abschließend freigegebene rechtliche Erklärung. Der Produktionsstart ist bis zur Freigabe gesperrt.',
  deletionIntro:
    'Eine Deinstallation löscht dein Konto nicht. Du kannst die Löschung in der App bestätigen oder auch ohne installierte App den Support kontaktieren.',
  deletionSections: [
    [
      'In der App löschen',
      'Öffne Profil → Konto & Sicherheit → Konto löschen (alternativ Profil → Meine Daten → Konto löschen). Bestätige die Anfrage. Gib den sechsstelligen Code aus der E-Mail deines Kontos ein und wähle „Konto endgültig löschen“. Bei einer unvollständigen Löschung kannst du den bestätigten Vorgang erneut ausführen.',
    ],
    [
      'Ohne installierte App',
      'Schreibe von deiner registrierten E-Mail-Adresse an den unten genannten Support und bitte um Kontolöschung. Der Kanal ist im App-Quelltext hinterlegt; die Bearbeitung externer Löschanfragen und das Verfahren zur Identitätsprüfung müssen vom Betreiber noch bestätigt werden. Sende keinen Ausweis oder Befund unaufgefordert.',
    ],
    [
      'Welche Daten der App-Code entfernt',
      'Der bestätigte Vorgang entfernt den Gesundheitsdatensatz mit Mahlzeiten und Plan, KI-Nutzungszähler, Gesundheits-Einwilligungen, Löschcodes und das Authentifizierungskonto. Feedback wird durch Entfernen der Nutzerzuordnung anonymisiert.',
    ],
    [
      'Gesundheitsdienste und Aufbewahrung',
      'Das Trennen oder Löschen des App-Kontos entfernt keine bereits in Apple Health oder Health Connect gespeicherten Datensätze. Verwalte diese im jeweiligen Dienst. Fristen für Sicherungskopien, Protokolle und gesetzliche Aufbewahrung sind noch vom Betreiber zu bestätigen; es wird keine sofortige vollständige Löschung aller Systeme zugesagt.',
    ],
  ],
  deletionSubject: 'Anfrage zur Kontolöschung – FairVital Go',
  deletionPending:
    'Vor Veröffentlichung erforderlich: Bestätigung des externen Löschverfahrens und seiner Bearbeitung.',
  notFound: 'Diese Seite gibt es nicht.',
  backHome: 'Zur Startseite',
  updated: 'Prüfstand: 2. November 2026',
  wellness:
    'FairVital Go dient der Information und dem Wohlbefinden. Die App ersetzt keine medizinische Beratung, Diagnose oder Behandlung.',
};
type Copy = { [K in keyof typeof de]: (typeof de)[K] };
const en: Copy = {
  nav: ['Features', 'How it works', 'Privacy', 'Support', 'FAQ'],
  pageNames: ['Home', 'Support', 'Privacy', 'Terms of use', 'Legal notice', 'Delete account'],
  descriptions: [
    'Discover FairVital Go: nutrition, personal health information and progress in one place. Clear information about features and availability.',
    'Help with your FairVital Go account, nutrition, data exports and optional health connections.',
    'Privacy information for this website and the FairVital Go app. Draft for legal review.',
    'Terms of use for FairVital Go. Draft for legal review.',
    'Operator details for FairVital Go. Pending approval.',
    'How to delete your FairVital Go account or request deletion without the app installed.',
  ],
  skip: 'Skip to content',
  menu: 'Menu',
  close: 'Close menu',
  language: 'Language',
  download: 'Discover the app',
  openApp: 'Open web app',
  eyebrow: 'Your everyday life. A clearer picture.',
  hero: ['Your health.', 'Your overview.'],
  intro:
    'Nutrition, personal health information and helpful insights – brought together in one clear view.',
  explore: 'Explore features',
  reassurance: 'Optional connections. Informed choices.',
  stores: ['App Store', 'Google Play'],
  unavailable: 'Not publicly available yet',
  webAvailable: 'Explore it in your browser today',
  artwork: 'Original FairVital Go brand illustration · not an app screenshot',
  ribbon: ['Nutrition at a glance', 'Your everyday life', 'Understand your progress'],
  featureKicker: 'Less scattered. More connected.',
  featureTitle: 'One place for what matters to you.',
  featureIntro:
    'Explore the features of the released web app. Availability in native apps is confirmed separately.',
  features: [
    [
      'Nutrition',
      'Record meals. Discover patterns.',
      'Log meals, view estimated nutrients and add entries with a photo or your voice. AI estimates can be inaccurate.',
    ],
    [
      'Health',
      'Your information, clearly organised.',
      'Body measurements, personal goals and information about your daily life come together in your overview.',
    ],
    [
      'Lab results',
      'Make reports easier to navigate.',
      'Upload lab reports as PDFs or photos and check the extracted values. AI-assisted organisation does not replace a medical assessment.',
    ],
    [
      'Personal plan',
      'Guidance for your daily life.',
      'Explore suggestions based on your information and reports. Discuss health decisions with a qualified professional.',
    ],
    [
      'Trends',
      'See changes over time.',
      'Review your saved information and progress over time. Missing measurements are never filled in as facts.',
    ],
    [
      'Your data',
      'Your account. Your choices.',
      'Download your app data, manage your consent and request account deletion.',
    ],
  ],
  howKicker: 'Getting started',
  howTitle: 'At your pace. Step by step.',
  steps: [
    ['Open FairVital Go', 'Use the web app. Store links will follow a confirmed public release.'],
    ['Create your profile', 'Create an account and add the information you choose to use.'],
    [
      'Follow your everyday progress',
      'Record meals and information, then explore changes over time.',
    ],
  ],
  integrationKicker: 'Connected by choice',
  integrationTitle: 'Your health information. Your permission.',
  integrationIntro:
    'Apple Health and Health Connect are implemented in their respective native development branches. A public store release has not been confirmed. These connections are unavailable in the browser.',
  coming: 'Native release pending',
  integrationCards: [
    [
      'Apple Health',
      'Developed for iOS. Connection begins only after you choose to connect and grant system permissions.',
    ],
    [
      'Health Connect',
      'Developed for Android. Availability also depends on your device, Android version and Health Connect.',
    ],
  ],
  permissions: [
    'Connecting is optional',
    'Permissions for each supported data category',
    'Manage permissions in your operating system',
    'Disconnect in the app',
  ],
  integrationNote:
    'The implementations distinguish reading from writing. Weight, water and dietary energy are optional exports, never imports. Disconnecting keeps existing records in the health service.',
  privacyKicker: 'Trust starts with clarity',
  privacyTitle: 'You choose what you share.',
  privacyText:
    'Manage consent in your profile, download a copy of your app data or delete your account. This website uses no analytics or advertising trackers.',
  privacyLink: 'Read privacy information',
  privacyItems: [
    'Grant permissions deliberately',
    'Download your app data',
    'Confirm account deletion',
  ],
  faqTitle: 'Good to know.',
  faqIntro: 'The essentials to help you get started.',
  allHelp: 'Visit the support centre',
  ctaTitle: 'A clearer picture starts with you.',
  ctaText:
    'Discover FairVital Go in your browser. Native downloads will follow a confirmed release.',
  footerText: 'Your companion for nutrition and personal health information.',
  footerProduct: 'Explore',
  footerLegal: 'Information',
  rights: 'All rights reserved.',
  supportTitle: 'How can we help?',
  supportIntro: 'Clear answers about FairVital Go – no sign-in needed.',
  search: 'Search help',
  searchPlaceholder: 'Try: password, photo, data …',
  clear: 'Clear search',
  empty: 'No matching answers. Try another search term or contact us.',
  result: 'answers found',
  contactTitle: 'Personal support',
  contactText:
    'Contact the customer service address listed in the app. Describe the issue and include your device and app version. Never send passwords, verification codes or health reports.',
  contactAction: 'Email support',
  contactMissing: 'A contact channel has not been confirmed. Publication is blocked.',
  draft: 'Draft · legal approval pending',
  draftText:
    'This page is prepared for review and is not a final approved legal notice. Production launch is blocked until approval.',
  deletionIntro:
    'Uninstalling does not delete your account. Confirm deletion in the app or contact support without the app installed.',
  deletionSections: [
    [
      'Delete in the app',
      'Open Profile → Account & security → Delete account (or Profile → My data → Delete account). Confirm the request. Enter the six-digit code sent to your account email and select “Permanently delete account”. If deletion is incomplete, you can retry the confirmed operation.',
    ],
    [
      'Without the app installed',
      'Email the support address below from your registered email address and request account deletion. This channel is listed in the app source; handling of external deletion requests and identity verification still require operator confirmation. Do not send identification documents or health reports unless requested.',
    ],
    [
      'What the app code removes',
      'The confirmed process removes the health data record including meals and plan, AI usage counters, health consents, deletion challenges and the authentication account. Feedback is anonymised by removing its user association.',
    ],
    [
      'Health services and retention',
      'Disconnecting or deleting an app account does not remove records already saved in Apple Health or Health Connect. Manage those in the relevant service. Backup, log and statutory retention periods still require operator confirmation; immediate complete deletion across all systems is not promised.',
    ],
  ],
  deletionSubject: 'Account deletion request – FairVital Go',
  deletionPending:
    'Required before publication: confirmation of the external deletion process and its handling.',
  notFound: 'This page could not be found.',
  backHome: 'Back to home',
  updated: 'Reviewed: 2 November 2026',
  wellness:
    'FairVital Go supports information and wellbeing. It does not replace professional medical advice, diagnosis or treatment.',
};
const es: Copy = {
  nav: ['Funciones', 'Cómo funciona', 'Privacidad', 'Ayuda', 'Preguntas'],
  pageNames: [
    'Inicio',
    'Ayuda',
    'Privacidad',
    'Condiciones de uso',
    'Aviso legal',
    'Eliminar cuenta',
  ],
  descriptions: [
    'Descubre FairVital Go: alimentación, información personal de salud y evolución en un solo lugar. Información clara sobre funciones y disponibilidad.',
    'Ayuda con tu cuenta de FairVital Go, alimentación, exportación de datos y conexiones de salud opcionales.',
    'Información de privacidad del sitio web y de la aplicación FairVital Go. Borrador para revisión legal.',
    'Condiciones de uso de FairVital Go. Borrador para revisión legal.',
    'Datos del responsable de FairVital Go. Pendiente de aprobación.',
    'Cómo eliminar tu cuenta de FairVital Go o solicitar su eliminación sin tener instalada la aplicación.',
  ],
  skip: 'Ir al contenido',
  menu: 'Menú',
  close: 'Cerrar menú',
  language: 'Idioma',
  download: 'Descubre la app',
  openApp: 'Abrir la app web',
  eyebrow: 'Tu día a día. Una visión más clara.',
  hero: ['Tu salud.', 'Tu visión de conjunto.'],
  intro:
    'Alimentación, información personal de salud e ideas útiles, reunidas de forma clara en un solo lugar.',
  explore: 'Explorar funciones',
  reassurance: 'Conexiones opcionales. Decisiones conscientes.',
  stores: ['App Store', 'Google Play'],
  unavailable: 'Aún no disponible públicamente',
  webAvailable: 'Descúbrela ya en tu navegador',
  artwork: 'Ilustración original de FairVital Go · no es una captura de la app',
  ribbon: ['Tu alimentación a la vista', 'Tu día a día', 'Comprende tu evolución'],
  featureKicker: 'Menos dispersión. Más claridad.',
  featureTitle: 'Un lugar para lo que te importa.',
  featureIntro:
    'Descubre las funciones de la app web publicada. La disponibilidad en las apps nativas se confirma por separado.',
  features: [
    [
      'Alimentación',
      'Registra comidas. Descubre relaciones.',
      'Registra comidas, consulta estimaciones de nutrientes y añade entradas con fotos o con tu voz. Las estimaciones de IA pueden ser inexactas.',
    ],
    [
      'Salud',
      'Tu información, bien organizada.',
      'Tus medidas corporales, objetivos personales e información cotidiana forman tu resumen individual.',
    ],
    [
      'Análisis clínicos',
      'Organiza mejor tus informes.',
      'Sube informes en PDF o fotos y revisa los valores extraídos. La organización con IA no sustituye una valoración médica.',
    ],
    [
      'Plan personal',
      'Orientación para tu día a día.',
      'Consulta sugerencias basadas en tus datos e informes. Habla con profesionales cualificados antes de tomar decisiones de salud.',
    ],
    [
      'Tendencias',
      'Observa los cambios con el tiempo.',
      'Consulta la evolución de tus datos y avances guardados. Los valores que faltan no se presentan como mediciones reales.',
    ],
    [
      'Tus datos',
      'Tu cuenta. Tus decisiones.',
      'Descarga los datos de la app, gestiona tu consentimiento y solicita la eliminación de tu cuenta.',
    ],
  ],
  howKicker: 'Primeros pasos',
  howTitle: 'A tu ritmo. Paso a paso.',
  steps: [
    [
      'Abre FairVital Go',
      'Utiliza la app web. Los enlaces a las tiendas llegarán tras confirmar su publicación.',
    ],
    ['Crea tu perfil', 'Crea una cuenta y añade la información que quieras utilizar.'],
    ['Acompaña tu día a día', 'Registra comidas e información y consulta tu evolución.'],
  ],
  integrationKicker: 'Conecta si tú quieres',
  integrationTitle: 'Tus datos de salud. Tu permiso.',
  integrationIntro:
    'Apple Health y Health Connect están implementados en sus respectivas ramas de desarrollo nativo. Aún no se ha confirmado una publicación en las tiendas. Estas conexiones no están disponibles en el navegador.',
  coming: 'Publicación nativa pendiente',
  integrationCards: [
    [
      'Apple Health',
      'Desarrollado para iOS. La conexión solo se inicia cuando tú la eliges y concedes los permisos del sistema.',
    ],
    [
      'Health Connect',
      'Desarrollado para Android. La disponibilidad también depende del dispositivo, la versión de Android y Health Connect.',
    ],
  ],
  permissions: [
    'La conexión es opcional',
    'Permisos por categoría de datos compatible',
    'Gestiona permisos en el sistema operativo',
    'Desconecta desde la app',
  ],
  integrationNote:
    'Las implementaciones distinguen lectura y escritura. Peso, agua y energía alimentaria son exportaciones opcionales, nunca importaciones. Al desconectar, los registros del servicio de salud se conservan.',
  privacyKicker: 'La confianza empieza por la claridad',
  privacyTitle: 'Tú eliges lo que compartes.',
  privacyText:
    'Gestiona el consentimiento en tu perfil, descarga una copia de los datos de la app o elimina tu cuenta. Este sitio no utiliza rastreadores publicitarios ni de analítica.',
  privacyLink: 'Consultar la privacidad',
  privacyItems: [
    'Concede permisos de forma consciente',
    'Descarga los datos de la app',
    'Confirma la eliminación de tu cuenta',
  ],
  faqTitle: 'Conviene saberlo.',
  faqIntro: 'Lo esencial para empezar.',
  allHelp: 'Ir al centro de ayuda',
  ctaTitle: 'Una visión más clara empieza contigo.',
  ctaText:
    'Descubre FairVital Go en tu navegador. Las descargas nativas llegarán tras confirmar su publicación.',
  footerText: 'Tu compañero para la alimentación y la información personal de salud.',
  footerProduct: 'Descubrir',
  footerLegal: 'Información',
  rights: 'Todos los derechos reservados.',
  supportTitle: '¿Cómo podemos ayudarte?',
  supportIntro: 'Respuestas claras sobre FairVital Go, sin iniciar sesión.',
  search: 'Buscar ayuda',
  searchPlaceholder: 'Por ejemplo: contraseña, foto, datos …',
  clear: 'Borrar búsqueda',
  empty: 'No hay respuestas que coincidan. Prueba otra búsqueda o contacta con nosotros.',
  result: 'respuestas encontradas',
  contactTitle: 'Ayuda personal',
  contactText:
    'Escribe al servicio de atención indicado en la app. Describe el problema e incluye el dispositivo y la versión de la app. No envíes contraseñas, códigos de verificación ni informes de salud.',
  contactAction: 'Escribir al servicio de ayuda',
  contactMissing:
    'Todavía no se ha confirmado un canal de contacto. La publicación está bloqueada.',
  draft: 'Borrador · pendiente de aprobación legal',
  draftText:
    'Esta página está preparada para su revisión y no constituye un texto legal definitivo aprobado. La publicación en producción está bloqueada hasta su aprobación.',
  deletionIntro:
    'Desinstalar la app no elimina tu cuenta. Confirma la eliminación en la app o contacta con ayuda sin tenerla instalada.',
  deletionSections: [
    [
      'Eliminar desde la app',
      'Abre Perfil → Cuenta y seguridad → Eliminar cuenta (o Perfil → Mis datos → Eliminar cuenta). Confirma la solicitud. Introduce el código de seis cifras enviado al correo de tu cuenta y selecciona «Eliminar cuenta definitivamente». Si el proceso queda incompleto, puedes reintentar la operación ya confirmada.',
    ],
    [
      'Sin tener instalada la app',
      'Escribe al servicio de ayuda indicado abajo desde tu correo registrado y solicita la eliminación de tu cuenta. El canal figura en el código de la app; el responsable aún debe confirmar la gestión de solicitudes externas y la verificación de identidad. No envíes documentos de identidad ni informes médicos sin que te los soliciten.',
    ],
    [
      'Qué elimina el código de la app',
      'El proceso confirmado elimina el registro de salud, incluidas comidas y plan, los contadores de uso de IA, los consentimientos de salud, los códigos de eliminación y la cuenta de autenticación. Los comentarios se anonimizan eliminando su asociación con el usuario.',
    ],
    [
      'Servicios de salud y conservación',
      'Desconectar o eliminar la cuenta no borra registros ya guardados en Apple Health o Health Connect. Gestiónalos en el servicio correspondiente. El responsable aún debe confirmar los plazos de copias de seguridad, registros y conservación legal; no se promete un borrado inmediato de todos los sistemas.',
    ],
  ],
  deletionSubject: 'Solicitud de eliminación de cuenta – FairVital Go',
  deletionPending:
    'Antes de publicar: confirmar el procedimiento externo de eliminación y su gestión.',
  notFound: 'No se ha encontrado esta página.',
  backHome: 'Volver al inicio',
  updated: 'Revisión: 2 de noviembre de 2026',
  wellness:
    'FairVital Go ofrece información y apoyo al bienestar. No sustituye el asesoramiento, diagnóstico ni tratamiento médico profesional.',
};
export const copy: Record<Locale, Copy> = { de, en, es };
