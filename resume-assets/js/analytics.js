// Google Analytics for the live resume page. Local previews are not counted.
if (location.hostname === "www.geoffery10.com") {
  const id = "G-B0V5W3S230";
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () {
    dataLayer.push(arguments);
  };
  // No ad tracking anywhere, and no analytics cookies in the EEA, UK or Switzerland.
  const noAds = { ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" };
  gtag("consent", "default", { ...noAds, analytics_storage: "granted" });
  gtag("consent", "default", {
    ...noAds,
    analytics_storage: "denied",
    region:
      "AT BE BG HR CY CZ DK EE FI FR DE GR HU IE IT LV LT LU MT NL PL PT RO SK SI ES SE IS LI NO GB CH".split(" "),
  });
  gtag("js", new Date());
  gtag("config", id, { allow_google_signals: false });

  const tag = document.createElement("script");
  tag.async = true;
  tag.src = "https://www.googletagmanager.com/gtag/js?id=" + id;
  document.head.append(tag);

  // Page views, outbound links and PDF downloads are automatic.
  // This adds which demos get used, once each per visit to the page.
  const demos = {
    "#desk5, #compare, #counts": "jira_agent",
    "#work .feature": "sprite_studio",
    "#inGame": "game_captures",
    "#studio": "unity_art",
  };
  const used = new Set();
  const track = (e) => {
    if (!e.target.closest("button, select, input, video, [tabindex]")) return;
    for (const [area, name] of Object.entries(demos)) {
      if (used.has(name) || !e.target.closest(area)) continue;
      used.add(name);
      gtag("event", "demo_use", { demo_name: name });
    }
  };
  // Capture, because some controls replace themselves when clicked.
  document.addEventListener("click", track, true);
  document.addEventListener("change", track, true);
}
