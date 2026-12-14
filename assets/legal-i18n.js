(() => {
  const translations = {
    en: {
      back: "← Back to homepage",
      home: "Home",
      imprint_title: "Legal notice",
      privacy_short: "Privacy",
      privacy_title: "Privacy policy",
      imprint_details: "Information pursuant to Section 5 of the German Digital Services Act (DDG)",
      country: "Germany",
      contact: "Contact",
      email: "Email:",
      phone: "Telephone:",
      imprint_responsible: "Responsible for content pursuant to Section 18(2) of the German State Media Treaty (MStV)",
      imprint_external_title: "Notice regarding external links",
      imprint_external_text: "This website contains links to external third-party websites (e.g. LinkedIn, GitHub), over whose content the site operator has no control. The respective provider or operator of the linked pages is always responsible for their content.",
      imprint_copyright_title: "Copyright",
      imprint_copyright_text: "The content, texts, code examples and graphics on these pages created by the site operator are subject to German copyright law.",
      privacy_overview_title: "1. Privacy at a glance",
      privacy_overview_text: "Protecting your personal data is important to me. This website is a purely static portfolio site without tracking tools, advertising cookies, analytics services or a contact form.",
      privacy_controller_title: "2. Controller",
      privacy_controller_text: "The controller responsible for data processing on this website within the meaning of the General Data Protection Regulation (GDPR) is:",
      privacy_hosting_title: "3. Hosting via GitHub Pages",
      privacy_hosting_text: "This website is hosted via GitHub Pages. The provider is GitHub Inc., 88 Colin P Kelly Jr St, San Francisco, CA 94107, USA (for users in the European Economic Area: GitHub B.V., Prins Bernhardplein 200, 1097 JB Amsterdam, Netherlands).",
      privacy_logs_intro: "When you access this website, GitHub's web server automatically records technical information transmitted by your browser in server log files:",
      privacy_log_ip: "IP address of the requesting device",
      privacy_log_time: "Date and time of access",
      privacy_log_file: "Name and URL of the file accessed",
      privacy_log_referrer: "Referrer URL (previously visited page)",
      privacy_log_browser: "Browser used and, where applicable, your computer's operating system",
      privacy_hosting_legal: "This data is processed on the basis of Article 6(1)(f) GDPR (legitimate interest in providing a technically reliable, secure and stable website). GitHub is certified under the EU-U.S. Data Privacy Framework. Further information is available in GitHub's privacy statement:",
      privacy_storage_title: "4. Local storage of language and theme preferences",
      privacy_storage_text: "When you switch the language (DE / EN / ES) or theme (light / dark) on these pages, your selection is stored exclusively in your browser's local storage (localStorage under the keys rw_lang and rw_theme respectively) so that it is retained on your next visit. No data is transmitted to a server or analysed in this process (legal basis: Section 25(2)(2) TDDDG and Article 6(1)(f) GDPR).",
      privacy_email_title: "5. Contact by email",
      privacy_email_text: "If you contact me by email, your details, including the contact information you provide, will be stored to process your enquiry and in case of follow-up questions. This data will not be shared without your consent (legal basis: Article 6(1)(b) or (f) GDPR).",
      privacy_external_title: "6. External links (e.g. LinkedIn, GitHub)",
      privacy_external_text: "This website contains links to external platforms (e.g. LinkedIn). Only when you actively click on such a link are you redirected to the relevant provider's website, where data (such as your IP address) is transmitted to that provider.",
      privacy_map_title: "7. OpenStreetMap",
      privacy_map_text: "The map is loaded only after you explicitly consent on the homepage. Your browser then connects to the OpenStreetMap Foundation's map service and transmits, among other things, your IP address and technical access data (such as browser information and the referring website). The route and signal values are sample data and are not sent to OpenStreetMap. The legal basis is your consent under Article 6(1)(a) GDPR. You can withdraw consent for future requests by reloading the page; it is not stored permanently. Further information:",
      privacy_rights_title: "8. Your rights as a data subject",
      privacy_rights_text: "Within the framework of applicable legal provisions, you have the right at any time to obtain information free of charge about your stored personal data, its origin and recipients, and the purpose of processing, as well as, where applicable, the right to rectification, restriction of processing and erasure of this data, and the right to lodge a complaint with the competent data protection supervisory authority."
    },
    es: {
      back: "← Volver a la página de inicio",
      home: "Inicio",
      imprint_title: "Aviso legal",
      privacy_short: "Privacidad",
      privacy_title: "Política de privacidad",
      imprint_details: "Información conforme al artículo 5 de la Ley alemana de Servicios Digitales (DDG)",
      country: "Alemania",
      contact: "Contacto",
      email: "Correo electrónico:",
      phone: "Teléfono:",
      imprint_responsible: "Responsable del contenido conforme al artículo 18, apartado 2, del Tratado Estatal alemán de Medios de Comunicación (MStV)",
      imprint_external_title: "Aviso sobre enlaces externos",
      imprint_external_text: "Este sitio web contiene enlaces a sitios web externos de terceros (por ejemplo, LinkedIn y GitHub), sobre cuyo contenido el titular del sitio no tiene influencia. El proveedor u operador correspondiente de las páginas enlazadas es siempre responsable de su contenido.",
      imprint_copyright_title: "Derechos de autor",
      imprint_copyright_text: "Los contenidos, textos, ejemplos de código y gráficos de estas páginas creados por el titular del sitio están sujetos a la legislación alemana sobre derechos de autor.",
      privacy_overview_title: "1. Protección de datos de un vistazo",
      privacy_overview_text: "La protección de sus datos personales es importante para mí. Este sitio web es un sitio de portafolio exclusivamente estático, sin herramientas de seguimiento, cookies publicitarias, servicios de análisis ni formulario de contacto.",
      privacy_controller_title: "2. Responsable del tratamiento",
      privacy_controller_text: "El responsable del tratamiento de datos en este sitio web, en el sentido del Reglamento General de Protección de Datos (RGPD), es:",
      privacy_hosting_title: "3. Alojamiento mediante GitHub Pages",
      privacy_hosting_text: "Este sitio web está alojado mediante GitHub Pages. El proveedor es GitHub Inc., 88 Colin P Kelly Jr St, San Francisco, CA 94107, EE. UU. (para usuarios del Espacio Económico Europeo: GitHub B.V., Prins Bernhardplein 200, 1097 JB Ámsterdam, Países Bajos).",
      privacy_logs_intro: "Al acceder a este sitio web, el servidor web de GitHub registra automáticamente la información técnica transmitida por su navegador en archivos de registro del servidor:",
      privacy_log_ip: "Dirección IP del dispositivo solicitante",
      privacy_log_time: "Fecha y hora de acceso",
      privacy_log_file: "Nombre y URL del archivo solicitado",
      privacy_log_referrer: "URL de referencia (página visitada anteriormente)",
      privacy_log_browser: "Navegador utilizado y, en su caso, sistema operativo de su ordenador",
      privacy_hosting_legal: "Estos datos se tratan sobre la base del artículo 6, apartado 1, letra f, del RGPD (interés legítimo en proporcionar un sitio web técnicamente fiable, seguro y estable). GitHub está certificado conforme al Marco de Privacidad de Datos UE-EE. UU. Encontrará más información en la declaración de privacidad de GitHub:",
      privacy_storage_title: "4. Almacenamiento local de las preferencias de idioma y tema",
      privacy_storage_text: "Cuando cambia el idioma (DE / EN / ES) o el tema (claro / oscuro) en estas páginas, su selección se almacena exclusivamente de forma local en su navegador (localStorage bajo las claves rw_lang y rw_theme, respectivamente), para conservarla en su próxima visita. Durante este proceso no se transmiten datos a ningún servidor ni se realiza ningún análisis (base jurídica: artículo 25, apartado 2, número 2, de la TDDDG y artículo 6, apartado 1, letra f, del RGPD).",
      privacy_email_title: "5. Contacto por correo electrónico",
      privacy_email_text: "Si se pone en contacto conmigo por correo electrónico, sus datos, incluidos los datos de contacto que facilite, se almacenarán para tramitar su consulta y para posibles preguntas posteriores. Estos datos no se comunicarán sin su consentimiento (base jurídica: artículo 6, apartado 1, letra b o f, del RGPD).",
      privacy_external_title: "6. Enlaces externos (por ejemplo, LinkedIn y GitHub)",
      privacy_external_text: "Este sitio web contiene enlaces a plataformas externas (por ejemplo, LinkedIn). Solo cuando hace clic activamente en uno de estos enlaces se le redirige al sitio del proveedor correspondiente, donde se transmiten datos (como su dirección IP) a dicho proveedor.",
      privacy_map_title: "7. OpenStreetMap",
      privacy_map_text: "El mapa solo se carga después de que dé su consentimiento expreso en la página de inicio. Su navegador se conecta entonces al servicio de mapas de OpenStreetMap Foundation y transmite, entre otros datos, su dirección IP y datos técnicos de acceso (como información del navegador y el sitio web de referencia). La ruta y los valores de señal son datos de ejemplo y no se envían a OpenStreetMap. La base jurídica es su consentimiento conforme al artículo 6, apartado 1, letra a, del RGPD. Puede retirar su consentimiento para futuras solicitudes recargando la página; no se almacena de forma permanente. Más información:",
      privacy_rights_title: "8. Sus derechos como persona interesada",
      privacy_rights_text: "En el marco de las disposiciones legales aplicables, tiene derecho en todo momento a obtener gratuitamente información sobre sus datos personales almacenados, su origen y destinatarios y la finalidad del tratamiento, así como, cuando corresponda, a la rectificación, limitación del tratamiento y supresión de estos datos, y a presentar una reclamación ante la autoridad de control de protección de datos competente."
    }
  };

  const elements = document.querySelectorAll("[data-i18n]");
  const originals = new Map(Array.from(elements, (element) => [element, element.textContent]));
  const buttons = document.querySelectorAll(".lang-btn");
  const switcher = document.querySelector(".lang-switcher");
  const titleSuffix = document.title.slice(document.title.indexOf(" | "));

  function setLanguage(lang) {
    document.documentElement.lang = lang;
    elements.forEach((element) => {
      const key = element.dataset.i18n;
      if (lang === "de") {
        element.textContent = originals.get(element);
      } else if (Object.hasOwnProperty.call(translations[lang], key)) {
        element.textContent = translations[lang][key];
      } else {
        console.error(`Missing ${lang} translation: ${key}`);
        element.textContent = originals.get(element);
      }
    });
    document.title = document.querySelector("h1").textContent + titleSuffix;
    switcher.setAttribute("aria-label", { de: "Sprache", en: "Language", es: "Idioma" }[lang]);
    buttons.forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.lang === lang));
    });
  }

  let saved = "de";
  try {
    const stored = localStorage.getItem("rw_lang");
    if (stored === "de" || Object.hasOwnProperty.call(translations, stored)) saved = stored;
  } catch (error) {
    console.warn("Language preference could not be read from local storage.", error);
  }
  setLanguage(saved);
  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      const lang = button.dataset.lang;
      setLanguage(lang);
      try {
        localStorage.setItem("rw_lang", lang);
      } catch (error) {
        console.warn("Language preference could not be saved to local storage.", error);
      }
    });
  });
  switcher.hidden = false;
})();
