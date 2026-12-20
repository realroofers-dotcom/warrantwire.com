/* UPDATED 2026-11-20 · nav 1h · Press releases door · UPDATED 2026-11-15 · nav 1f · Meetings door · UPDATED 2026-10-11 · nav 1d · two doors added (special study: market crashes; NV fraud fund) · BUILT 2026-09-12 · warrantwire nav.js 1c · the label is always black (three pages use --ink as their paper) · on a phone the doors are a grid at the foot of the page, scrolled to
   ============================================================================
   THE ICON NAV — the nine doors from the home page, on every page, in one
   row under the masthead. His ruling, 12 Sep: navigation should be icon
   driven like the home page; icons work for us.

   ONE COPY. A page includes <script src="/nav.js" defer></script> and gets
   the strip; the doors are listed here and nowhere else, so adding one is
   one line. The old hamburger panel, where a page still has it, is hidden by
   this file so there is one navigation, not two.

   The strip is drawn right after <header class="top"> where a page has one,
   otherwise at the top of <body>. The current page's door is marked.
   ============================================================================ */
(function () {
  "use strict";
  var DOORS = [
    ["lime",   "/",                          "M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16zM12 2v4M12 18v4M2 12h4M18 12h4M12 10a2 2 0 1 0 0 4 2 2 0 0 0 0-4z", "Check my stock"],
    ["rose",   "/player.html",               "M9 3h6v11H9zM5 11a7 7 0 0 0 14 0M12 18v3M9 21h6", "On air", true],
    ["amber",  "/concern.html",              "M12 3 2 21h20L12 3zM12 10v5M12 18v.5", "About to fold?"],
    ["orange", "/patterns.html",             "M4 7h11l-3-3M20 17H9l3 3M4 12h16", "Reverse-split?"],
    ["violet", "/company.html?t=TOVX#could", "M9 3.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7zM2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6M15 6h6M15 10h6M17 14h4", "Who's behind it?"],
    ["green",  "/violations.html",           "M5 4h14v16H5zM8 8h8M8 11h8M8 14h5M15 15l4 4", "File Salad"],
    ["teal",   "/wire.html",                 "M4 5h16v14H4zM8 9h8M8 12h8M8 15h5", "Free reports"],
    ["sky",    "/look.html",                 "M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z", "Look at this"],
    ["blue",   "/#alerts",                   "M6 16V11a6 6 0 0 1 12 0v5l2 2H4l2-2zM10 20a2 2 0 0 0 4 0", "Warn me"],
    ["coral",  "/watch.html",                "M12 3a9 9 0 1 0 9 9M12 7a5 5 0 1 0 5 5M12 12l7-7", "Reverse-merger watch"],
    ["slate",  "/cases.html",                "M5 4h10a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3zM5 17a3 3 0 0 1 3-3h10M9 8h5", "Case studies"],
    /* 2026-10-11 (Mark): "it should be a separate icon for special studies market crashes" */
    ["crash",  "/warrant-history.html",      "M3 4v16h18M6 8l4 5 3-3 7 8M20 14v4h-4", "Special study: market crashes"],
    /* 2026-10-11 (Mark): page for Nevada's securities-fraud victims fund */
    ["gold",   "/nevada-securities-fraud-victims-fund.html", "M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6zM12 8v8M14.5 9.5c-.4-.9-1.4-1.4-2.5-1.4-1.4 0-2.5.8-2.5 1.9s1 1.6 2.5 1.9 2.5.8 2.5 1.9-1.1 1.9-2.5 1.9c-1.1 0-2.1-.5-2.5-1.4", "NV fraud fund"],
    /* 2026-11-19 (Mark): "yes I want both sites to link to the laws" - every state's fraud-fund law, archived, + companies by state */
    ["gold",   "/laws.html",                 "M12 3v18M5 7h14M5 7l-3 7a3 3 0 0 0 6 0zM19 7l-3 7a3 3 0 0 0 6 0zM8 21h8", "Fraud laws by state"],
    /* ⚠ 2026-11-14: the comma above was MISSING from 8 Nov to 14 Nov 2026. Without it the gold
       door and the asked door collapsed into one undefined entry, draw() threw ("Cannot read
       properties of undefined (reading '1')") and NO PAGE showed the icon nav for six days.
       Every entry ends with a comma. */
    /* 2026-11-08 (Mark): "we have to have a faq page that explains the difference"
       and the week-old searches page. Icon driven, same as every other door. */
    ["sky",    "/asked.html",                "M3 20V9M9 20V4M15 20v-8M21 20v-5M2 20h20", "Asked last week"],
    ["slate",  "/faq.html",                  "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM9.5 9.5a2.6 2.6 0 1 1 3.4 2.5c-.6.2-.9.8-.9 1.4v.6M12 17v.5", "Questions answered"],
    /* 2026-11-14 (Mark): "we need to have the file a tip to sec on 8k10q.com site and
       warrantwire.com as well as triggeredshort.co and stockfraudaudit.com". One page here. */
    /* 2026-11-15 (Mark): "you can have the same meetings page on warrantwire with the warrantwire styling" - the 8K10Q master, dressed by meetings-sync */
    /* 2026-11-20 (Mark: 'lets get it up on ... warrantwire'): press releases, word for word as sent */
    ["rose",   "/press.html",                 "M4 5h13v14H6a2 2 0 0 1-2-2zM17 9h3v8a2 2 0 0 1-2 2M7 9h7M7 13h7M7 16h4", "Press releases"],
    ["cal",    "/meetings.html",             "M3 5h18v16H3zM3 10h18M8 3v4M16 3v4", "Meetings: calendar + map"],
    /* 2026-12-20 (Mark): the list of who is on which SEC form, on both sites */
    ["violet", "/forms",                     "M6 3h8l4 4v14H6zM14 3v4h4M12 10.2a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 0 0 0-3.8zM8.8 18.2c.5-1.7 1.7-2.5 3.2-2.5s2.7.8 3.2 2.5", "SEC Forms Defined"],
    ["sec",    "/sec-tip",                   "M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6zM9 12l2 2 4-4", "Tip the SEC"],
  ];
  var COLOR = { lime:"#a6f542", rose:"#f28cb1", amber:"#e5b83a", orange:"#f0904a", violet:"#b48be6", green:"#63c48f", teal:"#4fd1c5", sky:"#7cc7f5", blue:"#6fa8e0", coral:"#f08a7e", slate:"#a9b7c8", crash:"#e8796f", gold:"#d9c25a", sec:"#8fb3ee", cal:"#f2c14e" };

  var CSS = ''
    + '.wwnav{border-bottom:1px solid var(--line,#dcdad0);background:var(--paper,#fff)}'
    + '.wwnav ul{list-style:none;margin:0 auto;padding:10px 22px;max-width:1100px;display:flex;gap:6px 4px;overflow-x:auto;-webkit-overflow-scrolling:touch;scrollbar-width:none}'
    + '.wwnav ul::-webkit-scrollbar{display:none}'
    + '.wwnav li{flex:0 0 auto}'
    + '.wwnav a{display:flex;align-items:center;gap:8px;text-decoration:none;color:#14150f;font:600 13px -apple-system,BlinkMacSystemFont,"Segoe UI",Helvetica,Arial,sans-serif;padding:6px 10px 6px 6px;border-radius:999px;border:1px solid transparent;white-space:nowrap}'
    + '.wwnav a:hover{border-color:var(--c);background:color-mix(in srgb,var(--c) 14%,#fff)}'
    + '.wwnav a.on{border-color:var(--c);background:color-mix(in srgb,var(--c) 22%,#fff)}'
    + '.wwnav .d{position:relative;width:30px;height:30px;border-radius:50%;background:var(--c);display:flex;align-items:center;justify-content:center;flex:0 0 30px}'
    + '.wwnav .d svg{width:17px;height:17px;stroke:#14150f;fill:none;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}'
    + '.wwnav .d.live::after{content:"";position:absolute;top:-1px;right:-1px;width:9px;height:9px;border-radius:50%;background:#e3242b;border:2px solid #fff;animation:wwonair 1.6s ease-in-out infinite}'
    + '@keyframes wwonair{0%,100%{box-shadow:0 0 0 0 rgba(227,36,43,.6)}60%{box-shadow:0 0 0 6px rgba(227,36,43,0)}}'
    /* ⚠ ON A PHONE THE DOORS ARE A LIST YOU SCROLL DOWN TO — one on top of the
       other, like the home page on a phone — not a ribbon across the top. His
       note, 12 Sep. The strip is moved to the foot of the page by draw(). */
    + '@media(max-width:700px){.wwnav{border-top:1px solid var(--line,#dcdad0);border-bottom:0;margin-top:26px}.wwnav ul{display:grid;grid-template-columns:1fr;gap:8px;padding:16px 14px 18px;overflow:visible}.wwnav li{flex:none}.wwnav a{flex-direction:row;gap:12px;padding:10px 14px 10px 10px;font-size:15px;text-align:left;white-space:normal;border:1px solid var(--line,#dcdad0);border-radius:14px;background:var(--panel,#f6f5ef)}.wwnav .d{width:46px;height:46px;flex-basis:46px}.wwnav .d svg{width:24px;height:24px}}'
    /* one navigation, not two: the old hamburger panel goes */
    + '.navbtn,.navpanel,.navscrim,.wwflag{display:none !important}'
    + '@media(max-width:820px){.masthead{padding-top:26px !important}}';

  function draw() {
    if (document.querySelector(".wwnav")) return;
    var s = document.createElement("style"); s.textContent = CSS; document.head.appendChild(s);
    var here = location.pathname.replace(/\/index\.html$/, "/") + location.search;
    var nav = document.createElement("nav"); nav.className = "wwnav"; nav.setAttribute("aria-label", "Site");
    var ul = document.createElement("ul");
    DOORS.forEach(function (d) {
      var li = document.createElement("li"), a = document.createElement("a");
      a.href = d[1]; a.style.setProperty("--c", COLOR[d[0]]);
      var path = d[1].split("#")[0];
      if (path && path !== "/" && here.indexOf(path) === 0) a.className = "on";
      if (path === "/" && (here === "/" || here === "")) a.className = "on";
      a.innerHTML = '<span class="d' + (d[4] ? ' live' : '') + '"><svg viewBox="0 0 24 24"><path d="' + d[2] + '"/></svg></span><span>' + d[3] + '</span>';
      li.appendChild(a); ul.appendChild(li);
    });
    nav.appendChild(ul);
    var phone = window.matchMedia && window.matchMedia("(max-width:700px)").matches;
    var foot = document.querySelector("footer");
    if (phone && foot) {
      /* the foot of the page: before the footer, inside its wrapper if it has one */
      var host = foot.parentNode;
      host.insertBefore(nav, foot);
    } else {
      var top = document.querySelector("header.top") || document.querySelector("header");
      if (top && top.parentNode) top.parentNode.insertBefore(nav, top.nextSibling);
      else document.body.insertBefore(nav, document.body.firstChild);
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", draw); else draw();
  /* the house ads, rotated by AdHotBox (2026-11-15, Mark: "gigapoo is on all finance sites as an ad") */
  var ha = document.createElement("script"); ha.src = "https://adhotbox.com/house.js"; ha.defer = true; document.head.appendChild(ha);
})();
/* army-band-1a (22 Nov 2026, Mark: 'introduce the joining of the 8k10q army in all those places and offer that we will attend'): the one 8K10Q Army band, from 8k10q.com */
(function(){ if (document.querySelector('script[src*="army-band.js"]')) return; var s=document.createElement('script'); s.src='https://8k10q.com/army-band.js?v=1a'; s.defer=true; (document.body||document.head).appendChild(s); })();
