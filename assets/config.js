/* DEL × SpeedX FAY Driver Center — settings a non-coder can edit.
   Change the values between quotes. Leave a value as "" to hide it.
   Do not invent phone numbers. Leave support and payday blank until DEL confirms them.

   中文：只改引号里的内容。电话和发薪日先留空，等公司确认后再填。不要编造号码。
*/
window.DEL_CONFIG = {
  /* Official direct-deposit form. Spanish opens the same form with ?lang=es. */
  paymentFormUrl: "https://del-express.github.io/del-driver-payment-info/",
  paymentFormUrlEs: "https://del-express.github.io/del-driver-payment-info/?lang=es",

  /* TODO: real Driver Support contacts from DEL. Leave these blank until then.
     phone: plus sign, country code, and number (drivers see this and tap to call)
     whatsapp: country code and number, digits only
     sms: same shape as phone
     Do not invent a number.
  */
  support: {
    phone: "",
    whatsapp: "",
    sms: ""
  },

  /* TODO: payday and weekly schedule, in the driver's language.
     en: "Paid every Friday. The weekly schedule is posted at the desk."
     es: "El pago es los viernes. El horario de la semana está en el escritorio."
     zh: "每周五发薪。每周排班贴在桌上。"
  */
  payday: {
    en: "",
    es: "",
    zh: ""
  },

  /* One entry per step. photo: path from the site root, e.g. "assets/photos/pickup-arrive.jpg".
     video: an unlisted YouTube link, or "" to hide the player.
     Empty photo shows the "Photo coming soon" placeholder. */
  steps: {
    "pickup-ready": { photo: "", video: "" },
    "pickup-arrive": { photo: "", video: "" },
    "pickup-morning": { photo: "", video: "" },
    "pickup-route": { photo: "", video: "" },
    "pickup-optimize": { photo: "", video: "" },
    "pickup-scan-own": { photo: "", video: "" },
    "pickup-crowd": { photo: "", video: "" },
    "pickup-count": { photo: "", video: "" },
    "pickup-mismatch": { photo: "", video: "" },
    "pickup-damaged": { photo: "", video: "" },
    "pickup-exit": { photo: "", video: "" },
    "pickup-not-yours": { photo: "", video: "" },
    "pickup-after-out": { photo: "", video: "" },
    "returns-app": { photo: "", video: "" },
    "returns-cross": { photo: "", video: "" },
    "returns-bring": { photo: "", video: "" },
    "returns-business": { photo: "", video: "" },
    "pod-overview": { photo: "", video: "" },
    "pod-label": { photo: "", video: "" },
    "pod-address": { photo: "", video: "" },
    "pod-place": { photo: "", video: "" },
    "pod-quality": { photo: "", video: "" },
    "pod-business": { photo: "", video: "" },
    "missing-report": { photo: "", video: "" },
    "missing-damaged": { photo: "", video: "" },
    "missing-wrong": { photo: "", video: "" },
    "signoff-exit": { photo: "", video: "" },
    "reprint-stop": { photo: "", video: "" },
    "reprint-write": { photo: "", video: "" },
    "reprint-cross": { photo: "", video: "" },
    "onboarding-welcome": { photo: "", video: "" }
  }
};
