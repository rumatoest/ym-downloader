const PromoManager = (function () {
  let e = null,
    t = 0,
    o = null,
    s = null;
  let n = null;
  function a() {
    t++, t >= o.length && (t = 0);
    let e = o[t];
    c(e.storeId, e.message);
  }
  function r() {
    s && clearInterval(s), a(), (s = setInterval(a, 3e4));
  }
  function l(t, o = !1) {
    if (!e) {
      (e = document.createElement("div")), (e.className = "promos-footer hide");
      const s = "string" == typeof t ? document.querySelector(t) : t;
      s && (o ? s.parentNode.insertBefore(e, s) : s.parentNode.appendChild(e));
    }
    return e;
  }
  function c(t, o, s = !0, a = 0, c = !1) {
    !(function (t) {
      e = l();
      let o = e.querySelector(".promo-block");
      o
        ? (o.classList.add("hide"),
          setTimeout(() => {
            t && t(o);
          }, 2e3))
        : t && t();
    })((d) => {
      e = l();
      let m = d;
      if (m) {
        let e = m.querySelector(".promo-line");
        (e.innerHTML = o),
          e.setAttribute("data-store-id", t),
          m.classList.remove("hide");
      } else {
        (m = document.createElement("div")), (m.className = "promo-block");
        const l = document.createElement("span");
        if (
          ((l.className = "promo-line"),
          (l.innerHTML = o),
          (l.title = chrome.i18n.getMessage("try_this_app")),
          l.setAttribute("data-store-id", t),
          l.addEventListener("click", () => {
            window.open(
              `https://chromewebstore.google.com/detail/${l.getAttribute(
                "data-store-id"
              )}?utm_source=${n
                .trim()
                .toLowerCase()
                .replaceAll(
                  " ",
                  "_"
                )}&utm_medium=in_app_promo&utm_campaign=cross_promo`
            );
          }),
          m.appendChild(l),
          s)
        ) {
          const e = document.createElement("span");
          (e.className = "promo-next"),
            (e.innerText = "⯈"),
            (e.title = chrome.i18n.getMessage("show_next_app")),
            e.addEventListener("click", r),
            m.appendChild(e);
        } else l.classList.add("promo-solo");
        e.appendChild(m),
          e.classList.contains("show") || e.classList.add("show");
        const d = document.createElement("span");
        (d.className = "promo-toggle"),
          (d.textContent = "⯆"),
          (d.title = chrome.i18n.getMessage("show_promos")),
          d.addEventListener("click", i),
          e.appendChild(d),
          c &&
            setTimeout(() => {
              i();
            }, a || 10);
      }
    });
  }
  function i() {
    const e = document.querySelector(".promos-footer"),
      t = document.querySelector(".promo-toggle");
    e &&
      t &&
      (e.classList.contains("hide")
        ? (e.classList.remove("hide"),
          (t.textContent = "⯅"),
          t.classList.add("up"),
          (t.title = chrome.i18n.getMessage("hide_promos")))
        : (e.classList.add("hide"),
          (t.textContent = "⯆"),
          t.classList.remove("up"),
          (t.title = chrome.i18n.getMessage("show_promos")),
          chrome.storage.local.set({
            lastHiddenTime: new Date().toISOString(),
          })));
  }
  return {
    showPromos: async function (e, r, i = !1, d = 0) {
      (n = e),
        (o = await (async function () {
          let e = null;
          (e = await (async function () {
            const e =
              "https://docs.google.com/spreadsheets/d/1wm-KDIdi9n_zQbV402ecmAWEujtR52kemBh26RxcOfk/gviz/tq?tqx=out:json&tq=SELECT%20*";
            try {
              const t = await fetch(e),
                o = await t.text(),
                s = o.indexOf("(") + 1,
                n = o.lastIndexOf(")"),
                a = o.substring(s, n);
              return (function (e) {
                const t = ["appName", "message", "storeId", "promoteApps"];
                let o = [];
                return (
                  e.table.rows.slice(1).forEach((e) => {
                    let s = {};
                    e.c.forEach((e, o) => {
                      const n = t.find((e, t) => t === o);
                      s[n] = e.v;
                    }),
                      o.push(s);
                  }),
                  o
                );
              })(JSON.parse(a));
            } catch (e) {
              const t = document.getElementById("data-container");
              t && (t.textContent = "Failed to fetch data.");
            }
            return null;
          })()),
            e &&
              (e = (function (e, t) {
                const o = e.find((e) => e.appName === t);
                return o
                  ? "*" === o.promoteApps
                    ? e.filter((e) => e.appName !== t)
                    : e.filter(
                        (e) =>
                          e.appName !== t &&
                          o.promoteApps &&
                          o.promoteApps.includes(e.appName)
                      )
                  : null;
              })(e, n));
          return e;
        })()),
        o &&
          o.length &&
          ((o = await (async function (e) {
            return await Promise.all(
              e.map(async (e) => {
                let t = !1;
                try {
                  t = await chrome.runtime.sendMessage(e.storeId, {
                    message: "checkExists",
                  });
                } catch (e) {}
                let o = !chrome.runtime.lastError && t;
                return (e.appInstalled = o), e;
              })
            );
          })(o)),
          (o = o.filter((e) => !e.appInstalled)),
          o.length &&
            (l(r, i),
            (t = o.length > 1 ? Math.floor(Math.random() * o.length) : 0),
            chrome.storage.local.get(
              ["seenPromoIds", "lastHiddenTime"],
              (e) => {
                let n = e.seenPromoIds || [];
                const r = e.lastHiddenTime,
                  l = new Date();
                l.setMonth(l.getMonth() - 1);
                const i = o.findIndex((e) => !n.includes(e.storeId)),
                  m = -1 !== i;
                let p = o[m ? i : t];
                const u = m || !r || new Date(r) < l;
                m &&
                  ((n = [
                    ...n,
                    ...o
                      .filter((e) => !n.includes(e.storeId))
                      .map((e) => e.storeId),
                  ]),
                  chrome.storage.local.set({ seenPromoIds: n })),
                  c(p.storeId, p.message, o.length > 1, d, u),
                  o.length > 1 && (s = setInterval(a, 3e4));
              }
            )));
    },
  };
})();
