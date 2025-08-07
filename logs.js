(() => {
  var e = {
      1795: function (e, t, o) {
        var n;
        (e = o.nmd(e)),
          function () {
            "use strict";
            var i = { function: !0, object: !0 },
              r = (i[typeof window] && window) || this,
              a = i[typeof t] && t,
              l = i.object && e && !e.nodeType && e,
              s = a && l && "object" == typeof o.g && o.g;
            !s || (s.global !== s && s.window !== s && s.self !== s) || (r = s);
            var c = Math.pow(2, 53) - 1,
              d = /\bOpera/,
              u = Object.prototype,
              p = u.hasOwnProperty,
              b = u.toString;
            function g(e) {
              return (e = String(e)).charAt(0).toUpperCase() + e.slice(1);
            }
            function h(e) {
              return (e = w(e)), /^(?:webOS|i(?:OS|P))/.test(e) ? e : g(e);
            }
            function f(e, t) {
              for (var o in e) p.call(e, o) && t(e[o], o, e);
            }
            function m(e) {
              return null == e ? g(e) : b.call(e).slice(8, -1);
            }
            function S(e) {
              return String(e).replace(/([ -])(?!$)/g, "$1?");
            }
            function x(e, t) {
              var o = null;
              return (
                (function (e, t) {
                  var o = -1,
                    n = e ? e.length : 0;
                  if ("number" == typeof n && n > -1 && n <= c)
                    for (; ++o < n; ) t(e[o], o, e);
                  else f(e, t);
                })(e, function (n, i) {
                  o = t(o, n, i, e);
                }),
                o
              );
            }
            function w(e) {
              return String(e).replace(/^ +| +$/g, "");
            }
            var y = (function e(t) {
              var o = r,
                n = t && "object" == typeof t && "String" != m(t);
              n && ((o = t), (t = null));
              var i = o.navigator || {},
                a = i.userAgent || "";
              t || (t = a);
              var l,
                s,
                c,
                u,
                p,
                g = n
                  ? !!i.likeChrome
                  : /\bChrome\b/.test(t) && !/internal|\n/i.test(b.toString()),
                y = "Object",
                v = n ? y : "ScriptBridgingProxyObject",
                E = n ? y : "Environment",
                L = n && o.java ? "JavaPackage" : m(o.java),
                O = n ? y : "RuntimeObject",
                M = /\bJava/.test(L) && o.java,
                C = M && m(o.environment) == E,
                T = M ? "a" : "α",
                P = M ? "b" : "β",
                B = o.document || {},
                R = o.operamini || o.opera,
                I = d.test((I = n && R ? R["[[Class]]"] : m(R)))
                  ? I
                  : (R = null),
                k = t,
                A = [],
                $ = null,
                D = t == a,
                W = D && R && "function" == typeof R.version && R.version(),
                _ = x(
                  [
                    { label: "EdgeHTML", pattern: "Edge" },
                    "Trident",
                    { label: "WebKit", pattern: "AppleWebKit" },
                    "iCab",
                    "Presto",
                    "NetFront",
                    "Tasman",
                    "KHTML",
                    "Gecko",
                  ],
                  function (e, o) {
                    return (
                      e ||
                      (RegExp("\\b" + (o.pattern || S(o)) + "\\b", "i").exec(
                        t
                      ) &&
                        (o.label || o))
                    );
                  }
                ),
                F = (function (e) {
                  return x(e, function (e, o) {
                    return (
                      e ||
                      (RegExp("\\b" + (o.pattern || S(o)) + "\\b", "i").exec(
                        t
                      ) &&
                        (o.label || o))
                    );
                  });
                })([
                  "Adobe AIR",
                  "Arora",
                  "Avant Browser",
                  "Breach",
                  "Camino",
                  "Electron",
                  "Epiphany",
                  "Fennec",
                  "Flock",
                  "Galeon",
                  "GreenBrowser",
                  "iCab",
                  "Iceweasel",
                  "K-Meleon",
                  "Konqueror",
                  "Lunascape",
                  "Maxthon",
                  {
                    label: "Microsoft Edge",
                    pattern: "(?:Edge|Edg|EdgA|EdgiOS)",
                  },
                  "Midori",
                  "Nook Browser",
                  "PaleMoon",
                  "PhantomJS",
                  "Raven",
                  "Rekonq",
                  "RockMelt",
                  { label: "Samsung Internet", pattern: "SamsungBrowser" },
                  "SeaMonkey",
                  { label: "Silk", pattern: "(?:Cloud9|Silk-Accelerated)" },
                  "Sleipnir",
                  "SlimBrowser",
                  { label: "SRWare Iron", pattern: "Iron" },
                  "Sunrise",
                  "Swiftfox",
                  "Vivaldi",
                  "Waterfox",
                  "WebPositive",
                  { label: "Yandex Browser", pattern: "YaBrowser" },
                  { label: "UC Browser", pattern: "UCBrowser" },
                  "Opera Mini",
                  { label: "Opera Mini", pattern: "OPiOS" },
                  "Opera",
                  { label: "Opera", pattern: "OPR" },
                  "Chromium",
                  "Chrome",
                  { label: "Chrome", pattern: "(?:HeadlessChrome)" },
                  { label: "Chrome Mobile", pattern: "(?:CriOS|CrMo)" },
                  { label: "Firefox", pattern: "(?:Firefox|Minefield)" },
                  { label: "Firefox for iOS", pattern: "FxiOS" },
                  { label: "IE", pattern: "IEMobile" },
                  { label: "IE", pattern: "MSIE" },
                  "Safari",
                ]),
                G = U([
                  { label: "BlackBerry", pattern: "BB10" },
                  "BlackBerry",
                  { label: "Galaxy S", pattern: "GT-I9000" },
                  { label: "Galaxy S2", pattern: "GT-I9100" },
                  { label: "Galaxy S3", pattern: "GT-I9300" },
                  { label: "Galaxy S4", pattern: "GT-I9500" },
                  { label: "Galaxy S5", pattern: "SM-G900" },
                  { label: "Galaxy S6", pattern: "SM-G920" },
                  { label: "Galaxy S6 Edge", pattern: "SM-G925" },
                  { label: "Galaxy S7", pattern: "SM-G930" },
                  { label: "Galaxy S7 Edge", pattern: "SM-G935" },
                  "Google TV",
                  "Lumia",
                  "iPad",
                  "iPod",
                  "iPhone",
                  "Kindle",
                  {
                    label: "Kindle Fire",
                    pattern: "(?:Cloud9|Silk-Accelerated)",
                  },
                  "Nexus",
                  "Nook",
                  "PlayBook",
                  "PlayStation Vita",
                  "PlayStation",
                  "TouchPad",
                  "Transformer",
                  { label: "Wii U", pattern: "WiiU" },
                  "Wii",
                  "Xbox One",
                  { label: "Xbox 360", pattern: "Xbox" },
                  "Xoom",
                ]),
                j = (function (e) {
                  return x(e, function (e, o, n) {
                    return (
                      e ||
                      ((o[G] ||
                        o[/^[a-z]+(?: +[a-z]+\b)*/i.exec(G)] ||
                        RegExp("\\b" + S(n) + "(?:\\b|\\w*\\d)", "i").exec(
                          t
                        )) &&
                        n)
                    );
                  });
                })({
                  Apple: { iPad: 1, iPhone: 1, iPod: 1 },
                  Alcatel: {},
                  Archos: {},
                  Amazon: { Kindle: 1, "Kindle Fire": 1 },
                  Asus: { Transformer: 1 },
                  "Barnes & Noble": { Nook: 1 },
                  BlackBerry: { PlayBook: 1 },
                  Google: { "Google TV": 1, Nexus: 1 },
                  HP: { TouchPad: 1 },
                  HTC: {},
                  Huawei: {},
                  Lenovo: {},
                  LG: {},
                  Microsoft: { Xbox: 1, "Xbox One": 1 },
                  Motorola: { Xoom: 1 },
                  Nintendo: { "Wii U": 1, Wii: 1 },
                  Nokia: { Lumia: 1 },
                  Oppo: {},
                  Samsung: {
                    "Galaxy S": 1,
                    "Galaxy S2": 1,
                    "Galaxy S3": 1,
                    "Galaxy S4": 1,
                  },
                  Sony: { PlayStation: 1, "PlayStation Vita": 1 },
                  Xiaomi: { Mi: 1, Redmi: 1 },
                }),
                N = (function (e) {
                  return x(e, function (e, o) {
                    var n = o.pattern || S(o);
                    return (
                      !e &&
                        (e = RegExp(
                          "\\b" + n + "(?:/[\\d.]+|[ \\w.]*)",
                          "i"
                        ).exec(t)) &&
                        (e = (function (e, t, o) {
                          var n = {
                            "10.0": "10",
                            6.4: "10 Technical Preview",
                            6.3: "8.1",
                            6.2: "8",
                            6.1: "Server 2008 R2 / 7",
                            "6.0": "Server 2008 / Vista",
                            5.2: "Server 2003 / XP 64-bit",
                            5.1: "XP",
                            5.01: "2000 SP1",
                            "5.0": "2000",
                            "4.0": "NT",
                            "4.90": "ME",
                          };
                          return (
                            t &&
                              o &&
                              /^Win/i.test(e) &&
                              !/^Windows Phone /i.test(e) &&
                              (n = n[/[\d.]+$/.exec(e)]) &&
                              (e = "Windows " + n),
                            (e = String(e)),
                            t && o && (e = e.replace(RegExp(t, "i"), o)),
                            h(
                              e
                                .replace(/ ce$/i, " CE")
                                .replace(/\bhpw/i, "web")
                                .replace(/\bMacintosh\b/, "Mac OS")
                                .replace(/_PowerPC\b/i, " OS")
                                .replace(/\b(OS X) [^ \d]+/i, "$1")
                                .replace(/\bMac (OS X)\b/, "$1")
                                .replace(/\/(\d)/, " $1")
                                .replace(/_/g, ".")
                                .replace(/(?: BePC|[ .]*fc[ \d.]+)$/i, "")
                                .replace(/\bx86\.64\b/gi, "x86_64")
                                .replace(/\b(Windows Phone) OS\b/, "$1")
                                .replace(/\b(Chrome OS \w+) [\d.]+\b/, "$1")
                                .split(" on ")[0]
                            )
                          );
                        })(e, n, o.label || o)),
                      e
                    );
                  });
                })([
                  "Windows Phone",
                  "KaiOS",
                  "Android",
                  "CentOS",
                  { label: "Chrome OS", pattern: "CrOS" },
                  "Debian",
                  { label: "DragonFly BSD", pattern: "DragonFly" },
                  "Fedora",
                  "FreeBSD",
                  "Gentoo",
                  "Haiku",
                  "Kubuntu",
                  "Linux Mint",
                  "OpenBSD",
                  "Red Hat",
                  "SuSE",
                  "Ubuntu",
                  "Xubuntu",
                  "Cygwin",
                  "Symbian OS",
                  "hpwOS",
                  "webOS ",
                  "webOS",
                  "Tablet OS",
                  "Tizen",
                  "Linux",
                  "Mac OS X",
                  "Macintosh",
                  "Mac",
                  "Windows 98;",
                  "Windows ",
                ]);
              function U(e) {
                return x(e, function (e, o) {
                  var n = o.pattern || S(o);
                  return (
                    !e &&
                      (e =
                        RegExp("\\b" + n + " *\\d+[.\\w_]*", "i").exec(t) ||
                        RegExp("\\b" + n + " *\\w+-[\\w]*", "i").exec(t) ||
                        RegExp(
                          "\\b" +
                            n +
                            "(?:; *(?:[a-z]+[_-])?[a-z]+\\d+|[^ ();-]*)",
                          "i"
                        ).exec(t)) &&
                      ((e = String(
                        o.label && !RegExp(n, "i").test(o.label) ? o.label : e
                      ).split("/"))[1] &&
                        !/[\d.]+/.test(e[0]) &&
                        (e[0] += " " + e[1]),
                      (o = o.label || o),
                      (e = h(
                        e[0]
                          .replace(RegExp(n, "i"), o)
                          .replace(RegExp("; *(?:" + o + "[_-])?", "i"), " ")
                          .replace(
                            RegExp("(" + o + ")[-_.]?(\\w)", "i"),
                            "$1 $2"
                          )
                      ))),
                    e
                  );
                });
              }
              function K(e) {
                return x(e, function (e, o) {
                  return (
                    e ||
                    (RegExp(
                      o +
                        "(?:-[\\d.]+/|(?: for [\\w-]+)?[ /-])([\\d.]+[^ ();/_-]*)",
                      "i"
                    ).exec(t) || 0)[1] ||
                    null
                  );
                });
              }
              if (
                (_ && (_ = [_]),
                /\bAndroid\b/.test(N) &&
                  !G &&
                  (l = /\bAndroid[^;]*;(.*?)(?:Build|\) AppleWebKit)\b/i.exec(
                    t
                  )) &&
                  (G = w(l[1]).replace(/^[a-z]{2}-[a-z]{2};\s*/i, "") || null),
                j && !G
                  ? (G = U([j]))
                  : j &&
                    G &&
                    (G = G.replace(
                      RegExp("^(" + S(j) + ")[-_.\\s]", "i"),
                      j + " "
                    ).replace(
                      RegExp("^(" + S(j) + ")[-_.]?(\\w)", "i"),
                      j + " $2"
                    )),
                (l = /\bGoogle TV\b/.exec(G)) && (G = l[0]),
                /\bSimulator\b/i.test(t) &&
                  (G = (G ? G + " " : "") + "Simulator"),
                "Opera Mini" == F &&
                  /\bOPiOS\b/.test(t) &&
                  A.push("running in Turbo/Uncompressed mode"),
                "IE" == F && /\blike iPhone OS\b/.test(t)
                  ? ((j = (l = e(t.replace(/like iPhone OS/, "")))
                      .manufacturer),
                    (G = l.product))
                  : /^iP/.test(G)
                  ? (F || (F = "Safari"),
                    (N =
                      "iOS" +
                      ((l = / OS ([\d_]+)/i.exec(t))
                        ? " " + l[1].replace(/_/g, ".")
                        : "")))
                  : "Konqueror" == F && /^Linux\b/i.test(N)
                  ? (N = "Kubuntu")
                  : (j &&
                      "Google" != j &&
                      ((/Chrome/.test(F) && !/\bMobile Safari\b/i.test(t)) ||
                        /\bVita\b/.test(G))) ||
                    (/\bAndroid\b/.test(N) &&
                      /^Chrome/.test(F) &&
                      /\bVersion\//i.test(t))
                  ? ((F = "Android Browser"),
                    (N = /\bAndroid\b/.test(N) ? N : "Android"))
                  : "Silk" == F
                  ? (/\bMobi/i.test(t) ||
                      ((N = "Android"), A.unshift("desktop mode")),
                    /Accelerated *= *true/i.test(t) && A.unshift("accelerated"))
                  : "UC Browser" == F && /\bUCWEB\b/.test(t)
                  ? A.push("speed mode")
                  : "PaleMoon" == F && (l = /\bFirefox\/([\d.]+)\b/.exec(t))
                  ? A.push("identifying as Firefox " + l[1])
                  : "Firefox" == F && (l = /\b(Mobile|Tablet|TV)\b/i.exec(t))
                  ? (N || (N = "Firefox OS"), G || (G = l[1]))
                  : !F ||
                    (l =
                      !/\bMinefield\b/i.test(t) &&
                      /\b(?:Firefox|Safari)\b/.exec(F))
                  ? (F &&
                      !G &&
                      /[\/,]|^[^(]+?\)/.test(t.slice(t.indexOf(l + "/") + 8)) &&
                      (F = null),
                    (l = G || j || N) &&
                      (G ||
                        j ||
                        /\b(?:Android|Symbian OS|Tablet OS|webOS)\b/.test(N)) &&
                      (F =
                        /[a-z]+(?: Hat)?/i.exec(/\bAndroid\b/.test(N) ? N : l) +
                        " Browser"))
                  : "Electron" == F &&
                    (l = (/\bChrome\/([\d.]+)\b/.exec(t) || 0)[1]) &&
                    A.push("Chromium " + l),
                W ||
                  (W = K([
                    "(?:Cloud9|CriOS|CrMo|Edge|Edg|EdgA|EdgiOS|FxiOS|HeadlessChrome|IEMobile|Iron|Opera ?Mini|OPiOS|OPR|Raven|SamsungBrowser|Silk(?!/[\\d.]+$)|UCBrowser|YaBrowser)",
                    "Version",
                    S(F),
                    "(?:Firefox|Minefield|NetFront)",
                  ])),
                (l =
                  ("iCab" == _ && parseFloat(W) > 3
                    ? "WebKit"
                    : /\bOpera\b/.test(F) &&
                      (/\bOPR\b/.test(t) ? "Blink" : "Presto")) ||
                  (/\b(?:Midori|Nook|Safari)\b/i.test(t) &&
                    !/^(?:Trident|EdgeHTML)$/.test(_) &&
                    "WebKit") ||
                  (!_ &&
                    /\bMSIE\b/i.test(t) &&
                    ("Mac OS" == N ? "Tasman" : "Trident")) ||
                  ("WebKit" == _ &&
                    /\bPlayStation\b(?! Vita\b)/i.test(F) &&
                    "NetFront")) && (_ = [l]),
                "IE" == F && (l = (/; *(?:XBLWP|ZuneWP)(\d+)/i.exec(t) || 0)[1])
                  ? ((F += " Mobile"),
                    (N = "Windows Phone " + (/\+$/.test(l) ? l : l + ".x")),
                    A.unshift("desktop mode"))
                  : /\bWPDesktop\b/i.test(t)
                  ? ((F = "IE Mobile"),
                    (N = "Windows Phone 8.x"),
                    A.unshift("desktop mode"),
                    W || (W = (/\brv:([\d.]+)/.exec(t) || 0)[1]))
                  : "IE" != F &&
                    "Trident" == _ &&
                    (l = /\brv:([\d.]+)/.exec(t)) &&
                    (F && A.push("identifying as " + F + (W ? " " + W : "")),
                    (F = "IE"),
                    (W = l[1])),
                D)
              ) {
                if (
                  ((u = "global"),
                  (p = null != (c = o) ? typeof c[u] : "number"),
                  /^(?:boolean|number|string|undefined)$/.test(p) ||
                    ("object" == p && !c[u]))
                )
                  m((l = o.runtime)) == v
                    ? ((F = "Adobe AIR"), (N = l.flash.system.Capabilities.os))
                    : m((l = o.phantom)) == O
                    ? ((F = "PhantomJS"),
                      (W =
                        (l = l.version || null) &&
                        l.major + "." + l.minor + "." + l.patch))
                    : "number" == typeof B.documentMode &&
                      (l = /\bTrident\/(\d+)/i.exec(t))
                    ? ((W = [W, B.documentMode]),
                      (l = +l[1] + 4) != W[1] &&
                        (A.push("IE " + W[1] + " mode"),
                        _ && (_[1] = ""),
                        (W[1] = l)),
                      (W = "IE" == F ? String(W[1].toFixed(1)) : W[0]))
                    : "number" == typeof B.documentMode &&
                      /^(?:Chrome|Firefox)\b/.test(F) &&
                      (A.push("masking as " + F + " " + W),
                      (F = "IE"),
                      (W = "11.0"),
                      (_ = ["Trident"]),
                      (N = "Windows"));
                else if (
                  (M &&
                    ((k = (l = M.lang.System).getProperty("os.arch")),
                    (N =
                      N ||
                      l.getProperty("os.name") +
                        " " +
                        l.getProperty("os.version"))),
                  C)
                ) {
                  try {
                    (W = o.require("ringo/engine").version.join(".")),
                      (F = "RingoJS");
                  } catch (e) {
                    (l = o.system) &&
                      l.global.system == o.system &&
                      ((F = "Narwhal"), N || (N = l[0].os || null));
                  }
                  F || (F = "Rhino");
                } else
                  "object" == typeof o.process &&
                    !o.process.browser &&
                    (l = o.process) &&
                    ("object" == typeof l.versions &&
                      ("string" == typeof l.versions.electron
                        ? (A.push("Node " + l.versions.node),
                          (F = "Electron"),
                          (W = l.versions.electron))
                        : "string" == typeof l.versions.nw &&
                          (A.push("Chromium " + W, "Node " + l.versions.node),
                          (F = "NW.js"),
                          (W = l.versions.nw))),
                    F ||
                      ((F = "Node.js"),
                      (k = l.arch),
                      (N = l.platform),
                      (W = (W = /[\d.]+/.exec(l.version)) ? W[0] : null)));
                N = N && h(N);
              }
              if (
                (W &&
                  (l =
                    /(?:[ab]|dp|pre|[ab]\d+pre)(?:\d+\+?)?$/i.exec(W) ||
                    /(?:alpha|beta)(?: ?\d)?/i.exec(
                      t + ";" + (D && i.appMinorVersion)
                    ) ||
                    (/\bMinefield\b/i.test(t) && "a")) &&
                  (($ = /b/i.test(l) ? "beta" : "alpha"),
                  (W =
                    W.replace(RegExp(l + "\\+?$"), "") +
                    ("beta" == $ ? P : T) +
                    (/\d+\+?/.exec(l) || ""))),
                "Fennec" == F ||
                  ("Firefox" == F &&
                    /\b(?:Android|Firefox OS|KaiOS)\b/.test(N)))
              )
                F = "Firefox Mobile";
              else if ("Maxthon" == F && W) W = W.replace(/\.[\d.]+/, ".x");
              else if (/\bXbox\b/i.test(G))
                "Xbox 360" == G && (N = null),
                  "Xbox 360" == G &&
                    /\bIEMobile\b/.test(t) &&
                    A.unshift("mobile mode");
              else if (
                (!/^(?:Chrome|IE|Opera)$/.test(F) &&
                  (!F || G || /Browser|Mobi/.test(F))) ||
                ("Windows CE" != N && !/Mobi/i.test(t))
              )
                if ("IE" == F && D)
                  try {
                    null === o.external && A.unshift("platform preview");
                  } catch (e) {
                    A.unshift("embedded");
                  }
                else
                  (/\bBlackBerry\b/.test(G) || /\bBB10\b/.test(t)) &&
                  (l =
                    (RegExp(G.replace(/ +/g, " *") + "/([.\\d]+)", "i").exec(
                      t
                    ) || 0)[1] || W)
                    ? ((N =
                        ((l = [l, /BB10/.test(t)])[1]
                          ? ((G = null), (j = "BlackBerry"))
                          : "Device Software") +
                        " " +
                        l[0]),
                      (W = null))
                    : this != f &&
                      "Wii" != G &&
                      ((D && R) ||
                        (/Opera/.test(F) && /\b(?:MSIE|Firefox)\b/i.test(t)) ||
                        ("Firefox" == F && /\bOS X (?:\d+\.){2,}/.test(N)) ||
                        ("IE" == F &&
                          ((N && !/^Win/.test(N) && W > 5.5) ||
                            (/\bWindows XP\b/.test(N) && W > 8) ||
                            (8 == W && !/\bTrident\b/.test(t))))) &&
                      !d.test((l = e.call(f, t.replace(d, "") + ";"))) &&
                      l.name &&
                      ((l =
                        "ing as " + l.name + ((l = l.version) ? " " + l : "")),
                      d.test(F)
                        ? (/\bIE\b/.test(l) && "Mac OS" == N && (N = null),
                          (l = "identify" + l))
                        : ((l = "mask" + l),
                          (F = I
                            ? h(I.replace(/([a-z])([A-Z])/g, "$1 $2"))
                            : "Opera"),
                          /\bIE\b/.test(l) && (N = null),
                          D || (W = null)),
                      (_ = ["Presto"]),
                      A.push(l));
              else F += " Mobile";
              (l = (/\bAppleWebKit\/([\d.]+\+?)/i.exec(t) || 0)[1]) &&
                ((l = [parseFloat(l.replace(/\.(\d)$/, ".0$1")), l]),
                "Safari" == F && "+" == l[1].slice(-1)
                  ? ((F = "WebKit Nightly"),
                    ($ = "alpha"),
                    (W = l[1].slice(0, -1)))
                  : (W != l[1] &&
                      W !=
                        (l[2] = (/\bSafari\/([\d.]+\+?)/i.exec(t) || 0)[1])) ||
                    (W = null),
                (l[1] = (/\b(?:Headless)?Chrome\/([\d.]+)/i.exec(t) || 0)[1]),
                537.36 == l[0] &&
                  537.36 == l[2] &&
                  parseFloat(l[1]) >= 28 &&
                  "WebKit" == _ &&
                  (_ = ["Blink"]),
                D && (g || l[1])
                  ? (_ && (_[1] = "like Chrome"),
                    (l =
                      l[1] ||
                      ((l = l[0]) < 530
                        ? 1
                        : l < 532
                        ? 2
                        : l < 532.05
                        ? 3
                        : l < 533
                        ? 4
                        : l < 534.03
                        ? 5
                        : l < 534.07
                        ? 6
                        : l < 534.1
                        ? 7
                        : l < 534.13
                        ? 8
                        : l < 534.16
                        ? 9
                        : l < 534.24
                        ? 10
                        : l < 534.3
                        ? 11
                        : l < 535.01
                        ? 12
                        : l < 535.02
                        ? "13+"
                        : l < 535.07
                        ? 15
                        : l < 535.11
                        ? 16
                        : l < 535.19
                        ? 17
                        : l < 536.05
                        ? 18
                        : l < 536.1
                        ? 19
                        : l < 537.01
                        ? 20
                        : l < 537.11
                        ? "21+"
                        : l < 537.13
                        ? 23
                        : l < 537.18
                        ? 24
                        : l < 537.24
                        ? 25
                        : l < 537.36
                        ? 26
                        : "Blink" != _
                        ? "27"
                        : "28")))
                  : (_ && (_[1] = "like Safari"),
                    (l =
                      (l = l[0]) < 400
                        ? 1
                        : l < 500
                        ? 2
                        : l < 526
                        ? 3
                        : l < 533
                        ? 4
                        : l < 534
                        ? "4+"
                        : l < 535
                        ? 5
                        : l < 537
                        ? 6
                        : l < 538
                        ? 7
                        : l < 601
                        ? 8
                        : l < 602
                        ? 9
                        : l < 604
                        ? 10
                        : l < 606
                        ? 11
                        : l < 608
                        ? 12
                        : "12")),
                _ &&
                  (_[1] +=
                    " " +
                    (l +=
                      "number" == typeof l ? ".x" : /[.+]/.test(l) ? "" : "+")),
                "Safari" == F && (!W || parseInt(W) > 45)
                  ? (W = l)
                  : "Chrome" == F &&
                    /\bHeadlessChrome/i.test(t) &&
                    A.unshift("headless")),
                "Opera" == F && (l = /\bzbov|zvav$/.exec(N))
                  ? ((F += " "),
                    A.unshift("desktop mode"),
                    "zvav" == l ? ((F += "Mini"), (W = null)) : (F += "Mobile"),
                    (N = N.replace(RegExp(" *" + l + "$"), "")))
                  : "Safari" == F && /\bChrome\b/.exec(_ && _[1])
                  ? (A.unshift("desktop mode"),
                    (F = "Chrome Mobile"),
                    (W = null),
                    /\bOS X\b/.test(N)
                      ? ((j = "Apple"), (N = "iOS 4.3+"))
                      : (N = null))
                  : /\bSRWare Iron\b/.test(F) && !W && (W = K("Chrome")),
                W &&
                  0 == W.indexOf((l = /[\d.]+$/.exec(N))) &&
                  t.indexOf("/" + l + "-") > -1 &&
                  (N = w(N.replace(l, ""))),
                N &&
                  -1 != N.indexOf(F) &&
                  !RegExp(F + " OS").test(N) &&
                  (N = N.replace(RegExp(" *" + S(F) + " *"), "")),
                _ &&
                  !/\b(?:Avant|Nook)\b/.test(F) &&
                  (/Browser|Lunascape|Maxthon/.test(F) ||
                    ("Safari" != F &&
                      /^iOS/.test(N) &&
                      /\bSafari\b/.test(_[1])) ||
                    (/^(?:Adobe|Arora|Breach|Midori|Opera|Phantom|Rekonq|Rock|Samsung Internet|Sleipnir|SRWare Iron|Vivaldi|Web)/.test(
                      F
                    ) &&
                      _[1])) &&
                  (l = _[_.length - 1]) &&
                  A.push(l),
                A.length && (A = ["(" + A.join("; ") + ")"]),
                j && G && G.indexOf(j) < 0 && A.push("on " + j),
                G && A.push((/^on /.test(A[A.length - 1]) ? "" : "on ") + G),
                N &&
                  ((l = / ([\d.+]+)$/.exec(N)),
                  (s = l && "/" == N.charAt(N.length - l[0].length - 1)),
                  (N = {
                    architecture: 32,
                    family: l && !s ? N.replace(l[0], "") : N,
                    version: l ? l[1] : null,
                    toString: function () {
                      var e = this.version;
                      return (
                        this.family +
                        (e && !s ? " " + e : "") +
                        (64 == this.architecture ? " 64-bit" : "")
                      );
                    },
                  })),
                (l = /\b(?:AMD|IA|Win|WOW|x86_|x)64\b/i.exec(k)) &&
                !/\bi686\b/i.test(k)
                  ? (N &&
                      ((N.architecture = 64),
                      (N.family = N.family.replace(RegExp(" *" + l), ""))),
                    F &&
                      (/\bWOW64\b/i.test(t) ||
                        (D &&
                          /\w(?:86|32)$/.test(i.cpuClass || i.platform) &&
                          !/\bWin64; x64\b/i.test(t))) &&
                      A.unshift("32-bit"))
                  : N &&
                    /^OS X/.test(N.family) &&
                    "Chrome" == F &&
                    parseFloat(W) >= 39 &&
                    (N.architecture = 64),
                t || (t = null);
              var X = {};
              return (
                (X.description = t),
                (X.layout = _ && _[0]),
                (X.manufacturer = j),
                (X.name = F),
                (X.prerelease = $),
                (X.product = G),
                (X.ua = t),
                (X.version = F && W),
                (X.os = N || {
                  architecture: null,
                  family: null,
                  version: null,
                  toString: function () {
                    return "null";
                  },
                }),
                (X.parse = e),
                (X.toString = function () {
                  return this.description || "";
                }),
                X.version && A.unshift(W),
                X.name && A.unshift(F),
                N &&
                  F &&
                  (N != String(N).split(" ")[0] ||
                    (N != F.split(" ")[0] && !G)) &&
                  A.push(G ? "(" + N + ")" : "on " + N),
                A.length && (X.description = A.join(" ")),
                X
              );
            })();
            (r.platform = y),
              void 0 ===
                (n = function () {
                  return y;
                }.call(t, o, t, e)) || (e.exports = n);
          }.call(this);
      },
      984: (e, t) => {
        "use strict";
        var o;
        Object.defineProperty(t, "__esModule", { value: !0 }),
          (t.DownloadItemState = void 0),
          (function (e) {
            (e.PENDING = "pending"),
              (e.IN_PROGRESS = "in_progress"),
              (e.INTERRUPTED = "interrupted"),
              (e.SKIPPED = "skipped"),
              (e.COMPLETE = "complete"),
              (e.ERROR = "error"),
              (e.PERCENT = "percent");
          })(o || (t.DownloadItemState = o = {}));
      },
      5821: (e, t, o) => {
        "use strict";
        Object.defineProperty(t, "__esModule", { value: !0 }),
          (t.DownloadLogManager = void 0);
        const n = o(984);
        class i {
          static updateDownloadLog(e) {
            this.downloadLog.set(e.id, e);
          }
          static updateDownloadLogFromSettings(e) {
            for (const t of e.completeDownloadLogs) this.updateDownloadLog(t);
          }
          static clearDownloadLog() {
            this.downloadLog.clear();
          }
          static getDownloadLog() {
            return this.downloadLog;
          }
          static getDownloadLogText(e) {
            return `${e.filename} - ${e.state} (id:${e.id}${
              e.message ? `, ${e.message}` : ""
            })`;
          }
          static downloadLogToText() {
            let e = "";
            this.downloadLog.forEach((t) => {
              e += `${this.getDownloadLogText(t)}\n`;
            });
            const t = new Blob([e], { type: "text/plain" }),
              o = URL.createObjectURL(t),
              n = document.createElement("a");
            (n.href = o),
              (n.download = "download_logs.txt"),
              document.body.appendChild(n),
              n.click(),
              document.body.removeChild(n),
              URL.revokeObjectURL(o);
          }
          static parseDownloadLog(e) {
            try {
              const t = e.split("\n").filter((e) => "" !== e.trim()),
                o = [];
              for (const e of t) {
                const t = e.match(/id:(\d+)/),
                  n = e.match(/- (\w+) \(/),
                  i = e.match(/^(.+) -/);
                if (t && n && i) {
                  const r = parseInt(t[1], 10),
                    a = n[1],
                    l = i[1].trim(),
                    s = e.match(/, (.+)\)$/),
                    c = s ? s[1] : void 0;
                  o.push({ id: r, filename: l, state: a, message: c });
                }
              }
              return o;
            } catch (e) {
              return [];
            }
          }
          static getCompleteItems(e) {
            return e.filter((e) => e.state === n.DownloadItemState.COMPLETE);
          }
        }
        (t.DownloadLogManager = i), (i.downloadLog = new Map());
      },
      1946: function (e, t, o) {
        "use strict";
        var n =
            (this && this.__awaiter) ||
            function (e, t, o, n) {
              return new (o || (o = Promise))(function (i, r) {
                function a(e) {
                  try {
                    s(n.next(e));
                  } catch (e) {
                    r(e);
                  }
                }
                function l(e) {
                  try {
                    s(n.throw(e));
                  } catch (e) {
                    r(e);
                  }
                }
                function s(e) {
                  var t;
                  e.done
                    ? i(e.value)
                    : ((t = e.value),
                      t instanceof o
                        ? t
                        : new o(function (e) {
                            e(t);
                          })).then(a, l);
                }
                s((n = n.apply(e, t || [])).next());
              });
            },
          i =
            (this && this.__importDefault) ||
            function (e) {
              return e && e.__esModule ? e : { default: e };
            };
        Object.defineProperty(t, "__esModule", { value: !0 });
        const r = i(o(1795)),
          a = o(508),
          l = o(984),
          s = o(5821);
        document.addEventListener("DOMContentLoaded", function () {
          const e = document.getElementById("log-container"),
            t = document.getElementById("clear-logs"),
            o = document.getElementById("export-logs"),
            i = document.getElementById("build-download-log"),
            c = document.getElementById("total-log-count"),
            d = document.getElementById("error-log-count"),
            u = document.getElementById("log-filter"),
            p = document.querySelectorAll("#quick-filters button");
          let b = "",
            g = [],
            h = [];
          const f = new a.Logger(a.LogSource.LogsPage);
          function m(t) {
            (e.innerHTML = ""),
              t && 0 !== t.length
                ? t.forEach((t) => {
                    const o = document.createElement("div");
                    o.classList.add("log-entry"),
                      t.Text.toLowerCase().includes("error") &&
                        o.classList.add("error-log");
                    const n = document.createElement("span");
                    n.textContent = t.Text;
                    const i = document.createElement("span"),
                      r = new Date(t.Time);
                    (i.textContent = r.toLocaleString()),
                      i.classList.add("log-time"),
                      o.appendChild(n),
                      o.appendChild(i),
                      e.appendChild(o);
                  })
                : (e.textContent = chrome.i18n.getMessage("noLogsAvailable"));
          }
          function S(e) {
            c.textContent = e.length.toString();
            let t = 0;
            e.forEach((e) => {
              e.Text.toLowerCase().includes("error") && t++;
            }),
              (d.textContent = t.toString());
          }
          function x(e) {
            const t = g.filter((t) => t.Text.toLowerCase().includes(e));
            (h = t), m(t), S(t);
          }
          chrome.storage.local.get("lastActiveTabUrl").then((e) => {
            b = e.lastActiveTabUrl || "";
          }),
            document.querySelectorAll("[data-i18n]").forEach((e) => {
              const t = e.getAttribute("data-i18n") || "",
                o = chrome.i18n.getMessage(t);
              o &&
                (e instanceof HTMLInputElement
                  ? e.setAttribute("placeholder", o)
                  : (e.textContent = o));
            }),
            document.querySelectorAll("[data-i18n-title]").forEach((e) => {
              const t = e.getAttribute("data-i18n-title") || "",
                o = chrome.i18n.getMessage(t);
              o && e.setAttribute("title", o);
            }),
            t.addEventListener("click", function () {
              confirm(chrome.i18n.getMessage("clearLogsConfirmation")) &&
                (f.clearLogs(),
                (e.innerHTML = chrome.i18n.getMessage("logsCleared")),
                (c.textContent = "0"),
                (d.textContent = "0"),
                (g = []),
                (h = []));
            }),
            o.addEventListener("click", function () {
              if (0 === h.length)
                return void alert(chrome.i18n.getMessage("noLogsToExport"));
              let e = "";
              h.forEach((t) => {
                const o = new Date(t.Time);
                e += `[${o.toLocaleString()}] ${t.Text}\n`;
              });
              const t = `\n        Browser: ${r.default.name} ${
                r.default.version
              }\n        Layout Engine: ${r.default.layout}\n        OS: ${
                r.default.os
              }\n        OS Family: ${
                r.default.os.family
              }\n        OS Version: ${
                r.default.os.version
              }\n        OS Architecture: ${
                r.default.os.architecture
              }\n        Product: ${
                r.default.product || "N/A"
              }\n        Manufacturer: ${
                r.default.manufacturer || "N/A"
              }\n        Description: ${r.default.description}\n        UA: ${
                r.default.ua
              }\n        `;
              (e += `\n${t}`),
                (e += `\nLast active tab: ${b}`),
                (e += `\nApp version: ${chrome.runtime.getManifest().version}`);
              const o = new Blob([e], { type: "text/plain" }),
                n = URL.createObjectURL(o),
                i = document.createElement("a");
              (i.href = n),
                (i.download = "download_logs.txt"),
                document.body.appendChild(i),
                i.click(),
                document.body.removeChild(i),
                URL.revokeObjectURL(n);
            }),
            i.addEventListener("click", function () {
              if (0 === g.length)
                return void alert(
                  chrome.i18n.getMessage("noLogsToExport") ||
                    "No logs to export"
                );
              const e = / - complete \(id:(\d+)/,
                t = new Map();
              if (
                (g.forEach((o) => {
                  const n = o.Text.match(e);
                  if (n) {
                    const e = parseInt(n[1], 10);
                    let i = `Track_${e}`;
                    const r = o.Text.match(/] (.+?) - complete/);
                    r && (i = r[1]),
                      t.set(e, {
                        id: e,
                        filename: i,
                        state: l.DownloadItemState.COMPLETE,
                        message: "",
                      });
                  }
                }),
                0 === t.size)
              )
                return void alert(
                  chrome.i18n.getMessage("noDownloadsFound") ||
                    "No downloads found in logs"
                );
              let o = "";
              t.forEach((e) => {
                o += `${s.DownloadLogManager.getDownloadLogText(e)}\n`;
              });
              const n = new Blob([o], { type: "text/plain" }),
                i = URL.createObjectURL(n),
                r = document.createElement("a");
              (r.href = i),
                (r.download = "downloadlog.txt"),
                document.body.appendChild(r),
                r.click(),
                document.body.removeChild(r),
                URL.revokeObjectURL(i);
            }),
            u.addEventListener("input", function () {
              x(this.value.toLowerCase());
            }),
            p.forEach((e) => {
              e.addEventListener("click", function () {
                const e = this.getAttribute("data-filter") || "";
                (u.value = e), x(e.toLowerCase());
              });
            }),
            (function () {
              return n(this, void 0, void 0, function* () {
                try {
                  (g = yield f.getLogs()),
                    (h = g),
                    S(g),
                    m(g),
                    (e.scrollTop = e.scrollHeight);
                } catch (t) {
                  e.textContent =
                    chrome.i18n.getMessage("errorLoadingLogs") ||
                    "Error loading logs";
                }
              });
            })().catch((e) => {});
        });
      },
      508: function (e, t, o) {
        "use strict";
        var n =
          (this && this.__awaiter) ||
          function (e, t, o, n) {
            return new (o || (o = Promise))(function (i, r) {
              function a(e) {
                try {
                  s(n.next(e));
                } catch (e) {
                  r(e);
                }
              }
              function l(e) {
                try {
                  s(n.throw(e));
                } catch (e) {
                  r(e);
                }
              }
              function s(e) {
                var t;
                e.done
                  ? i(e.value)
                  : ((t = e.value),
                    t instanceof o
                      ? t
                      : new o(function (e) {
                          e(t);
                        })).then(a, l);
              }
              s((n = n.apply(e, t || [])).next());
            });
          };
        Object.defineProperty(t, "__esModule", { value: !0 }),
          (t.Logger = t.LogSource = void 0);
        const i = o(984),
          r = o(5821);
        var a;
        !(function (e) {
          (e.None = ""),
            (e.Background = "BG"),
            (e.Content = "CS"),
            (e.PremiumPage = "PP"),
            (e.LogsPage = "LP");
        })(a || (t.LogSource = a = {}));
        class l {
          constructor(e) {
            (this.source = a.None),
              (this.logs_ = []),
              (this.lastStorageUpdate = 0),
              (this.updateTimeout = null),
              (this.isDirty = !1),
              (this.logsLoaded = !1),
              (this.logAny = (...e) => {
                this.log(
                  e
                    .map((e) =>
                      "object" == typeof e ? JSON.stringify(e) : e.toString()
                    )
                    .join()
                );
              }),
              (this.logComplete = (e, t) => {
                const o = r.DownloadLogManager.getDownloadLogText({
                  id: e,
                  filename: t,
                  state: i.DownloadItemState.COMPLETE,
                  message: "",
                });
                this.log(o);
              }),
              (this.log = (e) => {
                this.source && (e = `[${this.source}] ${e}`),
                  this.logs_.push({ Text: e, Time: Date.now() }),
                  this.logs_.length > l.MaxLogsStored && this.logs_.shift(),
                  (this.isDirty = !0),
                  this.scheduleStorageUpdate();
              }),
              (this.getLogs = () =>
                n(this, void 0, void 0, function* () {
                  return this.logsLoaded || (yield this.loadLogs()), this.logs_;
                })),
              (this.clearLogs = () => {
                (this.logs_ = []),
                  (this.isDirty = !1),
                  this.updateTimeout &&
                    (clearTimeout(this.updateTimeout),
                    (this.updateTimeout = null)),
                  chrome.storage.local.set({ downloadLogs: this.logs_ });
              }),
              e && (this.source = e),
              this.loadLogs();
          }
          loadLogs() {
            return n(this, void 0, void 0, function* () {
              try {
                const e = yield chrome.storage.local.get("downloadLogs");
                (this.logs_ = e.downloadLogs || []), (this.logsLoaded = !0);
              } catch (e) {
                this.logs_ = [];
              }
            });
          }
          saveToStorage() {
            return n(this, void 0, void 0, function* () {
              if (this.isDirty)
                try {
                  const e = yield chrome.storage.local.get("downloadLogs"),
                    t = [...(e.downloadLogs || []), ...this.logs_]
                      .sort((e, t) => e.Time - t.Time)
                      .filter(
                        (e, t, o) => t === o.findIndex((t) => t.Time === e.Time)
                      )
                      .slice(0, l.MaxLogsStored);
                  yield chrome.storage.local.set({ downloadLogs: t }),
                    (this.logs_ = []),
                    (this.isDirty = !1),
                    (this.lastStorageUpdate = Date.now());
                } catch (e) {}
            });
          }
          scheduleStorageUpdate() {
            if (this.updateTimeout) return;
            const e = Date.now() - this.lastStorageUpdate;
            e >= 5e3
              ? this.saveToStorage()
              : (this.updateTimeout = setTimeout(() => {
                  (this.updateTimeout = null), this.saveToStorage();
                }, 5e3 - e));
          }
        }
        (t.Logger = l),
          (l.MaxLogsStored = 8e3),
          "undefined" != typeof window && (window.Logger = l);
      },
    },
    t = {};
  function o(n) {
    var i = t[n];
    if (void 0 !== i) return i.exports;
    var r = (t[n] = { id: n, loaded: !1, exports: {} });
    return e[n].call(r.exports, r, r.exports, o), (r.loaded = !0), r.exports;
  }
  (o.g = (function () {
    if ("object" == typeof globalThis) return globalThis;
    try {
      return this || new Function("return this")();
    } catch (e) {
      if ("object" == typeof window) return window;
    }
  })()),
    (o.nmd = (e) => ((e.paths = []), e.children || (e.children = []), e));
  o(1946);
})();
