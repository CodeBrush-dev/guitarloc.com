// Single-file SEO snippet (CONFIG + META_DATA + LD_DATA + runtime)

(function () {
  "use strict";


  const CONFIG = {
    baseUrlFallback: "https://www.guitarloc.com",
    googleSiteVerification: ""
  };

  // === DATA (from your previous meta-tags.js) ===
  const META_DATA = {"meta_tags_list":[{"page_url":"https://www.guitarloc.com","title_tag":"Location guitare Nivelles | Guitarloc","meta_description":"Location matériel musical Nivelles: guitares électriques, amplis, pédales d’effets. Formules flexibles 1, 6 ou 12 mois. Service local en Belgique."},{"page_url":"https://www.guitarloc.com/nos-guitares","title_tag":"Guitares électriques Nivelles | Guitarloc","meta_description":"Location guitare 1 mois Nivelles et plus: guitares électriques et acoustiques pour tous styles. Matériel réglé, option d’achat à tarif réduit en Belgique."},{"page_url":"https://www.guitarloc.com/nos-amplis","title_tag":"Location amplis Nivelles | Guitarloc","meta_description":"Location amplis Nivelles: combos, nomades et studio. Inclut Amplis Marshall Nivelles et autres marques. Formules flexibles pour répétitions et concerts."},{"page_url":"https://www.guitarloc.com/nos-pédales-d-effets","title_tag":"Location pédales d’effets Nivelles | Guitarloc","meta_description":"Location pédales d’effets Nivelles: multi-effets et modélisations pour guitare. Matériel pro, location courte ou longue durée, prêt pour scène et studio."},{"page_url":"https://www.guitarloc.com/guitares-pour-gauchers","title_tag":"Guitares pour gauchers Nivelles | Guitarloc","meta_description":"Guitares pour gauchers Nivelles: modèles électriques sélectionnés, réglés et prêts à jouer. Location flexible avec option d’achat à prix avantageux."},{"page_url":"https://www.guitarloc.com/copie-de-guitares-pour-gauchers","title_tag":"Guitares pour gauchers Nivelles | Guitarloc","meta_description":"Location de guitares pour gauchers à Nivelles: instruments électriques adaptés, prêts pour scène, répète ou studio. Service local en Belgique."},{"page_url":"https://www.guitarloc.com/location-3-6-12-mois","title_tag":"Location guitare 1 mois Nivelles | Guitarloc","meta_description":"Location guitare 1 mois Nivelles et formules 3, 6, 12 mois. Guitares, amplis et effets à tarifs dégressifs, avec option d’achat en Belgique."},{"page_url":"https://www.guitarloc.com/formule-road-trip","title_tag":"Guitares de voyage Nivelles | Guitarloc","meta_description":"Guitares de voyage Nivelles: formules Road Trip avec guitares compactes, silencieuses et faciles à transporter. Location à la semaine en Belgique."},{"page_url":"https://www.guitarloc.com/show-must-go-on","title_tag":"Location matériel musical Nivelles | Guitarloc","meta_description":"Show must go on: location matériel musical Nivelles pour 48h. Guitares électriques et amplis prêts à jouer pour concerts, répétitions et événements."}],"keywords":["location guitare nivelles","location amplis nivelles","location pédales d'effets nivelles","guitares pour gauchers nivelles","location guitare 1 mois nivelles","guitares de voyage nivelles","amplis marshall nivelles","location guitarra belgique","guitares électriques nivelles","location matériel musical nivelles"]};

  // === DATA (from your previous LD.js) ===
  const LD_DATA = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": "https://www.guitarloc.com/#localbusiness",
  "url": "https://www.guitarloc.com/",
  "name": "Guitarloc",
  "description": "Location flexible de guitares, amplis et pédales d'effets à Nivelles, Belgique. Formules 1, 6 ou 12 mois, offres Road Trip et Show must go on pour concerts, avec option d'achat à tarif réduit.",
  "image": [
    "https://static.wixstatic.com/media/7e1cca_01e46fd09378448ebfc629e916f85c5b%7Emv2.png/v1/fill/w_180%2Ch_180%2Clg_1%2Cusm_0.66_1.00_0.01/7e1cca_01e46fd09378448ebfc629e916f85c5b%7Emv2.png",
    "https://static.wixstatic.com/media/11062b_9f2b04afd69047eaa01746b8b38581a7~mv2.jpg/v1/crop/x_517,y_0,w_3967,h_3335/fill/w_487,h_264,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/Guitares%20acoustiques%20%C3%A0%20prix%20r%C3%A9duit.jpg"
  ],
  "logo": "https://static.wixstatic.com/media/7e1cca_01e46fd09378448ebfc629e916f85c5b%7Emv2.png/v1/fill/w_180%2Ch_180%2Clg_1%2Cusm_0.66_1.00_0.01/7e1cca_01e46fd09378448ebfc629e916f85c5b%7Emv2.png",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Rue Sainte Barbe 40",
    "postalCode": "1400",
    "addressLocality": "Nivelles",
    "addressCountry": "BE"
  },
  "areaServed": {
    "@type": "City",
    "name": "Nivelles"
  },
  "sameAs": [
    "https://www.facebook.com/",
    "https://www.instagram.com/"
  ],
  "contactPoint": {
    "@type": "ContactPoint",
    "contactType": "customer service"
  },
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "Location de matériel de guitare",
    "itemListElement": [
      {
        "@type": "OfferCatalog",
        "name": "Location de guitares",
        "url": "https://www.guitarloc.com/nos-guitares"
      },
      {
        "@type": "OfferCatalog",
        "name": "Location d'amplis",
        "url": "https://www.guitarloc.com/nos-amplis"
      },
      {
        "@type": "OfferCatalog",
        "name": "Location de pédales d'effets",
        "url": "https://www.guitarloc.com/nos-p%C3%A9dales-d-effets"
      },
      {
        "@type": "OfferCatalog",
        "name": "Guitares pour gauchers",
        "url": "https://www.guitarloc.com/guitares-pour-gauchers"
      },
      {
        "@type": "OfferCatalog",
        "name": "Location long terme 3 - 6 - 12 mois",
        "url": "https://www.guitarloc.com/location-3-6-12-mois"
      },
      {
        "@type": "OfferCatalog",
        "name": "Formule Road Trip - guitares de voyage",
        "url": "https://www.guitarloc.com/formule-road-trip"
      },
      {
        "@type": "OfferCatalog",
        "name": "Show must go on - location 48h pour concerts",
        "url": "https://www.guitarloc.com/show-must-go-on"
      }
    ]
  }
};

  /* ===== Helpers ===== */
  function clamp(str, max) {
    if (typeof str !== "string") str = String(str ?? "");
    return str.length <= max ? str : str.slice(0, Math.max(0, max - 1)) + "…";
  }

  function stripTrailingSlash(p) {
    if (!p) return "/";
    return p.length > 1 && p.endsWith("/") ? p.slice(0, -1) : p;
  }

  function normalizePathFromUrl(url) {
    try {
      const u = new URL(url);
      return stripTrailingSlash(u.pathname || "/");
    } catch {
      const m = String(url || "").match(/^https?:\/\/[^/]+(\/[^?#]*)?/i);
      return stripTrailingSlash((m && m[1]) || "/");
    }
  }

  function removeLangPrefix(pathname) {
    const m = String(pathname || "/").match(
      /^\/([a-z]{2}(?:-[A-Z]{2})?)(?=\/|$)(.*)$/
    );
    if (!m) return pathname || "/";
    const rest = stripTrailingSlash(m[2] || "/");
    return rest || "/";
  }

  function currentPagePath() {
    const path = window.location.pathname || "/";
    return stripTrailingSlash(path || "/");
  }

  function currentKeyCandidates() {
    const path = currentPagePath();
    const origin = (window.location.origin || "").replace(/\/$/, "");
    const full = origin + path;

    if (path === "/") {
      return [full, "/"];
    }

    const noLang = removeLangPrefix(path);
    return [full, path, stripTrailingSlash(path), noLang, stripTrailingSlash(noLang)];
  }

  function buildIndex(metaJson) {
    const list = (metaJson && metaJson.meta_tags_list) || [];
    const index = {};
    for (const item of list) {
      const path = normalizePathFromUrl(item.page_url);
      let origin = "";
      try {
        origin = new URL(item.page_url).origin;
      } catch {
        origin = "";
      }
      const full = origin ? origin.replace(/\/$/, "") + path : "";

      const entry = {
        title: item.title_tag || "",
        description: item.meta_description || "",
      };

      index[path] = entry;
      index[stripTrailingSlash(path)] = entry;
      if (full) index[full] = entry;
    }
    return index;
  }

  function _stripQuotes(s) {
    return String(s ?? "")
      .replace(/["'“”‘’„«»]/g, "")
      .replace(/\s+/g, " ")
      .replace(/^[\s\-–—·,;:]+|[\s\-–—·,;:]+$/g, "")
      .trim();
  }

  function normalizeKeywordsList(input, opts) {
    const { maxKeywords = 20 } = opts || {};
    if (input == null) return [];
    let items = Array.isArray(input)
      ? input.slice()
      : typeof input === "string"
      ? input.split(",")
      : [];
    const seen = new Set();
    return items
      .map(_stripQuotes)
      .filter((s) => s && s.length >= 2)
      .filter((s) => {
        const k = s.toLowerCase();
        if (seen.has(k)) return false;
        seen.add(k);
        return true;
      })
      .slice(0, maxKeywords);
  }

  function normalizeKeywords(input, opts) {
    const { maxKeywords = 20, maxLength = 280 } = opts || {};
    const list = normalizeKeywordsList(input, { maxKeywords });
    const content = list.join(", ");
    return content.length > maxLength ? content.slice(0, maxLength) : content;
  }

  function applyAltFallbacks(keywordsPool) {
    if (!Array.isArray(keywordsPool) || keywordsPool.length === 0) return;
    try {
      const images = Array.from(document.querySelectorAll("img"));
      let i = 0;
      images.forEach((img) => {
        const curAlt = (img.getAttribute("alt") || "").trim().toLowerCase();
        const shouldReplace =
          !curAlt ||
          curAlt.endsWith(".jpg") ||
          curAlt.endsWith(".png") ||
          curAlt === "image" ||
          curAlt === "img";
        if (shouldReplace) {
          img.setAttribute("alt", keywordsPool[i % keywordsPool.length]);
          i++;
        }
      });
    } catch {
      /* ignore */
    }
  }

  function optimizeImages() {
    try {
      const images = Array.from(document.querySelectorAll("img"));
      if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const img = entry.target;
              io.unobserve(img);
              // hook for tracking / lazy work if needed
            }
          });
        });
        images.forEach((img, index) => {
          if (index > 0) io.observe(img);
        });
      }
    } catch (err) {
      console.error("Image optimization error:", err);
    }
  }

  function upsertMeta(nameOrProperty, content, useProperty) {
    const selector = useProperty
      ? `meta[property="${nameOrProperty}"]`
      : `meta[name="${nameOrProperty}"]`;
    let el = document.head.querySelector(selector);
    if (!el) {
      el = document.createElement("meta");
      if (useProperty) el.setAttribute("property", nameOrProperty);
      else el.setAttribute("name", nameOrProperty);
      document.head.appendChild(el);
    }
    el.setAttribute("content", content);
  }

  function upsertLink(rel, href) {
    let link = document.head.querySelector(`link[rel="${rel}"]`);
    if (!link) {
      link = document.createElement("link");
      link.setAttribute("rel", rel);
      document.head.appendChild(link);
    }
    link.setAttribute("href", href);
  }

  function injectJsonLd(ldObject) {
    if (!ldObject) return;
    try {
      const existing = Array.from(
        document.head.querySelectorAll('script[type="application/ld+json"]')
      );
      existing.forEach((el) => {
        el.parentNode.removeChild(el);
      });

      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.textContent = JSON.stringify(ldObject);
      document.head.appendChild(script);
    } catch (err) {
      console.error("Error injecting JSON-LD:", err);
    }
  }

  function applyJsonLd() {
    injectJsonLd(LD_DATA);
  }

  function applySeoFromJson() {
    try {
      const metaJson = META_DATA;
      const index = buildIndex(metaJson);

      const path = currentPagePath();
      const isHome = path === "/";

      const fallbackBase =
        (CONFIG && CONFIG.baseUrlFallback) ? CONFIG.baseUrlFallback : "";
      const baseUrl = (window.location.origin || fallbackBase).replace(/\/$/, "");
      const canonicalUrl = baseUrl + path;

      const keys = currentKeyCandidates();
      let entry = null;
      for (const k of keys) {
        if (index[k]) {
          entry = index[k];
          break;
        }
      }

      if (!entry) {
        return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
      }

      const title = clamp(entry.title, 60);
      const desc = clamp(entry.description, 185);

      document.title = title;

      const metaList = [
        { type: "name", key: "description", content: desc },
        { type: "property", key: "og:url", content: canonicalUrl },
        { type: "name", key: "resource-hints", content: "preload" },
        { type: "name", key: "format-detection", content: "telephone=yes" },
        { type: "name", key: "mobile-web-app-capable", content: "yes" },
        { type: "name", key: "apple-mobile-web-app-capable", content: "yes" },
      ];

      // opcjonalnie dodaj google-site-verification, jeśli jest w CONFIG
      if (CONFIG && CONFIG.googleSiteVerification) {
        metaList.push({
          type: "name",
          key: "google-site-verification",
          content: CONFIG.googleSiteVerification
        });
      }

      if (isHome && metaJson && metaJson.keywords) {
        const kwContent = normalizeKeywords(metaJson.keywords, {
          maxKeywords: 25,
          maxLength: 512,
        });
        if (kwContent) {
          metaList.push({ type: "name", key: "keywords", content: kwContent });
        }
      }

      metaList.forEach((m) => {
        upsertMeta(m.key, m.content, m.type === "property");
      });

      upsertLink("canonical", canonicalUrl);

      return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
    } catch (err) {
      console.error("Error meta settings:", err);
      return [];
    }
  }

  function initSnippetSEO() {
    const keywordsPool = applySeoFromJson();
    const path = currentPagePath();
    if (path === "/") {
      applyJsonLd();
    }
    optimizeImages();
    applyAltFallbacks(keywordsPool);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSnippetSEO);
  } else {
    initSnippetSEO();
  }
})();
