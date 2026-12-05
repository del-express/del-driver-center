/* Package Pickup preview — new layout text only.
   Every business rule shown on the page is read word for word from
   ../assets/content.js (the live Package Pickup page). This file only holds
   the new step titles, one-line summaries, labels, and the explanations Caker
   gave in chat (TO-DO 147/155, the Start Route approve_code alert, and the
   sign-out sheet columns). App button and screen names stay in English.
   Anything marked "pending" is not a rule yet and waits for Caker. */
window.DEL_PICKUP = {
  address: "100 Ivan Dr",
  /* The street is from DEL's notes (2026-11-28). City and state in this map
     link are an assumption (Fayetteville, NC) and wait for confirmation. */
  mapUrl: "https://www.google.com/maps/search/?api=1&query=100+Ivan+Dr+Fayetteville+NC",
  en: {
    mark: "Pickup Preview",
    title: "Package Pickup",
    lede: "Follow these steps before leaving the warehouse.",
    morning: "Morning Pickup",
    evening: "Evening",
    warehouse: "FAY Warehouse",
    directions: "Directions",
    safetyMore: "Also in the warehouse",
    stepsTitle: "6 Pickup Steps",
    stepsHint: "Tap any step to view instructions.",
    open: "Show details",
    pending: "Pending Caker's confirmation",
    photoSlot: "Real photo to be added",
    shotSlot: "Real app screenshot to be added",
    sheetSlot: "Real Driver Assignment Sheet photo to be added",
    diagram: "Diagram (not a real screenshot)",
    fromSite: "Rule from the current site",
    steps: [
      { title: "Accept Your Route", short: "Tap Accept only after you arrive at the warehouse." },
      { title: "Find Your Packages", short: "Find the packages for your route in the pickup area." },
      { title: "Scan & Mark", short: "Scan only your own packages and write your route number on each one." },
      { title: "Count Your Packages", short: "Number each package as you scan. Lay them out 10 per column." },
      { title: "Report Missing Packages", short: "Fewer packages than your TO-DO number? Report it before you load." },
      { title: "Sign & Get Exit Code", short: "Sign the sheet, get the code from the dispatcher, then tap Start Route." }
    ],
    s1: {
      dont: "Do not accept your route before you arrive at the warehouse.",
      screen: "In the app, your route card shows **DELIVERY** and your route number (for example 1204-FAY008-batch15221:B), plus **STOPS**, **PARCELS**, and **EST. TIME**. Under it are two buttons: **DECLINE** and the blue **Accept**. **Map View** shows the route on a map.",
      fixed: "Today's route cannot be changed.",
      why: "How routes are assigned"
    },
    s2: {
      how: "How to find your route's spot in the pickup area is not written on the site yet."
    },
    s3: {
      screen: "You scan on the **Loading Scan** screen. It has three tabs: **Not scanned**, **Scanned**, and **Mis-sort**.",
      ask: "Not sure what number to write today? Ask the warehouse manager.",
      optNote: "Optimize: this is the current site's wording, kept as is. Caker will confirm the latest Optimize policy."
    },
    s4: {
      then: "When you finish, count how many packages you have."
    },
    s5: {
      read: "Open **Loading Scan** and look at the **Scanned** tab. In **Scanned (147/155)**, the first number, **147**, is your TO-DO number: how many packages you should have today.",
      rule: "Count the packages you actually have. If you have fewer than your TO-DO number, packages are missing. Report how many are missing before you leave.",
      exH: "Example",
      exTodo: "TO-DO number",
      exCount: "You counted",
      exMiss: "Missing",
      exDo: "Report 2 missing packages before you leave.",
      toSheet: "Write the missing packages on the Driver Assignment Sheet in Step 6.",
      callout: "147 = your TO-DO number"
    },
    s6: {
      sheetH: "How to fill in the sheet",
      sheetName: "This is the Driver Assignment Sheet. Its title is **SpeedX Driver Route Assignment Summary – batch#**. Each row is one route.",
      rows: [
        "Find the row with your **route** and **SUB** (for example 15 and C).",
        "**NAME**: write your name.",
        "**SCAN-VOLUME**: write your TO-DO number. This is the **Scanned** number in Loading Scan, for example 147.",
        "**Miss packages#**: write the missing package numbers, for example 29/64. No missing packages? Leave it blank.",
        "**SIGN**: sign your name."
      ],
      codeH: "Get your exit code",
      code: [
        "After you sign, ask the local dispatcher for your exit code (the **approve_code**).",
        "In the app, tap **Start Route**. An **Alert** opens: \"you need to contact the local dispatcher to get the approve_code before starting route\".",
        "Type the code in the box and tap **Submit**."
      ],
      fill: "You fill in",
      missNo: "Missing package numbers",
      missPending: "Which number this is (the stop number or the number written on the package) is not decided yet.",
      sample: "Alex Sample"
    },
    missingBtn: "Missing or Wrong Packages",
    leaveTitle: "Before You Leave",
    leave: [
      ["All packages counted", "Step 4"],
      ["Missing packages reported", "Step 5 · Miss packages#"],
      ["Assignment Sheet signed", "Step 6 · NAME, SCAN-VOLUME, SIGN"],
      ["Exit code received", "Step 6 · approve_code from the dispatcher"]
    ],
    probTitle: "Having a Problem?",
    probHint: "Tap your problem to see what to do.",
    probs: {
      late: "I'm running late",
      noroute: "I don't have a route",
      notfound: "I can't find my packages",
      missing: "Packages are missing",
      wrong: "Wrong or damaged package",
      crowded: "The pickup area is too crowded",
      exitcode: "Exit code problem"
    },
    noroute: "Drivers without a route who want to deliver can contact WhatsApp Support or come to the warehouse after 8:00 AM to check for remaining routes (first come, first served).",
    notfound: "What to do when you cannot find your packages is not written on the site yet.",
    notfoundStep: "Still missing after you count? Report them as missing packages (Step 5).",
    exitcode: "You get the exit code (approve_code) only after you sign the sheet. Ask the local dispatcher for it, type it in the Start Route alert, and tap Submit.",
    exitPending: "What to do if the dispatcher is not there or the code does not work is not written on the site yet.",
    goStep: "Go to Step {n}",
    morePages: "More",
    policiesLink: ["Policies & Safety", "Route assignment, attendance, fines"],
    missingLink: ["Missing / Wrong Package", "Package exceptions"],
    previewEntry: ["New: Package Pickup preview", "Six steps, Before You Leave, Having a Problem?"],
    routePolicy: "Route assignment & priority"
  },
  es: {
    mark: "Vista previa: Recogida",
    title: "Recoger paquetes",
    lede: "Siga estos pasos antes de salir del almacén.",
    morning: "Recogida en la mañana",
    evening: "Recogida en la tarde",
    warehouse: "Almacén FAY",
    directions: "Cómo llegar",
    safetyMore: "También en el almacén",
    stepsTitle: "6 pasos de recogida",
    stepsHint: "Toque un paso para ver las instrucciones.",
    open: "Ver detalles",
    pending: "Pendiente de confirmación de Caker",
    photoSlot: "Foto real pendiente",
    shotSlot: "Captura real de la app pendiente",
    sheetSlot: "Foto real de la hoja de asignación pendiente",
    diagram: "Diagrama (no es una captura real)",
    fromSite: "Regla del sitio actual",
    steps: [
      { title: "Acepte su ruta", short: "Toque Accept solo cuando llegue al almacén." },
      { title: "Encuentre sus paquetes", short: "Busque los paquetes de su ruta en el área de recogida." },
      { title: "Escanee y marque", short: "Escanee solo sus paquetes y escriba su número de ruta en cada uno." },
      { title: "Cuente sus paquetes", short: "Numere cada paquete al escanearlo. Póngalos en columnas de 10." },
      { title: "Reporte los paquetes que faltan", short: "¿Tiene menos paquetes que su número TO-DO? Repórtelo antes de cargar." },
      { title: "Firme y pida el código de salida", short: "Firme la hoja, pida el código al despachador y toque Start Route." }
    ],
    s1: {
      dont: "No acepte su ruta antes de llegar al almacén.",
      screen: "En la app, la tarjeta de su ruta muestra **DELIVERY** y su número de ruta (por ejemplo 1204-FAY008-batch15221:B), además de **STOPS**, **PARCELS** y **EST. TIME**. Debajo hay dos botones: **DECLINE** y el botón azul **Accept**. **Map View** muestra la ruta en un mapa.",
      fixed: "La ruta del día no se puede cambiar.",
      why: "Cómo se asignan las rutas"
    },
    s2: {
      how: "El sitio todavía no explica cómo encontrar el lugar de su ruta en el área de recogida."
    },
    s3: {
      screen: "Se escanea en la pantalla **Loading Scan**. Tiene tres pestañas: **Not scanned**, **Scanned** y **Mis-sort**.",
      ask: "¿No sabe qué número escribir hoy? Pregunte al encargado del almacén.",
      optNote: "Optimize: este es el texto actual del sitio, sin cambios. Caker confirmará la política más reciente sobre Optimize."
    },
    s4: {
      then: "Al terminar, cuente cuántos paquetes tiene."
    },
    s5: {
      read: "Abra **Loading Scan** y mire la pestaña **Scanned**. En **Scanned (147/155)**, el primer número, **147**, es su número TO-DO: los paquetes que debe tener hoy.",
      rule: "Cuente los paquetes que tiene de verdad. Si tiene menos que su número TO-DO, faltan paquetes. Reporte cuántos faltan antes de salir.",
      exH: "Ejemplo",
      exTodo: "Número TO-DO",
      exCount: "Usted contó",
      exMiss: "Faltan",
      exDo: "Reporte 2 paquetes que faltan antes de salir.",
      toSheet: "Escriba los paquetes que faltan en la hoja de asignación del paso 6.",
      callout: "147 = su número TO-DO"
    },
    s6: {
      sheetH: "Cómo llenar la hoja",
      sheetName: "Es la Driver Assignment Sheet (hoja de asignación). Se titula **SpeedX Driver Route Assignment Summary – batch#**. Cada fila es una ruta.",
      rows: [
        "Busque la fila de su **route** y **SUB** (por ejemplo 15 y C).",
        "**NAME**: escriba su nombre.",
        "**SCAN-VOLUME**: escriba su número TO-DO. Es el número de **Scanned** en Loading Scan, por ejemplo 147.",
        "**Miss packages#**: escriba los números de los paquetes que faltan, por ejemplo 29/64. ¿No falta ninguno? Déjelo en blanco.",
        "**SIGN**: firme."
      ],
      codeH: "Pida su código de salida",
      code: [
        "Después de firmar, pida al despachador local (dispatcher) su código de salida (el **approve_code**).",
        "En la app, toque **Start Route**. Se abre un **Alert**: \"you need to contact the local dispatcher to get the approve_code before starting route\".",
        "Escriba el código en la casilla y toque **Submit**."
      ],
      fill: "Lo llena usted",
      missNo: "Números de los paquetes que faltan",
      missPending: "Todavía no está definido qué número es (el número de parada o el número escrito en el paquete).",
      sample: "Alex Sample"
    },
    missingBtn: "Paquetes que faltan o equivocados",
    leaveTitle: "Antes de salir",
    leave: [
      ["Todos los paquetes contados", "Paso 4"],
      ["Paquetes que faltan reportados", "Paso 5 · Miss packages#"],
      ["Hoja de asignación firmada", "Paso 6 · NAME, SCAN-VOLUME, SIGN"],
      ["Código de salida recibido", "Paso 6 · approve_code del despachador"]
    ],
    probTitle: "¿Tiene un problema?",
    probHint: "Toque su problema para ver qué hacer.",
    probs: {
      late: "Voy a llegar tarde",
      noroute: "No tengo ruta",
      notfound: "No encuentro mis paquetes",
      missing: "Faltan paquetes",
      wrong: "Paquete equivocado o dañado",
      crowded: "El área de recogida está muy llena",
      exitcode: "Problema con el código de salida"
    },
    noroute: "Los conductores sin ruta que quieran repartir pueden contactar al Soporte de WhatsApp o venir al almacén después de las 8:00 AM para ver si quedan rutas disponibles (por orden de llegada).",
    notfound: "El sitio todavía no explica qué hacer si no encuentra sus paquetes.",
    notfoundStep: "¿Siguen faltando después de contar? Repórtelos como paquetes que faltan (paso 5).",
    exitcode: "El código de salida (approve_code) se entrega solo después de firmar la hoja. Pídalo al despachador local, escríbalo en el aviso de Start Route y toque Submit.",
    exitPending: "El sitio todavía no explica qué hacer si el despachador no está o el código no funciona.",
    goStep: "Ir al paso {n}",
    morePages: "Más",
    policiesLink: ["Políticas y seguridad", "Asignación de rutas, asistencia, multas"],
    missingLink: ["Falta un paquete o es el equivocado", "Excepciones"],
    previewEntry: ["Nuevo: vista previa de Recoger paquetes", "Seis pasos, Antes de salir, ¿Tiene un problema?"],
    routePolicy: "Asignación y prioridad de rutas"
  },
  zh: {
    mark: "取货预览",
    title: "取货",
    lede: "离开仓库前，请按以下步骤完成取货。",
    morning: "早上取货",
    evening: "晚上取货",
    warehouse: "FAY 仓库",
    directions: "导航",
    safetyMore: "仓库内还要遵守",
    stepsTitle: "取货 6 步",
    stepsHint: "点任意一步查看说明。",
    open: "展开说明",
    pending: "待 Caker 确认",
    photoSlot: "真实照片待放入",
    shotSlot: "真实 App 截图待放入",
    sheetSlot: "真实签字表照片待放入",
    diagram: "示意图（不是真实截图）",
    fromSite: "现有网站规定",
    steps: [
      { title: "接受线路", short: "到了仓库再点 Accept。" },
      { title: "找到你的包裹", short: "在取货区找到你这条线路的包裹。" },
      { title: "扫描并写编号", short: "只扫自己的包裹，每个包裹写上线路编号。" },
      { title: "清点包裹", short: "边扫边给包裹编号，每列 10 个摆好。" },
      { title: "报告缺件", short: "包裹比 TO-DO 数少？装车前就要报告。" },
      { title: "签字并领取出门码", short: "在表上签字，找调度员拿码，再点 Start Route。" }
    ],
    s1: {
      dont: "不要在到达仓库之前接受线路。",
      screen: "App 里的线路卡片上写着 **DELIVERY** 和线路号（例如 1204-FAY008-batch15221:B），还有 **STOPS**（站数）、**PARCELS**（件数）和 **EST. TIME**（预计用时）。下面有两个按钮：**DECLINE** 和蓝色的 **Accept**。点 **Map View** 可以在地图上看线路。",
      fixed: "当天路线不能更改。",
      why: "线路是怎么分配的"
    },
    s2: {
      how: "怎么在取货区找到自己线路的位置，网站上还没有写。"
    },
    s3: {
      screen: "扫描在 **Loading Scan** 页面进行。页面上有三个标签：**Not scanned**（未扫）、**Scanned**（已扫）和 **Mis-sort**。",
      ask: "不确定今天写什么编号？问仓库经理。",
      optNote: "Optimize：这是现有网站的原话，没有改动。最新的 Optimize 操作政策由 Caker 确认。"
    },
    s4: {
      then: "摆完以后，数一下你一共有多少件。"
    },
    s5: {
      read: "打开 **Loading Scan**，看 **Scanned** 那个标签。比如 **Scanned (147/155)**，前面的 **147** 就是你的 TO-DO 数，也就是你今天应该拿到的包裹数。",
      rule: "数一下你手上实际有多少件。比 TO-DO 数少，就是缺件。出发前必须报告缺了几件。",
      exH: "举例",
      exTodo: "TO-DO 数",
      exCount: "你数出来",
      exMiss: "缺件",
      exDo: "出发前报告缺 2 件。",
      toSheet: "缺的包裹写在第 6 步的签字表上。",
      callout: "147 = 你的 TO-DO 数"
    },
    s6: {
      sheetH: "签字表怎么填",
      sheetName: "签字表就是司机分配表（Driver Assignment Sheet），表头是 **SpeedX Driver Route Assignment Summary – batch#**，每一行是一条线路。",
      rows: [
        "找到你的 **route** 和 **SUB** 那一行（例如 15 和 C）。",
        "**NAME**：写你的名字。",
        "**SCAN-VOLUME**：写你的 TO-DO 数，也就是 Loading Scan 里 **Scanned** 的数字，例如 147。",
        "**Miss packages#**：写缺件编号，例如 29/64。没有缺件就留空。",
        "**SIGN**：签名。"
      ],
      codeH: "领取出门码",
      code: [
        "签完字，找当地调度员（dispatcher）要出门码，也就是 **approve_code**。",
        "在 App 里点 **Start Route**，会弹出 **Alert**：「you need to contact the local dispatcher to get the approve_code before starting route」。",
        "把码填进输入框，点 **Submit**。"
      ],
      fill: "司机填写",
      missNo: "缺件编号",
      missPending: "缺件编号具体指什么号（站号，还是包裹上手写的号），还没有确定。",
      sample: "Alex Sample"
    },
    missingBtn: "缺件或错件",
    leaveTitle: "离开前核对",
    leave: [
      ["所有包裹已清点", "第 4 步"],
      ["缺件已报告", "第 5 步 · Miss packages#"],
      ["签字表已签字", "第 6 步 · NAME、SCAN-VOLUME、SIGN"],
      ["已拿到出门码", "第 6 步 · 向调度员要 approve_code"]
    ],
    probTitle: "遇到问题？",
    probHint: "点你遇到的问题，查看怎么处理。",
    probs: {
      late: "我要迟到了",
      noroute: "我没有线路",
      notfound: "找不到我的包裹",
      missing: "缺件",
      wrong: "错件或包裹破损",
      crowded: "取货区太挤",
      exitcode: "出门码问题"
    },
    noroute: "没有线路但想派送的司机，可以联系 WhatsApp 客服，或 8:00 后到仓库看是否还有剩余线路（先到先得）。",
    notfound: "找不到包裹该怎么办，网站上还没有写。",
    notfoundStep: "清点后还是少？按缺件报告（第 5 步）。",
    exitcode: "签完字才能拿到出门码（approve_code）。找当地调度员要码，在 Start Route 弹框里填进去，再点 Submit。",
    exitPending: "调度员不在、或者码用不了怎么办，网站上还没有写。",
    goStep: "去第 {n} 步",
    morePages: "更多",
    policiesLink: ["规章与安全", "线路分配、出勤、罚款"],
    missingLink: ["缺件 / 错件", "包裹异常"],
    previewEntry: ["新：取货页面预览", "取货 6 步、离开前核对、遇到问题？"],
    routePolicy: "线路分配与优先级"
  }
};
