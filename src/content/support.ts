import type { Locale } from '../i18n';
export interface Answer {
  category: string;
  question: string;
  answer: string;
}
const categories: Record<Locale, string[]> = {
  de: [
    'Erste Schritte',
    'Konto',
    'Ernährung',
    'Apple Health',
    'Health Connect',
    'Daten & Privatsphäre',
    'Probleme lösen',
  ],
  en: [
    'Getting started',
    'Account',
    'Nutrition',
    'Apple Health',
    'Health Connect',
    'Data & privacy',
    'Troubleshooting',
  ],
  es: [
    'Primeros pasos',
    'Cuenta',
    'Alimentación',
    'Apple Health',
    'Health Connect',
    'Datos y privacidad',
    'Solución de problemas',
  ],
};
const entries: [number, [string, string], [string, string], [string, string]][] = [
  [
    0,
    [
      'Wo kann ich FairVital Go nutzen?',
      'Die Web-App ist unter fairvitalgo.lovable.app erreichbar. Öffentliche App-Store- und Google-Play-Links sind noch nicht bestätigt. Lade keine Apps aus unbekannten Quellen herunter.',
    ],
    [
      'Where can I use FairVital Go?',
      'The web app is available at fairvitalgo.lovable.app. Public App Store and Google Play links have not been confirmed. Avoid downloads from unknown sources.',
    ],
    [
      '¿Dónde puedo usar FairVital Go?',
      'La app web está disponible en fairvitalgo.lovable.app. Aún no se han confirmado enlaces públicos a App Store o Google Play. Evita descargas de fuentes desconocidas.',
    ],
  ],
  [
    0,
    [
      'Wie erstelle ich mein Profil?',
      'Beginne auf der Startseite der App mit dem Fragebogen und erstelle anschließend dein Konto. Angaben zu deinem Gesundheitsprofil kannst du später unter Profil → Gesundheitsprofil bearbeiten ändern.',
    ],
    [
      'How do I create my profile?',
      'Start with the questionnaire on the app home screen, then create your account. You can later edit your health profile under Profile → Edit health profile.',
    ],
    [
      '¿Cómo creo mi perfil?',
      'Empieza con el cuestionario en la página inicial de la app y crea tu cuenta. Después puedes cambiar tus datos en Perfil → Editar perfil de salud.',
    ],
  ],
  [
    1,
    [
      'Wie melde ich mich an und bestätige meine E-Mail?',
      'Nutze die Anmeldung der App mit deiner Konto-E-Mail. Folge den Hinweisen zur E-Mail-Bestätigung. Prüfe auch den Spamordner und verwende den zuletzt angeforderten Bestätigungscode.',
    ],
    [
      'How do I sign in and verify my email?',
      'Use the app sign-in with your account email. Follow the email verification instructions. Check your spam folder and use the most recently requested verification code.',
    ],
    [
      '¿Cómo inicio sesión y verifico mi correo?',
      'Inicia sesión en la app con el correo de tu cuenta. Sigue las instrucciones de verificación. Revisa la carpeta de spam y utiliza el último código solicitado.',
    ],
  ],
  [
    1,
    [
      'Ich habe mein Passwort vergessen.',
      'Wähle auf der Anmeldeseite „Passwort vergessen?“. Fordere den Wiederherstellungslink an und nutze ihn zum Setzen eines neuen Passworts. Teile den Link und dein Passwort mit niemandem.',
    ],
    [
      'I forgot my password.',
      'Select “Forgot password?” on the sign-in screen. Request the recovery link and use it to set a new password. Never share the link or your password.',
    ],
    [
      'He olvidado mi contraseña.',
      'Selecciona «¿Has olvidado tu contraseña?» al iniciar sesión. Solicita el enlace de recuperación y úsalo para crear una contraseña nueva. No compartas el enlace ni la contraseña.',
    ],
  ],
  [
    1,
    [
      'Wie lösche ich mein Konto?',
      'Öffne Profil → Konto & Sicherheit → Konto löschen. Bestätige mit dem sechsstelligen E-Mail-Code. Ohne installierte App kannst du den Support kontaktieren. Auf der Seite „Konto löschen“ stehen Umfang und noch offene Bestätigungen.',
    ],
    [
      'How do I delete my account?',
      'Open Profile → Account & security → Delete account. Confirm using the six-digit email code. Without the app installed, contact support. See “Delete account” for scope and outstanding confirmations.',
    ],
    [
      '¿Cómo elimino mi cuenta?',
      'Abre Perfil → Cuenta y seguridad → Eliminar cuenta. Confirma con el código de seis cifras recibido por correo. Sin la app, contacta con ayuda. Consulta «Eliminar cuenta» para conocer el alcance y las confirmaciones pendientes.',
    ],
  ],
  [
    2,
    [
      'Wie erfasse ich Mahlzeiten?',
      'Öffne Ernährung und füge eine Mahlzeit hinzu. Foto- und Spracheingabe unterstützen die Erfassung. Prüfe Lebensmittel, Mengen und Nährwertschätzungen vor dem Speichern.',
    ],
    [
      'How do I log meals?',
      'Open Nutrition and add a meal. Photo and voice entry can help with logging. Review foods, amounts and estimated nutrients before saving.',
    ],
    [
      '¿Cómo registro comidas?',
      'Abre Alimentación y añade una comida. Las fotos y la voz pueden ayudarte. Revisa alimentos, cantidades y estimaciones nutricionales antes de guardar.',
    ],
  ],
  [
    2,
    [
      'Warum funktioniert die Fotoerkennung nicht?',
      'Wähle ein gut beleuchtetes, scharfes Foto und prüfe die Internetverbindung. Wenn du die Kamera verwenden möchtest, erlaube den Zugriff in den Browser- oder Geräteeinstellungen. Die Analyse kann Fehler machen; prüfe das Ergebnis.',
    ],
    [
      'Why is food photo recognition not working?',
      'Choose a clear, well-lit photo and check your internet connection. To use the camera, allow access in your browser or device settings. Analysis can make mistakes; review the result.',
    ],
    [
      '¿Por qué no funciona el reconocimiento de fotos?',
      'Elige una foto nítida y bien iluminada y comprueba la conexión. Para usar la cámara, permite el acceso en los ajustes del navegador o dispositivo. El análisis puede fallar; revisa el resultado.',
    ],
  ],
  [
    2,
    [
      'Meine Spracheingabe funktioniert nicht.',
      'Erlaube den Mikrofonzugriff für die App oder den Browser. Sprich deutlich und prüfe die Internetverbindung für die Auswertung. Prüfe die erfassten Mahlzeiten vor dem Speichern.',
    ],
    [
      'Voice entry is not working.',
      'Allow microphone access for the app or browser. Speak clearly and check your internet connection for processing. Review the recorded meal before saving.',
    ],
    [
      'No funciona la entrada por voz.',
      'Permite el acceso al micrófono para la app o el navegador. Habla con claridad y comprueba la conexión para el procesamiento. Revisa la comida registrada antes de guardar.',
    ],
  ],
  [
    3,
    [
      'Ist Apple Health schon verfügbar?',
      'Apple Health ist im nativen iOS-Zweig umgesetzt; eine öffentliche Store-Veröffentlichung ist nicht bestätigt. Im Browser gibt es keine Apple-Health-Verbindung. Die folgenden Hinweise beschreiben die Implementierung, nicht eine zugesagte öffentliche Verfügbarkeit.',
    ],
    [
      'Is Apple Health available yet?',
      'Apple Health is implemented in the native iOS branch; a public store release is not confirmed. It is unavailable in the browser. The following guidance describes the implementation, not confirmed public availability.',
    ],
    [
      '¿Ya está disponible Apple Health?',
      'Está implementado en la rama nativa de iOS, pero no se ha confirmado una publicación pública. No está disponible en el navegador. Estas indicaciones describen la implementación, no una disponibilidad pública confirmada.',
    ],
  ],
  [
    3,
    [
      'Wie werden Apple-Health-Freigaben verwaltet?',
      'In der iOS-Implementierung startet „Verbinden“ die optionale Einrichtung. Erteile nur gewünschte Freigaben. Verwalte sie später in den iOS-Einstellungen für Health. Apple meldet der App eine verweigerte Lesefreigabe nicht eindeutig; keine Messwerte bedeutet nicht zwingend, dass keine Daten vorhanden sind.',
    ],
    [
      'How are Apple Health permissions managed?',
      'In the iOS implementation, “Connect” starts optional setup. Grant only the permissions you want. Manage them later in iOS Health settings. Apple does not clearly disclose denied read access to the app; no readings does not necessarily mean no data exists.',
    ],
    [
      '¿Cómo gestiono los permisos de Apple Health?',
      'En la implementación de iOS, «Conectar» inicia la configuración opcional. Concede solo los permisos que quieras y gestiónalos después en los ajustes de Health en iOS. Apple no informa claramente a la app de una lectura denegada; la ausencia de mediciones no implica que no existan datos.',
    ],
  ],
  [
    3,
    [
      'Wie synchronisiere oder trenne ich Apple Health?',
      'Die native Implementierung bietet eine manuelle Synchronisierung und Aktualisierung im Vordergrund. Bei fehlenden Werten prüfe Zeitraum und Freigaben. „Trennen“ leert den lokalen Verbindungscache; vorhandene Einträge in Apple Health bleiben erhalten. Es wird keine Hintergrundsynchronisierung versprochen.',
    ],
    [
      'How do I sync or disconnect Apple Health?',
      'The native implementation offers manual sync and foreground refresh. If readings are missing, check the date range and permissions. “Disconnect” clears the local connection cache; existing Apple Health records remain. Background sync is not promised.',
    ],
    [
      '¿Cómo sincronizo o desconecto Apple Health?',
      'La implementación nativa ofrece sincronización manual y actualización en primer plano. Si faltan valores, revisa el período y los permisos. «Desconectar» vacía la caché local; los registros de Apple Health se conservan. No se promete sincronización en segundo plano.',
    ],
  ],
  [
    4,
    [
      'Ist Health Connect für Android verfügbar?',
      'Health Connect ist im Android-Entwicklungszweig umgesetzt. Eine öffentliche Veröffentlichung ist noch nicht bestätigt. Die Implementierung prüft, ob Health Connect verfügbar ist, und bietet bei Bedarf Installation oder Aktualisierung an. Android 8 ist die Mindestversion des App-Builds; die tatsächliche Dienstverfügbarkeit kann abweichen.',
    ],
    [
      'Is Health Connect available for Android?',
      'Health Connect is implemented in the Android development branch. A public release has not been confirmed. The implementation checks availability and offers installation or updating when needed. Android 8 is the minimum app build version; actual service availability may differ.',
    ],
    [
      '¿Está disponible Health Connect para Android?',
      'Está implementado en la rama de desarrollo de Android. No se ha confirmado una publicación pública. La implementación comprueba la disponibilidad y ofrece instalar o actualizar si hace falta. Android 8 es el mínimo de la compilación; la disponibilidad del servicio puede variar.',
    ],
  ],
  [
    4,
    [
      'Wie verbinde ich Health Connect und verwalte Freigaben?',
      'In der Android-Implementierung wählst du „Verbinden“ und erlaubst die gewünschten Kategorien. „Berechtigungen verwalten“ öffnet die Health-Connect-Freigaben. Nach einem Widerruf musst du die benötigten Kategorien erneut erlauben. Lesen und optionale Exporte sind getrennt.',
    ],
    [
      'How do I connect Health Connect and manage permissions?',
      'In the Android implementation, choose “Connect” and allow the categories you want. “Manage permissions” opens Health Connect permissions. If you revoke access, grant the required categories again. Reading and optional exports are separate.',
    ],
    [
      '¿Cómo conecto Health Connect y gestiono permisos?',
      'En la implementación de Android, elige «Conectar» y permite las categorías deseadas. «Gestionar permisos» abre los permisos de Health Connect. Si los revocas, vuelve a conceder las categorías necesarias. La lectura y las exportaciones opcionales están separadas.',
    ],
  ],
  [
    4,
    [
      'Was tun bei fehlenden Health-Connect-Daten?',
      'Prüfe in der nativen Implementierung Freigaben, Zeitraum und Daten in Health Connect und starte die manuelle Synchronisierung. Nicht jede Plattform liefert dieselben Messwerte. Beim Trennen wird der lokale Cache entfernt; Daten in Health Connect bleiben bestehen.',
    ],
    [
      'What if Health Connect data is missing?',
      'In the native implementation, check permissions, date range and records in Health Connect, then run manual sync. Platforms do not provide identical measurements. Disconnecting clears the local cache and preserves Health Connect records.',
    ],
    [
      '¿Qué hago si faltan datos de Health Connect?',
      'En la implementación nativa, revisa permisos, período y registros en Health Connect e inicia la sincronización manual. Las plataformas no ofrecen mediciones idénticas. Al desconectar se borra la caché local y se conservan los registros del servicio.',
    ],
  ],
  [
    5,
    [
      'Wie lade ich meine Daten herunter?',
      'Öffne Profil → Meine Daten → Meine Daten herunterladen. Die Web-App erstellt eine JSON-Datei aus dem App-Gesundheitszustand ohne Kontozugangsdaten. Bewahre sie sicher auf. Dies ist kein vollständiger Export sämtlicher Betriebsprotokolle oder externer Gesundheitsdienste.',
    ],
    [
      'How do I download my data?',
      'Open Profile → My data → Download my data. The web app creates a JSON file of app health state without account credentials. Keep it secure. This is not a complete export of all operational logs or external health services.',
    ],
    [
      '¿Cómo descargo mis datos?',
      'Abre Perfil → Mis datos → Descargar mis datos. La app web crea un archivo JSON del estado de salud de la app sin credenciales. Guárdalo de forma segura. No incluye todos los registros operativos ni los servicios de salud externos.',
    ],
  ],
  [
    5,
    [
      'Wie verwalte ich meine Einwilligung?',
      'Im Bereich Profil → Meine Daten kannst du deine Gesundheits-Einwilligung verwalten. Nach einem Widerruf sind Gesundheitsfunktionen gesperrt, das Profil bleibt erreichbar. Fragen zu Auskunft, Berichtigung oder Löschung kannst du an den im Datenschutz genannten Kontakt richten.',
    ],
    [
      'How do I manage consent?',
      'Manage health consent under Profile → My data. Withdrawing it blocks health features while keeping your profile accessible. Send access, correction or deletion questions to the privacy contact.',
    ],
    [
      '¿Cómo gestiono mi consentimiento?',
      'Gestiona el consentimiento de salud en Perfil → Mis datos. Al retirarlo se bloquean las funciones de salud, pero el perfil sigue accesible. Envía las consultas de acceso, rectificación o eliminación al contacto de privacidad.',
    ],
  ],
  [
    6,
    [
      'Die App startet nicht oder lädt nicht.',
      'Prüfe deine Internetverbindung und öffne die Web-App erneut. Verwende einen aktuellen Browser. Bei nativen Testversionen prüfe, ob eine neuere autorisierte Version verfügbar ist. Lösche Browserdaten nicht vorschnell: lokale, noch nicht synchronisierte Angaben könnten verloren gehen.',
    ],
    [
      'The app will not start or load.',
      'Check your internet connection and reopen the web app. Use an up-to-date browser. For native test versions, check for a newer authorised version. Avoid clearing browser data without care: local unsynced information could be lost.',
    ],
    [
      'La app no se inicia o no carga.',
      'Comprueba la conexión y vuelve a abrir la app web. Usa un navegador actualizado. En versiones nativas de prueba, comprueba si hay una versión autorizada más reciente. No borres los datos del navegador sin precaución: podrías perder información local sin sincronizar.',
    ],
  ],
  [
    6,
    [
      'Warum fehlen Daten nach der Anmeldung?',
      'Prüfe, ob du mit dem richtigen Konto angemeldet bist, eine Internetverbindung besteht und deine Gesundheits-Einwilligung aktiv ist. Gesundheitsdaten verschiedener Konten werden nicht zusammengeführt. Kontaktiere bei anhaltenden Problemen den Support.',
    ],
    [
      'Why is information missing after sign-in?',
      'Check that you are using the correct account, have an internet connection and have active health consent. Health information from different accounts is not merged. Contact support if the problem continues.',
    ],
    [
      '¿Por qué faltan datos al iniciar sesión?',
      'Comprueba que usas la cuenta correcta, tienes conexión y el consentimiento de salud está activo. Los datos de cuentas distintas no se combinan. Si el problema continúa, contacta con ayuda.',
    ],
  ],
];
export function answers(locale: Locale): Answer[] {
  const index = { de: 1, en: 2, es: 3 }[locale];
  return entries.map((row) => {
    const pair = row[index] as [string, string];
    return { category: categories[locale][row[0]]!, question: pair[0], answer: pair[1] };
  });
}
