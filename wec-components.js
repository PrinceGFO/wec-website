// wec-components.js — Hardened Cross-Page Components for Worldstanprax (WECL)
document.addEventListener("DOMContentLoaded", function () {
  var header = document.querySelector("header");
  var headerContainer = document.querySelector("header > div");
  var rawPage = window.location.pathname.split("/").pop() || "index.html";
  var currentPage = rawPage.endsWith(".html") ? rawPage : rawPage + ".html";

  // 1. Inject New Links into Desktop Nav Automatically
  var desktopNav = document.querySelector("header nav");
  if (desktopNav && !desktopNav.querySelector('a[href="calculator.html"]')) {
    if (desktopNav.classList.contains("gap-8")) {
      desktopNav.classList.replace("gap-8", "gap-6");
    }

    var newLinks = [
      { href: "calculator.html", label: "Savings Calculator" },
      { href: "procurement.html", label: "Procurement & HSE" }
    ];

    var quoteBtn = desktopNav.querySelector('a[href="contact.html"]');
    newLinks.forEach(function (item) {
      var a = document.createElement("a");
      a.href = item.href;
      a.textContent = item.label;

      if (currentPage === item.href) {
        a.className = "text-wecBlue font-bold border-b-2 border-wecRed pb-1";
        a.style.color = "#C82333";
        a.style.borderBottom = "2px solid #C82333";
        a.style.paddingBottom = "4px";
      } else {
        a.className = "hover:text-wecBlue transition";
      }

      if (quoteBtn) {
        desktopNav.insertBefore(a, quoteBtn);
      } else {
        desktopNav.appendChild(a);
      }
    });
  }

  // 2. Mobile Hamburger Menu Injection (Safe Across Tailwind & Custom CSS Pages)
  if (header && headerContainer && !document.getElementById("mobile-menu-btn")) {
    var mobileBtn = document.createElement("button");
    mobileBtn.id = "mobile-menu-btn";
    mobileBtn.className = "md:hidden p-2 rounded text-wecBlue hover:bg-slate-100 focus:outline-none";
    mobileBtn.setAttribute("aria-label", "Toggle Menu");
    mobileBtn.style.background = "transparent";
    mobileBtn.style.border = "none";
    mobileBtn.style.cursor = "pointer";
    mobileBtn.innerHTML =
      '<svg style="width:28px;height:28px;" fill="none" stroke="#1B4978" viewBox="0 0 24 24">' +
      '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path>' +
      "</svg>";
    headerContainer.appendChild(mobileBtn);

    var mobileNav = document.createElement("div");
    mobileNav.id = "mobile-nav";
    mobileNav.className = "hidden md:hidden bg-white border-t border-slate-200 px-4 py-4 space-y-3 shadow-lg";
    mobileNav.style.display = "none";
    mobileNav.innerHTML =
      '<a href="index.html" class="block font-medium text-slate-700 hover:text-wecBlue" style="display:block;padding:8px 0;">Home</a>' +
      '<a href="about.html" class="block font-medium text-slate-700 hover:text-wecBlue" style="display:block;padding:8px 0;">About &amp; Matrix</a>' +
      '<a href="services.html" class="block font-medium text-slate-700 hover:text-wecBlue" style="display:block;padding:8px 0;">Services</a>' +
      '<a href="products.html" class="block font-medium text-slate-700 hover:text-wecBlue" style="display:block;padding:8px 0;">Equipment Catalog</a>' +
      '<a href="projects.html" class="block font-medium text-slate-700 hover:text-wecBlue" style="display:block;padding:8px 0;">Projects</a>' +
      '<a href="calculator.html" class="block font-semibold text-wecRed hover:text-wecBlue" style="display:block;padding:8px 0;color:#C82333;font-weight:700;">Savings Calculator</a>' +
      '<a href="procurement.html" class="block font-medium text-slate-700 hover:text-wecBlue" style="display:block;padding:8px 0;">Procurement &amp; HSE</a>' +
      '<a href="contact.html" class="block bg-wecBlue text-white text-center font-semibold py-2.5 rounded" style="display:block;background:#1B4978;color:#fff;text-align:center;padding:10px;border-radius:6px;margin-top:8px;">Request a Quote</a>';
    header.appendChild(mobileNav);

    mobileBtn.addEventListener("click", function () {
      var isHidden = mobileNav.style.display === "none";
      mobileNav.style.display = isHidden ? "block" : "none";
      mobileNav.classList.toggle("hidden", !isHidden);
    });
  }

  // 3. Auto-fill Contact Form from Calculator or Catalog Inquiry
  if (currentPage === "contact.html") {
    var params = new URLSearchParams(window.location.search);
    var inquiry = params.get("inquiry");
    var msgBox = document.querySelector('textarea[name="details"]') || document.querySelector("textarea");
    if (inquiry && msgBox && !msgBox.value) {
      msgBox.value = decodeURIComponent(inquiry) + "\n\nPlease schedule an engineering site audit / share a formal quote.";
    }
  }

  // 4. Floating WhatsApp Chat Button (+234 806 794 5444) — Guaranteed Compact Sizing
  if (!document.getElementById("wec-wa-btn")) {
    var waPhone = "2348067945444";
    var waText = encodeURIComponent(
      "Hello Worldstanprax Engineering (WEC), I would like to inquire about a hybrid solar / industrial power solution."
    );
    var waBtn = document.createElement("a");
    waBtn.id = "wec-wa-btn";
    waBtn.href = "https://wa.me/" + waPhone + "?text=" + waText;
    waBtn.target = "_blank";
    waBtn.rel = "noopener noreferrer";
    waBtn.className =
      "fixed bottom-6 right-6 z-50 flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white font-semibold px-4 py-3 rounded-full shadow-xl transition transform hover:scale-105 print:hidden";
    waBtn.style.cssText =
      "position:fixed;bottom:24px;right:24px;z-index:9999;display:inline-flex;align-items:center;gap:8px;background-color:#16a34a;color:#ffffff;font-weight:600;font-size:14px;padding:12px 18px;border-radius:9999px;box-shadow:0 10px 25px rgba(0,0,0,0.2);text-decoration:none;";
    waBtn.innerHTML =
      '<svg style="width:22px;height:22px;fill:currentColor;flex-shrink:0;" viewBox="0 0 24 24">' +
      '<path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86s.274.072.376-.043c.101-.116.433-.506.549-.68.116-.173.231-.145.39-.087s1.011.477 1.184.564.289.13.332.202c.045.072.045.419-.1.824z"/>' +
      "</svg>" +
      "<span>Chat on WhatsApp</span>";
    document.body.appendChild(waBtn);
  }
});