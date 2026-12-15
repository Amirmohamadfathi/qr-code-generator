/* QR Code Generator — bilingual EN/FA, dark/light, localStorage history.
   Pure payload builders are exported for Node tests; DOM code only runs in a browser. */

"use strict";

/* ---------------- Translations ---------------- */
const TRANSLATIONS = {
  en: {
    appTitle: "QR Code Generator",
    appSubtitle: "Create QR codes for links, Wi-Fi, contacts and more",
    langToggle: "فارسی",
    contentType: "Content type",
    typeText: "URL / Text",
    typeWifi: "Wi-Fi",
    typeEmail: "Email",
    typePhone: "Phone",
    typeSms: "SMS",
    typeVcard: "Contact (vCard)",
    labelText: "URL or text",
    phText: "https://example.com",
    labelSsid: "Network name (SSID)",
    labelWifiPassword: "Password",
    labelSecurity: "Security",
    securityNone: "None (open)",
    labelHidden: "Hidden network",
    labelEmail: "Email address",
    labelSubject: "Subject",
    labelBody: "Message",
    labelPhone: "Phone number",
    labelMessage: "Message",
    labelName: "Full name",
    labelOrg: "Organization",
    labelTitle: "Job title",
    labelWebsite: "Website",
    bytes: "bytes",
    capacityOf: "of max",
    tooLong: "This content is too long for the selected error-correction level. Shorten it or choose a lower level.",
    styleOptions: "Style options",
    labelSize: "Size",
    labelMargin: "Margin",
    labelForeground: "Foreground color",
    labelBackground: "Background color",
    labelErrorLevel: "Error correction",
    preview: "Preview",
    placeholder: "Start typing to generate your QR code",
    libError: "The QR library failed to load. Check your connection and reload the page.",
    payloadLabel: "Encoded content",
    downloadPng: "Download PNG",
    copyImage: "Copy image",
    copyPayload: "Copy content",
    history: "Recent codes",
    clearHistory: "Clear history",
    historyEmpty: "No codes yet. Generated codes will appear here.",
    footerText: "Built by Amir Mohammad Fathi · Open source on GitHub",
    toastDownloaded: "PNG downloaded.",
    toastCopiedImage: "Image copied to clipboard.",
    toastCopiedPayload: "Content copied to clipboard.",
    toastCopyUnsupported: "Copying images is not supported in this browser.",
    toastCopyFailed: "Copy failed. Please try again.",
    toastRestored: "Restored from history.",
    toastCleared: "History cleared."
  },
  fa: {
    appTitle: "سازنده کد QR",
    appSubtitle: "ساخت کد QR برای لینک، وای‌فای، مخاطب و موارد دیگر",
    langToggle: "English",
    contentType: "نوع محتوا",
    typeText: "لینک / متن",
    typeWifi: "وای‌فای",
    typeEmail: "ایمیل",
    typePhone: "تلفن",
    typeSms: "پیامک",
    typeVcard: "مخاطب (vCard)",
    labelText: "لینک یا متن",
    phText: "https://example.com",
    labelSsid: "نام شبکه (SSID)",
    labelWifiPassword: "رمز عبور",
    labelSecurity: "نوع امنیت",
    securityNone: "بدون رمز (باز)",
    labelHidden: "شبکه مخفی",
    labelEmail: "نشانی ایمیل",
    labelSubject: "موضوع",
    labelBody: "متن پیام",
    labelPhone: "شماره تلفن",
    labelMessage: "متن پیامک",
    labelName: "نام کامل",
    labelOrg: "سازمان",
    labelTitle: "سمت شغلی",
    labelWebsite: "وب‌سایت",
    bytes: "بایت",
    capacityOf: "از حداکثر",
    tooLong: "این محتوا برای سطح تصحیح خطای انتخاب‌شده بیش از حد طولانی است. آن را کوتاه کنید یا سطح پایین‌تری انتخاب کنید.",
    styleOptions: "گزینه‌های ظاهری",
    labelSize: "اندازه",
    labelMargin: "حاشیه",
    labelForeground: "رنگ پیش‌زمینه",
    labelBackground: "رنگ پس‌زمینه",
    labelErrorLevel: "تصحیح خطا",
    preview: "پیش‌نمایش",
    placeholder: "برای ساخت کد QR شروع به تایپ کنید",
    libError: "بارگذاری کتابخانه QR ناموفق بود. اتصال خود را بررسی و صفحه را دوباره بارگذاری کنید.",
    payloadLabel: "محتوای رمزگذاری‌شده",
    downloadPng: "دانلود PNG",
    copyImage: "کپی تصویر",
    copyPayload: "کپی محتوا",
    history: "کدهای اخیر",
    clearHistory: "پاک‌کردن تاریخچه",
    historyEmpty: "هنوز کدی ساخته نشده است. کدهای ساخته‌شده اینجا نمایش داده می‌شوند.",
    footerText: "ساخته‌شده توسط امیرمحمد فتحی · متن‌باز در گیت‌هاب",
    toastDownloaded: "فایل PNG دانلود شد.",
    toastCopiedImage: "تصویر در حافظه کپی شد.",
    toastCopiedPayload: "محتوا در حافظه کپی شد.",
    toastCopyUnsupported: "کپی تصویر در این مرورگر پشتیبانی نمی‌شود.",
    toastCopyFailed: "کپی ناموفق بود. دوباره تلاش کنید.",
    toastRestored: "از تاریخچه بازیابی شد.",
    toastCleared: "تاریخچه پاک شد."
  }
};

/* Max byte-mode capacity of a version-40 QR code per error-correction level. */
const QR_CAPACITY_BYTES = { L: 2953, M: 2331, Q: 1663, H: 1273 };

/* ---------------- Payload builders (pure) ---------------- */
function escapeWifi(value) {
  return String(value == null ? "" : value).replace(/([\\;,:"'])/g, "\\$1");
}

function buildTextPayload(text) {
  return String(text == null ? "" : text).trim();
}

function buildWifiPayload(fields) {
  const ssid = escapeWifi(fields.ssid);
  const security = fields.security || "WPA";
  let payload = "WIFI:T:" + security + ";S:" + ssid + ";";
  if (security !== "nopass") {
    payload += "P:" + escapeWifi(fields.password) + ";";
  }
  if (fields.hidden) {
    payload += "H:true;";
  }
  return payload + ";";
}

function buildEmailPayload(fields) {
  const address = String(fields.address || "").trim();
  const params = [];
  if (fields.subject) params.push("subject=" + encodeURIComponent(fields.subject));
  if (fields.body) params.push("body=" + encodeURIComponent(fields.body));
  return "mailto:" + address + (params.length ? "?" + params.join("&") : "");
}

function buildPhonePayload(number) {
  return "tel:" + String(number || "").replace(/[\s()-]/g, "");
}

function buildSmsPayload(fields) {
  const number = String(fields.number || "").replace(/[\s()-]/g, "");
  const message = String(fields.message || "");
  return "SMSTO:" + number + (message ? ":" + message : "");
}

function escapeVcard(value) {
  return String(value == null ? "" : value)
    .replace(/\\/g, "\\\\")
    .replace(/;/g, "\\;")
    .replace(/,/g, "\\,")
    .replace(/\n/g, "\\n");
}

function buildVcardPayload(fields) {
  const name = escapeVcard(fields.name);
  const lines = ["BEGIN:VCARD", "VERSION:3.0", "FN:" + name, "N:" + name + ";;;;"];
  if (fields.org) lines.push("ORG:" + escapeVcard(fields.org));
  if (fields.title) lines.push("TITLE:" + escapeVcard(fields.title));
  if (fields.phone) lines.push("TEL;TYPE=CELL:" + escapeVcard(fields.phone));
  if (fields.email) lines.push("EMAIL:" + escapeVcard(fields.email));
  if (fields.url) lines.push("URL:" + escapeVcard(fields.url));
  lines.push("END:VCARD");
  return lines.join("\n");
}

function buildPayload(type, fields) {
  switch (type) {
    case "wifi": return buildWifiPayload(fields);
    case "email": return buildEmailPayload(fields);
    case "phone": return buildPhonePayload(fields.number);
    case "sms": return buildSmsPayload(fields);
    case "vcard": return buildVcardPayload(fields);
    default: return buildTextPayload(fields.text);
  }
}

function utf8ByteLength(text) {
  if (typeof TextEncoder !== "undefined") {
    return new TextEncoder().encode(text).length;
  }
  return unescape(encodeURIComponent(text)).length;
}

/* ---------------- Browser app ---------------- */
if (typeof document !== "undefined") {
  const $ = (id) => document.getElementById(id);
  const HISTORY_KEY = "qrgen-history";
  const THEME_KEY = "qrgen-theme";
  const LANG_KEY = "qrgen-lang";
  const HISTORY_LIMIT = 12;

  let lang = localStorage.getItem(LANG_KEY) || "en";
  let activeType = "text";
  let currentPayload = "";
  let currentCanvas = null;
  let toastTimer = null;

  const t = (key) => (TRANSLATIONS[lang] && TRANSLATIONS[lang][key]) || TRANSLATIONS.en[key] || key;

  function applyLanguage() {
    document.documentElement.lang = lang === "fa" ? "fa" : "en";
    document.documentElement.dir = lang === "fa" ? "rtl" : "ltr";
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      el.textContent = t(el.getAttribute("data-i18n"));
    });
    document.querySelectorAll("[data-i18n-ph]").forEach((el) => {
      el.placeholder = t(el.getAttribute("data-i18n-ph"));
    });
    localStorage.setItem(LANG_KEY, lang);
    updateCounter();
    renderHistory();
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    $("themeIconMoon").hidden = theme === "light";
    $("themeIconSun").hidden = theme !== "light";
    localStorage.setItem(THEME_KEY, theme);
  }

  function showToast(message) {
    const toast = $("toast");
    toast.textContent = message;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { toast.textContent = ""; }, 2600);
  }

  function readFields() {
    return {
      text: $("textInput").value,
      ssid: $("wifiSsid").value,
      password: $("wifiPassword").value,
      security: $("wifiSecurity").value,
      hidden: $("wifiHidden").checked,
      address: $("emailAddress").value,
      subject: $("emailSubject").value,
      body: $("emailBody").value,
      number: activeType === "sms" ? $("smsNumber").value : $("phoneNumber").value,
      message: $("smsMessage").value,
      name: $("vcardName").value,
      phone: $("vcardPhone").value,
      email: $("vcardEmail").value,
      org: $("vcardOrg").value,
      title: $("vcardTitle").value,
      url: $("vcardUrl").value
    };
  }

  function isPayloadMeaningful(type, payload, fields) {
    if (!payload) return false;
    if (type === "wifi") return fields.ssid.trim().length > 0;
    if (type === "email") return fields.address.trim().length > 0;
    if (type === "phone") return fields.number.trim().length > 0;
    if (type === "sms") return fields.number.trim().length > 0;
    if (type === "vcard") return fields.name.trim().length > 0;
    return payload.trim().length > 0;
  }

  function updateCounter() {
    const bytes = utf8ByteLength(currentPayload);
    const level = $("errorLevel").value;
    const capacity = QR_CAPACITY_BYTES[level];
    $("byteCounter").textContent = String(bytes);
    $("capacityHint").textContent = "(" + t("capacityOf") + " " + capacity + ")";
    $("capacityWarning").hidden = bytes <= capacity;
  }

  function renderQr() {
    const fields = readFields();
    currentPayload = buildPayload(activeType, fields);
    const meaningful = isPayloadMeaningful(activeType, currentPayload, fields);
    const box = $("qrBox");
    box.innerHTML = "";
    currentCanvas = null;

    $("payloadText").textContent = meaningful ? currentPayload : "—";
    $("qrPlaceholder").hidden = meaningful;
    updateCounter();

    const buttonsEnabled = meaningful && typeof QRCode !== "undefined";
    $("downloadBtn").disabled = !buttonsEnabled;
    $("copyImageBtn").disabled = !buttonsEnabled;
    $("copyPayloadBtn").disabled = !meaningful;

    if (typeof QRCode === "undefined") {
      $("qrError").hidden = false;
      return;
    }
    $("qrError").hidden = true;
    if (!meaningful) return;

    const level = $("errorLevel").value;
    if (utf8ByteLength(currentPayload) > QR_CAPACITY_BYTES[level]) return;

    const size = parseInt($("sizeRange").value, 10);
    new QRCode(box, {
      text: currentPayload,
      width: size,
      height: size,
      colorDark: $("fgColor").value,
      colorLight: $("bgColor").value,
      correctLevel: QRCode.CorrectLevel[level]
    });
    currentCanvas = box.querySelector("canvas");
  }

  function buildExportCanvas() {
    if (!currentCanvas) return null;
    const size = parseInt($("sizeRange").value, 10);
    const margin = parseInt($("marginRange").value, 10);
    const canvas = document.createElement("canvas");
    canvas.width = size + margin * 2;
    canvas.height = size + margin * 2;
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = $("bgColor").value;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(currentCanvas, margin, margin, size, size);
    return canvas;
  }

  function saveToHistory() {
    if (!currentPayload) return;
    let history = [];
    try { history = JSON.parse(localStorage.getItem(HISTORY_KEY)) || []; } catch (e) { history = []; }
    history = history.filter((item) => item.payload !== currentPayload);
    history.unshift({
      payload: currentPayload,
      type: activeType,
      timestamp: Date.now(),
      fields: readFields()
    });
    localStorage.setItem(HISTORY_KEY, JSON.stringify(history.slice(0, HISTORY_LIMIT)));
    renderHistory();
  }

  function restoreFields(item) {
    const f = item.fields || {};
    activeType = item.type || "text";
    document.querySelectorAll("#typeTabs .tab").forEach((tab) => {
      tab.classList.toggle("active", tab.getAttribute("data-type") === activeType);
    });
    document.querySelectorAll(".pane").forEach((pane) => {
      pane.classList.toggle("active", pane.getAttribute("data-pane") === activeType);
    });
    $("textInput").value = f.text || "";
    $("wifiSsid").value = f.ssid || "";
    $("wifiPassword").value = f.password || "";
    $("wifiSecurity").value = f.security || "WPA";
    $("wifiHidden").checked = Boolean(f.hidden);
    $("emailAddress").value = f.address || "";
    $("emailSubject").value = f.subject || "";
    $("emailBody").value = f.body || "";
    $("phoneNumber").value = f.number || "";
    $("smsNumber").value = f.number || "";
    $("smsMessage").value = f.message || "";
    $("vcardName").value = f.name || "";
    $("vcardPhone").value = f.phone || "";
    $("vcardEmail").value = f.email || "";
    $("vcardOrg").value = f.org || "";
    $("vcardTitle").value = f.title || "";
    $("vcardUrl").value = f.url || "";
    renderQr();
    showToast(t("toastRestored"));
  }

  function renderHistory() {
    let history = [];
    try { history = JSON.parse(localStorage.getItem(HISTORY_KEY)) || []; } catch (e) { history = []; }
    const list = $("historyList");
    list.innerHTML = "";
    $("historyEmpty").hidden = history.length > 0;
    const typeKeys = { text: "typeText", wifi: "typeWifi", email: "typeEmail", phone: "typePhone", sms: "typeSms", vcard: "typeVcard" };
    history.forEach((item) => {
      const li = document.createElement("li");
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "history-item";
      const payloadSpan = document.createElement("span");
      payloadSpan.className = "history-payload";
      payloadSpan.dir = "ltr";
      payloadSpan.textContent = item.payload;
      const badge = document.createElement("span");
      badge.className = "badge";
      badge.textContent = t(typeKeys[item.type] || "typeText");
      const meta = document.createElement("span");
      meta.className = "history-meta";
      meta.textContent = new Date(item.timestamp).toLocaleString(lang === "fa" ? "fa-IR" : "en-US");
      btn.appendChild(payloadSpan);
      btn.appendChild(badge);
      btn.appendChild(meta);
      btn.addEventListener("click", () => restoreFields(item));
      li.appendChild(btn);
      list.appendChild(li);
    });
  }

  function init() {
    applyTheme(localStorage.getItem(THEME_KEY) || "dark");
    applyLanguage();

    document.querySelectorAll("#typeTabs .tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        activeType = tab.getAttribute("data-type");
        document.querySelectorAll("#typeTabs .tab").forEach((el) => el.classList.toggle("active", el === tab));
        document.querySelectorAll(".pane").forEach((pane) => {
          pane.classList.toggle("active", pane.getAttribute("data-pane") === activeType);
        });
        renderQr();
      });
    });

    const inputs = [
      "textInput", "wifiSsid", "wifiPassword", "wifiSecurity", "wifiHidden",
      "emailAddress", "emailSubject", "emailBody", "phoneNumber",
      "smsNumber", "smsMessage", "vcardName", "vcardPhone", "vcardEmail",
      "vcardOrg", "vcardTitle", "vcardUrl", "fgColor", "bgColor", "errorLevel"
    ];
    inputs.forEach((id) => {
      $(id).addEventListener("input", renderQr);
      $(id).addEventListener("change", renderQr);
    });

    $("sizeRange").addEventListener("input", () => {
      $("sizeOutput").textContent = $("sizeRange").value;
      renderQr();
    });
    $("marginRange").addEventListener("input", () => {
      $("marginOutput").textContent = $("marginRange").value;
    });

    $("downloadBtn").addEventListener("click", () => {
      const canvas = buildExportCanvas();
      if (!canvas) return;
      const link = document.createElement("a");
      link.download = "qrcode.png";
      link.href = canvas.toDataURL("image/png");
      link.click();
      saveToHistory();
      showToast(t("toastDownloaded"));
    });

    $("copyImageBtn").addEventListener("click", async () => {
      const canvas = buildExportCanvas();
      if (!canvas) return;
      if (!navigator.clipboard || typeof ClipboardItem === "undefined") {
        showToast(t("toastCopyUnsupported"));
        return;
      }
      try {
        const blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/png"));
        await navigator.clipboard.write([new ClipboardItem({ "image/png": blob })]);
        saveToHistory();
        showToast(t("toastCopiedImage"));
      } catch (e) {
        showToast(t("toastCopyFailed"));
      }
    });

    $("copyPayloadBtn").addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(currentPayload);
        saveToHistory();
        showToast(t("toastCopiedPayload"));
      } catch (e) {
        showToast(t("toastCopyFailed"));
      }
    });

    $("clearHistoryBtn").addEventListener("click", () => {
      localStorage.removeItem(HISTORY_KEY);
      renderHistory();
      showToast(t("toastCleared"));
    });

    $("themeToggle").addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme");
      applyTheme(current === "light" ? "dark" : "light");
    });

    $("langToggle").addEventListener("click", () => {
      lang = lang === "fa" ? "en" : "fa";
      applyLanguage();
    });

    renderQr();
    renderHistory();
  }

  document.addEventListener("DOMContentLoaded", init);
}

/* ---------------- Node export (for tests) ---------------- */
if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    TRANSLATIONS,
    QR_CAPACITY_BYTES,
    escapeWifi,
    buildTextPayload,
    buildWifiPayload,
    buildEmailPayload,
    buildPhonePayload,
    buildSmsPayload,
    buildVcardPayload,
    buildPayload,
    utf8ByteLength
  };
}
