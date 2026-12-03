/* DEL × SpeedX FAY Driver Center — every word on the site.
   Edit the text between quotes. Keep the en and es blocks in the same order.
   Do not rename ids (pickup-arrive, and so on). Those ids match assets/config.js.
   Wrap words in **double asterisks** to make them bold.
   中文：只改引号里的文字。不要改 id。en 和 es 的顺序要一致。用 **两个星号** 加粗。
*/
window.DEL_CONTENT = {
  en: {
    brandName: "DEL × SpeedX",
    center: "FAY Driver Center",
    tagline: "Driver Instructions & Support",
    footer: "Desert Express Logistics Inc. | FAY Operations",
    langLabel: "Language",
    back: "Home",
    photoSoon: "Photo coming soon",
    playVideo: "Play short video",
    videoBad: "This video link is not a YouTube URL. Paste a youtube.com or youtu.be link in assets/config.js.",
    mostImportant: "Most important",
    fineLabel: "Fine",
    safetyLabel: "Safety",
    alsoSee: "Also see",
    openForm: "Open the payment form",
    call: "Call",
    whatsapp: "WhatsApp",
    textMsg: "Text message",
    todoContact: "Not set yet ({keys}). Ask your manager at the warehouse until this is filled in. Edit assets/config.js.",
    todoPayday: "Payday is not set yet. Ask your manager until this is filled in. Edit payday.en and payday.es in assets/config.js.",
    paydayHeading: "Payday and schedule",
    newDriver: "New driver? Start here",
    diagramTitle: "Example: 100 packages",
    diagramNote: "Top to bottom, then the next column to the right.",
    diagramAria: "Example of 100 packages in columns of 10. Top to bottom: column 1 is 1, 2, 3, down to 10. Column 2 is 11 through 20. Column 3 is 21 through 30. Columns continue. The last column is 91 through 100.",
    home: {
      prompt: "What do you need help with?",
      support: "Contact Driver Support",
      cards: [
        { href: "pickup.html", icon: "pickup", title: "Package Pickup", sub: "How to pick up packages" },
        { href: "returns.html", icon: "returns", title: "Package Returns", sub: "How to return packages" },
        { href: "pod.html", icon: "pod", title: "Delivery & POD", sub: "Photo requirements" },
        { href: "missing.html", icon: "missing", title: "Missing / Wrong Package", sub: "Package exceptions" },
        { href: "unable-to-finish.html", icon: "unable", title: "Unable to Finish Route", sub: "What to do before 10 PM" },
        { href: "payment.html", icon: "payment", title: "Payment & Schedule", sub: "Paydays and weekly schedule" }
      ]
    },
    pages: {
      pickup: {
        title: "Package Pickup",
        lede: "How to pick up packages",
        blocks: [
          {
            type: "banner",
            tone: "important",
            text: "If the TO-DO list count does not match the real packages, record it. **Before** you pack or load, write the missing packages on the Driver Assignment Sheet and sign. Every package you report will **not** count toward your fines for lost packages."
          },
          {
            type: "step",
            id: "pickup-ready",
            photo: "phone, app, vehicle, and a marker",
            text: "Before you start: charge your phone, open the SpeedX driver app, ready the vehicle, and bring a marker."
          },
          {
            type: "step",
            id: "pickup-arrive",
            photo: "pickup area",
            text: "Afternoon pickup: be at the warehouse before 7:00 PM. After 7:00 PM, all pickup moves to the next morning."
          },
          {
            type: "step",
            id: "pickup-morning",
            photo: "warehouse entrance",
            text: "The warehouse opens at 6:30 AM. There is no pickup after 9:00 AM."
          },
          {
            type: "step",
            id: "pickup-route",
            photo: "route on the driver app",
            text: "SpeedX assigns your route from your on-time delivery record and draws the route. The day’s route cannot be changed."
          },
          {
            type: "banner",
            tone: "fine",
            title: "Eligibility",
            text: "Refusing a route without a valid reason may permanently end your eligibility to deliver from this warehouse."
          },
          {
            type: "step",
            id: "pickup-optimize",
            photo: "Optimize in the driver app",
            text: "Before you scan, tap Optimize in the app to get your best route. Then scan and write your route number on each package, for example FAY007."
          },
          {
            type: "step",
            id: "pickup-scan-own",
            photo: "scanning only your own packages",
            text: "Scan only the packages on your route. Do not scan another driver’s packages, even to help."
          },
          {
            type: "step",
            id: "pickup-crowd",
            photo: "forklift moving freight to an open area",
            text: "If the scan or pickup area is too crowded, ask the manager to move your freight with a forklift, or to help you to an open area."
          },
          {
            type: "step",
            id: "pickup-count",
            diagram: true,
            photo: "packages laid out in columns of 10",
            text: "Write a count number on each package as you scan (1, 2, 3…), then lay them on the floor in that order: 10 per column, top to bottom."
          },
          {
            type: "step",
            id: "pickup-mismatch",
            tone: "important",
            photo: "Driver Assignment Sheet",
            text: "If the TO-DO list count does not match the real packages, record it with a photo or a note. Before packing or loading, write the missing packages on the Driver Assignment Sheet and sign. Every package you report will **not** count toward your fines for lost packages."
          },
          {
            type: "step",
            id: "pickup-damaged",
            photo: "a damaged package",
            text: "If a package looks damaged, write it down and tell the manager before you leave."
          },
          {
            type: "step",
            id: "pickup-exit",
            photo: "sign-off desk and exit code",
            text: "Finish pickup and sign. You need the exit code before you start the route."
          },
          {
            type: "step",
            id: "pickup-not-yours",
            photo: "handing a package to the manager",
            text: "A package that is not on your route goes to the manager. Do not take it with you, and do not give it to another driver."
          },
          {
            type: "step",
            id: "pickup-after-out",
            photo: "loaded vehicle leaving the warehouse",
            text: "Once the packages are packed, scanned out, and the route has started, the warehouse is not responsible for losses."
          },
          {
            type: "list",
            tone: "safety",
            title: "Safety",
            items: [
              "No children in the warehouse.",
              "No food or drinks during pickup.",
              "Do not drive under the influence of alcohol or drugs during pickup or delivery.",
              "Park before you use the phone or the app. Do not use the phone while you drive."
            ]
          },
          {
            type: "links",
            items: [
              { href: "signoff.html", title: "Sign-off and exit code", sub: "Sign before you leave the building" },
              { href: "returns.html", title: "Package Returns", sub: "If you cannot deliver" },
              { href: "missing.html", title: "Missing / Wrong Package", sub: "DNR, theft, and damage" }
            ]
          }
        ]
      },
      returns: {
        title: "Package Returns",
        lede: "How to return packages",
        blocks: [
          {
            type: "step",
            id: "returns-app",
            photo: "Undelivered and No Access in the app",
            text: "In the app, mark the package Undelivered and choose the reason No Access."
          },
          {
            type: "step",
            id: "returns-cross",
            photo: "route number crossed out",
            text: "Cross out the route number you wrote on the package."
          },
          {
            type: "step",
            id: "returns-bring",
            photo: "return area",
            text: "Bring it back to the warehouse Return Area. The warehouse scans every return."
          },
          {
            type: "banner",
            tone: "fine",
            text: "A package not returned within 24 hours is a **$65 fine** per package. If you find it and hand it in within 48 hours, you may appeal."
          },
          {
            type: "banner",
            tone: "info",
            text: "The system records every outbound step and every return. Follow the process, deliver on time, and return on time, and you should not be fined for a package whose status stalled."
          },
          {
            type: "step",
            id: "returns-business",
            photo: "business QR code",
            text: "At a business address, ask the business to show its QR code before you deliver. No QR code means bring the package back to the warehouse."
          },
          {
            type: "links",
            items: [
              { href: "pod.html", title: "Delivery & POD", sub: "Photo requirements" },
              { href: "unable-to-finish.html", title: "Unable to Finish Route", sub: "What to do before 10 PM" }
            ]
          }
        ]
      },
      pod: {
        title: "Delivery & POD",
        lede: "Photo requirements",
        blocks: [
          {
            type: "step",
            id: "pod-overview",
            photo: "a clear POD photo at the door",
            text: "Take clear, well-lit photos that show the label, the house number or address, and where the package was placed."
          },
          {
            type: "step",
            id: "pod-label",
            photo: "a clear label photo",
            text: "Label: the whole label is sharp, and the tracking number and barcode can be read."
          },
          {
            type: "step",
            id: "pod-address",
            photo: "a clear house-number photo",
            text: "Address: the house number or unit number is easy to see."
          },
          {
            type: "step",
            id: "pod-place",
            photo: "where the package was placed",
            text: "Placement: the package is at the door or the delivery spot, and you can tell where it sits."
          },
          {
            type: "step",
            id: "pod-quality",
            photo: "no blurry, dark, or face photos",
            text: "No blurry photos, no dark photos, and no faces."
          },
          {
            type: "ol",
            tone: "info",
            title: "How to take the photo",
            items: [
              "Check that the address matches the package.",
              "Put the package at the door or the assigned spot, out of the rain.",
              "Step back so the package and the house number or door are both in the photo.",
              "Hold the phone steady. If the photo is blurry or dark, take it again. At night, use the flash.",
              "In the app, mark the stop before you leave."
            ]
          },
          {
            type: "list",
            tone: "fine",
            title: "Do not do this",
            items: [
              "Do not photograph the package in your vehicle, on the street, or at the wrong address.",
              "Do not reuse an old photo, photograph a different package, or take the photo before you arrive.",
              "Do not put a package in a USPS mailbox.",
              "Do not make a person’s face or a pet the subject of the photo.",
              "Do not leave the package in the rain just to take the photo."
            ]
          },
          {
            type: "banner",
            tone: "info",
            text: "A clear, real photo protects you and DEL. If the customer says they did not receive the package, SpeedX looks at this photo first."
          },
          {
            type: "step",
            id: "pod-business",
            photo: "business QR code at delivery",
            text: "At a business address, ask the business to show its QR code before you deliver. No QR code means bring the package back."
          },
          {
            type: "links",
            items: [
              { href: "returns.html", title: "Package Returns", sub: "When you cannot deliver" }
            ]
          }
        ]
      },
      missing: {
        title: "Missing / Wrong Package",
        lede: "Package exceptions",
        blocks: [
          {
            type: "step",
            id: "missing-report",
            photo: "telling the manager right away",
            text: "Report a DNR, a Suspect Stolen case, or an SLA deadline to the manager right away."
          },
          {
            type: "list",
            tone: "info",
            title: "What the words mean",
            items: [
              "DNR: the customer says they did not receive the package.",
              "Suspect Stolen: SpeedX thinks the package may have been stolen.",
              "SLA: the time limit to answer, usually within 24 hours."
            ]
          },
          {
            type: "banner",
            tone: "info",
            text: "Tell the manager your name, route number, the address, what happened, and what time it happened. Reply as soon as you can."
          },
          {
            type: "step",
            id: "missing-damaged",
            photo: "a damaged package",
            text: "If a package is damaged, in the warehouse or on the route, tell the manager the same day."
          },
          {
            type: "step",
            id: "missing-wrong",
            photo: "a package that is not yours",
            text: "A package that is not yours goes to the manager. Do not pass it to another driver."
          },
          {
            type: "links",
            items: [
              { href: "support.html", title: "Contact Driver Support", sub: "Phone, WhatsApp, and text" },
              { href: "pickup.html", title: "Package Pickup", sub: "Report a short count before you load" }
            ]
          }
        ]
      },
      "unable-to-finish": {
        title: "Unable to Finish Route",
        lede: "What to do before 10 PM",
        blocks: [
          {
            type: "banner",
            tone: "call",
            title: "Before 10 PM",
            text: "Contact Driver Support before 10 PM"
          },
          {
            type: "prose",
            text: "If you cannot finish the route before 10:00 PM, contact Driver Support before 10:00 PM."
          },
          { type: "contact" },
          {
            type: "links",
            items: [
              { href: "support.html", title: "Contact Driver Support", sub: "All support contacts" },
              { href: "returns.html", title: "Package Returns", sub: "Bring back what you could not deliver" }
            ]
          }
        ]
      },
      payment: {
        title: "Payment & Schedule",
        lede: "Paydays and weekly schedule",
        blocks: [
          {
            type: "pay",
            text: "To get paid, every driver must fill out the DEL direct-deposit form.",
            note: "The form is in English and Spanish. This button opens the Spanish form when the page is in Spanish."
          },
          {
            type: "banner",
            tone: "info",
            text: "Questions about the form or your pay: ask your manager. Check the form again before you submit it."
          },
          {
            type: "links",
            items: [
              { href: "support.html", title: "Contact Driver Support", sub: "If you cannot reach your manager" }
            ]
          }
        ]
      },
      support: {
        title: "Contact Driver Support",
        lede: "Phone, WhatsApp, and text",
        blocks: [
          {
            type: "prose",
            text: "Use these Driver Support contacts. If a number is not listed yet, ask your manager at the warehouse."
          },
          { type: "contact" },
          {
            type: "list",
            tone: "info",
            title: "When to call",
            items: [
              "You cannot finish the route: contact Driver Support before 10:00 PM.",
              "Damaged package, DNR, Suspect Stolen, or an accident: tell the manager right away.",
              "The driver app will not open: tell the manager. Do not guess a delivery."
            ]
          },
          {
            type: "links",
            items: [
              { href: "unable-to-finish.html", title: "Unable to Finish Route", sub: "Before 10 PM" },
              { href: "missing.html", title: "Missing / Wrong Package", sub: "Report exceptions the same day" }
            ]
          }
        ]
      },
      signoff: {
        title: "Sign-off",
        lede: "Exit code and end of day",
        blocks: [
          {
            type: "step",
            id: "signoff-exit",
            photo: "sign-off desk",
            text: "Finish pickup and sign. You get the exit code only after you sign, and you need that code before the route starts."
          },
          {
            type: "banner",
            tone: "important",
            text: "If the count is short, write the missing packages on the Driver Assignment Sheet and sign **before** you load. Packages you report will **not** count toward fines for lost packages."
          },
          {
            type: "checks",
            tone: "info",
            title: "Before you leave for the day",
            items: [
              "Every stop is marked delivered with a POD photo, or Undelivered with the reason No Access.",
              "Every package you could not deliver is back at the warehouse within 24 hours, the route number is crossed out, and the warehouse has scanned it.",
              "No package is left in the cargo area, on the seats, or on the floor.",
              "Damage, a DNR, or any other problem is already reported to the manager.",
              "You answered the manager about today’s deliveries.",
              "Your phone is charging, and you know tomorrow’s pickup time."
            ]
          },
          {
            type: "links",
            items: [
              { href: "pickup.html", title: "Package Pickup", sub: "Count, sign, then exit code" },
              { href: "returns.html", title: "Package Returns", sub: "$65 if a return is late" }
            ]
          }
        ]
      },
      reprint: {
        title: "Reprint",
        lede: "Label will not scan, or the number is wrong",
        blocks: [
          {
            type: "step",
            id: "reprint-stop",
            photo: "reprint box",
            text: "Stop. Do not guess, and do not scan a package that is not yours. Ask the manager at the Reprint Box."
          },
          {
            type: "step",
            id: "reprint-write",
            photo: "a clear route number on a package",
            text: "Write your route number clearly on every package you scan, for example FAY007."
          },
          {
            type: "step",
            id: "reprint-cross",
            photo: "a wrong number crossed out",
            text: "If the number is wrong, cross it out so only one number is left."
          },
          {
            type: "banner",
            tone: "info",
            text: "A package that is not on your route goes to the manager, not to another driver."
          },
          {
            type: "links",
            items: [
              { href: "pickup.html", title: "Package Pickup", sub: "Scan only your route" }
            ]
          }
        ]
      },
      onboarding: {
        title: "New driver",
        lede: "Rules before your first route",
        blocks: [
          {
            type: "step",
            id: "onboarding-welcome",
            photo: "onboarding desk",
            text: "Welcome to Desert Express Logistics (DEL). You deliver for SpeedX at the Fayetteville (FAY) warehouse, routes FAY001 to FAY017."
          },
          {
            type: "ol",
            tone: "info",
            title: "Read these before you drive",
            items: [
              "Afternoon pickup: arrive before 7:00 PM. After 7:00 PM, pickup moves to the next morning. The warehouse opens at 6:30 AM. No pickup after 9:00 AM.",
              "Your route comes from your on-time deliveries and is drawn by SpeedX. It cannot be changed today. Refusing it without a valid reason may permanently end your eligibility to deliver from this warehouse.",
              "Tap Optimize, then scan only your packages. Write your route number on each one, for example FAY007.",
              "If the scan area is too crowded, ask the manager to move your freight with a forklift or to help you to an open area.",
              "Lay packages in columns of 10, top to bottom. If the TO-DO count does not match, record it and report the missing packages on the Driver Assignment Sheet. Sign before you pack or load. Reported packages are not fined.",
              "Finish pickup and sign. Get the exit code before you start the route.",
              "A package that is not on your route goes to the manager. Do not give it to another driver.",
              "Once packages are packed, scanned out, and the route has started, the warehouse is not responsible for losses.",
              "POD photos must be clear and well lit. Show the label, the house number or address, and where you placed the package. No blurry photos, dark photos, or faces.",
              "Returns: in the app mark Undelivered, reason No Access, cross out your route number, and bring the package to the Return Area. Not back within 24 hours is a $65 fine per package. If you hand it in within 48 hours, you may appeal.",
              "At a business, ask them to show their QR code. No QR code means bring the package back.",
              "DNR, Suspect Stolen, or an SLA deadline: tell the manager right away.",
              "No children in the warehouse. No food or drinks during pickup. Do not drive under the influence of alcohol or drugs during pickup or delivery.",
              "Fill out the direct-deposit form so you can get paid."
            ]
          },
          {
            type: "links",
            title: "Open a how-to",
            items: [
              { href: "pickup.html", title: "Package Pickup", sub: "Times, scan, count, exit code" },
              { href: "pod.html", title: "Delivery & POD", sub: "Photo requirements" },
              { href: "returns.html", title: "Package Returns", sub: "24 hours and the $65 fine" },
              { href: "missing.html", title: "Missing / Wrong Package", sub: "Tell the manager the same day" },
              { href: "payment.html", title: "Payment & Schedule", sub: "Direct-deposit form" },
              { href: "support.html", title: "Contact Driver Support", sub: "Phone, WhatsApp, and text" }
            ]
          }
        ]
      }
    }
  },
  es: {
    brandName: "DEL × SpeedX",
    center: "Centro de conductores FAY",
    tagline: "Instrucciones y ayuda",
    footer: "Desert Express Logistics Inc. | FAY Operations",
    langLabel: "Idioma",
    back: "Inicio",
    photoSoon: "Foto próximamente",
    playVideo: "Ver video corto",
    videoBad: "Este enlace no es de YouTube. Pegue un enlace de youtube.com o youtu.be en assets/config.js.",
    mostImportant: "Lo más importante",
    fineLabel: "Multa",
    safetyLabel: "Seguridad",
    alsoSee: "También vea",
    openForm: "Abrir el formulario de pago",
    call: "Llamar",
    whatsapp: "WhatsApp",
    textMsg: "Mensaje de texto",
    todoContact: "Todavía no está ({keys}). Pregunte al encargado en el almacén hasta que esto se complete. Edite assets/config.js.",
    todoPayday: "El día de pago todavía no está. Pregunte al encargado hasta que esto se complete. Edite payday.en y payday.es en assets/config.js.",
    paydayHeading: "Día de pago y horario",
    newDriver: "¿Conductor nuevo? Empiece aquí",
    diagramTitle: "Ejemplo: 100 paquetes",
    diagramNote: "De arriba hacia abajo, y luego la columna de la derecha.",
    diagramAria: "Ejemplo de 100 paquetes en columnas de 10. De arriba hacia abajo: la columna 1 es 1, 2, 3 hasta 10. La columna 2 es 11 a 20. La columna 3 es 21 a 30. Las columnas siguen. La última columna es 91 a 100.",
    home: {
      prompt: "¿En qué necesita ayuda?",
      support: "Contactar ayuda para conductores",
      cards: [
        { href: "pickup.html", icon: "pickup", title: "Recoger paquetes", sub: "Cómo recoger los paquetes" },
        { href: "returns.html", icon: "returns", title: "Devolución de paquetes", sub: "Cómo devolver paquetes" },
        { href: "pod.html", icon: "pod", title: "Entrega y POD", sub: "Requisitos de las fotos" },
        { href: "missing.html", icon: "missing", title: "Falta un paquete o es el equivocado", sub: "Excepciones" },
        { href: "unable-to-finish.html", icon: "unable", title: "No puede terminar la ruta", sub: "Qué hacer antes de las 10 p. m." },
        { href: "payment.html", icon: "payment", title: "Pago y horario", sub: "Días de pago y horario de la semana" }
      ]
    },
    pages: {
      pickup: {
        title: "Recoger paquetes",
        lede: "Cómo recoger los paquetes",
        blocks: [
          {
            type: "banner",
            tone: "important",
            text: "Si la cantidad de la lista TO-DO no coincide con los paquetes reales, anótelo. **Antes** de empacar o cargar, escriba los paquetes que faltan en la Driver Assignment Sheet (hoja de asignación) y firme. Todos los paquetes que usted reporte **no cuentan** para las multas por paquetes perdidos."
          },
          {
            type: "step",
            id: "pickup-ready",
            photo: "teléfono, aplicación, vehículo y un marcador",
            text: "Antes de empezar: cargue el teléfono, abra la aplicación de conductor de SpeedX, prepare el vehículo y lleve un marcador."
          },
          {
            type: "step",
            id: "pickup-arrive",
            photo: "área de recolección",
            text: "Recolección de la tarde: llegue al almacén antes de las 7:00 p. m. Después de las 7:00 p. m., toda la recolección pasa a la mañana siguiente."
          },
          {
            type: "step",
            id: "pickup-morning",
            photo: "entrada del almacén",
            text: "El almacén abre a las 6:30 a. m. Después de las 9:00 a. m. ya no se puede recoger."
          },
          {
            type: "step",
            id: "pickup-route",
            photo: "la ruta en la aplicación",
            text: "SpeedX asigna su ruta según sus entregas a tiempo y traza la ruta. La ruta del día no se puede cambiar."
          },
          {
            type: "banner",
            tone: "fine",
            title: "Elegibilidad",
            text: "Rechazar una ruta sin una razón válida puede hacer que pierda para siempre el derecho de entregar desde este almacén."
          },
          {
            type: "step",
            id: "pickup-optimize",
            photo: "Optimize en la aplicación",
            text: "Antes de escanear, toque Optimize en la aplicación para obtener su mejor ruta. Luego escanee y escriba su número de ruta en cada paquete, por ejemplo FAY007."
          },
          {
            type: "step",
            id: "pickup-scan-own",
            photo: "escanear solo sus paquetes",
            text: "Escanee solo los paquetes de su ruta. No escanee los paquetes de otro conductor, ni para ayudar."
          },
          {
            type: "step",
            id: "pickup-crowd",
            photo: "montacargas moviendo la carga a un área libre",
            text: "Si el área de escaneo o de recolección está muy llena, pida al encargado que mueva su carga con el montacargas, o que le ayude a pasar a un área libre."
          },
          {
            type: "step",
            id: "pickup-count",
            diagram: true,
            photo: "paquetes en columnas de 10",
            text: "Escriba un número de conteo en cada paquete mientras escanea (1, 2, 3…), y luego póngalos en el piso en ese orden: 10 por columna, de arriba hacia abajo."
          },
          {
            type: "step",
            id: "pickup-mismatch",
            tone: "important",
            photo: "Driver Assignment Sheet",
            text: "Si la cantidad de la lista TO-DO no coincide con los paquetes reales, anótelo con una foto o una nota. Antes de empacar o cargar, escriba los paquetes que faltan en la Driver Assignment Sheet (hoja de asignación) y firme. Todos los paquetes que usted reporte **no cuentan** para las multas por paquetes perdidos."
          },
          {
            type: "step",
            id: "pickup-damaged",
            photo: "un paquete dañado",
            text: "Si un paquete se ve dañado, anótelo y avise al encargado antes de irse."
          },
          {
            type: "step",
            id: "pickup-exit",
            photo: "escritorio de firma y código de salida",
            text: "Termine la recolección y firme. Necesita el código de salida antes de empezar la ruta."
          },
          {
            type: "step",
            id: "pickup-not-yours",
            photo: "entregar un paquete al encargado",
            text: "Un paquete que no es de su ruta se entrega al encargado. No se lo lleve y no se lo dé a otro conductor."
          },
          {
            type: "step",
            id: "pickup-after-out",
            photo: "vehículo cargado saliendo del almacén",
            text: "Cuando los paquetes ya están empacados, escaneados de salida y la ruta empezó, el almacén no se hace responsable de las pérdidas."
          },
          {
            type: "list",
            tone: "safety",
            title: "Seguridad",
            items: [
              "No se permite la entrada de niños al almacén.",
              "Durante la recolección no se permite comida ni bebidas.",
              "Durante la recolección y la entrega, no maneje bajo los efectos del alcohol o de drogas.",
              "Estacione antes de usar el teléfono o la aplicación. No use el teléfono mientras maneja."
            ]
          },
          {
            type: "links",
            items: [
              { href: "signoff.html", title: "Firma y código de salida", sub: "Firme antes de salir del edificio" },
              { href: "returns.html", title: "Devolución de paquetes", sub: "Si no puede entregar" },
              { href: "missing.html", title: "Falta un paquete o es el equivocado", sub: "DNR, robo y daños" }
            ]
          }
        ]
      },
      returns: {
        title: "Devolución de paquetes",
        lede: "Cómo devolver paquetes",
        blocks: [
          {
            type: "step",
            id: "returns-app",
            photo: "Undelivered y No Access en la aplicación",
            text: "En la aplicación, marque el paquete como Undelivered (no entregado) y elija la razón No Access (sin acceso)."
          },
          {
            type: "step",
            id: "returns-cross",
            photo: "número de ruta tachado",
            text: "Tache el número de ruta que escribió en el paquete."
          },
          {
            type: "step",
            id: "returns-bring",
            photo: "área de devolución",
            text: "Llévelo al área de devolución del almacén. El almacén escanea cada devolución."
          },
          {
            type: "banner",
            tone: "fine",
            text: "Si no devuelve el paquete dentro de 24 horas, la multa es de **$65** por paquete. Si lo encuentra y lo entrega dentro de 48 horas, puede apelar."
          },
          {
            type: "banner",
            tone: "info",
            text: "El sistema registra cada paso de salida y cada devolución. Si sigue el proceso, entrega a tiempo y devuelve a tiempo, no debería recibir multas por un paquete cuyo estado se quedó sin actualizar."
          },
          {
            type: "step",
            id: "returns-business",
            photo: "código QR del negocio",
            text: "En una dirección de negocio, pida que le muestren su código QR antes de entregar. Si no hay código QR, lleve el paquete de vuelta al almacén."
          },
          {
            type: "links",
            items: [
              { href: "pod.html", title: "Entrega y POD", sub: "Requisitos de las fotos" },
              { href: "unable-to-finish.html", title: "No puede terminar la ruta", sub: "Qué hacer antes de las 10 p. m." }
            ]
          }
        ]
      },
      pod: {
        title: "Entrega y POD",
        lede: "Requisitos de las fotos",
        blocks: [
          {
            type: "step",
            id: "pod-overview",
            photo: "una foto POD clara en la puerta",
            text: "Tome fotos claras y con buena luz que muestren la etiqueta, el número de la casa o la dirección, y el lugar donde dejó el paquete."
          },
          {
            type: "step",
            id: "pod-label",
            photo: "una foto clara de la etiqueta",
            text: "Etiqueta: la etiqueta completa se ve nítida, y se pueden leer el número de rastreo y el código de barras."
          },
          {
            type: "step",
            id: "pod-address",
            photo: "una foto clara del número de la casa",
            text: "Dirección: el número de la casa o del apartamento se ve con facilidad."
          },
          {
            type: "step",
            id: "pod-place",
            photo: "el lugar donde dejó el paquete",
            text: "Lugar: el paquete está en la puerta o en el punto de entrega, y se ve dónde quedó."
          },
          {
            type: "step",
            id: "pod-quality",
            photo: "sin fotos borrosas, oscuras o de caras",
            text: "No envíe fotos borrosas, fotos oscuras ni fotos de caras."
          },
          {
            type: "ol",
            tone: "info",
            title: "Cómo tomar la foto",
            items: [
              "Confirme que la dirección y el paquete coinciden.",
              "Deje el paquete en la puerta o en el lugar indicado, protegido de la lluvia.",
              "Retroceda para que el paquete y el número de la casa, o la puerta, salgan juntos.",
              "Sostenga el teléfono firme. Si la foto sale borrosa o oscura, tómela otra vez. De noche, encienda el flash.",
              "En la aplicación, marque la parada antes de irse."
            ]
          },
          {
            type: "list",
            tone: "fine",
            title: "No haga esto",
            items: [
              "No tome la foto dentro del vehículo, en la calle o en otra dirección.",
              "No reutilice una foto vieja, no fotografíe otro paquete y no tome la foto antes de llegar.",
              "No ponga un paquete en un buzón de USPS.",
              "No haga de una cara o de una mascota el tema de la foto.",
              "No deje el paquete bajo la lluvia solo para tomar la foto."
            ]
          },
          {
            type: "banner",
            tone: "info",
            text: "Una foto clara y real lo protege a usted y a DEL. Si el cliente dice que no recibió el paquete, SpeedX mira primero esa foto."
          },
          {
            type: "step",
            id: "pod-business",
            photo: "código QR del negocio en la entrega",
            text: "En una dirección de negocio, pida que le muestren su código QR antes de entregar. Si no hay código QR, lleve el paquete de vuelta."
          },
          {
            type: "links",
            items: [
              { href: "returns.html", title: "Devolución de paquetes", sub: "Cuando no puede entregar" }
            ]
          }
        ]
      },
      missing: {
        title: "Falta un paquete o es el equivocado",
        lede: "Excepciones",
        blocks: [
          {
            type: "step",
            id: "missing-report",
            photo: "avisar al encargado de inmediato",
            text: "Reporte de inmediato al encargado un caso DNR, un caso Suspect Stolen o un plazo SLA."
          },
          {
            type: "list",
            tone: "info",
            title: "Qué significan estas palabras",
            items: [
              "DNR: el cliente dice que no recibió el paquete.",
              "Suspect Stolen: SpeedX sospecha que el paquete fue robado.",
              "SLA: el plazo para responder, casi siempre dentro de 24 horas."
            ]
          },
          {
            type: "banner",
            tone: "info",
            text: "Diga al encargado su nombre, su número de ruta, la dirección, qué pasó y a qué hora. Responda lo antes posible."
          },
          {
            type: "step",
            id: "missing-damaged",
            photo: "un paquete dañado",
            text: "Si un paquete está dañado, en el almacén o en la ruta, avise al encargado el mismo día."
          },
          {
            type: "step",
            id: "missing-wrong",
            photo: "un paquete que no es suyo",
            text: "Un paquete que no es suyo se entrega al encargado. No se lo pase a otro conductor."
          },
          {
            type: "links",
            items: [
              { href: "support.html", title: "Contactar ayuda para conductores", sub: "Teléfono, WhatsApp y mensaje" },
              { href: "pickup.html", title: "Recoger paquetes", sub: "Reporte la cantidad que falta antes de cargar" }
            ]
          }
        ]
      },
      "unable-to-finish": {
        title: "No puede terminar la ruta",
        lede: "Qué hacer antes de las 10 p. m.",
        blocks: [
          {
            type: "banner",
            tone: "call",
            title: "Antes de las 10 p. m.",
            text: "Contacte a Driver Support antes de las 10 p. m."
          },
          {
            type: "prose",
            text: "Si no puede terminar la ruta antes de las 10:00 p. m., contacte a Driver Support antes de las 10:00 p. m."
          },
          { type: "contact" },
          {
            type: "links",
            items: [
              { href: "support.html", title: "Contactar ayuda para conductores", sub: "Todos los contactos" },
              { href: "returns.html", title: "Devolución de paquetes", sub: "Traiga lo que no pudo entregar" }
            ]
          }
        ]
      },
      payment: {
        title: "Pago y horario",
        lede: "Días de pago y horario de la semana",
        blocks: [
          {
            type: "pay",
            text: "Para recibir su pago, cada conductor debe llenar el formulario de depósito directo de DEL.",
            note: "El formulario está en inglés y en español. Este botón abre el formulario en español cuando la página está en español."
          },
          {
            type: "banner",
            tone: "info",
            text: "Preguntas sobre el formulario o su pago: pregunte al encargado. Revise el formulario otra vez antes de enviarlo."
          },
          {
            type: "links",
            items: [
              { href: "support.html", title: "Contactar ayuda para conductores", sub: "Si no encuentra al encargado" }
            ]
          }
        ]
      },
      support: {
        title: "Contactar ayuda para conductores",
        lede: "Teléfono, WhatsApp y mensaje",
        blocks: [
          {
            type: "prose",
            text: "Use estos contactos de Driver Support. Si todavía no hay un número, pregunte al encargado en el almacén."
          },
          { type: "contact" },
          {
            type: "list",
            tone: "info",
            title: "Cuándo llamar",
            items: [
              "No puede terminar la ruta: contacte a Driver Support antes de las 10:00 p. m.",
              "Paquete dañado, DNR, Suspect Stolen o un accidente: avise al encargado de inmediato.",
              "La aplicación no abre: avise al encargado. No adivine una entrega."
            ]
          },
          {
            type: "links",
            items: [
              { href: "unable-to-finish.html", title: "No puede terminar la ruta", sub: "Antes de las 10 p. m." },
              { href: "missing.html", title: "Falta un paquete o es el equivocado", sub: "Reporte las excepciones el mismo día" }
            ]
          }
        ]
      },
      signoff: {
        title: "Firma",
        lede: "Código de salida y fin del día",
        blocks: [
          {
            type: "step",
            id: "signoff-exit",
            photo: "escritorio de firma",
            text: "Termine la recolección y firme. El código de salida se entrega solo después de firmar, y lo necesita antes de que empiece la ruta."
          },
          {
            type: "banner",
            tone: "important",
            text: "Si falta cantidad, escriba los paquetes que faltan en la Driver Assignment Sheet (hoja de asignación) y firme **antes** de cargar. Los paquetes que reporte **no cuentan** para las multas por paquetes perdidos."
          },
          {
            type: "checks",
            tone: "info",
            title: "Antes de irse al terminar el día",
            items: [
              "Cada parada está marcada como entregada, con foto POD, o como Undelivered con la razón No Access.",
              "Todo paquete que no pudo entregar ya volvió al almacén dentro de 24 horas, el número de ruta está tachado y el almacén lo escaneó.",
              "No quedó ningún paquete en la caja, en los asientos ni en el piso.",
              "Ya reportó al encargado los daños, un DNR o cualquier otro problema.",
              "Ya respondió al encargado sobre las entregas de hoy.",
              "El teléfono está cargando, y usted sabe la hora de recolección de mañana."
            ]
          },
          {
            type: "links",
            items: [
              { href: "pickup.html", title: "Recoger paquetes", sub: "Cuente, firme y pida el código de salida" },
              { href: "returns.html", title: "Devolución de paquetes", sub: "$65 si la devolución llega tarde" }
            ]
          }
        ]
      },
      reprint: {
        title: "Reimpresión",
        lede: "La etiqueta no escanea, o el número está mal",
        blocks: [
          {
            type: "step",
            id: "reprint-stop",
            photo: "caja de reimpresión",
            text: "Deténgase. No adivine y no escanee un paquete que no es suyo. Pregunte al encargado en la caja de reimpresión."
          },
          {
            type: "step",
            id: "reprint-write",
            photo: "un número de ruta claro en el paquete",
            text: "Escriba con claridad su número de ruta en cada paquete que escanee, por ejemplo FAY007."
          },
          {
            type: "step",
            id: "reprint-cross",
            photo: "un número incorrecto tachado",
            text: "Si el número está mal, táchelo para que quede un solo número."
          },
          {
            type: "banner",
            tone: "info",
            text: "Un paquete que no es de su ruta se entrega al encargado, no a otro conductor."
          },
          {
            type: "links",
            items: [
              { href: "pickup.html", title: "Recoger paquetes", sub: "Escanee solo su ruta" }
            ]
          }
        ]
      },
      onboarding: {
        title: "Conductor nuevo",
        lede: "Reglas antes de su primera ruta",
        blocks: [
          {
            type: "step",
            id: "onboarding-welcome",
            photo: "escritorio de capacitación",
            text: "Bienvenido a Desert Express Logistics (DEL). Usted entrega para SpeedX en el almacén de Fayetteville (FAY), rutas FAY001 a FAY017."
          },
          {
            type: "ol",
            tone: "info",
            title: "Lea esto antes de manejar",
            items: [
              "Recolección de la tarde: llegue antes de las 7:00 p. m. Después de las 7:00 p. m., la recolección pasa a la mañana siguiente. El almacén abre a las 6:30 a. m. Después de las 9:00 a. m. ya no se puede recoger.",
              "Su ruta sale de sus entregas a tiempo y la traza SpeedX. Hoy no se puede cambiar. Rechazarla sin una razón válida puede hacer que pierda para siempre el derecho de entregar desde este almacén.",
              "Toque Optimize y luego escanee solo sus paquetes. Escriba su número de ruta en cada uno, por ejemplo FAY007.",
              "Si el área de escaneo está muy llena, pida al encargado que mueva su carga con el montacargas o que le ayude a pasar a un área libre.",
              "Ponga los paquetes en columnas de 10, de arriba hacia abajo. Si la cantidad de la lista TO-DO no coincide, anótelo y reporte los paquetes que faltan en la Driver Assignment Sheet (hoja de asignación). Firme antes de empacar o cargar. Los paquetes reportados no llevan multa.",
              "Termine la recolección y firme. Pida el código de salida antes de empezar la ruta.",
              "Un paquete que no es de su ruta se entrega al encargado. No se lo dé a otro conductor.",
              "Cuando los paquetes ya están empacados, escaneados de salida y la ruta empezó, el almacén no se hace responsable de las pérdidas.",
              "Las fotos POD deben ser claras y con buena luz. Muestre la etiqueta, el número de la casa o la dirección, y el lugar donde dejó el paquete. Nada de fotos borrosas, oscuras o de caras.",
              "Devoluciones: en la aplicación marque Undelivered (no entregado), razón No Access (sin acceso), tache su número de ruta y lleve el paquete al área de devolución. Si no vuelve dentro de 24 horas, la multa es de $65 por paquete. Si lo entrega dentro de 48 horas, puede apelar.",
              "En un negocio, pida que le muestren su código QR. Si no hay código QR, lleve el paquete de vuelta.",
              "DNR, Suspect Stolen o un plazo SLA: avise al encargado de inmediato.",
              "No se permite la entrada de niños al almacén. Durante la recolección no se permite comida ni bebidas. Durante la recolección y la entrega, no maneje bajo los efectos del alcohol o de drogas.",
              "Llene el formulario de depósito directo para poder recibir su pago."
            ]
          },
          {
            type: "links",
            title: "Abrir una guía",
            items: [
              { href: "pickup.html", title: "Recoger paquetes", sub: "Horarios, escaneo, conteo, código de salida" },
              { href: "pod.html", title: "Entrega y POD", sub: "Requisitos de las fotos" },
              { href: "returns.html", title: "Devolución de paquetes", sub: "24 horas y la multa de $65" },
              { href: "missing.html", title: "Falta un paquete o es el equivocado", sub: "Avise al encargado el mismo día" },
              { href: "payment.html", title: "Pago y horario", sub: "Formulario de depósito directo" },
              { href: "support.html", title: "Contactar ayuda para conductores", sub: "Teléfono, WhatsApp y mensaje" }
            ]
          }
        ]
      }
    }
  }
};
