/* ============================================================
   Portfolio interactions: terminal typing, scroll reveals, nav
   ============================================================ */

(function () {
  "use strict";

  /* ---------- Sticky nav ---------- */
  const nav = document.querySelector(".site-nav");
  const onScroll = () => nav && nav.classList.toggle("scrolled", window.scrollY > 12);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile nav toggle ---------- */
  const burger = document.querySelector(".burger");
  const navLinks = document.querySelector(".nav-links");
  if (burger && navLinks) {
    burger.addEventListener("click", () => {
      const open = navLinks.classList.toggle("open");
      burger.classList.toggle("open", open);
      burger.setAttribute("aria-expanded", String(open));
    });
    navLinks.querySelectorAll("a").forEach((a) =>
      a.addEventListener("click", () => {
        navLinks.classList.remove("open");
        burger.classList.remove("open");
      })
    );
  }

  /* ---------- Scroll reveal ---------- */
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealEls.length) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("visible");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("visible"));
  }

  /* ---------- Deep links: land instantly, then re-anchor once layout settles ----------
     The browser's own fragment jump can drift when web fonts load, so re-land
     after fonts are ready and again on load. No CSS scroll-behavior is used,
     so a deep link never animates down the whole page. */
  if (location.hash && location.hash.length > 1) {
    let target = null;
    try { target = document.querySelector(location.hash); } catch (_) { /* malformed hash */ }
    if (target) {
      const land = () => target.scrollIntoView({ block: "start" });
      land();
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(land);
      window.addEventListener("load", land);
    }
  }

  /* ---------- Smooth in-page navigation (clicks only) ---------- */
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener("click", (e) => {
      const id = a.getAttribute("href");
      if (id.length < 2) return;
      let target = null;
      try { target = document.querySelector(id); } catch (_) { return; }
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: reduceMotion ? "instant" : "smooth", block: "start" });
      history.pushState(null, "", id);
    });
  });

  /* ---------- Safety net: never leave visible content hidden ----------
     If an observer callback is ever delayed (throttled tab, slow device,
     deep link on load), reveal anything already in or above the viewport.
     Runs on a plain timer so a slow `load` (e.g. web fonts) can't delay it. */
  if (revealEls.length) {
    setTimeout(() => {
      const limit = window.innerHeight + 200;
      revealEls.forEach((el) => {
        if (!el.classList.contains("visible") && el.getBoundingClientRect().top < limit) {
          el.classList.add("visible");
        }
      });
    }, 3000);
  }

  /* ---------- Footer year ---------- */
  document.querySelectorAll("[data-year]").forEach((el) => {
    el.textContent = new Date().getFullYear();
  });

  /* ---------- Terminal typing ---------- */
  const termBody = document.getElementById("terminal-body");
  if (!termBody) return;

  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

  // Each step: a command typed char-by-char, then output lines printed instantly.
  const SCRIPT = [
    {
      cmd: "whoami",
      out: [
        { text: "mohamed.elsherif — lead devsecops engineer", cls: "t-out" },
      ],
    },
    {
      cmd: "kubectl get nodes",
      out: [
        { text: "NAME            STATUS   ROLES    VERSION", cls: "t-dim" },
        { text: "prod-node-01    Ready    worker   v1.30.4", cls: "t-out" },
        { text: "prod-node-02    Ready    worker   v1.30.4", cls: "t-out" },
        { text: "gpu-node-01     Ready    gpu      v1.30.4", cls: "t-out" },
      ],
    },
    {
      cmd: "semgrep ci --config p/ci --error",
      out: [
        { text: "0 blocking findings · 3 informational — gate passed", cls: "t-ok" },
      ],
    },
    {
      cmd: "trivy image api:1.42.0 --severity CRITICAL,HIGH",
      out: [
        { text: "CRITICAL: 0   HIGH: 0   gate passed", cls: "t-ok" },
      ],
    },
    {
      cmd: "./deploy.sh --env prod --strategy zero-downtime",
      out: [
        { text: "✓ build   ✓ scan   ✓ deploy   — zero-downtime rollout", cls: "t-ok" },
        { text: "# every release, invisible to users", cls: "t-dim" },
      ],
    },
  ];

  const PROMPT = '<span class="t-prompt">➜ <span class="path">~/ops</span></span> ';

  function makeLine(html, cls) {
    const div = document.createElement("div");
    div.className = "t-line " + (cls || "");
    div.innerHTML = html;
    return div;
  }

  async function typeCommand(cmd) {
    const line = makeLine(PROMPT + '<span class="t-cmd"></span><span class="cursor"></span>');
    termBody.appendChild(line);
    const target = line.querySelector(".t-cmd");
    const cursor = line.querySelector(".cursor");
    for (const ch of cmd) {
      target.textContent += ch;
      await sleep(26 + Math.random() * 46);
    }
    await sleep(260);
    cursor.remove();
  }

  async function runTerminal() {
    await sleep(700);
    for (const step of SCRIPT) {
      await typeCommand(step.cmd);
      for (const o of step.out) {
        termBody.appendChild(makeLine(o.text, o.cls));
        await sleep(130);
      }
      await sleep(620);
    }
    // Idle prompt with blinking cursor once the script finishes
    termBody.appendChild(makeLine(PROMPT + '<span class="cursor"></span>'));
  }

  // Respect reduced motion: print everything instantly instead of animating
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    SCRIPT.forEach((step) => {
      termBody.appendChild(makeLine(PROMPT + '<span class="t-cmd">' + step.cmd + "</span>"));
      step.out.forEach((o) => termBody.appendChild(makeLine(o.text, o.cls)));
    });
  } else {
    runTerminal();
  }
})();
