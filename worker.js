export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // Keep one canonical host so Google consolidates signals on www.
    if (url.hostname === "loansbharti.com") {
      url.hostname = "www.loansbharti.com";
      return Response.redirect(url.toString(), 301);
    }

    // Permanently removed legacy spam URLs.
    if (url.pathname === "/shopdetail" || url.pathname.startsWith("/shopdetail/")) {
      return new Response(
        "<!doctype html><html lang=\"en\"><head><meta charset=\"utf-8\"><meta name=\"robots\" content=\"noindex, nofollow\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\"><title>Page Permanently Removed | LoansBharti</title></head><body><main><h1>Page permanently removed</h1><p>This URL is no longer available.</p><a href=\"/\">Go to LoansBharti homepage</a></main></body></html>",
        {
          status: 410,
          headers: {
            "Content-Type": "text/html; charset=utf-8",
            "X-Robots-Tag": "noindex, nofollow",
            "Cache-Control": "public, max-age=3600"
          }
        }
      );
    }

    // Canonicalise legacy .html and directory-index URLs before asset lookup.
    const canonicalRedirects = {
      "/index.html": "/",
      "/about.html": "/about",
      "/about/": "/about",
      "/contact.html": "/contact",
      "/contact/": "/contact",
      "/contact.html": "/contact",
      "/debt-consolidation.html": "/debt-consolidation",
      "/debt-consolidation/": "/debt-consolidation",
      "/personal-loan.html": "/personal-loan",
      "/personal-loan/": "/personal-loan",
      "/emi-calculator.html": "/emi-calculator",
      "/emi-calculator/": "/emi-calculator",
      "/debt-management/": "/debt-management",
      "/privacy-policy.html": "/privacy-policy",
      "/privacy-policy/": "/privacy-policy",
      "/terms.html": "/terms",
      "/terms/": "/terms",
      "/debt-consolidation-landing.html": "/debt-consolidation-landing",
      "/debt-consolidation-landing/": "/debt-consolidation-landing",
      "/faq/": "/faq",
      "/finance": "/finance/"
    };
    const canonicalPath = canonicalRedirects[url.pathname];
    if (canonicalPath) {
      url.pathname = canonicalPath;
      return Response.redirect(url.toString(), 301);
    }

    // Serve the exact maintained page file for each public route.
    // This avoids same-named folders shadowing root HTML pages.
    const pageFiles = {
      "/": "/index.html",
      "/about": "/about.html",
      "/contact": "/contact.html",
      "/debt-consolidation": "/debt-consolidation.html",
      "/personal-loan": "/personal-loan.html",
      "/emi-calculator": "/emi-calculator.html",
      "/debt-management": "/debt-management/index.html",
      "/faq": "/faq/index.html",
      "/finance/": "/finance/index.html",
      "/privacy": "/privacy.html",
      "/privacy-policy": "/privacy-policy.html",
      "/terms": "/terms.html",
      "/disclaimer": "/disclaimer.html",
      "/debt-consolidation-landing": "/debt-consolidation-landing.html"
    };

    const target = pageFiles[url.pathname];
    if (target) {
      url.pathname = target;
      return env.ASSETS.fetch(new Request(url.toString(), request));
    }

    return env.ASSETS.fetch(request);
  }
};
