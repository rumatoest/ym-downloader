(() => {
  "use strict";
  var e = {
      5038: (e, t, i) => {
        Object.defineProperty(t, "__esModule", { value: !0 }),
          (t.ChromeMessageType = t.DownloadTrackPremiumRequest = void 0);
        const s = i(8185);
        var o;
        (t.DownloadTrackPremiumRequest = class {
          constructor(e, t, i, s, o, n) {
            (this.track = e),
              (this.path = t),
              (this.coverBase64 = i),
              (this.lyric = s),
              (this.reset = o),
              (this.index = n);
          }
          toDownloadStatus(e) {
            return Object.assign(
              {
                id: this.track.id,
                filename: s.TextSanitizer.generateTrackFilename(
                  "{artist} - {title}",
                  this.track,
                  this.index
                ),
              },
              e
            );
          }
        }),
          (function (e) {
            (e[(e.DOWNLOAD_TRACK = 0)] = "DOWNLOAD_TRACK"),
              (e[(e.DOWNLOAD_ALBUM = 1)] = "DOWNLOAD_ALBUM"),
              (e[(e.DOWNLOAD_PLAYLIST = 2)] = "DOWNLOAD_PLAYLIST"),
              (e[(e.DOWNLOAD_ARTIST = 3)] = "DOWNLOAD_ARTIST"),
              (e[(e.ADD_DOWNLOAD_LISTENER = 4)] = "ADD_DOWNLOAD_LISTENER"),
              (e[(e.ADD_ERROR_LISTENER = 5)] = "ADD_ERROR_LISTENER"),
              (e[(e.DOWNLOAD_EVENT = 6)] = "DOWNLOAD_EVENT"),
              (e[(e.DOWNLOAD_ERROR_EVENT = 7)] = "DOWNLOAD_ERROR_EVENT"),
              (e[(e.ERROR_EVENT = 8)] = "ERROR_EVENT"),
              (e[(e.LIST_DOWNLOAD_ITEMS = 9)] = "LIST_DOWNLOAD_ITEMS"),
              (e[(e.INTERRUPT_DOWNLOAD = 10)] = "INTERRUPT_DOWNLOAD"),
              (e[(e.CS_DOWNLOAD_PROGRESS = 11)] = "CS_DOWNLOAD_PROGRESS"),
              (e[(e.OPEN_DOWNLOAD_FOLDER = 12)] = "OPEN_DOWNLOAD_FOLDER"),
              (e[(e.NAVIGATE_TO_URL = 13)] = "NAVIGATE_TO_URL"),
              (e[(e.INTERRUPT_ALL_DOWNLOADS = 14)] = "INTERRUPT_ALL_DOWNLOADS"),
              (e[(e.CONTINUE_ALL_DOWNLOADS = 15)] = "CONTINUE_ALL_DOWNLOADS"),
              (e[(e.CLEAR_ALL_DOWNLOADS = 16)] = "CLEAR_ALL_DOWNLOADS"),
              (e[(e.NEW_DESIGN_CHECKED = 17)] = "NEW_DESIGN_CHECKED"),
              (e[(e.CHECK_DESIGN = 18)] = "CHECK_DESIGN"),
              (e[(e.GET_TRACK_INFO = 21)] = "GET_TRACK_INFO"),
              (e[(e.TRACK_GA4 = 22)] = "TRACK_GA4"),
              (e[(e.CHECK_PREMIUM = 23)] = "CHECK_PREMIUM"),
              (e[(e.ACTIVATE_PREMIUM = 24)] = "ACTIVATE_PREMIUM"),
              (e[(e.DOWNLOAD_TRACK_PREMIUM = 25)] = "DOWNLOAD_TRACK_PREMIUM"),
              (e[(e.TRACK_FILENAME_DOWNLOAD = 26)] = "TRACK_FILENAME_DOWNLOAD"),
              (e[(e.STOP_SONGS_PROCESSING = 27)] = "STOP_SONGS_PROCESSING"),
              (e[(e.PROCESS_DOWNLOAD_LOG = 28)] = "PROCESS_DOWNLOAD_LOG");
          })(o || (t.ChromeMessageType = o = {}));
      },
      984: (e, t) => {
        var i;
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
          })(i || (t.DownloadItemState = i = {}));
      },
      7992: function (e, t) {
        var i =
          (this && this.__awaiter) ||
          function (e, t, i, s) {
            return new (i || (i = Promise))(function (o, n) {
              function r(e) {
                try {
                  l(s.next(e));
                } catch (e) {
                  n(e);
                }
              }
              function a(e) {
                try {
                  l(s.throw(e));
                } catch (e) {
                  n(e);
                }
              }
              function l(e) {
                var t;
                e.done
                  ? o(e.value)
                  : ((t = e.value),
                    t instanceof i
                      ? t
                      : new i(function (e) {
                          e(t);
                        })).then(r, a);
              }
              l((s = s.apply(e, t || [])).next());
            });
          };
        Object.defineProperty(t, "__esModule", { value: !0 }),
          (t.UserSettings = void 0);
        t.UserSettings = class {
          constructor() {
            (this.coverSize = 300),
              (this.filenameFormat = "{artist} - {title} {version}"),
              (this.downloadPath = ""),
              (this.downloadAlbumsInSeparateFolder = !0),
              (this.downloadPlaylistsInSeparateFolder = !0),
              (this.downloadArtistsInSeparateFolder = !0),
              (this.maxQueueSize = -1),
              (this.concurrency = 3),
              (this.showProgressPopup = !0),
              (this.downloadLossless = !1),
              (this.experements = !1),
              (this.maxErrorsInRow = 5),
              (this.isPremium = !1),
              (this.secretKey = ""),
              (this.lastActivationTime = 0),
              chrome &&
                chrome.storage.onChanged.addListener((e) => {
                  var t,
                    i,
                    s,
                    o,
                    n,
                    r,
                    a,
                    l,
                    d,
                    c,
                    u,
                    h,
                    m,
                    g,
                    p,
                    v,
                    L,
                    w,
                    E,
                    y,
                    _,
                    A;
                  (this.coverSize =
                    null !==
                      (i =
                        null === (t = e.coverSize) || void 0 === t
                          ? void 0
                          : t.newValue) && void 0 !== i
                      ? i
                      : this.coverSize),
                    (this.filenameFormat =
                      null !==
                        (o =
                          null === (s = e.filenameFormat) || void 0 === s
                            ? void 0
                            : s.newValue) && void 0 !== o
                        ? o
                        : this.filenameFormat),
                    (this.downloadAlbumsInSeparateFolder =
                      null !==
                        (r =
                          null === (n = e.downloadAlbumsInSeparateFolder) ||
                          void 0 === n
                            ? void 0
                            : n.newValue) && void 0 !== r
                        ? r
                        : this.downloadAlbumsInSeparateFolder),
                    (this.showProgressPopup =
                      null !==
                        (l =
                          null === (a = e.showProgressPopup) || void 0 === a
                            ? void 0
                            : a.newValue) && void 0 !== l
                        ? l
                        : this.showProgressPopup),
                    (this.downloadArtistsInSeparateFolder =
                      null !==
                        (c =
                          null === (d = e.downloadArtistsInSeparateFolder) ||
                          void 0 === d
                            ? void 0
                            : d.newValue) && void 0 !== c
                        ? c
                        : this.downloadArtistsInSeparateFolder),
                    (this.downloadPlaylistsInSeparateFolder =
                      null !==
                        (h =
                          null === (u = e.downloadPlaylistsInSeparateFolder) ||
                          void 0 === u
                            ? void 0
                            : u.newValue) && void 0 !== h
                        ? h
                        : this.downloadPlaylistsInSeparateFolder),
                    (this.maxQueueSize =
                      null !==
                        (g =
                          null === (m = e.maxQueueSize) || void 0 === m
                            ? void 0
                            : m.newValue) && void 0 !== g
                        ? g
                        : this.maxQueueSize),
                    (this.concurrency =
                      null !==
                        (v =
                          null === (p = e.concurrency) || void 0 === p
                            ? void 0
                            : p.newValue) && void 0 !== v
                        ? v
                        : this.concurrency),
                    void 0 !==
                      (null === (L = e.downloadLossless) || void 0 === L
                        ? void 0
                        : L.newValue) &&
                      (this.downloadLossless = e.downloadLossless.newValue),
                    void 0 !==
                      (null === (w = e.experements) || void 0 === w
                        ? void 0
                        : w.newValue) &&
                      (this.experements = e.experements.newValue),
                    void 0 !==
                      (null === (E = e.maxErrorsInRow) || void 0 === E
                        ? void 0
                        : E.newValue) &&
                      (this.maxErrorsInRow = e.maxErrorsInRow.newValue),
                    void 0 !==
                      (null === (y = e.isPremium) || void 0 === y
                        ? void 0
                        : y.newValue) &&
                      (this.isPremium = e.isPremium.newValue),
                    void 0 !==
                      (null === (_ = e.secretKey) || void 0 === _
                        ? void 0
                        : _.newValue) &&
                      (this.secretKey = e.secretKey.newValue),
                    void 0 !==
                      (null === (A = e.lastActivationTime) || void 0 === A
                        ? void 0
                        : A.newValue) &&
                      (this.lastActivationTime = e.lastActivationTime.newValue);
                });
          }
          load() {
            return i(this, void 0, void 0, function* () {
              if (chrome)
                return new Promise((e) => {
                  chrome.storage.sync.get(Object.keys(this), (t) => {
                    var i, s, o, n, r, a, l, d;
                    (this.coverSize =
                      null !== (i = t.coverSize) && void 0 !== i
                        ? i
                        : this.coverSize),
                      (this.filenameFormat =
                        null !== (s = t.filenameFormat) && void 0 !== s
                          ? s
                          : this.filenameFormat),
                      (this.downloadAlbumsInSeparateFolder =
                        null !== (o = t.downloadAlbumsInSeparateFolder) &&
                        void 0 !== o
                          ? o
                          : this.downloadAlbumsInSeparateFolder),
                      (this.downloadArtistsInSeparateFolder =
                        null !== (n = t.downloadArtistsInSeparateFolder) &&
                        void 0 !== n
                          ? n
                          : this.downloadArtistsInSeparateFolder),
                      (this.downloadPlaylistsInSeparateFolder =
                        null !== (r = t.downloadPlaylistsInSeparateFolder) &&
                        void 0 !== r
                          ? r
                          : this.downloadPlaylistsInSeparateFolder),
                      (this.maxQueueSize =
                        null !== (a = t.maxQueueSize) && void 0 !== a
                          ? a
                          : this.maxQueueSize),
                      (this.concurrency =
                        null !== (l = t.concurrency) && void 0 !== l
                          ? l
                          : this.concurrency),
                      (this.showProgressPopup =
                        null !== (d = t.showProgressPopup) && void 0 !== d
                          ? d
                          : this.showProgressPopup),
                      void 0 !== t.downloadLossless &&
                        (this.downloadLossless = t.downloadLossless),
                      void 0 !== t.experements &&
                        (this.experements = t.experements),
                      void 0 !== t.maxErrorsInRow &&
                        (this.maxErrorsInRow = t.maxErrorsInRow),
                      void 0 !== t.isPremium && (this.isPremium = t.isPremium),
                      void 0 !== t.secretKey && (this.secretKey = t.secretKey),
                      void 0 !== t.lastActivationTime &&
                        (this.lastActivationTime = t.lastActivationTime),
                      e();
                  });
                });
            });
          }
          save() {
            return i(this, void 0, void 0, function* () {
              if (chrome)
                return new Promise((e) => {
                  chrome.storage.sync.set(this, e);
                });
            });
          }
        };
      },
      5821: (e, t, i) => {
        Object.defineProperty(t, "__esModule", { value: !0 }),
          (t.DownloadLogManager = void 0);
        const s = i(984);
        class o {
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
              i = URL.createObjectURL(t),
              s = document.createElement("a");
            (s.href = i),
              (s.download = "download_logs.txt"),
              document.body.appendChild(s),
              s.click(),
              document.body.removeChild(s),
              URL.revokeObjectURL(i);
          }
          static parseDownloadLog(e) {
            try {
              const t = e.split("\n").filter((e) => "" !== e.trim()),
                i = [];
              for (const e of t) {
                const t = e.match(/id:(\d+)/),
                  s = e.match(/- (\w+) \(/),
                  o = e.match(/^(.+) -/);
                if (t && s && o) {
                  const n = parseInt(t[1], 10),
                    r = s[1],
                    a = o[1].trim(),
                    l = e.match(/, (.+)\)$/),
                    d = l ? l[1] : void 0;
                  i.push({ id: n, filename: a, state: r, message: d });
                }
              }
              return i;
            } catch (e) {
              return [];
            }
          }
          static getCompleteItems(e) {
            return e.filter((e) => e.state === s.DownloadItemState.COMPLETE);
          }
        }
        (t.DownloadLogManager = o), (o.downloadLog = new Map());
      },
      5083: function (e, t, i) {
        var s =
          (this && this.__awaiter) ||
          function (e, t, i, s) {
            return new (i || (i = Promise))(function (o, n) {
              function r(e) {
                try {
                  l(s.next(e));
                } catch (e) {
                  n(e);
                }
              }
              function a(e) {
                try {
                  l(s.throw(e));
                } catch (e) {
                  n(e);
                }
              }
              function l(e) {
                var t;
                e.done
                  ? o(e.value)
                  : ((t = e.value),
                    t instanceof i
                      ? t
                      : new i(function (e) {
                          e(t);
                        })).then(r, a);
              }
              l((s = s.apply(e, t || [])).next());
            });
          };
        Object.defineProperty(t, "__esModule", { value: !0 });
        const o = i(9807),
          n = i(7992),
          r = i(5038),
          a = i(508),
          l = new a.Logger(a.LogSource.PremiumPage);
        class d {
          constructor() {
            (this.initializationComplete = !1),
              (this.redirect = !1),
              (this.settings = new n.UserSettings()),
              (this.redirect =
                "true" ===
                new URLSearchParams(window.location.search).get("redirect"));
            try {
              this.initialize();
            } catch (e) {
              l.log(`Error initializing premium page: ${e}`),
                setTimeout(() => this.handleInitializationError(), 0);
            }
          }
          withLoading(e) {
            this.showLoading(!0), e().then(() => this.showLoading(!1));
          }
          initialize() {
            return s(this, void 0, void 0, function* () {
              (0, o.localizeHtml)(),
                this.initializeElements(),
                this.withLoading(() =>
                  s(this, void 0, void 0, function* () {
                    yield this.initializeSettings();
                  })
                ),
                (this.initializationComplete = !0),
                this.bindEvents();
            });
          }
          handleInitializationError() {
            try {
              const e = document.getElementById("statusBadge"),
                t = document.getElementById("statusText");
              e &&
                t &&
                (e.classList.remove("premium"),
                (t.textContent = chrome.i18n.getMessage(
                  "premium_status_free"
                )));
              const i = document.getElementById("errorMessage");
              i &&
                (i.classList.remove("hidden"),
                (i.textContent =
                  "Error initializing premium page. Please try again later."),
                setTimeout(() => {
                  i.classList.add("hidden");
                }, 5e3));
              const s = document.getElementById("loadingIndicator");
              s && !s.classList.contains("hidden") && s.classList.add("hidden");
            } catch (e) {
              l.log(`Critical error handling initialization failure: ${e}`);
            }
          }
          initializeElements() {
            var e;
            if (
              ((this.secretKey = document.getElementById("secretKey")),
              (this.statusBadge = document.getElementById("statusBadge")),
              (this.statusText = document.getElementById("statusText")),
              (this.errorMessage = document.getElementById("errorMessage")),
              (this.successMessage = document.getElementById("successMessage")),
              (this.loadingIndicator =
                document.getElementById("loadingIndicator")),
              (this.premiumForm = document.getElementById("premiumForm")),
              (this.downloadsBadge = document.getElementById("downloadsBadge")),
              (this.redirectNotification = document.getElementById(
                "redirectNotification"
              )),
              (this.donateConsentOverlay = document.getElementById(
                "donateConsentOverlay"
              )),
              (this.consentCheckbox =
                document.getElementById("consentCheckbox")),
              (this.proceedToDonateButton = document.getElementById(
                "proceedToDonateButton"
              )),
              !(
                this.secretKey &&
                this.statusBadge &&
                this.statusText &&
                this.errorMessage &&
                this.successMessage &&
                this.loadingIndicator &&
                this.premiumForm &&
                this.donateConsentOverlay &&
                this.consentCheckbox &&
                this.proceedToDonateButton &&
                this.redirectNotification
              ))
            )
              throw new Error("Required DOM elements not found");
            document.getElementById("permissionMessage")
              ? (this.permissionMessage =
                  document.getElementById("permissionMessage"))
              : ((this.permissionMessage = document.createElement("div")),
                (this.permissionMessage.id = "permissionMessage"),
                (this.permissionMessage.className = "message info hidden"),
                this.permissionMessage.setAttribute("role", "alert"),
                this.permissionMessage.setAttribute("aria-hidden", "true"),
                (this.permissionMessage.textContent =
                  chrome.i18n.getMessage("premium_permission_required") ||
                  "Permission required to verify your premium status."),
                null === (e = this.errorMessage.parentNode) ||
                  void 0 === e ||
                  e.insertBefore(this.permissionMessage, this.errorMessage));
          }
          initializeSettings() {
            return s(this, void 0, void 0, function* () {
              try {
                yield this.settings.load();
                const e = yield o.PremiumHelper.checkPremiumStatus();
                this.updatePremiumStatus(e);
                const t = document.querySelector(".ribbon span");
                t &&
                  (t.textContent = chrome.i18n.getMessage(
                    "premium_recommended"
                  )),
                  this.updateDownloadsBadge();
                const i = yield chrome.storage.sync.get("donateTermsAgreed");
                !0 === i.donateTermsAgreed &&
                  (this.proceedToDonateButton.disabled =
                    !this.consentCheckbox.checked),
                  this.redirect && !e && this.showRedirectNotification();
              } catch (e) {
                l.log(`Error loading settings: ${e}`),
                  this.updatePremiumStatus(!1);
              }
            });
          }
          updatePremiumStatus(e) {
            e
              ? (this.statusBadge.classList.add("premium"),
                (this.statusText.textContent = chrome.i18n.getMessage(
                  "premium_status_premium"
                )))
              : (this.statusBadge.classList.remove("premium"),
                (this.statusText.textContent = chrome.i18n.getMessage(
                  "premium_status_free"
                )));
          }
          updateDownloadsBadge() {
            return s(this, void 0, void 0, function* () {
              try {
                const e = yield o.PremiumHelper.getPremiumDownloads();
                this.downloadsBadge &&
                  ((this.downloadsBadge.textContent = e.toString()),
                  e > 0 && this.downloadsBadge.classList.add("show")),
                  this.updateTrialText(e);
              } catch (e) {
                l.log(`Error getting premium downloads: ${e}`);
              }
            });
          }
          updateTrialText(e) {
            if (e > 0 && e < 10) {
              const t = 10 - e,
                i = document.querySelector(".plan-card.free .plan-features");
              if (i) {
                const e = chrome.i18n
                  .getMessage("premium_free_plan_features")
                  .replace(
                    /✓ Trial Lossless: 10 downloads/,
                    `✓ Trial Lossless: ${t} downloads remaining`
                  );
                i.innerHTML = e;
              }
            }
          }
          bindEvents() {
            this.premiumForm.addEventListener("submit", (e) =>
              s(this, void 0, void 0, function* () {
                e.preventDefault(), yield this.activatePremiumHandler();
              })
            );
            const e = document.getElementById("donateButton");
            null == e ||
              e.addEventListener("click", () => {
                this.showDonateConsentOverlay();
              }),
              this.consentCheckbox.addEventListener("change", () =>
                s(this, void 0, void 0, function* () {
                  this.proceedToDonateButton.disabled =
                    !this.consentCheckbox.checked;
                })
              ),
              this.proceedToDonateButton.addEventListener("click", () =>
                s(this, void 0, void 0, function* () {
                  this.consentCheckbox.checked &&
                    (yield chrome.storage.sync.set({ donateTermsAgreed: !0 }),
                    this.trackGA("donate_terms_agreed", {
                      source: "premium_page",
                    }),
                    window.open(
                      "https://donate.stream/dreambuilder_first",
                      "_blank"
                    ),
                    this.hideDonateConsentOverlay());
                })
              );
            const t = this.donateConsentOverlay.querySelector(".close-overlay");
            null == t ||
              t.addEventListener("click", () => {
                this.hideDonateConsentOverlay();
              }),
              this.donateConsentOverlay.addEventListener("click", (e) => {
                e.target === this.donateConsentOverlay &&
                  this.hideDonateConsentOverlay();
              });
            const i = this.redirectNotification.querySelector(
              ".notification-close"
            );
            null == i ||
              i.addEventListener("click", () => {
                this.redirectNotification.classList.add("hidden");
              });
          }
          showDonateConsentOverlay() {
            this.donateConsentOverlay.classList.remove("hidden"),
              (document.body.style.overflow = "hidden");
          }
          hideDonateConsentOverlay() {
            this.donateConsentOverlay.classList.add("hidden"),
              (document.body.style.overflow = "");
          }
          trackGA(e, t) {
            c(
              {
                type: r.ChromeMessageType.TRACK_GA4,
                eventName: e,
                eventProps: t,
              },
              () => {}
            );
          }
          activatePremiumHandler() {
            return s(this, void 0, void 0, function* () {
              const e = this.secretKey.value.trim();
              e
                ? this.withLoading(() =>
                    s(this, void 0, void 0, function* () {
                      this.hideAllMessages();
                      try {
                        if (!(yield this.ensureApiPermission()))
                          return void this.showPermissionMessage();
                        const t = yield (function (e) {
                          return s(this, void 0, void 0, function* () {
                            return new Promise((t) => {
                              try {
                                c(
                                  {
                                    type: r.ChromeMessageType.ACTIVATE_PREMIUM,
                                    key: e,
                                  },
                                  (e) => {
                                    if (chrome.runtime.lastError)
                                      return (
                                        l.log(
                                          `Error activating premium: ${chrome.runtime.lastError}`
                                        ),
                                        void t(!1)
                                      );
                                    e && e.success ? t(!0) : t(!1);
                                  }
                                );
                              } catch (e) {
                                l.log(`Error activating premium: ${e}`), t(!1);
                              }
                            });
                          });
                        })(e);
                        l.log(`Check key result: ${t}`),
                          t
                            ? (this.updatePremiumStatus(!0),
                              this.showMessage(this.successMessage),
                              this.redirectNotification.classList.add("hidden"),
                              (this.secretKey.value = ""))
                            : this.showMessage(this.errorMessage);
                      } catch (e) {
                        l.log(`Error activating premium: ${e}`),
                          this.showMessage(this.errorMessage);
                      }
                    })
                  )
                : (l.log("No key provided"),
                  this.showMessage(this.errorMessage));
            });
          }
          ensureApiPermission() {
            return s(this, void 0, void 0, function* () {
              try {
                let e = yield chrome.permissions.contains({
                  origins: [`${o.PremiumHelper.PRO_API_ENDPOINT}/*`],
                });
                return (
                  e ||
                    (e = yield chrome.permissions.request({
                      origins: [`${o.PremiumHelper.PRO_API_ENDPOINT}/*`],
                    })),
                  e
                );
              } catch (e) {
                return !1;
              }
            });
          }
          showLoading(e) {
            e
              ? (this.loadingIndicator.classList.remove("hidden"),
                this.initializationComplete &&
                  ((this.secretKey.disabled = !0),
                  (this.premiumForm.querySelector("button").disabled = !0)))
              : (this.loadingIndicator.classList.add("hidden"),
                this.initializationComplete &&
                  ((this.secretKey.disabled = !1),
                  (this.premiumForm.querySelector("button").disabled = !1)));
          }
          showMessage(e) {
            e.classList.remove("hidden"),
              setTimeout(() => {
                e.classList.add("hidden");
              }, 3e3);
          }
          hideAllMessages() {
            this.errorMessage.classList.add("hidden"),
              this.errorMessage.setAttribute("aria-hidden", "true"),
              this.successMessage.classList.add("hidden"),
              this.successMessage.setAttribute("aria-hidden", "true"),
              this.permissionMessage.classList.add("hidden"),
              this.permissionMessage.setAttribute("aria-hidden", "true");
          }
          showPermissionMessage() {
            this.hideAllMessages(),
              this.permissionMessage.classList.remove("hidden"),
              this.permissionMessage.setAttribute("aria-hidden", "false");
          }
          showRedirectNotification() {
            setTimeout(() => {
              this.redirectNotification.classList.remove("hidden"),
                this.trackGA("redirect_notification_shown", {
                  source: "premium_page",
                });
            }, 500);
          }
        }
        function c(e, t) {
          chrome.runtime.sendMessage({ Message: e, Source: "premium" }, t);
        }
        document.addEventListener("DOMContentLoaded", () => {
          try {
            new d();
          } catch (e) {
            l.log(`Error creating PremiumPage instance: ${e}`);
            const t = document.createElement("div");
            (t.style.color = "red"),
              (t.style.padding = "20px"),
              (t.style.textAlign = "center"),
              (t.textContent =
                "Failed to initialize premium page. Please try again later."),
              document.body.appendChild(t);
            const i = document.getElementById("loadingIndicator");
            i && !i.classList.contains("hidden") && i.classList.add("hidden");
          }
        });
      },
      508: function (e, t, i) {
        var s =
          (this && this.__awaiter) ||
          function (e, t, i, s) {
            return new (i || (i = Promise))(function (o, n) {
              function r(e) {
                try {
                  l(s.next(e));
                } catch (e) {
                  n(e);
                }
              }
              function a(e) {
                try {
                  l(s.throw(e));
                } catch (e) {
                  n(e);
                }
              }
              function l(e) {
                var t;
                e.done
                  ? o(e.value)
                  : ((t = e.value),
                    t instanceof i
                      ? t
                      : new i(function (e) {
                          e(t);
                        })).then(r, a);
              }
              l((s = s.apply(e, t || [])).next());
            });
          };
        Object.defineProperty(t, "__esModule", { value: !0 }),
          (t.Logger = t.LogSource = void 0);
        const o = i(984),
          n = i(5821);
        var r;
        !(function (e) {
          (e.None = ""),
            (e.Background = "BG"),
            (e.Content = "CS"),
            (e.PremiumPage = "PP"),
            (e.LogsPage = "LP");
        })(r || (t.LogSource = r = {}));
        class a {
          constructor(e) {
            (this.source = r.None),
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
                const i = n.DownloadLogManager.getDownloadLogText({
                  id: e,
                  filename: t,
                  state: o.DownloadItemState.COMPLETE,
                  message: "",
                });
                this.log(i);
              }),
              (this.log = (e) => {
                this.source && (e = `[${this.source}] ${e}`),
                  this.logs_.push({ Text: e, Time: Date.now() }),
                  this.logs_.length > a.MaxLogsStored && this.logs_.shift(),
                  (this.isDirty = !0),
                  this.scheduleStorageUpdate();
              }),
              (this.getLogs = () =>
                s(this, void 0, void 0, function* () {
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
            return s(this, void 0, void 0, function* () {
              try {
                const e = yield chrome.storage.local.get("downloadLogs");
                (this.logs_ = e.downloadLogs || []), (this.logsLoaded = !0);
              } catch (e) {
                this.logs_ = [];
              }
            });
          }
          saveToStorage() {
            return s(this, void 0, void 0, function* () {
              if (this.isDirty)
                try {
                  const e = yield chrome.storage.local.get("downloadLogs"),
                    t = [...(e.downloadLogs || []), ...this.logs_]
                      .sort((e, t) => e.Time - t.Time)
                      .filter(
                        (e, t, i) => t === i.findIndex((t) => t.Time === e.Time)
                      )
                      .slice(0, a.MaxLogsStored);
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
        (t.Logger = a),
          (a.MaxLogsStored = 8e3),
          "undefined" != typeof window && (window.Logger = a);
      },
      9807: function (e, t, i) {
        var s =
          (this && this.__awaiter) ||
          function (e, t, i, s) {
            return new (i || (i = Promise))(function (o, n) {
              function r(e) {
                try {
                  l(s.next(e));
                } catch (e) {
                  n(e);
                }
              }
              function a(e) {
                try {
                  l(s.throw(e));
                } catch (e) {
                  n(e);
                }
              }
              function l(e) {
                var t;
                e.done
                  ? o(e.value)
                  : ((t = e.value),
                    t instanceof i
                      ? t
                      : new i(function (e) {
                          e(t);
                        })).then(r, a);
              }
              l((s = s.apply(e, t || [])).next());
            });
          };
        Object.defineProperty(t, "__esModule", { value: !0 }),
          (t.PremiumHelper = void 0),
          (t.localizeHtml = function () {
            document.querySelectorAll("*[loc]").forEach((e) => {
              const t = e.getAttribute("loc"),
                i =
                  0 === e.childElementCount ||
                  "true" === e.getAttribute("loc-html")
                    ? e
                    : e.childNodes[0];
              t && (i.innerHTML = chrome.i18n.getMessage(t));
            }),
              document.querySelectorAll("*[loc-title]").forEach((e) => {
                const t = e.getAttribute("loc-title");
                t && (e.title = chrome.i18n.getMessage(t));
              }),
              document
                .querySelectorAll("input[loc-placeholder]")
                .forEach((e) => {
                  const t = e.getAttribute("loc-placeholder");
                  t && (e.placeholder = chrome.i18n.getMessage(t));
                });
          });
        const o = i(5038);
        class n {
          static getValidateEndpoint(e) {
            return `${e}/api/validate-key`;
          }
          static checkPremiumStatus() {
            return s(this, void 0, void 0, function* () {
              return new Promise((e) => {
                try {
                  chrome.runtime.sendMessage(
                    {
                      Source: "premium",
                      Message: { type: o.ChromeMessageType.CHECK_PREMIUM },
                    },
                    (t) => {
                      chrome.runtime.lastError
                        ? e(!1)
                        : t && t.success
                        ? e(t.isPremium || !1)
                        : e(!1);
                    }
                  );
                } catch (t) {
                  e(!1);
                }
                setTimeout(() => {
                  e(!1);
                }, 3e3);
              });
            });
          }
          static trackPremiumDownload(e) {
            return s(this, void 0, void 0, function* () {
              e || (e = 1);
              let t =
                (yield chrome.storage.sync.get(this.PREMIUM_DOWNLOADS_KEY))[
                  this.PREMIUM_DOWNLOADS_KEY
                ] || 0;
              (t += e),
                yield chrome.storage.sync.set({
                  [this.PREMIUM_DOWNLOADS_KEY]: t,
                });
            });
          }
          static clearDownloads() {
            return s(this, void 0, void 0, function* () {
              yield chrome.storage.sync.remove(this.PREMIUM_DOWNLOADS_KEY);
            });
          }
          static getPremiumDownloads() {
            return s(this, void 0, void 0, function* () {
              return (
                (yield chrome.storage.sync.get(this.PREMIUM_DOWNLOADS_KEY))[
                  this.PREMIUM_DOWNLOADS_KEY
                ] || 0
              );
            });
          }
        }
        (t.PremiumHelper = n),
          (n.PRO_API_ENDPOINT_LEGACY =
            "https://shy-glade-6a6e.dreambuilder-first.workers.dev"),
          (n.PRO_API_ENDPOINT = "https://ymdmusic.top"),
          (n.PREMIUM_DOWNLOADS_KEY = "premiumDownloads");
      },
      8185: (e, t) => {
        Object.defineProperty(t, "__esModule", { value: !0 }),
          (t.TextSanitizer = void 0);
        class i {
          static sanitizeFileName(e) {
            if (!e) return "Unknown";
            let t = e
              .replace(/[<>:"\/\\|]/g, "-")
              .replace(/\*/g, "★")
              .replace(/\?/g, "？")
              .replace(/\.\./g, ".․")
              .replace(/\s+/g, " ")
              .replace(/\.+$/, "․")
              .replaceAll(":", "-")
              .replaceAll("?", "%63")
              .replaceAll("*", "%2A")
              .replaceAll("/", "%47")
              .replaceAll("\\", "%5C")
              .replaceAll('"', "%22")
              .replaceAll("|", "%124")
              .trim();
            const i = new TextEncoder();
            for (; i.encode(t).length > 255; ) t = t.slice(0, -1);
            try {
              return decodeURIComponent(encodeURIComponent(t));
            } catch (e) {
              return t || "Unknown";
            }
          }
          static sanitizeFolderName(e) {
            return e
              ? e
                  .replace(/\.\./g, ".․")
                  .replace(/\s+/g, " ")
                  .replace(/\.+$/, "․")
                  .replaceAll(":", "-")
                  .replaceAll("?", "%63")
                  .replaceAll("*", "%2A")
                  .replaceAll("/", "%47")
                  .replaceAll("\\", "%5C")
                  .replaceAll('"', "%22")
                  .replaceAll("|", "%124")
                  .replaceAll("<", "%3C")
                  .replaceAll(">", "%3E")
                  .trim()
              : "";
          }
          static generateTrackFilename(e, t, i) {
            return this.generateTrackFilenameBase(
              e,
              t.title,
              t.albums.length > 0 ? t.albums[0].title : "",
              t.artists.map((e) => e.name),
              t.id.toString(),
              t.version,
              i
            );
          }
          static generateTrackFilenameBase(e, t, s, o, n, r, a, l = !0) {
            let d = e
              .replaceAll("{title}", l ? i.sanitizeFileName(t) : t)
              .replaceAll("{album}", l ? i.sanitizeFileName(s) : s)
              .replaceAll("{artist}", l ? i.sanitizeFileName(o[0]) : o[0])
              .replaceAll(
                "{artists}",
                l ? i.sanitizeFileName(o.join(", ")) : o.join(", ")
              )
              .replaceAll("{tracknumber}", n)
              .replaceAll(
                "{trackindex}",
                (null == a ? void 0 : a.toString()) || ""
              );
            const c = r ? (l ? i.sanitizeFileName(r) : r) : "";
            return (d = d.replaceAll("{version}", c ? `(${c})` : "")), d.trim();
          }
        }
        t.TextSanitizer = i;
      },
    },
    t = {};
  (function i(s) {
    var o = t[s];
    if (void 0 !== o) return o.exports;
    var n = (t[s] = { exports: {} });
    return e[s].call(n.exports, n, n.exports, i), n.exports;
  })(5083);
})();
