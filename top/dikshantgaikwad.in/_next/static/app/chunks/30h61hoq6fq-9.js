(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 69430, e => {
    "use strict";
    let t, i, s, r, n, o, a, l, u, h, c, d;
    var p, f, g, v, _, m = e.i(47167);
    let y = "u" > typeof window ? window : void 0
        , b = "u" > typeof globalThis ? globalThis : y
        , w = null == b ? void 0 : b.navigator
        , E = null == b ? void 0 : b.document
        , x = null == b ? void 0 : b.location
        , S = null == b ? void 0 : b.fetch
        , k = (null == b ? void 0 : b.XMLHttpRequest) && "withCredentials" in new b.XMLHttpRequest ? b.XMLHttpRequest : void 0
        , $ = null == b ? void 0 : b.AbortController
        , T = null == b ? void 0 : b.CompressionStream
        , P = null == w ? void 0 : w.userAgent
        , R = "u" > typeof globalThis ? globalThis : y;
    R && "u" < typeof self && (R.self = R),
        R && "u" < typeof File && (R.File = function () { }
        );
    let O = null != y ? y : {}
        , C = "0.10.8"
        , I = {
            DEBUG: !1,
            LIB_VERSION: C,
            LIB_NAME: "browser-common",
            JS_SDK_VERSION: C
        };
    var A = ((p = {}).AnonymousId = "anonymous_id",
        p.DistinctId = "distinct_id",
        p.Props = "props",
        p.EnablePersonProcessing = "enable_person_processing",
        p.PersonMode = "person_mode",
        p.FeatureFlagDetails = "feature_flag_details",
        p.FeatureFlags = "feature_flags",
        p.FeatureFlagPayloads = "feature_flag_payloads",
        p.BootstrapFeatureFlagDetails = "bootstrap_feature_flag_details",
        p.BootstrapFeatureFlags = "bootstrap_feature_flags",
        p.BootstrapFeatureFlagPayloads = "bootstrap_feature_flag_payloads",
        p.OverrideFeatureFlags = "override_feature_flags",
        p.Queue = "queue",
        p.AiQueue = "ai_queue",
        p.AiCaptureQueue = "ai_capture_queue",
        p.LogsQueue = "logs_queue",
        p.OptedOut = "opted_out",
        p.SessionId = "session_id",
        p.SessionStartTimestamp = "session_start_timestamp",
        p.SessionLastTimestamp = "session_timestamp",
        p.PersonProperties = "person_properties",
        p.GroupProperties = "group_properties",
        p.InstalledAppBuild = "installed_app_build",
        p.InstalledAppVersion = "installed_app_version",
        p.SessionReplay = "session_replay",
        p.PushRegistered = "push_registered",
        p.SessionReplayEventTriggerActivatedSession = "session_replay_event_trigger_activated_session",
        p.SurveyLastSeenDate = "survey_last_seen_date",
        p.SurveysInProgress = "surveys_in_progress",
        p.SurveysSeen = "surveys_seen",
        p.Surveys = "surveys",
        p.RemoteConfig = "remote_config",
        p.FlagsEndpointWasHit = "flags_endpoint_was_hit",
        p.DeviceId = "device_id",
        p)
        , M = ((f = {}).GZipJS = "gzip-js",
            f.Base64 = "base64",
            f);
    let F = ["$snapshot", "$pageview", "$pageleave", "$set", "survey dismissed", "survey sent", "survey shown", "$identify", "$groupidentify", "$create_alias", "$$client_ingestion_warning", "$web_experiment_applied", "$feature_enrollment_update", "$feature_flag_called"]
        , N = ["token"];
    function L(e, t) {
        return -1 !== e.indexOf(t)
    }
    let D = function (e) {
        return e.trim()
    }
        , z = function (e) {
            return e.replace(/^\$/, "")
        };
    function j(e) {
        var t;
        let i = [];
        return null != (t = JSON.stringify(e, function (e, t) {
            if ("bigint" == typeof t)
                return t.toString();
            if ("function" != typeof t && "symbol" != typeof t) {
                if (t instanceof Error)
                    return {
                        name: t.name,
                        message: t.message,
                        stack: t.stack
                    };
                if (t && "object" == typeof t) {
                    for (; i.length > 0 && i[i.length - 1] !== this;)
                        i.pop();
                    if (i.includes(t))
                        return "[Circular]";
                    i.push(t)
                }
                return t
            }
        })) ? t : "null"
    }
    let U = Object.prototype
        , H = U.hasOwnProperty
        , B = U.toString
        , q = Array.isArray || function (e) {
            return "[object Array]" === B.call(e)
        }
        , W = e => "function" == typeof e
        , G = e => e === Object(e) && !q(e)
        , V = e => {
            if (G(e)) {
                for (let t in e)
                    if (H.call(e, t))
                        return !1;
                return !0
            }
            return !1
        }
        , Y = e => void 0 === e
        , J = e => "[object String]" == B.call(e)
        , K = e => J(e) && 0 === e.trim().length
        , Q = e => null === e
        , X = e => Y(e) || Q(e)
        , Z = e => "[object Number]" == B.call(e) && e == e
        , ee = e => Z(e) && e > 0
        , et = e => "[object Boolean]" === B.call(e)
        , ei = e => L(F, e)
        , es = e => L(N, e);
    function er(e) {
        return null === e || "object" != typeof e
    }
    function en(e, t) {
        return ({}).toString.call(e) === `[object ${t}]`
    }
    function eo(e) {
        switch (({}).toString.call(e)) {
            case "[object Error]":
            case "[object Exception]":
            case "[object DOMException]":
            case "[object DOMError]":
            case "[object WebAssembly.Exception]":
                return !0;
            default:
                return el(e, Error)
        }
    }
    function ea(e) {
        return "u" > typeof Event && el(e, Event)
    }
    function el(e, t) {
        try {
            return e instanceof t
        } catch (e) {
            return !1
        }
    }
    let eu = [!0, "true", 1, "1", "yes"]
        , eh = [!1, "false", 0, "0", "no"];
    function ec(e, t, i, s, r, n, o) {
        try {
            var a = e[n](o)
                , l = a.value
        } catch (e) {
            return void i(e)
        }
        a.done ? t(l) : Promise.resolve(l).then(s, r)
    }
    function ed(e) {
        return function () {
            var t = this
                , i = arguments;
            return new Promise(function (s, r) {
                var n = e.apply(t, i);
                function o(e) {
                    ec(n, s, r, o, a, "next", e)
                }
                function a(e) {
                    ec(n, s, r, o, a, "throw", e)
                }
                o(void 0)
            }
            )
        }
    }
    let ep = ["amazonbot", "amazonproductbot", "app.hypefactors.com", "applebot", "archive.org_bot", "awariobot", "backlinksextendedbot", "baiduspider", "bingbot", "bingpreview", "chrome-lighthouse", "dataforseobot", "deepscan", "duckduckbot", "facebookexternal", "facebookcatalog", "http://yandex.com/bots", "hubspot", "ia_archiver", "leikibot", "linkedinbot", "meta-externalagent", "mj12bot", "msnbot", "nessus", "petalbot", "pinterestbot", "prerender", "rogerbot", "screaming frog", "sebot-wa", "sitebulb", "slackbot", "slurp", "trendictionbot", "turnitin", "twitterbot", "vercel-screenshot", "vercelbot", "yahoo! slurp", "yandexbot", "zoombot", "bot.htm", "bot.php", "(bot;", "bot/", "crawler", "ahrefsbot", "ahrefssiteaudit", "semrushbot", "siteauditbot", "splitsignalbot", "gptbot", "oai-searchbot", "chatgpt-user", "perplexitybot", "better uptime bot", "sentryuptimebot", "uptimerobot", "headlesschrome", "lightpanda", "cypress", "google-hoteladsverifier", "adsbot-google", "apis-google", "duplexweb-google", "feedfetcher-google", "google favicon", "google web preview", "google-read-aloud", "googlebot", "googleother", "google-cloudvertexbot", "googleweblight", "mediapartners-google", "storebot-google", "google-inspectiontool", "bytespider"]
        , ef = new Map
        , eg = function (e, t = []) {
            if (!e)
                return !1;
            let i = function (e, t) {
                let i = "";
                for (let e = 0; t.length > e; e++) {
                    let s = t[e];
                    i += s.length + ":" + s
                }
                return e.length + ":" + e + "|" + t.length + ":" + i
            }(e, t)
                , s = ef.get(i);
            if (void 0 !== s)
                return s;
            let r = e.toLowerCase()
                , n = ep.concat(t).some(e => -1 !== r.indexOf(e.toLowerCase()));
            return 256 > ef.size || ef.clear(),
                ef.set(i, n),
                n
        };
    function ev(e, t, i, s, r) {
        return t > i && (s.warn("min cannot be greater than max."),
            t = i),
            Z(e) ? e > i ? (s.warn(" cannot be  greater than max: " + i + ". Using max value instead."),
                i) : t > e ? (s.warn(" cannot be less than min: " + t + ". Using min value instead."),
                    t) : e : (s.warn(" must be a number. using max or fallback. max: " + i + ", fallback: " + r),
                        ev(null != r ? r : i, t, i, s))
    }
    var e_ = class {
        constructor(e) {
            this.C = {},
                this.I = e.I,
                this.A = ev(e.bucketSize, 0, 100, e.R),
                this.O = ev(e.refillRate, 0, this.A, e.R),
                this.$ = ev(e.refillInterval, 0, 864e5, e.R)
        }
        F(e, t) {
            let i = Math.floor((t - e.lastAccess) / this.$);
            i > 0 && (e.tokens = Math.min(e.tokens + i * this.O, this.A),
                e.lastAccess = e.lastAccess + i * this.$)
        }
        consumeRateLimit(e) {
            var t;
            let i = Date.now()
                , s = String(e)
                , r = this.C[s];
            return r ? this.F(r, i) : (r = {
                tokens: this.A,
                lastAccess: i
            },
                this.C[s] = r),
                0 === r.tokens || (r.tokens--,
                    0 === r.tokens && (null == (t = this.I) || t.call(this, e)),
                    0 === r.tokens)
        }
        stop() {
            this.C = {}
        }
    }
        ;
    let em = "Mobile"
        , ey = "Android"
        , eb = "Tablet"
        , ew = "Android Tablet"
        , eE = "iPad"
        , ex = "Apple Watch"
        , eS = "Safari"
        , ek = "BlackBerry"
        , e$ = "Samsung Internet"
        , eT = "Chrome"
        , eP = "Chrome iOS"
        , eR = "Internet Explorer"
        , eO = "Internet Explorer Mobile"
        , eC = "Opera"
        , eI = "Microsoft Edge"
        , eA = "Firefox"
        , eM = "Firefox iOS"
        , eF = "Nintendo"
        , eN = "PlayStation"
        , eL = "Xbox"
        , eD = "Android Mobile"
        , ez = "Mobile Safari"
        , ej = "Windows"
        , eU = "Windows Phone"
        , eH = "Nokia"
        , eB = "Ouya"
        , eq = "Generic tablet"
        , eW = "Konqueror"
        , eG = "Oculus Browser"
        , eV = "Vivaldi"
        , eY = "Yandex"
        , eJ = "Whale"
        , eK = "DuckDuckGo"
        , eQ = "Pale Moon"
        , eX = "Waterfox"
        , eZ = "Brave"
        , e0 = "Claude"
        , e1 = "Codex"
        , e2 = "ChatGPT"
        , e3 = "Google Search App"
        , e5 = RegExp("Version/(\\d+(\\.\\d+)?)")
        , e4 = RegExp("(Claude|Codex|ChatGPT)\\/(\\d+(\\.\\d+)?)")
        , e6 = RegExp(eL, "i")
        , e8 = RegExp("PlayStation \\w+", "i")
        , e9 = RegExp("Nintendo \\w+", "i")
        , e7 = RegExp("BlackBerry|PlayBook|BB10", "i")
        , te = {
            "NT3.51": "NT 3.11",
            "NT4.0": "NT 4.0",
            "5.0": "2000",
            5.1: "XP",
            5.2: "XP",
            "6.0": "Vista",
            6.1: "7",
            6.2: "8",
            6.3: "8.1",
            6.4: "10",
            "10.0": "10"
        }
        , tt = function (e, t, i, s) {
            var r;
            return t = t || "",
                ((null == i ? void 0 : i.brave) ? eZ : null) || ((null == s ? void 0 : s.detectGoogleSearchApp) && L(e, "GSA/") ? e3 : L(e, " OPR/") && L(e, "Mini") ? "Opera Mini" : L(e, " OPR/") ? eC : e7.test(e) ? ek : L(e, "IEMobile") || L(e, "WPDesktop") ? eO : L(e, "OculusBrowser") ? eG : L(e, "SamsungBrowser") ? e$ : L(e, "Edge") || L(e, "Edg/") ? eI : L(e, "Vivaldi/") ? eV : L(e, "YaBrowser/") ? eY : L(e, "Whale/") ? eJ : L(e, "DuckDuckGo/") || L(e, "Ddg/") ? eK : L(e, "Claude/") ? e0 : L(e, "Codex/") ? e1 : L(e, "ChatGPT/") ? e2 : L(e, "FBIOS") ? "Facebook Mobile" : L(e, "UCWEB") || L(e, "UCBrowser") ? "UC Browser" : L(e, "CriOS") ? eP : L(e, "CrMo") || L(e, eT) ? eT : L(e, ey) && L(e, eS) ? eD : L(e, "FxiOS") ? eM : L(e.toLowerCase(), eW.toLowerCase()) ? eW : L(e, "Brave/") ? eZ : (r = t) && L(r, "Apple") || L(e, eS) && !L(e, eT) && !L(e, ey) ? L(e, em) ? ez : eS : L(e, "PaleMoon/") ? eQ : L(e, "Waterfox/") ? eX : L(e, eA) ? eA : L(e, "MSIE") || L(e, "Trident/") ? eR : L(e, "Gecko") ? eA : "")
        }
        , ti = {
            [eO]: [RegExp("rv:(\\d+(\\.\\d+)?)")],
            [eI]: [RegExp("Edge?\\/(\\d+(\\.\\d+)?)")],
            [eT]: [RegExp("(Chrome|CrMo)\\/(\\d+(\\.\\d+)?)")],
            [eP]: [RegExp("CriOS\\/(\\d+(\\.\\d+)?)")],
            "UC Browser": [RegExp("(UCBrowser|UCWEB)\\/(\\d+(\\.\\d+)?)")],
            [eS]: [e5],
            [ez]: [e5],
            [eC]: [RegExp("(Opera|OPR)\\/(\\d+(\\.\\d+)?)")],
            [eA]: [RegExp("Firefox\\/(\\d+(\\.\\d+)?)")],
            [eM]: [RegExp("FxiOS\\/(\\d+(\\.\\d+)?)")],
            [eW]: [RegExp("Konqueror[:/]?(\\d+(\\.\\d+)?)", "i")],
            [ek]: [RegExp("BlackBerry (\\d+(\\.\\d+)?)"), e5],
            [eD]: [RegExp("android\\s(\\d+(\\.\\d+)?)", "i")],
            [e$]: [RegExp("SamsungBrowser\\/(\\d+(\\.\\d+)?)")],
            [eG]: [RegExp("OculusBrowser\\/(\\d+(\\.\\d+)?)")],
            [eV]: [RegExp("Vivaldi\\/(\\d+(\\.\\d+)?)")],
            [eY]: [RegExp("YaBrowser\\/(\\d+(\\.\\d+)?)")],
            [eJ]: [RegExp("Whale\\/(\\d+(\\.\\d+)?)")],
            [eZ]: [RegExp("Brave\\/(\\d+(\\.\\d+)?)")],
            [e0]: [e4],
            [e1]: [e4],
            [e2]: [e4],
            [eK]: [RegExp("(DuckDuckGo|Ddg)\\/(\\d+(\\.\\d+)?)")],
            [eQ]: [RegExp("PaleMoon\\/(\\d+(\\.\\d+)?)")],
            [eX]: [RegExp("Waterfox\\/(\\d+(\\.\\d+)?)")],
            [e3]: [RegExp("GSA\\/(\\d+(\\.\\d+)?)")],
            [eR]: [RegExp("(rv:|MSIE )(\\d+(\\.\\d+)?)")],
            Mozilla: [RegExp("rv:(\\d+(\\.\\d+)?)")]
        }
        , ts = function (e, t, i, s) {
            let r = ti[tt(e, t, i, s)];
            if (Y(r))
                return null;
            for (let t = 0; r.length > t; t++) {
                let i = e.match(r[t]);
                if (i)
                    return parseFloat(i[i.length - 2])
            }
            return null
        }
        , tr = [[RegExp("Xbox; Xbox (.*?)[);]", "i"), e => [eL, e && e[1] || ""]], [RegExp(eF, "i"), [eF, ""]], [RegExp(eN, "i"), [eN, ""]], [e7, [ek, ""]], [RegExp(ej, "i"), (e, t) => {
            if (/Phone/.test(t) || /WPDesktop/.test(t))
                return [eU, ""];
            if (new RegExp(em).test(t) && !/IEMobile\b/.test(t))
                return ["Windows Mobile", ""];
            let i = /Windows NT ([0-9.]+)/i.exec(t);
            if (i && i[1]) {
                let e = te[i[1]] || "";
                return /arm/i.test(t) && (e = "RT"),
                    [ej, e]
            }
            return [ej, ""]
        }
        ], [/((iPhone|iPad|iPod).*?OS (\d+)_(\d+)_?(\d+)?|iPhone)/, e => e && e[3] ? ["iOS", [e[3], e[4], e[5] || "0"].join(".")] : ["iOS", ""]], [/(watch.*\/(\d+\.\d+\.\d+)|watch os,(\d+\.\d+),)/i, e => {
            let t = "";
            return e && e.length >= 3 && (t = Y(e[2]) ? e[3] : e[2]),
                ["watchOS", t]
        }
        ], [RegExp("(Android (\\d+)\\.(\\d+)\\.?(\\d+)?|Android)", "i"), e => e && e[2] ? [ey, [e[2], e[3], e[4] || "0"].join(".")] : [ey, ""]], [/Mac OS X (\d+)[_.](\d+)[_.]?(\d+)?/i, e => {
            let t = ["Mac OS X", ""];
            return e && e[1] && (t[1] = [e[1], e[2], e[3] || "0"].join(".")),
                t
        }
        ], [/Mac/i, ["Mac OS X", ""]], [/CrOS/, ["Chrome OS", ""]], [/Linux|debian/i, ["Linux", ""]]]
        , tn = function (e) {
            for (let t = 0; tr.length > t; t++) {
                let [i, s] = tr[t]
                    , r = i.exec(e)
                    , n = r && (W(s) ? s(r, e) : s);
                if (n)
                    return n
            }
            return ["", ""]
        }
        , to = function (e) {
            return e9.test(e) ? eF : e8.test(e) ? eN : e6.test(e) ? eL : RegExp(eB, "i").test(e) ? eB : RegExp("(Windows Phone|WPDesktop)", "i").test(e) ? eU : /iPad/.test(e) ? eE : /iPod/.test(e) ? "iPod Touch" : /iPhone/.test(e) ? "iPhone" : /(watch)(?: ?os[,/]|\d,\d\/)[\d.]+/i.test(e) ? ex : e7.test(e) ? ek : /(kobo)\s(ereader|touch)/i.test(e) ? "Kobo" : RegExp(eH, "i").test(e) ? eH : /(kf[a-z]{2}wi|aeo[c-r]{2})( bui|\))/i.test(e) || /(kf[a-z]+)( bui|\)).+silk\//i.test(e) ? "Kindle Fire" : /(Android|ZTE)/i.test(e) ? new RegExp(em).test(e) && !/(9138B|TB782B|Nexus [97]|pixel c|HUAWEISHT|BTV|noble nook|smart ultra 6)/i.test(e) || /pixel[\daxl ]{1,6}/i.test(e) && !/pixel c/i.test(e) || /(huaweimed-al00|tah-|APA|SM-G92|i980|zte|U304AA)/i.test(e) || /lmy47v/i.test(e) && !/QTAQZ3/i.test(e) ? ey : ew : RegExp("(pda|Mobile)", "i").test(e) ? "Generic mobile" : RegExp(eb, "i").test(e) && !RegExp("Tablet pc", "i").test(e) ? eq : ""
        }
        , ta = function (e, t) {
            var i, s, r, n;
            let o = to(e);
            return o === eE || o === ew || "Kobo" === o || "Kindle Fire" === o || o === eq ? eb : o === eF || o === eL || o === eN || o === eB ? "Console" : o === ex ? "Wearable" : o ? em : "Android" === (null == t ? void 0 : t.userAgentDataPlatform) && (null != (n = null == t ? void 0 : t.maxTouchPoints) ? n : 0) > 0 ? 600 > Math.min(null != (i = null == t ? void 0 : t.screenWidth) ? i : 0, null != (s = null == t ? void 0 : t.screenHeight) ? s : 0) / (null != (r = null == t ? void 0 : t.devicePixelRatio) ? r : 1) ? em : eb : "Desktop"
        }
        , tl = /\bFBAV\/(\d+(?:\.\d+)*)/i
        , tu = [[/\bInstagram(?:[ /](\d+(?:\.\d+)*))?\b/i, "Instagram"], [/\bBarcelona[ /](\d+(?:\.\d+)*)?/i, "Threads"], [/\b(?:MessengerForiOS|(?:FBAN|FB_IAB)\/Orca-Android)\b/i, "Messenger", tl], [/\bFBAN\/EMA\b/i, "Facebook Lite", tl], [/\b(?:FBIOS|(?:FBAN|FB_IAB)\/(?:FB4A|FBIOS))\b/i, "Facebook", tl], [/\bLinkedInApp(?:\]?\/(\d+(?:\.\d+)*))?\b/i, "LinkedIn"], [/\bTwitter(?:Android| for (?:iPhone|iPad|Android))(?:\/(\d+(?:\.\d+)*))?\b/i, "Twitter"], [/\b(?:musical_ly|trill)(?:[_/](\d+\.\d+(?:\.\d+)*))?(?=\b|_)/i, "TikTok", /\bapp_version\/(\d+(?:\.\d+)*)/i], [/\b(?:MicroMessenger|WeChat)\/(\d+(?:\.\d+)*)?/i, "WeChat"], [/\bLine\/(\d+(?:\.\d+)*)?/i, "Line"], [/\bGSA\/(\d+(?:\.\d+)*)?/i, "Google"], [/\[Pinterest\/(?:iOS|Android)\b|\bPinterest(?: for (?:Android(?: Tablet)?|iOS))?\/(\d+(?:\.\d+)*)/i, "Pinterest"], [/\b(?:WA4A|WAiOS)\/(\d+(?:\.\d+)*)?/i, "WhatsApp"], [/\bSnapchat[ /](\d+(?:\.\d+)*)?/i, "Snapchat"], [/\bBing(?:Web|Sapphire)\/(\d+(?:\.\d+)*)?/i, "Bing"], [/\bNAVER\(inapp; search;/i, "Naver", /\bNAVER\(inapp; search;[^;)]*; (\d+(?:\.\d+)*)/i], [/\bKAKAOTALK[ /](\d+\.\d+(?:\.\d+)*)?/i, "KakaoTalk"]]
        , th = "[Truncated]"
        , tc = "[Unserializable]";
    function td(e) {
        let t = "";
        for (let i = 0; e.length > i; i++) {
            let s = e.charCodeAt(i);
            if (55296 > s || s > 56319)
                t += 56320 > s || s > 57343 ? e[i] : "�";
            else {
                let s = e.charCodeAt(i + 1);
                56320 > s || s > 57343 ? t += "�" : (t += e[i] + e[i + 1],
                    i++)
            }
        }
        return t
    }
    function tp(e, t) {
        if (!t)
            return e;
        let i = [];
        try {
            i = Object.keys(t)
        } catch (e) {
            i = []
        }
        for (let s of i) {
            let i;
            try {
                i = t[s]
            } catch (e) {
                i = tc
            }
            Object.defineProperty(e, s, {
                value: i,
                enumerable: !0,
                writable: !0,
                configurable: !0
            })
        }
        return e
    }
    var tf = class {
        record(e) {
            if ("too-large" === e.kind)
                return;
            if ("retry-later" !== e.kind)
                return void this.reset();
            if (!e.retryAfterMs)
                return;
            let t = this.isOpen()
                , i = Date.now()
                , s = Math.min(e.retryAfterMs, 3e5);
            t ? this.es = Math.max(this.es, Math.min(i + s, this.ts + 3e5)) : (this.ts = i,
                this.es = i + s)
        }
        remainingMs() {
            let e = Date.now();
            if (this.ts - 5e3 > e)
                return this.reset(),
                    0;
            let t = Math.min(3e5, Math.max(0, this.es - e));
            return 0 === t && this.reset(),
                t
        }
        isOpen() {
            return this.remainingMs() > 0
        }
        reset() {
            this.es = 0,
                this.ts = 0
        }
        constructor() {
            this.es = 0,
                this.ts = 0
        }
    }
        ;
    let tg = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
    function tv(e, t) {
        return "string" == typeof e && tg.test(e) ? e : t()
    }
    function t_(e, t) {
        let i = Error(t);
        try {
            Object.defineProperty(i, "name", {
                value: e,
                writable: !0,
                enumerable: !0,
                configurable: !0
            })
        } catch (e) { }
        return i
    }
    function tm(e) {
        return e ? e.split("#")[0] : e
    }
    function ty(e) {
        try {
            return e()
        } catch (e) {
            return
        }
    }
    function tb(e, t) {
        let i = setTimeout(e, t);
        return null != i && i.unref && (null == i || i.unref()),
            i
    }
    function tw(e, t, i) {
        return tE.apply(this, arguments)
    }
    function tE() {
        return (tE = ed(function* (e, t, i) {
            let s;
            try {
                return yield Promise.race([e, new Promise((e, r) => {
                    s = tb(() => {
                        try {
                            null == i || i(),
                                e()
                        } catch (e) {
                            r(e)
                        }
                    }
                        , t)
                }
                )])
            } finally {
                clearTimeout(s)
            }
        })).apply(this, arguments)
    }
    function tx(e) {
        return (tx = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (e) {
            return typeof e
        }
            : function (e) {
                return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
            }
        )(e)
    }
    function tS(e, t) {
        var i = Object.keys(e);
        if (Object.getOwnPropertySymbols) {
            var s = Object.getOwnPropertySymbols(e);
            t && (s = s.filter(function (t) {
                return Object.getOwnPropertyDescriptor(e, t).enumerable
            })),
                i.push.apply(i, s)
        }
        return i
    }
    function tk(e) {
        for (var t = 1; arguments.length > t; t++) {
            var i = null != arguments[t] ? arguments[t] : {};
            t % 2 ? tS(Object(i), !0).forEach(function (t) {
                !function (e, t, i) {
                    var s;
                    (s = function (e) {
                        if ("object" != tx(e) || !e)
                            return e;
                        var t = e[Symbol.toPrimitive];
                        if (void 0 !== t) {
                            var i = t.call(e, "string");
                            if ("object" != tx(i))
                                return i;
                            throw TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return String(e)
                    }(t),
                        (t = "symbol" == tx(s) ? s : s + "") in e) ? Object.defineProperty(e, t, {
                            value: i,
                            enumerable: !0,
                            configurable: !0,
                            writable: !0
                        }) : e[t] = i
                }(e, t, i[t])
            }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(i)) : tS(Object(i)).forEach(function (t) {
                Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(i, t))
            })
        }
        return e
    }
    function t$(e, t, i) {
        return e && i ? t.length === Object.keys(i).length && t.every(t => e[t] === i[t]) : e === i
    }
    var tT = class {
        constructor(e, t, i = []) {
            this.coercers = e,
                this.stackParser = t,
                this.modifiers = i
        }
        buildFromUnknown(e, t = {}) {
            let i = t && t.mechanism || {
                handled: !0,
                type: "generic"
            }
                , s = this.buildCoercingContext(i, t, 0).apply(e)
                , r = this.buildParsingContext(t)
                , n = this.parseStacktrace(s, r);
            return {
                $exception_list: this.convertToExceptionList(n, i),
                $exception_level: "error"
            }
        }
        modifyFrames(e) {
            var t = this;
            return ed(function* () {
                for (let i of e)
                    i.stacktrace && i.stacktrace.frames && q(i.stacktrace.frames) && (i.stacktrace.frames = yield t.applyModifiers(i.stacktrace.frames));
                return e
            })()
        }
        coerceFallback(e) {
            var t;
            return {
                type: "Error",
                value: "Unknown error",
                stack: null == (t = e.syntheticException) ? void 0 : t.stack,
                synthetic: !0
            }
        }
        parseStacktrace(e, t) {
            var i;
            let s, r;
            if (null != e.cause && (s = this.parseStacktrace(e.cause, t)),
                "" != e.stack && null != e.stack)
                try {
                    r = this.applyChunkIds(this.stackParser(e.stack, e.synthetic ? t.skipFirstLines : 0), t.chunkIdMap)
                } catch (e) { }
            return tk(tk({}, e), {}, {
                cause: s,
                stack: r,
                errors: null == (i = e.errors) ? void 0 : i.map(e => this.parseStacktrace(e, t))
            })
        }
        applyChunkIds(e, t) {
            return e.map(e => (e.filename && t && (e.chunk_id = t[e.filename]),
                e))
        }
        applyCoercers(e, t) {
            for (let i of this.coercers)
                if (i.match(e))
                    return i.coerce(e, t);
            return this.coerceFallback(t)
        }
        applyModifiers(e) {
            var t = this;
            return ed(function* () {
                let i = e;
                for (let e of t.modifiers)
                    i = yield e(i);
                return i
            })()
        }
        convertToExceptionList(e, t) {
            let i = []
                , s = (e, r, n) => {
                    var o;
                    let a = i.length
                        , l = void 0 === r ? tk(tk({
                            type: "string" == typeof t.type && t.type.length > 0 ? t.type : "generic"
                        }, "boolean" == typeof t.handled ? {
                            handled: t.handled
                        } : void 0 === t.handled ? {
                            handled: !0
                        } : {}), {}, {
                            synthetic: "boolean" == typeof t.synthetic ? t.synthetic : e.synthetic,
                            exception_id: a
                        }) : {
                            type: "chained",
                            source: n,
                            synthetic: e.synthetic,
                            exception_id: a,
                            parent_id: r
                        }
                        , u = {
                            type: e.type,
                            value: e.value,
                            mechanism: l
                        };
                    for (let t of (e.stack && (u.stacktrace = {
                        type: "raw",
                        frames: e.stack
                    }),
                        i.push(u),
                        e.cause && s(e.cause, a, "cause"),
                        null != (o = e.errors) ? o : []))
                        s(t, a, "member")
                }
                ;
            return s(e),
                i
        }
        buildParsingContext(e) {
            var n;
            return {
                chunkIdMap: function (e) {
                    let n = globalThis._posthogChunkIds
                        , o = globalThis._debugIds;
                    if (!n && !o)
                        return;
                    let a = n ? Object.keys(n) : []
                        , l = o ? Object.keys(o) : [];
                    if (r && t$(n, a, i) && t$(o, l, s))
                        return r;
                    i = n ? tk({}, n) : void 0,
                        s = o ? tk({}, o) : void 0,
                        r = {},
                        null != t || (t = {});
                    let u = (i, s) => {
                        for (let o of i) {
                            let i = s[o];
                            if (!i)
                                continue;
                            let a = null == t ? void 0 : t[o];
                            if (a) {
                                r[a] = i;
                                continue
                            }
                            let l = e(o);
                            for (let e = l.length - 1; e >= 0; e--) {
                                var n;
                                let s = null == (n = l[e]) ? void 0 : n.filename;
                                if (s) {
                                    r[s] = i,
                                        t[o] = s;
                                    break
                                }
                            }
                        }
                    }
                        ;
                    return o && u(l, o),
                        n && u(a, n),
                        r
                }(this.stackParser),
                skipFirstLines: null != (n = e.skipFirstLines) ? n : 1
            }
        }
        getAggregateErrors(e) {
            try {
                if (eo(e)) {
                    let i = Object.getPrototypeOf(e);
                    for (let s = 0; i && 100 > s; s++) {
                        var t;
                        let s = null == (t = Object.getOwnPropertyDescriptor(i, "constructor")) ? void 0 : t.value;
                        if ("function" == typeof s && "AggregateError" === s.name) {
                            let t = e.errors;
                            return q(t) ? t : void 0
                        }
                        i = Object.getPrototypeOf(i)
                    }
                }
            } catch (e) { }
        }
        buildCoercingContext(e, t, i = 0) {
            let s = 0
                , r = 0
                , n = !1
                , o = new Set
                , a = []
                , l = {}
                , u = (e, t, i = 0) => {
                    let u, c, d = h(t, i), p = d.apply;
                    if (d.apply = t => {
                        a.push(e);
                        try {
                            return p(t)
                        } finally {
                            a.pop()
                        }
                    }
                        ,
                        i > 4 || i > 0 && -1 !== a.indexOf(e))
                        return this.coerceFallback(d);
                    let f = "object" == typeof e && null !== e || "function" == typeof e;
                    if (0 === i && s >= 50 || f && o.has(e))
                        return;
                    f && o.add(e),
                        0 === i && s++;
                    let g = this.getAggregateErrors(e);
                    n || (n = !!g);
                    try {
                        if (!(u = this.applyCoercers(e, d)))
                            throw l
                    } catch (e) {
                        if (e === l)
                            return void (0 === i && s--);
                        if (!n)
                            throw e;
                        u = this.coerceFallback(d)
                    }
                    if (!g || s >= 50)
                        return u;
                    try {
                        c = g.length
                    } catch (e) {
                        return u
                    }
                    if (!Number.isInteger(c) || 0 > c || c > 0xffffffff)
                        return u;
                    let v = [];
                    for (let e = 0; 50 > s && 1e3 > r && c > e; e++) {
                        let i;
                        r++;
                        try {
                            i = d.next(g[e])
                        } catch (e) {
                            s++,
                                i = this.coerceFallback(h(t + 1))
                        }
                        i && v.push(i)
                    }
                    return tk(tk({}, u), {}, {
                        errors: v
                    })
                }
                , h = (i, s = 0) => tk(tk({}, t), {}, {
                    syntheticException: 0 == i ? t.syntheticException : void 0,
                    mechanism: 0 == i ? e : {},
                    apply(e) {
                        let t = u(e, i, s + 1);
                        if (!t)
                            throw l;
                        return t
                    },
                    next: e => u(e, i + 1)
                })
                , c = h(i);
            return tk(tk({}, c), {}, {
                apply: e => {
                    var t;
                    return null != (t = u(e, i)) ? t : this.coerceFallback(c)
                }
            })
        }
    }
        ;
    let tP = /^([a-z][a-z0-9.+-]+):/i
        , tR = ["http", "https", "file", "blob", "app", "capacitor", "ionic", "webpack", "webpack-internal", "ng"];
    function tO(e, t, i, s, r) {
        let n = {
            platform: e,
            filename: t,
            function: "<anonymous>" === i ? "?" : i,
            in_app: function (e) {
                if (!e || "<anonymous>" === e)
                    return !1;
                let t = tP.exec(e);
                return !t || tR.includes(t[1].toLowerCase())
            }(t)
        };
        return Y(s) || (n.lineno = s),
            Y(r) || (n.colno = r),
            n
    }
    let tC = (e, t) => {
        let i = -1 !== e.indexOf("safari-extension")
            , s = -1 !== e.indexOf("safari-web-extension");
        return i || s ? [-1 !== e.indexOf("@") ? e.split("@")[0] : "?", i ? `safari-extension:${t}` : `safari-web-extension:${t}`] : [e, t]
    }
        , tI = /^\s*at (\S+?)(?::(\d+))(?::(\d+))\s*$/i
        , tA = /^\s*at (?:(.+?\)(?: \[.+\])?|.*?) ?\((?:address at )?)?(?:async )?((?:<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i
        , tM = /\((\S*)(?::(\d+))(?::(\d+))\)/
        , tF = (e, t) => {
            let i = tI.exec(e);
            if (i) {
                let [, e, s, r] = i;
                return tO(t, e, "?", +s, +r)
            }
            let s = tA.exec(e);
            if (s) {
                if (s[2] && 0 === s[2].indexOf("eval")) {
                    let e = tM.exec(s[2]);
                    e && (s[2] = e[1],
                        s[3] = e[2],
                        s[4] = e[3])
                }
                let [e, i] = tC(s[1] || "?", s[2]);
                return tO(t, i, e, s[3] ? +s[3] : void 0, s[4] ? +s[4] : void 0)
            }
        }
        , tN = /^\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:[-a-z]+)?:\/.*?|\[native code\]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i
        , tL = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i
        , tD = (e, t) => {
            let i = tN.exec(e);
            if (i) {
                if (i[3] && i[3].indexOf(" > eval") > -1) {
                    let e = tL.exec(i[3]);
                    e && (i[1] = i[1] || "eval",
                        i[3] = e[1],
                        i[4] = e[2],
                        i[5] = "")
                }
                let e = i[3]
                    , s = i[1] || "?";
                return [s, e] = tC(s, e),
                    tO(t, e, s, i[4] ? +i[4] : void 0, i[5] ? +i[5] : void 0)
            }
        }
        , tz = /\(error: (.*)\)/;
    function tj(e, t) {
        return e.filename === t.filename && e.function === t.function && e.module === t.module && e.lineno === t.lineno && e.colno === t.colno
    }
    function tU(e, t) {
        let i = t.start;
        for (; i > 0 && tj(e[i - 1], e[i - 1 + t.length]);)
            i--;
        return t.start - i
    }
    function tH(e, t) {
        let i = t.start + t.length
            , s = i;
        for (; e.length > s && tj(e[s], e[s - t.length]);)
            s++;
        return s - i
    }
    var tB = class {
        match(e) {
            return this.isDOMException(e) || this.isDOMError(e)
        }
        coerce(e, t) {
            let i = J(e.stack);
            return {
                type: this.getType(e),
                value: this.getValue(e),
                stack: i ? e.stack : void 0,
                cause: e.cause ? t.next(e.cause) : void 0,
                synthetic: !1
            }
        }
        getType(e) {
            return this.isDOMError(e) ? "DOMError" : "DOMException"
        }
        getValue(e) {
            let t = e.name || (this.isDOMError(e) ? "DOMError" : "DOMException");
            return e.message ? `${t}: ${e.message}` : t
        }
        isDOMException(e) {
            return en(e, "DOMException")
        }
        isDOMError(e) {
            return en(e, "DOMError")
        }
    }
        , tq = class {
            match(e) {
                return eo(e)
            }
            coerce(e, t) {
                var i;
                let s = this.getStack(e)
                    , r = void 0 === s ? null == (i = t.syntheticException) ? void 0 : i.stack : void 0;
                return {
                    type: this.getType(e),
                    value: this.getMessage(e, t),
                    stack: null != s ? s : r,
                    cause: e.cause ? t.next(e.cause) : void 0,
                    synthetic: !!r
                }
            }
            getType(e) {
                return e.name || e.constructor.name
            }
            getMessage(e, t) {
                let i = e.message;
                return String(i.error && "string" == typeof i.error.message ? i.error.message : i)
            }
            getStack(e) {
                try {
                    let t = e.stacktrace;
                    if ("string" == typeof t && t.length > 0)
                        return t;
                    let i = e.stack;
                    return "string" == typeof i && i.length > 0 ? i : void 0
                } catch (e) {
                    return
                }
            }
        }
        , tW = class {
            match(e) {
                return !!en(e, "ErrorEvent") && (null != e.error || this.br(e))
            }
            coerce(e, t) {
                var i;
                if (null != e.error)
                    return t.apply(e.error);
                let s = t.apply(e.message);
                return tk(tk({}, s), {}, {
                    stack: null != (i = this.wr(e)) ? i : s.stack,
                    synthetic: !0
                })
            }
            br(e) {
                return J(e.message) && e.message.length > 0
            }
            wr(e) {
                var t, i;
                let s = null != (t = e.lineno) ? t : 0
                    , r = null != (i = e.colno) ? i : 0;
                if (J(e.filename) && 0 !== e.filename.length && 0 !== s)
                    return `Error
    at ${e.filename}:${s}:${r}`
            }
        }
        ;
    let tG = /^(?:[Uu]ncaught (?:exception: )?)?(?:((?:Eval|Internal|Range|Reference|Syntax|Type|URI|)Error): )?(.*)$/i;
    var tV = class {
        match(e) {
            return "string" == typeof e
        }
        coerce(e, t) {
            var i;
            let [s, r] = this.getInfos(e);
            return {
                type: null != s ? s : "Error",
                value: null != r ? r : e,
                stack: null == (i = t.syntheticException) ? void 0 : i.stack,
                synthetic: !0
            }
        }
        getInfos(e) {
            let t = "Error"
                , i = e
                , s = e.match(tG);
            return s && (t = s[1],
                i = s[2]),
                [t, i]
        }
    }
        ;
    let tY = ["fatal", "error", "warning", "log", "info", "debug"];
    function tJ(e, t = 40) {
        let i = Object.keys(e);
        if (i.sort(),
            !i.length)
            return "[object has no keys]";
        for (let e = i.length; e > 0; e--) {
            let s = i.slice(0, e).join(", ");
            if (t >= s.length)
                return e === i.length ? s : s.length > t ? `${s.slice(0, t)}...` : s
        }
        return ""
    }
    var tK = class {
        match(e) {
            return "object" == typeof e && null !== e
        }
        coerce(e, t) {
            var i, s;
            let r = this.getErrorPropertyFromObject(e);
            return r ? t.apply(r) : {
                type: this.getType(e),
                value: this.getValue(e),
                stack: null != (i = this.getStack(e)) ? i : null == (s = t.syntheticException) ? void 0 : s.stack,
                level: this.isSeverityLevel(e.level) ? e.level : "error",
                synthetic: !0
            }
        }
        getType(e) {
            if (ea(e))
                return e.constructor.name;
            let t = "name" in e ? e.name : void 0;
            return J(t) && !K(t) ? t : "Error"
        }
        getValue(e) {
            if ("name" in e && "string" == typeof e.name) {
                let t = `'${e.name}' captured as exception`;
                return "message" in e && "string" == typeof e.message && (t += ` with message: '${e.message}'`),
                    t
            }
            if ("message" in e && "string" == typeof e.message)
                return e.message;
            let t = this.getObjectClassName(e);
            return `${t && "Object" !== t ? `'${t}'` : "Object"} captured as exception with keys: ${tJ(e)}`
        }
        isSeverityLevel(e) {
            return J(e) && !K(e) && tY.indexOf(e) >= 0
        }
        getStack(e) {
            try {
                return J(e.stacktrace) && e.stacktrace.length > 0 ? e.stacktrace : J(e.stack) && e.stack.length > 0 ? e.stack : void 0
            } catch (e) {
                return
            }
        }
        getErrorPropertyFromObject(e) {
            for (let t in e)
                if (({}).hasOwnProperty.call(e, t)) {
                    let i = e[t];
                    if (eo(i))
                        return i
                }
        }
        getObjectClassName(e) {
            try {
                let t = Object.getPrototypeOf(e);
                return t ? t.constructor.name : void 0
            } catch (e) {
                return
            }
        }
    }
        , tQ = class {
            match(e) {
                return ea(e)
            }
            coerce(e, t) {
                var i;
                let s = e.constructor.name;
                return {
                    type: s,
                    value: `${s} captured as exception with keys: ${tJ(e)}`,
                    stack: null == (i = t.syntheticException) ? void 0 : i.stack,
                    synthetic: !0
                }
            }
        }
        , tX = class {
            match(e) {
                return er(e)
            }
            coerce(e, t) {
                var i;
                return {
                    type: "Error",
                    value: `Primitive value captured as exception: ${String(e)}`,
                    stack: null == (i = t.syntheticException) ? void 0 : i.stack,
                    synthetic: !0
                }
            }
        }
        , tZ = class {
            match(e) {
                return en(e, "PromiseRejectionEvent") || this.isCustomEventWrappingRejection(e)
            }
            isCustomEventWrappingRejection(e) {
                if (!ea(e))
                    return !1;
                try {
                    let t = e.detail;
                    return null != t && "object" == typeof t && "reason" in t
                } catch (e) {
                    return !1
                }
            }
            coerce(e, t) {
                var i;
                let s = this.getUnhandledRejectionReason(e);
                return er(s) ? {
                    type: "UnhandledRejection",
                    value: `Non-Error promise rejection captured with value: ${String(s)}`,
                    stack: null == (i = t.syntheticException) ? void 0 : i.stack,
                    synthetic: !0
                } : t.apply(s)
            }
            getUnhandledRejectionReason(e) {
                try {
                    if ("reason" in e)
                        return e.reason;
                    if ("detail" in e && null != e.detail && "object" == typeof e.detail && "reason" in e.detail)
                        return e.detail.reason
                } catch (e) { }
                return e
            }
        }
        ;
    let t0 = "$message"
        , t1 = "$timestamp"
        , t2 = new Set([t0, t1])
        , t3 = {
            enabled: !0,
            max_bytes: 32768
        };
    function t5(e) {
        var t;
        return e ? {
            enabled: null != (t = e.enabled) ? t : t3.enabled,
            max_bytes: function (e, t) {
                if (!Z(e) || 1 / 0 === e || -1 / 0 === e)
                    return t;
                let i = Math.floor(e);
                return 0 > i ? t : i
            }(e.max_bytes, t3.max_bytes)
        } : tk({}, t3)
    }
    var t4 = class {
        constructor(e) {
            this.ns = [],
                this.ss = 0,
                this.Nr = t5(e)
        }
        setConfig(e) {
            this.Nr = t5(e),
                this.rs()
        }
        add(e) {
            let t = function (e) {
                let t;
                try {
                    t = j(e)
                } catch (e) {
                    return
                }
                try {
                    let e = JSON.parse(t);
                    if (!G(e))
                        return;
                    let i = e[t0]
                        , s = e[t1];
                    if (!J(i) || 0 === i.trim().length || !J(s) && !Z(s))
                        return;
                    return {
                        step: e,
                        json: t
                    }
                } catch (e) {
                    return
                }
            }(e);
            if (!t)
                return;
            let i = function (e) {
                if ("u" > typeof TextEncoder)
                    return (new TextEncoder).encode(e).length;
                let t = encodeURIComponent(e)
                    , i = 0;
                for (let e = 0; t.length > e; e++)
                    "%" === t[e] ? (i += 1,
                        e += 2) : i += 1;
                return i
            }(t.json);
            i > this.Nr.max_bytes || (this.ns.push({
                step: t.step,
                bytes: i
            }),
                this.ss += i,
                this.rs())
        }
        getAttachable() {
            return this.ns.map(e => e.step)
        }
        clear() {
            this.ns = [],
                this.ss = 0
        }
        size() {
            return this.ns.length
        }
        rs() {
            for (; this.ss > this.Nr.max_bytes && this.ns.length > 0;) {
                let e = this.ns.shift();
                e && (this.ss -= e.bytes)
            }
        }
    }
        ;
    let t6 = e => {
        if ("string" != typeof e)
            return e;
        try {
            return JSON.parse(e)
        } catch (t) {
            return e
        }
    }
        ;
    function t8(e) {
        return "string" == typeof e || e
    }
    function t9(e) {
        return "string" == typeof e ? e : void 0
    }
    let t7 = ["$feature_flag", "$feature_flag_response", "$feature_flag_has_experiment", "$feature_flag_id", "$feature_flag_version", "$feature_flag_reason", "$feature_flag_request_id", "$feature_flag_evaluated_at", "$feature_flag_error", "locally_evaluated", "$groups", "$process_person_profile", "$geoip_disable", "$current_url", "$pathname", "$referring_domain", "utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gad_source", "mc_cid", "gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "bfcid", "irclid", "_kx", "$session_id", "$window_id", "$lib", "$lib_version", "$device_id", "$is_server"]
        , ie = "NativeGzipValidationError"
        , it = e => e.length >= 2 && 31 === e[0] && 139 === e[1]
        , ii = (e, t) => e === M.GZipJS || t === M.GZipJS || "gzip" === t
        , is = e => !(!e || "object" != typeof e) && "NotReadableError" === ("name" in e ? String(e.name) : "")
        , ir = e => {
            throw t_(ie, `Native gzip produced invalid output: ${e}`)
        }
        , io = (g = ed(function* (e, t) {
            18 > e.size && ir("too-short");
            let i = new Uint8Array((yield e.slice(0, 10).arrayBuffer()));
            it(i) && 8 === i[2] || ir("invalid-header");
            let s = new DataView((yield e.slice(e.size - 8).arrayBuffer()));
            s.getUint32(0, !0) !== (e => {
                let t = (() => {
                    if (n)
                        return n;
                    n = [];
                    for (let e = 0; 256 > e; e++) {
                        let t = e;
                        for (let e = 0; 8 > e; e++)
                            t = 1 & t ? 0xedb88320 ^ t >>> 1 : t >>> 1;
                        n[e] = t >>> 0
                    }
                    return n
                }
                )()
                    , i = 0xffffffff;
                for (let s = 0; e.length > s; s++)
                    i = t[255 & (i ^ e[s])] ^ i >>> 8;
                return (0xffffffff ^ i) >>> 0
            }
            )(t) && ir("invalid-crc");
            let r = t.length >>> 0;
            s.getUint32(4, !0) !== r && ir("invalid-size")
        }),
            function (e, t) {
                return g.apply(this, arguments)
            }
        );
    function ia() {
        return (ia = ed(function* (e, t = !0, i) {
            var s;
            try {
                let t = (new TextEncoder).encode(e)
                    , i = new globalThis.CompressionStream("gzip")
                    , r = i.writable.getWriter()
                    , n = r.write(t).then(() => r.close()).catch((s = ed(function* (e) {
                        try {
                            yield r.abort(e)
                        } catch (e) { }
                        throw e
                    }),
                        function (e) {
                            return s.apply(this, arguments)
                        }
                    ))
                    , o = new Response(i.readable).blob()
                    , [a] = yield Promise.all([o, n]);
                return yield io(a, t),
                    a
            } catch (e) {
                if (null == i ? void 0 : i.rethrow)
                    throw e;
                return t && console.error("Failed to gzip compress data", e),
                    null
            }
        })).apply(this, arguments)
    }
    function il(e, t) {
        if (null == e)
            return {};
        var i, s, r = function (e, t) {
            if (null == e)
                return {};
            var i = {};
            for (var s in e)
                if (({}).hasOwnProperty.call(e, s)) {
                    if (t.includes(s))
                        continue;
                    i[s] = e[s]
                }
            return i
        }(e, t);
        if (Object.getOwnPropertySymbols) {
            var n = Object.getOwnPropertySymbols(e);
            for (s = 0; n.length > s; s++)
                t.includes(i = n[s]) || ({}).propertyIsEnumerable.call(e, i) && (r[i] = e[i])
        }
        return r
    }
    let iu = "[redacted]"
        , ih = /^[A-Za-z0-9+/\n\r]+=*$/
        , ic = /^[A-Za-z0-9_-]+={0,2}$/
        , id = /[-_]/
        , ip = /^data:[^,\s]*;base64,/i
        , ig = /^[A-Za-z0-9+/_-]+={0,2}$/
        , iv = /\bph[a-z]_[A-Za-z0-9_-]{20,}\b/g
        , i_ = /^(authorization|cookie|set-cookie|x-api-key|api[-_]?key|api[-_]?token|access[-_]?token|refresh[-_]?token|token|password|secret|client[-_]?secret|private[-_]?key)$/i
        , im = /[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi
        , iy = /[\s<>"]/
        , ib = RegExp(im.source, "i")
        , iw = /[a-z][a-z0-9+.-]{0,63}:\/\//i
        , iE = RegExp(`^${iw.source}`, "i")
        , ix = RegExp(iw.source, "gi")
        , iS = /(^|[-_./;])(auth|token|secret|password|passwd|pwd|credential|signature|sig|key|hmac|sas|bearer|jwt|session|sessionid)([-_./;]|$)/i
        , ik = /^(code|AWSAccessKeyId|GoogleAccessId|Policy)$/i
        , i$ = /[\u00A0\u1680\u2000-\u200A\u202F\u205F\u3000]/g
        , iT = /[A-Za-z0-9._%+-]{1,64}@[A-Za-z0-9.-]{1,255}\.[A-Za-z]{2,24}/g
        , iP = /\b(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\b/g
        , iR = /(^|[^\w:])((?:(?:[0-9A-Fa-f]{1,4}:){7}[0-9A-Fa-f]{1,4}|(?:[0-9A-Fa-f]{1,4}:){1,7}:|(?:[0-9A-Fa-f]{1,4}:){1,6}:[0-9A-Fa-f]{1,4}(?::[0-9A-Fa-f]{1,4}){0,5}|::(?:[0-9A-Fa-f]{1,4}(?::[0-9A-Fa-f]{1,4}){0,6})))(?=$|[^\w:])/g
        , iO = /\b\d{3}[ .-]\d{2}[ .-]\d{4}\b/g
        , iC = /\d+/g
        , iI = /(^|[^\w+])((?:\+?1[ ./-]?)?(?:\(\d{3}\)[ ./-]?|\d{3}[ ./-])\d{3}[ ./-]\d{4})(?![\w])/g
        , iA = /(^|[^\w])(\+\d{1,3}(?:[ ./()-]{0,2}\d){7,13})(?![\w])/g;
    function iM(e) {
        return i_.test(e) || iS.test(e) || ik.test(e)
    }
    function iF(e) {
        return e.split("&", 129).length > 128
    }
    function iN(e, t) {
        let i = new URLSearchParams
            , s = !1
            , r = !1;
        for (let [l, u] of new URLSearchParams(e)) {
            var n, o, a;
            let e = ij(l)
                , h = ij(u);
            s || (s = e !== l || h !== u);
            let c = (n = e,
                o = h,
                a = t,
                iM(n) || o.includes(";") && o.split(";").some(e => iM(e.split("=", 1)[0])) ? iu : ib.test(o) ? a ? iz(o, {
                    allowNestedUrls: !1,
                    stripPunctuation: !0
                }) : iu : o);
            s || (s = c !== h),
                r = iM(e) || c !== h,
                i.append(e, c)
        }
        return {
            changed: s,
            lastFieldSensitive: r,
            serialized: i.toString()
        }
    }
    function iL(e, t) {
        if (!e.includes("=")) {
            var i;
            return {
                value: (i = e,
                    t ? iz(i, {
                        allowNestedUrls: !1,
                        stripPunctuation: !0
                    }) : ib.test(i) ? iu : i),
                lastFieldSensitive: !1
            }
        }
        let s = iN(e, t);
        return {
            value: s.changed ? s.serialized : e,
            lastFieldSensitive: s.lastFieldSensitive
        }
    }
    function iD(e, t) {
        var i, s;
        let r, n, o;
        if (e.length > 8192 && iE.test(e))
            return iu;
        let { address: a, suffix: l } = t.stripPunctuation ? function (e) {
            let t = e.length;
            for (; t > 0 && ".,;:!?)]}'".includes(e[t - 1]);)
                t--;
            return {
                address: e.slice(0, t),
                suffix: e.slice(t)
            }
        }(e) : {
            address: e,
            suffix: ""
        };
        try {
            r = new URL(a)
        } catch (e) {
            return iu + l
        }
        let u = r.search.slice(1)
            , h = "" !== r.hash
            , c = 0 > (o = (n = r.hash.slice(1)).indexOf("?")) ? {
                head: n,
                tail: null
            } : {
                head: n.slice(0, o),
                tail: n.slice(o + 1)
            };
        if (iF(u) || iF(c.head) || iF(null != (i = c.tail) ? i : ""))
            return iu + l;
        let d = !1;
        (r.username || r.password) && (r.username = iu,
            r.password = "",
            d = !0);
        let p = iN(u, t.allowNestedUrls);
        p.changed && (r.search = p.serialized,
            d = !0);
        let f = iL(c.head, t.allowNestedUrls)
            , g = null === c.tail ? null : (s = c.tail,
                f.lastFieldSensitive ? {
                    value: "" === s ? "" : iu,
                    lastFieldSensitive: !0
                } : iL(s, t.allowNestedUrls))
            , v = null === g ? f.value : `${f.value}?${g.value}`;
        v !== r.hash.slice(1) && (r.hash = v,
            d = !0);
        let _ = h ? null != g ? g : f : p;
        return (d ? ij(r.toString()) : a) + (_.lastFieldSensitive ? "" : l)
    }
    function iz(e, t) {
        return e.replace(im, i => (function (e, t) {
            let i = function (e) {
                if (!e.includes("://"))
                    return [];
                let t = [...e.matchAll(ix)].map(e => e.index)
                    , i = []
                    , s = {
                        query: !1,
                        fragment: !1,
                        fragmentQuery: !1
                    }
                    , r = 0
                    , n = !1
                    , o = "";
                for (let l = 0; e.length > l && t.length > r; l++) {
                    var a;
                    t[r] === l && (l > 0 && "=" !== o && i.push(l),
                        r++);
                    let u = e[l];
                    (a = o,
                        "#" === u ? !s.fragment && (s.fragment = !0) : "?" === u && (s.fragment ? "=" !== a && !s.fragmentQuery && (s.fragmentQuery = !0) : !s.query && (s.query = !0))) ? (o = u,
                            n = !0) : n && "=&".includes(u) && (o = u)
                }
                return i
            }(e);
            if (0 === i.length)
                return iD(e, t);
            let s = ""
                , r = 0;
            for (let n of i)
                s += iD(e.slice(r, n), tk(tk({}, t), {}, {
                    stripPunctuation: !1
                })),
                    r = n;
            return s + iD(e.slice(r), t)
        }
        )(i, tk(tk({}, t), {}, {
            stripPunctuation: t.stripPunctuation && i.length !== e.length
        })))
    }
    function ij(e) {
        return e.replace(iv, iu)
    }
    function iU(e, t) {
        return e.length >= 10240 && (ih.test(e) || function (e) {
            let t, i = ip.exec(e);
            if (!i)
                return !1;
            try {
                t = decodeURIComponent(e.slice(i[0].length))
            } catch (e) {
                return !1
            }
            return ig.test(t.replace(/[\r\n]/g, ""))
        }(e) || id.test(e) && ic.test(e)) ? "[binary data redacted - not supported by PostHog MCP analytics]" : function (e, t, i) {
            let s = 4 * i.maxStringLength;
            if (e.length > s) {
                let r = t(e.slice(0, function (e, t) {
                    let i = t;
                    for (; i > 0 && !iy.test(e[i - 1]);)
                        i--;
                    return i
                }(e, s)));
                if (r.length >= 2 * i.maxStringLength)
                    return r + i.truncationSuffix
            }
            return t(e)
        }(e, e => iz((function (e) {
            let t = ""
                , i = 0;
            for (let s = iq(e, 0); null !== s; s = iq(e, s[1]))
                t += e.slice(i, s[0]) + function (e) {
                    let t = [];
                    for (let i = iC.exec(e); null !== i; i = iC.exec(e))
                        t.push({
                            digits: i[0],
                            start: i.index,
                            end: i.index + i[0].length
                        });
                    let i = ""
                        , s = 0
                        , r = 0;
                    for (; t.length > r;) {
                        let n = ""
                            , o = -1;
                        for (let e = r; t.length > e && 19 >= (n += t[e].digits).length; e++)
                            n.length >= 13 && function (e) {
                                let t = 0
                                    , i = !1;
                                for (let s = e.length - 1; s >= 0; s--) {
                                    let r = e.charCodeAt(s) - 48;
                                    if (0 > r || r > 9)
                                        return !1;
                                    i && (r *= 2) > 9 && (r -= 9),
                                        t += r,
                                        i = !i
                                }
                                return t % 10 == 0
                            }(n) && (o = e);
                        0 > o ? r++ : (i += e.slice(s, t[r].start) + iu,
                            s = t[o].end,
                            r = o + 1)
                    }
                    return i + e.slice(s)
                }(e.slice(s[0], s[1])),
                    i = s[1];
            return t + e.slice(i)
        }
        )(ij(e).replace(i$, " ").replace(iT, iu).replace(iP, iu).replace(iR, `$1${iu}`)).replace(iO, iu).replace(iI, `$1${iu}`).replace(iA, `$1${iu}`), {
            allowNestedUrls: !0,
            stripPunctuation: !0
        }), t)
    }
    function iH(e, t) {
        let i = e.charCodeAt(t);
        return i >= 48 && 57 >= i
    }
    function iB(e, t) {
        let i = e.charCodeAt(t);
        return iH(e, t) || 95 === i || i >= 65 && 90 >= i || i >= 97 && 122 >= i
    }
    function iq(e, t) {
        for (let i = t; e.length > i; i++) {
            if (!iH(e, i) || iB(e, i - 1))
                continue;
            let t = 0
                , s = -1
                , r = i;
            for (; ;) {
                let i = function (e, t) {
                    let i = t;
                    for (; iH(e, i);)
                        i++;
                    return i
                }(e, r);
                if (13 > (t += i - r) || iB(e, i) || (s = i),
                    r = i + 1,
                    !" ./-".includes(e.charAt(i)) || !iH(e, r))
                    break
            }
            if (s >= 0)
                return [i, s];
            i = r - 1
        }
        return null
    }
    let iW = {}.propertyIsEnumerable;
    function iG(e, t) {
        try {
            return iV(e, t, {
                ancestors: new WeakSet,
                remainingNodes: 1e4
            }, 0)
        } catch (e) {
            return []
        }
    }
    function iV(e, t, i, s) {
        let r = [];
        for (let n in e)
            if (iW.call(e, n)) {
                if (!n) {
                    null == t || t.debug("Dropping an attribute with an empty key");
                    continue
                }
                if (r.length >= 1e3 || 0 >= i.remainingNodes) {
                    null == t || t.debug("Attributes truncated: the value exceeds the OTLP encoder budget");
                    break
                }
                try {
                    let o = e[n];
                    if (Q(o) || Y(o))
                        continue;
                    r.push({
                        key: td(n),
                        value: function e(t, i, s, r) {
                            if (0 >= s.remainingNodes)
                                return {
                                    stringValue: th
                                };
                            if (s.remainingNodes--,
                                et(t))
                                return {
                                    boolValue: t
                                };
                            if ("bigint" == typeof t) {
                                let e, s;
                                return e = t.toString(),
                                    t >= (s = BigInt("9223372036854775808")) || -s > t ? (null == i || i.debug(`Attribute ${e} is outside the int64 range; encoding it as a string`),
                                    {
                                        stringValue: e
                                    }) : {
                                        intValue: e
                                    }
                            }
                            if ("number" == typeof t) {
                                if (!Number.isFinite(t))
                                    return {
                                        stringValue: String(t)
                                    };
                                if (Number.isInteger(t)) {
                                    if (Number.isSafeInteger(t))
                                        return {
                                            intValue: String(t)
                                        };
                                    if (typeof BigInt > "u")
                                        return {
                                            stringValue: String(t)
                                        };
                                    let e = BigInt(t).toString();
                                    return t >= 0x8000000000000000 || -0x8000000000000000 > t ? (null == i || i.debug(`Attribute ${e} is outside the int64 range; encoding it as a string`),
                                    {
                                        stringValue: e
                                    }) : {
                                        intValue: e
                                    }
                                }
                                return {
                                    doubleValue: t
                                }
                            }
                            if ("string" == typeof t)
                                return {
                                    stringValue: td(t)
                                };
                            if ("function" == typeof t)
                                return {
                                    stringValue: "[Function]"
                                };
                            if ("symbol" == typeof t)
                                return {
                                    stringValue: String(t)
                                };
                            if ("object" == typeof t && null !== t) {
                                if (s.ancestors.has(t))
                                    return {
                                        stringValue: "[Circular]"
                                    };
                                if (r >= 20)
                                    return {
                                        stringValue: th
                                    };
                                if (t instanceof Date) {
                                    let e = Number.isFinite(t.getTime()) ? t.toISOString() : String(t);
                                    return {
                                        stringValue: "string" == typeof e ? td(e) : String(e)
                                    }
                                }
                                s.ancestors.add(t);
                                try {
                                    try {
                                        let n = t.toJSON;
                                        if ("function" == typeof n)
                                            return e(n.call(t), i, s, r + 1)
                                    } catch (e) { }
                                    return q(t) ? {
                                        arrayValue: {
                                            values: function (t, i, s, r) {
                                                let n = []
                                                    , o = Math.min(t.length, 1e3)
                                                    , a = 0;
                                                for (; o > a && s.remainingNodes > 0; a++)
                                                    try {
                                                        let o = a in t ? t[a] : void 0;
                                                        if (X(o))
                                                            continue;
                                                        n.push(e(o, i, s, r))
                                                    } catch (e) {
                                                        n.push({
                                                            stringValue: tc
                                                        })
                                                    }
                                                return t.length > a && n.push({
                                                    stringValue: th
                                                }),
                                                    n
                                            }(t, i, s, r + 1)
                                        }
                                    } : {
                                        kvlistValue: {
                                            values: iV(t, i, s, r + 1)
                                        }
                                    }
                                } finally {
                                    s.ancestors.delete(t)
                                }
                            }
                            return {
                                stringValue: td(String(t))
                            }
                        }(o, t, i, s)
                    })
                } catch (e) {
                    r.push({
                        key: td(n),
                        value: {
                            stringValue: tc
                        }
                    })
                }
            }
        return r
    }
    function iY(e, t, i) {
        return tk(tk(tk(tk({}, tp({}, e.resourceAttributes)), {}, {
            "service.name": e.serviceName || "unknown_service"
        }, e.environment && {
            "deployment.environment": e.environment
        }), e.serviceVersion && {
            "service.version": e.serviceVersion
        }), {}, {
            "telemetry.sdk.name": t,
            "telemetry.sdk.version": i
        })
    }
    let iJ = ["service.name", "deployment.environment", "service.version", "telemetry.sdk.name", "telemetry.sdk.version"];
    function iK(e, t) {
        let i = tp({}, e)
            , s = {};
        for (let e of iJ)
            ({}).hasOwnProperty.call(i, e) && (s[e] = i[e],
                delete i[e]);
        return [...iG(i, t), ...iG(s, t)]
    }
    let iQ = {
        darwin: "macOS",
        win32: "Windows",
        cygwin: "Windows",
        linux: "Linux",
        android: "Android",
        freebsd: "FreeBSD",
        openbsd: "OpenBSD",
        netbsd: "NetBSD",
        sunos: "SunOS",
        aix: "AIX",
        haiku: "Haiku",
        "Mac OS X": "macOS"
    }
        , iX = {
            text: "INFO",
            number: 9
        }
        , iZ = {
            trace: {
                text: "TRACE",
                number: 1
            },
            debug: {
                text: "DEBUG",
                number: 5
            },
            info: iX,
            warn: {
                text: "WARN",
                number: 13
            },
            error: {
                text: "ERROR",
                number: 17
            },
            fatal: {
                text: "FATAL",
                number: 21
            }
        };
    function i0(e, t, i, s) {
        return {
            resourceLogs: [{
                resource: {
                    attributes: iK(t)
                },
                scopeLogs: [{
                    scope: {
                        name: i,
                        version: s
                    },
                    logRecords: e
                }]
            }]
        }
    }
    var i1 = class {
        constructor(e) {
            this.ls = e,
                this.us = 0
        }
        get pending() {
            return !!this.cs
        }
        arm(e) {
            this.clear(),
                this.us = Date.now() + e,
                this.cs = tb(() => {
                    this.cs = void 0,
                        this.ls()
                }
                    , e)
        }
        armNoEarlierThan(e) {
            this.cs && Date.now() + e <= this.us || this.arm(e)
        }
        clear() {
            this.cs && (clearTimeout(this.cs),
                this.cs = void 0)
        }
    }
        ;
    function i2() {
        return .75 + .5 * Math.random()
    }
    function i3(e, t, i, s) {
        let r = e * Math.pow(2, Math.min(Math.max(0, t - 1), 6));
        return Math.round((void 0 === s ? r : Math.min(r, Math.max(s, e))) * i)
    }
    var i5 = class {
        constructor(e, t, i, s, r, n = () => Promise.resolve(), o, a = () => !1) {
            var l;
            this._instance = e,
                this.Nr = t,
                this.R = i,
                this.hs = s,
                this.ds = r,
                this.vs = n,
                this.fs = o,
                this.ps = a,
                this.gs = new i1(() => this.ys()),
                this.bs = null,
                this._s = 0,
                this.ws = 0,
                this.ks = null,
                this.Ss = new tf,
                this.xs = 0,
                this.$s = 1,
                this.Cs = 0,
                this.Ts = 0,
                this.Is = !1,
                this.Ms = t.maxBufferSize,
                this.Es = Math.max(null != (l = t.maxQueueSize) ? l : t.maxBufferSize, t.maxBufferSize),
                this.As = t.flushIntervalMs,
                this.Rs = t.maxBatchRecordsPerPost,
                this.Ps = t.rateCapWindowMs,
                this.Os = t.maxLogsPerInterval
        }
        clearQueue() {
            this.ws++,
                this._instance.setPersistedProperty(A.LogsQueue, [])
        }
        get throttled() {
            return this.Ss.isOpen()
        }
        reset() {
            this.gs.clear(),
                this.Cs = 0,
                this.Ts = 0,
                this.Is = !1,
                this.xs = 0,
                this.$s = 1,
                this.Ss.reset(),
                this.Rs = this.Nr.maxBatchRecordsPerPost
        }
        onReconnect() {
            this.xs = 0,
                this.$s = 1,
                this.Ss.isOpen() ? this.Fs() && this.Ds() : this.ys()
        }
        captureLog(e, t) {
            var i;
            if (this._instance.isDisabled || this._instance.optedOut || !(null == e ? void 0 : e.body))
                return;
            let s = this.Ls(e);
            if (null === s)
                return;
            if (!s.body)
                return void this.R.info("Log was rejected in beforeSend function");
            if (!this.Ns())
                return;
            let r = {
                record: function (e, t, i, s) {
                    let { text: r, number: n } = iZ[e.level || "info"] || iX
                        , o = function (e = Date.now()) {
                            return String(e) + "000000"
                        }(Z(s) ? s : void 0)
                        , a = {};
                    t.distinctId && (a.posthogDistinctId = t.distinctId),
                        t.sessionId && (a.sessionId = t.sessionId),
                        t.windowId && (a["window.id"] = t.windowId),
                        X(t.sessionStartTimestamp) || (a.sessionStartTimestamp = String(t.sessionStartTimestamp)),
                        X(t.lastActivityTimestamp) || (a.lastActivityTimestamp = String(t.lastActivityTimestamp)),
                        t.currentUrl && (a["url.full"] = t.currentUrl),
                        t.screenName && (a["screen.name"] = t.screenName),
                        t.appState && (a["app.state"] = t.appState),
                        t.activeFeatureFlags && t.activeFeatureFlags.length > 0 && (a.feature_flags = t.activeFeatureFlags);
                    let l = tk({}, a)
                        , u = e.attributes;
                    if (u) {
                        let e = [];
                        try {
                            e = Object.keys(u)
                        } catch (t) {
                            e = []
                        }
                        for (let t of e) {
                            let e;
                            try {
                                e = u[t]
                            } catch (t) {
                                e = tc
                            }
                            Object.defineProperty(l, t, {
                                value: e,
                                enumerable: !0,
                                writable: !0,
                                configurable: !0
                            })
                        }
                    }
                    let h = {
                        timeUnixNano: o,
                        observedTimeUnixNano: o,
                        severityNumber: n,
                        severityText: r,
                        body: {
                            stringValue: function (e) {
                                try {
                                    return td(String(e))
                                } catch (e) {
                                    return tc
                                }
                            }(e.body)
                        },
                        attributes: iG(l, i)
                    };
                    return e.trace_id && (h.traceId = e.trace_id),
                        e.span_id && (h.spanId = e.span_id),
                        Y(e.trace_flags) || (h.flags = e.trace_flags),
                        h
                }(s, null != (i = null == t ? void 0 : t.context) ? i : this.hs(), this.R, null == t ? void 0 : t.occurredAtMs)
            };
            this.ds(() => this.js(r))
        }
        Ls(e) {
            let t = this.Nr.beforeSend;
            if (!t)
                return e;
            let i = q(t) ? t : [t]
                , s = e;
            for (let e of i)
                try {
                    let t = e(s);
                    if (!t)
                        return this.R.info("Log was rejected in beforeSend function"),
                            null;
                    s = t
                } catch (e) {
                    return this.R.error("Error in beforeSend function for log:", e),
                        null
                }
            return s
        }
        Ns() {
            if (void 0 === this.Os)
                return !0;
            let e = Date.now()
                , t = e - this.Cs;
            return this.Ps > t && t >= 0 || (this.Cs = e,
                this.Ts = 0,
                this.Is = !1),
                this.Os > this.Ts ? (this.Ts++,
                    !0) : (this.Is || (this.R.warn(`captureLog dropping logs: exceeded ${this.Os} logs per ${this.Ps}ms`),
                        this.Is = !0),
                        !1)
        }
        flush() {
            var e = this;
            return ed(function* () {
                if (!e._instance.isDisabled)
                    return e.bs || (e.bs = e.qs().finally(() => {
                        e.bs = null
                    }
                    )),
                        e.bs
            })()
        }
        qs() {
            var e = this;
            return ed(function* () {
                var t, i, s;
                if (e.gs.clear(),
                    e.Bs())
                    return;
                let r = null != (t = e._instance.getPersistedProperty(A.LogsQueue)) ? t : [];
                if (0 === r.length)
                    return;
                let n = r.length
                    , o = 0;
                for (; r.length > 0 && n > o;) {
                    if (e.Bs())
                        return;
                    let t = e.ws;
                    e._s = 0;
                    let n = Math.min(r.length, e.Rs)
                        , a = r.slice(0, n)
                        , l = i0(a.map(e => e.record), e.zs(), null != (i = e.fs) ? i : e._instance.getLibraryId(), e._instance.getLibraryVersion())
                        , u = yield e._instance.Hs(l);
                    if (e.ws !== t)
                        return;
                    if ("too-large" === u.kind && a.length > 1)
                        e.Rs = Math.max(1, Math.floor(a.length / 2)),
                            e.R.warn(`Logs batch of size ${a.length} was too large for the ingestion endpoint, reducing batch size to ${e.Rs}`);
                    else if (e.Ss.record(u),
                        e.gs.pending && e.gs.arm(Math.max(e.As, e.Ss.remainingMs())),
                        "retry-later" === u.kind || ("too-large" === u.kind ? e.R.warn("Dropping a single log record with batch size 1 — the record is larger than the server cap and cannot be split further.") : "ok" === u.kind && e.Nr.maxBatchRecordsPerPost > e.Rs && (e.Rs = Math.min(e.Nr.maxBatchRecordsPerPost, e.Rs + 1)),
                            yield e.Us(a.length),
                            r = null != (s = e._instance.getPersistedProperty(A.LogsQueue)) ? s : [],
                            o += a.length,
                            "fatal" === u.kind))
                        throw u.error
                }
            })()
        }
        Bs() {
            return !!this.ps() && (this.Fs() && this.clearQueue(),
                !0)
        }
        Us(e) {
            var t = this;
            return ed(function* () {
                var i;
                let s = Math.max(0, e - t._s)
                    , r = null != (i = t._instance.getPersistedProperty(A.LogsQueue)) ? i : [];
                t._instance.setPersistedProperty(A.LogsQueue, r.slice(s)),
                    yield t.vs()
            })()
        }
        zs() {
            var e;
            return e = this.Nr,
                iY(e, this._instance.getLibraryId(), this._instance.getLibraryVersion())
        }
        js(e) {
            var t;
            if (this._instance.optedOut)
                return;
            let i = null != (t = this._instance.getPersistedProperty(A.LogsQueue)) ? t : [];
            this.Es > i.length || (i.shift(),
                this._s++,
                this.R.info("Logs queue is full, dropping oldest record.")),
                i.push(e),
                this._instance.setPersistedProperty(A.LogsQueue, i),
                this.Ms > i.length || this.Ss.isOpen() ? this.Ds() : this.ys()
        }
        Ds() {
            this.gs.pending || this.gs.arm(Math.max(this.As, this.Ss.remainingMs()))
        }
        Ws() {
            return Math.max(i3(this.As, this.xs, this.$s, 3e4), this.Ss.remainingMs())
        }
        Fs() {
            let e = this._instance.getPersistedProperty(A.LogsQueue);
            return !!e && e.length > 0
        }
        shutdown(e) {
            var t = this;
            return ed(function* () {
                t.gs.clear();
                let i = t.flush().catch(() => { }
                );
                void 0 !== e ? yield tw(i, e) : yield i
            })()
        }
        flushWithTimeout(e) {
            var t = this;
            return ed(function* () {
                let i = t.flush();
                yield tw(i, e, () => {
                    i.catch(() => { }
                    )
                }
                )
            })()
        }
        flushInBackground() {
            if (this.ks)
                return this.ks;
            let e = this.flush().then(() => {
                this.xs = 0,
                    this.$s = 1
            }
                , e => {
                    this.xs++,
                        this.$s = i2(),
                        this.R.error("PostHog logs flush failed:", e)
                }
            ).finally(() => {
                this.ks === e && (this.ks = null),
                    !this._instance.isDisabled && this.Fs() && this.gs.armNoEarlierThan(this.Ws())
            }
            );
            return this.ks = e,
                e
        }
        ys() {
            this.flushInBackground()
        }
    }
        ;
    let i4 = /^[0-9a-f]+$/;
    function i6(e, t, i) {
        return "string" == typeof e && e.length === t && e !== i && i4.test(e)
    }
    let i8 = /^([0-9a-f]{2})-([0-9a-f]{32})-([0-9a-f]{16})-([0-9a-f]{2})(-.*)?$/
        , i9 = [0, 5, 10, 25, 50, 75, 100, 250, 500, 750, 1e3, 2500, 5e3, 7500, 1e4];
    function i7(e) {
        return String(e) + "000000"
    }
    function se(e, t, i, s) {
        let r = "";
        return s && (r = Object.keys(s).sort().map(e => `${JSON.stringify(e)}:${JSON.stringify(s[e])}`).join(",")),
            `${e}\0${t}\0${null != i ? i : ""}\0${r}`
    }
    var st = class {
        constructor(e, t, i) {
            this._instance = e,
                this.Nr = t,
                this.R = i,
                this.Vs = new Map,
                this.gs = new i1(() => this.flush().catch(e => {
                    this.R.error("Metrics flush failed:", e)
                }
                )),
                this.bs = null,
                this.Gs = null,
                this.Qs = !1,
                this.Js = new Map,
                this.Zs = new Set,
                this.Ks = new Map,
                this.Ys = new Set,
                this.Xs = !1,
                this.Ss = new tf,
                this.xs = 0,
                this.$s = 1,
                this._o = 0
        }
        count(e, t = 1, i) {
            this.So({
                name: e,
                type: "count",
                value: t,
                unit: null == i ? void 0 : i.unit,
                attributes: null == i ? void 0 : i.attributes
            })
        }
        gauge(e, t, i) {
            this.So({
                name: e,
                type: "gauge",
                value: t,
                unit: null == i ? void 0 : i.unit,
                attributes: null == i ? void 0 : i.attributes
            })
        }
        histogram(e, t, i) {
            this.So({
                name: e,
                type: "histogram",
                value: t,
                unit: null == i ? void 0 : i.unit,
                attributes: null == i ? void 0 : i.attributes,
                bounds: q(null == i ? void 0 : i.bounds) ? i.bounds.slice() : null == i ? void 0 : i.bounds
            })
        }
        flush() {
            var e, t = this;
            let i = this.bs
                , s = (e = ed(function* () {
                    i && (yield i.catch(() => { }
                    )),
                        yield t.xo()
                }),
                    function () {
                        return e.apply(this, arguments)
                    }
                )().finally(() => {
                    this.bs === s && (this.bs = null)
                }
                );
            return this.bs = s,
                s
        }
        flushCoalesced() {
            var e, t;
            return this.$o() ? null != (e = this.bs) ? e : Promise.resolve() : (this.Gs || (this.Gs = (null != (t = this.bs) ? t : Promise.resolve()).catch(() => { }
            ).then(() => (this.Gs = null,
                this.$o() ? void 0 : this.flush()))),
                this.Gs)
        }
        $o() {
            return this.xs > 0 || this.Ss.remainingMs() > 0
        }
        drainWindow() {
            if (0 === this.Vs.size)
                return null;
            let e = this.Vs;
            return this.Co(),
                this.To(e)
        }
        reset() {
            this._o++,
                this.Ss.reset(),
                this.xs = 0,
                this.$s = 1,
                this.gs.clear(),
                this.bs = null,
                this.Gs = null,
                this.Co(),
                this.Ks = new Map,
                this.Xs = !1
        }
        Co() {
            this.Vs = new Map,
                this.Qs = !1,
                this.Js = new Map,
                this.Zs = new Set,
                this.Ys = new Set
        }
        So(e) {
            var t;
            let i, s;
            if (this._instance.isDisabled || this._instance.optedOut)
                return;
            let r = this.Ls(e);
            if (null === r)
                return;
            if (!r.name || "string" != typeof r.name)
                return void this.R.warn("Dropping metric with empty name");
            if ("number" != typeof r.value || !Number.isFinite(r.value))
                return void this.R.warn(`Dropping metric '${r.name}': value must be a finite number`);
            if ("count" !== r.type && "gauge" !== r.type && "histogram" !== r.type)
                return void this.R.warn(`Dropping metric '${r.name}': unknown type '${String(r.type)}'`);
            if ("count" === r.type && 0 > r.value)
                return void this.R.warn(`Dropping count '${r.name}': counters are monotonic, value must be >= 0`);
            try {
                i = r.attributes ? tk({}, r.attributes) : void 0,
                    s = se(r.type, r.name, r.unit, i)
            } catch (e) {
                return void this.R.warn(`Dropping metric '${r.name}': attributes could not be serialized`, e)
            }
            let n, o = this.Vs.get(s);
            if (!o && !this.Io() || "histogram" === r.type && !(n = this.Mo(r.name, r.unit, r.bounds)))
                return;
            o || (o = {
                name: r.name,
                type: r.type,
                unit: r.unit,
                attributes: i,
                windowStartMs: Date.now(),
                hist: n && {
                    bounds: t = n,
                    count: 0,
                    sum: 0,
                    min: 1 / 0,
                    max: -1 / 0,
                    bucketCounts: Array(t.length + 1).fill(0)
                }
            },
                this.Vs.set(s, o));
            let a = this.Js.get(r.name);
            void 0 === a ? this.Js.set(r.name, r.type) : a === r.type || this.Zs.has(r.name) || (this.Zs.add(r.name),
                this.R.warn(`Metric name '${r.name}' is already used as a ${a}; recording it as a ${r.type} too will blend both series in charts. Use a distinct name.`)),
                this.Eo(o, r.value);
            let l = this.Ao();
            l && (o.exemplar = tk(tk({}, l), {}, {
                value: r.value,
                timeMs: Date.now()
            })),
                this.Ds()
        }
        Ao() {
            try {
                var e, t, i, s;
                let r, n = (i = null == (e = (t = this._instance).getActiveSpan) || null == (e = e.call(t)) ? void 0 : e.traceparent(),
                    (r = function (e) {
                        if ("string" != typeof e)
                            return;
                        let t = i8.exec(e.trim());
                        if (!t)
                            return;
                        let [, i, s, r, n, o] = t;
                        return "ff" !== i && ("00" !== i || !o) && i6(s, 32, "00000000000000000000000000000000") && i6(r, 16, "0000000000000000") ? {
                            version: i,
                            traceId: s,
                            spanId: r,
                            flags: n
                        } : void 0
                    }(i)) && {
                        traceId: r.traceId,
                        spanId: r.spanId,
                        flags: (s = r.flags,
                            1 & parseInt(s, 16) ? "01" : "00")
                    });
                if (n && "01" === n.flags)
                    return {
                        traceId: n.traceId,
                        spanId: n.spanId
                    }
            } catch (e) { }
        }
        Io() {
            return this.Nr.maxSeriesPerFlush > this.Vs.size || (this.Qs || (this.Qs = !0,
                this.R.warn(`Metric series cap reached (${this.Nr.maxSeriesPerFlush} per flush window); dropping new series until the next flush. Reduce attribute cardinality.`)),
                !1)
        }
        Mo(e, t, i) {
            if (void 0 !== i && !function (e) {
                if (!q(e) || 0 === e.length)
                    return !1;
                for (let t = 0; e.length > t; t++)
                    if (!Number.isFinite(e[t]) || t > 0 && e[t - 1] >= e[t])
                        return !1;
                return !0
            }(i))
                return void this.R.warn(`Dropping histogram '${e}': bounds must be a non-empty array of finite, strictly increasing numbers`);
            let s = se("histogram", e, t, void 0)
                , r = this.Ks.get(s);
            if (r)
                return this.Ro(e, s, r, i),
                    r;
            if (this.Ks.size >= this.Nr.maxSeriesPerFlush) {
                if (this.Xs || (this.Xs = !0,
                    this.R.warn(`Histogram bounds limit reached (${this.Nr.maxSeriesPerFlush} distinct histograms); new histograms that pass custom bounds are dropped. Reduce histogram name cardinality.`)),
                    i && !si(i, i9))
                    return;
                return i9
            }
            let n = i ? i.slice() : i9;
            return this.Ks.set(s, n),
                n
        }
        Ro(e, t, i, s) {
            si(i, null != s ? s : i9) || this.Ys.has(t) || (this.Ys.add(t),
                this.R.warn(`Histogram '${e}' already uses the bounds [${i.join(", ")}]; samples that pass different bounds are recorded in those buckets.`))
        }
        Eo(e, t) {
            switch (e.type) {
                case "count":
                    var i;
                    e.total = (null != (i = e.total) ? i : 0) + t;
                    break;
                case "gauge":
                    e.last = t;
                    break;
                case "histogram":
                    {
                        let i = e.hist;
                        i.count += 1,
                            i.sum += t,
                            i.min = Math.min(i.min, t),
                            i.max = Math.max(i.max, t),
                            i.bucketCounts[function (e, t) {
                                for (let i = 0; t.length > i; i++)
                                    if (t[i] >= e)
                                        return i;
                                return t.length
                            }(t, i.bounds)] += 1
                    }
            }
        }
        Ls(e) {
            let t = this.Nr.beforeSend;
            if (!t)
                return e;
            let i = q(t) ? t : [t]
                , s = e;
            for (let e of i)
                try {
                    let t = e(s);
                    if (!t)
                        return this.R.info("Metric was rejected in beforeSend function"),
                            null;
                    s = t
                } catch (e) {
                    return this.R.error("Error in beforeSend function for metric:", e),
                        null
                }
            return s
        }
        Ds() {
            this.gs.pending || this.gs.arm(this.Ws())
        }
        Ws() {
            return Math.max(i3(this.Nr.flushIntervalMs, this.xs, this.$s, 3e4), this.Ss.remainingMs())
        }
        xo() {
            var e = this;
            return ed(function* () {
                if (e.gs.clear(),
                    0 === e.Vs.size)
                    return;
                let t = e.Vs;
                e.Co();
                let i = e._o
                    , s = yield e._instance.Po(e.To(t));
                if (i === e._o)
                    switch (e.Ss.record(s),
                    "retry-later" === s.kind ? (e.xs++,
                        e.$s = i2()) : (e.xs = 0,
                            e.$s = 1),
                    e.gs.pending && e.gs.arm(e.Ws()),
                    s.kind) {
                        case "ok":
                            return;
                        case "retry-later":
                            return e.Oo(t),
                                void e.gs.armNoEarlierThan(e.Ws());
                        case "too-large":
                            return void e.R.warn("Metrics batch exceeded the server size limit and was dropped");
                        case "fatal":
                            return void e.R.error("Failed to send metrics batch:", s.error)
                    }
            })()
        }
        To(e) {
            var t, i, s, r;
            return t = this.Fo(e),
                i = iY(this.Nr, this._instance.getLibraryId(), this._instance.getLibraryVersion()),
                s = this._instance.getLibraryId(),
                r = this._instance.getLibraryVersion(),
            {
                resourceMetrics: [{
                    resource: {
                        attributes: iK(i)
                    },
                    scopeMetrics: [{
                        scope: {
                            name: s,
                            version: r
                        },
                        metrics: t
                    }]
                }]
            }
        }
        Fo(e) {
            let t = i7(Date.now())
                , i = new Map;
            for (let a of e.values()) {
                var s, r, n, o;
                let e = se(a.type, a.name, a.unit, void 0)
                    , l = i.get(e);
                l || (l = tk({
                    name: a.name
                }, a.unit && {
                    unit: a.unit
                }),
                    "count" === a.type ? l.sum = {
                        aggregationTemporality: 1,
                        isMonotonic: !0,
                        dataPoints: []
                    } : "gauge" === a.type ? l.gauge = {
                        dataPoints: []
                    } : l.histogram = {
                        aggregationTemporality: 1,
                        dataPoints: []
                    },
                    i.set(e, l));
                let u = iG(null != (s = a.attributes) ? s : {}, this.R)
                    , h = i7(a.windowStartMs)
                    , c = (o = a.exemplar) ? {
                        exemplars: [{
                            filteredAttributes: [],
                            timeUnixNano: i7(o.timeMs),
                            asDouble: o.value,
                            traceId: o.traceId,
                            spanId: o.spanId
                        }]
                    } : {};
                if ("count" === a.type) {
                    let e = tk({
                        attributes: u,
                        startTimeUnixNano: h,
                        timeUnixNano: t,
                        asDouble: null != (r = a.total) ? r : 0
                    }, c);
                    l.sum.dataPoints.push(e)
                } else if ("gauge" === a.type) {
                    let e = tk({
                        attributes: u,
                        timeUnixNano: t,
                        asDouble: null != (n = a.last) ? n : 0
                    }, c);
                    l.gauge.dataPoints.push(e)
                } else {
                    let e = a.hist
                        , i = tk({
                            attributes: u,
                            startTimeUnixNano: h,
                            timeUnixNano: t,
                            count: e.count,
                            sum: e.sum,
                            min: e.min,
                            max: e.max,
                            bucketCounts: e.bucketCounts,
                            explicitBounds: e.bounds
                        }, c);
                    l.histogram.dataPoints.push(i)
                }
            }
            return Array.from(i.values())
        }
        Oo(e) {
            for (let [r, n] of e) {
                var t, i, s;
                let e = this.Vs.get(r);
                if (e)
                    switch (e.windowStartMs = Math.min(e.windowStartMs, n.windowStartMs),
                    e.exemplar = null != (t = e.exemplar) ? t : n.exemplar,
                    e.type) {
                        case "count":
                            e.total = (null != (i = e.total) ? i : 0) + (null != (s = n.total) ? s : 0);
                            break;
                        case "gauge":
                            break;
                        case "histogram":
                            {
                                let t = e.hist
                                    , i = n.hist;
                                t.count += i.count,
                                    t.sum += i.sum,
                                    t.min = Math.min(t.min, i.min),
                                    t.max = Math.max(t.max, i.max);
                                for (let e = 0; t.bucketCounts.length > e; e++)
                                    t.bucketCounts[e] += i.bucketCounts[e]
                            }
                    }
                else
                    this.Io() && this.Vs.set(r, n)
            }
        }
    }
        ;
    function si(e, t) {
        if (e === t)
            return !0;
        if (e.length !== t.length)
            return !1;
        for (let i = 0; e.length > i; i++)
            if (e[i] !== t[i])
                return !1;
        return !0
    }
    let ss = (e, { debugEnabled: t } = {}) => {
        let i = {
            N(i, ...s) {
                let r;
                try {
                    r = typeof window > "u" ? void 0 : window
                } catch (e) {
                    return
                }
                r && (I.DEBUG || r.POSTHOG_DEBUG || t) && !Y(r.console) && r.console && ("__rrweb_original__" in r.console[i] ? r.console[i].__rrweb_original__ : r.console[i])(e, ...s)
            },
            debug(...e) {
                i.N("debug", ...e)
            },
            info(...e) {
                i.N("log", ...e)
            },
            warn(...e) {
                i.N("warn", ...e)
            },
            error(...e) {
                i.N("error", ...e)
            },
            critical(...t) {
                console.error(e, ...t)
            },
            uninitializedWarning(e) {
                i.error(`You must initialize PostHog before calling ${e}`)
            },
            createLogger: (t, i) => ss(`${e} ${t}`, i)
        };
        return i
    }
        , sr = ss("[PostHog.js]")
        , sn = sr.createLogger("[ExternalScriptsLoader]", void 0)
        , so = e => {
            let t = null == E ? void 0 : E.querySelectorAll("script");
            if (t) {
                for (let i = 0; t.length > i; i++)
                    if (t[i].src === e || t[i].getAttribute("src") === e)
                        return t[i]
            }
        }
        , sa = (e, t, i) => {
            if (e.config.disable_external_dependency_loading)
                return sn.warn(`${t} was requested but loading of external scripts is disabled.`),
                    i("Loading of external scripts is disabled");
            let s = () => {
                if (null == E || E.removeEventListener("DOMContentLoaded", s),
                    e.config.disable_external_dependency_loading)
                    return i("Loading of external scripts is disabled");
                if (!E)
                    return i("document not found");
                let n = E.createElement("script");
                if (n.type = "text/javascript",
                    n.crossOrigin = "anonymous",
                    n.src = t,
                    n.onload = e => {
                        n.__posthog_loading_callback_fired = !0,
                            i(void 0, e)
                    }
                    ,
                    n.onerror = e => {
                        n.__posthog_loading_error = e,
                            i(e)
                    }
                    ,
                    e.config.prepare_external_dependency_script && (n = e.config.prepare_external_dependency_script(n)),
                    !n)
                    return i("prepare_external_dependency_script returned null");
                if (e.config.disable_external_dependency_loading)
                    return i("Loading of external scripts is disabled");
                let o = so(n.src);
                if (o) {
                    if (o.integrity !== n.integrity || o.crossOrigin !== n.crossOrigin || o.nonce !== n.nonce)
                        return i("Existing script conflicts with prepared script policy");
                    if (o.__posthog_loading_callback_fired)
                        return i();
                    let e = o.__posthog_loading_error;
                    return e ? i(e) : (o.addEventListener("load", e => {
                        o.__posthog_loading_callback_fired = !0,
                            i(void 0, e)
                    }
                    ),
                        void o.addEventListener("error", e => {
                            o.__posthog_loading_error = e,
                                i(e)
                        }
                        ))
                }
                if (!E.body)
                    return r();
                if ("head" === e.config.external_scripts_inject_target)
                    E.head.appendChild(n);
                else {
                    var a;
                    let e = E.querySelectorAll("body > script");
                    e.length > 0 ? null == (a = e[0].parentNode) || a.insertBefore(n, e[0]) : E.body.appendChild(n)
                }
            }
                , r = () => {
                    null == E || E.addEventListener("DOMContentLoaded", s)
                }
                ;
            (null == E ? void 0 : E.body) || so(t) ? s() : r()
        }
        , sl = {}
        , su = (e, t) => {
            let i = `/static/${t}.js?v=${e.version}`;
            return "toolbar" === t && (i = `${i}&t=${3e5 * Math.floor(Date.now() / 3e5)}`),
                e.requestRouter.endpointFor("assets", i)
        }
        ;
    O.__PosthogExtensions__ = O.__PosthogExtensions__ || {},
        O.__PosthogExtensions__.loadExternalDependency = (e, t, i) => {
            if ("remote-config" === t) {
                let t = e.requestRouter.endpointFor("assets", `/array/${e.config.token}/config.js`);
                return void sa(e, t, i)
            }
            let s = e.config.strict_script_versioning;
            if (s) {
                let r = e.requestRouter.endpointFor("assets", `/static/${e.version}/${t}.js`)
                    , n = sl[r];
                if ("fallback" === s && n) {
                    if (so(n))
                        return void sa(e, n, i);
                    delete sl[r]
                }
                return void sa(e, r, "fallback" === s ? (s, n) => {
                    if (s)
                        if ("string" == typeof s)
                            i(s);
                        else {
                            var o;
                            let s = su(e, t);
                            sl[r] = s;
                            let n = so(r);
                            null == n || null == (o = n.parentNode) || o.removeChild(n),
                                sa(e, s, i)
                        }
                    else
                        i(void 0, n)
                }
                    : i)
            }
            sa(e, su(e, t), i)
        }
        ,
        O.__PosthogExtensions__.loadSiteApp = (e, t, i) => {
            let s = e.requestRouter.endpointFor("api", t);
            sa(e, s, i)
        }
        ,
        I.DEBUG = !1,
        I.LIB_VERSION = "1.447.12",
        I.LIB_NAME = "web";
    let sh = "$early_access_features"
        , sc = "$active_feature_flags"
        , sd = "$feature_flag_details"
        , sp = "$feature_flag_errors"
        , sf = "$feature_flag_evaluated_at"
        , sg = "$feature_flag_request_id"
        , sv = "$minimal_flag_called_events"
        , s_ = "$enabled_feature_flags"
        , sm = "$stored_group_properties"
        , sy = "$stored_person_properties"
        , sb = "$flag_call_reported"
        , sw = "$flag_call_reported_session_id"
        , sE = "$feature_flag_payloads"
        , sx = "$override_feature_flags"
        , sS = "$override_feature_flag_payloads"
        , sk = "visibilitychange"
        , s$ = "$autocapture_disabled_server_side"
        , sT = "$surveys"
        , sP = "$surveys_loaded_at"
        , sR = "PostHog loadExternalDependency extension not found."
        , sO = "$surveys_activated"
        , sC = "$surveys_activated_session"
        , sI = "$surveys_activated_timestamps"
        , sA = "distinct_id"
        , sM = "$device_id"
        , sF = "$device_model"
        , sN = "__alias"
        , sL = "$fbc"
        , sD = "$fbc_persistence"
        , sz = "$fbp"
        , sj = "$fbp_persistence"
        , sU = "__timers"
        , sH = "$heatmaps_enabled_server_side"
        , sB = "$exception_capture_enabled_server_side"
        , sq = "$error_tracking_suppression_rules"
        , sW = "$error_tracking_capture_extension_exceptions"
        , sG = "$web_vitals_enabled_server_side"
        , sV = "$dead_clicks_enabled_server_side"
        , sY = "$product_tours_enabled_server_side"
        , sJ = "$logs_capture_enabled_server_side"
        , sK = "$web_vitals_allowed_metrics"
        , sQ = "$session_recording_remote_config"
        , sX = "$sesid"
        , sZ = "$session_is_sampled"
        , s0 = "$groups"
        , s1 = "ph_product_tours"
        , s2 = "$user_state"
        , s3 = "$client_session_props"
        , s5 = "$capture_rate_limit"
        , s4 = "$initial_campaign_params"
        , s6 = "$initial_referrer_info"
        , s8 = "$initial_person_info"
        , s9 = "$epp"
        , s7 = "$posthog_cookieless"
        , re = "$cookieless_mode"
        , rt = "$sdk_debug_extensions_init_method"
        , ri = "$sdk_debug_extensions_init_time_ms"
        , rs = "$sdk_debug_recording_script_not_loaded"
        , rr = "$sdk_debug_replay_stale_config"
        , rn = "$sdk_debug_replay_event_trigger_status"
        , ro = "$sdk_debug_replay_linked_flag_trigger_status"
        , ra = "$sdk_debug_replay_matched_recording_trigger_groups"
        , rl = "$sdk_debug_replay_pending_trigger_conditions"
        , ru = "$sdk_debug_replay_remote_trigger_matching_config"
        , rh = "$sdk_debug_replay_trigger_groups_count"
        , rc = "$sdk_debug_replay_url_trigger_status"
        , rd = "anonymous"
        , rp = "identified"
        , rf = "identified_only"
        , rg = "beforeunload"
        , rv = "$pageview"
        , r_ = "$pageleave"
        , rm = "$identify"
        , ry = "$groupidentify";
    function rb(e, t) {
        q(e) && e.forEach(t)
    }
    function rw(e, t) {
        if (!X(e))
            if (q(e))
                e.forEach(t);
            else if (e instanceof FormData)
                e.forEach((e, i) => t(e, i));
            else
                for (let i in e)
                    H.call(e, i) && t(e[i], i)
    }
    let rE = function (e, ...t) {
        for (let i of t)
            for (let t in i)
                void 0 !== i[t] && (e[t] = i[t]);
        return e
    };
    function rx(e) {
        let t = Object.keys(e)
            , i = t.length
            , s = Array(i);
        for (; i--;)
            s[i] = [t[i], e[t[i]]];
        return s
    }
    let rS = function (e) {
        return function (...t) {
            try {
                return e.apply(this, t)
            } catch (e) {
                sr.critical("Implementation error. Please turn on debug mode and open a ticket on https://app.posthog.com/home#panel=support%3Asupport%3A."),
                    sr.critical(e)
            }
        }
    }
        , rk = function (e) {
            let t = {};
            return rw(e, function (e, i) {
                (J(e) && e.length > 0 || Z(e)) && (t[i] = e)
            }),
                t
        };
    function r$(e) {
        let t = tk({}, e);
        for (let i of ["name", "message", "stack", "cause", "errors"])
            try {
                i in e && (t[i] = e[i])
            } catch (e) { }
        return t
    }
    let rT = ["herokuapp.com", "vercel.app", "netlify.app"];
    function rP(e, t, i, s) {
        let { capture: r = !1, passive: n = !0 } = null != s ? s : {};
        null == e || e.addEventListener(t, i, {
            capture: r,
            passive: n
        })
    }
    function rR(e) {
        return "ph_toolbar_internal" === e.name
    }
    let rO = e => {
        if (E) {
            try {
                let t = e + "="
                    , i = E.cookie.split(";").filter(e => e.length);
                for (let e = 0; i.length > e; e++) {
                    let s = i[e];
                    for (; " " == s.charAt(0);)
                        s = s.substring(1, s.length);
                    if (0 === s.indexOf(t))
                        return decodeURIComponent(s.substring(t.length, s.length))
                }
            } catch (e) { }
            return null
        }
    }
        ;
    var rC = class e {
        constructor(e) {
            if (this.bytes = e,
                16 !== e.length)
                throw TypeError("not 128-bit length")
        }
        static fromFieldsV7(t, i, s, r) {
            if (!Number.isInteger(t) || !Number.isInteger(i) || !Number.isInteger(s) || !Number.isInteger(r) || 0 > t || 0 > i || 0 > s || 0 > r || t > 0xffffffffffff || i > 4095 || s > 0x3fffffff || r > 0xffffffff)
                throw RangeError("invalid field value");
            let n = new Uint8Array(16);
            return n[0] = t / 0x10000000000,
                n[1] = t / 0x100000000,
                n[2] = t / 0x1000000,
                n[3] = t / 65536,
                n[4] = t / 256,
                n[5] = t,
                n[6] = 112 | i >>> 8,
                n[7] = i,
                n[8] = 128 | s >>> 24,
                n[9] = s >>> 16,
                n[10] = s >>> 8,
                n[11] = s,
                n[12] = r >>> 24,
                n[13] = r >>> 16,
                n[14] = r >>> 8,
                n[15] = r,
                new e(n)
        }
        toString() {
            let e = "";
            for (let t = 0; this.bytes.length > t; t++)
                e = e + (this.bytes[t] >>> 4).toString(16) + (15 & this.bytes[t]).toString(16),
                    3 !== t && 5 !== t && 7 !== t && 9 !== t || (e += "-");
            if (36 !== e.length)
                throw Error("Invalid UUIDv7 was generated");
            return e
        }
        clone() {
            return new e(this.bytes.slice(0))
        }
        equals(e) {
            return 0 === this.compareTo(e)
        }
        compareTo(e) {
            for (let t = 0; 16 > t; t++) {
                let i = this.bytes[t] - e.bytes[t];
                if (0 !== i)
                    return Math.sign(i)
            }
            return 0
        }
    }
        , rI = class {
            generate() {
                let e = this.generateOrAbort();
                if (!Y(e))
                    return e;
                {
                    this.Tt = 0;
                    let e = this.generateOrAbort();
                    if (Y(e))
                        throw Error("Could not generate UUID after timestamp reset");
                    return e
                }
            }
            generateOrAbort() {
                let e, t = Z(e = Date.now()) && isFinite(e) ? Math.min(Math.max(Math.floor(e), 0), 0xffffffffffff) : 0;
                if (t > this.Tt)
                    this.Tt = t,
                        this.Mt();
                else {
                    if (this.Tt >= t + 1e4)
                        return;
                    this.It++,
                        this.It > 0x3ffffffffff && (this.Tt++,
                            this.Mt())
                }
                return rC.fromFieldsV7(this.Tt, Math.trunc(this.It / 0x40000000), 0x3fffffff & this.It, this.At.nextUint32())
            }
            Mt() {
                this.It = 1024 * this.At.nextUint32() + (1023 & this.At.nextUint32())
            }
            constructor() {
                this.Tt = 0,
                    this.It = 0,
                    this.At = new rM
            }
        }
        ;
    let rA = e => {
        if ("u" > typeof UUIDV7_DENY_WEAK_RNG && UUIDV7_DENY_WEAK_RNG)
            throw Error("no cryptographically strong RNG available");
        for (let t = 0; e.length > t; t++)
            e[t] = 65536 * Math.trunc(65536 * Math.random()) + Math.trunc(65536 * Math.random());
        return e
    }
        ;
    var rM = class {
        nextUint32() {
            var e;
            return this.Rt.length > this.Et || ((null != (e = o) ? e : o = "u" > typeof window && !Y(window.crypto) && crypto.getRandomValues ? e => {
                try {
                    return crypto.getRandomValues(e)
                } catch (t) {
                    return rA(e)
                }
            }
                : rA)(this.Rt),
                this.Et = 0),
                this.Rt[this.Et++]
        }
        constructor() {
            this.Rt = new Uint32Array(8),
                this.Et = 1 / 0
        }
    }
        ;
    let rF = () => rN().toString()
        , rN = () => (a || (a = new rI)).generate()
        , rL = ""
        , rD = /[a-z0-9][a-z0-9-]+\.[a-z]{2,}$/i
        , rz = null
        , rj = {
            Ot() {
                if (!Q(rz))
                    return rz;
                if (rz = !1,
                    E)
                    try {
                        let e = `__ph_cookie_support_${rF()}`;
                        rj.$t(e, "xyz"),
                            rz = '"xyz"' === rO(e),
                            rj.Dt(e)
                    } catch (e) {
                        rz = !1
                    }
                return rz
            },
            Pt(e) {
                sr.error("cookieStore error: " + e)
            },
            Lt: rO,
            Ft(e) {
                let t;
                try {
                    t = JSON.parse(rj.Lt(e)) || {}
                } catch (e) { }
                return t
            },
            $t(e, t, i, s, r) {
                if (!E)
                    return !1;
                try {
                    let n = ""
                        , o = ""
                        , a = function (e, t) {
                            if (t) {
                                let t = function (e, t = E) {
                                    if (rL)
                                        return rL;
                                    if (!t || ["localhost", "127.0.0.1"].includes(e))
                                        return "";
                                    let i = e.split(".")
                                        , s = Math.min(i.length, 8)
                                        , r = "dmn_chk_" + rF();
                                    for (; !rL && s--;) {
                                        let e = i.slice(s).join(".")
                                            , n = r + "=1;domain=." + e + ";path=/";
                                        t.cookie = n + ";max-age=3",
                                            t.cookie.includes(r) && (t.cookie = n + ";max-age=0",
                                                rL = e)
                                    }
                                    return rL
                                }(e);
                                if (!t) {
                                    let i, s = (i = e.match(rD)) ? i[0] : "";
                                    s !== t && sr.info("Warning: cookie subdomain discovery mismatch", s, t),
                                        t = s
                                }
                                return t ? "; domain=." + t : ""
                            }
                            return ""
                        }(E.location.hostname, s);
                    if (i) {
                        let e = new Date;
                        e.setTime(e.getTime() + 864e5 * i),
                            n = "; expires=" + e.toUTCString()
                    }
                    r && (o = "; secure");
                    let l = e + "=" + encodeURIComponent(JSON.stringify(t)) + n + "; SameSite=Lax; path=/" + a + o;
                    return l.length > 3686.4 && sr.warn("cookieStore warning: large cookie, len=" + l.length),
                        E.cookie = l,
                        !0
                } catch (e) {
                    return !1
                }
            },
            Dt(e, t) {
                if ((null == E ? void 0 : E.cookie) && (!t || !Q(rO(e))))
                    try {
                        rj.$t(e, "", -1, t)
                    } catch (e) {
                        return
                    }
            }
        }
        , rU = null
        , rH = {
            Ot() {
                if (!Q(rU))
                    return rU;
                let e = !0;
                if (Y(y))
                    e = !1;
                else
                    try {
                        let t = "__mplssupport__";
                        rH.$t(t, "xyz"),
                            '"xyz"' !== rH.Lt(t) && (e = !1),
                            rH.Dt(t)
                    } catch (t) {
                        e = !1
                    }
                return e || sr.error("localStorage unsupported; falling back to cookie store"),
                    rU = e,
                    e
            },
            Pt(e) {
                sr.error("localStorage error: " + e)
            },
            Lt(e) {
                try {
                    return null == y ? void 0 : y.localStorage.getItem(e)
                } catch (e) {
                    rH.Pt(e)
                }
                return null
            },
            Ft(e) {
                try {
                    return JSON.parse(rH.Lt(e)) || {}
                } catch (e) { }
                return null
            },
            $t(e, t) {
                try {
                    return null == y || y.localStorage.setItem(e, JSON.stringify(t)),
                        !0
                } catch (e) {
                    rH.Pt(e)
                }
                return !1
            },
            Dt(e) {
                try {
                    null == y || y.localStorage.removeItem(e)
                } catch (e) {
                    rH.Pt(e)
                }
            }
        }
        , rB = [sy, sc, s_, sd, sE, sg, sf, sp, sb]
        , rq = [sM, sA, sX, sZ, s9, s8, sD, s2]
        , rW = ["__proto__", "constructor", "prototype"]
        , rG = e => {
            if (!G(e))
                return {};
            let t = {};
            return Object.keys(e).forEach(i => {
                -1 === rW.indexOf(i) && (t[i] = e[i])
            }
            ),
                t
        }
        , rV = (e, t = []) => {
            let i = {};
            return [...rq, ...t].forEach(t => {
                let s = e[t];
                Y(s) || Q(s) || "" === s || (i[t] = s)
            }
            ),
                i
        }
        , rY = e => {
            let t = 5381
                , i = 0x811c9dc5;
            for (let s = 0; e.length > s; s++) {
                let r = e.charCodeAt(s);
                t = 33 * t ^ r,
                    i = Math.imul(i ^ r, 0x1000193)
            }
            return e.length.toString(36) + "." + (t >>> 0).toString(36) + "." + (i >>> 0).toString(36)
        }
        , rJ = (e, t) => ({
            p: t,
            f: rY(JSON.stringify(e))
        })
        , rK = (e, t) => {
            if (!t)
                return {
                    properties: [],
                    isValid: !1
                };
            try {
                let i = rj.Ft(e + "_cpm")
                    , s = (null == i ? void 0 : i.f) === rY(t) && q(i.p);
                return {
                    properties: s ? i.p : [],
                    isValid: s
                }
            } catch (e) {
                return {
                    properties: [],
                    isValid: !1
                }
            }
        }
        , rQ = (e, t) => t + "|" + (rj.Lt(e + "_cpm") || "")
        , rX = {}
        , rZ = {
            Ot: () => !0,
            Pt(e) {
                sr.error("memoryStorage error: " + e)
            },
            Lt: e => e in rX ? rX[e] : null,
            Ft: e => e in rX ? rX[e] : null,
            $t: (e, t) => (rX[e] = t,
                !0),
            Dt(e) {
                delete rX[e]
            }
        }
        , r0 = null
        , r1 = {
            Ot() {
                if (!Q(r0))
                    return r0;
                if (r0 = !0,
                    Y(y))
                    r0 = !1;
                else
                    try {
                        let e = "__support__";
                        r1.$t(e, "xyz"),
                            '"xyz"' !== r1.Lt(e) && (r0 = !1),
                            r1.Dt(e)
                    } catch (e) {
                        r0 = !1
                    }
                return r0
            },
            Pt(e) {
                sr.error("sessionStorage error: ", e)
            },
            Lt(e) {
                try {
                    return null == y ? void 0 : y.sessionStorage.getItem(e)
                } catch (e) {
                    r1.Pt(e)
                }
                return null
            },
            Ft(e) {
                try {
                    return JSON.parse(r1.Lt(e)) || null
                } catch (e) { }
                return null
            },
            $t(e, t) {
                try {
                    return null == y || y.sessionStorage.setItem(e, JSON.stringify(t)),
                        !0
                } catch (e) {
                    r1.Pt(e)
                }
                return !1
            },
            Dt(e) {
                try {
                    null == y || y.sessionStorage.removeItem(e)
                } catch (e) {
                    r1.Pt(e)
                }
            }
        };
    var r2 = class {
        constructor(e) {
            this._instance = e
        }
        get Nr() {
            return this._instance.config
        }
        get consent() {
            return this.Ba() ? 0 : this.za
        }
        isOptedOut() {
            return "always" === this.Nr.cookieless_mode || this.isRejected() || -1 === this.consent && "on_reject" === this.Nr.cookieless_mode
        }
        isOptedIn() {
            return !this.isOptedOut()
        }
        isExplicitlyOptedOut() {
            return 0 === this.consent
        }
        isRejected() {
            return 0 === this.consent || -1 === this.consent && this.Nr.opt_out_capturing_by_default
        }
        optInOut(e) {
            this.Ha.$t(this.Ua, +!!e, this.Nr.cookie_expiration, this.Nr.cross_subdomain_cookie, this.Nr.secure_cookie)
        }
        reset() {
            this.Ha.Dt(this.Ua, this.Nr.cross_subdomain_cookie)
        }
        get Ua() {
            let { token: e, opt_out_capturing_cookie_prefix: t, consent_persistence_name: i } = this._instance.config;
            return i || (t ? t + e : "__ph_opt_in_out_" + e)
        }
        get za() {
            let e = this.Ha.Lt(this.Ua);
            return L(eu, e) ? 1 : L(eh, e) ? 0 : -1
        }
        get Ha() {
            let e = this.Nr.opt_out_capturing_persistence_type
                , t = "localStorage" === e ? rH : rj
                , i = t.Ot() ? t : rZ;
            if (!this.Wa || this.Wa !== i) {
                this.Wa = i;
                let t = "localStorage" === e ? rj : rH;
                t.Lt(this.Ua) && (this.Wa.Lt(this.Ua) || this.optInOut(L(eu, t.Lt(this.Ua))),
                    t.Dt(this.Ua, this.Nr.cross_subdomain_cookie))
            }
            return this.Wa
        }
        Ba() {
            return !!this.Nr.respect_dnt && [null == w ? void 0 : w.doNotTrack, null == w ? void 0 : w.msDoNotTrack, O.doNotTrack, null == w ? void 0 : w.globalPrivacyControl].some(e => L(eu, e))
        }
    }
        ;
    function r3(e, t) {
        var i;
        let s = null == e || null == (i = e.config) ? void 0 : i.get_current_url;
        if (!W(s))
            return t;
        try {
            let e = s(t);
            return J(e) && e ? e : t
        } catch (e) {
            return sr.error("Error in get_current_url, falling back to window.location.href", e),
                t
        }
    }
    function r5(e) {
        var t;
        return e instanceof Element && ("__POSTHOG_TOOLBAR__" === e.id || !!(null == (t = e.closest) ? void 0 : t.call(e, ".toolbar-global-fade-container")))
    }
    function r4(e) {
        return !!e && 1 === e.nodeType
    }
    function r6(e, t) {
        return !!e && !!e.tagName && e.tagName.toLowerCase() === t.toLowerCase()
    }
    function r8(e) {
        return !!e && 3 === e.nodeType
    }
    function r9(e) {
        return !!e && 11 === e.nodeType && r4(e.host)
    }
    function r7(e) {
        return e ? D(e).split(/\s+/) : []
    }
    function ne(e, t) {
        var i;
        let s, r, n = Y(r = null == (s = typeof window > "u" ? void 0 : window) || null == (i = s.location) ? void 0 : i.href) ? void 0 : r3(t, r);
        return !!(n && e && e.some(e => n.match(e)))
    }
    function nt(e) {
        let t = "";
        switch (typeof e.className) {
            case "string":
                t = e.className;
                break;
            case "object":
                t = (e.className && "baseVal" in e.className ? e.className.baseVal : null) || e.getAttribute("class") || "";
                break;
            default:
                t = ""
        }
        return r7(t)
    }
    function ni(e) {
        return X(e) ? null : D(e).split(/(\s+)/).filter(e => nC(e)).join("").replace(/[\r\n]/g, " ").replace(/[ ]+/g, " ").substring(0, 255)
    }
    function ns(e) {
        let t = "";
        return nx(e) && !nS(e) && e.childNodes && e.childNodes.length && rw(e.childNodes, function (e) {
            var i;
            r8(e) && e.textContent && (t += null != (i = ni(e.textContent)) ? i : "")
        }),
            D(t)
    }
    function nr(e) {
        var t;
        return Y(e.target) ? e.srcElement || null : (null == (t = e.target) ? void 0 : t.shadowRoot) ? e.composedPath()[0] || null : e.target || null
    }
    let nn = ["a", "button", "form", "input", "select", "textarea", "label"];
    function no(e, t) {
        let i = e.matches || e.matchesSelector || e.msMatchesSelector || e.mozMatchesSelector || e.webkitMatchesSelector || e.oMatchesSelector;
        try {
            return !!i && i.call(e, t)
        } catch (e) {
            return !1
        }
    }
    function na(e, t) {
        if (Y(t))
            return !0;
        for (let i of e)
            if (t.some(e => no(i, e)))
                return !0;
        return !1
    }
    function nl(e) {
        let t = e.parentNode;
        return !(!t || !r4(t)) && t
    }
    let nu = [".ph-no-autocapture", "[data-ph-no-autocapture]"]
        , nh = ["next", "previous", "prev", ">", "<", "→", "←", "›", "‹", "»", "«", "▶", "◀", "❯", "❮"]
        , nc = [...nh, "+", "-", "−", "–"]
        , nd = nc.length + 10
        , np = ["button", "a", "input", "select", "textarea", "label"]
        , nf = ["button", "link", "tab", "menuitem", "option"]
        , ng = (e, t) => /[a-z0-9]/i.test(t) ? L(nc, t) ? RegExp(`\\b${t}\\b`).test(e) : e.includes(t) : e === t
        , nv = e => L(np, e.tagName.toLowerCase()) || L(nf, (e.getAttribute("role") || "").toLowerCase());
    function n_(e) {
        let t = ""
            , i = ""
            , s = e => {
                r4(e) && nx(e) && !nS(e) && (t += ` ${ns(e)}`,
                    i = i || e.getAttribute("aria-label") || "",
                    rw(e.childNodes, s))
            }
            ;
        s(e);
        let r = (nC(t = D(t.replace(/\s+/g, " "))) ? t : "").toLowerCase()
            , n = e.getAttribute("aria-label") || (r ? "" : i);
        return {
            safeText: r,
            ariaLabel: D(n).toLowerCase()
        }
    }
    let nm = [".ph-no-rageclick", ".ph-no-capture"]
        , ny = ["", "text", "search", "email", "password", "url", "tel", "number"];
    function nb(e, t) {
        var i, s, r;
        let n, o, a;
        if (!(typeof window > "u" ? void 0 : window) || nw(e) || (et(t) ? (n = !!t && nm,
            o = void 0,
            a = !1) : (n = null != (i = null == t ? void 0 : t.css_selector_ignorelist) ? i : nm,
                o = null == t ? void 0 : t.content_ignorelist,
                a = null != (s = null == t ? void 0 : t.ignore_text_selection) && s),
            !1 === n) || a && !(!(r = e) || !r4(r)) && (r6(r, "textarea") || (r6(r, "input") ? L(ny, (r.getAttribute("type") || "").toLowerCase()) : function (e) {
                var t;
                if (e.isContentEditable)
                    return !0;
                let i = null == (t = e.getAttribute) ? void 0 : t.call(e, "contenteditable");
                return "true" === i || "" === i
            }(r))))
            return !1;
        let { targetElementList: l } = nE(e, !1);
        return !(o && function (e, { safeText: t, ariaLabel: i }) {
            let s;
            if (!0 === e)
                s = nh;
            else {
                if (!q(e))
                    return !1;
                if (e.length > nd)
                    return sr.error(`[PostHog] content_ignorelist array cannot exceed ${nd} items. Use css_selector_ignorelist for more complex matching.`),
                        !1;
                s = e.map(e => e.toLowerCase())
            }
            return s.some(e => ng(t, e) || ng(i, e))
        }(o, function (e, t) {
            for (let e of t)
                if (nv(e))
                    return n_(e);
            for (let e of t) {
                try {
                    var i;
                    if ("pointer" !== (null == (i = window) ? void 0 : i.getComputedStyle(e).getPropertyValue("cursor")))
                        break
                } catch (e) {
                    break
                }
                let t = n_(e);
                if (t.safeText || t.ariaLabel)
                    return t
            }
            return n_(e)
        }(e, l)) || na(l, n))
    }
    let nw = e => !e || r6(e, "html") || !r4(e)
        , nE = (e, t) => {
            let i = typeof window > "u" ? void 0 : window;
            if (!i || nw(e))
                return {
                    parentIsUsefulElement: !1,
                    targetElementList: []
                };
            let s = !1
                , r = [e]
                , n = e;
            for (; n.parentNode && !r6(n, "body");) {
                if (r9(n.parentNode)) {
                    r.push(n.parentNode.host),
                        n = n.parentNode.host;
                    continue
                }
                let e = nl(n);
                if (!e)
                    break;
                if (t || nn.indexOf(e.tagName.toLowerCase()) > -1)
                    s = !0;
                else
                    try {
                        let t = i.getComputedStyle(e);
                        t && "pointer" === t.getPropertyValue("cursor") && (s = !0)
                    } catch (e) { }
                r.push(e),
                    n = e
            }
            return {
                parentIsUsefulElement: s,
                targetElementList: r
            }
        }
        ;
    function nx(e) {
        let t = new Set
            , i = 0;
        for (let s = e; s.parentNode && !r6(s, "body"); s = s.parentNode) {
            if (i++ >= 1e3 || t.has(s))
                return !1;
            t.add(s);
            let e = nt(s);
            if (L(e, "ph-sensitive") || L(e, "ph-no-capture"))
                return !1
        }
        if (L(nt(e), "ph-include"))
            return !0;
        let s = e.type || "";
        if (J(s))
            switch (s.toLowerCase()) {
                case "hidden":
                case "password":
                    return !1
            }
        let r = e.name || e.id || "";
        return !J(r) || !/^cc|cardnum|ccnum|creditcard|csc|cvc|cvv|exp|pass|pwd|routing|seccode|securitycode|securitynum|socialsec|socsec|ssn/i.test(r.replace(/[^a-zA-Z0-9]/g, ""))
    }
    function nS(e) {
        return !!(r6(e, "input") && !["button", "checkbox", "submit", "reset"].includes(e.type) || r6(e, "select") || r6(e, "textarea") || "true" === e.getAttribute("contenteditable"))
    }
    let nk = RegExp("^(?:(4[0-9]{12}(?:[0-9]{3})?)|(5[1-5][0-9]{14})|(6(?:011|5[0-9]{2})[0-9]{12})|(3[47][0-9]{13})|(3(?:0[0-5]|[68][0-9])[0-9]{11})|((?:2131|1800|35[0-9]{3})[0-9]{11}))$")
        , n$ = /(^|[^0-9A-Za-z_])([0-9][0-9 -]*[0-9])(?=$|[^0-9A-Za-z_])/g
        , nT = [16, 15, 14, 13]
        , nP = RegExp("^(\\d{3}-?\\d{2}-?\\d{4})$")
        , nR = RegExp("(^|[^0-9])((?!000|666)[0-9]{3}-?(?!00)[0-9]{2}-?(?!0000)[0-9]{4})(?=$|([^0-9]))", "g")
        , nO = /[0-9A-Za-z_]/;
    function nC(e, t = !0) {
        return !(X(e) || J(e) && (e = D(e),
            (t ? nk.test((e || "").replace(/[- ]/g, "")) : function (e) {
                let t;
                for (n$.lastIndex = 0; t = n$.exec(e);) {
                    let e = t[2];
                    if (!e)
                        continue;
                    let i = e.replace(/[- ]/g, "");
                    for (let e = 0; i.length > e; e++)
                        for (let t of nT) {
                            let s = e + t;
                            if (i.length >= s) {
                                let t = i.slice(e, s);
                                if (nk.test(t) && function (e) {
                                    let t = 0
                                        , i = !1;
                                    for (let s = e.length - 1; s >= 0; s--) {
                                        let r = e.charCodeAt(s) - 48;
                                        i && (r *= 2) > 9 && (r -= 9),
                                            t += r,
                                            i = !i
                                    }
                                    return t % 10 == 0
                                }(t))
                                    return !0
                            }
                        }
                }
                return !1
            }(e)) || (t ? nP.test(e) : function (e) {
                let t;
                for (nR.lastIndex = 0; t = nR.exec(e);) {
                    let e = t[1]
                        , i = t[3];
                    if (!(e && i && nO.test(e) && nO.test(i)))
                        return !0
                }
                return !1
            }(e)))) && !0
    }
    function nI(e) {
        let t = ns(e);
        return nC(t = `${t} ${(function e(t) {
            let i = "";
            return t && t.childNodes && t.childNodes.length && rw(t.childNodes, function (t) {
                var s;
                if (t && "span" === (null == (s = t.tagName) ? void 0 : s.toLowerCase()))
                    try {
                        let s = ns(t);
                        i = `${i} ${s}`.trim(),
                            t.childNodes && t.childNodes.length && (i = `${i} ${e(t)}`.trim())
                    } catch (e) {
                        sr.error("[AutoCapture]", e)
                    }
            }),
                i
        }
        )(e)}`.trim()) ? t : ""
    }
    function nA(e) {
        return e.replace(/"|\\"/g, '\\"')
    }
    let nM = sr.createLogger("[Dead Clicks]", void 0)
        , nF = () => !0
        , nN = e => {
            var t;
            let i = !!(null == (t = e.instance.persistence) ? void 0 : t.get_property(sV))
                , s = e.instance.config.capture_dead_clicks;
            return et(s) ? s : !!G(s) || i
        }
        ;
    var nL = class {
        get lazyLoadedDeadClicksAutocapture() {
            return this.Va
        }
        constructor(e, t, i) {
            this.instance = e,
                this.isEnabled = t,
                this.onCapture = i,
                this.startIfEnabledOrStop()
        }
        onRemoteConfig(e) {
            if (!e.ok)
                return;
            let t = e.config;
            "captureDeadClicks" in t && (this.instance.persistence && this.instance.persistence.register({
                [sV]: t.captureDeadClicks
            }),
                this.startIfEnabledOrStop())
        }
        startIfEnabledOrStop() {
            this.isEnabled(this) ? this.Ga(() => {
                this.Qa()
            }
            ) : this.stop()
        }
        Ga(e) {
            var t, i, s;
            (null == (t = O.__PosthogExtensions__) ? void 0 : t.initDeadClicksAutocapture) ? e() : null == (i = O.__PosthogExtensions__) || null == (s = i.loadExternalDependency) || s.call(i, this.instance, "dead-clicks-autocapture", t => {
                t ? nM.error("failed to load script", t) : e()
            }
            )
        }
        Qa() {
            var e;
            if (E) {
                if (!this.Va && (null == (e = O.__PosthogExtensions__) ? void 0 : e.initDeadClicksAutocapture)) {
                    let e = G(this.instance.config.capture_dead_clicks) ? tk({}, this.instance.config.capture_dead_clicks) : {};
                    e.__onCapture = this.onCapture,
                        this.onCapture && (e.capture_dead_swipes = !1),
                        this.Va = O.__PosthogExtensions__.initDeadClicksAutocapture(this.instance, e),
                        this.Va.start(E),
                        nM.info("starting...")
                }
            } else
                nM.error("`document` not found. Cannot start.")
        }
        stop() {
            this.Va && (this.Va.stop(),
                this.Va = void 0,
                nM.info("stopping..."))
        }
    }
        ;
    let nD = sr.createLogger("[SegmentIntegration]", void 0);
    function nz(e, t, i = !0) {
        let s, r, n = e.config.segment;
        if (!n)
            return t();
        let { analytics: o, filterProperties: a } = W(n.register) ? {
            analytics: n
        } : n;
        s = s => {
            let r = () => s.anonymousId() || rF();
            e.config.get_device_id = r,
                i && s.id() && (e.register({
                    distinct_id: s.id(),
                    $device_id: r()
                }),
                    e.persistence.set_property(s2, rp)),
                (i => {
                    o.register(((e, t, { filterProperties: i } = {}) => {
                        "u" > typeof Promise && Promise.resolve || nD.warn("This browser does not have Promise support, and can not use the segment integration");
                        let s = (s, r) => {
                            if (!r)
                                return s;
                            let n = !!t && s.event.anonymousId === t && !s.event.userId;
                            n || s.event.userId || s.event.anonymousId === e.get_distinct_id() || (nD.info("No userId set, resetting PostHog"),
                                e.reset()),
                                n || (t = void 0),
                                s.event.userId && s.event.userId !== e.get_distinct_id() && (nD.info("UserId set, identifying with PostHog"),
                                    e.identify(s.event.userId));
                            let o = e.calculateEventProperties(r, s.event.properties);
                            if (!X(i)) {
                                let e = s.event.properties || {}
                                    , t = {};
                                for (let i of Object.keys(o))
                                    H.call(e, i) || (t[i] = o[i]);
                                let r = ((e, t) => {
                                    let i = q(e) ? e : [e]
                                        , s = tk({}, t);
                                    for (let e of i)
                                        try {
                                            if (s = e(s),
                                                X(s))
                                                return null
                                        } catch (e) {
                                            return nD.error("Error in Segment filterProperties:", e),
                                                null
                                        }
                                    return s
                                }
                                )(i, t);
                                if (X(r))
                                    return s;
                                o = r
                            }
                            return s.event.properties = Object.assign({}, o, s.event.properties),
                                s
                        }
                            ;
                        return {
                            name: "PostHog JS",
                            type: "enrichment",
                            version: "1.0.0",
                            isLoaded: () => !0,
                            load: () => Promise.resolve(),
                            track: e => s(e, e.event.event),
                            page: e => s(e, rv),
                            identify: e => s(e, rm),
                            screen: e => s(e, "$screen")
                        }
                    }
                    )(e, i, {
                        filterProperties: a
                    })).then(() => {
                        t()
                    }
                        , e => {
                            nD.error("Failed to register the Segment integration", e),
                                t()
                        }
                    )
                }
                )(i ? void 0 : s.anonymousId() || void 0)
        }
            ,
            "then" in (r = o.user()) && W(r.then) ? r.then(s) : s(r)
    }
    let nj = "posthog-js";
    function nU(e, { organization: t, projectId: i, prefix: s, severityAllowList: r = ["error"], sendExceptionsToPostHog: n = !0 } = {}) {
        return o => {
            var a, l, u, h, c, d;
            if ("*" !== r && !r.includes(o.level) || !e.__loaded)
                return o;
            o.tags || (o.tags = {});
            let p = e.requestRouter.endpointFor("ui", `/project/${e.config.token}/person/${e.get_distinct_id()}`);
            o.tags["PostHog Person URL"] = p,
                e.sessionRecordingStarted() && (o.tags["PostHog Recording URL"] = e.get_session_replay_url({
                    withTimestamp: !0
                }));
            let f = (null == (a = o.exception) ? void 0 : a.values) || []
                , g = f.map(e => tk(tk({}, e), {}, {
                    stacktrace: e.stacktrace ? tk(tk({}, e.stacktrace), {}, {
                        type: "raw",
                        frames: (e.stacktrace.frames || []).map(e => tk(tk({}, e), {}, {
                            platform: "web:javascript"
                        }))
                    }) : void 0
                }))
                , v = {
                    $exception_message: (null == (l = f[0]) ? void 0 : l.value) || o.message,
                    $exception_type: null == (u = f[0]) ? void 0 : u.type,
                    $exception_level: o.level,
                    $exception_list: g,
                    $sentry_event_id: o.event_id,
                    $sentry_exception: o.exception,
                    $sentry_exception_message: (null == (h = f[0]) ? void 0 : h.value) || o.message,
                    $sentry_exception_type: null == (c = f[0]) ? void 0 : c.type,
                    $sentry_tags: o.tags
                };
            return t && i && (v.$sentry_url = (s || "https://sentry.io/organizations/") + t + "/issues/?project=" + i + "&query=" + o.event_id),
                n && (null == (d = e.exceptions) || d.sendExceptionEvent(v)),
                o
        }
    }
    var nH = class {
        constructor(e, t, i, s, r, n) {
            this.name = nj,
                this.setupOnce = function (o) {
                    o(nU(e, {
                        organization: t,
                        projectId: i,
                        prefix: s,
                        severityAllowList: r,
                        sendExceptionsToPostHog: null == n || n
                    }))
                }
        }
    }
        , nB = class {
            constructor(e) {
                this.Ja = (e, t, i) => {
                    i && (i.noSessionId || i.activityTimeout || i.sessionPastMaximumLength || i.crossTabAdoption) && (sr.info("[PageViewManager] Session rotated, clearing pageview state", {
                        sessionId: e,
                        changeReason: i
                    }),
                        this.Za = void 0,
                        this._instance.scrollManager.resetContext())
                }
                    ,
                    this._instance = e,
                    this.Ka()
            }
            Ka() {
                var e;
                this.Ya = null == (e = this._instance.sessionManager) ? void 0 : e.onSessionId(this.Ja)
            }
            destroy() {
                var e;
                null == (e = this.Ya) || e.call(this),
                    this.Ya = void 0
            }
            doPageView(e, t) {
                var i;
                let s = this.Xa(e, t);
                return this.Za = {
                    pathname: null != (i = null == y ? void 0 : y.location.pathname) ? i : "",
                    pageViewId: t,
                    timestamp: e
                },
                    this._instance.scrollManager.resetContext(),
                    s
            }
            doPageLeave(e) {
                var t;
                return this.Xa(e, null == (t = this.Za) ? void 0 : t.pageViewId)
            }
            doEvent() {
                var e;
                return {
                    $pageview_id: null == (e = this.Za) ? void 0 : e.pageViewId
                }
            }
            Xa(e, t) {
                let i = this.Za;
                if (!i)
                    return {
                        $pageview_id: t
                    };
                let s = {
                    $pageview_id: t,
                    $prev_pageview_id: i.pageViewId
                }
                    , r = this._instance.scrollManager.getContext();
                if (r && !this._instance.config.disable_scroll_properties) {
                    let { maxScrollHeight: e, lastScrollY: t, maxScrollY: i, maxContentHeight: n, lastContentY: o, maxContentY: a } = r;
                    if (!(Y(e) || Y(t) || Y(i) || Y(n) || Y(o) || Y(a))) {
                        e = Math.ceil(e),
                            t = Math.ceil(t),
                            i = Math.ceil(i),
                            n = Math.ceil(n),
                            o = Math.ceil(o),
                            a = Math.ceil(a);
                        let r = e > 1 ? ev(t / e, 0, 1, sr) : 1
                            , l = e > 1 ? ev(i / e, 0, 1, sr) : 1
                            , u = n > 1 ? ev(o / n, 0, 1, sr) : 1
                            , h = n > 1 ? ev(a / n, 0, 1, sr) : 1;
                        s = rE(s, {
                            $prev_pageview_last_scroll: t,
                            $prev_pageview_last_scroll_percentage: r,
                            $prev_pageview_max_scroll: i,
                            $prev_pageview_max_scroll_percentage: l,
                            $prev_pageview_last_content: o,
                            $prev_pageview_last_content_percentage: u,
                            $prev_pageview_max_content: a,
                            $prev_pageview_max_content_percentage: h
                        })
                    }
                }
                return i.pathname && (s.$prev_pageview_pathname = i.pathname),
                    i.timestamp && (s.$prev_pageview_duration = (e.getTime() - i.timestamp.getTime()) / 1e3),
                    s
            }
        }
        ;
    let nq = ["flags", "surveys"]
        , nW = {
            $people_distinct_id: {
                exposure: "hidden"
            },
            [sN]: {
                exposure: "hidden"
            },
            __cmpns: {
                exposure: "hidden"
            },
            [sU]: {
                exposure: "hidden"
            },
            [sD]: {
                exposure: "hidden"
            },
            [sj]: {
                exposure: "hidden"
            },
            [s$]: {
                exposure: "event"
            },
            [sH]: {
                exposure: "hidden"
            },
            [sJ]: {
                exposure: "hidden"
            },
            [sB]: {
                exposure: "event"
            },
            [sq]: {
                exposure: "hidden"
            },
            [sW]: {
                exposure: "event"
            },
            [sG]: {
                exposure: "event"
            },
            [sV]: {
                exposure: "event"
            },
            [sY]: {
                exposure: "hidden"
            },
            [sK]: {
                exposure: "event"
            },
            [sQ]: {
                exposure: "hidden"
            },
            $session_recording_enabled_server_side: {
                exposure: "hidden"
            },
            [sX]: {
                exposure: "hidden"
            },
            [sZ]: {
                exposure: "event"
            },
            $replay_sample_rate: {
                exposure: "event",
                shouldSkipFromEventProperties: e => Q(e)
            },
            $session_past_minimum_duration: {
                exposure: "event"
            },
            $session_recording_url_trigger_activated_session: {
                exposure: "event"
            },
            $session_recording_event_trigger_activated_session: {
                exposure: "event"
            },
            $debug_first_full_snapshot_timestamp: {
                exposure: "event"
            },
            $sess_rec_flush_size: {
                exposure: "hidden"
            },
            [s_]: {
                exposure: "hidden",
                storageGroup: "flags"
            },
            [sc]: {
                exposure: "hidden",
                storageGroup: "flags"
            },
            [sh]: {
                exposure: "hidden"
            },
            [sd]: {
                exposure: "hidden",
                storageGroup: "flags"
            },
            [sE]: {
                exposure: "hidden",
                storageGroup: "flags"
            },
            [sg]: {
                exposure: "hidden",
                storageGroup: "flags",
                volatile: !0
            },
            [sv]: {
                exposure: "hidden",
                storageGroup: "flags"
            },
            [sx]: {
                exposure: "hidden"
            },
            [sS]: {
                exposure: "hidden"
            },
            [sy]: {
                exposure: "hidden"
            },
            [sm]: {
                exposure: "hidden"
            },
            [sT]: {
                exposure: "hidden",
                storageGroup: "surveys"
            },
            [sP]: {
                exposure: "hidden",
                storageGroup: "surveys",
                volatile: !0
            },
            [sO]: {
                exposure: "event"
            },
            [sC]: {
                exposure: "hidden"
            },
            [sI]: {
                exposure: "hidden"
            },
            [s1]: {
                exposure: "hidden"
            },
            $product_tours_activated: {
                exposure: "hidden"
            },
            $product_tours_activated_session: {
                exposure: "hidden"
            },
            $conversations_widget_session_id: {
                exposure: "event"
            },
            $conversations_ticket_id: {
                exposure: "event"
            },
            $conversations_widget_state: {
                exposure: "event"
            },
            $conversations_user_traits: {
                exposure: "event"
            },
            [sb]: {
                exposure: "hidden"
            },
            [sw]: {
                exposure: "hidden"
            },
            [s0]: {
                exposure: "event"
            },
            [sp]: {
                exposure: "hidden"
            },
            [sf]: {
                exposure: "hidden",
                storageGroup: "flags",
                volatile: !0
            },
            [s2]: {
                exposure: "hidden"
            },
            [s3]: {
                exposure: "hidden"
            },
            [s5]: {
                exposure: "hidden"
            },
            [s4]: {
                exposure: "hidden"
            },
            [s6]: {
                exposure: "hidden"
            },
            [s8]: {
                exposure: "hidden"
            },
            [s9]: {
                exposure: "hidden"
            },
            $replay_override_sampling: {
                exposure: "event"
            },
            $replay_override_linked_flag: {
                exposure: "event"
            },
            $replay_override_url_trigger: {
                exposure: "event"
            },
            $replay_override_event_trigger: {
                exposure: "event"
            },
            [rt]: {
                exposure: "event"
            },
            [ri]: {
                exposure: "event"
            },
            [rs]: {
                exposure: "hidden"
            },
            [rr]: {
                exposure: "hidden"
            },
            [rn]: {
                exposure: "hidden"
            },
            [ro]: {
                exposure: "hidden"
            },
            [ra]: {
                exposure: "hidden"
            },
            [rl]: {
                exposure: "hidden"
            },
            [ru]: {
                exposure: "hidden"
            },
            [rh]: {
                exposure: "hidden"
            },
            [rc]: {
                exposure: "hidden"
            },
            $session_recording_start_reason: {
                exposure: "event"
            }
        }
        , nG = [["$posthog_sr_group_event_trigger_", {
            exposure: "hidden"
        }], ["$posthog_sr_group_url_trigger_", {
            exposure: "hidden"
        }], ["$posthog_sr_group_sampling_", {
            exposure: "hidden"
        }]]
        , nV = e => {
            let t = nW[e];
            if (t)
                return t;
            for (let [t, i] of nG)
                if (0 === e.indexOf(t))
                    return i
        }
        ;
    function nY() {
        try {
            return Intl.DateTimeFormat().resolvedOptions().timeZone
        } catch (e) {
            return
        }
    }
    let nJ = e => {
        let t = typeof document > "u" ? void 0 : document
            , i = null == t ? void 0 : t.createElement("a");
        return Y(i) ? null : (i.href = e,
            i)
    }
        , nK = () => {
            try {
                return "u" > typeof window && !1 !== window.navigator.onLine
            } catch (e) {
                return !1
            }
        }
        , nQ = (e, t) => e >= t && nK()
        , nX = (e, t, i, s) => {
            if (0 === e) {
                if (nK()) {
                    let e = t + 1;
                    return e === i && s(),
                        e
                }
                return t
            }
            return 0
        }
        , nZ = (e, t) => {
            try {
                let i;
                return JSON.stringify(e, (e, t) => eo(t) ? (null != i || (i = new WeakMap),
                    i.has(t) || i.set(t, r$(t)),
                    i.get(t)) : "bigint" == typeof t ? t.toString() : t, t)
            } catch (t) {
                return j(e)
            }
        }
        , n0 = function (e, t) {
            let i, s = ((e.split("#")[0] || "").split(/\?(.*)/)[1] || "").replace(/^\?+/g, "").split("&");
            for (let e = 0; s.length > e; e++) {
                let r = s[e].split(/=(.*)/);
                if (r[0] === t) {
                    i = r;
                    break
                }
            }
            if (!q(i) || 2 > i.length)
                return "";
            {
                let e = i[1].replace(/\+/g, " ");
                try {
                    e = decodeURIComponent(e)
                } catch (t) {
                    sr.error("Skipping decoding for malformed query param: " + e)
                }
                return e
            }
        }
        , n1 = function (e, t, i) {
            if (!e || !t || !t.length)
                return e;
            let s = e.split(/#(.*)/)
                , r = s[1]
                , n = (s[0] || "").split(/\?(.*)/)
                , o = n[1]
                , a = n[0]
                , l = (o || "").split("&")
                , u = [];
            for (let e = 0; l.length > e; e++) {
                let s = l[e].split("?")
                    , r = 0;
                for (; s.length > r && !t.includes(s[r].split("=")[0]);)
                    r++;
                u.push(s.length > r ? s.slice(0, r).concat(s[r].split("=")[0] + "=" + i).join("?") : l[e])
            }
            let h = a;
            return null != o && (h += "?" + u.join("&")),
                null != r && (h += "#" + r),
                h
        }
        , n2 = function (e, t) {
            let i = e.match(RegExp(t + "=([^&]*)"));
            return i ? i[1] : null
        }
        , n3 = ["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "bfcid", "irclid", "_kx"]
        , n5 = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gad_source", "mc_cid", ...n3]
        , n4 = "<masked>"
        , n6 = ["li_fat_id"];
    function n8(e, t, i) {
        let s;
        if (!E)
            return {};
        let r = t ? [...n3, ...i || []] : []
            , n = n9(n1(E.URL, r, n4), e);
        return rE((s = {},
            rw(n6, function (e) {
                let t = rO(e);
                s[e] = t || null
            }),
            s), n)
    }
    function n9(e, t) {
        let i = n5.concat(t || [])
            , s = {};
        return rw(i, function (t) {
            let i = n0(e, t);
            s[t] = i || null
        }),
            s
    }
    function n7(e) {
        let t = e ? 0 === e.search("https?://(.*)google.([^/?]*)") ? "google" : 0 === e.search("https?://(.*)bing.com") ? "bing" : 0 === e.search("https?://(.*)yahoo.com") ? "yahoo" : 0 === e.search("https?://(.*)duckduckgo.com") ? "duckduckgo" : null : null
            , i = {};
        if (!Q(t)) {
            i.$search_engine = t;
            let e = E ? n0(E.referrer, "yahoo" != t ? "q" : "p") : "";
            e.length && (i.ph_keyword = e)
        }
        return i
    }
    function oe() {
        return navigator.language || navigator.userLanguage
    }
    let ot = "$direct";
    function oi() {
        return (null == E ? void 0 : E.referrer) || ot
    }
    function os(e, t, i = !1) {
        let s = e ? [...n3, ...t || []] : []
            , r = i ? tm(null == x ? void 0 : x.href) : null == x ? void 0 : x.href
            , n = null == r ? void 0 : r.substring(0, 1e3);
        return {
            r: oi().substring(0, 1e3),
            u: n ? n1(n, s, n4) : void 0
        }
    }
    function or(e, t = !1) {
        var i;
        let { r: s, u: r } = e
            , n = t ? tm(r) : r
            , o = {
                $referrer: s,
                $referring_domain: null == s ? void 0 : s == ot ? ot : null == (i = nJ(s)) ? void 0 : i.host
            };
        if (n) {
            o.$current_url = n;
            let e = nJ(n);
            o.$host = null == e ? void 0 : e.host,
                o.$pathname = null == e ? void 0 : e.pathname,
                rE(o, n9(n))
        }
        return s && rE(o, n7(s)),
            o
    }
    let on = {
        flags: sf,
        surveys: sP
    }
        , oo = ["cookie", "localstorage", "localstorage+cookie", "sessionstorage", "memory"]
        , oa = e => `${e}_cookie_identity_change_pending`
        , ol = e => {
            let t = ""
                , i = 0;
            for (let s of e) {
                let e = encodeURIComponent(JSON.stringify(s).slice(1, -1)).length;
                if (i + e > 1e3)
                    break;
                t += s,
                    i += e
            }
            return t
        }
        , ou = "main"
        , oh = [s_, sc, sd, sE, sg, sf, sv, sy]
        , oc = e => -1 !== oh.indexOf(e)
        , od = [sD, sj]
        , op = e => -1 !== od.indexOf(e)
        , of = (e, t) => {
            try {
                return JSON.stringify(e) === JSON.stringify(t)
            } catch (i) {
                return e === t
            }
        }
        , og = e => {
            if (!e)
                return {};
            let t = JSON.parse(e);
            return G(t) ? t : {}
        }
        , ov = (e, t) => {
            rw(e, (i, s) => {
                let r = nV(s);
                r && "event" !== r.exposure || ({}).hasOwnProperty.call(t, s) || delete e[s]
            }
            )
        }
        ;
    var o_ = class {
        constructor(e, t, i = !0, s = !e.cookieless_mode) {
            if (this.tu = {},
                this.eu = !1,
                this.iu = !1,
                this.nu = !1,
                this.su = !1,
                this.ru = !1,
                this.ou = new Map,
                this.lu = !1,
                this.au = !1,
                this.uu = !1,
                this.cu = new Set,
                this.hu = new Set,
                this.Nr = e,
                this.du = i,
                this.props = {},
                this.vu = void 0,
                this.fu = (e => {
                    let t = "";
                    return e.token && (t = e.token.replace(/\+/g, "PL").replace(/\//g, "SL").replace(/=/g, "EQ")),
                        e.persistence_name ? "ph_" + e.persistence_name : "ph_" + t + "_posthog"
                }
                )(e),
                this.pi = e.disable_persistence || !!t,
                this.Ha = this.pu(e),
                this.nu = this.gu(e),
                this.load(s),
                this.mu(),
                e.debug && sr.info("Persistence loaded", e.persistence, tk({}, this.props)),
                this.update_config(e, e, t),
                this.save(),
                y) {
                const e = () => this.flush();
                rP(y, "beforeunload", e, {
                    capture: !1
                }),
                    rP(y, "pagehide", e, {
                        capture: !1
                    }),
                    this.yu = e => {
                        if (this.eu && (!e.storageArea || e.storageArea === (null == y ? void 0 : y.localStorage)) && e.key)
                            if (e.key !== this.fu) {
                                if (this.nu) {
                                    let t = nq.find(t => e.key === this.bu(t));
                                    t && this._u(e.key, t)
                                }
                            } else
                                this._u(e.key, ou)
                    }
                    ,
                    rP(y, "storage", this.yu)
            }
        }
        markCrossTabFeatureFlagChanges(e) {
            Object.entries(e).forEach(([e, t]) => {
                let i = this.ou.get(e);
                if (!oc(e) || !0 === i)
                    return;
                if (!0 === t)
                    return void this.wu(e, !0);
                let s = new Set(i || []);
                t.forEach(e => s.add(e)),
                    s.size && this.wu(e, s)
            }
            )
        }
        onCrossTabFeatureFlagChange(e) {
            return this.hu.add(e),
                () => this.hu.delete(e)
        }
        destroy() {
            this.yu && y && (y.removeEventListener("storage", this.yu),
                this.yu = void 0),
                this.hu.clear()
        }
        _u(e, t, i = !0) {
            let s, r;
            if (this.pi)
                return !1;
            try {
                if (r = rH.Lt(e),
                    Q(r)) {
                    let e = this.ku(t);
                    return e.storageValue = null,
                        t !== ou ? e.persisted = !1 : this.Su({}),
                        !1
                }
                s = og(r)
            } catch (e) {
                return !1
            }
            t === ou && this.Su(s);
            let n = t === ou ? s : rH.Ft(this.fu);
            if (n && this.xu(n))
                return !1;
            let o = this.$u(s, t, i);
            return t === ou && this.nu && !of(this.Cu().main, s) || this.Tu(s, t, !0, r),
                o
        }
        xu(e) {
            let t = this.props[sA]
                , i = e[sA];
            return !Y(t) && !Y(i) && t !== i
        }
        Tu(e, t, i, s) {
            let r = this.ku(t);
            r.storageValue = s,
                t !== ou && (r.persisted = i);
            try {
                r.fingerprint = this.Iu(e, t)
            } catch (e) {
                r.fingerprint = void 0
            }
        }
        $u(e, t, i) {
            let s = !1;
            return oh.forEach(i => {
                var r;
                let n = null == (r = nV(i)) ? void 0 : r.storageGroup;
                if (t === ou && this.nu && n || t !== ou && n !== t)
                    return;
                let o = i in e
                    , a = this.Mu(i, o ? e[i] : void 0)
                    , l = this.ou.has(i) ? i in this.props : o;
                l === i in this.props && of(a, this.props[i]) || (l ? this.Eu(i, a, !1) : this.Au(i, !1),
                    s = !0)
            }
            ),
                s && i && this.hu.forEach(e => e()),
                s
        }
        Su(e) {
            let t = this.iu && this.Nr.cookieWinsOnConflict ? [...rq, ...this.Nr.cookie_persisted_properties || []] : [];
            od.forEach(i => {
                this.cu.has(i) || -1 !== t.indexOf(i) || (i in e ? of(e[i], this.props[i]) || this.Eu(i, e[i], !1) : i in this.props && this.Au(i, !1))
            }
            )
        }
        Ru() {
            return this.iu && this.eu && !this.Nr.cookieWinsOnConflict
        }
        Pu() {
            let e, t;
            if (this.Ru()) {
                try {
                    e = rj.Lt(this.fu) || void 0
                } catch (e) {
                    return
                }
                if (e && e !== this.Ou) {
                    this.Ou = e;
                    try {
                        t = rG(JSON.parse(e))
                    } catch (e) {
                        return
                    }
                    od.forEach(e => {
                        !(e in t) || e in this.props || this.cu.has(e) || this.Eu(e, t[e], !1)
                    }
                    )
                }
            }
        }
        Fu(e) {
            if (this.Ru())
                try {
                    let t = JSON.stringify(rV(e, this.Nr.cookie_persisted_properties || []))
                        , i = rj.Lt(this.fu) || void 0;
                    i === t && (this.Ou = i)
                } catch (e) { }
        }
        Du() {
            if (!this.eu)
                return !1;
            try {
                this.uu = !1;
                let e = rH.Lt(this.fu), t = this.ku(ou), i, s = !1, r = !1;
                if (e !== t.storageValue)
                    if (Q(e))
                        J(t.storageValue) && this.Su({}),
                            t.storageValue = null;
                    else {
                        if (i = og(e),
                            this.Su(i),
                            this.uu = !this.au && this.xu(i),
                            this.uu)
                            return !1;
                        r = this.$u(i, ou, !1),
                            !this.nu || of(this.Cu().main, i) ? this.Tu(i, ou, !0, e) : t.storageValue = e,
                            s = !0
                    }
                return this.nu && nq.forEach(e => {
                    let t = rH.Lt(this.bu(e))
                        , n = this.ku(e)
                        , o = i || {}
                        , a = s && oh.some(t => {
                            var i;
                            return (null == (i = nV(t)) ? void 0 : i.storageGroup) === e && t in o
                        }
                        );
                    if (t === n.storageValue && !a)
                        return;
                    if (Q(t))
                        return n.storageValue = null,
                            n.persisted = !1,
                            void (a && (r = this.$u(o, e, !1) || r));
                    let l = og(t);
                    r = this.$u(l, e, !1) || r,
                        this.Tu(l, e, !0, t)
                }
                ),
                    r
            } catch (e) {
                return !1
            }
        }
        wu(e, t) {
            this.ou.set(e, t);
            let i = nV(e);
            (null == i ? void 0 : i.volatile) || (this.ku((this.nu ? null == i ? void 0 : i.storageGroup : void 0) || ou).fingerprint = void 0,
                this.Lu(e))
        }
        Nu() {
            oh.forEach(e => this.ou.set(e, !0))
        }
        mu() {
            if (this.eu)
                try {
                    let e = rH.Lt(this.fu)
                        , t = og(e);
                    this.ku(ou).storageValue = e,
                        oh.forEach(e => {
                            var i;
                            let s = this.nu ? null == (i = nV(e)) ? void 0 : i.storageGroup : void 0
                                , r = s ? rH.Lt(this.bu(s)) : null;
                            if (s) {
                                let e = this.ku(s);
                                e.storageValue = r,
                                    e.persisted = !Q(r)
                            }
                            let n = s && !Q(r) ? og(r) : t;
                            e in this.props ? this.ju(e, n[e], this.props[e]) : e in n && this.wu(e, !0)
                        }
                        )
                } catch (e) { }
        }
        Mu(e, t) {
            let i = this.ou.get(e);
            if (!i)
                return t;
            if (!0 === i)
                return this.props[e];
            if ("$active_feature_flags" === e) {
                let s = new Set(q(t) ? t : [])
                    , r = new Set(q(this.props[e]) ? this.props[e] : []);
                return i.forEach(e => r.has(e) ? s.add(e) : s.delete(e)),
                    Array.from(s)
            }
            let s = G(t) ? tk({}, t) : {}
                , r = G(this.props[e]) ? this.props[e] : {};
            return i.forEach(e => {
                e in r ? s[e] = r[e] : delete s[e]
            }
            ),
                s
        }
        ju(e, t, i) {
            if (!oc(e))
                return;
            let s = this.ou.get(e);
            if (!0 === s)
                return;
            let r = t;
            if (this.eu)
                try {
                    var n;
                    let t = this.nu ? null == (n = nV(e)) ? void 0 : n.storageGroup : void 0
                        , i = t ? this.bu(t) : this.fu;
                    r = og(rH.Lt(i))[e]
                } catch (e) { }
            let o = new Set(s || []);
            if ("$active_feature_flags" === e) {
                if (!Y(t) && !q(t) || !Y(r) && !q(r) || !q(i))
                    return void this.wu(e, !0);
                let s = new Set(t || [])
                    , n = new Set(r || [])
                    , a = new Set(i);
                new Set([...s, ...a]).forEach(e => {
                    s.has(e) !== a.has(e) && o.add(e)
                }
                ),
                    o.forEach(e => {
                        n.has(e) === a.has(e) && o.delete(e)
                    }
                    )
            } else {
                if (!G(i))
                    return void (of(r, i) ? this.ou.delete(e) : this.wu(e, !0));
                {
                    if (!Y(t) && !G(t) || Y(t) && V(i) && Y(r))
                        return void this.wu(e, !0);
                    let s = G(t) ? t : {}
                        , n = G(r) ? r : {};
                    new Set([...Object.keys(s), ...Object.keys(i)]).forEach(e => {
                        e in s == e in i && of(s[e], i[e]) || o.add(e)
                    }
                    ),
                        o.forEach(e => {
                            e in n == e in i && of(n[e], i[e]) && o.delete(e)
                        }
                        )
                }
            }
            o.size ? this.wu(e, o) : this.ou.delete(e)
        }
        qu() {
            var e;
            let t = null == (e = this.Nr) ? void 0 : e.persistence_save_debounce_ms;
            return Z(t) && t > 0 ? t : 0
        }
        Bu(e) {
            if (this.Nr.cookieWinsOnConflict && "localstorage+cookie" === this.Nr.persistence.toLowerCase())
                if (e)
                    try {
                        let t = rV(e, this.Nr.cookie_persisted_properties || [])
                            , i = rJ(t, this.Nr.cookie_persisted_properties || [])
                            , s = JSON.stringify(t) + "|" + JSON.stringify(i)
                            , r = rj.Lt(this.fu) || void 0;
                        r && rQ(this.fu, r) === s && (this.zu = s,
                            this.Hu = r)
                    } catch (e) { }
                else
                    try {
                        let e = rj.Lt(this.fu) || void 0;
                        this.zu = e ? rQ(this.fu, e) : void 0,
                            this.Hu = e
                    } catch (e) { }
        }
        syncCookieProperties() {
            return this.Uu(this.Nr)
        }
        Uu(e, t = !1) {
            let i, s;
            if (this.pi && !t || this.ru || !e.cookieWinsOnConflict || "localstorage+cookie" !== e.persistence.toLowerCase())
                return !1;
            try {
                i = rj.Lt(this.fu) || void 0
            } catch (e) { }
            if (!i || i === this.Hu)
                return !1;
            let r = rQ(this.fu, i);
            try {
                s = rG(JSON.parse(i))
            } catch (e) {
                return !1
            }
            if ((rj.Lt(this.fu) || void 0) !== i)
                return !1;
            this.zu = r,
                this.Hu = i;
            let n = rK(this.fu, i)
                , o = [...rq, ...n.properties]
                , a = {};
            if (Object.keys(s).forEach(e => {
                let t = s[e];
                (Y(t) || Q(t) || "" === t || "$user_state" === e && "anonymous" !== t && "identified" !== t) && (a[e] = !0,
                    delete s[e])
            }
            ),
                V(s))
                return !1;
            let l = "distinct_id" in s || "anonymous" === s.$user_state || "identified" === s.$user_state
                , u = this.props
                , h = u[sA]
                , c = u[s2]
                , d = rE({}, u);
            [...rq, ...e.cookie_persisted_properties || []].forEach(e => {
                if (-1 !== o.indexOf(e) && !(e in s) && !a[e] && (l || "distinct_id" !== e && "$user_state" !== e)) {
                    let t = d[e];
                    (n.isValid || -1 === rq.indexOf(e) || !1 !== t && 0 !== t) && delete d[e]
                }
            }
            ),
                this.props = rE(d, s),
                oh.forEach(e => {
                    let t = e in this.props;
                    e in u === t && of(u[e], this.props[e]) || (t ? this.ju(e, u[e], this.props[e]) : this.wu(e, !0))
                }
                ),
                !l || "$user_state" in s || "$user_state" in this.props || this.Eu(s2, rd);
            let p = this.props[sA]
                , f = this.props[s2];
            return l && (p !== h || f !== c) && (this.au = !0,
                this.su = !0,
                r1.$t(oa(this.fu), !0),
                this.Au(sy),
                this.Au(sc),
                this.Au(s_),
                this.Au(sd),
                this.Au(sE),
                this.Au(sg),
                this.Au(sf),
                this.Au(sp),
                this.Au(sb),
                "anonymous" !== f || "identified" !== c && "anonymous" !== s.$user_state && (Y(h) || p === h) || (ov(this.props, s),
                    this.Au(sm)),
                "identified" === f ? this.props.$user_id = p : delete this.props.$user_id,
                this.Au(sN)),
                !0
        }
        consumeCookieIdentityChange() {
            let e = oa(this.fu)
                , t = this.su || !!r1.Lt(e);
            return this.su = !1,
                t && r1.Dt(e),
                t
        }
        Wu(e = !1) {
            return !(this.ru || this.pi && !e || !this.Nr.cookieWinsOnConflict || "localstorage+cookie" !== this.Nr.persistence.toLowerCase() || (this.ru = !0,
                0))
        }
        Vu() {
            this.ru && (Y(this.Gu) || (clearTimeout(this.Gu),
                this.Gu = void 0),
                delete this.tu[ou],
                this.Qu(!0))
        }
        Ju(e = !0) {
            if (this.ru)
                try {
                    e ? this.Vu() : Y(this.Gu) || (clearTimeout(this.Gu),
                        this.Gu = void 0)
                } finally {
                    this.ru = !1
                }
        }
        isDisabled() {
            return !!this.pi
        }
        pu(e) {
            -1 === oo.indexOf(e.persistence.toLowerCase()) && (sr.critical("Unknown persistence type " + e.persistence + "; falling back to localStorage+cookie"),
                e.persistence = "localStorage+cookie");
            let t = ((e = [], t = !1, i = () => !1) => {
                let s = [...rq, ...e];
                return tk(tk({}, rH), {}, {
                    Ft(e) {
                        try {
                            let n, o, a = {};
                            try {
                                a = (o = rj.Lt(e) || void 0) ? rG(JSON.parse(o)) : {}
                            } catch (e) { }
                            let l = JSON.parse(rH.Lt(e) || "{}");
                            if (t) {
                                let t = rK(e, o)
                                    , i = [...rq, ...t.properties]
                                    , u = {};
                                Object.keys(a).forEach(e => {
                                    let t = a[e];
                                    Q(t) || "" === t || "$user_state" === e && "anonymous" !== t && "identified" !== t || (u[e] = t)
                                }
                                );
                                let h = "distinct_id" in u || "anonymous" === u.$user_state || "identified" === u.$user_state;
                                if (Object.keys(u).length > 0) {
                                    var r;
                                    let e = l[sA]
                                        , n = null != (r = l.$user_state) ? r : rd;
                                    s.forEach(e => {
                                        if (-1 !== i.indexOf(e) && !(e in a) && (h || "distinct_id" !== e && "$user_state" !== e)) {
                                            let i = l[e];
                                            (t.isValid || -1 === rq.indexOf(e) || !1 !== i && 0 !== i) && delete l[e]
                                        }
                                    }
                                    ),
                                        !h || "$user_state" in a || "$user_state" in l || (l[s2] = rd),
                                        h && (("distinct_id" in u ? u[sA] : l[sA]) !== e || ("$user_state" in u ? u[s2] : l[s2]) !== n) && (rB.forEach(e => delete l[e]),
                                            "identified" === u.$user_state && "distinct_id" in u ? l.$user_id = u[sA] : delete l.$user_id,
                                            "identified" !== u.$user_state && (delete l[s0],
                                                delete l[sm]),
                                            delete l.__alias)
                                }
                                n = rE(l, u)
                            } else
                                n = rE(a, l);
                            return i() || rH.$t(e, n),
                                n
                        } catch (e) { }
                        return null
                    },
                    $t(i, s, r, n, o, a) {
                        let l = rH.$t(i, s, void 0, void 0, a);
                        try {
                            let u = rV(s, e);
                            if (Object.keys(u).length) {
                                if (t) {
                                    let t = i + "_cpm"
                                        , h = rJ(u, e);
                                    if (rj.$t(t, h, r, n, o, a),
                                        rj.Lt(t) !== JSON.stringify(h)) {
                                        rj.Dt(t, n);
                                        let e = rV(s);
                                        return rj.$t(i, e, r, n, o, a),
                                            l
                                    }
                                }
                                rj.$t(i, u, r, n, o, a)
                            }
                        } catch (e) {
                            rH.Pt(e)
                        }
                        return l
                    },
                    Dt(e, t) {
                        try {
                            null == y || y.localStorage.removeItem(e),
                                rj.Dt(e, t),
                                rj.Dt(e + "_cpm", t)
                        } catch (e) {
                            rH.Pt(e)
                        }
                    }
                })
            }
            )(e.cookie_persisted_properties || [], e.cookieWinsOnConflict, () => !!this.pi), i, s = !1, r = !1, n = e.persistence.toLowerCase();
            return "localstorage" === n && rH.Ot() ? (i = rH,
                r = !0) : "localstorage+cookie" === n && t.Ot() ? (i = t,
                    r = !0,
                    s = !0) : "sessionstorage" === n && r1.Ot() ? i = r1 : "memory" === n ? i = rZ : "cookie" === n && rj.Ot() ? (i = rj,
                        s = !0) : t.Ot() ? (i = t,
                            r = !0,
                            s = !0) : rj.Ot() ? (i = rj,
                                s = !0) : i = rZ,
                this.eu = r,
                this.iu = s,
                i
        }
        bu(e) {
            return `${this.fu}__${e}`
        }
        gu(e) {
            return this.eu && !!e.split_storage
        }
        properties() {
            let e = {};
            return rw(this.props, (t, i) => {
                let s = nV(i);
                if (!s || "event" === s.exposure) {
                    var r;
                    if (null == s || null == (r = s.shouldSkipFromEventProperties) ? void 0 : r.call(s, t))
                        return;
                    e[i] = t
                }
            }
            ),
                e
        }
        load(e = !1) {
            if (this.pi && !e)
                return;
            let t = this.Nr.cookieWinsOnConflict && "localstorage+cookie" === this.Nr.persistence.toLowerCase()
                , i = t ? rH.Ft(this.fu) : null
                , s = {};
            if (t)
                try {
                    s = rG(rj.Ft(this.fu)),
                        rw(s, (e, t) => {
                            (Y(e) || Q(e) || "" === e) && delete s[t]
                        }
                        )
                } catch (e) { }
            let r = this.Ha.Ft(this.fu);
            if (r && (this.props = rE({}, r)),
                this.nu && this.Zu(),
                t && r) {
                var n, o;
                let e = null == i ? void 0 : i[sA]
                    , t = null != (n = null == i ? void 0 : i.$user_state) ? n : rd
                    , a = r[sA]
                    , l = null != (o = r.$user_state) ? o : rd;
                if (a !== e || l !== t) {
                    this.su = !0,
                        this.pi || r1.$t(oa(this.fu), !0);
                    let i = rE({}, this.props);
                    rB.forEach(e => delete i[e]),
                        "anonymous" !== l || "identified" !== t && "anonymous" !== s.$user_state && (Y(e) || a === e) || (ov(i, s),
                            delete i[sm]),
                        this.props = i;
                    let r = new Set;
                    rB.forEach(e => {
                        var t;
                        let i = null == (t = nV(e)) ? void 0 : t.storageGroup;
                        i && r.add(i)
                    }
                    ),
                        r.forEach(e => {
                            if (this.pi)
                                return;
                            let t = {};
                            rw(this.props, (i, s) => {
                                var r;
                                (null == (r = nV(s)) ? void 0 : r.storageGroup) === e && (t[s] = i)
                            }
                            ),
                                V(t) ? (rH.Dt(this.bu(e)),
                                    this.tu[e] = {}) : rH.$t(this.bu(e), t) && (this.tu[e] = {
                                        persisted: !0,
                                        fingerprint: this.Iu(t, e)
                                    })
                        }
                        )
                }
            }
            r1.Lt(oa(this.fu)) && (this.su = !0)
        }
        Zu() {
            for (let e of nq) {
                let t = rH.Ft(this.bu(e));
                if (t && !V(t)) {
                    let i = this.ku(e);
                    i.persisted = !0,
                        this.Ku(e) || (i.fingerprint = this.Iu(t, e)),
                        this.Yu(e, t) || rE(this.props, t)
                }
            }
        }
        Ku(e) {
            return Object.keys(this.props).some(t => {
                var i;
                return (null == (i = nV(t)) ? void 0 : i.storageGroup) === e
            }
            )
        }
        Yu(e, t) {
            let i = on[e];
            if (!i)
                return !1;
            let s = t[i]
                , r = this.props[i];
            return Z(s) && Z(r) && r > s
        }
        refreshKey(e) {
            this.Xu([e])
        }
        Xu(e) {
            if (this.pi)
                return;
            let t, i = !1, s = () => (i || (t = this.Ha.Ft(this.fu),
                i = !0),
                t);
            e.forEach(e => {
                var t;
                if (this.cu.has(e))
                    return;
                let i = this.nu ? null == (t = nV(e)) ? void 0 : t.storageGroup : void 0
                    , r = i ? rH.Ft(this.bu(i)) : s();
                if (r && e in r)
                    this.Eu(e, r[e], !1);
                else {
                    if (i) {
                        let t = s();
                        if (t && e in t)
                            return void this.Eu(e, t[e], !1)
                    }
                    this.Au(e, !1)
                }
            }
            )
        }
        refreshMetaIdentifiers() {
            this.pi || (this.tc() ? this.ec() : this.Xu(od))
        }
        ec() {
            let e = this.nc();
            (Y(e) || e !== this.sc) && (this.Xu(od),
                this.rc(e))
        }
        rc(e = this.nc()) {
            this.sc = 0 === this.cu.size ? e : void 0
        }
        refreshMetaIdentifiersBeforeCapture() {
            this.pi || this.ru || (this.tc() || this.Pu(),
                this.ec())
        }
        tc() {
            return this.Ha === rj || this.Ha === r1 || this.Ha === rZ
        }
        nc() {
            let e = this.Ha.Lt(this.fu);
            return J(e) ? e : void 0
        }
        save() {
            if (this.pi)
                return;
            let e = this.qu();
            e > 0 ? Y(this.Gu) && (this.Gu = setTimeout(() => {
                this.Gu = void 0,
                    this.Qu()
            }
                , e)) : this.Qu()
        }
        flush() {
            Y(this.Gu) || (clearTimeout(this.Gu),
                this.Gu = void 0,
                this.Qu())
        }
        Qu(e = !1) {
            if (this.pi || this.ru && !e)
                return;
            e || (this.syncCookieProperties(),
                this.tc() && this.refreshMetaIdentifiers());
            let t = !e && !this.lu;
            t || (this.uu = !1);
            let i = !!t && this.Du();
            if (this.uu)
                return void (this.Nr.debug && sr.warn("skipping persistence write because storage belongs to a different distinct ID"));
            if (e || this.Pu(),
                this.nu)
                return this.oc(),
                    void (i && this.hu.forEach(e => e()));
            let s = this.lc(this.Ha, this.fu, this.props, ou);
            "written" === s && (this.Bu(this.props),
                this.Fu(this.props)),
                "failed" !== s && (this.ou.clear(),
                    this.au = !1,
                    this.cu.clear()),
                "written" === s && this.rc(),
                i && this.hu.forEach(e => e())
        }
        oc() {
            let { main: e, groups: t } = this.Cu()
                , i = this.lc(this.Ha, this.fu, e, ou);
            for (let r of ("written" === i && (this.Bu(e),
                this.Fu(e)),
                "failed" !== i && (this.au = !1,
                    this.cu.clear(),
                    oh.forEach(e => {
                        var t;
                        (null == (t = nV(e)) ? void 0 : t.storageGroup) || this.ou.delete(e)
                    }
                    )),
                "written" === i && this.rc(),
                nq)) {
                var s;
                let e = t[r];
                if (V(e) && !(null == (s = this.tu[r]) ? void 0 : s.persisted)) {
                    oh.forEach(e => {
                        var t;
                        (null == (t = nV(e)) ? void 0 : t.storageGroup) === r && this.ou.delete(e)
                    }
                    );
                    continue
                }
                let i = this.lc(rH, this.bu(r), e, r);
                "failed" !== i && oh.forEach(e => {
                    let t = nV(e);
                    (null == t ? void 0 : t.storageGroup) !== r || "written" !== i && t.volatile || this.ou.delete(e)
                }
                )
            }
        }
        Cu() {
            let e = {}
                , t = {
                    flags: {},
                    surveys: {}
                };
            return rw(this.props, (i, s) => {
                var r;
                let n = null == (r = nV(s)) ? void 0 : r.storageGroup;
                n ? t[n][s] = i : e[s] = i
            }
            ),
            {
                main: e,
                groups: t
            }
        }
        Iu(e, t) {
            if (t === ou)
                return JSON.stringify(e) + "|" + this.ac + "|" + this.uc + "|" + this.cc;
            let i = {};
            return rw(e, (e, t) => {
                var s;
                i[t] = (null == (s = nV(t)) ? void 0 : s.volatile) ? "__volatile__" : e
            }
            ),
                JSON.stringify(i)
        }
        lc(e, t, i, s) {
            let r, n = this.ku(s);
            if (s !== ou && !n.dirty && !Y(n.fingerprint))
                return "skipped";
            try {
                if ((r = this.Iu(i, s)) === n.fingerprint)
                    return n.dirty = !1,
                        "skipped"
            } catch (e) {
                r = void 0
            }
            return e.$t(t, i, this.ac, this.uc, this.cc, this.Nr.debug) ? (n.dirty = !1,
                s !== ou && (n.persisted = !0),
                Y(r) || (n.fingerprint = r),
                this.eu && (n.storageValue = rH.Lt(t)),
                "written") : (this.Nr.debug && sr.warn(`failed to persist storage entry "${t}"; will retry on next save`),
                    "failed")
        }
        remove({ keepGroupEntries: e = !1 } = {}) {
            if (this.Nu(),
                Y(this.Gu) || (clearTimeout(this.Gu),
                    this.Gu = void 0),
                this.Ha.Dt(this.fu, !1),
                this.Ha.Dt(this.fu, !0),
                !e && this.du)
                for (let e of nq)
                    rH.Dt(this.bu(e));
            e ? delete this.tu[ou] : this.tu = {},
                this.zu = void 0,
                this.Hu = void 0,
                this.Ou = void 0
        }
        clear() {
            this.remove(),
                this.props = {}
        }
        register_once(e, t, i) {
            if (G(e)) {
                this.syncCookieProperties(),
                    Y(t) && (t = "None"),
                    this.ac = Y(i) ? this.hc : i;
                let s = !1;
                if (rw(e, (e, i) => {
                    this.props.hasOwnProperty(i) && this.props[i] !== t || (this.Eu(i, e),
                        s = !0)
                }
                ),
                    s)
                    return this.save(),
                        !0
            }
            return !1
        }
        register(e, t) {
            if (G(e)) {
                this.syncCookieProperties(),
                    this.ac = Y(t) ? this.hc : t;
                let i = !1;
                if (rw(e, (t, s) => {
                    e.hasOwnProperty(s) && (this.props[s] !== t || G(t) || q(t)) && (this.Eu(s, t),
                        i = !0)
                }
                ),
                    i)
                    return this.save(),
                        !0
            }
            return !1
        }
        unregister(e) {
            this.syncCookieProperties();
            let t = !1;
            for (let i of "string" == typeof e ? [e] : e)
                i in this.props && (this.Au(i),
                    t = !0);
            t && this.save()
        }
        update_campaign_params() {
            let e = null == E ? void 0 : E.URL;
            if (e === this.vu)
                return;
            let t = n8(this.Nr.custom_campaign_params, this.Nr.mask_personal_data_properties, this.Nr.custom_personal_data_properties)
                , i = !V(rk(t));
            return i && this.register(t),
                this.vu = e,
                i ? t : void 0
        }
        update_search_keyword() {
            let e;
            this.register((e = null == E ? void 0 : E.referrer) ? n7(e) : {})
        }
        update_referrer_info() {
            var e;
            this.register_once({
                $referrer: oi(),
                $referring_domain: (null == E ? void 0 : E.referrer) && (null == (e = nJ(E.referrer)) ? void 0 : e.host) || ot
            }, void 0)
        }
        set_initial_person_info() {
            if (this.props.$initial_campaign_params || this.props.$initial_referrer_info)
                return;
            let e = os(this.Nr.mask_personal_data_properties, this.Nr.custom_personal_data_properties, this.Nr.disable_capture_url_hashes);
            this.register_once({
                [s8]: this.iu ? {
                    r: ol(e.r),
                    u: e.u ? ol(e.u) : void 0
                } : e
            }, void 0)
        }
        get_initial_props() {
            let e = {};
            rw([s6, s4], t => {
                let i = this.props[t];
                i && rw(i, function (t, i) {
                    e["$initial_" + z(i)] = t
                })
            }
            );
            let t = this.props[s8];
            return t && rE(e, function (e, t = !1) {
                let i = or(e, t)
                    , s = {};
                return rw(i, function (e, t) {
                    s[`$initial_${z(t)}`] = e
                }),
                    s
            }(t, this.Nr.disable_capture_url_hashes)),
                e
        }
        safe_merge(e) {
            return rw(this.props, function (t, i) {
                i in e || (e[i] = t)
            }),
                e
        }
        update_config(e, t, i) {
            let s = e.persistence !== t.persistence
                , r = !((e, t) => {
                    if (e.length !== t.length)
                        return !1;
                    let i = [...e].sort()
                        , s = [...t].sort();
                    return i.every((e, t) => e === s[t])
                }
                )(e.cookie_persisted_properties || [], t.cookie_persisted_properties || [])
                , n = s || r
                , o = e.cookieWinsOnConflict !== t.cookieWinsOnConflict
                , a = e.disable_persistence || !!i
                , l = !!this.pi && !a;
            a || this.Uu(t, l),
                this.Nr = e,
                !a && (s || r || o) && (this.zu = void 0,
                    this.Hu = void 0,
                    this.Ou = void 0,
                    this.Uu(tk(tk({}, e), {}, {
                        cookie_persisted_properties: t.cookie_persisted_properties
                    }), l));
            let u = n || o ? this.pu(e) : this.Ha;
            this.dc();
            let h = this.gu(e)
                , c = n || h !== this.nu
                , d = !a && (c || e.cross_subdomain_cookie !== this.uc || e.secure_cookie !== this.cc) && this.Wu(l);
            this.lu = c;
            try {
                if (this.hc = this.ac = e.cookie_expiration,
                    this.set_disabled(a),
                    this.set_cross_subdomain(e.cross_subdomain_cookie),
                    this.set_secure(e.secure_cookie),
                    c) {
                    let e = this.props;
                    this.clear(),
                        this.Ha = u,
                        this.nu = h,
                        this.props = e,
                        this.save()
                } else
                    o && (this.Ha = u,
                        a || (delete this.tu[ou],
                            this.Qu()))
            } finally {
                this.lu = !1,
                    d && this.Ju()
            }
        }
        dc() {
            let e = this.props[s8];
            if (!this.iu || !G(e) || "string" != typeof e.r)
                return;
            let t = ol(e.r)
                , i = "string" == typeof e.u ? ol(e.u) : e.u;
            t === e.r && i === e.u || this.Eu(s8, tk(tk({}, e), {}, {
                r: t,
                u: i
            }))
        }
        set_disabled(e) {
            this.pi = e,
                this.pi ? this.remove() : this.save()
        }
        set_cross_subdomain(e) {
            e !== this.uc && (this.uc = e,
                this.remove({
                    keepGroupEntries: !0
                }),
                this.save())
        }
        set_secure(e) {
            e !== this.cc && (this.cc = e,
                this.remove({
                    keepGroupEntries: !0
                }),
                this.save())
        }
        set_event_timer(e, t) {
            let i = this.props.__timers || {};
            i[e] = t,
                this.Eu(sU, i),
                this.save()
        }
        remove_event_timer(e) {
            let t = this.props.__timers || {}
                , i = t[e];
            return Y(i) || (delete t[e],
                this.Eu(sU, t),
                this.save()),
                i
        }
        get_property(e) {
            return this.props[e]
        }
        set_property(e, t) {
            this.Eu(e, t),
                this.save()
        }
        Eu(e, t, i = !0) {
            var s;
            let r = this.props[e];
            this.props[e] = t,
                i && ("distinct_id" !== e && "$user_state" !== e || r === t || (this.au = !0),
                    op(e) && !of(r, t) && this.cu.add(e),
                    this.ju(e, r, t),
                    (null == (s = nV(e)) ? void 0 : s.volatile) || this.Lu(e))
        }
        Au(e, t = !0) {
            delete this.props[e],
                t && (oc(e) && this.wu(e, !0),
                    op(e) && this.cu.add(e),
                    this.Lu(e))
        }
        Lu(e) {
            var t;
            let i = null == (t = nV(e)) ? void 0 : t.storageGroup;
            i && (this.ku(i).dirty = !0)
        }
        ku(e) {
            return this.tu[e] || (this.tu[e] = {})
        }
    }
        ;
    let om = {
        GZipJS: "gzip-js",
        Base64: "base64"
    }
        , oy = {
            Activation: "events",
            Cancellation: "cancelEvents"
        }
        , ob = {
            Popover: "popover",
            API: "api",
            Widget: "widget",
            ExternalSurvey: "external_survey"
        }
        , ow = {
            SHOWN: "survey shown",
            DISMISSED: "survey dismissed",
            SENT: "survey sent",
            ABANDONED: "survey abandoned"
        }
        , oE = {
            SURVEY_ID: "$survey_id",
            SURVEY_NAME: "$survey_name",
            SURVEY_RESPONSE: "$survey_response",
            SURVEY_ITERATION: "$survey_iteration",
            SURVEY_ITERATION_START_DATE: "$survey_iteration_start_date",
            SURVEY_PARTIALLY_COMPLETED: "$survey_partially_completed",
            SURVEY_SUBMISSION_ID: "$survey_submission_id",
            SURVEY_QUESTIONS: "$survey_questions",
            SURVEY_COMPLETED: "$survey_completed",
            PRODUCT_TOUR_ID: "$product_tour_id",
            SURVEY_LAST_SEEN_DATE: "$survey_last_seen_date",
            SURVEY_LANGUAGE: "$survey_language"
        }
        , ox = {
            Popover: "popover",
            Inline: "inline"
        };
    function oS(e) {
        let t = !0;
        return {
            dispose() {
                if (t) {
                    t = !1;
                    let i = e();
                    i && W(i.then) && i.then(void 0, () => { }
                    )
                }
            }
        }
    }
    let ok = {
        SHOWN: "product tour shown",
        DISMISSED: "product tour dismissed",
        COMPLETED: "product tour completed",
        STEP_SHOWN: "product tour step shown",
        STEP_COMPLETED: "product tour step completed",
        BUTTON_CLICKED: "product tour button clicked",
        STEP_SELECTOR_FAILED: "product tour step selector failed",
        BANNER_CONTAINER_SELECTOR_FAILED: "product tour banner container selector failed",
        BANNER_ACTION_CLICKED: "product tour banner action clicked"
    }
        , o$ = {
            TOUR_ID: "$product_tour_id",
            TOUR_NAME: "$product_tour_name",
            TOUR_ITERATION: "$product_tour_iteration",
            TOUR_RENDER_REASON: "$product_tour_render_reason",
            TOUR_STEP_ID: "$product_tour_step_id",
            TOUR_STEP_ORDER: "$product_tour_step_order",
            TOUR_STEP_TYPE: "$product_tour_step_type",
            TOUR_DISMISS_REASON: "$product_tour_dismiss_reason",
            TOUR_BUTTON_TEXT: "$product_tour_button_text",
            TOUR_BUTTON_ACTION: "$product_tour_button_action",
            TOUR_BUTTON_LINK: "$product_tour_button_link",
            TOUR_BUTTON_TOUR_ID: "$product_tour_button_tour_id",
            TOUR_STEPS_COUNT: "$product_tour_steps_count",
            TOUR_STEP_SELECTOR: "$product_tour_step_selector",
            TOUR_STEP_SELECTOR_FOUND: "$product_tour_step_selector_found",
            TOUR_STEP_ELEMENT_TAG: "$product_tour_step_element_tag",
            TOUR_STEP_ELEMENT_ID: "$product_tour_step_element_id",
            TOUR_STEP_ELEMENT_CLASSES: "$product_tour_step_element_classes",
            TOUR_STEP_ELEMENT_TEXT: "$product_tour_step_element_text",
            TOUR_ERROR: "$product_tour_error",
            TOUR_MATCHES_COUNT: "$product_tour_matches_count",
            TOUR_FAILURE_PHASE: "$product_tour_failure_phase",
            TOUR_WAITED_FOR_ELEMENT: "$product_tour_waited_for_element",
            TOUR_WAIT_DURATION_MS: "$product_tour_wait_duration_ms",
            TOUR_BANNER_SELECTOR: "$product_tour_banner_selector",
            TOUR_LINKED_SURVEY_ID: "$product_tour_linked_survey_id",
            USE_MANUAL_SELECTOR: "$use_manual_selector",
            INFERENCE_DATA_PRESENT: "$inference_data_present",
            TOUR_LAST_SEEN_DATE: "$product_tour_last_seen_date",
            TOUR_TYPE: "$product_tour_type"
        }
        , oT = sr.createLogger("[RateLimiter]", void 0);
    var oP = class {
        constructor(e) {
            this.serverLimits = {},
                this.lastEventRateLimited = !1,
                this.checkForLimiting = e => {
                    let t = e.text;
                    if (t && t.length)
                        try {
                            (JSON.parse(t).quota_limited || []).forEach(e => {
                                oT.info(`${e || "events"} is quota limited.`),
                                    this.serverLimits[e] = (new Date).getTime() + 6e4
                            }
                            )
                        } catch (e) {
                            return void oT.warn(`could not rate limit - continuing. Error: "${null == e ? void 0 : e.message}"`, {
                                text: t
                            })
                        }
                }
                ,
                this.instance = e,
                this.lastEventRateLimited = this.clientRateLimitContext(!0).isRateLimited
        }
        get captureEventsPerSecond() {
            var e;
            return (null == (e = this.instance.config.rate_limiting) ? void 0 : e.events_per_second) || 10
        }
        get captureEventsBurstLimit() {
            var e;
            return Math.max((null == (e = this.instance.config.rate_limiting) ? void 0 : e.events_burst_limit) || 10 * this.captureEventsPerSecond, this.captureEventsPerSecond)
        }
        get isClientRateLimited() {
            return 1 > this.vc().tokens
        }
        clientRateLimitContext(e = !1) {
            var t;
            let i = this.vc()
                , s = 1 > i.tokens;
            if (s || e || (i.tokens = Math.max(0, i.tokens - 1)),
                s && !e) {
                let e = (Z(i.dropped) ? i.dropped : 0) + 1;
                i.dropped = e,
                    !this.lastEventRateLimited && this.fc(e) && (i.dropped = 0)
            }
            return this.lastEventRateLimited = s,
                null == (t = this.instance.persistence) || t.set_property("$capture_rate_limit", i),
            {
                isRateLimited: s,
                remainingTokens: i.tokens
            }
        }
        vc() {
            var e;
            let { captureEventsBurstLimit: t, captureEventsPerSecond: i } = this
                , s = (new Date).getTime()
                , r = null == (e = this.instance.persistence) ? void 0 : e.get_property(s5)
                , n = r ? tk({}, r) : {
                    tokens: t,
                    last: s
                };
            return n.tokens += Math.max(0, s - n.last) / 1e3 * i,
                n.last = Math.max(n.last, s),
                n.tokens > t && (n.tokens = t),
                n
        }
        gc(e) {
            let t = this.instance.config.property_denylist;
            return !q(t) || !t.includes(e)
        }
        mc() {
            var e;
            if (this.gc("$current_url") && this.gc("$pathname") && (null == x ? void 0 : x.pathname))
                return `${null != (e = x.origin) ? e : ""}${x.pathname}`
        }
        fc(e) {
            var t, i;
            let { captureEventsBurstLimit: s, captureEventsPerSecond: r } = this
                , n = this.mc()
                , o = this.gc("$session_id") ? null == (t = (i = this.instance).get_session_id) ? void 0 : t.call(i) : void 0
                , a = [`${e} event(s) dropped since the last warning`, n ? `triggered on ${n}` : void 0, o ? `session ${o}` : void 0].filter(Boolean).join(", ");
            return !!this.instance.capture("$$client_ingestion_warning", {
                $$client_ingestion_warning_message: `posthog-js client rate limited: ${a}. Config is set to ${r} events per second and ${s} events burst limit.`
            }, {
                skip_client_rate_limiting: !0
            })
        }
        isServerRateLimited(e) {
            let t = this.serverLimits[e || "events"] || !1;
            return !1 !== t && (new Date).getTime() < t
        }
    }
        ;
    let oR = sr.createLogger("[RemoteConfig]", void 0);
    var oO = class {
        constructor(e) {
            this._instance = e
        }
        get remoteConfig() {
            var e;
            return null == (e = O._POSTHOG_REMOTE_CONFIG) || null == (e = e[this._instance.config.token]) ? void 0 : e.config
        }
        yc(e) {
            var t, i, s;
            (null == (t = O.__PosthogExtensions__) ? void 0 : t.loadExternalDependency) ? null == (i = O.__PosthogExtensions__) || null == (s = i.loadExternalDependency) || s.call(i, this._instance, "remote-config", () => e(this.remoteConfig)) : e()
        }
        bc(e) {
            this._instance._send_request({
                method: "GET",
                url: this._instance.requestRouter.endpointFor("assets", `/array/${this._instance.config.token}/config`),
                callback: e
            })
        }
        load() {
            try {
                if (this.remoteConfig)
                    return oR.info("Using preloaded remote config", this.remoteConfig),
                        void this._c(this.remoteConfig);
                if (this._instance.wc())
                    return void oR.warn("Remote config is disabled. Falling back to local config.");
                this.yc(e => {
                    e ? this._c(e) : (oR.info("No config found after loading remote JS config. Falling back to JSON."),
                        this.bc(e => {
                            this._c(e.json, e)
                        }
                        ))
                }
                )
            } catch (e) {
                oR.error("Error loading remote config", e),
                    this._c()
            }
        }
        _c(e, t) {
            !e && t && (0 === t.statusCode ? t.error || oR.warn("Failed to fetch remote config from PostHog.") : oR.error("Failed to fetch remote config from PostHog."));
            try {
                this._instance._c(e ? {
                    ok: !0,
                    config: e
                } : {
                    ok: !1
                })
            } catch (e) {
                oR.error("Error applying remote config", e)
            }
            if (!1 !== (null == e ? void 0 : e.hasFeatureFlags) && !this._instance.config.advanced_disable_feature_flags_on_first_load)
                try {
                    var i;
                    null == (i = this._instance.featureFlags) || i.ensureFlagsLoaded()
                } catch (e) {
                    oR.error("Error loading feature flags", e)
                }
        }
    }
        , oC = Uint8Array
        , oI = Uint16Array
        , oA = Uint32Array
        , oM = new oC([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 0, 0, 0])
        , oF = new oC([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13, 0, 0])
        , oN = new oC([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15])
        , oL = function (e, t) {
            for (var i = new oI(31), s = 0; 31 > s; ++s)
                i[s] = t += 1 << e[s - 1];
            var r = new oA(i[30]);
            for (s = 1; 30 > s; ++s)
                for (var n = i[s]; i[s + 1] > n; ++n)
                    r[n] = n - i[s] << 5 | s;
            return [i, r]
        }
        , oD = oL(oM, 2)
        , oz = oD[1];
    oD[0][28] = 258,
        oz[258] = 28;
    for (var oj = oL(oF, 0)[1], oU = new oI(32768), oH = 0; 32768 > oH; ++oH) {
        var oB = (43690 & oH) >>> 1 | (21845 & oH) << 1;
        oU[oH] = ((65280 & (oB = (61680 & (oB = (52428 & oB) >>> 2 | (13107 & oB) << 2)) >>> 4 | (3855 & oB) << 4)) >>> 8 | (255 & oB) << 8) >>> 1
    }
    var oq = function (e, t, i) {
        for (var s = e.length, r = 0, n = new oI(t); s > r; ++r)
            ++n[e[r] - 1];
        var o, a = new oI(t);
        for (r = 0; t > r; ++r)
            a[r] = a[r - 1] + n[r - 1] << 1;
        if (i) {
            o = new oI(1 << t);
            var l = 15 - t;
            for (r = 0; s > r; ++r)
                if (e[r])
                    for (var u = r << 4 | e[r], h = t - e[r], c = a[e[r] - 1]++ << h, d = c | (1 << h) - 1; d >= c; ++c)
                        o[oU[c] >>> l] = u
        } else
            for (o = new oI(s),
                r = 0; s > r; ++r)
                o[r] = oU[a[e[r] - 1]++] >>> 15 - e[r];
        return o
    }
        , oW = new oC(288);
    for (oH = 0; 144 > oH; ++oH)
        oW[oH] = 8;
    for (oH = 144; 256 > oH; ++oH)
        oW[oH] = 9;
    for (oH = 256; 280 > oH; ++oH)
        oW[oH] = 7;
    for (oH = 280; 288 > oH; ++oH)
        oW[oH] = 8;
    var oG = new oC(32);
    for (oH = 0; 32 > oH; ++oH)
        oG[oH] = 5;
    var oV = oq(oW, 9, 0)
        , oY = oq(oG, 5, 0)
        , oJ = function (e) {
            return (e / 8 | 0) + (7 & e && 1)
        }
        , oK = function (e, t, i) {
            (null == t || 0 > t) && (t = 0),
                (null == i || i > e.length) && (i = e.length);
            var s = new (e instanceof oI ? oI : e instanceof oA ? oA : oC)(i - t);
            return s.set(e.subarray(t, i)),
                s
        }
        , oQ = function (e, t, i) {
            var s = t / 8 | 0;
            e[s] |= i <<= 7 & t,
                e[s + 1] |= i >>> 8
        }
        , oX = function (e, t, i) {
            var s = t / 8 | 0;
            e[s] |= i <<= 7 & t,
                e[s + 1] |= i >>> 8,
                e[s + 2] |= i >>> 16
        }
        , oZ = function (e, t) {
            for (var i = [], s = 0; e.length > s; ++s)
                e[s] && i.push({
                    s: s,
                    f: e[s]
                });
            var r = i.length
                , n = i.slice();
            if (!r)
                return [new oC(0), 0];
            if (1 == r) {
                var o = new oC(i[0].s + 1);
                return o[i[0].s] = 1,
                    [o, 1]
            }
            i.sort(function (e, t) {
                return e.f - t.f
            }),
                i.push({
                    s: -1,
                    f: 25001
                });
            var a = i[0]
                , l = i[1]
                , u = 0
                , h = 1
                , c = 2;
            for (i[0] = {
                s: -1,
                f: a.f + l.f,
                l: a,
                r: l
            }; h != r - 1;)
                a = i[i[c].f > i[u].f ? u++ : c++],
                    l = i[u != h && i[c].f > i[u].f ? u++ : c++],
                    i[h++] = {
                        s: -1,
                        f: a.f + l.f,
                        l: a,
                        r: l
                    };
            var d = n[0].s;
            for (s = 1; r > s; ++s)
                n[s].s > d && (d = n[s].s);
            var p = new oI(d + 1)
                , f = o0(i[h - 1], p, 0);
            if (f > t) {
                s = 0;
                var g = 0
                    , v = f - t
                    , _ = 1 << v;
                for (n.sort(function (e, t) {
                    return p[t.s] - p[e.s] || e.f - t.f
                }); r > s; ++s) {
                    var m = n[s].s;
                    if (t >= p[m])
                        break;
                    g += _ - (1 << f - p[m]),
                        p[m] = t
                }
                for (g >>>= v; g > 0;) {
                    var y = n[s].s;
                    t > p[y] ? g -= 1 << t - p[y]++ - 1 : ++s
                }
                for (; s >= 0 && g; --s) {
                    var b = n[s].s;
                    p[b] == t && (--p[b],
                        ++g)
                }
                f = t
            }
            return [new oC(p), f]
        }
        , o0 = function (e, t, i) {
            return -1 == e.s ? Math.max(o0(e.l, t, i + 1), o0(e.r, t, i + 1)) : t[e.s] = i
        }
        , o1 = function (e) {
            for (var t = e.length; t && !e[--t];)
                ;
            for (var i = new oI(++t), s = 0, r = e[0], n = 1, o = function (e) {
                i[s++] = e
            }, a = 1; t >= a; ++a)
                if (e[a] == r && a != t)
                    ++n;
                else {
                    if (!r && n > 2) {
                        for (; n > 138; n -= 138)
                            o(32754);
                        n > 2 && (o(n > 10 ? n - 11 << 5 | 28690 : n - 3 << 5 | 12305),
                            n = 0)
                    } else if (n > 3) {
                        for (o(r),
                            --n; n > 6; n -= 6)
                            o(8304);
                        n > 2 && (o(n - 3 << 5 | 8208),
                            n = 0)
                    }
                    for (; n--;)
                        o(r);
                    n = 1,
                        r = e[a]
                }
            return [i.subarray(0, s), t]
        }
        , o2 = function (e, t) {
            for (var i = 0, s = 0; t.length > s; ++s)
                i += e[s] * t[s];
            return i
        }
        , o3 = function (e, t, i) {
            var s = i.length
                , r = oJ(t + 2);
            e[r] = 255 & s,
                e[r + 1] = s >>> 8,
                e[r + 2] = 255 ^ e[r],
                e[r + 3] = 255 ^ e[r + 1];
            for (var n = 0; s > n; ++n)
                e[r + n + 4] = i[n];
            return 8 * (r + 4 + s)
        }
        , o5 = function (e, t, i, s, r, n, o, a, l, u, h) {
            oQ(t, h++, i),
                ++r[256];
            for (var c = oZ(r, 15), d = c[0], p = c[1], f = oZ(n, 15), g = f[0], v = f[1], _ = o1(d), m = _[0], y = _[1], b = o1(g), w = b[0], E = b[1], x = new oI(19), S = 0; m.length > S; ++S)
                x[31 & m[S]]++;
            for (S = 0; w.length > S; ++S)
                x[31 & w[S]]++;
            for (var k = oZ(x, 7), $ = k[0], T = k[1], P = 19; P > 4 && !$[oN[P - 1]]; --P)
                ;
            var R, O, C, I, A = u + 5 << 3, M = o2(r, oW) + o2(n, oG) + o, F = o2(r, d) + o2(n, g) + o + 14 + 3 * P + o2(x, $) + (2 * x[16] + 3 * x[17] + 7 * x[18]);
            if (M >= A && F >= A)
                return o3(t, h, e.subarray(l, l + u));
            if (oQ(t, h, 1 + (M > F)),
                h += 2,
                M > F) {
                R = oq(d, p, 0),
                    O = d,
                    C = oq(g, v, 0),
                    I = g;
                var N = oq($, T, 0);
                for (oQ(t, h, y - 257),
                    oQ(t, h + 5, E - 1),
                    oQ(t, h + 10, P - 4),
                    h += 14,
                    S = 0; P > S; ++S)
                    oQ(t, h + 3 * S, $[oN[S]]);
                h += 3 * P;
                for (var L = [m, w], D = 0; 2 > D; ++D) {
                    var z = L[D];
                    for (S = 0; z.length > S; ++S)
                        oQ(t, h, N[j = 31 & z[S]]),
                            h += $[j],
                            j > 15 && (oQ(t, h, z[S] >>> 5 & 127),
                                h += z[S] >>> 12)
                }
            } else
                R = oV,
                    O = oW,
                    C = oY,
                    I = oG;
            for (S = 0; a > S; ++S)
                if (s[S] > 255) {
                    oX(t, h, R[257 + (j = s[S] >>> 18 & 31)]),
                        h += O[j + 257],
                        j > 7 && (oQ(t, h, s[S] >>> 23 & 31),
                            h += oM[j]);
                    var j, U = 31 & s[S];
                    oX(t, h, C[U]),
                        h += I[U],
                        U > 3 && (oX(t, h, s[S] >>> 5 & 8191),
                            h += oF[U])
                } else
                    oX(t, h, R[s[S]]),
                        h += O[s[S]];
            return oX(t, h, R[256]),
                h + O[256]
        }
        , o4 = new oA([65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560, 2117632])
        , o6 = new oC(0)
        , o8 = function () {
            for (var e = new oA(256), t = 0; 256 > t; ++t) {
                for (var i = t, s = 9; --s;)
                    i = (1 & i && 0xedb88320) ^ i >>> 1;
                e[t] = i
            }
            return e
        }()
        , o9 = function (e, t, i) {
            for (; i; ++t)
                e[t] = i,
                    i >>>= 8
        };
    let o7 = !!k || !!S
        , ae = new WeakMap
        , at = "text/plain"
        , ai = 0
        , as = !1
        , ar = (e, t) => {
            let [i, s] = e.split("#")
                , [r, n] = i.split("?");
            if (!n)
                return e;
            let o = n.split("&").filter(e => e.split("=")[0] !== t).join("&");
            return `${r}${o ? `?${o}` : ""}${s ? `#${s}` : ""}`
        }
        , an = (e, t, i = !0) => {
            var s;
            let [r, n] = e.split("?")
                , o = tk({}, t)
                , a = null != (s = null == n ? void 0 : n.split("&").map(e => {
                    var t;
                    let [s, r] = e.split("=")
                        , n = i && null != (t = o[s]) ? t : r;
                    return delete o[s],
                        `${s}=${n}`
                }
                )) ? s : []
                , l = function (e, t = "&") {
                    let i, s, r = [];
                    return rw(e, function (e, t) {
                        Y(e) || Y(t) || "undefined" === t || (i = encodeURIComponent(e instanceof File ? e.name : e.toString()),
                            s = encodeURIComponent(t),
                            r[r.length] = s + "=" + i)
                    }),
                        r.join(t)
                }(o);
            return l && a.push(l),
                a.length > 0 ? `${r}?${a.join("&")}` : r
        }
        , ao = e => {
            var t, i, s, r, n, o, a, l, u, h;
            if (e.dr)
                return e.dr;
            let { data: c, compression: d } = e;
            if (!c)
                return;
            if (d === om.GZipJS) {
                let e = (t = function (e) {
                    var t = e.length;
                    if ("u" > typeof TextEncoder)
                        return (new TextEncoder).encode(e);
                    for (var i = new oC(e.length + (e.length >>> 1)), s = 0, r = function (e) {
                        i[s++] = e
                    }, n = 0; t > n; ++n) {
                        if (s + 5 > i.length) {
                            var o = new oC(s + 8 + (t - n << 1));
                            o.set(i),
                                i = o
                        }
                        var a = e.charCodeAt(n);
                        128 > a ? r(a) : (2048 > a ? r(192 | a >>> 6) : (a > 55295 && 57344 > a ? (r(240 | (a = 65536 + (1047552 & a) | 1023 & e.charCodeAt(++n)) >>> 18),
                            r(128 | a >>> 12 & 63)) : r(224 | a >>> 12),
                            r(128 | a >>> 6 & 63)),
                            r(128 | 63 & a))
                    }
                    return oK(i, 0, s)
                }(nZ(c)),
                    i = {
                        mtime: 0
                    },
                    s = 0xffffffff,
                    r = {
                        p(e) {
                            for (var t = s, i = 0; e.length > i; ++i)
                                t = o8[255 & t ^ e[i]] ^ t >>> 8;
                            s = t
                        },
                        d: () => 0xffffffff ^ s
                    },
                    n = t.length,
                    r.p(t),
                    u = (o = 10 + (i.filename && i.filename.length + 1 || 0),
                        l = function (e, t, i, s, r) {
                            var n = e.length
                                , o = new oC(s + n + 5 * (1 + Math.floor(n / 7e3)) + 8)
                                , a = o.subarray(s, o.length - 8)
                                , l = 0;
                            if (!t || 8 > n)
                                for (var u = 0; n >= u; u += 65535) {
                                    var h = u + 65535;
                                    n > h ? l = o3(a, l, e.subarray(u, h)) : (a[u] = r,
                                        l = o3(a, l, e.subarray(u, n)))
                                }
                            else {
                                for (var c = o4[t - 1], d = c >>> 13, p = 8191 & c, f = (1 << i) - 1, g = new oI(32768), v = new oI(f + 1), _ = Math.ceil(i / 3), m = 2 * _, y = function (t) {
                                    return (e[t] ^ e[t + 1] << _ ^ e[t + 2] << m) & f
                                }, b = new oA(25e3), w = new oI(288), E = new oI(32), x = 0, S = 0, k = (u = 0,
                                    0), $ = 0, T = 0; n > u; ++u) {
                                    var P = y(u)
                                        , R = 32767 & u
                                        , O = v[P];
                                    if (g[R] = O,
                                        v[P] = R,
                                        u >= $) {
                                        var C = n - u;
                                        if ((x > 7e3 || k > 24576) && C > 423) {
                                            l = o5(e, a, 0, b, w, E, S, k, T, u - T, l),
                                                k = x = S = 0,
                                                T = u;
                                            for (var I = 0; 286 > I; ++I)
                                                w[I] = 0;
                                            for (I = 0; 30 > I; ++I)
                                                E[I] = 0
                                        }
                                        var A = 2
                                            , M = 0
                                            , F = p
                                            , N = R - O & 32767;
                                        if (C > 2 && P == y(u - N))
                                            for (var L = Math.min(d, C) - 1, D = Math.min(32767, u), z = Math.min(258, C); D >= N && --F && R != O;) {
                                                if (e[u + A] == e[u + A - N]) {
                                                    for (var j = 0; z > j && e[u + j] == e[u + j - N]; ++j)
                                                        ;
                                                    if (j > A) {
                                                        if (A = j,
                                                            M = N,
                                                            j > L)
                                                            break;
                                                        var U = Math.min(N, j - 2)
                                                            , H = 0;
                                                        for (I = 0; U > I; ++I) {
                                                            var B = u - N + I + 32768 & 32767
                                                                , q = B - g[B] + 32768 & 32767;
                                                            q > H && (H = q,
                                                                O = B)
                                                        }
                                                    }
                                                }
                                                N += (R = O) - (O = g[R]) + 32768 & 32767
                                            }
                                        if (M) {
                                            b[k++] = 0x10000000 | oz[A] << 18 | oj[M];
                                            var W = 31 & oz[A]
                                                , G = 31 & oj[M];
                                            S += oM[W] + oF[G],
                                                ++w[257 + W],
                                                ++E[G],
                                                $ = u + A,
                                                ++x
                                        } else
                                            b[k++] = e[u],
                                                ++w[e[u]]
                                    }
                                }
                                l = o5(e, a, r, b, w, E, S, k, T, u - T, l),
                                    r || (l = o3(a, l, o6))
                            }
                            return oK(o, 0, s + oJ(l) + 8)
                        }(t, null == i.level ? 6 : i.level, null == i.mem ? Math.ceil(1.5 * Math.max(8, Math.min(13, Math.log(t.length)))) : 12 + i.mem, o, !a)).length,
                    function (e, t) {
                        var i = t.filename;
                        if (e[0] = 31,
                            e[1] = 139,
                            e[2] = 8,
                            e[8] = 2 > t.level ? 4 : 2 * (9 == t.level),
                            e[9] = 3,
                            0 != t.mtime && o9(e, 4, Math.floor(new Date(t.mtime || Date.now()) / 1e3)),
                            i) {
                            e[3] = 8;
                            for (var s = 0; i.length >= s; ++s)
                                e[s + 10] = i.charCodeAt(s)
                        }
                    }(l, i),
                    o9(l, u - 8, r.d()),
                    o9(l, u - 4, n),
                    l);
                return {
                    contentType: at,
                    body: e.buffer.slice(e.byteOffset, e.byteOffset + e.byteLength),
                    estimatedSize: e.byteLength
                }
            }
            if (d === om.Base64) {
                let e, t = "data=" + encodeURIComponent("string" == typeof (e = (h = nZ(c)) ? btoa(encodeURIComponent(h).replace(/%([0-9A-F]{2})/g, (e, t) => String.fromCharCode(parseInt(t, 16)))) : h) ? e : nZ(e));
                return {
                    contentType: "application/x-www-form-urlencoded",
                    body: t,
                    estimatedSize: new Blob([t]).size
                }
            }
            let p = nZ(c);
            return {
                contentType: "application/json",
                body: p,
                estimatedSize: new Blob([p]).size
            }
        }
        , aa = e => {
            var t;
            let i, s = () => "sendBeacon" === e.transport ? {
                url: an(e.url, {
                    compression: om.Base64
                }),
                encodedBody: ao(tk(tk({}, e), {}, {
                    compression: om.Base64,
                    dr: void 0
                }))
            } : {
                url: ar(e.url, "compression"),
                encodedBody: ao(tk(tk({}, e), {}, {
                    compression: void 0,
                    dr: void 0
                }))
            };
            try {
                i = ao(e)
            } catch (t) {
                if (ii(e.compression, n0(e.url, "compression")))
                    return sr.error("Failed to gzip request body, sending uncompressed payload", t),
                        s();
                throw t
            }
            return !(i && ii(e.compression, n0(e.url, "compression"))) || ((t = i.body) instanceof ArrayBuffer ? it(new Uint8Array(t)) : ArrayBuffer.isView(t) && it(new Uint8Array(t.buffer, t.byteOffset, t.byteLength))) ? {
                url: e.url,
                encodedBody: i
            } : (as = !0,
                s())
        }
        , al = e => {
            try {
                return aa(e)
            } catch (i) {
                var t;
                return sr.error(i),
                    void (null == (t = e.callback) || t.call(e, {
                        statusCode: 0,
                        error: i
                    }))
            }
        }
        , au = (v = ed(function* (e) {
            let t = yield function (e) {
                return ia.apply(this, arguments)
            }(nZ(e.data), I.DEBUG, {
                rethrow: !0
            });
            if (!t)
                return e;
            let i = yield t.arrayBuffer();
            return tk(tk({}, e), {}, {
                dr: {
                    contentType: at,
                    body: i,
                    estimatedSize: i.byteLength
                }
            })
        }),
            function (e) {
                return v.apply(this, arguments)
            }
        )
        , ah = e => t_("AbortError", "PostHog request timed out" + (e ? ` after ${e}ms` : ""))
        , ac = /Failed to fetch|NetworkError|Load failed/i
        , ad = e => "TypeError" === (null == e ? void 0 : e.name) && ac.test((null == e ? void 0 : e.message) || "")
        , ap = e => {
            try {
                let t = function (e, t = Date.now(), i = 3e5) {
                    if ("string" != typeof e || !e)
                        return;
                    let s = e.trim()
                        , r = /^\d+\s*,/.test(s) ? s.slice(0, s.indexOf(",")).trim() : s;
                    if (/^\d+$/.test(r)) {
                        let e = 1e3 * Math.min(Number(r), i / 1e3);
                        return e > 0 ? e : void 0
                    }
                    if (!/^(Mon|Tue|Wed|Thu|Fri|Sat|Sun)[a-z]*[ ,]/.test(r))
                        return;
                    let n = /^\w{3} \w{3} /.test(r) ? r + " GMT" : r
                        , o = Date.parse(n) - t;
                    return Number.isFinite(o) && o > 0 ? Math.min(o, i) : void 0
                }(e());
                return Y(t) ? void 0 : Math.min(t, 3e4)
            } catch (e) {
                return
            }
        }
        , af = e => {
            let t = al(e);
            if (!t)
                return;
            let i = new k;
            ae.set(i, !0);
            let { url: s, encodedBody: r } = t;
            i.open(e.method || "GET", s, !0);
            let { contentType: n, body: o } = null != r ? r : {};
            rw(e.headers, function (e, t) {
                i.setRequestHeader(t, e)
            }),
                n && i.setRequestHeader("Content-Type", n),
                e.timeout && (i.timeout = e.timeout);
            let a = !1;
            i.ontimeout = () => {
                a = !0
            }
                ,
                i.onloadend = () => {
                    var t, s;
                    if (a) {
                        let t = ah(e.timeout);
                        return sr.warn(t),
                            void (null == (s = e.callback) || s.call(e, {
                                statusCode: 0,
                                error: t
                            }))
                    }
                    let r = {
                        statusCode: i.status,
                        text: i.responseText
                    };
                    if (200 === i.status)
                        try {
                            r.json = JSON.parse(i.responseText)
                        } catch (e) { }
                    null == (t = e.callback) || t.call(e, r, ap(() => i.getResponseHeader("Retry-After")))
                }
                ,
                i.send(o)
        }
        , ag = e => {
            let t = al(e);
            if (!t)
                return;
            let { url: i, encodedBody: s } = t
                , { contentType: r, body: n, estimatedSize: o } = null != s ? s : {}
                , a = new Headers;
            rw(e.headers, function (e, t) {
                a.append(t, e)
            }),
                r && a.append("Content-Type", r);
            let l = null
                , u = !1;
            if ($) {
                let t = new $;
                l = {
                    signal: t.signal,
                    timeout: setTimeout(() => {
                        u = !0;
                        try {
                            t.abort(ah(e.timeout))
                        } catch (e) {
                            c(e)
                        }
                    }
                        , e.timeout)
                }
            }
            let h = !1
                , c = t => {
                    var i;
                    h || (h = !0,
                        u && "AbortError" === (null == t ? void 0 : t.name) || ad(t) ? sr.warn(t) : sr.error(t),
                        null == (i = e.callback) || i.call(e, {
                            statusCode: 0,
                            error: t
                        }))
                }
                , d = 0
                , p = () => {
                    ai -= d,
                        d = 0,
                        l && clearTimeout(l.timeout)
                }
                ;
            try {
                let t = tk({
                    method: (null == e ? void 0 : e.method) || "GET",
                    headers: a,
                    referrerPolicy: "strict-origin",
                    body: n,
                    signal: null == l ? void 0 : l.signal
                }, e.fetchOptions)
                    , s = null != o ? o : Y(n) ? 0 : void 0;
                t.keepalive = "POST" === t.method && !e.qa && !1 !== t.keepalive && t.body === n && !Y(s) && s >= 0 && 52428.8 > ai + s,
                    t.keepalive && (d = s,
                        ai += d),
                    S(i, t).then(t => t.text().then(i => {
                        var s;
                        if (h)
                            return;
                        let r = {
                            statusCode: t.status,
                            text: i
                        };
                        if (200 === t.status)
                            try {
                                r.json = JSON.parse(i)
                            } catch (e) {
                                sr.error(e)
                            }
                        h = !0,
                            p(),
                            null == (s = e.callback) || s.call(e, r, ap(() => t.headers.get("Retry-After")))
                    }
                    )).catch(e => {
                        p(),
                            c(e)
                    }
                    ).finally(p)
            } catch (e) {
                p(),
                    c(e)
            }
        }
        , av = e => {
            try {
                var t;
                let { url: i, encodedBody: s } = aa(e)
                    , { contentType: r, body: n, estimatedSize: o } = null != s ? s : {};
                if (!n)
                    return;
                let a = n instanceof Blob ? n : new Blob([n], {
                    type: r
                });
                if (w.sendBeacon(i, a))
                    return;
                let l = q(e.data) ? e.data : null == (t = e.data) ? void 0 : t.batch;
                if (q(l) && l.length > 1 && (null != o ? o : 0) > 16384) {
                    let t = Math.ceil(l.length / 2)
                        , i = t => q(e.data) ? t : tk(tk({}, e.data), {}, {
                            batch: t
                        });
                    return av(tk(tk({}, e), {}, {
                        data: i(l.slice(0, t))
                    })),
                        void av(tk(tk({}, e), {}, {
                            data: i(l.slice(t))
                        }))
                }
                sr.warn(`Beacon of ~${null != o ? o : 0} bytes was rejected by the browser, falling back to ${S ? "fetch" : "XHR"}`),
                    S ? ag(tk(tk({}, e), {}, {
                        qa: !0
                    })) : af(e)
            } catch (e) {
                sr.warn("Beacon send failed", e)
            }
        }
        , a_ = (e, t, i, s) => {
            let r = "query" === s ? "POST" === t ? "sent_at" : "_" : void 0;
            return an(i === om.GZipJS ? ar(e, "compression") : e, tk(tk({}, r ? {
                [r]: Date.now().toString()
            } : {}), i === om.GZipJS ? {} : {
                compression: i
            }))
        }
        , am = (u = [],
            S && u.push({
                transport: "fetch",
                method: ag
            }),
            k && u.push({
                transport: "XHR",
                method: af
            }),
            (null == w ? void 0 : w.sendBeacon) && u.push({
                transport: "sendBeacon",
                method: av
            }),
            u)
        , ay = !o7 && -1 === (null == P ? void 0 : P.indexOf("MSIE")) && -1 === (null == P ? void 0 : P.indexOf("Mozilla"));
    function ab(e, t, i) {
        var s, r, n, o;
        i && (t = tk(tk({}, t), {}, {
            callback: e => i(e)
        })),
            e.__loaded ? ay ? e.__request_queue.push(t) : e.rateLimiter.isServerRateLimited(t.batchKey) ? t.fireCallbackOnDrop && (null == (n = t.callback) || n.call(t, {
                statusCode: 429
            })) : (t.transport = t.transport || e.config.api_transport,
                t.headers = tk(tk({}, e.config.request_headers), t.headers),
                t.compression = "best-available" === t.compression ? null != (s = e.compression) ? s : t.compressionFallback : t.compression,
                (Y(e.config.disable_beacon) ? e.config.__preview_disable_beacon : e.config.disable_beacon) && (t.disableTransport = ["sendBeacon"]),
                t.fetchOptions = t.fetchOptions || e.config.fetch_options,
                null == (r = t.onDispatch) || r.call(t),
                ((e, t) => {
                    var i, s, r, n, o, a;
                    let l, u, h = tk(tk({}, e), {}, {
                        callback: null != t ? t : t => {
                            var i;
                            return null == (i = e.callback) ? void 0 : i.call(e, t)
                        }
                    });
                    h.timeout = h.timeout || 6e4;
                    let c = null != (i = h.transport) ? i : "fetch";
                    "sendBeacon" === c && Y(h.compression) && h.data && (h.compression = om.Base64),
                        "POST" === h.method && h.data && ("capture-body" === h.timestampMode ? (u = (l = (q(n = h.data) ? n : [n]).map(e => tk(tk({}, e), e.timestamp instanceof Date && !isNaN(e.timestamp.getTime()) ? {
                            timestamp: e.timestamp.toISOString()
                        } : {})))[0],
                            h.data = {
                                api_key: null != (o = null == u || null == (a = u.properties) ? void 0 : a.token) ? o : null == u ? void 0 : u.token,
                                batch: l,
                                sent_at: (new Date).toISOString()
                            }) : "body" === h.timestampMode && (h.data = ((e, t = (new Date).toISOString()) => q(e) ? e.map(e => tk(tk({}, e), {}, {
                                sent_at: t
                            })) : tk(tk({}, e), {}, {
                                sent_at: t
                            }))(h.data))),
                        h.url = a_(h.url, h.method, h.compression, h.timestampMode);
                    let d = am.filter(e => !h.disableTransport || !e.transport || !h.disableTransport.includes(e.transport))
                        , p = null != (s = null == (r = function (e, t) {
                            for (let i = 0; e.length > i; i++)
                                if (t(e[i]))
                                    return e[i]
                        }(d, e => e.transport === c)) ? void 0 : r.method) ? s : d[0].method;
                    if (!p)
                        throw Error("No available transport method");
                    let f = e => {
                        try {
                            p(e)
                        } catch (e) {
                            var t;
                            ad(e) ? sr.warn(e) : sr.error(e),
                                null == (t = h.callback) || t.call(h, {
                                    statusCode: 0,
                                    error: e
                                })
                        }
                    }
                        ;
                    "sendBeacon" !== c && !h.preferSyncCompression && h.data && h.compression === om.GZipJS && T && "u" > typeof Promise && !as ? au(h).then(e => {
                        f(e)
                    }
                    ).catch(t => {
                        is(t) ? (as = !0,
                            f(tk(tk({}, h), {}, {
                                compression: void 0,
                                url: a_(e.url, e.method, void 0, e.timestampMode)
                            }))) : ((e => {
                                if (!e || "object" != typeof e)
                                    return !1;
                                let t = "name" in e ? String(e.name) : "";
                                return is(e) || t === ie
                            }
                            )(t) && (as = !0),
                                f(h))
                    }
                    ) : f(h)
                }
                )(t, (s, r) => {
                    var n, o, a;
                    e.rateLimiter.checkForLimiting(s),
                        400 > s.statusCode || null == (n = (o = e.config).on_request_error) || n.call(o, s),
                        i ? i(s, r) : null == (a = t.callback) || a.call(t, s)
                }
                )) : t.fireCallbackOnDrop && (null == (o = t.callback) || o.call(t, {
                    statusCode: 0
                }))
    }
    var aw = class {
        constructor(e, t) {
            this.kc = !0,
                this.Sc = [],
                this.xc = ev((null == t ? void 0 : t.flush_interval_ms) || 3e3, 250, 5e3, sr.createLogger("flush interval"), 3e3),
                this.$c = e
        }
        enqueue(e) {
            this.Sc.push(e),
                this.Cc || this.Tc()
        }
        unload() {
            this.Ic();
            let e = Object.values(this.Sc.length > 0 ? this.Mc() : {});
            [...e.filter(e => 0 === e.url.indexOf("/e")), ...e.filter(e => 0 !== e.url.indexOf("/e"))].map(e => {
                this.Ec(tk(tk({}, e), {}, {
                    callback: void 0
                }), "sendBeacon")
            }
            )
        }
        enable() {
            this.kc = !1,
                this.Tc()
        }
        Tc() {
            this.kc || (this.Cc = setTimeout(() => {
                this.Ic(),
                    this.Ac()
            }
                , this.xc))
        }
        Ac() {
            if (this.Sc.length > 0) {
                let e = this.Mc();
                for (let t in e)
                    this.Ec(e[t])
            }
        }
        Ec(e, t) {
            try {
                this.$c(e, t)
            } catch (e) {
                sr.error(e)
            }
        }
        Ic() {
            clearTimeout(this.Cc),
                this.Cc = void 0
        }
        Mc() {
            let e = {}
                , t = {};
            for (let i in rw(this.Sc, i => {
                var s;
                let r = ((i ? i.batchKey : null) || i.url) + (i.batchGroup ? `:${i.batchGroup}` : "");
                Y(e[r]) && (e[r] = tk(tk({}, i), {}, {
                    data: [],
                    callback: void 0,
                    fireCallbackOnDrop: void 0
                }),
                    t[r] = []),
                    null == (s = e[r].data) || s.push(i.data),
                    i.callback && t[r].push(i.callback)
            }
            ),
                t) {
                let s = t[i];
                s.length && (e[i].callback = e => {
                    for (let t of s)
                        t(e)
                }
                )
            }
            return this.Sc = [],
                e
        }
    }
        ;
    let aE = ["retriesPerformedSoFar"];
    var ax = class {
        constructor(e) {
            this._instance = e,
                this.Rc = !1,
                this.Pc = 3e3,
                this.Sc = [],
                this.Sc = [],
                this.Oc = !0,
                this.resume()
        }
        resume() {
            !Y(y) && "onLine" in y.navigator && (this.Oc = y.navigator.onLine,
                this.Fc || (this.Fc = () => {
                    this.Oc = !0,
                        this.Ac()
                }
                    ,
                    this.Dc = () => {
                        this.Oc = !1
                    }
                    ,
                    rP(y, "online", this.Fc),
                    rP(y, "offline", this.Dc)))
        }
        get length() {
            return this.Sc.length
        }
        retriableRequest(e, t) {
            let { retriesPerformedSoFar: i } = e
                , s = il(e, aE);
            ee(i) && (s.url = an(s.url, {
                retry_count: i
            })),
                ab(this._instance, t ? tk(tk({}, s), {}, {
                    transport: t
                }) : s, (e, t) => {
                    var r;
                    if (200 !== e.statusCode && (400 > e.statusCode || e.statusCode >= 500)) {
                        if ((0 === e.statusCode ? 3 : 10) > (null != i ? i : 0))
                            return void this.js(tk({
                                retriesPerformedSoFar: i
                            }, s), t);
                        0 === e.statusCode && sr.warn(`Request failed before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped retrying after ${null != i ? i : 0} retries.`)
                    }
                    null == (r = s.callback) || r.call(s, e)
                }
                )
        }
        js(e, t) {
            let i, s, r, n = e.retriesPerformedSoFar || 0;
            e.retriesPerformedSoFar = n + 1;
            let o = Math.max((r = (Math.random() - .5) * ((s = Math.min(18e5, i = 3e3 * Math.pow(2, n))) - i / 2),
                Math.ceil(s + r)), null != t ? t : 0)
                , a = Date.now() + o;
            this.Sc.push({
                retryAt: a,
                requestOptions: e
            });
            let l = `Enqueued failed request for retry in ${o}`;
            navigator.onLine || (l += " (Browser is offline)"),
                sr.warn(l),
                this.Rc || (this.Rc = !0,
                    this.Lc())
        }
        Lc() {
            (this.Nc && clearTimeout(this.Nc),
                0 === this.Sc.length) ? (this.Rc = !1,
                    this.Nc = void 0) : this.Nc = setTimeout(() => {
                        this.Oc && this.Sc.length > 0 && this.Ac(),
                            this.Lc()
                    }
                        , this.Pc)
        }
        Ac() {
            let e = Date.now()
                , t = []
                , i = this.Sc.filter(i => e > i.retryAt || (t.push(i),
                    !1));
            if (this.Sc = t,
                i.length > 0)
                for (let { requestOptions: e } of i)
                    this.retriableRequest(e)
        }
        unload() {
            for (let { requestOptions: e } of (this.Nc && (clearTimeout(this.Nc),
                this.Nc = void 0),
                this.Rc = !1,
                Y(y) || (this.Fc && (y.removeEventListener("online", this.Fc),
                    this.Fc = void 0),
                    this.Dc && (y.removeEventListener("offline", this.Dc),
                        this.Dc = void 0)),
                this.Sc))
                try {
                    this._instance._send_request(tk(tk({}, e), {}, {
                        callback: q(e.data) ? void 0 : e.callback,
                        transport: "sendBeacon"
                    }))
                } catch (e) {
                    sr.error(e)
                }
            this.Sc = []
        }
    }
        , aS = class {
            constructor(e) {
                this._instance = e,
                    this.jc = () => {
                        var e, t, i, s;
                        this.qc || (this.qc = {});
                        let r = this.scrollElement()
                            , n = this.scrollY()
                            , o = r ? Math.max(0, r.scrollHeight - r.clientHeight) : 0
                            , a = n + ((null == r ? void 0 : r.clientHeight) || 0)
                            , l = (null == r ? void 0 : r.scrollHeight) || 0;
                        this.qc.lastScrollY = Math.ceil(n),
                            this.qc.maxScrollY = Math.max(n, null != (e = this.qc.maxScrollY) ? e : 0),
                            this.qc.maxScrollHeight = Math.max(o, null != (t = this.qc.maxScrollHeight) ? t : 0),
                            this.qc.lastContentY = a,
                            this.qc.maxContentY = Math.max(a, null != (i = this.qc.maxContentY) ? i : 0),
                            this.qc.maxContentHeight = Math.max(l, null != (s = this.qc.maxContentHeight) ? s : 0)
                    }
            }
            get Bc() {
                return this._instance.config.scroll_root_selector
            }
            getContext() {
                return this.qc
            }
            resetContext() {
                let e = this.qc;
                return this.qc = void 0,
                    setTimeout(this.jc, 0),
                    e
            }
            startMeasuringScrollPosition() {
                rP(y, "scroll", this.jc, {
                    capture: !0
                }),
                    rP(y, "scrollend", this.jc, {
                        capture: !0
                    }),
                    rP(y, "resize", this.jc)
            }
            scrollElement() {
                var e, t;
                if (this.Bc) {
                    for (let t of q(this.Bc) ? this.Bc : [this.Bc]) {
                        let i = null == y || null == (e = y.document) ? void 0 : e.querySelector(t);
                        if (i)
                            return i
                    }
                    return
                }
                return null == y || null == (t = y.document) ? void 0 : t.documentElement
            }
            zc(e) {
                var t, i;
                if (this.Bc) {
                    let t = this.scrollElement();
                    return t && t["y" === e ? "scrollTop" : "scrollLeft"] || 0
                }
                return y ? "y" === e ? y.scrollY || y.pageYOffset || (null == (t = y.document) || null == (t = t.documentElement) ? void 0 : t.scrollTop) || 0 : y.scrollX || y.pageXOffset || (null == (i = y.document) || null == (i = i.documentElement) ? void 0 : i.scrollLeft) || 0 : 0
            }
            scrollY() {
                return this.zc("y")
            }
            scrollX() {
                return this.zc("x")
            }
        }
        ;
    let ak = e => os(null == e ? void 0 : e.config.mask_personal_data_properties, null == e ? void 0 : e.config.custom_personal_data_properties, null == e ? void 0 : e.config.disable_capture_url_hashes);
    var a$ = class {
        constructor(e, t, i, s) {
            this.Be = e => {
                let t = this.Hc();
                if (t && t.sessionId === e)
                    return;
                let i = {
                    sessionId: e,
                    props: this.Uc(this._instance)
                };
                this.Wc.register({
                    [s3]: i
                })
            }
                ,
                this._instance = e,
                this.Vc = t,
                this.Wc = i,
                this.Uc = s || ak,
                this.Vc.onSessionId(this.Be)
        }
        Hc() {
            return this.Wc.props[s3]
        }
        getSetOnceProps() {
            var e;
            let t = null == (e = this.Hc()) ? void 0 : e.props;
            return t ? "r" in t ? or(t, this._instance.config.disable_capture_url_hashes) : {
                $referring_domain: t.referringDomain,
                $pathname: t.initialPathName,
                utm_source: t.utm_source,
                utm_campaign: t.utm_campaign,
                utm_medium: t.utm_medium,
                utm_content: t.utm_content,
                utm_term: t.utm_term
            } : {}
        }
        getSessionProps() {
            let e = {};
            return rw(rk(this.getSetOnceProps()), (t, i) => {
                "$current_url" === i && (i = "url"),
                    e[`$session_entry_${z(i)}`] = t
            }
            ),
                e
        }
    }
        , aT = class {
            on(e, t) {
                return this.Do[e] || (this.Do[e] = []),
                    this.Do[e].push(t),
                    () => {
                        this.Do[e] = this.Do[e].filter(e => e !== t)
                    }
            }
            emit(e, t) {
                for (let i of this.Do[e] || [])
                    i(t);
                for (let i of this.Do["*"] || [])
                    i(e, t)
            }
            constructor() {
                this.Do = {}
            }
        }
        ;
    let aP = sr.createLogger("[SessionId]", void 0);
    var aR = class {
        on(e, t) {
            return this.Gc.on(e, t)
        }
        constructor(e, t, i) {
            var s;
            if (this.Qc = null,
                this.Jc = null,
                this.Zc = [],
                this.Kc = void 0,
                this.Yc = !1,
                this.Gc = new aT,
                this.Xc = (e, t) => !(!ee(e) || !ee(t)) && Math.abs(e - t) > this.sessionTimeoutMs,
                !e.persistence)
                throw Error("SessionIdManager requires a PostHogPersistence instance");
            if ("always" === e.config.cookieless_mode)
                throw Error('SessionIdManager cannot be used with cookieless_mode="always"');
            this.Nr = e.config,
                this.Wc = e.persistence,
                this.ze = void 0,
                this.Xt = void 0,
                this._sessionStartTimestamp = null,
                this.eh = void 0,
                this._sessionActivityTimestamp = null,
                this.ih = t || rF,
                this.nh = i || rF;
            const r = this.Nr.persistence_name || this.Nr.token;
            if (this._sessionTimeoutMs = 1e3 * ev(this.Nr.session_idle_timeout_seconds || 1800, 60, 36e3, aP.createLogger("session_idle_timeout_seconds"), 1800),
                e.register({
                    $configured_session_timeout_ms: this._sessionTimeoutMs
                }),
                this.sh(),
                this.rh = "ph_" + r + "_window_id",
                this.oh = "ph_" + r + "_primary_window_exists",
                this.ah()) {
                const e = r1.Ft(this.rh)
                    , t = r1.Ft(this.oh);
                e && !t ? this.ze = e : r1.Dt(this.rh),
                    r1.$t(this.oh, !0)
            }
            (null == (s = this.Nr.bootstrap) ? void 0 : s.sessionID) && this.setBootstrapSessionId(this.Nr.bootstrap.sessionID),
                this.uh()
        }
        get sessionTimeoutMs() {
            return this._sessionTimeoutMs
        }
        onSessionId(e) {
            return Y(this.Zc) && (this.Zc = []),
                this.Zc.push(e),
                this.Xt && e(this.Xt, this.ze),
                () => {
                    this.Zc = this.Zc.filter(t => t !== e)
                }
        }
        ah() {
            return "memory" !== this.Nr.persistence && !this.Wc.pi && r1.Ot()
        }
        hh(e) {
            e !== this.ze && (this.ze = e,
                this.ah() && r1.$t(this.rh, e))
        }
        dh() {
            return this.ze ? this.ze : this.ah() ? r1.Ft(this.rh) : null
        }
        fh(e) {
            let t = this.Qc;
            return !Q(t) && !Q(e) && 5e3 > Math.abs(e - t)
        }
        ph(e, t, i) {
            let s = t !== this._sessionActivityTimestamp
                , r = e === this.Xt && i === this._sessionStartTimestamp;
            this._sessionStartTimestamp = i,
                this._sessionActivityTimestamp = t,
                this.Xt = e,
                r && !s || r && this.fh(t) || (this.Qc = t,
                    this.Wc.register({
                        [sX]: [t, e, i]
                    }))
        }
        gh() {
            var e;
            let t = null == (e = this.Nr) ? void 0 : e.persistence_save_debounce_ms;
            return ee(t) && t > 0
        }
        mh() {
            this.gh() ? this.Wc.refreshKey(sX) : (this.Wc.flush(),
                this.Wc.load())
        }
        yh() {
            var e;
            if (Q(this._sessionActivityTimestamp) || this._sessionActivityTimestamp === this.Qc)
                return;
            this.mh();
            let [, t, i] = this.bh();
            t === this.Xt && i === this._sessionStartTimestamp && (this.Qc = this._sessionActivityTimestamp,
                this.Wc.register({
                    [sX]: [this._sessionActivityTimestamp, null != (e = this.Xt) ? e : null, this._sessionStartTimestamp]
                }),
                this.Wc.flush())
        }
        _h() {
            let [e] = this.bh();
            return Math.max(ee(e) ? e : 0, ee(this._sessionActivityTimestamp) ? this._sessionActivityTimestamp : 0)
        }
        wh(e) {
            return this.mh(),
                this.Xc(e, this._h())
        }
        bh() {
            let e = this.Wc.props[sX];
            return q(e) && 2 === e.length && e.push(e[0]),
                e || [0, null, 0]
        }
        resetSessionId() {
            this.Qc = null,
                this.eh = void 0,
                clearTimeout(this.kh),
                this.kh = void 0,
                this.ph(null, null, null)
        }
        setBootstrapSessionId(e, t = !1) {
            let i = ((e, t = (new Date).getTime()) => {
                try {
                    let i = (e => {
                        let t = e.replace(/-/g, "");
                        if (32 !== t.length)
                            throw Error("Not a valid UUID");
                        if ("7" !== t[12])
                            throw Error("Not a UUIDv7");
                        return parseInt(t.substring(0, 12), 16)
                    }
                    )(e);
                    return i > t + 6e4 ? void aP.error("Bootstrap sessionID cannot be in the future") : i
                } catch (e) {
                    return void aP.error("Invalid sessionID in bootstrap", e)
                }
            }
            )(e);
            return !Y(i) && (t ? this.eh = {
                sessionId: e,
                sessionStartTimestamp: i
            } : this.ph(e, (new Date).getTime(), i),
                !0)
        }
        destroy() {
            this.Yc = !0,
                this.yh(),
                clearTimeout(this.kh),
                this.kh = void 0,
                this.Kc && y && (y.removeEventListener(rg, this.Kc, {
                    capture: !1
                }),
                    this.Kc = void 0),
                this.Zc = []
        }
        uh() {
            this.Kc = () => {
                this.yh(),
                    this.ah() && r1.Dt(this.oh)
            }
                ,
                rP(y, rg, this.Kc, {
                    capture: !1
                })
        }
        checkAndGetSessionAndWindowId(e = !1, t = null, i = !1) {
            if ("always" === this.Nr.cookieless_mode)
                throw Error('checkAndGetSessionAndWindowId should not be called with cookieless_mode="always"');
            let s = t || (new Date).getTime()
                , r = this.Xt;
            if (i)
                this.Jc = s;
            else if (Q(this.Jc) || this.Jc > s || s - this.Jc >= 1e3) {
                var n, o;
                null == (n = (o = this.Wc).syncCookieProperties) || n.call(o),
                    this.Jc = s
            }
            let [, a, l] = this.bh()
                , u = !Y(r) && a !== r
                , h = this._h()
                , c = this.dh()
                , d = this.eh
                , p = !!d && (d.sessionStartTimestamp > s + 6e4 || s - d.sessionStartTimestamp > 864e5)
                , f = d ? p : ee(l) && Math.abs(s - l) > 864e5
                , g = !1
                , v = u
                , _ = !a || !!d
                , m = a
                , y = !_ && !e && this.Xc(s, h);
            if (y && ((y = this.wh(s)) || aP.info("cross-tab refresh kept the session alive", {
                sessionId: a
            }),
                [, a, l] = this.bh(),
                y || (_ = !a || !!d)),
                _ || y || f) {
                v = !1;
                let e = d && !p;
                a = e ? d.sessionId : this.ih(),
                    c = this.nh(),
                    aP.info("new session ID assigned", {
                        sessionId: a,
                        windowId: c,
                        bootstrapped: !!e,
                        changeReason: {
                            noSessionId: _,
                            activityTimeout: y,
                            sessionPastMaximumLength: f
                        }
                    }),
                    l = e ? d.sessionStartTimestamp : s,
                    this.eh = void 0,
                    g = !0
            } else
                c || (c = this.nh(),
                    g = !0),
                    (v = v || a !== m) && (aP.info("adopted cross-tab session id", {
                        sessionId: a,
                        windowId: c
                    }),
                        g = !0);
            let b = ee(h) && e && !f ? h : s
                , w = ee(l) ? l : (new Date).getTime();
            this.hh(c),
                this.ph(a, b, w),
                e || this.sh();
            let E = {
                noSessionId: _,
                activityTimeout: y,
                sessionPastMaximumLength: f,
                crossTabAdoption: v
            };
            return g && this.Zc.forEach(e => e(a, c, E)),
            {
                sessionId: a,
                windowId: c,
                sessionStartTimestamp: w,
                changeReason: g ? E : void 0,
                lastActivityTimestamp: h
            }
        }
        sh() {
            this.Yc || (clearTimeout(this.kh),
                this.kh = setTimeout(() => {
                    if (!this.Yc)
                        if (this.wh((new Date).getTime())) {
                            let e = this.Xt;
                            this.resetSessionId(),
                                this.Gc.emit("forcedIdleReset", {
                                    idleSessionId: e
                                })
                        } else
                            this.sh()
                }
                    , 1.1 * this.sessionTimeoutMs))
        }
    }
        ;
    let aO = Object.freeze(["2026-08-30", "2026-08-29", "2026-06-25", "2026-05-30", "2026-01-30", "2025-11-30", "2025-05-24"])
        , aC = function (e, t) {
            if (!e)
                return !1;
            let i = e.userAgent;
            if (i && eg(i, t))
                return !0;
            try {
                let i = null == e ? void 0 : e.userAgentData;
                if ((null == i ? void 0 : i.brands) && i.brands.some(e => eg(null == e ? void 0 : e.brand, t)))
                    return !0
            } catch (e) { }
            return !!e.webdriver
        };
    function aI() {
        return (aI = ed(function* () {
            let e = null == w ? void 0 : w.userAgentData;
            if (null == e ? void 0 : e.getHighEntropyValues)
                try {
                    let t = yield e.getHighEntropyValues(["model"])
                        , i = null == t ? void 0 : t.model;
                    return J(i) && i.length > 0 ? i : void 0
                } catch (e) {
                    return void sr.info("Unable to resolve $device_model from userAgentData.getHighEntropyValues", e)
                }
        })).apply(this, arguments)
    }
    function aA(e) {
        var t;
        return !!(null == (t = e.conditions) || null == (t = t.events) || null == (t = t.values) ? void 0 : t.length)
    }
    let aM = (e, t) => {
        if (!(e => {
            try {
                new RegExp(e)
            } catch (e) {
                return !1
            }
            return !0
        }
        )(t))
            return !1;
        try {
            return new RegExp(t).test(e)
        } catch (e) {
            return !1
        }
    }
        , aF = e => e.toLowerCase()
        , aN = {
            exact: (e, t) => t.some(t => e.some(e => t === e)),
            is_not: (e, t) => t.every(t => e.every(e => t !== e)),
            regex: (e, t) => t.some(t => e.some(e => aM(t, e))),
            not_regex: (e, t) => t.every(t => e.every(e => !aM(t, e))),
            icontains: (e, t) => t.map(aF).some(t => e.map(aF).some(e => t.includes(e))),
            not_icontains: (e, t) => t.map(aF).every(t => e.map(aF).every(e => !t.includes(e))),
            gt: (e, t) => t.some(t => {
                let i = parseFloat(t);
                return !isNaN(i) && e.some(e => i > parseFloat(e))
            }
            ),
            lt: (e, t) => t.some(t => {
                let i = parseFloat(t);
                return !isNaN(i) && e.some(e => i < parseFloat(e))
            }
            )
        };
    function aL(e, t) {
        return !e || Object.entries(e).every(([e, i]) => {
            let s = null == t ? void 0 : t[e];
            if (null == s)
                return !1;
            let r = aN[i.operator];
            return !!r && r(i.values.map(String), [String(s)])
        }
        )
    }
    function aD(e, t, i) {
        return nZ({
            distinct_id: e,
            userPropertiesToSet: t,
            userPropertiesToSetOnce: i
        })
    }
    let az = "custom"
        , aj = "i.posthog.com"
        , aU = /^\/static\//
        , aH = ["/s/", "/e/", "/i/"];
    var aB = class {
        constructor(e) {
            this.Sh = {},
                this.instance = e
        }
        get apiHost() {
            let e = this.instance.config.api_host.trim().replace(/\/$/, "");
            return "https://app.posthog.com" === e ? "https://us.i.posthog.com" : e
        }
        get flagsApiHost() {
            let e = this.instance.config.flags_api_host;
            return e ? e.trim().replace(/\/$/, "") : this.apiHost
        }
        get uiHost() {
            var e;
            let t = null == (e = this.instance.config.ui_host) ? void 0 : e.replace(/\/$/, "");
            return t || (t = this.apiHost.replace(`.${aj}`, ".posthog.com")),
                "https://app.posthog.com" === t ? "https://us.posthog.com" : t
        }
        get region() {
            return this.Sh[this.apiHost] || (this.Sh[this.apiHost] = /https:\/\/(app|us|us-assets)(\.i)?\.posthog\.com/i.test(this.apiHost) ? "us" : /https:\/\/(eu|eu-assets)(\.i)?\.posthog\.com/i.test(this.apiHost) ? "eu" : az),
                this.Sh[this.apiHost]
        }
        xh(e) {
            if (!aU.test(e))
                return;
            let t = this.instance.config.asset_host;
            return "string" == typeof t && t.trim().replace(/\/$/, "") || void 0
        }
        $h(e) {
            let t = nJ(e);
            return t ? t.protocol + "//" + t.host + t.pathname : void 0
        }
        Ch(e, t, i) {
            if ("ui" === e)
                return i;
            let s = i
                , r = this.instance.config.rewriteRequestPath;
            if (r) {
                var n;
                s = r(new URL((null == (n = nJ(i)) ? void 0 : n.href) || i)).toString()
            }
            if (r && "api" === e && aH.some(e => 0 === t.indexOf(e))) {
                let e = this.$h(s);
                if (e) {
                    let t = this.apiHost
                        , i = this.Th;
                    (null == i ? void 0 : i.apiHost) === t && i.rewriteRequestPath === r || (i = {
                        apiHost: t,
                        rewriteRequestPath: r,
                        urls: new Set
                    },
                        this.Th = i),
                        i.urls.add(e)
                }
            }
            return s
        }
        isIngestionEndpoint(e) {
            let t = this.Th
                , i = this.$h(e);
            return (null == t ? void 0 : t.apiHost) === this.apiHost && t.rewriteRequestPath === this.instance.config.rewriteRequestPath && !!i && t.urls.has(i)
        }
        endpointFor(e, t = "") {
            if (t && (t = "/" === t[0] ? t : `/${t}`),
                "ui" === e)
                return this.Ch(e, t, this.uiHost + t);
            if ("flags" === e)
                return this.Ch(e, t, this.flagsApiHost + t);
            if ("assets" === e) {
                let i = this.xh(t);
                if (i)
                    return this.Ch(e, t, `${i}${t}`)
            }
            if (this.region === az)
                return this.Ch(e, t, this.apiHost + t);
            let i = aj + t;
            switch (e) {
                case "assets":
                    return this.Ch(e, t, `https://${this.region}-assets.${i}`);
                case "api":
                    return this.Ch(e, t, `https://${this.region}.${i}`)
            }
        }
    }
        ;
    let aq = sr.createLogger("[Surveys]", void 0)
        , aW = e => {
            try {
                let t = `seenSurvey_${e.current_iteration && e.current_iteration > 0 ? `${e.id}_${e.current_iteration}` : e.id}`;
                if (localStorage.getItem(t))
                    return;
                localStorage.setItem(t, "true")
            } catch (e) {
                aq.error("Failed to persist survey seen state", e)
            }
        }
        , aG = [ob.Popover, ob.Widget, ob.API]
        , aV = {
            ignoreConditions: !1,
            ignoreDelay: !1,
            displayType: ox.Popover
        }
        , aY = sr.createLogger("[PostHog ExternalIntegrations]", void 0)
        , aJ = {
            intercom: "intercom-integration",
            crispChat: "crisp-chat-integration"
        };
    var aK = class {
        constructor(e) {
            this._instance = e
        }
        Ga(e, t) {
            var i, s;
            null == (i = O.__PosthogExtensions__) || null == (s = i.loadExternalDependency) || s.call(i, this._instance, e, e => {
                if (e)
                    return aY.error("failed to load script", e);
                t()
            }
            )
        }
        startIfEnabledOrStop() {
            var e, t, i, s;
            for (let [r, n] of Object.entries(null != (e = this._instance.config.integrations) ? e : {}))
                !n || (null == (t = O.__PosthogExtensions__) || null == (t = t.integrations) ? void 0 : t[r]) || this.Ga(aJ[r], () => {
                    var e;
                    null == (e = O.__PosthogExtensions__) || null == (e = e.integrations) || null == (e = e[r]) || e.start(this._instance)
                }
                ),
                    !n && (null == (i = O.__PosthogExtensions__) || null == (i = i.integrations) ? void 0 : i[r]) && (null == (s = O.__PosthogExtensions__) || null == (s = s.integrations) || null == (s = s[r]) || s.stop())
        }
    }
        , aQ = class {
            constructor(e) {
                this.disabled = !1 === e;
                const t = G(e) ? e : {};
                this.thresholdPx = t.threshold_px || 30,
                    this.timeoutMs = t.timeout_ms || 1e3,
                    this.clickCount = t.click_count || 3,
                    this.clicks = []
            }
            isRageClick(e, t, i) {
                if (this.disabled)
                    return !1;
                let s = this.clicks[this.clicks.length - 1];
                if (s && Math.abs(e - s.x) + Math.abs(t - s.y) < this.thresholdPx && this.timeoutMs > i - s.timestamp) {
                    if (this.clicks.push({
                        x: e,
                        y: t,
                        timestamp: i
                    }),
                        this.clicks.length === this.clickCount)
                        return !0
                } else
                    this.clicks = [{
                        x: e,
                        y: t,
                        timestamp: i
                    }];
                return !1
            }
        }
        ;
    let aX = () => typeof window > "u" ? void 0 : window
        , aZ = () => typeof document > "u" ? void 0 : document
        , a0 = "$copy_autocapture"
        , a1 = ["password", "hidden", "file", "checkbox", "button", "submit", "reset", "image"]
        , a2 = sr.createLogger("[AutoCapture]", void 0);
    function a3(e, t) {
        return t.length > e ? t.slice(0, e) + "..." : t
    }
    let a5 = "autocapture";
    var a4 = class {
        ba() {
            this._a = void 0,
                clearTimeout(this.wa),
                this.wa = void 0
        }
        ka(e) {
            var t;
            if (!nx(e))
                return !0;
            let i = null != (t = this.Sa().css_selector_ignorelist) ? t : nu
                , s = new Set
                , r = e;
            for (; r;) {
                if (s.size >= 1e3 || s.has(r))
                    return !0;
                s.add(r);
                let e = r
                    , t = nt(e);
                if (L(t, "ph-no-capture") || L(t, "ph-sensitive") || nS(e) || i.some(t => no(e, t)))
                    return !0;
                let n = r.parentNode;
                r = r9(n) ? n.host : n && r4(n) ? n : null
            }
            return !1
        }
        xa(e) {
            if (!this.isEnabled || "pointercancel" === e.type)
                return void this.ba();
            if ("pointerdown" === e.type) {
                var t;
                this.ba();
                let i = nr(e);
                return void (e.isPrimary && 0 === e.button && !e.ctrlKey && i && r4(i) && (this._a = {
                    target: i,
                    excluded: this.ka(i),
                    id: e.pointerId,
                    x: e.clientX,
                    y: e.clientY,
                    released: !1,
                    distinctId: null == (t = this.zl) ? void 0 : t.distinctId
                }))
            }
            let i = this._a;
            i && (e.pointerId !== i.id || Math.abs(e.clientX - i.x) > 5 || Math.abs(e.clientY - i.y) > 5 ? this.ba() : "pointerup" === e.type && (i.released = !0,
                this.wa = setTimeout(() => this.ba(), 0)))
        }
        $a(e) {
            var t, i, s, r;
            let n = this._a;
            this.ba();
            let o = nr(e);
            if ((null == n ? void 0 : n.released) && n.target.isConnected && n.distinctId === (null == (t = this.zl) ? void 0 : t.distinctId) && e.pointerId === n.id && (e.detail > 0 || "touch" === e.pointerType || "pen" === e.pointerType) && 0 === e.button && 5 >= Math.abs(e.clientX - n.x) && 5 >= Math.abs(e.clientY - n.y) && o && (r6(o, "html") || r6(o, "body"))) {
                if (n.excluded)
                    return null;
                let e = null != (i = this.Sa().css_selector_ignorelist) ? i : nu;
                return [o, null == (s = aZ()) ? void 0 : s.documentElement, null == (r = aZ()) ? void 0 : r.body].some(t => {
                    if (!t)
                        return !1;
                    let i = nt(t);
                    return L(i, "ph-no-capture") || L(i, "ph-sensitive") || !nx(t) || nS(t) || e.some(e => no(t, e))
                }
                ) ? null : n.target
            }
        }
        constructor(e) {
            this.Wl = e,
                this.name = a5,
                this.Ca = !1,
                this.Ta = null,
                this.Ia = !1,
                this.Ma = new Map,
                this.Ea = !1,
                this.Nr = {
                    enabled: !1,
                    rageclick: !1,
                    maskAllElementAttributes: !1,
                    maskAllText: !1,
                    disableCaptureUrlHashes: !1,
                    remoteRequestsDisabled: !1
                },
                this.Mi = !1,
                this.Wl.refresh(this.Nr),
                this.rageclicks = new aQ(this.Nr.rageclick),
                this.Aa = null
        }
        setup(e) {
            this.Ra(),
                this.zl = e;
            let t = e.onRemoteConfig(this.onRemoteConfig.bind(this));
            this.Mi ? t.dispose() : (this.na = t,
                this.startIfEnabled())
        }
        dispose() {
            var e;
            this.Mi || (this.Mi = !0,
                this.zl = void 0,
                null == (e = this.na) || e.dispose(),
                this.na = void 0,
                this.Ma.clear(),
                this.Aa = null,
                this.Pa())
        }
        Sa() {
            return this.Wl.refresh(this.Nr),
                this.Nr
        }
        Ra() {
            var e, t;
            return this.Sa(),
                this.Nr.url_allowlist = null == (e = this.Nr.url_allowlist) ? void 0 : e.map(e => new RegExp(e)),
                this.Nr.url_ignorelist = null == (t = this.Nr.url_ignorelist) ? void 0 : t.map(e => new RegExp(e)),
                this.Nr
        }
        Oa() {
            let e = aX()
                , t = aZ();
            if (!this.isBrowserSupported())
                return void a2.info("Disabling Automatic Event Collection because this browser is not supported");
            if (!e || !t)
                return;
            this.Fa = e,
                this.Da = t;
            let i = this.La = t => {
                t = t || (null == e ? void 0 : e.event);
                try {
                    if ("blur" === t.type)
                        return void this.ba();
                    if (0 === t.type.indexOf("pointer"))
                        return void this.xa(t);
                    let e = "click" === t.type ? this.$a(t) : void 0;
                    if (Q(e))
                        return;
                    this.Na(t, "$autocapture", e)
                } catch (e) {
                    a2.error("Failed to capture event", e)
                }
            }
                ;
            if (rP(e, "blur", i),
                rP(t, "submit", i, {
                    capture: !0
                }),
                rP(t, "change", i, {
                    capture: !0
                }),
                rP(t, "click", i, {
                    capture: !0
                }),
                rw(["pointerdown", "pointermove", "pointerup", "pointercancel"], e => {
                    rP(t, e, i, {
                        capture: !0
                    })
                }
                ),
                this.Sa().capture_copied_text) {
                let i = this.ja = t => {
                    t = t || (null == e ? void 0 : e.event);
                    try {
                        this.Na(t, a0)
                    } catch (e) {
                        a2.error("Failed to capture clipboard event", e)
                    }
                }
                    ;
                rP(t, "copy", i, {
                    capture: !0
                }),
                    rP(t, "cut", i, {
                        capture: !0
                    }),
                    rP(t, "paste", i, {
                        capture: !0
                    })
            }
        }
        Pa() {
            let e = this.Fa
                , t = this.Da;
            this.ba(),
                this.La && (null == e || e.removeEventListener("blur", this.La),
                    rw(["pointerdown", "pointermove", "pointerup", "pointercancel"], e => {
                        null == t || t.removeEventListener(e, this.La, !0)
                    }
                    ),
                    null == t || t.removeEventListener("submit", this.La, !0),
                    null == t || t.removeEventListener("change", this.La, !0),
                    null == t || t.removeEventListener("click", this.La, !0),
                    this.La = void 0),
                this.ja && (null == t || t.removeEventListener("copy", this.ja, !0),
                    null == t || t.removeEventListener("cut", this.ja, !0),
                    null == t || t.removeEventListener("paste", this.ja, !0),
                    this.ja = void 0),
                this.Fa = void 0,
                this.Da = void 0,
                this.Ca = !1
        }
        startIfEnabled() {
            this.isEnabled || this.ba(),
                !this.Mi && this.zl && this.isEnabled && !this.Ca && (this.Oa(),
                    this.Ca = !0)
        }
        onRemoteConfig(e) {
            var t;
            if (this.Mi)
                return;
            if (this.Ia = !0,
                !e.ok)
                return void this.startIfEnabled();
            let i = e.config;
            i.elementsChainAsString && (this.Ea = i.elementsChainAsString);
            let s = i.autocapture_opt_out;
            et(s) && (null == (t = this.zl) || t.kv.set("$autocapture_disabled_server_side", s),
                this.Ta = s),
                this.startIfEnabled()
        }
        setElementSelectors(e, t = this) {
            if (this.Mi)
                return;
            e.size ? this.Ma.set(t, new Set(e)) : this.Ma.delete(t);
            let i = new Set;
            this.Ma.forEach(e => {
                e.forEach(e => i.add(e))
            }
            ),
                this.Aa = i
        }
        getElementSelectors(e, t) {
            var i;
            let s = [];
            return null == (i = this.Aa) || i.forEach(i => {
                var r;
                let n = null == (r = aZ()) ? void 0 : r.querySelectorAll(i);
                null == n || n.forEach(r => {
                    e !== r && t !== r || L(s, i) || s.push(i)
                }
                )
            }
            ),
                s
        }
        get isEnabled() {
            var e, t;
            if (this.Mi)
                return !1;
            let i = null == (e = this.zl) ? void 0 : e.kv.get(s$)
                , s = this.Ta
                , r = this.Sa();
            if (!r.remoteRequestsDisabled && !this.Ia)
                return !1;
            let n = r.remoteRequestsDisabled && !this.Ia;
            if (Q(s) && !et(i) && !n)
                return !1;
            let o = null != (t = this.Ta) ? t : !!i;
            return !!r.enabled && !o
        }
        Na(e, t = "$autocapture", i) {
            var s, r, n, o, a;
            if (!this.isEnabled)
                return void this.ba();
            let l = i || nr(e);
            r8(l) && (l = l.parentNode || null);
            let u = this.Ra();
            "$autocapture" === t && "click" === e.type && e instanceof MouseEvent && u.rageclick && (null == (s = this.rageclicks) ? void 0 : s.isRageClick(e.clientX, e.clientY, e.timeStamp || (new Date).getTime())) && nb(l, u.rageclick) && this.Na(e, "$rageclick", i);
            let h = t === a0
                , c = h ? tk(tk({}, u), {}, {
                    dom_event_allowlist: void 0
                }) : u;
            if (l && function (e, t, i, s, r, n) {
                var o;
                let a = typeof window > "u" ? void 0 : window;
                if (!a || nw(e) || (null == i ? void 0 : i.url_allowlist) && !ne(i.url_allowlist, n) || (null == i ? void 0 : i.url_ignorelist) && ne(i.url_ignorelist, n))
                    return !1;
                if (null == i ? void 0 : i.dom_event_allowlist) {
                    let e = i.dom_event_allowlist;
                    if (e && !e.some(e => t.type === e))
                        return !1
                }
                let { parentIsUsefulElement: l, targetElementList: u } = nE(e, s);
                if (!function (e, t) {
                    let i = null == t ? void 0 : t.element_allowlist;
                    if (Y(i))
                        return !0;
                    for (let t of e)
                        if (i.some(e => t.tagName.toLowerCase() === e))
                            return !0;
                    return !1
                }(u, i) || !na(u, null == i ? void 0 : i.css_selector_allowlist) || na(u, null != (o = null == i ? void 0 : i.css_selector_ignorelist) ? o : nu))
                    return !1;
                try {
                    let i = a.getComputedStyle(e);
                    if (i && "pointer" === i.getPropertyValue("cursor") && "click" === t.type)
                        return !0
                } catch (e) { }
                let h = e.tagName.toLowerCase();
                switch (h) {
                    case "html":
                        return !1;
                    case "form":
                        return (r || ["submit"]).indexOf(t.type) >= 0;
                    case "input":
                    case "select":
                    case "textarea":
                        return (r || ["change", "click"]).indexOf(t.type) >= 0;
                    default:
                        return l ? (r || ["click"]).indexOf(t.type) >= 0 : (r || ["click"]).indexOf(t.type) >= 0 && (nn.indexOf(h) > -1 || "true" === e.getAttribute("contenteditable"))
                }
            }(l, e, c, h, h ? ["copy", "cut", "paste"] : void 0, {
                config: {
                    get_current_url: u.getCurrentUrl
                }
            })) {
                let { props: i, explicitNoCapture: s, target: h } = function (e, { e: t, maskAllElementAttributes: i, maskAllText: s, elementAttributeIgnoreList: r, elementsChainAsString: n, disableCaptureUrlHashes: o }) {
                    var a, l, u, h;
                    if (!r4(e))
                        return {
                            props: {}
                        };
                    let c = [e]
                        , d = new Set([e])
                        , p = e;
                    for (; p.parentNode && !r6(p, "body") && 1e3 > c.length;) {
                        if (r9(p.parentNode)) {
                            let e = p.parentNode.host;
                            if (d.has(e))
                                break;
                            d.add(e),
                                c.push(e),
                                p = e;
                            continue
                        }
                        if (!r4(p.parentNode) || d.has(p.parentNode))
                            break;
                        d.add(p.parentNode),
                            c.push(p.parentNode),
                            p = p.parentNode
                    }
                    let f = "click" === t.type && "http://www.w3.org/2000/svg" === e.namespaceURI ? c.findIndex(e => r6(e, "button") || r6(e, "a")) : -1;
                    f > 0 && (s = s || c.slice(0, f + 1).some(e => !nx(e) || nS(e)));
                    let g = [], v = {}, _, m = !1, y = !1;
                    if (rw(c, e => {
                        let t = nx(e);
                        if (r6(e, "a") && !i && !(null == r ? void 0 : r.includes("href"))) {
                            let i = e.getAttribute("href");
                            m = !!(t && i && nC(i)) && (o ? tm(i) : i)
                        }
                        L(nt(e), "ph-no-capture") && (y = !0),
                            g.push(function (e, t, i, s, r = !1) {
                                let n = e.tagName.toLowerCase()
                                    , o = {
                                        tag_name: n
                                    };
                                nn.indexOf(n) > -1 && !i && (o.$el_text = "a" === n.toLowerCase() || "button" === n.toLowerCase() ? a3(1024, nI(e)) : a3(1024, ns(e)));
                                let a = nt(e);
                                t || (null == s ? void 0 : s.includes("class")) || 0 >= a.length || (o.classes = a.filter(function (e) {
                                    return "" !== e
                                })),
                                    rw(e.attributes, function (i) {
                                        var n;
                                        if ((!nS(e) || -1 !== ["name", "id", "class", "aria-label"].indexOf(i.name)) && !(null == s ? void 0 : s.includes(i.name)) && !t && nC(i.value) && (!J(n = i.name) || "_ngcontent" !== n.substring(0, 10) && "_nghost" !== n.substring(0, 7))) {
                                            let e = i.value;
                                            "class" === i.name && (e = r7(e).join(" ")),
                                                o["attr__" + i.name] = a3(1024, "href" === i.name && r ? tm(e) : e)
                                        }
                                    });
                                let l = 1
                                    , u = 1
                                    , h = e;
                                for (; h = function (e) {
                                    if (e.previousElementSibling)
                                        return e.previousElementSibling;
                                    let t = e;
                                    do
                                        t = t.previousSibling;
                                    while (t && !r4(t)) return t
                                }(h);)
                                    l++,
                                        h.tagName === e.tagName && u++;
                                return o.nth_child = l,
                                    o.nth_of_type = u,
                                    o
                            }(e, i, s, r, o)),
                            rw(function (e) {
                                if (!nx(e))
                                    return {};
                                let t = {};
                                return rw(e.attributes, function (e) {
                                    if (e.name && 0 === e.name.indexOf("data-ph-capture-attribute")) {
                                        let i = e.name.replace("data-ph-capture-attribute-", "")
                                            , s = e.value;
                                        i && s && nC(s) && (t[i] = s)
                                    }
                                }),
                                    t
                            }(e), (e, t) => {
                                ({}).hasOwnProperty.call(v, t) || (v[t] = e)
                            }
                            )
                    }
                    ),
                        y)
                        return {
                            props: {},
                            explicitNoCapture: y
                        };
                    if (f > 0 && (e = c[f],
                        g.splice(0, f)),
                        s || (g[0].$el_text = r6(e, "a") || r6(e, "button") ? nI(e) : ns(e)),
                        m) {
                        g[0].attr__href = m;
                        let e = null == (u = nJ(m)) ? void 0 : u.host
                            , t = null == (h = aX()) || null == (h = h.location) ? void 0 : h.host;
                        e && t && e !== t && (_ = m)
                    }
                    return {
                        props: rE({
                            $event_type: t.type,
                            $ce_version: 1
                        }, n ? {} : {
                            $elements: g
                        }, {
                            $elements_chain: q(g) ? g.map(e => {
                                var t, i;
                                let s = {
                                    text: null == (t = e.$el_text) ? void 0 : t.slice(0, 400),
                                    tag_name: e.tag_name,
                                    href: null == (i = e.attr__href) ? void 0 : i.slice(0, 2048),
                                    attr_class: function (e) {
                                        let t = e.attr__class;
                                        if (t)
                                            return q(t) ? t : r7(t)
                                    }(e),
                                    attr_id: e.attr__id,
                                    nth_child: e.nth_child,
                                    nth_of_type: e.nth_of_type,
                                    attributes: {}
                                };
                                return rx(e).filter(([e]) => 0 === e.indexOf("attr__")).forEach(([e, t]) => s.attributes[e] = t),
                                    s
                            }
                            ).map(e => {
                                var t, i;
                                let s = "";
                                if (e.tag_name && (s += e.tag_name),
                                    e.attr_class)
                                    for (let t of (e.attr_class.sort(),
                                        e.attr_class))
                                        s += `.${t.replace(/"/g, "")}`;
                                let r = tk(tk(tk(tk({}, e.text ? {
                                    text: e.text
                                } : {}), {}, {
                                    "nth-child": null != (t = e.nth_child) ? t : 0,
                                    "nth-of-type": null != (i = e.nth_of_type) ? i : 0
                                }, e.href ? {
                                    href: e.href
                                } : {}), e.attr_id ? {
                                    attr_id: e.attr_id
                                } : {}), e.attributes)
                                    , n = {};
                                return rx(r).sort(([e], [t]) => t > e ? -1 : +(e > t)).forEach(([e, t]) => n[nA(e.toString())] = nA(t.toString())),
                                    s += ":",
                                    s += rx(n).map(([e, t]) => `${e}="${t}"`).join("")
                            }
                            ).join(";") : ""
                        }, (null == (a = g[0]) ? void 0 : a.$el_text) ? {
                            $el_text: null == (l = g[0]) ? void 0 : l.$el_text
                        } : {}, _ && "click" === t.type ? {
                            $external_click_url: _
                        } : {}, v),
                        target: e
                    }
                }(l, {
                    e: e,
                    maskAllElementAttributes: u.maskAllElementAttributes,
                    maskAllText: u.maskAllText,
                    elementAttributeIgnoreList: u.element_attribute_ignorelist,
                    elementsChainAsString: this.Ea,
                    disableCaptureUrlHashes: u.disableCaptureUrlHashes
                });
                if (s)
                    return !1;
                let c = this.getElementSelectors(l, h);
                if (c && c.length > 0 && (i.$element_selectors = c),
                    t === a0) {
                    let t = e.type || "clipboard";
                    if ("paste" !== t) {
                        let e = null == (n = aX()) || null == (n = n.getSelection()) ? void 0 : n.toString()
                            , t = ni(e);
                        if (!t)
                            return !1;
                        i.$selected_content = t,
                            i.$clipboard_text_length = null != (o = null == e ? void 0 : e.length) ? o : 0
                    }
                    i.$copy_type = t
                }
                if ("$autocapture" === t && "change" === e.type && u.capture_value_css_selector_allowlist && !u.maskAllText && (r6(a = l, "input") ? !L(a1, a.type) : r6(a, "textarea") || r6(a, "select") && !a.multiple) && function (e, t) {
                    var i;
                    if (!nx(e))
                        return !1;
                    let s = null != (i = t.css_selector_ignorelist) ? i : nu
                        , r = new Set
                        , n = e;
                    for (r6(e, "select") && (n = e.options[e.selectedIndex] || e); n;) {
                        let e = n
                            , t = nt(e);
                        if (r.size >= 1e3 || r.has(n) || L(t, "ph-sensitive") || L(t, "ph-no-capture") || s.some(t => no(e, t)))
                            return !1;
                        r.add(n);
                        let i = n.assignedSlot || n.parentNode;
                        n = r9(i) ? i.host : i && r4(i) ? i : null
                    }
                    return !0
                }(l, u) && !l.querySelector(".ph-no-capture, .ph-sensitive")) {
                    let e = u.capture_value_css_selector_allowlist
                        , t = !1;
                    try {
                        t = W(e) ? !!e(l) : q(e) && e.some(e => no(l, e))
                    } catch (e) {
                        a2.error("capture_value_css_selector_allowlist threw", e)
                    }
                    t && (i.$input_value = l.value)
                }
                return null == (r = this.zl) || r.capture(t, i),
                    !0
            }
        }
        isBrowserSupported() {
            var e;
            return W(null == (e = aZ()) ? void 0 : e.querySelectorAll)
        }
    }
        ;
    let a6 = "featureFlags"
        , a8 = "logs"
        , a9 = () => {
            var e;
            return (null == y || null == (e = y.performance) ? void 0 : e.now) ? y.performance.now() : Date.now()
        }
        , a7 = [50, 75, 100, 150, 200, 300, 400, 500, 750, 1e3, 1500, 2e3, 3e3, 5e3, 1e4];
    var le = class {
        constructor(e) {
            this._instance = e
        }
        initialize() { }
        get(e) {
            let t = this._instance.persistence;
            if ("string" == typeof e)
                return null == t ? void 0 : t.get_property(e);
            let i = {};
            for (let s of e) {
                let e = null == t ? void 0 : t.get_property(s);
                Y(e) || (i[s] = e)
            }
            return i
        }
        set(e, t) {
            var i;
            null == (i = this._instance.persistence) || i.register("string" == typeof e ? {
                [e]: t
            } : e)
        }
        remove(e) {
            var t;
            null == (t = this._instance.persistence) || t.unregister(e)
        }
    }
        , lt = class {
            constructor(e) {
                this.instance = e,
                    this.R = sr,
                    this.kv = new le(e),
                    this.onSession = e => oS(this.instance.onSessionId(t => {
                        try {
                            e(t)
                        } catch (e) {
                            this.R.error("Browser extension session listener failed", e)
                        }
                    }
                    )),
                    this.onEvent = e => oS(this.instance._addCaptureHook((t, i) => {
                        if (i)
                            try {
                                e({
                                    event: t,
                                    properties: i.properties
                                })
                            } catch (e) {
                                this.R.error("Browser extension event listener failed", e)
                            }
                    }
                    )),
                    this.onRemoteConfig = e => {
                        let t = t => {
                            try {
                                e(t)
                            } catch (e) {
                                this.R.error("Browser extension remote config listener failed", e)
                            }
                        }
                            , i = this.instance.vr.on("extensionsRemoteConfig", t);
                        return this.instance.pr && t(this.instance.pr),
                            oS(i)
                    }
            }
            get logger() {
                return this.R
            }
            get distinctId() {
                return this.instance.get_distinct_id()
            }
            get anonymousId() {
                var e;
                return null != (e = this.instance.get_property("$device_id")) ? e : this.distinctId
            }
            get deviceId() {
                let e = this.instance.get_property(sM);
                return "string" == typeof e ? e : void 0
            }
            get library() {
                return {
                    name: I.LIB_NAME,
                    version: I.LIB_VERSION
                }
            }
            get initialPersonProperties() {
                var e, t;
                return null != (e = null == (t = this.instance.persistence) ? void 0 : t.get_initial_props()) ? e : {}
            }
            get groups() {
                return this.instance.getGroups()
            }
            get session() {
                try {
                    var e, t, i, s, r;
                    let n = null == (e = this.instance.sessionManager) ? void 0 : e.checkAndGetSessionAndWindowId(!0);
                    return {
                        sessionId: null != (t = null == n ? void 0 : n.sessionId) ? t : "",
                        windowId: null != (i = null == n ? void 0 : n.windowId) ? i : "",
                        sessionStartTimestamp: null != (s = null == n ? void 0 : n.sessionStartTimestamp) ? s : 0,
                        lastActivityTimestamp: null != (r = null == n ? void 0 : n.lastActivityTimestamp) ? r : 0
                    }
                } catch (e) {
                    return {
                        sessionId: "",
                        windowId: "",
                        sessionStartTimestamp: 0,
                        lastActivityTimestamp: 0
                    }
                }
            }
            get isOptedOut() {
                return this.instance.has_opted_out_capturing()
            }
            get canCapture() {
                return W(this.instance.is_capturing) ? this.instance.is_capturing() : !this.isOptedOut
            }
            get isRateLimited() {
                var e;
                return !!(null == (e = this.instance.rateLimiter) ? void 0 : e.isClientRateLimited)
            }
            get projectToken() {
                return this.instance.config.token
            }
            getExtension(e) {
                let t;
                switch (e) {
                    case a6:
                    case "featureFlagsCommon":
                        t = this.instance.featureFlags;
                        break;
                    case a8:
                        t = this.instance.logs;
                        break;
                    case "surveys":
                        t = this.instance.surveys;
                        break;
                    case a5:
                        t = this.instance.autocapture
                }
                return t
            }
            capture(e, t, i) {
                if (!i)
                    return this.mr(this.instance.capture(e, t));
                let s = tk({
                    timestamp: i.timestamp,
                    uuid: i.uuid,
                    $set: i.set,
                    $set_once: i.setOnce
                }, "unload" === i.delivery ? {
                    transport: "sendBeacon",
                    send_instantly: !0
                } : {});
                return this.mr(this.instance.capture(e, t, s))
            }
            mr(e) {
                var t;
                return !Y(e) || !(null == (t = this.instance.rateLimiter) ? void 0 : t.lastEventRateLimited)
            }
            registerDynamicEventProperties(e) {
                return oS(this.instance.gr(e))
            }
            sendRequest(e) {
                var t = this;
                return ed(function* (e, i = {}) {
                    var s;
                    let r = null != (s = i.target) ? s : "api"
                        , n = i.query ? an(e, i.query) : e
                        , o = t.instance.requestRouter.endpointFor(r, n)
                        , a = {
                            method: i.method,
                            url: o,
                            data: i.body,
                            headers: i.headers,
                            timeout: i.timeoutMs,
                            fireCallbackOnDrop: !0,
                            transport: i.transport,
                            compression: i.compression,
                            compressionFallback: "flags" === i.target && "best-available" === i.compression ? M.Base64 : void 0,
                            timestampMode: i.sentAt
                        };
                    return "api" === r && "/i/v1/logs" === e && (a.batchKey = "logs"),
                        "sendBeacon" === i.transport ? (t.instance._send_request(a),
                        {
                            statusCode: 202
                        }) : new Promise(e => {
                            var i;
                            if (a.callback = e,
                                "flags" === r && (null == (i = t.instance.config.metrics) ? void 0 : i.flags)) {
                                let i;
                                a.onDispatch = () => {
                                    i = a9()
                                }
                                    ,
                                    a.callback = s => {
                                        Y(i) || t.yr(o, s, a9() - i),
                                            e(s)
                                    }
                            }
                            t.instance._send_request(a)
                        }
                        )
                }).apply(this, arguments)
            }
            yr(e, t, i) {
                try {
                    var s, r, n;
                    let o, a = t.statusCode || void 0, l = {
                        "server.address": (null != (s = null == (r = nJ(e)) ? void 0 : r.hostname) ? s : e).replace(/^\[(.*)\]$/, "$1")
                    };
                    a && (l["http.response.status_code"] = a);
                    let u = (o = t.error,
                        a ? 400 > a ? void 0 : String(a) : "AbortError" === (null == o ? void 0 : o.name) ? "timeout" : "_OTHER");
                    u && (l["error.type"] = u);
                    let h = nY();
                    h && (l["client.timezone"] = h),
                        null == (n = this.instance.metrics) || n.histogram("posthog.flags.request.duration", i, {
                            unit: "ms",
                            attributes: l,
                            bounds: a7
                        })
                } catch (e) {
                    sr.error("Failed to record the /flags request duration", e)
                }
            }
        }
        ;
    let li = {}
        , ls = 0
        , lr = () => { }
        , ln = 'Consent opt in/out is not valid with cookieless_mode="always" and will be ignored'
        , lo = "Surveys module not available"
        , la = "sanitize_properties is deprecated. Use before_send instead"
        , ll = "Invalid value for property_denylist config: "
        , lu = ["$recording_status", "$sdk_debug_recording_script_not_loaded", "$sdk_debug_replay_url_trigger_status", "$sdk_debug_replay_event_trigger_status", "$sdk_debug_replay_linked_flag_trigger_status", "$sdk_debug_replay_rrweb_error", "$sdk_debug_replay_internal_buffer_length", "$sdk_debug_replay_flushed_size"]
        , lh = ["$feature_flag_called", "$$heatmap", "$snapshot"]
        , lc = e => "$" === e.charAt(0) && !L(lh, e)
        , ld = /^[A-Za-z0-9_-]{1,400}$/
        , lp = /^fb\.[0-9]+\.[0-9]+\.[A-Za-z0-9_-]+(?:\.[A-Za-z0-9_-]+)?$/
        , lf = /^fb\.[0-9]+\.[0-9]+\.[0-9]+$/
        , lg = ["token", "distinct_id", re]
        , lv = "posthog"
        , l_ = [...aO].sort()[aO.length - 1]
        , lm = e => {
            var t;
            let i;
            return tk({
                api_host: "https://us.i.posthog.com",
                flags_api_host: null,
                ui_host: null,
                asset_host: null,
                token: "",
                autocapture: !0,
                cross_subdomain_cookie: function (e) {
                    let t = null == e ? void 0 : e.hostname;
                    if (!J(t))
                        return !1;
                    let i = t.split(".").slice(-2).join(".");
                    for (let e of rT)
                        if (i === e)
                            return !1;
                    return !0
                }(null == E ? void 0 : E.location),
                persistence: "localStorage+cookie",
                persistence_name: "",
                cookie_persisted_properties: [],
                loaded: lr,
                save_campaign_params: !0,
                custom_campaign_params: [],
                custom_blocked_useragents: [],
                save_referrer: !0,
                capture_pageleave: "if_capture_pageview",
                defaults: null != e ? e : "unset",
                __preview_deferred_init_extensions: !1,
                __preview_replay_sync_fetch: !0,
                __preview_external_dependency_versioned_paths: !1,
                __preview_cookie_wins_on_conflict: !1,
                debug: x && J(null == x ? void 0 : x.search) && -1 !== x.search.indexOf("__posthog_debug=true") || !1,
                cookie_expiration: 365,
                upgrade: !1,
                disable_session_recording: !1,
                disable_persistence: !1,
                disable_web_experiments: !0,
                disable_surveys: !1,
                disable_surveys_automatic_display: !1,
                disable_conversations: !1,
                disable_product_tours: !1,
                disableDeviceModel: !1,
                reuseAnonymousId: !1,
                disable_external_dependency_loading: !1,
                strict_script_versioning: "fallback",
                enable_recording_console_log: void 0,
                secure_cookie: "https:" === (null == y || null == (t = y.location) ? void 0 : t.protocol),
                ip: !1,
                opt_out_capturing_by_default: !1,
                opt_out_persistence_by_default: !1,
                opt_out_useragent_filter: !1,
                opt_out_capturing_persistence_type: "localStorage",
                consent_persistence_name: null,
                opt_out_capturing_cookie_prefix: null,
                opt_in_site_apps: !1,
                property_denylist: [],
                respect_dnt: !1,
                sanitize_properties: null,
                request_headers: {},
                request_batching: !0,
                properties_string_max_length: 65535,
                mask_all_element_attributes: !1,
                mask_all_text: !1,
                mask_personal_data_properties: !1,
                custom_personal_data_properties: [],
                advanced_disable_flags: !1,
                advanced_disable_decide: !1,
                advanced_disable_feature_flags: !1,
                advanced_disable_feature_flags_on_first_load: !1,
                advanced_only_evaluate_survey_feature_flags: !1,
                advanced_feature_flags_dedup_per_session: !1,
                advanced_enable_surveys: !1,
                advanced_disable_toolbar_metrics: !1,
                feature_flag_request_timeout_ms: 3e3,
                feature_flag_request_max_retries: 1,
                surveys_request_timeout_ms: 1e4,
                on_request_error(e) {
                    sr.error("Bad HTTP status: " + e.statusCode + " " + e.text)
                },
                get_device_id: e => e,
                capture_performance: void 0,
                name: "posthog",
                bootstrap: {},
                disable_compression: !1,
                session_idle_timeout_seconds: 1800,
                person_profiles: rf,
                before_send: void 0,
                get_current_url: void 0,
                request_queue_config: {
                    flush_interval_ms: 3e3
                },
                error_tracking: {},
                _onCapture: lr
            }, {
                rageclick: e && e >= "2026-05-30" ? {
                    content_ignorelist: nc,
                    ignore_text_selection: !0
                } : !e || "2025-11-30" > e || {
                    content_ignorelist: !0
                },
                capture_pageview: !e || "2025-05-24" > e || "history_change",
                session_recording: (i = {},
                    e && "unset" !== e && ("2025-11-30" > e || (i.strictMinimumDuration = !0),
                        "2026-05-30" > e || (i.canvasCapture = {
                            resolutionScale: .6
                        }),
                        "2026-06-25" > e || (i.streamNetworkBody = !0),
                        "2026-08-30" > e || (i.captureJsonLd = !0)),
                    i),
                external_scripts_inject_target: e && e >= "2026-01-30" ? "head" : "body",
                internal_or_test_user_hostname: e && e >= "2026-01-30" ? /^(localhost|127\.0\.0\.1)$/ : void 0,
                persistence_save_debounce_ms: e && e >= "2026-05-30" ? 250 : 0,
                split_storage: !(!e || "2026-05-30" > e),
                detect_google_search_app: !(!e || "2026-05-30" > e),
                disable_capture_url_hashes: !(!e || "2026-06-25" > e),
                cookieWinsOnConflict: !(!e || "unset" === e || "2026-08-29" > e)
            })
        }
        , ly = [["process_person", "person_profiles"], ["xhr_headers", "request_headers"], ["cookie_name", "persistence_name"], ["disable_cookie", "disable_persistence"], ["__preview_disable_beacon", "disable_beacon"], ["store_google", "save_campaign_params"], ["verbose", "debug"], ["__preview_cookie_wins_on_conflict", "cookieWinsOnConflict"]]
        , lb = e => {
            let t = {};
            for (let [i, s] of ly)
                Y(e[i]) || (t[s] = e[i]);
            let i = rE({}, t, e)
                , s = e.__preview_external_dependency_versioned_paths;
            return Y(s) || (Y(e.strict_script_versioning) && (i.strict_script_versioning = !!s),
                J(s) && Y(e.asset_host) && (i.asset_host = s)),
                q(e.property_blacklist) && (Y(e.property_denylist) ? i.property_denylist = e.property_blacklist : q(e.property_denylist) ? i.property_denylist = [...e.property_blacklist, ...e.property_denylist] : sr.error(ll + e.property_denylist)),
                i
        }
        ;
    var lw = class {
        constructor() {
            this.__forceAllowLocalhost = !1,
                this.Ih = !1
        }
        get Mh() {
            return this.__forceAllowLocalhost
        }
        set Mh(e) {
            sr.error("WebPerformanceObserver is deprecated and has no impact on network capture. Use `_forceAllowLocalhostNetworkCapture` on `posthog.sessionRecording`"),
                this.__forceAllowLocalhost = e
        }
    }
        , lE = class e {
            Eh(e) {
                if (!e)
                    return;
                let t = this.Ah.indexOf(e);
                -1 !== t && this.Ah.splice(t, 1)
            }
            Rh(e, t) {
                var i;
                return this.Eh(e),
                    this.Ah.push(t),
                    null == (i = t.initialize) || i.call(t),
                    t
            }
            Ph() {
                return "always" === this.config.cookieless_mode || "on_reject" === this.config.cookieless_mode && this.consent.isRejected()
            }
            Oh() {
                if (this.Fh || !this.Dh || !("capture_pageview" in this.Dh) || tk(tk({}, e.__defaultExtensionClasses), this.config.__extensionClasses).historyAutocapture)
                    return;
                let t = this.config.capture_pageview;
                ("history_change" === t || G(t) && (t.path || t.search || t.hash && !this.config.disable_capture_url_hashes)) && (this.Fh = !0,
                    sr.warn("capture_pageview is set to capture history changes, but the history autocapture extension is not loaded, so only the first pageview of each page load is captured. With the slim bundle, pass __extensionClasses: { historyAutocapture: AnalyticsExtensions.historyAutocapture } from 'posthog-js/dist/extension-bundles', or set capture_pageview: true to capture page loads only."))
            }
            Lh() {
                let e, t, i;
                if (this.Nh || this.config.reuseAnonymousId || this.config.segment || this.Ph())
                    return;
                let s = "memory" === this.config.persistence || "sessionStorage" === this.config.persistence;
                (s || this.config.disable_persistence) && (this.jh || (s ? (e = `persistence is set to '${this.config.persistence}'`,
                    t = "memory" === this.config.persistence ? "on every page load" : "for every new browser tab or window",
                    i = "Either set persistence to 'localStorage+cookie', keep this persistence and pass a stable ID through bootstrap.distinctID, or enable reuseAnonymousId.") : (e = "persistence is disabled (disable_persistence is true)",
                        t = "on every page load",
                        i = "Either set disable_persistence to false, keep persistence disabled and pass a stable ID through bootstrap.distinctID, or enable reuseAnonymousId."),
                    this.Nh = !0,
                    console.warn("[PostHog.js]", `${e} but no bootstrap.distinctID was provided. PostHog will mint a new distinct ID ${t}, so calling identify() merges a new ID onto the person each time. A person can then pass the distinct-ID limit and its events stop appearing on person pages and the session tab. ${i}`)))
            }
            qh() {
                let e = this.persistence;
                if (!e || this.Bh)
                    return;
                if (this.Ph())
                    return void ("on_reject" === this.config.cookieless_mode && "$posthog_cookieless" !== this.get_distinct_id() && (this.zh(),
                        this.Hh()));
                if ("$posthog_cookieless" !== this.get_distinct_id())
                    return;
                this.Uh() || e.load(!0);
                let t = this.get_distinct_id();
                if (!t || "$posthog_cookieless" === t) {
                    let t = this.config.get_device_id(rF());
                    this.register({
                        distinct_id: t,
                        $device_id: t
                    }),
                        e.set_property(s2, rd)
                }
                this.zh()
            }
            get decideEndpointWasHit() {
                var e, t;
                return null != (e = null == (t = this.featureFlags) ? void 0 : t.hasLoadedFlags) && e
            }
            get flagsEndpointWasHit() {
                var e, t;
                return null != (e = null == (t = this.featureFlags) ? void 0 : t.hasLoadedFlags) && e
            }
            constructor() {
                var t;
                this.Ih = !1,
                    this.Wh = !1,
                    this.Vh = !1,
                    this.webPerformance = new lw,
                    this.Gh = !1,
                    this.version = I.LIB_VERSION,
                    this.Qh = new Set,
                    this.Jh = "",
                    this.vr = new aT,
                    this.Ah = [],
                    this.Zh = [],
                    this.Kh = !1,
                    this.jh = !1,
                    this.Nh = !1,
                    this.Fh = !1,
                    this.Bh = !1,
                    this._calculate_event_properties = this.calculateEventProperties.bind(this),
                    this.config = lm(),
                    this.SentryIntegration = nH,
                    this.sentryIntegration = e => {
                        let t;
                        return t = nU(this, e),
                        {
                            name: nj,
                            processEvent: e => t(e)
                        }
                    }
                    ,
                    this.__request_queue = [],
                    this.__loaded = !1,
                    this.analyticsDefaultEndpoint = "/e/",
                    this.Yh = !1,
                    this.Xh = null,
                    this.ed = null,
                    this.nd = null,
                    this.scrollManager = new aS(this),
                    this.pageViewManager = new nB(this),
                    this.rateLimiter = new oP(this),
                    this.requestRouter = new aB(this),
                    this.consent = new r2(this),
                    this.externalIntegrations = new aK(this);
                const i = null != (t = e.__defaultExtensionClasses) ? t : {};
                this.featureFlags = i.featureFlags && new i.featureFlags(this),
                    this.toolbar = i.toolbar && new i.toolbar(this),
                    this.surveys = i.surveys && new i.surveys(this),
                    this.conversations = i.conversations && new i.conversations(this),
                    this.logs = i.logs && new i.logs(this),
                    this.metrics = i.metrics && new i.metrics(this),
                    this.experiments = i.experiments && new i.experiments(this),
                    this.exceptions = i.exceptions && new i.exceptions(this),
                    this.people = {
                        set: (e, t, i) => {
                            let s = J(e) ? {
                                [e]: t
                            } : e;
                            this.setPersonProperties(s),
                                null == i || i({})
                        }
                        ,
                        set_once: (e, t, i) => {
                            let s = J(e) ? {
                                [e]: t
                            } : e;
                            this.setPersonProperties(void 0, s),
                                null == i || i({})
                        }
                    },
                    this.on("eventCaptured", e => sr.info(`send "${null == e ? void 0 : e.event}"`, e))
            }
            init(t, i, s) {
                if (s && s !== lv) {
                    var r;
                    let n = null != (r = li[s]) ? r : new e;
                    return n._init(t, i, s),
                        li[s] = n,
                        li[lv][s] = n,
                        n
                }
                return this._init(t, i, s)
            }
            _init(e, t = {}, i) {
                var s, r, n, o;
                let a = J(e) ? e.trim() : "";
                if (!a)
                    return sr.critical("PostHog was initialized without a token. This likely indicates a misconfiguration. Please check the first argument passed to posthog.init()"),
                        this;
                if (this.__loaded)
                    return a !== (null == (o = this.config) ? void 0 : o.token) ? console.warn("[PostHog.js]", `You have already initialized PostHog with a different project token! Re-initializing is a no-op, so events will keep going to the project this instance was initialized with. To capture into a second project, load PostHog once, then initialize a named instance after the SDK has loaded, e.g. posthog.init('${a}', { ... }, 'project2')`) : console.warn("[PostHog.js]", "You have already initialized PostHog! Re-initializing is a no-op"),
                        this;
                this.__loaded = !0,
                    this.config = lm(t.defaults),
                    t.debug = this.sd(t.debug),
                    this.Dh = t,
                    this.rd = [],
                    t.person_profiles ? this.ed = t.person_profiles : t.process_person && (this.ed = t.process_person);
                let l = lm(t.defaults)
                    , u = lb(t)
                    , h = rE({}, l, u, {
                        name: i,
                        token: a
                    });
                G(l.rageclick) && G(u.rageclick) && (h.rageclick = rE({}, l.rageclick, u.rageclick)),
                    G(l.session_recording) && G(u.session_recording) && (h.session_recording = rE({}, l.session_recording, u.session_recording)),
                    this.set_config(h),
                    this.config.on_xhr_error && sr.error("on_xhr_error is deprecated. Use on_request_error instead"),
                    this.compression = t.disable_compression ? void 0 : om.GZipJS;
                let c = this.Uh()
                    , d = !this.Ph();
                if (this.persistence = new o_(this.config, c, !0, d),
                    this.sessionPersistence = "sessionStorage" === this.config.persistence || "memory" === this.config.persistence ? this.persistence : new o_(tk(tk({}, this.config), {}, {
                        persistence: "sessionStorage"
                    }), c, !1, d),
                    this.Jh = "ph_" + (this.config.persistence_name || this.config.token) + "_session_registered_properties",
                    "memory" !== this.config.persistence && !c && r1.Ot()) {
                    let e = r1.Ft(this.Jh);
                    q(e) && e.forEach(e => {
                        J(e) && this.Qh.add(e)
                    }
                    )
                } else
                    r1.Dt(this.Jh);
                let p = tk({}, this.persistence.props)
                    , f = tk({}, this.sessionPersistence.props);
                this.register({
                    $initialization_time: (new Date).toISOString()
                }),
                    this.od = new aw((e, t) => this.ld(e, t), this.config.request_queue_config),
                    this.ad = new ax(this),
                    this.__request_queue = [];
                let g = this.Ph();
                g || (this.sessionManager = new aR(this),
                    this.sessionPropsManager = new a$(this, this.sessionManager, this.persistence),
                    this.sessionManager.onSessionId((e, t, i) => {
                        ((null == i ? void 0 : i.activityTimeout) || (null == i ? void 0 : i.sessionPastMaximumLength) || (null == i ? void 0 : i.crossTabAdoption)) && this.ud()
                    }
                    )),
                    this.hd(),
                    this.config.__preview_deferred_init_extensions ? (sr.info("Deferring extension initialization to improve startup performance"),
                        this.dd = setTimeout(() => {
                            this.dd = void 0,
                                this.vd(g)
                        }
                            , 0)) : (sr.info("Initializing extensions synchronously"),
                                this.vd(g)),
                    I.DEBUG = I.DEBUG || this.config.debug,
                    I.DEBUG && sr.info("Starting in debug mode", {
                        this: this,
                        config: t,
                        thisC: tk({}, this.config),
                        p: p,
                        s: f
                    }),
                    !this.config.identity_distinct_id || (null == (s = t.bootstrap) ? void 0 : s.distinctID) || (t.bootstrap = tk(tk({}, t.bootstrap), {}, {
                        distinctID: this.config.identity_distinct_id,
                        isIdentifiedID: !0
                    }));
                let v = null == (r = t.bootstrap) ? void 0 : r.distinctID;
                if (this.jh = !!v && !K(v),
                    null == (n = t.bootstrap) ? void 0 : n.distinctID) {
                    let e = t.bootstrap.distinctID
                        , i = this.get_distinct_id()
                        , s = this.persistence.get_property(s2);
                    if (t.bootstrap.isIdentifiedID && null != i && i !== e && "anonymous" === s)
                        this.identify(e);
                    else if (t.bootstrap.isIdentifiedID && null != i && i !== e && "identified" === s)
                        sr.warn("Bootstrap distinctID differs from an already-identified user. The existing identity is preserved. Call reset() before reinitializing if you intend to switch users.");
                    else {
                        let i = this.config.get_device_id(rF())
                            , s = t.bootstrap.isIdentifiedID ? i : e;
                        this.persistence.set_property(s2, t.bootstrap.isIdentifiedID ? rp : rd),
                            this.register({
                                distinct_id: e,
                                $device_id: s
                            })
                    }
                }
                if (g)
                    this.register_once({
                        distinct_id: s7,
                        $device_id: null
                    }, "");
                else if (!this.get_distinct_id()) {
                    let e = this.config.get_device_id(rF());
                    this.register_once({
                        distinct_id: e,
                        $device_id: e
                    }, ""),
                        this.persistence.set_property(s2, rd)
                }
                return rP(y, "onpagehide" in self ? "pagehide" : "unload", this._handle_unload.bind(this), {
                    passive: !1
                }),
                    rP(y, "pageshow", e => {
                        if (this.Wh = !1,
                            !this.Vh) {
                            var t;
                            if (e.persisted && this.persistence) {
                                let e = this.persistence.get_property(sA)
                                    , t = this.persistence.get_property(s2);
                                this.persistence.load(),
                                    this.fd() || e === this.persistence.get_property("distinct_id") && t === this.persistence.get_property("$user_state") || this.pd()
                            }
                            null == (t = this.ad) || t.resume()
                        }
                    }
                    ),
                    t.segment ? nz(this, () => this.gd()) : this.gd(),
                    W(this.config._onCapture) && this.config._onCapture !== lr && (sr.warn("onCapture is deprecated. Please use `before_send` instead"),
                        this.on("eventCaptured", e => this.config._onCapture(e.event, e))),
                    this.config.ip && sr.warn('The `ip` config option has NO EFFECT AT ALL and has been deprecated. Use a custom transformation or "Discard IP data" project setting instead. See https://posthog.com/tutorials/web-redact-properties#hiding-customer-ip-address for more information.'),
                    this.config.disableDeviceModel || (function () {
                        return aI.apply(this, arguments)
                    }
                    )().then(e => {
                        e && this.register({
                            [sF]: e
                        })
                    }
                    ).catch(lr),
                    this
            }
            md(e) {
                return J(e.name) && W(e.setup)
            }
            yd(e, t) {
                var i = this;
                this.md(e) ? t.push(ed(function* () {
                    try {
                        yield e.setup(i.bd())
                    } catch (i) {
                        sr.error(`Failed to set up extension "${e.name}"`, i);
                        try {
                            var t;
                            yield null == (t = e.dispose) ? void 0 : t.call(e)
                        } catch (t) {
                            sr.error(`Failed to dispose extension "${e.name}"`, t)
                        }
                    }
                })) : this.Ah.push(e)
            }
            hd() {
                var t, i, s, r, n, o, a = this;
                let l = null != (r = null == (n = this.config.__extensionClasses) ? void 0 : n.featureFlags) ? r : null == (o = e.__defaultExtensionClasses) ? void 0 : o.featureFlags;
                if (l)
                    if (this.featureFlags && this.featureFlags instanceof l || (null == (t = this._d) || t.call(this),
                        this._d = void 0,
                        this.featureFlags = new l(this)),
                        W(this.featureFlags.onReloading) && W(this.featureFlags.setup)) {
                        if (!this._d) {
                            this._d = this.featureFlags.onReloading(() => {
                                this.vr.emit("featureFlagsReloading", !0)
                            }
                            );
                            let e = this.featureFlags;
                            ed(function* () {
                                try {
                                    yield e.setup(a.bd())
                                } catch (i) {
                                    sr.error("Failed to set up feature flags", i);
                                    let t = a._d;
                                    a._d = void 0;
                                    try {
                                        null == t || t()
                                    } catch (e) {
                                        sr.error("Failed to unsubscribe feature flag reloading", e)
                                    }
                                    try {
                                        yield e.dispose()
                                    } catch (e) {
                                        sr.error("Failed to dispose feature flags", e)
                                    }
                                }
                            })()
                        }
                    } else
                        null == (i = (s = this.featureFlags).initialize) || i.call(s)
            }
            vd(t) {
                var i, s, r, n, o, a, l, u;
                let h = performance.now()
                    , c = tk(tk({}, e.__defaultExtensionClasses), this.config.__extensionClasses)
                    , d = [];
                c.exceptions && this.Ah.push(this.exceptions = null != (i = this.exceptions) ? i : new c.exceptions(this)),
                    c.historyAutocapture && this.Ah.push(this.historyAutocapture = new c.historyAutocapture(this)),
                    this.Oh(),
                    c.tracingHeaders && this.Ah.push(this.tracingHeaders = new c.tracingHeaders(this)),
                    c.siteApps && this.Ah.push(this.siteApps = new c.siteApps(this)),
                    c.sessionRecording && !t && this.Ah.push(this.sessionRecording = new c.sessionRecording(this)),
                    this.config.disable_scroll_properties || d.push(() => {
                        this.scrollManager.startMeasuringScrollPosition()
                    }
                    ),
                    c.autocapture && this.yd(this.autocapture = new c.autocapture(this), d),
                    c.surveys && this.yd(this.surveys = null != (s = this.surveys) ? s : new c.surveys(this), d),
                    c.logs && this.yd(this.logs = null != (r = this.logs) ? r : new c.logs(this), d),
                    c.metrics && this.Ah.push(this.metrics = null != (n = this.metrics) ? n : new c.metrics(this)),
                    c.conversations && this.Ah.push(this.conversations = null != (o = this.conversations) ? o : new c.conversations(this)),
                    c.productTours && this.Ah.push(this.productTours = new c.productTours(this)),
                    c.heatmaps && this.Ah.push(this.heatmaps = new c.heatmaps(this)),
                    c.webVitalsAutocapture && this.Ah.push(this.webVitalsAutocapture = new c.webVitalsAutocapture(this)),
                    c.exceptionObserver && this.Ah.push(this.exceptionObserver = new c.exceptionObserver(this)),
                    c.deadClicksAutocapture && this.Ah.push(this.deadClicksAutocapture = new c.deadClicksAutocapture(this, nN)),
                    c.toolbar && this.Ah.push(this.toolbar = null != (a = this.toolbar) ? a : new c.toolbar(this)),
                    c.experiments && this.Ah.push(this.experiments = null != (l = this.experiments) ? l : new c.experiments(this)),
                    c.webMCP && this.Ah.push(this.webMCP = null != (u = this.webMCP) ? u : new c.webMCP(this)),
                    this.Ah.forEach(e => {
                        e.initialize && d.push(() => {
                            var t;
                            null == (t = e.initialize) || t.call(e)
                        }
                        )
                    }
                    ),
                    d.push(() => {
                        if (this.wd) {
                            let e = this.wd;
                            this.wd = void 0,
                                this.Ah.forEach(t => {
                                    var i;
                                    return null == (i = t.onRemoteConfig) ? void 0 : i.call(t, e)
                                }
                                )
                        }
                    }
                    ),
                    this.kd(d, h)
            }
            kd(e, t) {
                for (; e.length > 0;) {
                    if (this.config.__preview_deferred_init_extensions && performance.now() - t >= 30 && e.length > 0)
                        return void (this.dd = setTimeout(() => {
                            this.dd = void 0,
                                this.kd(e, t)
                        }
                            , 0));
                    let i = e.shift();
                    if (i)
                        try {
                            i()
                        } catch (e) {
                            sr.error("Error initializing extension:", e)
                        }
                }
                let i = Math.round(performance.now() - t);
                this.register_for_session({
                    [rt]: this.config.__preview_deferred_init_extensions ? "deferred" : "synchronous",
                    [ri]: i
                }),
                    this.config.__preview_deferred_init_extensions && sr.info(`PostHog extensions initialized (${i}ms)`)
            }
            _c(e) {
                if (!E || !E.body)
                    return sr.info("document not ready yet, trying again in 500 milliseconds..."),
                        void setTimeout(() => {
                            this._c(e)
                        }
                            , 500);
                if (this.config.__preview_deferred_init_extensions && (this.wd = e),
                    this.pr = e,
                    this.compression = void 0,
                    e.ok) {
                    var t;
                    let i = e.config;
                    i.supportedCompression && !this.config.disable_compression && (this.compression = L(i.supportedCompression, om.GZipJS) ? om.GZipJS : L(i.supportedCompression, om.Base64) ? om.Base64 : void 0),
                        (null == (t = i.analytics) ? void 0 : t.endpoint) && (this.analyticsDefaultEndpoint = i.analytics.endpoint)
                }
                this.set_config({
                    person_profiles: this.ed ? this.ed : rf
                }),
                    this.vr.emit("extensionsRemoteConfig", e),
                    this.Ah.forEach(t => {
                        var i;
                        return null == (i = t.onRemoteConfig) ? void 0 : i.call(t, e)
                    }
                    )
            }
            gd() {
                try {
                    this.config.loaded(this)
                } catch (e) {
                    sr.critical("`loaded` function failed", e)
                }
                if (this.Sd(),
                    this.config.internal_or_test_user_hostname && (null == x ? void 0 : x.hostname)) {
                    let e = x.hostname
                        , t = this.config.internal_or_test_user_hostname;
                    ("string" == typeof t ? e === t : t.test(e)) && this.setInternalOrTestUser()
                }
                this.config.capture_pageview && setTimeout(() => {
                    (this.consent.isOptedIn() || this.Ph()) && this.xd()
                }
                    , 1),
                    this.$d = new oO(this),
                    this.$d.load()
            }
            Sd() {
                var e;
                this.is_capturing() && this.config.request_batching && (null == (e = this.od) || e.enable())
            }
            _dom_loaded() {
                this.is_capturing() && rb(this.__request_queue, e => this.ld(e)),
                    this.__request_queue = [],
                    this.Sd()
            }
            _handle_unload() {
                var e, t, i, s, r, n;
                this.Wh = !0,
                    null == (e = this.surveys) || null == (t = e.handlePageUnload) || t.call(e),
                    null == (i = this.metrics) || i.flush("sendBeacon"),
                    this.config.request_batching ? (this.Cd() && this.capture(r_),
                        null == (s = this.logs) || s.flushLogs("sendBeacon"),
                        null == (r = this.od) || r.unload(),
                        null == (n = this.ad) || n.unload()) : this.Cd() && this.capture(r_, null, {
                            transport: "sendBeacon"
                        })
            }
            _send_request(e) {
                ab(this, e)
            }
            ld(e, t) {
                this.ad ? this.ad.retriableRequest(e, t) : this._send_request(t ? tk(tk({}, e), {}, {
                    transport: t
                }) : e)
            }
            _execute_array(e) {
                ls++;
                try {
                    let t, i = [], s = [], r = [];
                    rb(e, e => {
                        if (e)
                            if (t = e[0],
                                q(t))
                                r.push(e);
                            else if (W(e))
                                try {
                                    e.call(this)
                                } catch (t) {
                                    sr.error("Error executing queued PostHog call", e, t)
                                }
                            else
                                q(e) && "alias" === t ? i.push(e) : q(e) && -1 !== t.indexOf("capture") && W(this[t]) ? r.push(e) : s.push(e)
                    }
                    );
                    let n = function (e, t) {
                        rb(e, function (e) {
                            try {
                                if (q(e[0])) {
                                    let i = t;
                                    rw(e, function (e) {
                                        i = i[e[0]].apply(i, e.slice(1))
                                    })
                                } else
                                    t[e[0]].apply(t, e.slice(1))
                            } catch (t) {
                                sr.error("Error executing queued PostHog call", e, t)
                            }
                        })
                    };
                    n(i, this),
                        n(s, this),
                        n(r, this)
                } finally {
                    ls--
                }
            }
            push(t) {
                if (ls > 0 && q(t) && J(t[0])) {
                    let i = e.prototype[t[0]];
                    return void (W(i) && i.apply(this, t.slice(1)))
                }
                this._execute_array([t])
            }
            get Td() {
                return {
                    property: sL,
                    persistenceKey: sD,
                    cookieName: "_fbc",
                    pattern: lp,
                    register: (e, t) => {
                        var i;
                        return null == (i = this.persistence) ? void 0 : i.register({
                            [sD]: {
                                value: e,
                                delivered: t
                            }
                        })
                    }
                    ,
                    unregister: () => {
                        var e;
                        return null == (e = this.persistence) ? void 0 : e.unregister(sD)
                    }
                }
            }
            get Id() {
                return {
                    property: sz,
                    persistenceKey: sj,
                    cookieName: "_fbp",
                    pattern: lf,
                    register: (e, t) => {
                        var i;
                        return null == (i = this.persistence) ? void 0 : i.register({
                            [sj]: {
                                value: e,
                                delivered: t
                            }
                        })
                    }
                    ,
                    unregister: () => {
                        var e;
                        return null == (e = this.persistence) ? void 0 : e.unregister(sj)
                    }
                }
            }
            Md(e) {
                var t;
                let i = null == (t = this.persistence) ? void 0 : t.get_property(e.persistenceKey);
                return J(i) && e.pattern.test(i) ? {
                    value: i,
                    delivered: !1
                } : G(i) && J(i.value) && e.pattern.test(i.value) ? {
                    value: i.value,
                    delivered: !0 === i.delivered
                } : void 0
            }
            Ed(e, t, i) {
                return t === (null == i ? void 0 : i.value) ? {
                    value: t,
                    pending: !i.delivered
                } : (e.register(t, !1),
                {
                    value: t,
                    pending: !0
                })
            }
            Ad(e) {
                if (!this.config.save_campaign_params || this.Ph())
                    return;
                let t = rO(e.cookieName);
                return J(t) && e.pattern.test(t) ? t : void 0
            }
            Rd(e, t, i, s) {
                if (!this.persistence)
                    return;
                let r = this.Td
                    , n = this.Md(r);
                if (s)
                    return void r.unregister();
                if (i)
                    return J(t) && lp.test(t) ? this.Ed(r, t, n) : void r.unregister();
                let o = J(e) && ld.test(e) ? e : void 0
                    , a = this.Ad(r);
                return a && ((e, t, i) => {
                    let s = e.split(".");
                    if (t)
                        return s[3] === t;
                    if (!i)
                        return !0;
                    let r = i.value.split(".");
                    return s[3] === r[3] || Number(s[2]) > Number(r[2])
                }
                )(a, o, n) ? this.Ed(r, a, n) : o ? (null == n ? void 0 : n.value.split(".")[3]) === o ? {
                    value: n.value,
                    pending: !n.delivered
                } : this.Ed(r, `fb.1.${Date.now()}.${o}`, n) : n ? {
                    value: n.value,
                    pending: !n.delivered
                } : void 0
            }
            Pd(e, t, i) {
                if (!this.persistence)
                    return;
                let s = this.Id
                    , r = this.Md(s);
                if (i)
                    return void s.unregister();
                if (t)
                    return J(e) && lf.test(e) ? this.Ed(s, e, r) : void s.unregister();
                let n = this.Ad(s);
                return n ? this.Ed(s, n, r) : r ? {
                    value: r.value,
                    pending: !r.delivered
                } : void 0
            }
            Od(e) {
                if (!this.persistence)
                    return;
                let t = ({ channel: e, value: t }) => {
                    let i = this.Md(e);
                    return (null == i ? void 0 : i.value) === t && !i.delivered
                }
                    , i = e.filter(t);
                i.length && (this.persistence.refreshMetaIdentifiers(),
                    i.filter(t).forEach(({ channel: e, value: t }) => e.register(t, !0)))
            }
            capture(e, t, i) {
                var s, r, n, o, a, l, u, h, c;
                let d, p;
                if (!(this.__loaded && this.persistence && this.sessionPersistence && this.od))
                    return void sr.uninitializedWarning("posthog.capture");
                if (!this.is_capturing())
                    return void sr.info(`Event "${e}" was not captured because capturing is disabled (opted out or consent pending).`);
                if (Y(e) || !J(e))
                    return void sr.error("No event name provided to posthog.capture");
                if (this.qh(),
                    "$snapshot" === e && this.Ph())
                    return;
                let f = !this.config.opt_out_useragent_filter && this._is_bot();
                if (f && !this.config.__preview_capture_bot_pageviews)
                    return this.Ih || (this.Ih = !0,
                        console.warn('[PostHog.js] Events are being dropped because the user agent looks like a bot (first dropped event: "' + e + '"). Set `opt_out_useragent_filter: true` to capture them, e.g. in end-to-end tests. Note that logs from `captureLog` are not subject to this filter.')),
                        void sr.info(`Event "${e}" was not captured because the user agent looks like a bot. Set \`opt_out_useragent_filter: true\` to capture it.`);
                let g = (null == i ? void 0 : i.skip_client_rate_limiting) ? void 0 : this.rateLimiter.clientRateLimitContext();
                if (null == g ? void 0 : g.isRateLimited)
                    return void sr.critical("This capture call is ignored due to client rate limiting.");
                (null == t ? void 0 : t.$current_url) && !J(null == t ? void 0 : t.$current_url) && (sr.error("Invalid `$current_url` property provided to `posthog.capture`. Input must be a string. Ignoring provided value."),
                    null == t || delete t.$current_url),
                    "$exception" !== e || (null == i ? void 0 : i.Fd) || sr.warn("Using `posthog.capture('$exception')` is unreliable because it does not attach required metadata. Use `posthog.captureException(error)` instead, which attaches required metadata automatically."),
                    this.sessionPersistence.update_search_keyword(),
                    this.config.save_campaign_params && (d = this.sessionPersistence.update_campaign_params()),
                    this.config.save_referrer && this.sessionPersistence.update_referrer_info(),
                    (this.config.save_campaign_params || this.config.save_referrer) && this.persistence.set_initial_person_info();
                let v = new Date
                    , _ = (null == i ? void 0 : i.timestamp) || v
                    , m = tv(null == i ? void 0 : i.uuid, rF)
                    , y = {
                        uuid: m,
                        event: e,
                        properties: this.calculateEventProperties(e, t || {}, _, m)
                    };
                "$pageview" === e && this.config.__preview_capture_bot_pageviews && f && (y.event = "$bot_pageview",
                    y.properties.$browser_type = "bot"),
                    g && (y.properties.$lib_rate_limit_remaining_tokens = g.remainingTokens);
                let b = "$feature_flag_called" === e && !1 === y.properties.$feature_flag_has_experiment && !0 === this.get_property("$minimal_flag_called_events");
                (null == i ? void 0 : i.$set) && !b && (y.$set = null == i ? void 0 : i.$set);
                let w = G(null == t ? void 0 : t.$set) ? t.$set : void 0
                    , E = q(null == t ? void 0 : t.$unset) ? t.$unset : []
                    , x = (null == i ? void 0 : i.$unset) || []
                    , S = e => {
                        var t;
                        let s = !!(null == i ? void 0 : i.$set) && e in i.$set;
                        return {
                            hasProvided: s || !!w && e in w,
                            provided: s ? null == i || null == (t = i.$set) ? void 0 : t[e] : null == w ? void 0 : w[e],
                            unset: -1 !== E.indexOf(e) || -1 !== x.indexOf(e)
                        }
                    }
                    ;
                this.persistence.refreshMetaIdentifiersBeforeCapture();
                let k = S(sL)
                    , $ = S(sz)
                    , T = [{
                        channel: this.Td,
                        hasProvided: k.hasProvided,
                        update: this.Rd(null == d ? void 0 : d.fbclid, k.provided, k.hasProvided, k.unset)
                    }, {
                        channel: this.Id,
                        hasProvided: $.hasProvided,
                        update: this.Pd($.provided, $.hasProvided, $.unset)
                    }];
                for (let { channel: e, hasProvided: t, update: i } of T)
                    i && !0 === y.properties.$process_person_profile && i.pending && !t && !b && (y.$set = tk({
                        [e.property]: i.value
                    }, y.$set));
                let P = null == i ? void 0 : i.$unset;
                P && (y.$unset = P);
                let R = b ? void 0 : this.Dd(null == i ? void 0 : i.$set_once, e !== ry, e === rm);
                if (R && (y.$set_once = R),
                    (null == i ? void 0 : i._noTruncate) || (o = this.config.properties_string_max_length,
                        l = y,
                        u = e => J(e) ? e.slice(0, o) : e,
                        p = new Set,
                        y = function e(t, i) {
                            let s;
                            if (t !== Object(t))
                                return u(t);
                            if (!p.has(t)) {
                                if (p.add(t),
                                    q(t))
                                    s = [],
                                        rb(t, t => {
                                            s.push(e(t))
                                        }
                                        );
                                else {
                                    let i = {};
                                    rw(eo(t) ? r$(t) : t, (t, s) => {
                                        p.has(t) || (i[s] = e(t, s))
                                    }
                                    ),
                                        s = i
                                }
                                return s
                            }
                        }(l)),
                    y.timestamp = _,
                    Y(null == i ? void 0 : i.timestamp) || (y.properties.$event_time_override_provided = !0,
                        y.properties.$event_time_override_system_time = v),
                    b && (y.properties = ((e, t = []) => {
                        let i = {}
                            , s = t => {
                                void 0 !== e[t] && (i[t] = e[t])
                            }
                            ;
                        return t7.forEach(s),
                            t.forEach(s),
                            i
                    }
                    )(y.properties, lg)),
                    e === ow.DISMISSED || e === ow.SENT) {
                    let i, s = null == t ? void 0 : t[oE.SURVEY_ID], r = null == t ? void 0 : t[oE.SURVEY_ITERATION];
                    aW({
                        id: s,
                        current_iteration: r
                    }),
                        y.$set = tk(tk({}, y.$set), {}, {
                            [(h = {
                                id: s,
                                current_iteration: r
                            },
                                c = e === ow.SENT ? "responded" : "dismissed",
                                i = `$survey_${c}/${h.id}`,
                                h.current_iteration && h.current_iteration > 0 && (i = `$survey_${c}/${h.id}/${h.current_iteration}`),
                                i)]: !0
                        })
                } else
                    e === ow.SHOWN && (y.$set = tk(tk({}, y.$set), {}, {
                        [oE.SURVEY_LAST_SEEN_DATE]: (new Date).toISOString()
                    }));
                if (e === ok.SHOWN) {
                    let e = null == t ? void 0 : t[o$.TOUR_TYPE];
                    e && (y.$set = tk(tk({}, y.$set), {}, {
                        [`${o$.TOUR_LAST_SEEN_DATE}/${e}`]: (new Date).toISOString()
                    }))
                }
                let O = tk(tk({}, y.properties.$set), y.$set);
                if (V(O) || this.setPersonPropertiesForFlags(O),
                    !X(this.config.before_send)) {
                    let e = this.Ls(y);
                    if (!e)
                        return;
                    (y = e).uuid = tv(y.uuid, rF)
                }
                this.sessionRecording && !this.Kh && lc(e) && (this.Kh = !0,
                    setTimeout(() => this.Kh = !1, 3e4));
                let C = [];
                T.forEach(({ channel: e, update: t }) => {
                    var i, s, r;
                    let n = null != (i = null == (s = y.$set) ? void 0 : s[e.property]) ? i : G(null == (r = y.properties) ? void 0 : r.$set) ? y.properties.$set[e.property] : void 0;
                    (null == t ? void 0 : t.pending) && n === t.value && C.push({
                        channel: e,
                        value: t.value
                    })
                }
                ),
                    this.vr.emit("eventCaptured", y);
                let I = null != (s = null == i ? void 0 : i._url) ? s : this.requestRouter.endpointFor("api", this.analyticsDefaultEndpoint)
                    , A = "recordings" === (null == i ? void 0 : i._batchKey) || /\/s\/(?:\?|$)/.test(I)
                    , M = tk(tk(tk({
                        method: "POST",
                        url: I,
                        data: y,
                        compression: "best-available",
                        preferSyncCompression: null == i ? void 0 : i.send_instantly,
                        timestampMode: A ? "body" : "capture-body",
                        batchKey: null == i ? void 0 : i._batchKey
                    }, A && (null == (r = y.properties) ? void 0 : r.$session_id) ? {
                        batchGroup: y.properties.$session_id + (y.properties.$window_id ? `-${y.properties.$window_id}` : "")
                    } : {}), (null == i ? void 0 : i.transport) ? {
                        transport: i.transport
                    } : {}), C.length ? {
                        fireCallbackOnDrop: !0,
                        callback: e => {
                            e.statusCode >= 200 && 300 > e.statusCode && this.Od(C)
                        }
                    } : {});
                if (!this.config.request_batching || i && !(null == i ? void 0 : i._batchKey) || (null == i ? void 0 : i.send_instantly)) {
                    let e;
                    !M.transport && !M.callback && V(null != (a = this.config.request_headers) ? a : {}) && this.Wh && (e = "sendBeacon"),
                        this.ld(M, e)
                } else
                    this.od.enqueue(M);
                return null == (n = this.featureFlags) || n.sendFlagCallsPendingCapture(),
                    y
            }
            _addCaptureHook(e) {
                return this.on("eventCaptured", t => e(t.event, t))
            }
            getExtension(e) {
                var t;
                return null == (t = this.Ld) ? void 0 : t.getExtension(e)
            }
            bd() {
                var e;
                return null != (e = this.Ld) ? e : this.Ld = new lt(this)
            }
            gr(e) {
                this.Zh.push(e);
                let t = !0;
                return () => {
                    if (!t)
                        return;
                    t = !1;
                    let i = this.Zh.indexOf(e);
                    -1 !== i && this.Zh.splice(i, 1)
                }
            }
            fd(e = !0) {
                var t;
                return !!(null == (t = this.persistence) ? void 0 : t.consumeCookieIdentityChange()) && (this.pd(e),
                    !0)
            }
            pd(e = !0) {
                var t, i, s;
                this.nd = null,
                    "anonymous" === (null == (t = this.persistence) ? void 0 : t.get_property("$user_state")) && (null == (s = this.sessionPersistence) || s.clear(),
                        this.Qh.clear(),
                        this.Nd()),
                    null == (i = this.featureFlags) || i.reset(),
                    e && this.reloadFeatureFlags()
            }
            calculateEventProperties(e, t, i, s, r) {
                let n;
                if (i = i || new Date,
                    !this.persistence || !this.sessionPersistence)
                    return t;
                this.qh(),
                    this.persistence.syncCookieProperties(),
                    this.fd();
                let o = r ? void 0 : this.persistence.remove_event_timer(e)
                    , a = tk({}, t);
                if (a.token = this.config.token,
                    a.$config_defaults = "latest" === this.config.defaults ? l_ : this.config.defaults,
                    this.Ph() && (a[re] = !0),
                    "$snapshot" === e) {
                    let e = tk(tk({}, this.persistence.properties()), this.sessionPersistence.properties());
                    return a.distinct_id = e.distinct_id,
                        (!J(a.distinct_id) && !Z(a.distinct_id) || K(a.distinct_id)) && sr.error("Invalid distinct_id for replay event. This indicates a bug in your implementation"),
                        a
                }
                let l = function (e, t, i, s = !1) {
                    var r, n, o, a;
                    let l, u;
                    if (!P)
                        return {};
                    let h = e ? [...n3, ...t || []] : []
                        , [c, d] = tn(P)
                        , [p, f] = function (e) {
                            for (let t = 0; tu.length > t; t++) {
                                let [i, s, r] = tu[t]
                                    , n = e.match(i);
                                if (n) {
                                    let t = r && e.match(r) || n;
                                    return [s, (null == t ? void 0 : t[1]) || ""]
                                }
                            }
                            return ["", ""]
                        }(P)
                        , g = (null == (l = "u" > typeof navigator ? navigator : void 0) ? void 0 : l.brave) ? {
                            brave: !0
                        } : {}
                        , v = {};
                    Y(i) || (v.detectGoogleSearchApp = i);
                    let _ = {}
                        , m = null == (r = navigator) || null == (r = r.userAgentData) ? void 0 : r.platform
                        , b = null == (n = navigator) ? void 0 : n.maxTouchPoints
                        , w = null == y || null == (o = y.screen) ? void 0 : o.width
                        , E = null == y || null == (a = y.screen) ? void 0 : a.height
                        , S = null == y ? void 0 : y.devicePixelRatio;
                    Y(m) || (_.userAgentDataPlatform = m),
                        Y(b) || (_.maxTouchPoints = b),
                        Y(w) || (_.screenWidth = w),
                        Y(E) || (_.screenHeight = E),
                        Y(S) || (_.devicePixelRatio = S);
                    let k = rE(rk({
                        $os: c,
                        $os_version: d,
                        $browser: tt(P, navigator.vendor, g, v),
                        $webview_app: p,
                        $webview_app_version: f,
                        $device: to(P),
                        $device_type: ta(P, _),
                        $timezone: nY(),
                        $timezone_offset: function () {
                            try {
                                return (new Date).getTimezoneOffset()
                            } catch (e) {
                                return
                            }
                        }()
                    }), {
                        $current_url: n1(s ? tm(null == x ? void 0 : x.href) : null == x ? void 0 : x.href, h, n4),
                        $host: null == x ? void 0 : x.host,
                        $pathname: null == x ? void 0 : x.pathname,
                        $raw_user_agent: P.length > 1e3 ? P.substring(0, 997) + "..." : P,
                        $browser_version: ts(P, navigator.vendor, g, v),
                        $browser_language: oe(),
                        $browser_language_prefix: "string" == typeof (u = oe()) ? u.split("-")[0] : void 0,
                        $screen_height: null == y ? void 0 : y.screen.height,
                        $screen_width: null == y ? void 0 : y.screen.width,
                        $viewport_height: null == y ? void 0 : y.innerHeight,
                        $viewport_width: null == y ? void 0 : y.innerWidth,
                        $lib: I.LIB_NAME,
                        $lib_version: I.LIB_VERSION,
                        $insert_id: Math.random().toString(36).substring(2, 10) + Math.random().toString(36).substring(2, 10),
                        $time: Date.now() / 1e3
                    });
                    return I.SDK_DIST_CHANNEL && (k.$sdk_dist_channel = I.SDK_DIST_CHANNEL),
                        k
                }(this.config.mask_personal_data_properties, this.config.custom_personal_data_properties, this.config.detect_google_search_app, this.config.disable_capture_url_hashes);
                if (this.sessionManager) {
                    let { sessionId: e, windowId: t } = this.sessionManager.checkAndGetSessionAndWindowId(r, i.getTime(), !0);
                    a.$session_id = e,
                        a.$window_id = t
                }
                this.sessionPropsManager && rE(a, this.sessionPropsManager.getSessionProps());
                try {
                    var u;
                    if (this.sessionRecording) {
                        let t = this.sessionRecording.sdkDebugProperties
                            , i = !this.Kh && lc(e);
                        for (let e in t)
                            (i || L(lu, e)) && (a[e] = t[e])
                    }
                    a.$sdk_debug_retry_queue_size = null == (u = this.ad) ? void 0 : u.length
                } catch (e) {
                    a.$sdk_debug_error_capturing_properties = String(e)
                }
                if (this.requestRouter.region === az && (a.$lib_custom_api_host = this.config.api_host),
                    n = "$pageview" !== e || r ? "$pageleave" !== e || r ? this.pageViewManager.doEvent() : this.pageViewManager.doPageLeave(i) : this.pageViewManager.doPageView(i, s),
                    a = rE(a, n),
                    "$pageview" === e && E && (a.title = E.title),
                    !Y(o)) {
                    let e = i.getTime() - o;
                    a.$duration = parseFloat((e / 1e3).toFixed(3))
                }
                P && this.config.opt_out_useragent_filter && (a.$browser_type = this._is_bot() ? "bot" : "browser");
                let h = this.persistence.properties()
                    , c = this.sessionPersistence.properties()
                    , d = a.$groups
                    , p = h.$groups;
                G(d) && !V(d) && (a.$groups = tk(tk({}, G(p) ? p : {}), d)),
                    rw(["$referrer", "$referring_domain"], e => {
                        e in h && delete c[e]
                    }
                    );
                let f = {};
                if (this.Zh.length > 0)
                    for (let e of this.Zh.slice())
                        try {
                            rE(f, e())
                        } catch (e) {
                            sr.error("Failed to produce browser extension event properties", e)
                        }
                (a = rE({}, l, h, c, tk(tk({}, f), a))).$is_identified = this._isIdentified(),
                    q(this.config.property_denylist) ? rw(this.config.property_denylist, function (e) {
                        delete a[e]
                    }) : sr.error(ll + this.config.property_denylist + " or property_blacklist config: " + this.config.property_blacklist);
                let g = this.config.sanitize_properties;
                g && (sr.error(la),
                    a = g(a, e));
                let v = this.jd();
                return a.$process_person_profile = v,
                    v && !r && this.qd("_calculate_event_properties"),
                    a
            }
            Dd(e, t = !0, i = !1) {
                var s;
                if (!this.persistence || !this.jd() || this.Gh && !i)
                    return e;
                let r = rE({}, this.persistence.get_initial_props(), (null == (s = this.sessionPropsManager) ? void 0 : s.getSetOnceProps()) || {}, e || {})
                    , n = this.config.sanitize_properties;
                return n && (sr.error(la),
                    r = n(r, "$set_once")),
                    t && (this.Gh = !0),
                    V(r) ? void 0 : r
            }
            register(e, t) {
                var i;
                null == (i = this.persistence) || i.register(e, t)
            }
            register_once(e, t, i) {
                var s;
                null == (s = this.persistence) || s.register_once(e, t, i)
            }
            register_for_session(e) {
                var t, i;
                null == (t = this.persistence) || t.syncCookieProperties(),
                    this.fd(),
                    null == (i = this.sessionPersistence) || i.register(e),
                    Object.keys(e).forEach(e => this.Qh.add(e)),
                    this.Nd()
            }
            unregister(e) {
                var t;
                null == (t = this.persistence) || t.unregister(e)
            }
            unregister_for_session(e) {
                var t;
                null == (t = this.sessionPersistence) || t.unregister(e),
                    this.Qh.delete(e),
                    this.Nd()
            }
            Bd(e, t) {
                this.register({
                    [e]: t
                })
            }
            ud() {
                this.Qh.forEach(e => {
                    var t;
                    null == (t = this.sessionPersistence) || t.unregister(e)
                }
                ),
                    this.Qh.clear(),
                    this.Nd()
            }
            Nd() {
                var e;
                if (!this.Jh)
                    return;
                if ("memory" === this.config.persistence || (null == (e = this.sessionPersistence) ? void 0 : e.pi) || !r1.Ot())
                    return void r1.Dt(this.Jh);
                let t = [];
                this.Qh.forEach(e => t.push(e)),
                    t.length > 0 ? r1.$t(this.Jh, t) : r1.Dt(this.Jh)
            }
            getFeatureFlag(e, t) {
                var i;
                return null == (i = this.featureFlags) ? void 0 : i.getFeatureFlag(e, t)
            }
            getFeatureFlagPayload(e) {
                var t;
                return null == (t = this.featureFlags) ? void 0 : t.getFeatureFlagPayload(e)
            }
            getFeatureFlagResult(e, t) {
                var i;
                return null == (i = this.featureFlags) ? void 0 : i.getFeatureFlagResult(e, t)
            }
            getAllFeatureFlags() {
                var e, t;
                return null != (e = null == (t = this.featureFlags) ? void 0 : t.getAllFeatureFlags()) ? e : []
            }
            isFeatureEnabled(e, t) {
                var i, s;
                return null != (i = null == (s = this.featureFlags) ? void 0 : s.isFeatureEnabled(e, t)) ? i : null == t ? void 0 : t.defaultValue
            }
            reloadFeatureFlags() {
                var e;
                null == (e = this.featureFlags) || e.reloadFeatureFlags()
            }
            updateFlags(e, t, i) {
                var s;
                null == (s = this.featureFlags) || s.updateFlags(e, t, i)
            }
            updateEarlyAccessFeatureEnrollment(e, t, i) {
                var s;
                null == (s = this.featureFlags) || s.updateEarlyAccessFeatureEnrollment(e, t, i)
            }
            getEarlyAccessFeatures(e, t = !1, i) {
                var s;
                return null == (s = this.featureFlags) ? void 0 : s.getEarlyAccessFeatures(e, t, i)
            }
            on(e, t) {
                return this.vr.on(e, t)
            }
            onFeatureFlags(e) {
                return this.featureFlags ? this.featureFlags.onFeatureFlags(e) : (e([], {}, {
                    errorsLoading: !0
                }),
                    () => { }
                )
            }
            onSurveysLoaded(e) {
                return this.surveys ? this.surveys.onSurveysLoaded(e) : (e([], {
                    isLoaded: !1,
                    error: lo
                }),
                    () => { }
                )
            }
            onSessionId(e) {
                var t, i;
                return null != (t = null == (i = this.sessionManager) ? void 0 : i.onSessionId(e)) ? t : () => { }
            }
            getSurveys(e, t = !1) {
                this.surveys ? this.surveys.getSurveys(e, t) : e([], {
                    isLoaded: !1,
                    error: lo
                })
            }
            getActiveMatchingSurveys(e, t = !1) {
                this.surveys ? this.surveys.getActiveMatchingSurveys(e, t) : e([], {
                    isLoaded: !1,
                    error: lo
                })
            }
            onActiveMatchingSurveysChanged(e) {
                return this.surveys ? this.surveys.onActiveMatchingSurveysChanged(e) : (e([], {
                    isLoaded: !1,
                    error: lo
                }),
                    () => { }
                )
            }
            renderSurvey(e, t) {
                var i;
                null == (i = this.surveys) || i.renderSurvey(e, t)
            }
            displaySurvey(e, t = aV) {
                var i;
                null == (i = this.surveys) || i.displaySurvey(e, t)
            }
            cancelPendingSurvey(e) {
                var t;
                null == (t = this.surveys) || t.cancelPendingSurvey(e)
            }
            canRenderSurvey(e) {
                var t, i;
                return null != (t = null == (i = this.surveys) ? void 0 : i.canRenderSurvey(e)) ? t : {
                    visible: !1,
                    disabledReason: lo
                }
            }
            canRenderSurveyAsync(e, t = !1) {
                var i, s;
                return null != (i = null == (s = this.surveys) ? void 0 : s.canRenderSurveyAsync(e, t)) ? i : Promise.resolve({
                    visible: !1,
                    disabledReason: lo
                })
            }
            zd(e) {
                return !e || K(e) ? (sr.critical("Unique user id has not been set in posthog.identify"),
                    !1) : "$posthog_cookieless" === e ? (sr.critical(`The string "${e}" was set in posthog.identify which indicates an error. This ID is only used as a sentinel value.`),
                        !1) : !["distinct_id", "distinctid"].includes(e.toLowerCase()) && !["undefined", "null"].includes(e.toLowerCase()) || (sr.critical(`The string "${e}" was set in posthog.identify which indicates an error. This ID should be unique to the user and not a hardcoded string.`),
                            !1)
            }
            identify(e, t, i) {
                if (!this.__loaded || !this.persistence)
                    return sr.uninitializedWarning("posthog.identify");
                if (Z(e) && (e = e.toString(),
                    sr.warn("The first argument to posthog.identify was a number, but it should be a string. It has been converted to a string.")),
                    !this.zd(e) || !this.qd("posthog.identify"))
                    return;
                this.qh();
                let s = this.get_distinct_id()
                    , r = this.persistence.syncCookieProperties() && this.get_distinct_id() !== s
                    , n = this.fd(!1)
                    , o = this.persistence.Wu()
                    , a = !1;
                try {
                    let s = this.get_distinct_id();
                    this.register({
                        $user_id: e
                    }),
                        this.get_property("$device_id") || this.register_once({
                            $had_persisted_distinct_id: !0,
                            $device_id: s
                        }, ""),
                        e !== s && e !== this.get_property("__alias") && (this.unregister(sN),
                            this.register({
                                distinct_id: e
                            }));
                    let o = (this.persistence.get_property("$user_state") || "anonymous") === rd
                        , u = e !== s
                        , h = !u && o;
                    if (u && o) {
                        var l;
                        let r = this.config.reuseAnonymousId ? {
                            distinct_id: e
                        } : {
                            distinct_id: e,
                            $anon_distinct_id: s
                        };
                        this.persistence.set_property(s2, rp),
                            this.setPersonPropertiesForFlags({
                                $set: t || {},
                                $set_once: i || {}
                            }, !1),
                            this.config.cookieWinsOnConflict && this.persistence.Vu(),
                            this.capture("$identify", r, {
                                $set: t || {},
                                $set_once: i || {}
                            }) && (this.nd = aD(e, t, i)),
                            null == (l = this.featureFlags) || l.setAnonymousDistinctId(this.config.reuseAnonymousId ? void 0 : s)
                    } else if (h) {
                        this.persistence.set_property(s2, rp);
                        let s = t || {}
                            , r = i || {};
                        this.setPersonPropertiesForFlags({
                            $set: s,
                            $set_once: r
                        }, !1),
                            this.config.cookieWinsOnConflict && this.persistence.Vu(),
                            this.capture("$set", {
                                $set: s,
                                $set_once: r
                            }) && (this.nd = aD(e, t, i))
                    } else
                        (t || i) && this.setPersonProperties(t, i);
                    u || r || n ? (this.reloadFeatureFlags(),
                        this.featureFlags ? this.featureFlags.resetFlagCallReported() : this.unregister(sb)) : h && (t || i) && this.reloadFeatureFlags(),
                        a = !0
                } finally {
                    o && this.persistence.Ju(a)
                }
            }
            setPersonProperties(e, t) {
                if (!e && !t || !this.qd("posthog.setPersonProperties"))
                    return;
                let i = aD(this.get_distinct_id(), e, t);
                this.nd !== i ? (this.setPersonPropertiesForFlags({
                    $set: e || {},
                    $set_once: t || {}
                }, !0),
                    this.capture("$set", {
                        $set: e || {},
                        $set_once: t || {}
                    }) && (this.nd = i)) : sr.info("A duplicate setPersonProperties call was made with the same properties. It has been ignored.")
            }
            unsetPersonProperties(e) {
                var t;
                let i = (q(e) ? e : [e]).filter(e => J(e) && e.length > 0);
                0 !== i.length && this.qd("posthog.unsetPersonProperties") && (null == (t = this.featureFlags) || t.unsetPersonPropertiesForFlags(i, !0),
                    this.capture("$set", {
                        $unset: i
                    }),
                    this.nd = null)
            }
            group(e, t, i) {
                var s;
                if (!e || !t)
                    return void sr.error("posthog.group requires a group type and group key");
                null == (s = this.persistence) || s.syncCookieProperties(),
                    this.fd();
                let r = this.getGroups()
                    , n = r[e] !== t;
                if (n && this.resetGroupPropertiesForFlags(e),
                    this.register({
                        $groups: tk(tk({}, r), {}, {
                            [e]: t
                        })
                    }),
                    (n || i) && this.jd()) {
                    let s = {
                        $group_type: e,
                        $group_key: t
                    };
                    i && (s.$group_set = i),
                        this.capture(ry, s)
                }
                i && this.setGroupPropertiesForFlags({
                    [e]: i
                }),
                    n && !i && this.reloadFeatureFlags()
            }
            resetGroups() {
                this.register({
                    $groups: {}
                }),
                    this.resetGroupPropertiesForFlags(),
                    this.reloadFeatureFlags()
            }
            setPersonPropertiesForFlags(e, t = !0) {
                var i;
                null == (i = this.featureFlags) || i.setPersonPropertiesForFlags(e, t)
            }
            resetPersonPropertiesForFlags(e = !0) {
                var t;
                null == (t = this.featureFlags) || t.resetPersonPropertiesForFlags(e)
            }
            setGroupPropertiesForFlags(e, t = !0) {
                var i;
                this.qd("posthog.setGroupPropertiesForFlags") && (null == (i = this.featureFlags) || i.setGroupPropertiesForFlags(e, t))
            }
            resetGroupPropertiesForFlags(e) {
                var t;
                null == (t = this.featureFlags) || t.resetGroupPropertiesForFlags(e)
            }
            reset(e) {
                let t = et(e) ? e : null == e ? void 0 : e.resetDeviceID
                    , i = et(e) || null == e ? void 0 : e.bootstrap;
                this.Hd(t, !1, i)
            }
            Hd(e, t = !1, i) {
                var s, r, n, o, a, l, u, h, c, d, p, f, g, v, _, m, y, b, w, E, x, S;
                if (sr.info("reset"),
                    !this.__loaded)
                    return sr.uninitializedWarning("posthog.reset");
                let k = null == i ? void 0 : i.sessionID;
                this.config.bootstrap = i || (null == (s = this.Dh) ? void 0 : s.bootstrap) || {},
                    null == (r = this.featureFlags) || null == (n = r.updateConfig) || n.call(r, this.config, this.wc());
                let $ = this.get_property(sM)
                    , T = this.get_property(sF)
                    , P = this.get_property(sQ);
                null == (o = this.sessionRecording) || o.flushBeforeIdentityReset();
                let R = this.is_capturing();
                t || this.consent.reset(),
                    t || !R || this.is_capturing() || console.warn("[PostHog.js]", "reset() cleared the stored consent, and capturing is now off because of `opt_out_capturing_by_default`. Call opt_in_capturing() again, and prefer calling reset() before opting in rather than after.");
                let O = null == (a = this.persistence) || null == (l = a.Wu) ? void 0 : l.call(a)
                    , C = this.Bh;
                this.Bh = C || t;
                let I = !1;
                try {
                    if (null == (u = this.persistence) || u.clear(),
                        null == (h = this.sessionPersistence) || h.clear(),
                        this.Qh.clear(),
                        this.Nd(),
                        Y(P) || null == (m = this.persistence) || m.register({
                            $session_recording_remote_config: P
                        }),
                        null == (c = this.surveys) || c.reset(),
                        null == (d = this.featureFlags) || d.reset(),
                        null == (p = this.conversations) || p.reset(),
                        null == (f = this.logs) || f.reset(),
                        null == (g = this.metrics) || g.reset(),
                        null == (v = this.persistence) || v.set_property("$user_state", "anonymous"),
                        null == (_ = this.sessionManager) || _.resetSessionId(),
                        this.nd = null,
                        "always" === this.config.cookieless_mode)
                        this.register_once({
                            distinct_id: s7,
                            $device_id: null
                        }, "");
                    else {
                        let t = this.config.get_device_id(rF());
                        this.register_once({
                            distinct_id: t,
                            $device_id: e ? t : $
                        }, ""),
                            e || Y(T) || this.register({
                                [sF]: T
                            })
                    }
                    if (this.register({
                        $last_posthog_reset: (new Date).toISOString()
                    }, 1),
                        i && (i.distinctID && !this.Ph() && (null == (w = this.persistence) || w.set_property("$user_state", i.isIdentifiedID ? "identified" : "anonymous"),
                            this.register({
                                distinct_id: i.distinctID
                            })),
                            null == (y = this.featureFlags) || y.initialize(),
                            !X(k) && !(null == (b = this.sessionManager) ? void 0 : b.setBootstrapSessionId(k, !0)))) {
                        let e = tk({}, i);
                        delete e.sessionID,
                            this.config.bootstrap = e
                    }
                    delete this.config.identity_distinct_id,
                        delete this.config.identity_hash,
                        delete this.config.identity_claims,
                        I = !0
                } finally {
                    this.Bh = C,
                        O && (null == (E = this.persistence) || null == (x = E.Ju) || x.call(E, I))
                }
                this.pr && (null == (S = this.conversations) || S.onRemoteConfig(this.pr)),
                    this.reloadFeatureFlags()
            }
            shutdown(e) {
                var t = this;
                return ed(function* () {
                    if (!t.__loaded)
                        return void sr.uninitializedWarning("posthog.shutdown");
                    t.Vh = !0,
                        clearTimeout(t.dd),
                        t.dd = void 0;
                    let e = t._d;
                    for (let i of (t._d = void 0,
                        [() => {
                            var e;
                            return null == (e = t.sessionRecording) ? void 0 : e.dispose()
                        }
                            , () => {
                                var e;
                                return null == (e = t.logs) ? void 0 : e.flushLogs("sendBeacon")
                            }
                            , () => {
                                var e;
                                return null == (e = t.metrics) ? void 0 : e.flush("sendBeacon")
                            }
                            , () => {
                                var e;
                                return null == (e = t.metrics) ? void 0 : e.dispose()
                            }
                            , () => {
                                var e;
                                return null == (e = t.logs) ? void 0 : e.dispose()
                            }
                            , () => {
                                var e;
                                return null == (e = t.surveys) ? void 0 : e.dispose()
                            }
                            , () => {
                                var e;
                                return null == (e = t.autocapture) ? void 0 : e.dispose()
                            }
                            , () => null == e ? void 0 : e(), () => {
                                var e;
                                return null == (e = t.od) ? void 0 : e.unload()
                            }
                            , () => {
                                var e;
                                return null == (e = t.ad) ? void 0 : e.unload()
                            }
                            , () => {
                                var e;
                                return null == (e = t.featureFlags) ? void 0 : e.destroy()
                            }
                            , () => {
                                var e;
                                return null == (e = t.persistence) ? void 0 : e.destroy()
                            }
                            , () => {
                                var e;
                                return null == (e = t.sessionPersistence) ? void 0 : e.destroy()
                            }
                        ]))
                        try {
                            let e = i();
                            e && W(e.then) && e.then(void 0, e => {
                                sr.error("Error during shutdown", e)
                            }
                            )
                        } catch (e) {
                            sr.error("Error during shutdown", e)
                        }
                })()
            }
            setIdentity(e, t) {
                var i;
                delete this.config.identity_claims,
                    this.config.identity_distinct_id = e,
                    this.config.identity_hash = t,
                    this.alias(e),
                    null == (i = this.conversations) || i.Ud()
            }
            clearIdentity() {
                var e;
                delete this.config.identity_distinct_id,
                    delete this.config.identity_hash,
                    delete this.config.identity_claims,
                    null == (e = this.conversations) || e.Wd()
            }
            get_distinct_id() {
                return this.get_property("distinct_id")
            }
            getGroups() {
                return this.get_property("$groups") || {}
            }
            get_session_id() {
                var e, t;
                return null != (e = null == (t = this.sessionManager) ? void 0 : t.checkAndGetSessionAndWindowId(!0).sessionId) ? e : ""
            }
            get_session_replay_url(e) {
                if (!this.sessionManager)
                    return "";
                let { sessionId: t, sessionStartTimestamp: i } = this.sessionManager.checkAndGetSessionAndWindowId(!0)
                    , s = this.requestRouter.endpointFor("ui", `/project/${this.config.token}/replay/${t}`);
                if ((null == e ? void 0 : e.withTimestamp) && i) {
                    var r;
                    let t = null != (r = e.timestampLookBack) ? r : 10;
                    if (!i)
                        return s;
                    s += `?t=${Math.max(Math.floor(((new Date).getTime() - i) / 1e3) - t, 0)}`
                }
                return s
            }
            alias(e, t) {
                return e === this.get_property("$people_distinct_id") ? (sr.critical("Attempting to create alias for existing People user - aborting."),
                    -2) : this.qd("posthog.alias") ? (Y(t) && (t = this.get_distinct_id()),
                        e !== t ? (this.Bd(sN, e),
                            this.capture("$create_alias", {
                                alias: e,
                                distinct_id: t
                            })) : (sr.warn("alias matches current distinct_id - skipping api call."),
                                this.identify(e),
                                -1)) : void 0
            }
            set_config(e) {
                let t = tk({}, this.config);
                if (G(e)) {
                    var i, s, r, n, o, a, l, u, h, c, d, p, f, g, v, _, m, y;
                    rE(this.config, lb(e));
                    let b = this.Uh();
                    if (this.persistence) {
                        let e = "sessionStorage" === this.config.persistence || "memory" === this.config.persistence;
                        (e && this.sessionPersistence !== this.persistence && (null == (v = this.sessionPersistence) || v.remove(),
                            null == (_ = this.sessionPersistence) || _.destroy()),
                            this.persistence.update_config(this.config, t, b),
                            e) ? this.sessionPersistence = this.persistence : this.sessionPersistence === this.persistence ? this.sessionPersistence = new o_(tk(tk({}, this.config), {}, {
                                persistence: "sessionStorage"
                            }), b, !1) : null == (m = this.sessionPersistence) || m.update_config(tk(tk({}, this.config), {}, {
                                persistence: "sessionStorage"
                            }), tk(tk({}, t), {}, {
                                persistence: "sessionStorage"
                            }), b)
                    }
                    let w = this.sd(this.config.debug);
                    et(w) && (this.config.debug = w),
                        et(this.config.debug) && (this.config.debug ? (I.DEBUG = !0,
                            rH.Ot() && rH.$t("ph_debug", !0),
                            sr.info("set_config", {
                                config: e,
                                oldConfig: t,
                                newConfig: tk({}, this.config)
                            })) : (I.DEBUG = !1,
                                rH.Ot() && rH.Dt("ph_debug"))),
                        null == (i = this.featureFlags) || null == (s = i.updateConfig) || s.call(i, this.config, this.wc()),
                        null == (r = this.exceptionObserver) || r.onConfigChange(),
                        null == (n = this.exceptions) || n.onConfigChange(),
                        null == (o = this.metrics) || o.onConfigChange(),
                        null == (a = this.webMCP) || a.startIfEnabled(),
                        null == (l = this.sessionRecording) || l.startIfEnabledOrStop(),
                        null == (u = this.tracingHeaders) || u.startIfEnabledOrStop(),
                        null == (h = this.autocapture) || h.startIfEnabled(),
                        null == (c = this.heatmaps) || c.startIfEnabled(),
                        ("capture_pageview" in e || "disable_capture_url_hashes" in e) && (null == (y = this.historyAutocapture) || y.startIfEnabledOrStop()),
                        null == (d = this.exceptionObserver) || d.startIfEnabledOrStop(),
                        null == (p = this.deadClicksAutocapture) || p.startIfEnabledOrStop(),
                        null == (f = this.surveys) || f.loadIfEnabled(),
                        this.zh(),
                        null == (g = this.externalIntegrations) || g.startIfEnabledOrStop(),
                        !t.segment && this.config.segment && this.persistence && nz(this, lr, !1)
                }
            }
            _overrideSDKInfo(e, t) {
                I.LIB_NAME = e,
                    I.LIB_VERSION = t
            }
            startSessionRecording(e) {
                var t, i, s, r, n;
                let o = !0 === e
                    , a = {
                        sampling: o || !!(null == e ? void 0 : e.sampling),
                        linked_flag: o || !!(null == e ? void 0 : e.linked_flag),
                        url_trigger: o || !!(null == e ? void 0 : e.url_trigger),
                        event_trigger: o || !!(null == e ? void 0 : e.event_trigger)
                    };
                Object.values(a).some(Boolean) && (null == (t = this.sessionManager) || t.checkAndGetSessionAndWindowId(),
                    a.sampling && (null == (i = this.sessionRecording) || i.overrideSampling()),
                    a.linked_flag && (null == (s = this.sessionRecording) || s.overrideLinkedFlag()),
                    a.url_trigger && (null == (r = this.sessionRecording) || r.overrideTrigger("url")),
                    a.event_trigger && (null == (n = this.sessionRecording) || n.overrideTrigger("event"))),
                    this.set_config({
                        disable_session_recording: !1
                    })
            }
            stopSessionRecording() {
                this.set_config({
                    disable_session_recording: !0
                })
            }
            sessionRecordingStarted() {
                var e;
                return !!(null == (e = this.sessionRecording) ? void 0 : e.started)
            }
            captureException(e, t) {
                try {
                    if (!this.exceptions)
                        return;
                    let i = this.exceptions.buildProperties(e, {
                        handled: !0,
                        syntheticException: Error("PostHog syntheticException")
                    });
                    return this.exceptions.sendExceptionEvent(tk(tk({}, i), t))
                } catch (e) {
                    return
                }
            }
            addExceptionStep(e, t) {
                var i;
                null == (i = this.exceptions) || i.addExceptionStep(e, t)
            }
            captureLog(e) {
                var t;
                null == (t = this.logs) || t.captureLog(e)
            }
            get logger() {
                var t, i;
                return null != (t = null == (i = this.logs) ? void 0 : i.logger) ? t : e.Vd
            }
            startExceptionAutocapture(e) {
                this.set_config({
                    capture_exceptions: null == e || e
                })
            }
            stopExceptionAutocapture() {
                this.set_config({
                    capture_exceptions: !1
                })
            }
            loadToolbar(e) {
                var t, i;
                return null != (t = null == (i = this.toolbar) ? void 0 : i.loadToolbar(e)) && t
            }
            get_property(e) {
                var t;
                return null == (t = this.persistence) ? void 0 : t.props[e]
            }
            getSessionProperty(e) {
                var t;
                return null == (t = this.sessionPersistence) ? void 0 : t.props[e]
            }
            toString() {
                var e;
                let t = null != (e = this.config.name) ? e : lv;
                return t !== lv && (t = "posthog." + t),
                    t
            }
            _isIdentified() {
                var e, t;
                return "identified" === (null == (e = this.persistence) ? void 0 : e.get_property("$user_state")) || "identified" === (null == (t = this.sessionPersistence) ? void 0 : t.get_property("$user_state"))
            }
            jd() {
                var e, t;
                return !("never" === this.config.person_profiles || "identified_only" === this.config.person_profiles && !this._isIdentified() && V(this.getGroups()) && !(null == (e = this.persistence) || null == (e = e.props) ? void 0 : e.__alias) && !(null == (t = this.persistence) || null == (t = t.props) ? void 0 : t.$epp))
            }
            Cd() {
                return !0 === this.config.capture_pageleave || "if_capture_pageview" === this.config.capture_pageleave && !!this.config.capture_pageview
            }
            createPersonProfile() {
                this.jd() || this.qd("posthog.createPersonProfile") && this.setPersonProperties({}, {})
            }
            setInternalOrTestUser() {
                this.qd("posthog.setInternalOrTestUser") && this.setPersonProperties({
                    $internal_or_test_user: !0
                })
            }
            qd(e) {
                return "never" === this.config.person_profiles ? (sr.error(e + ' was called, but process_person is set to "never". This call will be ignored.'),
                    !1) : (this.Lh(),
                        this.Bd(s9, !0),
                        !0)
            }
            Uh() {
                if ("always" === this.config.cookieless_mode)
                    return !0;
                let e = this.consent.isOptedOut();
                return this.config.disable_persistence || e && !(!this.config.opt_out_persistence_by_default && "on_reject" !== this.config.cookieless_mode)
            }
            zh() {
                var e, t, i, s, r;
                let n = this.Uh();
                return this.is_capturing() || null == (i = this.logs) || i.Gd(),
                    (null == (e = this.persistence) ? void 0 : e.pi) !== n && (null == (s = this.persistence) || s.set_disabled(n)),
                    (null == (t = this.sessionPersistence) ? void 0 : t.pi) !== n && (null == (r = this.sessionPersistence) || r.set_disabled(n)),
                    this.Nd(),
                    n
            }
            opt_in_capturing(t) {
                var i, s, r, n, o, a, l, u, h, c, d, p, f, g;
                if ("always" === this.config.cookieless_mode)
                    return void sr.warn(ln);
                if (this.Ph()) {
                    null == (n = this.sessionRecording) || n.dispose({
                        discardBufferedEvents: !0
                    }),
                        this.Hd(!0, !0),
                        null == (o = this.sessionManager) || o.destroy(),
                        null == (a = this.pageViewManager) || a.destroy(),
                        this.sessionManager = new aR(this),
                        this.pageViewManager = new nB(this),
                        this.persistence && (this.sessionPropsManager = new a$(this, this.sessionManager, this.persistence));
                    let t = null != (l = null == (u = this.config.__extensionClasses) ? void 0 : u.sessionRecording) ? l : null == (h = e.__defaultExtensionClasses) ? void 0 : h.sessionRecording;
                    t && (this.sessionRecording = this.Rh(this.sessionRecording, new t(this)),
                        this.pr && (null == (c = this.sessionRecording) || null == (d = c.onRemoteConfig) || d.call(c, this.pr)))
                }
                let v = 1 === this.consent.consent;
                v && this.qh(),
                    this.consent.optInOut(!0),
                    this.zh(),
                    this.Sd(),
                    null == (i = this.sessionRecording) || i.startIfEnabledOrStop(),
                    "on_reject" == this.config.cookieless_mode && (null == (p = this.surveys) || p.loadIfEnabled(),
                        null == (f = this.conversations) || f.loadIfEnabled()),
                    !v && (Y(null == t ? void 0 : t.captureEventName) || (null == t ? void 0 : t.captureEventName)) && this.capture(null != (g = null == t ? void 0 : t.captureEventName) ? g : "$opt_in", null == t ? void 0 : t.captureProperties, {
                        send_instantly: !0
                    }),
                    null == (s = this.persistence) || s.syncCookieProperties(),
                    this.fd(),
                    null == (r = this.featureFlags) || r.sendFlagCallsPendingCapture(),
                    this.config.capture_pageview && this.xd()
            }
            opt_out_capturing() {
                "always" !== this.config.cookieless_mode ? (this.consent.optInOut(!1),
                    this.zh(),
                    "on_reject" === this.config.cookieless_mode && this.Hh()) : sr.warn(ln)
            }
            Hh() {
                var e, t;
                let i = this.sessionRecording;
                null == i || i.dispose({
                    discardBufferedEvents: !0
                }),
                    "$posthog_cookieless" !== this.get_distinct_id() && this.Hd(!0, !0),
                    this.register({
                        distinct_id: s7,
                        $device_id: null
                    }),
                    this.Eh(i),
                    this.sessionRecording = void 0,
                    null == (e = this.sessionManager) || e.destroy(),
                    null == (t = this.pageViewManager) || t.destroy(),
                    this.sessionManager = void 0,
                    this.sessionPropsManager = void 0,
                    this.config.capture_pageview && this.xd(),
                    this.Sd()
            }
            has_opted_in_capturing() {
                return this.consent.isOptedIn()
            }
            has_opted_out_capturing() {
                return this.consent.isOptedOut()
            }
            get_explicit_consent_status() {
                let e = this.consent.consent;
                return 1 === e ? "granted" : 0 === e ? "denied" : "pending"
            }
            is_capturing() {
                return !this.Bh && ("always" === this.config.cookieless_mode || ("on_reject" === this.config.cookieless_mode ? this.consent.isRejected() || this.consent.isOptedIn() : !this.has_opted_out_capturing()))
            }
            clear_opt_in_out_capturing() {
                this.consent.reset(),
                    this.zh()
            }
            _is_bot() {
                return w ? aC(w, this.config.custom_blocked_useragents) : void 0
            }
            xd() {
                E && ("visible" === E.visibilityState ? this.Yh || (this.Yh = !0,
                    this.capture(rv, {
                        title: E.title
                    }, {
                        send_instantly: !0
                    }),
                    this.Xh && (E.removeEventListener(sk, this.Xh),
                        this.Xh = null)) : this.Xh || (this.Xh = this.xd.bind(this),
                            rP(E, sk, this.Xh)))
            }
            debug(e) {
                !1 === e ? (null == y || y.console.log("You've disabled debug mode."),
                    this.set_config({
                        debug: !1
                    })) : (null == y || y.console.log("You're now in debug mode. All calls to PostHog will be logged in your console.\nYou can disable this with `posthog.debug(false)`."),
                        this.set_config({
                            debug: !0
                        }))
            }
            wc() {
                var e, t;
                let i, s, r = this.Dh || {};
                return "advanced_disable_flags" in r ? !!r.advanced_disable_flags : !1 !== this.config.advanced_disable_flags ? !!this.config.advanced_disable_flags : !0 === this.config.advanced_disable_decide ? (sr.warn("Config field 'advanced_disable_decide' is deprecated. Please use 'advanced_disable_flags' instead. The old field will be removed in a future major version."),
                    !0) : (t = "advanced_disable_decide",
                        i = (e = "advanced_disable_flags") in r && !X(r[e]),
                        s = t in r && !X(r[t]),
                        i ? r[e] : !!s && (sr && sr.warn(`Config field '${t}' is deprecated. Please use '${e}' instead. The old field will be removed in a future major version.`),
                            r[t]))
            }
            Ls(e) {
                var t;
                if (X(this.config.before_send))
                    return e;
                let i = Object.keys(null != (t = e.properties) ? t : {}).filter(es)
                    , s = q(this.config.before_send) ? this.config.before_send : [this.config.before_send]
                    , r = e;
                for (let t of s)
                    try {
                        if (r = t(r),
                            X(r)) {
                            let t = `Event '${e.event}' was rejected in beforeSend function`;
                            return ei(e.event) ? sr.warn(`${t}. This can cause unexpected behavior.`) : sr.info(t),
                                null
                        }
                        r.properties && !V(r.properties) || sr.warn(`Event '${e.event}' has no properties after beforeSend function, this is likely an error.`)
                    } catch (t) {
                        return sr.error(`Error in beforeSend function for event '${e.event}':`, t),
                            null
                    }
                for (let t of i)
                    if (r.properties && X(r.properties[t]))
                        return sr.warn(`Event '${e.event}' had its '${t}' property removed in a beforeSend function. This property is required for ingestion, so the event will be dropped.`),
                            null;
                return r
            }
            getPageViewId() {
                var e;
                return null == (e = this.pageViewManager.Za) ? void 0 : e.pageViewId
            }
            captureTraceFeedback(e, t) {
                this.capture("$ai_feedback", {
                    $ai_trace_id: String(e),
                    $ai_feedback_text: t
                })
            }
            captureTraceMetric(e, t, i) {
                this.capture("$ai_metric", {
                    $ai_trace_id: String(e),
                    $ai_metric_name: t,
                    $ai_metric_value: String(i)
                })
            }
            sd(e) {
                let t = et(e) && !e
                    , i = rH.Ot() && "true" === rH.Lt("ph_debug");
                return !t && (!!i || e)
            }
        }
        ;
    lE.__defaultExtensionClasses = {},
        lE.Vd = {
            trace: h = () => { }
            ,
            debug: h,
            info: h,
            warn: h,
            error: h,
            fatal: h
        },
        function (e, t) {
            for (let i = 0; t.length > i; i++)
                e.prototype[t[i]] = rS(e.prototype[t[i]])
        }(lE, ["identify"]);
    let lx = ["[data-ph-capture-value]"];
    var lS = class {
        constructor(e) {
            this._instance = e
        }
        refresh(e) {
            var t;
            let i = this._instance.config
                , s = G(i.autocapture) ? i.autocapture : void 0;
            e.enabled = !!i.autocapture,
                e.rageclick = i.rageclick,
                e.maskAllElementAttributes = i.mask_all_element_attributes,
                e.maskAllText = i.mask_all_text,
                e.disableCaptureUrlHashes = i.disable_capture_url_hashes,
                e.getCurrentUrl = i.get_current_url,
                e.remoteRequestsDisabled = this._instance.wc(),
                e.url_allowlist = null == s ? void 0 : s.url_allowlist,
                e.url_ignorelist = null == s ? void 0 : s.url_ignorelist,
                e.dom_event_allowlist = null == s ? void 0 : s.dom_event_allowlist,
                e.element_allowlist = null == s ? void 0 : s.element_allowlist,
                e.css_selector_allowlist = null == s ? void 0 : s.css_selector_allowlist,
                e.css_selector_ignorelist = null == s ? void 0 : s.css_selector_ignorelist,
                e.element_attribute_ignorelist = null == s ? void 0 : s.element_attribute_ignorelist,
                e.capture_copied_text = null == s ? void 0 : s.capture_copied_text,
                e.capture_value_css_selector_allowlist = null != (t = null == s ? void 0 : s.capture_value_css_selector_allowlist) ? t : lx
        }
    }
        ;
    let lk = sr.createLogger("[ExceptionAutocapture]", void 0)
        , l$ = () => { }
        , lT = e => {
            var t;
            if (W(e))
                return null != (t = e.__posthog_layer__) ? t : e.__rrweb_layer__
        }
        ;
    function lP(e, t, i) {
        try {
            if (!(t in e))
                return l$;
            let s = {
                next: e[t]
            }
                , r = i(function (...e) {
                    return s.next.apply(this, e)
                });
            return W(r) && (r.prototype = r.prototype || {},
                Object.defineProperties(r, {
                    __posthog_wrapped__: {
                        enumerable: !1,
                        value: !0
                    },
                    __posthog_layer__: {
                        enumerable: !1,
                        value: s
                    }
                })),
                e[t] = r,
                () => {
                    if (e[t] === r)
                        return void (e[t] = s.next);
                    let i = e[t]
                        , n = lT(i);
                    for (; n;) {
                        if (n.next === r)
                            return void (n.next = s.next);
                        i = n.next,
                            n = lT(i)
                    }
                }
        } catch (e) {
            return l$
        }
    }
    let lR = sr.createLogger("[TracingHeaders]", void 0)
        , lO = sr.createLogger("[Web Vitals]", void 0)
        , lC = ["CLS", "FCP", "INP", "LCP"]
        , lI = ["INP", "LCP"]
        , lA = ["interactionTarget", "interactionType", "inputDelay", "processingDuration", "presentationDelay", "loadState", "target", "url", "timeToFirstByte", "resourceLoadDelay", "resourceLoadDuration", "elementRenderDelay", "largestShiftTarget", "largestShiftTime", "largestShiftValue", "firstByteToFCP"]
        , lM = "disabled"
        , lF = "lazy_loading"
        , lN = sr.createLogger("[SessionRecording]", void 0)
        , lL = [rs, rr, rn, ro, ra, rl, ru, rh, rc]
        , lD = sr.createLogger("[Heatmaps]", void 0);
    function lz(e) {
        return G(e) && "clientX" in e && "clientY" in e && Z(e.clientX) && Z(e.clientY)
    }
    let lj = sr.createLogger("[Product Tours]", void 0)
        , lU = e => {
            var t;
            return !e.config.disable_product_tours && !!(null == (t = e.persistence) ? void 0 : t.get_property(sY))
        }
        , lH = ["$set_once", "$set"]
        , lB = sr.createLogger("[SiteApps]", void 0)
        , lq = "Error while initializing PostHog app with config id ";
    function lW(e, t, i) {
        if (X(e))
            return !1;
        switch (i) {
            case "exact":
                return e === t;
            case "contains":
                return RegExp(t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/_/g, ".").replace(/%/g, ".*"), "i").test(e);
            case "regex":
                try {
                    return new RegExp(t).test(e)
                } catch (e) {
                    return !1
                }
            default:
                return !1
        }
    }
    var lG = class {
        constructor(e) {
            this.Li = e,
                this.Lo = new Set,
                this.No = new Set,
                this.jo = new aT,
                this.qo = (e, t) => this.Bo(e, t) && this.zo(e, t) && this.Ho(e, t) && this.Uo(e, t),
                this.Bo = (e, t) => !(null == t ? void 0 : t.event) || (null == e ? void 0 : e.event) === (null == t ? void 0 : t.event)
        }
        init() {
            var e, t;
            Y(null == (e = this.Li) ? void 0 : e.subscribeCapture) || (this.Wo = null == (t = this.Li) ? void 0 : t.subscribeCapture((e, t) => {
                this.on(e, t)
            }
            ))
        }
        dispose() {
            var e, t, i;
            null == (e = this.Wo) || e.call(this),
                this.Wo = void 0,
                null == (t = this.Li) || null == (i = t.setElementSelectors) || i.call(t, new Set, this),
                this.jo = new aT
        }
        register(e) {
            var t, i;
            if (!Y(null == (t = this.Li) ? void 0 : t.subscribeCapture) && (e.forEach(e => {
                var t;
                this.Lo.add(e),
                    null == (t = e.steps) || t.forEach(e => {
                        this.No.add((null == e ? void 0 : e.event) || "")
                    }
                    )
            }
            ),
                null == (i = this.Li) ? void 0 : i.setElementSelectors)) {
                let e = new Set;
                this.Lo.forEach(t => {
                    var i;
                    null == (i = t.steps) || i.forEach(t => {
                        (null == t ? void 0 : t.selector) && e.add(t.selector)
                    }
                    )
                }
                ),
                    this.Li.setElementSelectors(e, this)
            }
        }
        replace(e) {
            this.Lo.clear(),
                this.No.clear(),
                this.register(e)
        }
        on(e, t) {
            null != t && 0 != e.length && (this.No.has(e) || this.No.has(t.event)) && this.Lo.forEach(e => {
                this.Vo(t, e) && this.jo.emit("actionCaptured", e.name)
            }
            )
        }
        Go(e) {
            this.onAction("actionCaptured", t => e(t))
        }
        Vo(e, t) {
            if (null == (null == t ? void 0 : t.steps))
                return !1;
            for (let i of t.steps)
                if (this.qo(e, i))
                    return !0;
            return !1
        }
        onAction(e, t) {
            return this.jo.on(e, t)
        }
        zo(e, t) {
            if (null == t ? void 0 : t.url) {
                var i, s, r;
                let n = null == e || null == (i = e.properties) ? void 0 : i.$current_url;
                if (!(null == e ? void 0 : e.properties) || !("$current_url" in e.properties))
                    try {
                        n = null == (s = this.Li) || null == (r = s.getActionUrl) ? void 0 : r.call(s)
                    } catch (e) {
                        return !1
                    }
                if (!n || "string" != typeof n || !lW(n, t.url, t.url_matching || "contains"))
                    return !1
            }
            return !0
        }
        Ho(e, t) {
            return !!this.Qo(e, t) && !!this.Jo(e, t) && !!this.Zo(e, t)
        }
        Qo(e, t) {
            var i;
            let s;
            if (!(null == t ? void 0 : t.href))
                return !0;
            let r = this.Ko(e);
            if (r.length > 0)
                return r.some(e => lW(e.href, t.href, t.href_matching || "exact"));
            let n = (null == e || null == (i = e.properties) ? void 0 : i.$elements_chain) || "";
            return !!n && lW((s = n.match(/(?::|")href="(.*?)"/)) ? s[1] : "", t.href, t.href_matching || "exact")
        }
        Jo(e, t) {
            var i, s, r, n;
            if (!(null == t ? void 0 : t.text))
                return !0;
            let o = this.Ko(e);
            if (o.length > 0)
                return o.some(e => lW(e.text, t.text, t.text_matching || "exact") || lW(e.$el_text, t.text, t.text_matching || "exact"));
            let a = (null == e || null == (n = e.properties) ? void 0 : n.$elements_chain) || "";
            return !!a && (i = function (e) {
                let t, i = [], s = /(?::|")text="(.*?)"/g;
                for (; !X(t = s.exec(e));)
                    i.includes(t[1]) || i.push(t[1]);
                return i
            }(a),
                s = t.text,
                r = t.text_matching || "exact",
                i.some(e => lW(e, s, r)))
        }
        Zo(e, t) {
            var i, s;
            if (!(null == t ? void 0 : t.selector))
                return !0;
            let r = null == e || null == (i = e.properties) ? void 0 : i.$element_selectors;
            if (null == r ? void 0 : r.includes(t.selector))
                return !0;
            let n = (null == e || null == (s = e.properties) ? void 0 : s.$elements_chain) || "";
            if (t.selector_regex && n)
                try {
                    return new RegExp(t.selector_regex).test(n)
                } catch (e) { }
            return !1
        }
        Ko(e) {
            var t;
            return null == (null == e || null == (t = e.properties) ? void 0 : t.$elements) ? [] : null == e ? void 0 : e.properties.$elements
        }
        Uo(e, t) {
            return !(null == t ? void 0 : t.properties) || 0 === t.properties.length || aL(t.properties.reduce((e, t) => {
                let i = q(t.value) ? t.value.map(String) : null != t.value ? [String(t.value)] : [];
                return e[t.key] = {
                    values: i,
                    operator: t.operator || "exact"
                },
                    e
            }
                , {}), null == e ? void 0 : e.properties)
        }
    }
        , lV = class {
            constructor(e, t) {
                this.Yo = t,
                    this.Xo = [],
                    this.Li = e,
                    this.tl = new Map,
                    this.el = new Map,
                    this.il = new Map
            }
            nl() {
                var e, t;
                this.sl = null == (e = (t = this.Li).subscribeSession) ? void 0 : e.call(t, e => this.rl(e))
            }
            ll(e) {
                return !1
            }
            al() {
                return null
            }
            ul(e) { }
            cl() { }
            hl(e, t) {
                return !!e && aL(e.propertyFilters, null == t ? void 0 : t.properties)
            }
            dl(e, t) {
                let i = new Map;
                return e.forEach(e => {
                    var s;
                    null == (s = e.conditions) || null == (s = s[t]) || null == (s = s.values) || s.forEach(t => {
                        if (null == t ? void 0 : t.name) {
                            let s = i.get(t.name) || [];
                            s.push(e.id),
                                i.set(t.name, s)
                        }
                    }
                    )
                }
                ),
                    i
            }
            vl(e, t, i) {
                let s = (i === oy.Activation ? this.tl : this.el).get(e)
                    , r = [];
                return this.fl(e => {
                    r = e.filter(e => null == s ? void 0 : s.includes(e.id))
                }
                ),
                    r.filter(s => {
                        var r;
                        let n = null == (r = s.conditions) || null == (r = r[i]) || null == (r = r.values) ? void 0 : r.find(t => t.name === e);
                        return this.hl(n, t)
                    }
                    )
            }
            register(e) {
                this.pl(e, !1)
            }
            replace(e) {
                this.pl(e, !0)
            }
            pl(e, t) {
                Y(this.Li.subscribeCapture) || (this.gl(e, t),
                    this.ml(e, t))
            }
            ml(e, t) {
                var i;
                let s = e.filter(e => {
                    var t;
                    return null == (t = e.conditions) || null == (t = t.actions) || null == (t = t.values) ? void 0 : t.length
                }
                );
                if (t && this.il.clear(),
                    0 === s.length)
                    return void (t && (null == (i = this.yl) || i.replace([])));
                this.yl || (this.yl = new lG(this.Li),
                    this.yl.init(),
                    this.yl.Go(e => this.onAction(e)));
                let r = [];
                s.forEach(e => {
                    var t;
                    null == (t = e.conditions) || null == (t = t.actions) || t.values.forEach(t => {
                        if (r.push(t),
                            t.name) {
                            var i;
                            let s = null != (i = this.il.get(t.name)) ? i : [];
                            s.includes(e.id) || s.push(e.id),
                                this.il.set(t.name, s)
                        }
                    }
                    )
                }
                ),
                    t ? this.yl.replace(r) : this.yl.register(r)
            }
            bl(e, t) {
                t.forEach((t, i) => {
                    var s;
                    let r = null != (s = e.get(i)) ? s : [];
                    t.forEach(e => {
                        r.includes(e) || r.push(e)
                    }
                    ),
                        e.set(i, r)
                }
                )
            }
            gl(e, t) {
                var i, s;
                let r = e.filter(e => {
                    var t, i;
                    return (null == (t = e.conditions) ? void 0 : t.events) && (null == (i = e.conditions) || null == (i = i.events) || null == (i = i.values) ? void 0 : i.length) > 0
                }
                )
                    , n = e.filter(e => {
                        var t, i;
                        return (null == (t = e.conditions) ? void 0 : t.cancelEvents) && (null == (i = e.conditions) || null == (i = i.cancelEvents) || null == (i = i.values) ? void 0 : i.length) > 0
                    }
                    )
                    , o = this.dl(e, oy.Activation)
                    , a = this.dl(e, oy.Cancellation);
                t ? (this.tl = o,
                    this.el = a) : (this.bl(this.tl, o),
                        this.bl(this.el, a)),
                    (0 !== r.length || 0 !== n.length || e.some(e => {
                        var t;
                        return null == (t = e.conditions) || null == (t = t.actions) || null == (t = t.values) ? void 0 : t.length
                    }
                    )) && (null != this.Wo || (this.Wo = null == (i = (s = this.Li).subscribeCapture) ? void 0 : i.call(s, (e, t) => {
                        this.onEvent(e, t)
                    }
                    )))
            }
            onEvent(e, t) {
                var i, s;
                let r = this._l()
                    , n = (null == t || null == (i = t.properties) ? void 0 : i.$survey_id) || (null == t || null == (s = t.properties) ? void 0 : s.$product_tour_id);
                if (n && this.getActivatedIds().includes(n)) {
                    let i = this.wl(e, n, t);
                    if ("consume" === i)
                        return r.info("event consumed activated item, removing it", {
                            event: e,
                            itemId: n
                        }),
                            void this.kl([n]);
                    if ("persist" === i)
                        return r.info("shown item promoted to persisted activation", {
                            event: e,
                            itemId: n
                        }),
                            this.Sl(n),
                            void this.xl([n])
                }
                if (this.el.has(e)) {
                    let i = this.vl(e, t, oy.Cancellation);
                    i.length > 0 && (r.info("cancel event matched, cancelling items", {
                        event: e,
                        itemsToCancel: i.map(e => e.id)
                    }),
                        this.kl(i.map(e => e.id)),
                        i.forEach(e => this.$l(e.id)))
                }
                if (!this.tl.has(e))
                    return;
                r.info("event name matched", {
                    event: e,
                    eventPayload: t,
                    items: this.tl.get(e)
                });
                let o = this.vl(e, t, oy.Activation);
                this.Cl(o.map(e => e.id))
            }
            onAction(e) {
                this.il.has(e) && this.Cl(this.il.get(e) || [])
            }
            Cl(e) {
                if (0 === e.length)
                    return;
                let t = !!this.Li.getSessionId()
                    , i = [];
                for (let s of e)
                    t && this.ll(s) ? this.Sl(s) && this.Tl(s) : i.push(s);
                i.length > 0 && (this.Xo = [...new Set([...this.Xo, ...i])]),
                    this._l().info("updating activated items", {
                        activatedItems: this.getActivatedIds()
                    }),
                    this.Il()
            }
            Sl(e) {
                this.Xo = this.Xo.filter(t => t !== e);
                let t = this.Ml();
                return !t.includes(e) && (this.El([...t, e]),
                    this.Al(),
                    !0)
            }
            kl(e) {
                let t = new Set(e);
                this.Xo = this.Xo.filter(e => !t.has(e));
                let i = this.Rl()
                    , s = i.filter(e => !t.has(e));
                s.length !== i.length && (this.El(s),
                    0 === s.length && this.Pl()),
                    this.xl(e),
                    this.Il()
            }
            Il() {
                try {
                    var e;
                    null == (e = this.Yo) || e.call(this)
                } catch (e) {
                    this._l().error("Error while handling activated items change", e)
                }
            }
            Ol() {
                let e = this.al();
                if (!e)
                    return {};
                let t = this.Li.getProperty(e);
                return t && "object" == typeof t ? t : {}
            }
            Tl(e) {
                if (!this.al())
                    return;
                let t = this.Ol();
                this.ul(tk(tk({}, t), {}, {
                    [e]: Date.now()
                }))
            }
            xl(e) {
                if (!this.al())
                    return;
                let t = this.Ol()
                    , i = {}
                    , s = !1;
                for (let [r, n] of Object.entries(t))
                    e.includes(r) ? s = !0 : i[r] = n;
                s && (V(i) ? this.cl() : this.ul(i))
            }
            Fl() {
                this.al() && this.cl()
            }
            getActivationTimestamp(e) {
                if (!this.Ml().includes(e))
                    return;
                let t = this.Ol()[e];
                return Z(t) ? t : void 0
            }
            Rl() {
                let e = this.Dl();
                return this.Li.getProperty(e) || []
            }
            Ml() {
                let e = this.Rl();
                if (0 === e.length)
                    return [];
                let t = this.Li.getProperty(this.Ll())
                    , i = this.Li.getSessionId();
                return i && t === i ? e : []
            }
            Al() {
                let e = this.Li.getSessionId();
                e && this.Nl(e)
            }
            Pl() {
                this.jl()
            }
            rl(e) {
                let t = this.Li.getProperty(this.Ll());
                if (t && t !== e) {
                    let e = this.Rl()
                        , t = this.Ol();
                    e.length > 0 && (this.El([]),
                        e.filter(e => Z(t[e])).forEach(e => this.$l(e))),
                        this.Pl(),
                        this.Fl(),
                        e.length > 0 && this.Il()
                }
            }
            getActivatedIds() {
                return [...new Set([...this.Ml(), ...this.Xo])].filter(e => !this.ql(e))
            }
            dispose() {
                var e, t, i;
                null == (e = this.sl) || e.call(this),
                    this.sl = void 0,
                    null == (t = this.Wo) || t.call(this),
                    this.Wo = void 0,
                    null == (i = this.yl) || i.dispose(),
                    this.yl = void 0
            }
            reset() {
                this.Xo = [],
                    this.Rl().length > 0 && this.El([]),
                    this.Pl(),
                    this.Fl(),
                    this.Il()
            }
            getEventToItemsMap() {
                return this.tl
            }
            Bl() {
                return this.yl
            }
        }
        , lY = class extends lV {
            constructor(e, t, i, s) {
                var r;
                super({
                    subscribeCapture(t) {
                        let i = e.onEvent(e => t(e.event, e));
                        return () => i.dispose()
                    },
                    subscribeSession(t) {
                        let i = e.onSession(t);
                        return () => i.dispose()
                    },
                    getSessionId() {
                        var t;
                        return null == (t = e.session) ? void 0 : t.sessionId
                    },
                    getProperty: t => e.kv.get(t),
                    getActionUrl: null == i ? void 0 : i.getActionUrl,
                    setElementSelectors: null != (r = null == i ? void 0 : i.setElementSelectors) ? r : (t, i) => {
                        var s;
                        return null == (s = e.getExtension("autocapture")) ? void 0 : s.setElementSelectors(t, i)
                    }
                }, s),
                    this.zl = e,
                    this.Hl = t,
                    this.nl()
            }
            Dl() {
                return sO
            }
            Ll() {
                return sC
            }
            al() {
                return sI
            }
            ul(e) {
                this.zl.kv.set({
                    [sI]: e
                })
            }
            cl() {
                this.zl.kv.remove(sI)
            }
            ll(e) {
                var t;
                let i;
                this.fl(t => {
                    i = t.find(t => t.id === e)
                }
                );
                let s = null == i || null == (t = i.appearance) ? void 0 : t.surveyPopupDelaySeconds;
                return Z(s) && s > 0
            }
            Ul() {
                return ow.SHOWN
            }
            fl(e) {
                this.Hl.getSurveys(e)
            }
            $l(e) {
                this.Hl.cancelPendingSurvey(e)
            }
            _l() {
                return aq
            }
            El(e) {
                this.zl.kv.set({
                    [sO]: e
                })
            }
            Nl(e) {
                this.zl.kv.set({
                    [sC]: e
                })
            }
            jl() {
                this.zl.kv.remove(sC)
            }
            ql() {
                return !1
            }
            wl(e, t, i) {
                var s, r, n;
                let o;
                return e === ow.SENT && !1 === (null == i || null == (s = i.properties) ? void 0 : s.$survey_completed) ? "ignore" : (this.fl(e => {
                    o = e.find(e => e.id === t)
                }
                ),
                    !o || aA(r = o) && (null == (n = r.conditions) || null == (n = n.events) ? void 0 : n.repeatedActivation) || "always" === r.schedule ? e === ow.SHOWN ? "consume" : "ignore" : e === ow.SHOWN ? "persist" : e === ow.DISMISSED || e === ow.SENT ? "consume" : "ignore")
            }
            getSurveys() {
                return this.getActivatedIds()
            }
            getEventToSurveys() {
                return this.getEventToItemsMap()
            }
        }
        ;
    let lJ = (e, t) => (null == e ? void 0 : e.then) ? e.then(t) : t(e)
        , lK = "SDK is not enabled or survey functionality is not yet loaded"
        , lQ = "Disabled. Not loading surveys.";
    var lX = class {
        constructor(e) {
            this.Wl = e,
                this.name = "surveys",
                this._surveyEventReceiver = null,
                this._surveyManager = null,
                this.Vl = !1,
                this.Gl = !1,
                this.Ql = [],
                this.Jl = [],
                this.Zl = null,
                this.Kl = null,
                this.Mi = !1,
                this.Yl = new Set,
                this.onRemoteConfig = e => {
                    if (this.Mi || this.Nr.disableSurveys)
                        return;
                    if (!e.ok)
                        return this.Gl = !0,
                            this.Xl({
                                isLoaded: !1,
                                error: "Remote config unavailable. Not loading surveys."
                            }),
                            aq.warn("Remote config unavailable. Not loading surveys.");
                    let t = e.config.surveys;
                    if (X(t))
                        return aq.warn("Flags not loaded yet. Not loading surveys.");
                    this.ta = et(t) ? t : t.length > 0,
                        aq.info(`flags response received, isSurveysEnabled: ${this.ta}`),
                        this.loadIfEnabled()
                }
                ,
                this.Xl = e => {
                    this.Jl.slice().forEach(t => this.ea(t, e))
                }
        }
        setup(e) {
            if (!this.Mi)
                return this.ia = e,
                    lJ(e.kv.initialize(), () => {
                        if (this.ia !== e || this.Mi)
                            return;
                        this.ia = void 0,
                            this.zl = e;
                        let t = e.onRemoteConfig(this.onRemoteConfig);
                        this.Mi ? t.dispose() : (this.na = t,
                            this.loadIfEnabled())
                    }
                    )
        }
        dispose() {
            var e, t, i, s, r;
            this.Mi || (this.Mi = !0,
                this.ia = void 0,
                this.zl = void 0,
                null == (e = this.na) || e.dispose(),
                this.na = void 0,
                null == (t = this._surveyEventReceiver) || t.dispose(),
                this._surveyEventReceiver = null,
                null == (i = this._surveyManager) || null == (s = i.dispose) || s.call(i),
                this._surveyManager = null,
                this.Ql = [],
                this.Jl.forEach(e => {
                    e.active = !1
                }
                ),
                this.Jl = [],
                null == (r = this.sa) || r.call(this),
                this.sa = void 0,
                this.Zl = null,
                this.Yl.forEach(e => clearTimeout(e)),
                this.Yl.clear())
        }
        get Nr() {
            return this.Wl.get()
        }
        getRenderContext() {
            if (!this.zl)
                return;
            let e = this;
            return {
                client: this.zl,
                get config() {
                    return e.Nr
                },
                surveys: e
            }
        }
        initialize() {
            this.loadIfEnabled()
        }
        reset() {
            var e, t, i;
            null == (e = this._surveyManager) || null == (t = e.clearInMemoryInProgressSurveyState) || t.call(e);
            try {
                null == (i = this._surveyEventReceiver) || i.reset(),
                    localStorage.removeItem("lastSeenSurveyDate");
                let e = [];
                for (let t = 0; t < localStorage.length; t++) {
                    let i = localStorage.key(t);
                    ((null == i ? void 0 : i.startsWith("seenSurvey_")) || (null == i ? void 0 : i.startsWith("inProgressSurvey_"))) && e.push(i)
                }
                e.forEach(e => localStorage.removeItem(e))
            } catch (e) { }
            this.Xl()
        }
        loadIfEnabled() {
            if (this.Mi || !this.zl)
                return;
            let e = this.Nr;
            if (this._surveyManager)
                return;
            if (this.Vl)
                return void aq.info("Already initializing surveys, skipping...");
            if (e.disableSurveys)
                return void aq.info(lQ);
            if (e.cookielessMode && this.zl.isOptedOut)
                return void aq.info("Not loading surveys in cookieless mode without consent.");
            let t = this.Wl.getExtensions();
            if (!t)
                return void this.ra("PostHog Extensions not found.");
            if (Y(this.ta) && !e.advancedEnableSurveys)
                return;
            let i = this.ta || e.advancedEnableSurveys;
            this.Vl = !0,
                this.Gl = !1;
            try {
                let e = t.generateSurveys;
                if (e)
                    return this.oa(e, i),
                        void (this.Vl = !1);
                let s = t.loadExternalDependency;
                if (!s)
                    return this.ra(sR),
                        void (this.Vl = !1);
                s(e => {
                    try {
                        if (this.Mi)
                            return;
                        let t = this.Wl.getExtensions();
                        !e && (null == t ? void 0 : t.generateSurveys) ? this.oa(t.generateSurveys, i) : this.ra("Could not load surveys script", e)
                    } finally {
                        this.Vl = !1
                    }
                }
                )
            } catch (e) {
                throw this.Vl = !1,
                this.ra("Error initializing surveys", e),
                e
            }
        }
        oa(e, t) {
            var i;
            if (this.Mi)
                return;
            this._surveyManager = e(t),
                this._surveyEventReceiver = this.la(this.zl, this.Xl);
            let s = null == (i = this.zl) ? void 0 : i.kv.get(sT);
            s && this.aa(s),
                aq.info("Surveys loaded successfully"),
                this.ua(),
                this.Xl(),
                this.ca({
                    isLoaded: !0
                })
        }
        la(e, t) {
            return new lY(e, this, void 0, t)
        }
        ra(e, t) {
            this.Gl = !0,
                aq.error(e, t),
                this.Xl({
                    isLoaded: !1,
                    error: e
                }),
                this.ca({
                    isLoaded: !1,
                    error: e
                })
        }
        onSurveysLoaded(e) {
            return this.Ql.push(e),
                this._surveyManager && this.ca({
                    isLoaded: !0
                }),
                () => {
                    this.Ql = this.Ql.filter(t => t !== e)
                }
        }
        getSurveys(e, t = !1) {
            if (this.Mi)
                return;
            let i = this.zl;
            if (!i)
                return e([], {
                    isLoaded: !1,
                    error: lK
                });
            if (this.Nr.disableSurveys)
                return aq.info(lQ),
                    e([]);
            let s = i.kv.get(sT);
            if (s && !t)
                return e(s, {
                    isLoaded: !0
                }),
                    void (this.ha() && this.getSurveys(() => { }
                        , !0));
            if (this.Zl)
                return void this.Zl.then(({ surveys: t, context: i }) => {
                    this.Mi || e(t, i)
                }
                ).catch(e => aq.error("Error in survey callback", e));
            let r = i.sendRequest("/api/surveys/", {
                method: "GET",
                query: {
                    token: i.projectToken
                },
                sentAt: "query",
                timeoutMs: this.Nr.requestTimeoutMs
            }).then(e => {
                try {
                    return this.da(i, e)
                } catch (e) {
                    return aq.error("Error processing surveys response", e),
                        this.da(i, {
                            statusCode: 0,
                            error: e
                        })
                }
            }
                , e => this.da(i, {
                    statusCode: 0,
                    error: e
                }));
            this.Zl = r;
            let n = () => {
                this.Zl === r && (this.Zl = null)
            }
                ;
            r.then(t => {
                n(),
                    this.Mi || (this.Xl(t.context),
                        e(t.surveys, t.context))
            }
                , n).catch(e => aq.error("Error in survey callback", e))
        }
        da(e, t) {
            if (this.Mi)
                return {
                    surveys: [],
                    context: {
                        isLoaded: !1,
                        error: lK
                    }
                };
            let i = t.statusCode;
            if (200 !== i || !t.json) {
                let e = `Surveys API could not be loaded, status: ${i}`;
                return 0 !== i ? aq.error(e) : t.error || aq.warn(e),
                    this.Kl = Date.now(),
                {
                    surveys: [],
                    context: {
                        isLoaded: !1,
                        error: e
                    }
                }
            }
            this.Kl = null;
            let s = t.json.surveys || [];
            return e.kv.set({
                [sT]: s,
                [sP]: Date.now()
            }),
                this.aa(s),
            {
                surveys: s,
                context: {
                    isLoaded: !0
                }
            }
        }
        aa(e) {
            let t = e.filter(e => {
                var t;
                return !(!e.start_date || e.end_date) && (aA(e) || !!(null == (t = e.conditions) || null == (t = t.actions) || null == (t = t.values) ? void 0 : t.length))
            }
            );
            this.va(t)
        }
        va(e) {
            var t;
            null == (t = this._surveyEventReceiver) || t.replace(e)
        }
        ha() {
            return this.fa() && !this.Zl && !this.pa()
        }
        fa() {
            var e;
            let t = null == (e = this.zl) ? void 0 : e.kv.get(sP);
            return Z(t) && Date.now() - t > 3e5
        }
        pa() {
            return Z(this.Kl) && 3e5 > Date.now() - this.Kl
        }
        markSurveyAsSeen(e, t) {
            var i;
            aW({
                id: e,
                current_iteration: null != (i = null == t ? void 0 : t.iteration) ? i : null
            });
            try {
                localStorage.setItem("lastSeenSurveyDate", (new Date).toISOString())
            } catch (e) { }
            this.Xl()
        }
        ca(e) {
            for (let t of this.Ql) {
                if (this.Mi)
                    return;
                try {
                    e.isLoaded ? this.getSurveys(t) : t([], e)
                } catch (e) {
                    aq.error("Error in survey callback", e)
                }
            }
        }
        getActiveMatchingSurveys(e, t = !1) {
            if (!X(this._surveyManager))
                return this._surveyManager.getActiveMatchingSurveys(e, t);
            aq.warn("init was not called")
        }
        onActiveMatchingSurveysChanged(e) {
            var t;
            if (this.Mi)
                return () => { }
                    ;
            let i = {
                callback: e,
                active: !0,
                revision: 0
            };
            this.Jl.push(i),
                this.ua();
            let s = null == (t = this.zl) ? void 0 : t.kv.get(sT);
            return !this.Nr.disableSurveys && (this._surveyManager || !this.Gl || this.Vl) && (s || X(this.Kl) || this.Zl) ? this._surveyManager && this.ea(i) : this.ea(i, {
                isLoaded: !1
            }),
                () => {
                    var e;
                    i.active = !1,
                        this.Jl = this.Jl.filter(e => e !== i),
                        0 === this.Jl.length && (null == (e = this.sa) || e.call(this),
                            this.sa = void 0)
                }
        }
        ua() {
            var e, t;
            this._surveyManager && this.Jl.length > 0 && (null != this.sa || (this.sa = null == (e = (t = this.Wl).onMatchingConditionsChanged) ? void 0 : e.call(t, this.Xl)))
        }
        ea(e, t) {
            if (this.Mi || !e.active)
                return;
            let i = ++e.revision
                , s = s => {
                    if (!this.Mi && e.active && i === e.revision)
                        try {
                            let i = null != t ? t : {
                                isLoaded: !0
                            }
                                , r = JSON.stringify([s, i]);
                            if (r === e.lastResult)
                                return;
                            e.lastResult = r,
                                e.callback(s, i)
                        } catch (e) {
                            aq.error("Error in active matching surveys callback", e)
                        }
                }
                ;
            try {
                t && !t.isLoaded ? s([]) : this.getActiveMatchingSurveys(s)
            } catch (e) {
                aq.error("Error in active matching surveys callback", e)
            }
        }
        ga(e) {
            let t = null;
            return this.getSurveys(i => {
                var s;
                t = null != (s = i.find(t => t.id === e)) ? s : null
            }
            ),
                t
        }
        ma(e) {
            if (X(this._surveyManager))
                return {
                    eligible: !1,
                    reason: lK
                };
            let t = "string" == typeof e ? this.ga(e) : e;
            return t ? this._surveyManager.checkSurveyEligibility(t) : {
                eligible: !1,
                reason: "Survey not found"
            }
        }
        ya(e) {
            var t;
            if (!(null == (t = this.zl) ? void 0 : t.canCapture))
                return {
                    eligible: !1,
                    reason: "PostHog is not capturing, so a survey response cannot be recorded"
                };
            if (X(this._surveyManager))
                return {
                    eligible: !1,
                    reason: lK
                };
            let i = "string" == typeof e ? this.ga(e) : e;
            return i ? this._surveyManager.checkSurveyRenderability(i) : {
                eligible: !1,
                reason: "Survey not found"
            }
        }
        canRenderSurvey(e) {
            if (X(this._surveyManager))
                return aq.warn("init was not called"),
                {
                    visible: !1,
                    disabledReason: lK
                };
            let t = this.ya(e);
            return {
                visible: t.eligible,
                disabledReason: t.reason
            }
        }
        canRenderSurveyAsync(e, t) {
            return X(this._surveyManager) ? (aq.warn("init was not called"),
                Promise.resolve({
                    visible: !1,
                    disabledReason: lK
                })) : new Promise(i => {
                    this.getSurveys(t => {
                        var s;
                        let r = null != (s = t.find(t => t.id === e)) ? s : null;
                        if (r) {
                            let e = this.ya(r);
                            i({
                                visible: e.eligible,
                                disabledReason: e.reason
                            })
                        } else
                            i({
                                visible: !1,
                                disabledReason: "Survey not found"
                            })
                    }
                        , t)
                }
                )
        }
        renderSurvey(e, t, i) {
            var s, r, n;
            if (!(null == (s = this.zl) ? void 0 : s.canCapture))
                return;
            if (X(this._surveyManager))
                return void aq.warn("init was not called");
            let o = "string" == typeof e ? this.ga(e) : e;
            if (!(null == o ? void 0 : o.id))
                return void aq.warn("Survey not found");
            if (!aG.includes(o.type))
                return void aq.warn(`Surveys of type ${o.type} cannot be rendered in the app`);
            let a = null == (r = typeof document > "u" ? void 0 : document) ? void 0 : r.querySelector(t);
            if (a) {
                if (null == (n = o.appearance) ? void 0 : n.surveyPopupDelaySeconds) {
                    aq.info(`Rendering survey ${o.id} with delay of ${o.appearance.surveyPopupDelaySeconds} seconds`);
                    let e = setTimeout(() => {
                        var t, s, r;
                        this.Yl.delete(e),
                            !this.Mi && (null == (t = this.zl) ? void 0 : t.canCapture) && (aq.info(`Rendering survey ${o.id} with delay of ${null == (s = o.appearance) ? void 0 : s.surveyPopupDelaySeconds} seconds`),
                                null == (r = this._surveyManager) || r.renderSurvey(o, a, i),
                                aq.info(`Survey ${o.id} rendered`))
                    }
                        , 1e3 * o.appearance.surveyPopupDelaySeconds);
                    return void this.Yl.add(e)
                }
                this._surveyManager.renderSurvey(o, a, i)
            } else
                aq.warn("Survey element not found")
        }
        displaySurvey(e, t) {
            var i, s;
            if (!(null == (i = this.zl) ? void 0 : i.canCapture))
                return;
            if (X(this._surveyManager))
                return void aq.warn("init was not called");
            let r = this.ga(e);
            if (!r)
                return void aq.warn("Survey not found");
            let n = r;
            if ((null == (s = r.appearance) ? void 0 : s.surveyPopupDelaySeconds) && t.ignoreDelay && (n = tk(tk({}, r), {}, {
                appearance: tk(tk({}, r.appearance), {}, {
                    surveyPopupDelaySeconds: 0
                })
            })),
                t.displayType !== ox.Popover && t.initialResponses && aq.warn("initialResponses is only supported for popover surveys. prefill will not be applied."),
                !1 === t.ignoreConditions) {
                let e = this.ma(r);
                if (!e.eligible)
                    return void aq.warn("Survey is not eligible to be displayed: ", e.reason)
            }
            t.displayType !== ox.Inline ? this._surveyManager.handlePopoverSurvey(n, t) : this.renderSurvey(n, t.selector, t.properties)
        }
        cancelPendingSurvey(e) {
            X(this._surveyManager) ? aq.warn("init was not called") : this._surveyManager.cancelSurvey(e)
        }
        handlePageUnload() {
            var e, t;
            null == (e = this._surveyManager) || null == (t = e.handlePageUnload) || t.call(e)
        }
    }
        , lZ = class {
            constructor(e) {
                this._instance = e
            }
            get() {
                var e, t, i, s;
                let r = null == (e = this._instance) ? void 0 : e.config;
                return {
                    disableSurveys: !!(null == r ? void 0 : r.disable_surveys),
                    cookielessMode: !!(null == r ? void 0 : r.cookieless_mode),
                    advancedEnableSurveys: !!(null == r ? void 0 : r.advanced_enable_surveys),
                    requestTimeoutMs: null != (t = null == r ? void 0 : r.surveys_request_timeout_ms) ? t : 1e4,
                    prefillFromUrl: !!(null == r || null == (i = r.surveys) ? void 0 : i.prefillFromUrl),
                    automaticDisplay: !(null == r ? void 0 : r.disable_surveys_automatic_display),
                    featureFlagEvaluation: !(null == r ? void 0 : r.advanced_disable_feature_flags),
                    overrideLanguage: null == r ? void 0 : r.override_display_language,
                    prepareStylesheet: null == r ? void 0 : r.prepare_external_dependency_stylesheet,
                    get_current_url: null == r ? void 0 : r.get_current_url,
                    uiHost: null == (s = this._instance) || null == (s = s.requestRouter) ? void 0 : s.endpointFor("ui", "")
                }
            }
            getExtensions() {
                let e = null == O ? void 0 : O.__PosthogExtensions__;
                if (!e || !this._instance)
                    return;
                let t = this._instance
                    , { generateSurveys: i, loadExternalDependency: s } = e;
                return {
                    generateSurveys: i ? e => i(t, e) : void 0,
                    loadExternalDependency: s ? e => s(t, "surveys", e) : void 0
                }
            }
            onMatchingConditionsChanged(e) {
                var t, i;
                let s = null == (t = this._instance) ? void 0 : t._addCaptureHook(t => {
                    "$pageview" !== t && t !== ow.SHOWN && t !== ow.DISMISSED && t !== ow.SENT || e()
                }
                )
                    , r = () => e();
                rP(y, "PHSurveyShown", r);
                let n = !1
                    , o = null == (i = this._instance) ? void 0 : i.onFeatureFlags(() => {
                        n && e()
                    }
                    );
                return n = !0,
                    () => {
                        n = !1,
                            null == s || s(),
                            null == o || o(),
                            null == y || y.removeEventListener("PHSurveyShown", r)
                    }
            }
        }
        ;
    let l0 = (null == y ? void 0 : y.location) ? n2(y.location.hash, "__posthog") || n2(location.hash, "state") : null
        , l1 = "_postHogToolbarParams"
        , l2 = sr.createLogger("[Toolbar]", void 0)
        , l3 = sr.createLogger("[FeatureFlags]", void 0)
        , l5 = (c = {
            debugEnabled: !0
        },
            sr.createLogger("[FeatureFlags]", c))
        , l4 = "\" failed. Feature flags didn't load in time."
        , l6 = [502, 504]
        , l8 = ["click", "keydown", "wheel", "touchstart", "pointerdown"]
        , l9 = "connection_error"
        , l7 = e => {
            let t = {};
            for (let i = 0; e.length > i; i++)
                t[e[i]] = !0;
            return t
        }
        , ue = e => {
            let t = {};
            for (let [i, s] of rx(e || {}))
                s && (t[i] = s);
            return t
        }
        , ut = (e, t) => {
            var i, s;
            let r;
            return e.distinctId === t.distinctId && e.sessionId === t.sessionId && (i = e.groups,
                s = t.groups,
                (r = Object.keys(i)).length === Object.keys(s).length && r.every(e => i[e] === s[e]))
        }
        ;
    var ui = class {
        constructor(e) {
            this.name = "featureFlags",
                this.Qd = !1,
                this.featureFlagEventHandlers = [],
                this.R = l3,
                this.Jd = {},
                this.Zd = {},
                this.Kd = [],
                this.Yd = new Set,
                this.Xd = new Set,
                this.tv = !1,
                this.ev = !1,
                this.iv = 0,
                this.nv = !1,
                this.sv = !1,
                this.rv = !1,
                this.ov = new Map,
                this.lv = !1,
                this.av = !1,
                this.uv = !1,
                this.hv = 0,
                this.dv = !1,
                this.an = () => {
                    let e = this.vv();
                    this.hv = 0,
                        e && this.reloadFeatureFlags()
                }
                ,
                this.fv = () => {
                    var e, t;
                    let i = this.pv
                        , s = null != (e = this.gv) ? e : i;
                    Y(i) || Y(s) || this.Nr.remoteRequestsDisabled || !this.mv || "hidden" === this.mv.visibilityState || Date.now() - (null != (t = this.yv) ? t : 0) < s || (this.gv = this.dv || !this.Nr.idleRefreshBackoff ? i : Math.min(2 * s, 36e5),
                        this.dv = !1,
                        this.reloadFeatureFlags(),
                        this.bv())
                }
                ,
                this._v = () => {
                    this.dv && this.gv === this.pv || this.wv()
                }
                ,
                this.ln = () => {
                    var e;
                    "visible" === (null == (e = this.mv) ? void 0 : e.visibilityState) && this.wv()
                }
                ,
                this.Wl = e
        }
        get Sv() { }
        xv() {
            this.zl && this.$v()
        }
        setup(e) {
            try {
                this.Cv = typeof window > "u" ? void 0 : window,
                    this.mv = typeof document > "u" ? void 0 : document
            } catch (e) {
                this.Cv = void 0,
                    this.mv = void 0
            }
            return this.ia = e,
                this.R = e.logger.createLogger("[FeatureFlags]"),
                lJ(e.kv.initialize(), () => {
                    this.ia === e && (this.ia = void 0,
                        this.zl = e,
                        this.Tv(e))
                }
                )
        }
        Tv(e) {
            var t;
            if (this.zl === e)
                return this.Cv && rP(this.Cv, "online", this.an),
                    this.$v(),
                    this.Iv = e.registerDynamicEventProperties(() => this.Mv() ? this.Jd : this.Zd),
                    this.Ev = null == (t = this.Sv) ? void 0 : t.onCrossTabFeatureFlagChange(() => {
                        this.Av(),
                            this.Rv(),
                            this.Pv()
                    }
                    ),
                    this.Rv(),
                    this.initialize()
        }
        wv() {
            this.dv = !0,
                this.gv = this.pv,
                this.fv()
        }
        $v() {
            var e;
            let t = this.Nr.refreshIntervalMs
                , i = !this.Nr.remoteRequestsDisabled && this.mv && !Y(t) && t > 0 ? t : void 0;
            this.Nr.idleRefreshBackoff || (this.gv = i),
                i !== this.pv && (this.Ov(),
                    Y(i) || (this.pv = i,
                        this.gv = i,
                        this.bv(),
                        (null == (e = this.mv) ? void 0 : e.addEventListener) && (rP(this.mv, sk, this.ln),
                            rb(l8, e => {
                                rP(this.mv, e, this._v, {
                                    capture: !0
                                })
                            }
                            ))))
        }
        bv() {
            Y(this.pv) || (Y(this.Fv) || clearInterval(this.Fv),
                this.yv = Date.now(),
                this.Fv = setInterval(this.fv, this.pv))
        }
        Ov() {
            var e, t;
            Y(this.Fv) || (clearInterval(this.Fv),
                this.Fv = void 0,
                null == (e = this.mv) || null == (t = e.removeEventListener) || t.call(e, "visibilitychange", this.ln),
                rb(l8, e => {
                    var t, i;
                    null == (t = this.mv) || null == (i = t.removeEventListener) || i.call(t, e, this._v, {
                        capture: !0
                    })
                }
                )),
                this.pv = void 0,
                this.gv = void 0,
                this.dv = !1,
                this.yv = void 0
        }
        destroy() {
            this.Dv()
        }
        dispose() {
            this.Dv()
        }
        Dv() {
            var e, t, i;
            this.Ov(),
                this.iv++,
                this.sv = !1,
                this.ia = void 0,
                this.Lv(this.Yd, "cancelled"),
                this.Lv(this.Xd, "cancelled"),
                this.zl && (this.Nv(),
                    null == (e = this.Iv) || e.dispose(),
                    this.Iv = void 0,
                    null == (t = this.Ev) || t.call(this),
                    this.Ev = void 0,
                    this.Kd = [],
                    null == (i = this.Cv) || i.removeEventListener("online", this.an),
                    this.zl = void 0)
        }
        get Nr() {
            return this.Wl.get()
        }
        jv(e) {
            var t;
            return this.qv && e in this.qv ? this.qv[e] : null == (t = this.zl) ? void 0 : t.kv.get(e)
        }
        Av() {
            return !!this.qv && (this.qv = void 0,
                !0)
        }
        Bv() {
            var e;
            return !Y(null == (e = this.zl) ? void 0 : e.kv.get("$enabled_feature_flags")) && this.Av()
        }
        $t(e) {
            this.zv(() => {
                var t;
                return null == (t = this.zl) ? void 0 : t.kv.set(e)
            }
            )
        }
        Hv(e, t, i) {
            if (!this.Sv || !e.$enabled_feature_flags)
                return;
            let s = this.jv("$enabled_feature_flags") || {}
                , r = e.$enabled_feature_flags || {}
                , n = t.flags || t.featureFlags
                , o = t.flags ? Object.entries(t.flags).filter(([, e]) => !(null == e ? void 0 : e.failed)).map(([e]) => e) : []
                , a = !!t.errorsWhileComputingFlags && !!t.flags
                , l = a ? o : i && !q(n) ? Object.keys(n || {}) : Array.from(new Set([...Object.keys(s), ...Object.keys(r)]))
                , u = this.jv("$feature_flag_payloads") || {}
                , h = e.$feature_flag_payloads || {}
                , c = a || i ? l : Array.from(new Set([...Object.keys(u), ...Object.keys(h)]))
                , d = !a && !i
                , p = !!d || l
                , f = {
                    [sc]: p,
                    [s_]: p,
                    [sE]: !!d || c
                };
            for (let t of (e.$feature_flag_details && (f[sd] = p),
                [sg, sf, sv]))
                Y(e[t]) || (f[t] = !0);
            this.Sv.markCrossTabFeatureFlagChanges(f)
        }
        Dt(e) {
            this.zv(() => {
                var t;
                return null == (t = this.zl) ? void 0 : t.kv.remove(e)
            }
            )
        }
        zv(e) {
            try {
                e()
            } catch (e) {
                this.R.error("Failed to update feature flag persistence", e)
            }
        }
        Rv() {
            let e = {};
            for (let t of [sc, sE, sg, sx]) {
                let i = this.jv(t);
                Y(i) || (e[t] = i)
            }
            this.Jd = e;
            let t = tk({}, e)
                , i = this.jv(s_);
            if (i)
                for (let [e, s] of Object.entries(i))
                    t[`$feature/${e}`] = s;
            this.Zd = t
        }
        Mv() {
            let e = this.Nr.cacheTtlMs;
            if (!e || 0 >= e)
                return !1;
            let t = this.jv(sf);
            return "number" != typeof t || Date.now() - t > e
        }
        Uv() {
            return !!this.Mv() && (this.uv || this.ev || (this.uv = !0,
                this.R.warn("Feature flag cache is stale, triggering refresh..."),
                this.reloadFeatureFlags()),
                !0)
        }
        Wv() {
            let e = this.Nr.evaluationContexts;
            return (null == e ? void 0 : e.length) ? e.filter(e => {
                let t = e && "string" == typeof e && e.trim().length > 0;
                return t || this.R.error("Invalid evaluation context found:", e, "Expected non-empty string"),
                    t
            }
            ) : []
        }
        Vv() {
            let e = this.Nr.flagKeys;
            if (!Y(e))
                return e.filter(e => {
                    let t = e && "string" == typeof e && e.trim().length > 0;
                    return t || this.R.error("Invalid flag key found:", e, "Expected non-empty string"),
                        t
                }
                )
        }
        initialize() {
            var e, t, i, s;
            let r = this.Nr
                , n = null != (e = null == (t = r.bootstrap) ? void 0 : t.featureFlags) ? e : {};
            if (Object.keys(n).length) {
                let e = null != (i = null == (s = r.bootstrap) ? void 0 : s.featureFlagPayloads) ? i : {}
                    , t = Object.keys(n).filter(e => !Y(n[e])).reduce((e, t) => (e[t] = n[t],
                        e), {})
                    , o = Object.keys(e).filter(e => t[e]).reduce((t, i) => (t[i] = e[i],
                        t), {});
                return this.Gv({
                    featureFlags: t,
                    featureFlagPayloads: o
                }, void 0, {
                    persist: !1
                })
            }
        }
        updateFlags(e, t, i) {
            var s, r;
            let n = (null == i ? void 0 : i.merge) && null != (s = this.jv("$enabled_feature_flags")) ? s : {}
                , o = (null == i ? void 0 : i.merge) && null != (r = this.jv("$feature_flag_payloads")) ? r : {}
                , a = tk(tk({}, n), e)
                , l = tk(tk({}, o), t)
                , u = {};
            for (let [e, t] of Object.entries(a))
                u[e] = {
                    key: e,
                    enabled: t8(t),
                    variant: t9(t),
                    reason: void 0,
                    metadata: Y(null == l ? void 0 : l[e]) ? void 0 : {
                        id: 0,
                        version: void 0,
                        description: void 0,
                        payload: l[e]
                    }
                };
            this.Gv({
                flags: u
            })
        }
        get hasLoadedFlags() {
            return this.tv
        }
        getFlags() {
            return Object.keys(this.getFlagVariants())
        }
        getFlagsWithDetails() {
            let e = this.jv(sd)
                , t = this.jv(sx)
                , i = this.jv(sS);
            if (!i && !t)
                return e || {};
            let s = rE({}, e || {});
            for (let e of [...new Set([...Object.keys(i || {}), ...Object.keys(t || {})])]) {
                var r, n;
                let o = s[e]
                    , a = null == t ? void 0 : t[e]
                    , l = Y(a) ? null != (r = null == o ? void 0 : o.enabled) && r : !!a
                    , u = Y(a) ? null == o ? void 0 : o.variant : "string" == typeof a ? a : void 0
                    , h = null == i ? void 0 : i[e]
                    , c = tk(tk({}, o), {}, {
                        enabled: l,
                        variant: l ? null != u ? u : null == o ? void 0 : o.variant : void 0
                    });
                l !== (null == o ? void 0 : o.enabled) && (c.original_enabled = null == o ? void 0 : o.enabled),
                    u !== (null == o ? void 0 : o.variant) && (c.original_variant = null == o ? void 0 : o.variant),
                    h && (c.metadata = tk(tk({}, null == o ? void 0 : o.metadata), {}, {
                        payload: h,
                        original_payload: null == o || null == (n = o.metadata) ? void 0 : n.payload
                    })),
                    s[e] = c
            }
            return this.Qd || (this.R.warn(" Overriding feature flag details!", {
                flagDetails: e,
                overriddenPayloads: i,
                finalDetails: s
            }),
                this.Qd = !0),
                s
        }
        getAllFeatureFlags() {
            let e = this.getFlagVariants()
                , t = this.getFlagPayloads();
            return Object.keys(e).map(i => {
                let s = e[i];
                return {
                    key: i,
                    enabled: t8(s),
                    variant: t9(s),
                    payload: t6(t[i])
                }
            }
            )
        }
        getFlagVariants() {
            let e = this.jv(s_)
                , t = this.jv(sx);
            if (!t)
                return e || {};
            let i = rE({}, e || {})
                , s = Object.keys(t);
            for (let e = 0; s.length > e; e++)
                i[s[e]] = t[s[e]];
            return this.Qd || (this.R.warn(" Overriding feature flags!", {
                enabledFlags: e,
                overriddenFlags: t,
                finalFlags: i
            }),
                this.Qd = !0),
                i
        }
        getFlagPayloads() {
            let e = this.jv(sE)
                , t = this.jv(sS);
            if (!t)
                return e || {};
            let i = rE({}, e || {})
                , s = Object.keys(t);
            for (let e = 0; s.length > e; e++)
                i[s[e]] = t[s[e]];
            return this.Qd || (this.R.warn(" Overriding feature flag payloads!", {
                flagPayloads: e,
                overriddenPayloads: t,
                finalPayloads: i
            }),
                this.Qd = !0),
                i
        }
        reloadFeatureFlags() {
            this.nv || this.Nr.featureFlagsDisabled || this.vv() || (this.rv && this.R.warn("reloadFeatureFlags() was called inside an onFeatureFlags callback. This callback also runs when flags change in other tabs, so this can cause a request loop."),
                this.ev && (this.sv = !0),
                this.Qv || (this.Kd.slice().forEach(e => {
                    try {
                        e()
                    } catch (e) {
                        this.R.error("Error while running feature flags reloading callback", e)
                    }
                }
                ),
                    this.Qv = setTimeout(() => {
                        this.Jv()
                    }
                        , 5)))
        }
        reloadFeatureFlagsAsync() {
            return !this.zl || this.nv || this.Nr.featureFlagsDisabled || this.Nr.remoteRequestsDisabled || this.vv() ? Promise.resolve({
                status: "skipped"
            }) : new Promise(e => {
                this.Yd.add(e),
                    this.reloadFeatureFlags()
            }
            )
        }
        Lv(e, t) {
            e.forEach(e => e({
                status: t
            })),
                e.clear()
        }
        Nv() {
            clearTimeout(this.Qv),
                this.Qv = void 0
        }
        onReloading(e) {
            return this.Kd.push(e),
                () => {
                    this.Kd = this.Kd.filter(t => t !== e)
                }
        }
        ensureFlagsLoaded() {
            this.tv || this.ev || this.Qv || this.reloadFeatureFlags()
        }
        setAnonymousDistinctId(e) {
            this.$anon_distinct_id = e
        }
        setReloadingPaused(e) {
            this.nv = e
        }
        resetFlagCallReported() {
            this.Dt(sb),
                this.ov = new Map
        }
        sendFlagCallsPendingCapture() {
            var e;
            if (0 !== this.ov.size && !this.lv && (null == (e = this.zl) ? void 0 : e.canCapture) && !this.zl.isRateLimited) {
                this.lv = !0;
                try {
                    let e = this.getFlagVariants();
                    for (let t of Array.from(this.ov.keys())) {
                        let i = this.ov.get(t);
                        if (i) {
                            if (i.value !== String(e[t]) || !ut(i.context, this.Zv())) {
                                this.ov.delete(t);
                                continue
                            }
                            if (this.getFeatureFlagResult(t),
                                this.ov.has(t))
                                break
                        }
                    }
                } finally {
                    this.lv = !1
                }
            }
        }
        Jv(e) {
            var t;
            this.Nv();
            let i = this.zl;
            if (!i || this.Nr.remoteRequestsDisabled || this.vv())
                return void this.Lv(this.Yd, "skipped");
            if (this.ev)
                return void (this.sv = !0);
            let s = {
                token: i.projectToken,
                distinct_id: i.distinctId,
                groups: i.groups,
                $anon_distinct_id: this.$anon_distinct_id,
                person_properties: tk(tk(tk({}, i.initialPersonProperties), this.jv("$stored_person_properties") || {}), {}, {
                    $lib: i.library.name,
                    $lib_version: i.library.version
                }),
                group_properties: this.jv(sm),
                timezone: nY()
            };
            Y(i.deviceId) || (s.$device_id = i.deviceId),
                ((null == e ? void 0 : e.disableFlags) || this.Nr.featureFlagsDisabled) && (s.disable_flags = !0);
            let r = this.Wv();
            r.length && (s.evaluation_contexts = r);
            let n = this.Vv();
            Y(n) || (s.flag_keys = n);
            let o = this.Nr.onlyEvaluateSurveyFeatureFlags
                , a = "/flags/?v=2" + (o ? "&only_evaluate_survey_feature_flags=true" : "")
                , l = this.iv
                , u = this.Yd;
            this.Yd = new Set,
                this.Xd = u,
                this.ev = !0;
            let h = () => {
                this.sv && (this.sv = !1,
                    this.Jv())
            }
                , c = e => {
                    var t, i;
                    let r = null != (t = e.json) ? t : {}
                        , n = 200 !== e.statusCode;
                    if (this.ev = !1,
                        l !== this.iv)
                        return void h();
                    if (this.Kv(e.statusCode),
                        n || this.sv || (this.$anon_distinct_id = void 0),
                        s.disable_flags && !this.sv)
                        return void this.Lv(u, "skipped");
                    this.av = !n;
                    let a = [];
                    e.error ? a.push(e.error instanceof Error && "AbortError" === e.error.name ? "timeout" : e.error instanceof Error ? l9 : "unknown_error") : 200 !== e.statusCode && a.push(`api_error_${e.statusCode}`),
                        r.errorsWhileComputingFlags && a.push("errors_while_computing_flags");
                    let c = !!(null == (i = r.quotaLimited) ? void 0 : i.includes("feature_flags"));
                    c && a.push("quota_limited"),
                        this.$t({
                            [sp]: a
                        }),
                        c ? this.R.warn("You have hit your feature flags quota limit, and will not be able to load feature flags until the quota is reset.  Please visit https://posthog.com/docs/billing/limits-alerts to learn more.") : s.disable_flags || this.Gv(r, n, {
                            partialResponse: o
                        }),
                        this.Lv(u, s.disable_flags ? "skipped" : !a.length && (r.flags || r.featureFlags) ? "loaded" : "error"),
                        h()
                }
                , d = e => {
                    this.ev = !1,
                        l === this.iv && (this.$t({
                            [sp]: [l9]
                        }),
                            this.R.error("Feature flag request failed", e),
                            this.Bv() && this.Pv(!0),
                            this.Lv(u, "error")),
                        h()
                }
                , p = null != (t = this.Nr.requestMaxRetries) ? t : 1
                , f = () => p > 0 && l === this.iv
                , g = () => {
                    if (l !== this.iv || !this.zl || this.Nr.remoteRequestsDisabled)
                        return this.ev = !1,
                            this.Lv(u, "skipped"),
                            void h();
                    try {
                        i.sendRequest(a, {
                            target: "flags",
                            method: "POST",
                            body: s,
                            compression: this.Nr.compression,
                            sentAt: "body",
                            timeoutMs: this.Nr.requestTimeoutMs
                        }).then(e => {
                            (l6.includes(e.statusCode) || 0 === e.statusCode && e.error instanceof Error && "AbortError" === e.error.name) && f() ? (p--,
                                setTimeout(g, 500)) : c(e)
                        }
                        ).catch(d)
                    } catch (e) {
                        d(e)
                    }
                }
                ;
            g()
        }
        vv() {
            return nQ(this.hv, 3)
        }
        Kv(e) {
            this.hv = nX(e, this.hv, 3, () => this.R.warn("Feature flag requests are failing before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped refreshing feature flags; will try again when connectivity changes."))
        }
        getFeatureFlag(e, t = {}) {
            var i;
            if (t.fresh && !this.av)
                return;
            if (!(this.tv || this.getFlags() && this.getFlags().length > 0))
                return void this.R.warn('getFeatureFlag for key "' + e + l4);
            if (this.Uv())
                return;
            let s = this.getFeatureFlagResult(e, t);
            return null != (i = null == s ? void 0 : s.variant) ? i : null == s ? void 0 : s.enabled
        }
        getFeatureFlagDetails(e) {
            return this.getFlagsWithDetails()[e]
        }
        getFeatureFlagPayload(e) {
            let t = this.getFeatureFlagResult(e, {
                send_event: !1
            });
            return null == t ? void 0 : t.payload
        }
        getFeatureFlagResult(e, t = {}) {
            var i, s, r, n, o, a, l, u, h, c, d, p, f, g, v, _, m, y;
            if (t.fresh && !this.av)
                return;
            if (!(this.tv || this.getFlags() && this.getFlags().length > 0))
                return void this.R.warn('getFeatureFlagResult for key "' + e + l4);
            if (this.Uv())
                return;
            let b = this.getFlagVariants(), w = e in b, E = b[e], x = this.getFlagPayloads()[e], S = String(E), k = this.jv("$feature_flag_request_id") || void 0, $ = this.jv("$feature_flag_evaluated_at") || void 0, T, P = this.jv("$flag_call_reported") || {};
            if (this.Nr.deduplicateCallsPerSession) {
                let e = null == (i = this.zl) || null == (i = i.session) ? void 0 : i.sessionId
                    , t = this.jv(sw);
                e && e !== t && (P = {},
                    T = e)
            }
            if (!t.send_event && "send_event" in t)
                T && this.$t({
                    [sb]: P,
                    [sw]: T
                });
            else {
                let t = !(null == (s = this.zl) ? void 0 : s.canCapture)
                    , i = !t && !(null == (r = this.zl) ? void 0 : r.isRateLimited);
                if (i ? this.ov.delete(e) : (t && Object.keys(P).length > 0 && (P = {},
                    this.$t({
                        [sb]: P
                    })),
                    (null == (o = P[e]) ? void 0 : o.includes(S)) || this.Yv(e, S)),
                    !i || (null == (n = P[e]) ? void 0 : n.includes(S)))
                    T && this.$t({
                        [sb]: P,
                        [sw]: T
                    });
                else {
                    q(P[e]) ? P[e].push(S) : P[e] = [S],
                        this.$t(tk({
                            [sb]: P
                        }, T ? {
                            [sw]: T
                        } : {}));
                    let t = this.getFeatureFlagDetails(e)
                        , i = [...null != (a = this.jv("$feature_flag_errors")) ? a : []];
                    Y(E) && i.push("flag_missing");
                    let s = {
                        $feature_flag: e,
                        $feature_flag_response: E,
                        $feature_flag_payload: null != x ? x : null,
                        $feature_flag_request_id: k,
                        $feature_flag_evaluated_at: $,
                        $feature_flag_bootstrapped_response: null != (l = null == (u = this.Nr.bootstrap) || null == (u = u.featureFlags) ? void 0 : u[e]) ? l : null,
                        $feature_flag_bootstrapped_payload: null != (h = null == (c = this.Nr.bootstrap) || null == (c = c.featureFlagPayloads) ? void 0 : c[e]) ? h : null,
                        $used_bootstrap_value: !this.av
                    };
                    Y(null == t || null == (d = t.metadata) ? void 0 : d.has_experiment) || (s.$feature_flag_has_experiment = t.metadata.has_experiment),
                        Y(null == t || null == (p = t.metadata) ? void 0 : p.version) || (s.$feature_flag_version = t.metadata.version);
                    let r = null != (f = null == t || null == (g = t.reason) ? void 0 : g.description) ? f : null == t || null == (v = t.reason) ? void 0 : v.code;
                    r && (s.$feature_flag_reason = r),
                        (null == t || null == (_ = t.metadata) ? void 0 : _.id) && (s.$feature_flag_id = t.metadata.id),
                        Y(null == t ? void 0 : t.original_variant) && Y(null == t ? void 0 : t.original_enabled) || (s.$feature_flag_original_response = Y(t.original_variant) ? t.original_enabled : t.original_variant),
                        (null == t || null == (m = t.metadata) ? void 0 : m.original_payload) && (s.$feature_flag_original_payload = null == t || null == (y = t.metadata) ? void 0 : y.original_payload),
                        i.length && (s.$feature_flag_error = i.join(",")),
                        this.Xv(s) || (this.tf(e, S),
                            this.Yv(e, S))
                }
            }
            return w ? {
                key: e,
                enabled: !!E,
                variant: "string" == typeof E ? E : void 0,
                payload: t6(x)
            } : void 0
        }
        Xv(e) {
            try {
                var t;
                return !1 !== (null == (t = this.zl) ? void 0 : t.capture("$feature_flag_called", e))
            } catch (e) {
                return this.R.error("Failed to capture feature flag call", e),
                    !0
            }
        }
        Yv(e, t) {
            this.ov.set(e, {
                value: t,
                context: this.Zv()
            })
        }
        Zv() {
            var e, t, i;
            return {
                distinctId: null == (e = this.zl) ? void 0 : e.distinctId,
                groups: tk({}, null == (t = this.zl) ? void 0 : t.groups),
                sessionId: this.Nr.deduplicateCallsPerSession ? null == (i = this.zl) || null == (i = i.session) ? void 0 : i.sessionId : void 0
            }
        }
        tf(e, t) {
            let i = this.jv("$flag_call_reported") || {}
                , s = i[e];
            q(s) && s.includes(t) && (i[e] = s.filter(e => e !== t),
                this.$t({
                    [sb]: i
                }))
        }
        getRemoteConfigPayload(e, t) {
            this.ef(e, t)
        }
        ef(e, t) {
            var i = this;
            return ed(function* () {
                let s, r = i.zl;
                if (!r)
                    return;
                let n = {
                    distinct_id: r.distinctId,
                    token: r.projectToken,
                    person_properties: {
                        $lib: r.library.name,
                        $lib_version: r.library.version
                    }
                }
                    , o = i.Wv();
                o.length && (n.evaluation_contexts = o);
                let a = i.Vv();
                Y(a) || (n.flag_keys = a);
                try {
                    var l;
                    let t = null == (l = (yield r.sendRequest("/flags/?v=2", {
                        target: "flags",
                        method: "POST",
                        body: n,
                        compression: i.Nr.compression,
                        sentAt: "body",
                        timeoutMs: i.Nr.requestTimeoutMs
                    })).json) ? void 0 : l.featureFlagPayloads;
                    s = (null == t ? void 0 : t[e]) || void 0
                } catch (e) {
                    return void i.R.error("Remote config feature flag request failed", e)
                }
                try {
                    t(s)
                } catch (e) {
                    i.R.error("Remote config feature flag callback failed", e)
                }
            })()
        }
        isFeatureEnabled(e, t = {}) {
            if (t.fresh && !this.av)
                return t.defaultValue;
            if (!(this.tv || this.getFlags() && this.getFlags().length > 0))
                return this.R.warn('isFeatureEnabled for key "' + e + l4),
                    t.defaultValue;
            let i = this.getFeatureFlag(e, t);
            return Y(i) ? t.defaultValue : !!i
        }
        addFeatureFlagsHandler(e) {
            this.featureFlagEventHandlers.push(e)
        }
        removeFeatureFlagsHandler(e) {
            this.featureFlagEventHandlers = this.featureFlagEventHandlers.filter(t => t !== e)
        }
        receivedFeatureFlags(e, t, i) {
            this.Gv(e, t, i)
        }
        Gv(e, t, i) {
            if (!this.zl)
                return;
            this.tv = !0;
            let s = ((e, t = {}, i = {}, s = {}, r, n = l3) => {
                let o = ((e, t) => {
                    let i = e.flags;
                    if (i) {
                        let t = Object.fromEntries(Object.keys(i).map(e => {
                            var t;
                            return [e, null != (t = i[e].variant) ? t : i[e].enabled]
                        }
                        ))
                            , s = Object.fromEntries(Object.keys(i).filter(e => i[e].enabled).filter(e => {
                                var t;
                                return !Y(null == (t = i[e].metadata) ? void 0 : t.payload)
                            }
                            ).map(e => {
                                var t;
                                return [e, null == (t = i[e].metadata) ? void 0 : t.payload]
                            }
                            ));
                        return tk(tk({}, e), {}, {
                            featureFlags: t,
                            featureFlagPayloads: s
                        })
                    }
                    return e.featureFlags && t.warn("Using an older version of the feature flags endpoint. Please upgrade your PostHog server to the latest version"),
                        e
                }
                )(e, n)
                    , a = o.flags
                    , l = o.featureFlags
                    , u = o.featureFlagPayloads;
                if (!l)
                    return;
                let h = e.requestId
                    , c = e.evaluatedAt;
                if (q(l)) {
                    n.warn("v1 of the feature flags endpoint is deprecated. Please use the latest version.");
                    let e = {};
                    if (l)
                        for (let t = 0; l.length > t; t++)
                            e[l[t]] = !0;
                    return {
                        [sc]: l,
                        [s_]: e,
                        [sv]: !1
                    }
                }
                let d = l
                    , p = u
                    , f = a;
                if (null == r ? void 0 : r.partialResponse) {
                    let e = Object.keys(d)
                        , r = p || {};
                    d = tk(tk({}, t), d),
                        p = tk(tk({}, i), r),
                        e.forEach(e => {
                            e in r || null == p || delete p[e]
                        }
                        ),
                        f = tk(tk({}, s), f)
                } else if (e.errorsWhileComputingFlags)
                    if (a) {
                        let e = new Set(Object.keys(a).filter(e => {
                            var t;
                            return !(null == (t = a[e]) ? void 0 : t.failed)
                        }
                        ));
                        d = tk(tk({}, t), Object.fromEntries(Object.entries(d).filter(([t]) => e.has(t))));
                        let r = Object.fromEntries(Object.entries(p || {}).filter(([t]) => e.has(t)));
                        p = tk(tk({}, i), r),
                            e.forEach(e => {
                                e in r || null == p || delete p[e]
                            }
                            ),
                            f = tk(tk({}, s), Object.fromEntries(Object.entries(f || {}).filter(([t]) => e.has(t))))
                    } else
                        d = tk(tk({}, t), d),
                            p = tk(tk({}, i), p),
                            f = tk(tk({}, s), f);
                return tk(tk({
                    [sc]: Object.keys(ue(d)),
                    [s_]: d || {},
                    [sE]: p || {},
                    [sd]: f || {},
                    [sv]: !0 === e.minimalFlagCalledEvents
                }, h ? {
                    [sg]: h
                } : {}), c ? {
                    [sf]: c
                } : {})
            }
            )(e, this.getFlagVariants(), this.getFlagPayloads(), this.getFlagsWithDetails(), i, this.R);
            if (s)
                if (!1 === (null == i ? void 0 : i.persist)) {
                    let e = !Y(this.zl.kv.get(s_));
                    this.qv = s,
                        e || this.$t(s)
                } else
                    this.Av(),
                        this.Hv(s, e, !!(null == i ? void 0 : i.partialResponse)),
                        this.$t(s);
            else
                t && this.Bv();
            t || (this.uv = !1),
                this.Pv(t)
        }
        override(e, t = !1) {
            this.R.warn("override is deprecated. Please use overrideFeatureFlags instead."),
                this.overrideFeatureFlags({
                    flags: e,
                    suppressWarning: t
                })
        }
        overrideFeatureFlags(e) {
            this.if(e)
        }
        if(e) {
            if (this.zl) {
                if (!1 === e)
                    return this.Dt([sx, sS]),
                        this.Pv(),
                        void l5.info("All overrides cleared");
                if (q(e))
                    return this.$t({
                        [sx]: l7(e)
                    }),
                        this.Pv(),
                        void l5.info("Flag overrides set", {
                            flags: e
                        });
                if (e && "object" == typeof e && ("flags" in e || "payloads" in e)) {
                    var t;
                    this.Qd = !!(null != (t = e.suppressWarning) && t);
                    let i = {}
                        , s = e.flags
                        , r = e.payloads;
                    return s && (i[sx] = q(s) ? l7(s) : s),
                        r && (i[sS] = r),
                        Object.keys(i).length && this.$t(i),
                        !1 === s && !1 === r ? this.Dt([sx, sS]) : !1 === s ? this.Dt(sx) : !1 === r && this.Dt(sS),
                        this.Pv(),
                        !1 === s ? l5.info("Flag overrides cleared") : s && l5.info("Flag overrides set", {
                            flags: s
                        }),
                        void (!1 === r ? l5.info("Payload overrides cleared") : r && l5.info("Payload overrides set", {
                            payloads: r
                        }))
                }
                if (e && "object" == typeof e)
                    return this.$t({
                        [sx]: e
                    }),
                        this.Pv(),
                        void l5.info("Flag overrides set", {
                            flags: e
                        });
                this.R.warn("Invalid overrideOptions provided to overrideFeatureFlags", {
                    overrideOptions: e
                })
            } else
                this.R.warn("posthog.featureFlags.overrideFeatureFlags called before feature flags were ready")
        }
        onFeatureFlags(e) {
            if (this.addFeatureFlagsHandler(e),
                this.tv) {
                let { flags: t, flagVariants: i } = this.nf();
                try {
                    e(t, i)
                } catch (e) {
                    this.R.error("Error while running feature flags callback", e)
                }
            }
            return () => this.removeFeatureFlagsHandler(e)
        }
        updateEarlyAccessFeatureEnrollment(e, t, i) {
            var s, r;
            let n = (this.jv("$early_access_features") || []).find(t => t.flagKey === e)
                , o = {
                    [`$feature_enrollment/${e}`]: t
                }
                , a = {
                    $feature_flag: e,
                    $feature_enrollment: t,
                    $set: o
                };
            n && (a.$early_access_feature_name = n.name),
                i && (a.$feature_enrollment_stage = i);
            let l = tk(tk({}, this.getFlagVariants()), {}, {
                [e]: t
            });
            null == (s = this.Sv) || s.markCrossTabFeatureFlagChanges({
                $active_feature_flags: [e],
                $enabled_feature_flags: [e],
                $stored_person_properties: Object.keys(o)
            }),
                this.$t({
                    [sc]: Object.keys(ue(l)),
                    [s_]: l,
                    [sy]: tk(tk({}, this.jv("$stored_person_properties") || {}), o)
                }),
                this.Pv();
            try {
                null == (r = this.zl) || r.capture("$feature_enrollment_update", a)
            } catch (e) {
                this.R.error("Failed to capture early access feature enrollment", e)
            }
        }
        getEarlyAccessFeatures(e, t = !1, i) {
            let s = this.jv(sh);
            !s || t ? this.sf(e, i) : e(s)
        }
        sf(e, t) {
            var i = this;
            return ed(function* () {
                let s, r = i.zl;
                if (!r)
                    return;
                let n = t ? `&${t.map(e => `stage=${e}`).join("&")}` : "";
                try {
                    let e = yield r.sendRequest(`/api/early_access_features/?token=${r.projectToken}${n}`, {
                        target: "api",
                        method: "GET",
                        sentAt: "query"
                    });
                    if (!e.json)
                        return;
                    s = e.json.earlyAccessFeatures,
                        i.$t({
                            [sh]: s
                        })
                } catch (e) {
                    return void i.R.error("Early access feature request failed", e)
                }
                try {
                    e(s)
                } catch (e) {
                    i.R.error("Early access feature callback failed", e)
                }
            })()
        }
        nf() {
            let e = this.getFlags()
                , t = this.getFlagVariants();
            return {
                flags: e.filter(e => t[e]),
                flagVariants: Object.keys(t).filter(e => t[e]).reduce((e, i) => (e[i] = t[i],
                    e), {})
            }
        }
        Pv(e) {
            this.Rv();
            let { flags: t, flagVariants: i } = this.nf()
                , s = this.rv;
            this.rv = !0,
                this.featureFlagEventHandlers.forEach(s => {
                    try {
                        s(t, i, {
                            errorsLoading: e
                        })
                    } catch (e) {
                        this.R.error("Error while running feature flags callback", e)
                    }
                }
                ),
                this.rv = s
        }
        setPersonPropertiesForFlags(e, t = !0) {
            this.rf(e, t)
        }
        rf(e, t = !0) {
            let i = this.jv("$stored_person_properties") || {}
                , s = (null == e ? void 0 : e.$set) || ((null == e ? void 0 : e.$set_once) ? {} : e)
                , r = null == e ? void 0 : e.$set_once
                , n = {};
            if (r)
                for (let e in r)
                    ({}).hasOwnProperty.call(r, e) && (e in i || (n[e] = r[e]));
            this.$t({
                [sy]: tk(tk(tk({}, i), n), s)
            }),
                t && this.reloadFeatureFlags()
        }
        unsetPersonPropertiesForFlags(e, t = !0) {
            let i = tk({}, this.jv("$stored_person_properties") || {});
            e.forEach(e => {
                delete i[e]
            }
            ),
                this.$t({
                    [sy]: i
                }),
                t && this.reloadFeatureFlags()
        }
        resetPersonPropertiesForFlags(e = !0) {
            this.Dt(sy),
                e && this.reloadFeatureFlags()
        }
        setGroupPropertiesForFlags(e, t = !0) {
            let i = this.jv("$stored_group_properties") || {}
                , s = tk({}, i);
            for (let t of Object.keys(e))
                s[t] = tk(tk({}, i[t]), e[t]);
            this.$t({
                [sm]: s
            }),
                t && this.reloadFeatureFlags()
        }
        resetGroupPropertiesForFlags(e) {
            if (e) {
                let t = this.jv("$stored_group_properties") || {};
                this.$t({
                    [sm]: tk(tk({}, t), {}, {
                        [e]: {}
                    })
                })
            } else
                this.Dt(sm)
        }
        reset() {
            this.iv++,
                this.Lv(this.Yd, "cancelled"),
                this.Lv(this.Xd, "cancelled"),
                this.sv = !1,
                this.Jd = {},
                this.Zd = {},
                this.qv = void 0,
                this.tv = !1,
                this.nv = !1,
                this.av = !1,
                this.$anon_distinct_id = void 0,
                this.Nv(),
                this.Qd = !1,
                this.hv = 0,
                this.ov = new Map
        }
    }
        ;
    let us = sr.createLogger("[FeatureFlags]", void 0);
    var ur = class {
        constructor(e, t = !1) {
            this.lf = !1,
                this.update(e, t)
        }
        update(e, t) {
            var i, s, r, n, o, a, l, u;
            this.af = {
                bootstrap: {
                    featureFlags: null != (i = null == (s = e.bootstrap) ? void 0 : s.featureFlags) ? i : void 0,
                    featureFlagPayloads: null != (r = null == (n = e.bootstrap) ? void 0 : n.featureFlagPayloads) ? r : void 0
                },
                remoteRequestsDisabled: t,
                featureFlagsDisabled: !!e.advanced_disable_feature_flags,
                onlyEvaluateSurveyFeatureFlags: !!e.advanced_only_evaluate_survey_feature_flags,
                deduplicateCallsPerSession: !!e.advanced_feature_flags_dedup_per_session,
                cacheTtlMs: e.feature_flag_cache_ttl_ms,
                refreshIntervalMs: null != (o = e.remote_config_refresh_interval_ms) ? o : 3e5,
                idleRefreshBackoff: Y(e.remote_config_refresh_interval_ms),
                requestTimeoutMs: e.feature_flag_request_timeout_ms,
                requestMaxRetries: Math.max(0, null != (a = e.feature_flag_request_max_retries) ? a : 1),
                compression: e.disable_compression ? void 0 : "best-available",
                evaluationContexts: null != (l = null != (u = e.evaluation_contexts) ? u : e.evaluation_environments) ? l : [],
                flagKeys: q(e.flag_keys) ? e.flag_keys : void 0
            },
                !e.evaluation_environments || e.evaluation_contexts || this.lf || (us.warn("evaluation_environments is deprecated. Use evaluation_contexts instead. evaluation_environments will be removed in a future version."),
                    this.lf = !0),
                Y(e.flag_keys) || q(e.flag_keys) || us.error("Invalid flag_keys found:", e.flag_keys, "Expected array of non-empty strings")
        }
        get() {
            return this.af
        }
    }
        ;
    let un = e => eo(e) && ("RangeError" === e.name && 0 === e.message.indexOf("Maximum call stack size exceeded") || "InternalError" === e.name && "too much recursion" === e.message)
        , uo = sr.createLogger("[Error tracking]", void 0)
        , ua = "webkit-masked-url:"
        , ul = [{
            value: "isolatedAPI.contexts.topHostname",
            exact: !1
        }, {
            value: "No response from target",
            exact: !0
        }]
        , uu = ["chrome-extension://", "moz-extension://", "safari-extension:", "safari-web-extension:", ua]
        , uh = ["__firefox__", "__gCrWeb"];
    function uc(e, t) {
        (null == t || t > e.length) && (t = e.length);
        for (var i = 0, s = Array(t); t > i; i++)
            s[i] = e[i];
        return s
    }
    let ud = Object.entries
        , up = Object.setPrototypeOf
        , uf = Object.isFrozen
        , ug = Object.getPrototypeOf
        , uv = Object.getOwnPropertyDescriptor
        , u_ = Object.freeze
        , um = Object.seal
        , uy = Object.create
        , ub = "u" > typeof Reflect && Reflect
        , uw = ub.apply
        , uE = ub.construct;
    u_ || (u_ = function (e) {
        return e
    }
    ),
        um || (um = function (e) {
            return e
        }
        ),
        uw || (uw = function (e, t) {
            for (var i = arguments.length, s = Array(i > 2 ? i - 2 : 0), r = 2; i > r; r++)
                s[r - 2] = arguments[r];
            return e.apply(t, s)
        }
        ),
        uE || (uE = function (e) {
            for (var t = arguments.length, i = Array(t > 1 ? t - 1 : 0), s = 1; t > s; s++)
                i[s - 1] = arguments[s];
            return new e(...i)
        }
        );
    let ux = uB([].forEach)
        , uS = uB([].lastIndexOf)
        , uk = uB([].pop)
        , u$ = uB([].push)
        , uT = uB([].splice)
        , uP = Array.isArray
        , uR = uB("".toLowerCase)
        , uO = uB("".toString)
        , uC = uB("".match)
        , uI = uB("".replace)
        , uA = uB("".indexOf)
        , uM = uB("".trim)
        , uF = uB(0..toString)
        , uN = uB(Boolean.prototype.toString)
        , uL = "u" < typeof BigInt ? null : uB(BigInt.prototype.toString)
        , uD = "u" < typeof Symbol ? null : uB(Symbol.prototype.toString)
        , uz = uB({}.hasOwnProperty)
        , uj = uB({}.toString)
        , uU = uB(/t/.test)
        , uH = (_ = TypeError,
            function () {
                for (var e = arguments.length, t = Array(e), i = 0; e > i; i++)
                    t[i] = arguments[i];
                return uE(_, t)
            }
        );
    function uB(e) {
        return function (t) {
            t instanceof RegExp && (t.lastIndex = 0);
            for (var i = arguments.length, s = Array(i > 1 ? i - 1 : 0), r = 1; i > r; r++)
                s[r - 1] = arguments[r];
            return uw(e, t, s)
        }
    }
    function uq(e, t) {
        let i = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : uR;
        if (up && up(e, null),
            !uP(t))
            return e;
        let s = t.length;
        for (; s--;) {
            let r = t[s];
            if ("string" == typeof r) {
                let e = i(r);
                e !== r && (uf(t) || (t[s] = e),
                    r = e)
            }
            e[r] = !0
        }
        return e
    }
    function uW(e) {
        let t = uy(null);
        for (let s of ud(e)) {
            var i = function (e) {
                if (Array.isArray(e))
                    return e
            }(s) || function (e) {
                var t = null == e ? null : "u" > typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                if (null != t) {
                    var i, s, r, n, o = [], a = !0, l = !1;
                    try {
                        r = (t = t.call(e)).next,
                            !1;
                        for (; !(a = (i = r.call(t)).done) && (o.push(i.value),
                            2 !== o.length); a = !0)
                            ;
                    } catch (e) {
                        l = !0,
                            s = e
                    } finally {
                        try {
                            if (!a && null != t.return && (n = t.return(),
                                Object(n) !== n))
                                return
                        } finally {
                            if (l)
                                throw s
                        }
                    }
                    return o
                }
            }(s) || function (e) {
                if (e) {
                    if ("string" == typeof e)
                        return uc(e, 2);
                    var t = ({}).toString.call(e).slice(8, -1);
                    return "Object" === t && e.constructor && (t = e.constructor.name),
                        "Map" === t || "Set" === t ? Array.from(e) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? uc(e, 2) : void 0
                }
            }(s) || function () {
                throw TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
            }();
            let r = i[0]
                , n = i[1];
            uz(e, r) && (t[r] = uP(n) ? function (e) {
                for (let t = 0; e.length > t; t++)
                    uz(e, t) || (e[t] = null);
                return e
            }(n) : n && "object" == typeof n && n.constructor === Object ? uW(n) : n)
        }
        return t
    }
    function uG(e, t) {
        for (; null !== e;) {
            let i = uv(e, t);
            if (i) {
                if (i.get)
                    return uB(i.get);
                if ("function" == typeof i.value)
                    return uB(i.value)
            }
            e = ug(e)
        }
        return function () {
            return null
        }
    }
    let uV = u_(["a", "abbr", "acronym", "address", "area", "article", "aside", "audio", "b", "bdi", "bdo", "big", "blink", "blockquote", "body", "br", "button", "canvas", "caption", "center", "cite", "code", "col", "colgroup", "content", "data", "datalist", "dd", "decorator", "del", "details", "dfn", "dialog", "dir", "div", "dl", "dt", "element", "em", "fieldset", "figcaption", "figure", "font", "footer", "form", "h1", "h2", "h3", "h4", "h5", "h6", "head", "header", "hgroup", "hr", "html", "i", "img", "input", "ins", "kbd", "label", "legend", "li", "main", "map", "mark", "marquee", "menu", "menuitem", "meter", "nav", "nobr", "ol", "optgroup", "option", "output", "p", "picture", "pre", "progress", "q", "rp", "rt", "ruby", "s", "samp", "search", "section", "select", "shadow", "slot", "small", "source", "spacer", "span", "strike", "strong", "style", "sub", "summary", "sup", "table", "tbody", "td", "template", "textarea", "tfoot", "th", "thead", "time", "tr", "track", "tt", "u", "ul", "var", "video", "wbr"])
        , uY = u_(["svg", "a", "altglyph", "altglyphdef", "altglyphitem", "animatecolor", "animatemotion", "animatetransform", "circle", "clippath", "defs", "desc", "ellipse", "enterkeyhint", "exportparts", "filter", "font", "g", "glyph", "glyphref", "hkern", "image", "inputmode", "line", "lineargradient", "marker", "mask", "metadata", "mpath", "part", "path", "pattern", "polygon", "polyline", "radialgradient", "rect", "stop", "style", "switch", "symbol", "text", "textpath", "title", "tref", "tspan", "view", "vkern"])
        , uJ = u_(["feBlend", "feColorMatrix", "feComponentTransfer", "feComposite", "feConvolveMatrix", "feDiffuseLighting", "feDisplacementMap", "feDistantLight", "feDropShadow", "feFlood", "feFuncA", "feFuncB", "feFuncG", "feFuncR", "feGaussianBlur", "feImage", "feMerge", "feMergeNode", "feMorphology", "feOffset", "fePointLight", "feSpecularLighting", "feSpotLight", "feTile", "feTurbulence"])
        , uK = u_(["animate", "color-profile", "cursor", "discard", "font-face", "font-face-format", "font-face-name", "font-face-src", "font-face-uri", "foreignobject", "hatch", "hatchpath", "mesh", "meshgradient", "meshpatch", "meshrow", "missing-glyph", "script", "set", "solidcolor", "unknown", "use"])
        , uQ = u_(["math", "menclose", "merror", "mfenced", "mfrac", "mglyph", "mi", "mlabeledtr", "mmultiscripts", "mn", "mo", "mover", "mpadded", "mphantom", "mroot", "mrow", "ms", "mspace", "msqrt", "mstyle", "msub", "msup", "msubsup", "mtable", "mtd", "mtext", "mtr", "munder", "munderover", "mprescripts"])
        , uX = u_(["maction", "maligngroup", "malignmark", "mlongdiv", "mscarries", "mscarry", "msgroup", "mstack", "msline", "msrow", "semantics", "annotation", "annotation-xml", "mprescripts", "none"])
        , uZ = u_(["#text"])
        , u0 = u_(["accept", "action", "align", "alt", "autocapitalize", "autocomplete", "autopictureinpicture", "autoplay", "background", "bgcolor", "border", "capture", "cellpadding", "cellspacing", "checked", "cite", "class", "clear", "color", "cols", "colspan", "command", "commandfor", "controls", "controlslist", "coords", "crossorigin", "datetime", "decoding", "default", "dir", "disabled", "disablepictureinpicture", "disableremoteplayback", "download", "draggable", "enctype", "enterkeyhint", "exportparts", "face", "for", "headers", "height", "hidden", "high", "href", "hreflang", "id", "inert", "inputmode", "integrity", "ismap", "kind", "label", "lang", "list", "loading", "loop", "low", "max", "maxlength", "media", "method", "min", "minlength", "multiple", "muted", "name", "nonce", "noshade", "novalidate", "nowrap", "open", "optimum", "part", "pattern", "placeholder", "playsinline", "popover", "popovertarget", "popovertargetaction", "poster", "preload", "pubdate", "radiogroup", "readonly", "rel", "required", "rev", "reversed", "role", "rows", "rowspan", "spellcheck", "scope", "selected", "shape", "size", "sizes", "slot", "span", "srclang", "start", "src", "srcset", "step", "style", "summary", "tabindex", "title", "translate", "type", "usemap", "valign", "value", "width", "wrap", "xmlns"])
        , u1 = u_(["accent-height", "accumulate", "additive", "alignment-baseline", "amplitude", "ascent", "attributename", "attributetype", "azimuth", "basefrequency", "baseline-shift", "begin", "bias", "by", "class", "clip", "clippathunits", "clip-path", "clip-rule", "color", "color-interpolation", "color-interpolation-filters", "color-profile", "color-rendering", "cx", "cy", "d", "dx", "dy", "diffuseconstant", "direction", "display", "divisor", "dominant-baseline", "dur", "edgemode", "elevation", "end", "exponent", "fill", "fill-opacity", "fill-rule", "filter", "filterunits", "flood-color", "flood-opacity", "font-family", "font-size", "font-size-adjust", "font-stretch", "font-style", "font-variant", "font-weight", "fx", "fy", "g1", "g2", "glyph-name", "glyphref", "gradientunits", "gradienttransform", "height", "href", "id", "image-rendering", "in", "in2", "intercept", "k", "k1", "k2", "k3", "k4", "kerning", "keypoints", "keysplines", "keytimes", "lang", "lengthadjust", "letter-spacing", "kernelmatrix", "kernelunitlength", "lighting-color", "local", "marker-end", "marker-mid", "marker-start", "markerheight", "markerunits", "markerwidth", "maskcontentunits", "maskunits", "max", "mask", "mask-type", "media", "method", "mode", "min", "name", "numoctaves", "offset", "operator", "opacity", "order", "orient", "orientation", "origin", "overflow", "paint-order", "path", "pathlength", "patterncontentunits", "patterntransform", "patternunits", "points", "preservealpha", "preserveaspectratio", "primitiveunits", "r", "rx", "ry", "radius", "refx", "refy", "repeatcount", "repeatdur", "restart", "result", "rotate", "scale", "seed", "shape-rendering", "slope", "specularconstant", "specularexponent", "spreadmethod", "startoffset", "stddeviation", "stitchtiles", "stop-color", "stop-opacity", "stroke-dasharray", "stroke-dashoffset", "stroke-linecap", "stroke-linejoin", "stroke-miterlimit", "stroke-opacity", "stroke", "stroke-width", "style", "surfacescale", "systemlanguage", "tabindex", "tablevalues", "targetx", "targety", "transform", "transform-origin", "text-anchor", "text-decoration", "text-orientation", "text-rendering", "textlength", "type", "u1", "u2", "unicode", "values", "viewbox", "visibility", "version", "vert-adv-y", "vert-origin-x", "vert-origin-y", "width", "word-spacing", "wrap", "writing-mode", "xchannelselector", "ychannelselector", "x", "x1", "x2", "xmlns", "y", "y1", "y2", "z", "zoomandpan"])
        , u2 = u_(["accent", "accentunder", "align", "bevelled", "close", "columnalign", "columnlines", "columnspacing", "columnspan", "denomalign", "depth", "dir", "display", "displaystyle", "encoding", "fence", "frame", "height", "href", "id", "largeop", "length", "linethickness", "lquote", "lspace", "mathbackground", "mathcolor", "mathsize", "mathvariant", "maxsize", "minsize", "movablelimits", "notation", "numalign", "open", "rowalign", "rowlines", "rowspacing", "rowspan", "rspace", "rquote", "scriptlevel", "scriptminsize", "scriptsizemultiplier", "selection", "separator", "separators", "stretchy", "subscriptshift", "supscriptshift", "symmetric", "voffset", "width", "xmlns"])
        , u3 = u_(["xlink:href", "xml:id", "xlink:title", "xml:space", "xmlns:xlink"])
        , u5 = um(/{{[\w\W]*|^[\w\W]*}}/g)
        , u4 = um(/<%[\w\W]*|^[\w\W]*%>/g)
        , u6 = um(/\${[\w\W]*/g)
        , u8 = um(/^data-[\-\w.\u00B7-\uFFFF]+$/)
        , u9 = um(/^aria-[\-\w]+$/)
        , u7 = um(/^(?:(?:(?:f|ht)tps?|mailto|tel|callto|sms|cid|xmpp|matrix):|[^a-z]|[a-z+.\-]+(?:[^a-z+.\-:]|$))/i)
        , he = um(/^(?:\w+script|data):/i)
        , ht = um(/[\u0000-\u0020\u00A0\u1680\u180E\u2000-\u2029\u205F\u3000]/g)
        , hi = um(/^html$/i)
        , hs = um(/^[a-z][.\w]*(-[.\w]+)+$/i)
        , hr = um(/<[/\w!]/g)
        , hn = um(/<[/\w]/g)
        , ho = um(/<\/no(script|embed|frames)/i)
        , ha = um(/\/>/i)
        , hl = function (e, t, i, s) {
            return uz(e, t) && uP(e[t]) ? uq(s.base ? uW(s.base) : {}, e[t], s.transform) : i
        };
    var hu = function e() {
        let t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "u" < typeof window ? null : window
            , i = t => e(t);
        if (i.version = "3.4.13",
            i.removed = [],
            !t || !t.document || 9 !== t.document.nodeType || !t.Element)
            return i.isSupported = !1,
                i;
        let s = t.document
            , r = s
            , n = r.currentScript
            , o = t.HTMLTemplateElement
            , a = t.Node
            , l = t.NodeFilter
            , u = t.DOMParser
            , h = t.trustedTypes
            , c = t.Element.prototype
            , d = uG(c, "cloneNode")
            , p = uG(c, "remove")
            , f = uG(c, "nextSibling")
            , g = uG(c, "childNodes")
            , v = uG(c, "parentNode")
            , _ = uG(c, "shadowRoot")
            , m = uG(c, "attributes")
            , y = a && a.prototype ? uG(a.prototype, "nodeType") : null
            , b = a && a.prototype ? uG(a.prototype, "nodeName") : null
            , w = a && a.prototype ? uG(a.prototype, "ownerDocument") : null;
        if ("function" == typeof o) {
            let e = s.createElement("template");
            e.content && e.content.ownerDocument && (s = e.content.ownerDocument)
        }
        let E, x, S = "", k = !1, $ = 0, T = function () {
            if ($ > 0)
                throw uH('A configured TRUSTED_TYPES_POLICY callback (createHTML or createScriptURL) must not call DOMPurify.sanitize, as that causes infinite recursion. Do not pass a policy whose callbacks wrap DOMPurify as TRUSTED_TYPES_POLICY; see the "DOMPurify and Trusted Types" section of the README.')
        }, P = function (e) {
            T(),
                $++;
            try {
                return E.createHTML(e)
            } finally {
                $--
            }
        }, R = s.implementation, O = s.createNodeIterator, C = s.createDocumentFragment, I = s.getElementsByTagName, A = r.importNode, M = {
            afterSanitizeAttributes: [],
            afterSanitizeElements: [],
            afterSanitizeShadowDOM: [],
            beforeSanitizeAttributes: [],
            beforeSanitizeElements: [],
            beforeSanitizeShadowDOM: [],
            uponSanitizeAttribute: [],
            uponSanitizeElement: [],
            uponSanitizeShadowNode: []
        };
        i.isSupported = "function" == typeof ud && "function" == typeof v && R && void 0 !== R.createHTMLDocument;
        let F = u7
            , N = null
            , L = uq({}, [...uV, ...uY, ...uJ, ...uQ, ...uZ])
            , D = null
            , z = uq({}, [...u0, ...u1, ...u2, ...u3])
            , j = Object.seal(uy(null, {
                tagNameCheck: {
                    writable: !0,
                    configurable: !1,
                    enumerable: !0,
                    value: null
                },
                attributeNameCheck: {
                    writable: !0,
                    configurable: !1,
                    enumerable: !0,
                    value: null
                },
                allowCustomizedBuiltInElements: {
                    writable: !0,
                    configurable: !1,
                    enumerable: !0,
                    value: !1
                }
            }))
            , U = null
            , H = null
            , B = Object.seal(uy(null, {
                tagCheck: {
                    writable: !0,
                    configurable: !1,
                    enumerable: !0,
                    value: null
                },
                attributeCheck: {
                    writable: !0,
                    configurable: !1,
                    enumerable: !0,
                    value: null
                }
            }))
            , q = !0
            , W = !0
            , G = !1
            , V = !0
            , Y = !1
            , J = !0
            , K = !1
            , Q = !1
            , X = null
            , Z = null
            , ee = !1
            , et = !1
            , ei = !1
            , es = !1
            , er = !0
            , en = !1
            , eo = "user-content-"
            , ea = !0
            , el = !1
            , eu = {}
            , eh = null
            , ec = uq({}, ["annotation-xml", "audio", "colgroup", "desc", "foreignobject", "head", "iframe", "math", "mi", "mn", "mo", "ms", "mtext", "noembed", "noframes", "noscript", "plaintext", "script", "selectedcontent", "style", "svg", "template", "thead", "title", "video", "xmp"])
            , ed = null
            , ep = uq({}, ["audio", "video", "img", "source", "image", "track"])
            , ef = null
            , eg = uq({}, ["alt", "class", "for", "id", "label", "name", "pattern", "placeholder", "role", "summary", "title", "value", "style", "xmlns"])
            , ev = "http://www.w3.org/1998/Math/MathML"
            , e_ = "http://www.w3.org/2000/svg"
            , em = "http://www.w3.org/1999/xhtml"
            , ey = em
            , eb = !1
            , ew = null
            , eE = uq({}, [ev, e_, em], uO)
            , ex = u_(["mi", "mo", "mn", "ms", "mtext"])
            , eS = uq({}, ex)
            , ek = u_(["annotation-xml"])
            , e$ = uq({}, ek)
            , eT = uq({}, ["title", "style", "font", "a", "script"])
            , eP = null
            , eR = ["application/xhtml+xml", "text/html"]
            , eO = null
            , eC = null
            , eI = s.createElement("form")
            , eA = function (e) {
                return e instanceof RegExp || e instanceof Function
            }
            , eM = function () {
                let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
                if (eC && eC === e)
                    return;
                e && "object" == typeof e || (e = {}),
                    e = uW(e),
                    eO = "application/xhtml+xml" === (eP = -1 === eR.indexOf(e.PARSER_MEDIA_TYPE) ? "text/html" : e.PARSER_MEDIA_TYPE) ? uO : uR,
                    N = hl(e, "ALLOWED_TAGS", L, {
                        transform: eO
                    }),
                    D = hl(e, "ALLOWED_ATTR", z, {
                        transform: eO
                    }),
                    ew = hl(e, "ALLOWED_NAMESPACES", eE, {
                        transform: uO
                    }),
                    ef = hl(e, "ADD_URI_SAFE_ATTR", eg, {
                        transform: eO,
                        base: eg
                    }),
                    ed = hl(e, "ADD_DATA_URI_TAGS", ep, {
                        transform: eO,
                        base: ep
                    }),
                    eh = hl(e, "FORBID_CONTENTS", ec, {
                        transform: eO
                    }),
                    U = hl(e, "FORBID_TAGS", uW({}), {
                        transform: eO
                    }),
                    H = hl(e, "FORBID_ATTR", uW({}), {
                        transform: eO
                    }),
                    eu = !!uz(e, "USE_PROFILES") && (e.USE_PROFILES && "object" == typeof e.USE_PROFILES ? uW(e.USE_PROFILES) : e.USE_PROFILES),
                    q = !1 !== e.ALLOW_ARIA_ATTR,
                    W = !1 !== e.ALLOW_DATA_ATTR,
                    G = e.ALLOW_UNKNOWN_PROTOCOLS || !1,
                    V = !1 !== e.ALLOW_SELF_CLOSE_IN_ATTR,
                    Y = e.SAFE_FOR_TEMPLATES || !1,
                    J = !1 !== e.SAFE_FOR_XML,
                    K = e.WHOLE_DOCUMENT || !1,
                    et = e.RETURN_DOM || !1,
                    ei = e.RETURN_DOM_FRAGMENT || !1,
                    es = e.RETURN_TRUSTED_TYPE || !1,
                    ee = e.FORCE_BODY || !1,
                    er = !1 !== e.SANITIZE_DOM,
                    en = e.SANITIZE_NAMED_PROPS || !1,
                    ea = !1 !== e.KEEP_CONTENT,
                    el = e.IN_PLACE || !1,
                    F = !function (e) {
                        try {
                            return uU(e, ""),
                                !0
                        } catch (e) {
                            return !1
                        }
                    }(e.ALLOWED_URI_REGEXP) ? u7 : e.ALLOWED_URI_REGEXP,
                    ey = "string" == typeof e.NAMESPACE ? e.NAMESPACE : em,
                    eS = uz(e, "MATHML_TEXT_INTEGRATION_POINTS") && e.MATHML_TEXT_INTEGRATION_POINTS && "object" == typeof e.MATHML_TEXT_INTEGRATION_POINTS ? uW(e.MATHML_TEXT_INTEGRATION_POINTS) : uq({}, ex),
                    e$ = uz(e, "HTML_INTEGRATION_POINTS") && e.HTML_INTEGRATION_POINTS && "object" == typeof e.HTML_INTEGRATION_POINTS ? uW(e.HTML_INTEGRATION_POINTS) : uq({}, ek);
                let t = uz(e, "CUSTOM_ELEMENT_HANDLING") && e.CUSTOM_ELEMENT_HANDLING && "object" == typeof e.CUSTOM_ELEMENT_HANDLING ? uW(e.CUSTOM_ELEMENT_HANDLING) : uy(null);
                if (j = uy(null),
                    uz(t, "tagNameCheck") && eA(t.tagNameCheck) && (j.tagNameCheck = t.tagNameCheck),
                    uz(t, "attributeNameCheck") && eA(t.attributeNameCheck) && (j.attributeNameCheck = t.attributeNameCheck),
                    uz(t, "allowCustomizedBuiltInElements") && "boolean" == typeof t.allowCustomizedBuiltInElements && (j.allowCustomizedBuiltInElements = t.allowCustomizedBuiltInElements),
                    um(j),
                    Y && (W = !1),
                    ei && (et = !0),
                    eu && (N = uq({}, uZ),
                        D = uy(null),
                        !0 === eu.html && (uq(N, uV),
                            uq(D, u0)),
                        !0 === eu.svg && (uq(N, uY),
                            uq(D, u1),
                            uq(D, u3)),
                        !0 === eu.svgFilters && (uq(N, uJ),
                            uq(D, u1),
                            uq(D, u3)),
                        !0 === eu.mathMl && (uq(N, uQ),
                            uq(D, u2),
                            uq(D, u3))),
                    B.tagCheck = null,
                    B.attributeCheck = null,
                    uz(e, "ADD_TAGS") && ("function" == typeof e.ADD_TAGS ? B.tagCheck = e.ADD_TAGS : uP(e.ADD_TAGS) && (N === L && (N = uW(N)),
                        uq(N, e.ADD_TAGS, eO))),
                    uz(e, "ADD_ATTR") && ("function" == typeof e.ADD_ATTR ? B.attributeCheck = e.ADD_ATTR : uP(e.ADD_ATTR) && (D === z && (D = uW(D)),
                        uq(D, e.ADD_ATTR, eO))),
                    uz(e, "ADD_URI_SAFE_ATTR") && uP(e.ADD_URI_SAFE_ATTR) && uq(ef, e.ADD_URI_SAFE_ATTR, eO),
                    uz(e, "FORBID_CONTENTS") && uP(e.FORBID_CONTENTS) && (eh === ec && (eh = uW(eh)),
                        uq(eh, e.FORBID_CONTENTS, eO)),
                    uz(e, "ADD_FORBID_CONTENTS") && uP(e.ADD_FORBID_CONTENTS) && (eh === ec && (eh = uW(eh)),
                        uq(eh, e.ADD_FORBID_CONTENTS, eO)),
                    ea && (N["#text"] = !0),
                    K && uq(N, ["html", "head", "body"]),
                    N.table && (uq(N, ["tbody"]),
                        delete U.tbody),
                    e.TRUSTED_TYPES_POLICY) {
                    if ("function" != typeof e.TRUSTED_TYPES_POLICY.createHTML)
                        throw uH('TRUSTED_TYPES_POLICY configuration option must provide a "createHTML" hook.');
                    if ("function" != typeof e.TRUSTED_TYPES_POLICY.createScriptURL)
                        throw uH('TRUSTED_TYPES_POLICY configuration option must provide a "createScriptURL" hook.');
                    let t = E;
                    E = e.TRUSTED_TYPES_POLICY;
                    try {
                        S = P("")
                    } catch (e) {
                        throw E = t,
                        e
                    }
                } else
                    null === e.TRUSTED_TYPES_POLICY ? (E = void 0,
                        S = "") : (void 0 === E && (k || (x = function (e, t) {
                            if ("object" != typeof e || "function" != typeof e.createPolicy)
                                return null;
                            let i = null
                                , s = "data-tt-policy-suffix";
                            t && t.hasAttribute(s) && (i = t.getAttribute(s));
                            let r = "dompurify" + (i ? "#" + i : "");
                            try {
                                return e.createPolicy(r, {
                                    createHTML: e => e,
                                    createScriptURL: e => e
                                })
                            } catch (e) {
                                return console.warn("TrustedTypes policy " + r + " could not be created."),
                                    null
                            }
                        }(h, n),
                            k = !0),
                            E = x),
                            E && "string" == typeof S && (S = P("")));
                u_ && u_(e),
                    eC = e
            }
            , eF = uq({}, [...uY, ...uJ, ...uK])
            , eN = uq({}, [...uQ, ...uX])
            , eL = function (e) {
                u$(i.removed, {
                    element: e
                });
                try {
                    v(e).removeChild(e)
                } catch (t) {
                    if (p(e),
                        !v(e))
                        throw uH("a node selected for removal could not be detached from its tree and cannot be safely returned; refusing to sanitize in place")
                }
            }
            , eD = function (e) {
                eU(e);
                let t = g(e);
                if (t) {
                    let e = [];
                    ux(t, t => {
                        u$(e, t)
                    }
                    ),
                        ux(e, e => {
                            try {
                                p(e)
                            } catch (e) { }
                        }
                        )
                }
                let i = m(e);
                if (i)
                    for (let t = i.length - 1; t >= 0; --t) {
                        let s = i[t]
                            , r = s && s.name;
                        if ("string" == typeof r)
                            try {
                                e.removeAttribute(r)
                            } catch (e) { }
                    }
            }
            , ez = function (e, t) {
                try {
                    u$(i.removed, {
                        attribute: t.getAttributeNode(e),
                        from: t
                    })
                } catch (e) {
                    u$(i.removed, {
                        attribute: null,
                        from: t
                    })
                }
                if (t.removeAttribute(e),
                    "is" === e)
                    if (et || ei)
                        try {
                            eL(t)
                        } catch (e) { }
                    else
                        try {
                            t.setAttribute(e, "")
                        } catch (e) { }
            }
            , ej = function (e) {
                let t = m(e);
                if (t)
                    for (let i = t.length - 1; i >= 0; --i) {
                        let s = t[i]
                            , r = s && s.name;
                        if ("string" == typeof r && !D[eO(r)])
                            try {
                                e.removeAttribute(r)
                            } catch (e) { }
                    }
            }
            , eU = function (e) {
                let t = [e];
                for (; t.length > 0;) {
                    let e = t.pop();
                    1 === (y ? y(e) : e.nodeType) && ej(e);
                    let i = g(e);
                    if (i)
                        for (let e = i.length - 1; e >= 0; --e)
                            t.push(i[e])
                }
            }
            , eH = function (e) {
                let t = null
                    , i = null;
                if (ee)
                    e = "<remove></remove>" + e;
                else {
                    let t = uC(e, /^[\r\n\t ]+/);
                    i = t && t[0]
                }
                "application/xhtml+xml" === eP && ey === em && (e = '<html xmlns="http://www.w3.org/1999/xhtml"><head></head><body>' + e + "</body></html>");
                let r = E ? P(e) : e;
                if (ey === em)
                    try {
                        t = (new u).parseFromString(r, eP)
                    } catch (e) { }
                if (!t || !t.documentElement) {
                    t = R.createDocument(ey, "template", null);
                    try {
                        t.documentElement.innerHTML = eb ? S : r
                    } catch (e) { }
                }
                let n = t.body || t.documentElement;
                return e && i && n.insertBefore(s.createTextNode(i), n.childNodes[0] || null),
                    ey === em ? I.call(t, K ? "html" : "body")[0] : K ? t.documentElement : n
            }
            , eB = function (e) {
                let t = w ? w(e) : e.ownerDocument;
                return O.call(t || e, e, l.SHOW_ELEMENT | l.SHOW_COMMENT | l.SHOW_TEXT | l.SHOW_PROCESSING_INSTRUCTION | l.SHOW_CDATA_SECTION, null)
            }
            , eq = function (e) {
                return e = uI(e, u5, " "),
                    e = uI(e, u4, " "),
                    uI(e, u6, " ")
            }
            , eW = function (e) {
                var t;
                e.normalize();
                let i = w ? w(e) : e.ownerDocument
                    , s = O.call(i || e, e, l.SHOW_TEXT | l.SHOW_COMMENT | l.SHOW_CDATA_SECTION | l.SHOW_PROCESSING_INSTRUCTION, null)
                    , r = s.nextNode();
                for (; r;)
                    r.data = eq(r.data),
                        r = s.nextNode();
                let n = null == (t = e.querySelectorAll) ? void 0 : t.call(e, "template");
                n && ux(n, e => {
                    eV(e.content) && eW(e.content)
                }
                )
            }
            , eG = function (e) {
                let t = b ? b(e) : null;
                return "string" == typeof t && "form" === eO(t) && ("string" != typeof e.nodeName || "string" != typeof e.textContent || "function" != typeof e.removeChild || e.attributes !== m(e) || "function" != typeof e.removeAttribute || "function" != typeof e.setAttribute || "string" != typeof e.namespaceURI || "function" != typeof e.insertBefore || "function" != typeof e.hasChildNodes || e.nodeType !== y(e) || e.childNodes !== g(e))
            }
            , eV = function (e) {
                if (!y || "object" != typeof e || null === e)
                    return !1;
                try {
                    return 11 === y(e)
                } catch (e) {
                    return !1
                }
            }
            , eY = function (e) {
                if (!y || "object" != typeof e || null === e)
                    return !1;
                try {
                    return "number" == typeof y(e)
                } catch (e) {
                    return !1
                }
            };
        function eJ(e, t, s) {
            0 !== e.length && ux(e, e => {
                e.call(i, t, s, eC)
            }
            )
        }
        let eK = function (e, t, i, s) {
            return 0 === e.length ? t : t === i || t === s ? uW(t) : t
        }
            , eQ = function (e, t) {
                var s, r, n;
                let o, a, l;
                if (eJ(M.beforeSanitizeElements, e, null),
                    e !== t && null === v(e))
                    return el && eU(e),
                        !0;
                if (eG(e))
                    return eL(e),
                        !0;
                let u = eO(b ? b(e) : e.nodeName);
                if (N = eK(M.uponSanitizeElement, N, L, X),
                    eJ(M.uponSanitizeElement, e, {
                        tagName: u,
                        allowedTags: N
                    }),
                    e !== t && null === v(e))
                    return el && eU(e),
                        !0;
                if (J && e.hasChildNodes() && !eY(e.firstElementChild) && uU(hr, e.textContent) && uU(hr, e.innerHTML) || !(!J || e.namespaceURI !== em || "style" !== u || !eY(e.firstElementChild)) || 7 === e.nodeType || !(!J || 8 !== e.nodeType || !uU(hn, e.data)))
                    return eL(e),
                        !0;
                if (U[u] || !(B.tagCheck instanceof Function && B.tagCheck(u)) && !N[u]) {
                    let i = function (e, t, i) {
                        if (!U[t] && e0(t) && (j.tagNameCheck instanceof RegExp && uU(j.tagNameCheck, t) || j.tagNameCheck instanceof Function && j.tagNameCheck(t)))
                            return !1;
                        if (ea && !eh[t]) {
                            let t = v(e)
                                , s = g(e);
                            if (s && t)
                                for (let r = s.length - 1; r >= 0; --r) {
                                    let n = e === i ? d(s[r], !0) : s[r];
                                    t.insertBefore(n, f(e))
                                }
                        }
                        return eL(e),
                            !0
                    }(e, u, t);
                    return !1 === i && eJ(M.afterSanitizeElements, e, null),
                        i
                }
                if (1 === (y ? y(e) : e.nodeType) && ((o = v(e)) && o.tagName || (o = {
                    namespaceURI: ey,
                    tagName: "template"
                }),
                    a = uR(e.tagName),
                    l = uR(o.tagName),
                    !ew[e.namespaceURI] || (e.namespaceURI === e_ ? (s = o).namespaceURI === em ? "svg" !== a : s.namespaceURI === ev ? "svg" !== a || "annotation-xml" !== l && !eS[l] : !eF[a] : e.namespaceURI === ev ? (r = o).namespaceURI === em ? "math" !== a : r.namespaceURI === e_ ? "math" !== a || !e$[l] : !eN[a] : e.namespaceURI === em ? !!((n = o).namespaceURI === e_ && !e$[l]) || !!(n.namespaceURI === ev && !eS[l]) || !!eN[a] || !eT[a] && !!eF[a] : !!("application/xhtml+xml" !== eP || !ew[e.namespaceURI]))) || ("noscript" === u || "noembed" === u || "noframes" === u) && uU(ho, e.innerHTML))
                    return eL(e),
                        !0;
                if (Y && 3 === e.nodeType) {
                    let t = eq(e.textContent);
                    e.textContent !== t && (u$(i.removed, {
                        element: e.cloneNode()
                    }),
                        e.textContent = t)
                }
                return eJ(M.afterSanitizeElements, e, null),
                    !1
            }
            , eX = function (e, t, i) {
                if (H[t] || J && "patchsrc" === t || J && "for" === t && "label" !== e && "output" !== e || er && ("id" === t || "name" === t) && (i in s || i in eI))
                    return !1;
                let r = D[t] || B.attributeCheck instanceof Function && B.attributeCheck(t, e);
                if (W && uU(u8, t))
                    ;
                else if (q && uU(u9, t))
                    ;
                else if (r) {
                    if (ef[t])
                        ;
                    else if (uU(F, uI(i, ht, "")))
                        ;
                    else if ("src" !== t && "xlink:href" !== t && "href" !== t || "script" === e || 0 !== uA(i, "data:") || !ed[e]) {
                        if (G && !uU(he, uI(i, ht, "")))
                            ;
                        else if (i)
                            return !1
                    }
                } else if (!(e0(e) && (j.tagNameCheck instanceof RegExp && uU(j.tagNameCheck, e) || j.tagNameCheck instanceof Function && j.tagNameCheck(e)) && (j.attributeNameCheck instanceof RegExp && uU(j.attributeNameCheck, t) || j.attributeNameCheck instanceof Function && j.attributeNameCheck(t, e)) || "is" === t && j.allowCustomizedBuiltInElements && (j.tagNameCheck instanceof RegExp && uU(j.tagNameCheck, i) || j.tagNameCheck instanceof Function && j.tagNameCheck(i))))
                    return !1;
                return !0
            }
            , eZ = uq({}, ["annotation-xml", "color-profile", "font-face", "font-face-format", "font-face-name", "font-face-src", "font-face-uri", "missing-glyph"])
            , e0 = function (e) {
                return !eZ[uR(e)] && uU(hs, e)
            }
            , e1 = function (e, t, i, s) {
                if (E && "object" == typeof h && "function" == typeof h.getAttributeType && !i)
                    switch (h.getAttributeType(e, t)) {
                        case "TrustedHTML":
                            return P(s);
                        case "TrustedScriptURL":
                            T(),
                                $++;
                            try {
                                return E.createScriptURL(s)
                            } finally {
                                $--
                            }
                    }
                return s
            }
            , e2 = function (e, t, s, r) {
                try {
                    s ? e.setAttributeNS(s, t, r) : e.setAttribute(t, r),
                        eG(e) ? eL(e) : uk(i.removed)
                } catch (i) {
                    ez(t, e)
                }
            }
            , e3 = function (e) {
                eJ(M.beforeSanitizeAttributes, e, null);
                let t = e.attributes;
                if (!t || eG(e))
                    return;
                let i = {
                    attrName: "",
                    attrValue: "",
                    keepAttr: !0,
                    allowedAttributes: D = eK(M.uponSanitizeAttribute, D, z, Z),
                    forceKeepAttr: void 0
                }
                    , s = t.length
                    , r = eO(e.nodeName);
                for (; s--;) {
                    let n = t[s]
                        , o = n.name
                        , a = n.namespaceURI
                        , l = n.value
                        , u = eO(o)
                        , h = "value" === o ? l : uM(l);
                    i.attrName = u,
                        i.attrValue = h,
                        i.keepAttr = !0,
                        i.forceKeepAttr = void 0,
                        eJ(M.uponSanitizeAttribute, e, i),
                        h = i.attrValue,
                        en && ("id" === u || "name" === u) && 0 !== uA(h, eo) && (ez(o, e),
                            h = eo + h),
                        J && uU(/((--!?|])>)|<\/(style|script|title|xmp|textarea|noscript|iframe|noembed|noframes)/i, h) || "attributename" === u && uC(h, "href") ? ez(o, e) : i.forceKeepAttr || (!i.keepAttr || !V && uU(ha, h) ? ez(o, e) : (Y && (h = eq(h)),
                            eX(r, u, h) ? (h = e1(r, u, a, h)) !== l && e2(e, o, a, h) : ez(o, e)))
                }
                eJ(M.afterSanitizeAttributes, e, null)
            }
            , e5 = function (e) {
                let t = null
                    , i = eB(e);
                for (eJ(M.beforeSanitizeShadowDOM, e, null); t = i.nextNode();)
                    if (eJ(M.uponSanitizeShadowNode, t, null),
                        eQ(t, e),
                        e3(t),
                        eV(t.content) && e5(t.content),
                        1 === (y ? y(t) : t.nodeType)) {
                        let e = _(t);
                        eV(e) && (e4(e),
                            e5(e))
                    }
                eJ(M.afterSanitizeShadowDOM, e, null)
            }
            , e4 = function (e) {
                let t = [{
                    node: e,
                    shadow: null
                }];
                for (; t.length > 0;) {
                    let e = t.pop();
                    if (e.shadow) {
                        e5(e.shadow);
                        continue
                    }
                    let i = e.node
                        , s = 1 === (y ? y(i) : i.nodeType)
                        , r = g(i);
                    if (r)
                        for (let e = r.length - 1; e >= 0; --e)
                            t.push({
                                node: r[e],
                                shadow: null
                            });
                    if (s) {
                        let e = b ? b(i) : null;
                        if ("string" == typeof e && "template" === eO(e)) {
                            let e = i.content;
                            eV(e) && t.push({
                                node: e,
                                shadow: null
                            })
                        }
                    }
                    if (s) {
                        let e = _(i);
                        eV(e) && t.push({
                            node: null,
                            shadow: e
                        }, {
                            node: e,
                            shadow: null
                        })
                    }
                }
            };
        return i.sanitize = function (e) {
            let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}
                , s = null
                , n = null
                , o = null
                , a = null;
            if ((eb = !e) && (e = "<!-->"),
                "string" != typeof e && !eY(e) && "string" != typeof (e = function (e) {
                    switch (typeof e) {
                        case "string":
                            return e;
                        case "number":
                            return uF(e);
                        case "boolean":
                            return uN(e);
                        case "bigint":
                            return uL ? uL(e) : "0";
                        case "symbol":
                            return uD ? uD(e) : "Symbol()";
                        case "undefined":
                        default:
                            return uj(e);
                        case "function":
                        case "object":
                            {
                                if (null === e)
                                    return uj(e);
                                let t = uG(e, "toString");
                                if ("function" == typeof t) {
                                    let i = t(e);
                                    return "string" == typeof i ? i : uj(i)
                                }
                                return uj(e)
                            }
                    }
                }(e)))
                throw uH("dirty is not a string, aborting");
            if (!i.isSupported)
                return e;
            Q ? (N = X,
                D = Z) : eM(t),
                (M.uponSanitizeElement.length > 0 || M.uponSanitizeAttribute.length > 0) && (N = uW(N)),
                M.uponSanitizeAttribute.length > 0 && (D = uW(D)),
                i.removed = [];
            let l = el && "string" != typeof e && eY(e);
            if (l) {
                !function (e) {
                    if (!J)
                        return;
                    let t = [e];
                    for (; t.length > 0;) {
                        let e = t.pop()
                            , i = y ? y(e) : e.nodeType;
                        if (7 === i || 8 === i && uU(hn, e.data)) {
                            try {
                                p(e)
                            } catch (e) { }
                            continue
                        }
                        if (1 === i) {
                            let t = eO(b ? b(e) : e.nodeName);
                            try {
                                e.hasAttribute && e.hasAttribute("patchsrc") && e.removeAttribute("patchsrc"),
                                    e.hasAttribute && e.hasAttribute("for") && "label" !== t && "output" !== t && e.removeAttribute("for")
                            } catch (e) { }
                        }
                        let s = g(e);
                        if (s)
                            for (let e = s.length - 1; e >= 0; --e)
                                t.push(s[e])
                    }
                }(e);
                let t = b ? b(e) : e.nodeName;
                if ("string" == typeof t) {
                    let i = eO(t);
                    if (!N[i] || U[i])
                        throw eD(e),
                        uH("root node is forbidden and cannot be sanitized in-place")
                }
                if (eG(e))
                    throw eD(e),
                    uH("root node is clobbered and cannot be sanitized in-place");
                try {
                    e4(e)
                } catch (t) {
                    throw eD(e),
                    t
                }
            } else if (eY(e))
                1 === (n = (s = eH("<!---->")).ownerDocument.importNode(e, !0)).nodeType && "BODY" === n.nodeName || "HTML" === n.nodeName ? s = n : s.appendChild(n),
                    e4(n);
            else {
                if (!et && !Y && !K && -1 === e.indexOf("<"))
                    return E && es ? P(e) : e;
                if (!(s = eH(e)))
                    return et ? null : es ? S : ""
            }
            s && ee && eL(s.firstChild);
            let u = l ? e : s;
            try {
                let e = eB(u);
                for (; o = e.nextNode();)
                    eQ(o, u),
                        e3(o),
                        eV(o.content) && e5(o.content)
            } catch (t) {
                throw l && (eD(e),
                    ux(i.removed, e => {
                        e.element && eU(e.element)
                    }
                    )),
                t
            }
            if (l)
                return ux(i.removed, e => {
                    e.element && eU(e.element)
                }
                ),
                    Y && eW(e),
                    e;
            if (et) {
                if (Y && eW(s),
                    ei)
                    for (a = C.call(s.ownerDocument); s.firstChild;)
                        a.appendChild(s.firstChild);
                else
                    a = s;
                return (D.shadowroot || D.shadowrootmode) && (a = A.call(r, a, !0)),
                    a
            }
            let h = K ? s.outerHTML : s.innerHTML;
            return K && N["!doctype"] && s.ownerDocument && s.ownerDocument.doctype && s.ownerDocument.doctype.name && uU(hi, s.ownerDocument.doctype.name) && (h = "<!DOCTYPE " + s.ownerDocument.doctype.name + ">\n" + h),
                Y && (h = eq(h)),
                E && es ? P(h) : h
        }
            ,
            i.setConfig = function () {
                eM(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}),
                    Q = !0,
                    X = N,
                    Z = D
            }
            ,
            i.clearConfig = function () {
                eC = null,
                    Q = !1,
                    X = null,
                    Z = null,
                    E = x,
                    S = ""
            }
            ,
            i.isValidAttribute = function (e, t, i) {
                return eC || eM({}),
                    eX(eO(e), eO(t), i)
            }
            ,
            i.addHook = function (e, t) {
                "function" == typeof t && uz(M, e) && u$(M[e], t)
            }
            ,
            i.removeHook = function (e, t) {
                if (uz(M, e)) {
                    if (void 0 !== t) {
                        let i = uS(M[e], t);
                        return -1 === i ? void 0 : uT(M[e], i, 1)[0]
                    }
                    return uk(M[e])
                }
            }
            ,
            i.removeHooks = function (e) {
                uz(M, e) && (M[e] = [])
            }
            ,
            i.removeAllHooks = function () {
                M = {
                    afterSanitizeAttributes: [],
                    afterSanitizeElements: [],
                    afterSanitizeShadowDOM: [],
                    beforeSanitizeAttributes: [],
                    beforeSanitizeElements: [],
                    beforeSanitizeShadowDOM: [],
                    uponSanitizeAttribute: [],
                    uponSanitizeElement: [],
                    uponSanitizeShadowNode: []
                }
            }
            ,
            i
    }();
    let hh = "Refusing to render web experiment since the viewer is a likely bot"
        , hc = {
            ADD_ATTR: (e, t) => "target" === e && "a" === t || "form" === e && /^(button|fieldset|input|output|select|textarea)$/.test(t),
            ADD_URI_SAFE_ATTR: ["form"]
        }
        , hd = {
            icontains: (e, t) => t.toLowerCase().indexOf(e.toLowerCase()) > -1,
            not_icontains: (e, t) => -1 === t.toLowerCase().indexOf(e.toLowerCase()),
            regex: (e, t) => aM(t, e),
            not_regex: (e, t) => !aM(t, e),
            exact: (e, t) => t === e,
            is_not: (e, t) => t !== e
        }
        , hp = sr.createLogger("[Conversations]", void 0)
        , hf = "Conversations not available yet.";
    function hg(e, t) {
        var i, s, r, n, o, a, l;
        let u = null != (i = null == e ? void 0 : e.flushIntervalMs) ? i : 3e3
            , h = null != (s = null == e ? void 0 : e.maxBufferSize) ? s : 100
            , c = (null == t ? void 0 : t.consoleCapture) ? void 0 : null != (r = null == e ? void 0 : e.maxLogsPerInterval) ? r : 1e3
            , d = Y(c) ? Math.max(h, 2048) : Math.max(h, c)
            , p = tk(tk({}, function () {
                var e, t, i;
                let s, r = "", n = "";
                try {
                    let t = "u" > typeof globalThis ? globalThis : "u" > typeof window ? window : void 0
                        , i = null == t || null == (e = t.navigator) ? void 0 : e.userAgent;
                    i && ([r, n] = tn(i))
                } catch (e) { }
                return t = r,
                    i = n,
                    tk(tk({}, (s = function (e) {
                        if (e)
                            return ({}).hasOwnProperty.call(iQ, e) ? iQ[e] : e
                    }(t)) ? {
                        "os.name": s
                    } : {}), i ? {
                        "os.version": i
                    } : {})
            }()), null == e ? void 0 : e.resourceAttributes);
        return {
            serviceName: null != (n = null != (o = null == p ? void 0 : p["service.name"]) ? o : null == e ? void 0 : e.serviceName) ? n : null == t ? void 0 : t.serviceNameDefault,
            serviceVersion: null != (a = null == p ? void 0 : p["service.version"]) ? a : null == e ? void 0 : e.serviceVersion,
            environment: null != (l = null == p ? void 0 : p["deployment.environment"]) ? l : null == e ? void 0 : e.environment,
            resourceAttributes: p,
            beforeSend: null == e ? void 0 : e.beforeSend,
            flushIntervalMs: u,
            maxBufferSize: h,
            maxQueueSize: d,
            maxBatchRecordsPerPost: 100,
            rateCapWindowMs: u,
            maxLogsPerInterval: c,
            backgroundFlushBudgetMs: 0,
            terminationFlushBudgetMs: 0
        }
    }
    let hv = ["debug", "log", "warn", "error", "info"]
        , h_ = e => {
            for (; null == e ? void 0 : e.__rrweb_original__;)
                e = e.__rrweb_original__;
            return e
        }
        , hm = "console"
        , hy = "__posthogHandledLogsRequestError"
        , hb = (e, t) => {
            let i = e instanceof Error ? e : Error(t);
            return i[hy] = !0,
                i
        }
        , hw = e => !!e && "object" == typeof e && !0 === e[hy];
    var hE = class {
        get uf() {
            return tk(tk({}, this.R), {}, {
                error: (...e) => {
                    e.some(hw) || this.R.error(...e)
                }
            })
        }
        constructor(e, t) {
            var i;
            this.Wl = e,
                this.cf = t,
                this.name = "logs",
                this.hf = !1,
                this.df = !1,
                this.vf = !1,
                this.R = (e => sr.createLogger(e, void 0))("[logs]"),
                this.Sc = [],
                this.ff = [],
                this.hv = 0,
                this.pf = !1,
                this.Mi = !1,
                this.gf = [],
                this.mf = [],
                this.yf = !1,
                this.bf = !1,
                this._f = !1,
                this.wf = () => {
                    var e, t;
                    this.Mi || (this.hv = 0,
                        null == (e = this.kf) || e.onReconnect(),
                        null == (t = this.Sf) || t.onReconnect())
                }
                ,
                this.hf = !!(null == (i = e.get()) ? void 0 : i.captureConsoleLogs)
        }
        get xf() {
            return !0
        }
        $f() { }
        Cf() {
            if (!this._f) {
                try {
                    this.Cv = typeof window > "u" ? void 0 : window
                } catch (e) {
                    this.Cv = void 0
                }
                this.Cv && (rP(this.Cv, "online", this.wf),
                    this._f = !0)
            }
        }
        Tf(e, t, i, s) {
            this.Cf();
            let r = hg(this.Wl.get(), i);
            return [new i5(this.If(e, t), r, this.uf, () => this.cf(), e => e(), void 0, s), r]
        }
        Mf() {
            var e;
            let t = this.Wl.get();
            return this.kf && this.Ef === t || (null == (e = this.kf) || e.reset(),
                this.Ef = t,
                [this.kf, this.Af] = this.Tf(() => this.Sc, e => {
                    this.Sc = e
                }
                )),
                this.kf
        }
        Rf() {
            var e;
            let t = this.Wl.get();
            return this.Sf && this.Pf === t || (null == (e = this.Sf) || e.reset(),
                this.Pf = t,
                [this.Sf, this.Of] = this.Tf(() => this.ff, e => {
                    this.ff = e
                }
                    , {
                        serviceNameDefault: "posthog-browser-logs",
                        consoleCapture: !0
                    }, hm)),
                this.Sf
        }
        setup(e) {
            if (!this.Mi && !this.pf)
                return this.pf = !0,
                    this.zl = e,
                    this.R = e.logger.createLogger("[logs]"),
                    lJ(e.kv.initialize(), () => {
                        this.Mi || this.Tv(e)
                    }
                    )
        }
        Tv(e) {
            var t;
            this.Cf(),
                (null == (t = this.Wl.get()) ? void 0 : t.captureConsoleLogs) && (this.hf = !0),
                (this.hf || this.Wl.remoteConfigWillArrive && e.kv.get(this.Wl.captureHintKey)) && this.Ff();
            let i = !1
                , s = e.onRemoteConfig(e => {
                    var t;
                    i = e.ok && !0 === (null == (t = e.config.logs) ? void 0 : t.captureConsoleLogs),
                        this.onRemoteConfig(e)
                }
                );
            this.Mi ? s.dispose() : (this.na = s,
                i || this.loadIfEnabled())
        }
        dispose() {
            var e, t, i, s, r, n, o;
            this.Mi || (this.Mi = !0,
                this.Df(),
                null == (e = this.na) || e.dispose(),
                this.na = void 0,
                this.zl = void 0,
                this.vf = !1,
                null == (t = this.Cv) || t.removeEventListener("online", this.wf),
                null == (i = this.Lf) || i.call(this),
                this.Lf = void 0,
                null == (s = this.kf) || s.clearQueue(),
                null == (r = this.Sf) || r.clearQueue(),
                null == (n = this.kf) || n.reset(),
                null == (o = this.Sf) || o.reset())
        }
        onRemoteConfig(e) {
            var t, i;
            if (this.Mi)
                return;
            let s = e.ok ? null == (t = e.config.logs) ? void 0 : t.captureConsoleLogs : void 0;
            X(s) ? this.Nf() : (null == (i = this.zl) || i.kv.set(this.Wl.captureHintKey, !!s),
                s ? (this.hf = !0,
                    this.df || this.Ff(),
                    this.loadIfEnabled()) : this.Nf())
        }
        reset() {
            var e, t, i, s;
            this.Df(),
                null == (e = this.kf) || e.clearQueue(),
                this.Sc = [],
                null == (t = this.kf) || t.reset(),
                null == (i = this.Sf) || i.clearQueue(),
                this.ff = [],
                null == (s = this.Sf) || s.reset(),
                this.hv = 0
        }
        captureLog(e) {
            !this.Mi && this.zl && this.Mf().captureLog(e)
        }
        captureConsoleLog(e) {
            !this.Mi && this.zl && this.Rf().captureLog(e)
        }
        captureBufferedConsoleLog(e, t, i) {
            !this.Mi && this.zl && this.Rf().captureLog(e, {
                context: t,
                occurredAtMs: i
            })
        }
        Gd() {
            var e;
            this.Df(),
                null == (e = this.Sf) || e.clearQueue(),
                this.ff = []
        }
        Nf() {
            this.hf || this.Df()
        }
        Ff() {
            var e;
            if (this.yf || !(null == (e = this.Cv) ? void 0 : e.console))
                return;
            let t = hg(this.Wl.get()).maxBufferSize
                , i = !0;
            for (let e of (this.mf.push(() => {
                i = !1
            }
            ),
                hv)) {
                let s;
                try {
                    s = h_(this.Cv.console[e])
                } catch (e) {
                    continue
                }
                s && this.mf.push(lP(this.Cv.console, e, r => {
                    let n = (...s) => {
                        try {
                            i && this.jf(e, s, t)
                        } catch (e) { }
                        return r.apply(this.Cv.console, s)
                    }
                        ;
                    return n.__rrweb_original__ = s,
                        n
                }
                ))
            }
            this.yf = !0,
                this.qf = setTimeout(() => {
                    this.Df()
                }
                    , 3e4)
        }
        jf(e, t, i) {
            var s;
            if (this.yf && !this.bf && 0 !== t.length)
                if (null == (s = this.zl) ? void 0 : s.canCapture) {
                    if (i > this.gf.length) {
                        this.bf = !0;
                        try {
                            this.gf.push({
                                level: e,
                                args: t,
                                occurredAtMs: Date.now(),
                                context: this.cf()
                            })
                        } finally {
                            this.bf = !1
                        }
                    }
                } else
                    this.Df()
        }
        Df() {
            if (this.gf = [],
                this.yf) {
                for (let e of (this.yf = !1,
                    this.qf && (clearTimeout(this.qf),
                        this.qf = void 0),
                    this.mf))
                    e();
                this.mf = []
            }
        }
        Bf() {
            let e = this.gf;
            return this.Df(),
                e
        }
        get logger() {
            return this.zf || (this.zf = {
                trace: (e, t) => this.captureLog({
                    body: e,
                    level: "trace",
                    attributes: t
                }),
                debug: (e, t) => this.captureLog({
                    body: e,
                    level: "debug",
                    attributes: t
                }),
                info: (e, t) => this.captureLog({
                    body: e,
                    level: "info",
                    attributes: t
                }),
                warn: (e, t) => this.captureLog({
                    body: e,
                    level: "warn",
                    attributes: t
                }),
                error: (e, t) => this.captureLog({
                    body: e,
                    level: "error",
                    attributes: t
                }),
                fatal: (e, t) => this.captureLog({
                    body: e,
                    level: "fatal",
                    attributes: t
                })
            }),
                this.zf
        }
        flushLogs(e) {
            this.zl && (e ? this.Hf(e) : (this.kf && this.kf.flush().catch(e => this.Uf(e)),
                this.Sf && this.Sf.flush().catch(e => this.Uf(e))))
        }
        flush() {
            var e = this;
            return ed(function* () {
                var t, i;
                let s = null == (t = e.kf) ? void 0 : t.flush().catch(t => e.Uf(t))
                    , r = null == (i = e.Sf) ? void 0 : i.flush().catch(t => e.Uf(t));
                yield s,
                    yield r
            })()
        }
        Uf(e) {
            hw(e) || this.R.error("PostHog logs flush failed:", e)
        }
        loadIfEnabled() {
            if (this.Mi || !this.hf || this.df || this.vf)
                return;
            let e = this.$f();
            if (e) {
                this.vf = !0;
                try {
                    e((e, t) => {
                        if (this.vf = !1,
                            !this.Mi && this.hf)
                            if (e || !t)
                                this.R.error("Could not load logs script", e),
                                    this.Df();
                            else {
                                let e = this.Bf();
                                this.Lf = t.initialize(this.zl),
                                    this.df = !0,
                                    e.length > 0 && t.replay(this.zl, e)
                            }
                    }
                    )
                } catch (e) {
                    throw this.vf = !1,
                    e
                }
            } else
                this.Df()
        }
        If(e, t) {
            let i = this.zl;
            return {
                get isDisabled() {
                    return !1
                },
                get optedOut() {
                    return !i.canCapture
                },
                getPersistedProperty: t => t === A.LogsQueue ? e() : void 0,
                setPersistedProperty(e, i) {
                    e === A.LogsQueue && t(null != i ? i : [])
                },
                Hs: e => this.Hs(e),
                getLibraryId: () => i.library.name,
                getLibraryVersion: () => i.library.version
            }
        }
        Hs(e) {
            return new Promise(t => {
                if (nQ(this.hv, 3))
                    return void t({
                        kind: "fatal",
                        error: hb(void 0, "logs endpoint is unreachable, dropping batch")
                    });
                let i = !1
                    , s = e => {
                        i || (i = !0,
                            clearTimeout(r),
                            t(e))
                    }
                    , r = setTimeout(() => {
                        this.R.warn("Logs request timed out before receiving a response"),
                            s({
                                kind: "retry-later",
                                error: hb(void 0, "logs request timed out")
                            })
                    }
                        , 9e4)
                    , n = this.xf;
                this.zl.sendRequest("/i/v1/logs", {
                    method: "POST",
                    query: {
                        token: this.zl.projectToken
                    },
                    body: e,
                    compression: "best-available",
                    timeoutMs: 6e4
                }).then(e => {
                    var t;
                    let i = e.statusCode;
                    this.Wf(i, n),
                        i >= 200 && 300 > i ? s({
                            kind: "ok"
                        }) : 413 === i ? s({
                            kind: "too-large"
                        }) : 0 !== i && 408 !== i && 429 !== i && 500 > i ? s({
                            kind: "fatal",
                            error: Error(`logs request failed with status ${i}`)
                        }) : 0 === i ? (e.error || this.R.warn("Logs request failed before receiving an HTTP response"),
                            s({
                                kind: "retry-later",
                                error: hb(e.error, "logs request failed before receiving an HTTP response")
                            })) : s({
                                kind: "retry-later",
                                error: null != (t = e.error) ? t : Error(`logs request failed with status ${i}`)
                            })
                }
                    , e => {
                        s({
                            kind: "retry-later",
                            error: e
                        })
                    }
                )
            }
            )
        }
        Wf(e, t) {
            (0 !== e || t) && (this.hv = nX(e, this.hv, 3, () => this.R.warn("Log requests are failing before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped sending logs; will try again when connectivity changes.")))
        }
        Hf(e) {
            this.Sc.length > 0 && this.Vf(e, this.Sc, this.Af, this.zl.library.name, e => {
                this.Sc = e
            }
            ),
                this.ff.length > 0 && this.Vf(e, this.ff, this.Of, hm, e => {
                    this.ff = e
                }
                )
        }
        Vf(e, t, i, s, r) {
            if (0 === t.length)
                return;
            let n = t.map(e => e.record);
            r([]);
            let o = i0(n, iY(i, this.zl.library.name, this.zl.library.version), s, this.zl.library.version);
            this.zl.sendRequest("/i/v1/logs", {
                method: "POST",
                query: {
                    token: this.zl.projectToken
                },
                body: o,
                compression: "best-available",
                transport: e,
                timeoutMs: 6e4
            }).catch(e => this.Uf(e))
        }
    }
        ;
    let hx = sr.createLogger("[NetworkMetrics]", void 0)
        , hS = {
            "http:": 80,
            "https:": 443
        }
        , hk = new Set(["CONNECT", "DELETE", "GET", "HEAD", "OPTIONS", "PATCH", "POST", "PUT", "TRACE"])
        , h$ = (e, t) => {
            var i;
            let s = String(t);
            return {
                method: String(e).toUpperCase(),
                url: (null == (i = nJ(s)) ? void 0 : i.href) || s
            }
        }
        , hT = (e, t, i, s, r, n, o = !1) => {
            try {
                var a, l, u;
                let h, c = r();
                if (!c)
                    return;
                let d = i || void 0
                    , p = a9() - s
                    , f = nJ(t.url);
                if (f && "http:" !== f.protocol && "https:" !== f.protocol)
                    return;
                let g = {
                    url: (null == f ? void 0 : f.href) || t.url,
                    method: t.method
                }
                    , v = W(c.name) ? c.name(g) : J(c.name) ? c.name : "http.client.request.duration";
                if (!v)
                    return;
                let _ = o && !d ? void 0 : d ? 400 > d ? void 0 : String(d) : (null == n ? void 0 : n.name) || "_OTHER"
                    , m = tk(tk(tk(tk(tk({}, (u = g.method,
                        h = hk.has(u) ? u : "_OTHER",
                        tk({
                            "http.request.method": h
                        }, "_OTHER" === h && u !== h ? {
                            "http.request.method_original": u
                        } : {}))), f ? {
                            "server.address": f.hostname.startsWith("[") && f.hostname.endsWith("]") ? f.hostname.slice(1, -1) : f.hostname,
                            "server.port": Number(f.port) || hS[f.protocol],
                            "url.scheme": f.protocol.slice(0, -1),
                            "url.template": f.pathname.split("/").map(e => /^\d+$/.test(e) || e.length >= 8 && /^[0-9a-f-]*\d[0-9a-f-]*$/i.test(e) ? ":id" : e).join("/")
                        } : {}), d ? {
                            "http.response.status_code": d
                        } : {}), _ ? {
                            "error.type": _
                        } : {}), null == (a = c.attributes) ? void 0 : a.call(c, g, {
                            status: d,
                            durationMs: p
                        }));
                null == (l = e.metrics) || l.histogram(v, p, {
                    unit: "ms",
                    attributes: m
                })
            } catch (e) {
                hx.error("Failed to record network metric", e)
            }
        }
        , hP = () => { }
        , hR = new WeakMap
        , hO = new Set(["$comment", "$defs", "$id", "$schema", "additionalProperties", "default", "definitions", "deprecated", "description", "examples", "minProperties", "properties", "readOnly", "required", "title", "type", "writeOnly"])
        , hC = {
            maxStringLength: 2048,
            truncationSuffix: "..."
        }
        , hI = {
            maxStringLength: 2048,
            truncationSuffix: "..."
        };
    function hA(e) {
        if (e)
            return !0 === e ? {
                intent: !0,
                model: !0
            } : {
                intent: !1 !== e.intent,
                model: !1 !== e.model
            }
    }
    function hM(e, t) {
        return ({}).hasOwnProperty.call(e, t)
    }
    function hF(e, t) {
        let i = Object.create(e);
        return t && Object.defineProperty(i, "inputSchema", {
            configurable: !0,
            enumerable: !0,
            writable: !0,
            value: t
        }),
            i
    }
    function hN(e, t, i = !1) {
        if (!J(e))
            return;
        let s = e.trim();
        return s ? (i ? iU(s, hC) : s).slice(0, t) : void 0
    }
    function hL(e) {
        try {
            return G(e) && !0 === e.isError
        } catch (e) {
            return !1
        }
    }
    function hD(e) {
        return iU(e || "Unknown error", hI).slice(0, 2048)
    }
    lE.__defaultExtensionClasses = tk({}, {
        featureFlags: class extends ui {
            constructor(e) {
                const t = new ur(e.config, e.wc());
                super(t),
                    this.name = a6,
                    this._instance = e,
                    this.Gf = t
            }
            get Sv() {
                return this._instance.persistence
            }
            updateConfig(e, t) {
                this.Gf.update(e, t),
                    this.xv()
            }
        }
        ,
        sessionRecording: class {
            get Nr() {
                return this._instance.config
            }
            get Wc() {
                return this._instance.persistence
            }
            get started() {
                var e;
                return !!(null == (e = this.Qf) ? void 0 : e.isStarted)
            }
            get status() {
                var e, t;
                return "awaiting_config" === this.Jf || "missing_config" === this.Jf ? this.Jf : null != (e = null == (t = this.Qf) ? void 0 : t.status) ? e : this.Jf
            }
            constructor(e) {
                if (this._instance = e,
                    this._forceAllowLocalhostNetworkCapture = !1,
                    this.Jf = lM,
                    this.Zf = void 0,
                    this.Kf = !1,
                    this.Ke = (() => {
                        var e, t;
                        if (!(null == E ? void 0 : E.visibilityState) || "visible" === E.visibilityState)
                            return !0;
                        let i = null == y || null == (e = y.performance) || null == (t = e.getEntriesByType) ? void 0 : t.call(e, "visibility-state");
                        return !(null == i ? void 0 : i.length) || i.some(e => "visible" === e.name)
                    }
                    )(),
                    this.ln = () => {
                        var e, t;
                        "visible" === (null == E ? void 0 : E.visibilityState) && (this.Ke = !0,
                            null == (e = this.Qf) || null == (t = e.setDocumentWasEverVisible) || t.call(e, !0))
                    }
                    ,
                    !this._instance.sessionManager)
                    throw lN.error("started without valid sessionManager"),
                    Error("[SessionRecording] started without valid sessionManager. This is a bug.");
                if ("always" === this.Nr.cookieless_mode)
                    throw Error('[SessionRecording] cannot be used with cookieless_mode="always"');
                (null == E ? void 0 : E.addEventListener) && rP(E, "visibilitychange", this.ln)
            }
            initialize() {
                this.startIfEnabledOrStop()
            }
            dispose({ discardBufferedEvents: e = !1 } = {}) {
                var t;
                this.Kf = !0,
                    null == E || null == (t = E.removeEventListener) || t.call(E, "visibilitychange", this.ln),
                    e ? this.Yf(!0) : this.stopRecording()
            }
            get Xf() {
                var e;
                let t = !!(null == (e = this._instance.get_property("$session_recording_remote_config")) ? void 0 : e.enabled)
                    , i = !this.Nr.disable_session_recording
                    , s = this.Nr.disable_session_recording || this._instance.consent.isOptedOut();
                return y && t && i && !s
            }
            startIfEnabledOrStop(e) {
                var t;
                if (this.Kf || this.Xf && (null == (t = this.Qf) ? void 0 : t.isStarted))
                    return;
                let i = !Y(Object.assign) && !Y(Array.from);
                this.Xf && i ? (this.tp(e),
                    lN.info("starting")) : (this.Jf = lM,
                        this.stopRecording())
            }
            tp(e) {
                var t, i, s, r;
                if (this.Xf)
                    if ("awaiting_config" !== this.Jf && "missing_config" !== this.Jf && (this.Jf = lF),
                        (null == O || null == (t = O.__PosthogExtensions__) || null == (t = t.rrweb) ? void 0 : t.record) && (null == (i = O.__PosthogExtensions__) ? void 0 : i.initSessionRecording))
                        this.ep(e);
                    else {
                        let t = this._instance.sessionManager;
                        null == (s = O.__PosthogExtensions__) || null == (r = s.loadExternalDependency) || r.call(s, this._instance, this.np, i => {
                            if (!this.Kf && this.Xf && this._instance.sessionManager === t)
                                return i ? (this._instance.register_for_session({
                                    $sdk_debug_recording_script_not_loaded: !0
                                }),
                                    lN.error("could not load recorder", i)) : void this.ep(e);
                            this.Jf = "disabled"
                        }
                        )
                    }
            }
            stopRecording() {
                var e, t;
                null == (e = this.Zf) || e.call(this),
                    this.Zf = void 0,
                    null == (t = this.Qf) || t.stop()
            }
            Yf(e = !1) {
                var t, i;
                null == (t = this.Zf) || t.call(this),
                    this.Zf = void 0,
                    null == (i = this.Qf) || i.discard({
                        discardProducerEvents: e
                    })
            }
            sp() {
                var e, t;
                null == (e = this.Wc) || e.unregister("$session_is_sampled"),
                    null == (t = this.Wc) || t.unregister("$replay_sample_rate")
            }
            rp(e, t) {
                if (X(e))
                    return null;
                let i = Z(e) ? e : parseFloat(e);
                return "number" != typeof i || !Number.isFinite(i) || 0 > i || i > 1 ? (lN.warn(`${t} must be between 0 and 1. Ignoring invalid value:`, e),
                    null) : i
            }
            op(e) {
                if (this.Wc) {
                    var t, i;
                    let s = this.Wc
                        , r = () => {
                            var t;
                            let i = !1 === e.sessionRecording ? void 0 : e.sessionRecording
                                , r = this.rp(null == (t = this.Nr.session_recording) ? void 0 : t.sampleRate, "session_recording.sampleRate")
                                , n = this.rp(null == i ? void 0 : i.sampleRate, "remote config sampleRate")
                                , o = null != r ? r : n;
                            X(o) && this.sp();
                            let a = null == i ? void 0 : i.minimumDurationMilliseconds;
                            s.register({
                                [sQ]: tk(tk({
                                    cache_timestamp: Date.now(),
                                    enabled: !!i
                                }, i), {}, {
                                    networkPayloadCapture: tk({
                                        capturePerformance: e.capturePerformance
                                    }, null == i ? void 0 : i.networkPayloadCapture),
                                    canvasRecording: {
                                        enabled: null == i ? void 0 : i.recordCanvas,
                                        fps: null == i ? void 0 : i.canvasFps,
                                        quality: null == i ? void 0 : i.canvasQuality
                                    },
                                    sampleRate: o,
                                    minimumDurationMilliseconds: Y(a) ? null : a,
                                    endpoint: null == i ? void 0 : i.endpoint,
                                    triggerMatchType: null == i ? void 0 : i.triggerMatchType,
                                    masking: null == i ? void 0 : i.masking,
                                    urlTriggers: null == i ? void 0 : i.urlTriggers,
                                    version: null == i ? void 0 : i.version,
                                    triggerGroups: null == i ? void 0 : i.triggerGroups
                                })
                            })
                        }
                        ;
                    r(),
                        null == (t = this.Zf) || t.call(this),
                        this.Zf = null == (i = this._instance.sessionManager) ? void 0 : i.onSessionId(r)
                }
            }
            onRemoteConfig(e) {
                let t = e.ok ? e.config : void 0;
                return t && "sessionRecording" in t ? !1 === t.sessionRecording ? (this.op(t),
                    void this.Yf()) : (this.op(t),
                        void this.startIfEnabledOrStop()) : ("awaiting_config" === this.Jf && (this.Jf = "missing_config",
                            this._instance.register_for_session({
                                [rr]: !0
                            }),
                            lN.warn("config refresh failed, recording will not start until page reload")),
                            void this.startIfEnabledOrStop())
            }
            log(e, t = "log") {
                var i;
                (null == (i = this.Qf) ? void 0 : i.log) ? this.Qf.log(e, t) : lN.warn("log called before recorder was ready")
            }
            get np() {
                var e, t;
                let i = null == (e = this._instance) || null == (e = e.persistence) ? void 0 : e.get_property(sQ);
                return (null == i || null == (t = i.scriptConfig) ? void 0 : t.script) || "lazy-recorder"
            }
            lp() {
                let e, t = this._instance.get_property(sQ);
                if (!t)
                    return !1;
                try {
                    e = "object" == typeof t ? t : JSON.parse(t)
                } catch (e) {
                    return lN.warn("persisted remote config for session recording is invalid and will be ignored", e),
                        !1
                }
                return !X(e.cache_timestamp) && 36e5 >= Date.now() - e.cache_timestamp
            }
            ep(e) {
                var t, i, s, r;
                if (!this.Kf && this.Xf && this._instance.sessionManager) {
                    if (!(null == (t = O.__PosthogExtensions__) ? void 0 : t.initSessionRecording))
                        return lN.warn("Called on script loaded before session recording is available. This can be caused by adblockers."),
                            void this._instance.register_for_session({
                                [rs]: !0
                            });
                    if (this.Qf || (this.Qf = null == (r = O.__PosthogExtensions__) ? void 0 : r.initSessionRecording(this._instance, this.Ke),
                        this.Qf._forceAllowLocalhostNetworkCapture = this._forceAllowLocalhostNetworkCapture),
                        !this.lp()) {
                        if ("missing_config" === this.Jf || "awaiting_config" === this.Jf)
                            return;
                        return this.Jf = "awaiting_config",
                            lN.info("persisted remote config is stale, requesting fresh config before starting"),
                            void new oO(this._instance).load()
                    }
                    this.Jf = lF,
                        null == (i = (s = this.Qf).setDocumentWasEverVisible) || i.call(s, this.Ke),
                        this.Qf.start(e)
                } else
                    this.Jf = lM
            }
            onRRwebEmit(e) {
                var t, i;
                null == (t = this.Qf) || null == (i = t.onRRwebEmit) || i.call(t, e)
            }
            overrideLinkedFlag() {
                var e, t;
                this.Qf || null == (t = this.Wc) || t.register({
                    $replay_override_linked_flag: !0
                }),
                    null == (e = this.Qf) || e.overrideLinkedFlag()
            }
            overrideSampling() {
                var e, t;
                this.Qf || null == (t = this.Wc) || t.register({
                    $replay_override_sampling: !0
                }),
                    null == (e = this.Qf) || e.overrideSampling()
            }
            overrideTrigger(e) {
                var t, i;
                this.Qf || null == (i = this.Wc) || i.register({
                    ["url" === e ? "$replay_override_url_trigger" : "$replay_override_event_trigger"]: !0
                }),
                    null == (t = this.Qf) || t.overrideTrigger(e)
            }
            get sdkDebugProperties() {
                var e, t;
                let i = {};
                for (let e of lL) {
                    let s = null == (t = this._instance.sessionPersistence) ? void 0 : t.get_property(e);
                    Y(s) || (i[e] = s)
                }
                return tk(tk({}, i), (null == (e = this.Qf) ? void 0 : e.sdkDebugProperties) || {
                    $recording_status: this.status
                })
            }
            tryAddCustomEvent(e, t) {
                var i;
                return !!(null == (i = this.Qf) ? void 0 : i.tryAddCustomEvent(e, t))
            }
            flushBeforeIdentityReset() {
                var e, t;
                null == (e = this.Qf) || null == (t = e.flushBeforeIdentityReset) || t.call(e)
            }
        }
        ,
        autocapture: class extends a4 {
            constructor(e) {
                super(new lS(e)),
                    this.instance = e
            }
        }
        ,
        historyAutocapture: class {
            constructor(e) {
                this.ap = !1,
                    this._instance = e,
                    this.up = this.cp()
            }
            initialize() {
                this.startIfEnabled()
            }
            get isEnabled() {
                let e = this.hp();
                return !!(e.path || e.search || this.dp(e))
            }
            startIfEnabled() {
                this.isEnabled && (sr.info("History API monitoring enabled, starting..."),
                    this.monitorHistoryChanges())
            }
            startIfEnabledOrStop() {
                this.stop(),
                    this.up = this.cp(),
                    this.startIfEnabled()
            }
            stop() {
                this.vp && this.vp(),
                    this.vp = void 0,
                    this.fp && this.fp(),
                    this.fp = void 0,
                    sr.info("History API monitoring stopped")
            }
            monitorHistoryChanges() {
                y && y.history && (this.pp("pushState"),
                    this.pp("replaceState"),
                    this.gp(),
                    this.dp() && this.mp())
            }
            pp(e) {
                var t;
                if (!y || (null == (t = y.history[e]) ? void 0 : t.__posthog_wrapped__))
                    return;
                let i = this;
                lP(y.history, e, t => function (s, r, n) {
                    var o;
                    i.yp(n) && i.bp(),
                        t.call(this, s, r, n),
                        i._p(e, !i.ap && "popstate" !== (null == y || null == (o = y.event) ? void 0 : o.type))
                }
                )
            }
            cp() {
                let e = null == y ? void 0 : y.location;
                if (null == e ? void 0 : e.pathname)
                    return {
                        pathname: e.pathname,
                        search: e.search,
                        hash: e.hash
                    }
            }
            hp() {
                let e = this._instance.config.capture_pageview;
                return "history_change" === e ? {
                    path: !0
                } : G(e) ? e : {}
            }
            dp(e = this.hp()) {
                return !!e.hash && !this._instance.config.disable_capture_url_hashes
            }
            wp(e) {
                let t = this.hp()
                    , i = this.up;
                return !(!i || !(t.path && e.pathname !== i.pathname || t.search && e.search !== i.search || this.dp(t) && e.hash !== i.hash))
            }
            _p(e, t = !1) {
                try {
                    t || this.bp();
                    let i = this.cp();
                    if (!i)
                        return;
                    if (this.wp(i)) {
                        let i = () => this._instance.capture(rv, {
                            navigation_type: e
                        });
                        t ? (this.kp = i,
                            Promise.resolve().then(() => this.bp())) : i()
                    }
                    this.up = i
                } catch (t) {
                    sr.error(`Error capturing ${e} pageview`, t)
                }
            }
            yp(e) {
                var t, i;
                return !(X(e) || !y) && (null == (t = nJ(String(e))) ? void 0 : t.href) !== (null == (i = y.location) ? void 0 : i.href)
            }
            bp() {
                let e = this.kp;
                if (e) {
                    this.kp = void 0,
                        this.ap = !0;
                    try {
                        e()
                    } catch (e) {
                        sr.error("Error capturing deferred pageview", e)
                    } finally {
                        this.ap = !1
                    }
                    this.up = this.cp()
                }
            }
            gp() {
                if (this.vp)
                    return;
                let e = () => {
                    this._p("popstate")
                }
                    ;
                rP(y, "popstate", e),
                    this.vp = () => {
                        y && y.removeEventListener("popstate", e)
                    }
            }
            mp() {
                if (this.fp)
                    return;
                let e = () => {
                    this._p("hashchange")
                }
                    ;
                rP(y, "hashchange", e),
                    this.fp = () => {
                        y && y.removeEventListener("hashchange", e)
                    }
            }
        }
        ,
        heatmaps: class {
            get Nr() {
                return this.instance.config
            }
            constructor(e) {
                var t;
                this.Sp = !1,
                    this.Ca = !1,
                    this.xp = null,
                    this.instance = e,
                    this.Sp = !!(null == (t = this.instance.persistence) ? void 0 : t.props[sH]),
                    this.rageclicks = new aQ(e.config.rageclick)
            }
            initialize() {
                this.startIfEnabled()
            }
            get flushIntervalMilliseconds() {
                let e = 5e3;
                return G(this.Nr.capture_heatmaps) && this.Nr.capture_heatmaps.flush_interval_milliseconds && (e = this.Nr.capture_heatmaps.flush_interval_milliseconds),
                    e
            }
            get isEnabled() {
                return X(this.Nr.capture_heatmaps) ? X(this.Nr.enable_heatmaps) ? this.Sp : this.Nr.enable_heatmaps : !1 !== this.Nr.capture_heatmaps
            }
            startIfEnabled() {
                if (this.isEnabled)
                    this.Ca || (lD.info("starting..."),
                        this.$p(),
                        this.ln());
                else {
                    var e;
                    clearInterval(null != (e = this.xp) ? e : void 0),
                        this.Cp(),
                        this.getAndClearBuffer()
                }
            }
            onRemoteConfig(e) {
                if (!e.ok)
                    return;
                let t = e.config;
                if (!("heatmaps" in t))
                    return;
                let i = !!t.heatmaps;
                this.instance.persistence && this.instance.persistence.register({
                    [sH]: i
                }),
                    this.Sp = i,
                    this.startIfEnabled()
            }
            getAndClearBuffer() {
                let e = this.Rt;
                return this.Rt = void 0,
                    e
            }
            Tp(e) {
                lz(e.originalEvent) && this.Fr(e.originalEvent, "deadclick")
            }
            ln() {
                this.xp && clearInterval(this.xp),
                    this.xp = "visible" === (null == E ? void 0 : E.visibilityState) ? setInterval(this.Ac.bind(this), this.flushIntervalMilliseconds) : null
            }
            $p() {
                y && E && (this.Ip = this.Ac.bind(this),
                    rP(y, rg, this.Ip),
                    this.Mp = e => this.Fr(e || (null == y ? void 0 : y.event)),
                    rP(E, "click", this.Mp, {
                        capture: !0
                    }),
                    this.Ep = e => this.Ap(e || (null == y ? void 0 : y.event)),
                    rP(E, "mousemove", this.Ep, {
                        capture: !0
                    }),
                    this.Rp = new nL(this.instance, nF, this.Tp.bind(this)),
                    this.Rp.startIfEnabledOrStop(),
                    this.Pp = this.ln.bind(this),
                    rP(E, sk, this.Pp),
                    this.Ca = !0)
            }
            Cp() {
                var e;
                y && E && (this.Ip && y.removeEventListener(rg, this.Ip),
                    this.Mp && E.removeEventListener("click", this.Mp, {
                        capture: !0
                    }),
                    this.Ep && E.removeEventListener("mousemove", this.Ep, {
                        capture: !0
                    }),
                    this.Pp && E.removeEventListener(sk, this.Pp),
                    clearTimeout(this.Op),
                    null == (e = this.Rp) || e.stop(),
                    this.Ca = !1)
            }
            Fp(e, t) {
                let i = this.instance.scrollManager.scrollY()
                    , s = this.instance.scrollManager.scrollX()
                    , r = this.instance.scrollManager.scrollElement()
                    , n = function (e, t, i) {
                        let s = e;
                        for (; s && r4(s) && !r6(s, "body");) {
                            let e;
                            if (s === i)
                                break;
                            try {
                                var r, n, o;
                                e = null == (r = null != (n = null == (o = s.ownerDocument) ? void 0 : o.defaultView) ? n : y) ? void 0 : r.getComputedStyle(s).position
                            } catch (e) {
                                break
                            }
                            if (L(t, e))
                                return !0;
                            s = nl(s)
                        }
                        return !1
                    }(nr(e), ["fixed", "sticky"], r);
                return {
                    x: e.clientX + (n ? 0 : s),
                    y: e.clientY + (n ? 0 : i),
                    target_fixed: n,
                    type: t
                }
            }
            Fr(e, t = "click") {
                var i;
                if (r5(e.target) || !lz(e))
                    return;
                let s = this.Fp(e, t);
                (null == (i = this.rageclicks) ? void 0 : i.isRageClick(e.clientX, e.clientY, (new Date).getTime())) && nb(nr(e), this.instance.config.rageclick) && this.So(tk(tk({}, s), {}, {
                    type: "rageclick"
                })),
                    this.So(s)
            }
            Ap(e) {
                !r5(e.target) && lz(e) && (clearTimeout(this.Op),
                    this.Op = setTimeout(() => {
                        this.So(this.Fp(e, "mousemove"))
                    }
                        , 500))
            }
            So(e) {
                if (!y)
                    return;
                let t = this.Nr.disable_capture_url_hashes ? tm(y.location.href) : y.location.href
                    , i = this.Nr.custom_personal_data_properties
                    , s = n1(t, this.Nr.mask_personal_data_properties ? [...n3, ...i || []] : [], n4);
                this.Rt = this.Rt || {},
                    this.Rt[s] || (this.Rt[s] = []),
                    this.Rt[s].push(e)
            }
            Ac() {
                this.Rt && !V(this.Rt) && this.instance.capture("$$heatmap", {
                    $heatmap_data: this.getAndClearBuffer()
                })
            }
        }
        ,
        deadClicksAutocapture: nL,
        webVitalsAutocapture: class {
            constructor(e) {
                var t;
                this._instance = e,
                    this.Sp = !1,
                    this.Ca = !1,
                    this.Rt = {
                        navigationKey: void 0,
                        url: void 0,
                        metrics: [],
                        firstMetricTimestamp: void 0
                    },
                    this.Dp = (e = !1) => {
                        clearTimeout(this.Lp),
                            this.Lp = void 0,
                            0 !== this.Rt.metrics.length && (this._instance.capture("$web_vitals", tk({
                                $current_url: this.Rt.url
                            }, this.Rt.metrics.reduce((e, t) => tk(tk({}, e), {}, {
                                [`$web_vitals_${t.name}_event`]: tk({}, t),
                                [`$web_vitals_${t.name}_value`]: t.value
                            }), {})), e ? {
                                transport: "sendBeacon",
                                send_instantly: !0
                            } : void 0),
                                this.Rt = {
                                    navigationKey: void 0,
                                    url: void 0,
                                    metrics: [],
                                    firstMetricTimestamp: void 0
                                })
                    }
                    ,
                    this.Np = e => {
                        var t;
                        if (this.Rt = this.Rt || {
                            navigationKey: void 0,
                            url: void 0,
                            metrics: [],
                            firstMetricTimestamp: void 0
                        },
                            X(null == e ? void 0 : e.name) || X(null == e ? void 0 : e.value))
                            return void lO.error("Invalid metric received", e);
                        let i = "string" == typeof e.navigationURL ? e.navigationURL : void 0
                            , s = this.jp(i);
                        if (Y(s))
                            return;
                        let r = Z(e.navigationId) || "string" == typeof e.navigationId ? `navigation:${e.navigationId}` : `url:${s}`;
                        if (this.qp && e.value >= this.qp)
                            return void lO.error("Ignoring metric with value >= " + this.qp, e);
                        this.Rt.navigationKey !== r && (this.Dp(),
                            this.Lp = setTimeout(this.Dp, this.flushToCaptureTimeoutMs)),
                            Y(this.Rt.navigationKey) && (this.Rt.navigationKey = r,
                                this.Rt.url = s),
                            this.Rt.firstMetricTimestamp = Y(this.Rt.firstMetricTimestamp) ? Date.now() : this.Rt.firstMetricTimestamp;
                        let n = null == (t = this._instance.sessionManager) ? void 0 : t.checkAndGetSessionAndWindowId(!0)
                            , o = tk(tk(tk({}, e), i ? {
                                navigationURL: s
                            } : {}), {}, {
                                $current_url: s,
                                timestamp: Date.now()
                            });
                        if (delete o.entries,
                            G(e.attribution) && this.attributionMetrics.indexOf(e.name) > -1) {
                            let t = {};
                            for (let i of lA) {
                                let s = "url" === i && "string" == typeof e.attribution[i] ? this.jp(e.attribution[i]) : e.attribution[i];
                                Y(s) || (t[i] = s)
                            }
                            o.attribution = t
                        } else
                            delete o.attribution;
                        Y(n) || (o.$session_id = n.sessionId,
                            o.$window_id = n.windowId),
                            this.Rt.metrics.push(o),
                            this.Rt.metrics.length === this.allowedMetrics.length && this.Dp()
                    }
                    ,
                    this.Bp = () => {
                        if (this.Ca)
                            return;
                        let e, t, i, s, r = !1, n = O.__PosthogExtensions__, o = null == n ? void 0 : n.postHogWebVitalsCallbacksByFlavor, a = (null == o ? void 0 : o[this.zp]) || ("web-vitals" === this.zp && Y(o) ? null == n ? void 0 : n.postHogWebVitalsCallbacks : void 0);
                        if (!Y(a)) {
                            let n = a.withoutAttribution
                                , o = this.attributionMetrics;
                            r = !Y(n),
                                e = o.indexOf("LCP") > -1 ? a.onLCP : (null == n ? void 0 : n.onLCP) || a.onLCP,
                                t = o.indexOf("CLS") > -1 ? a.onCLS : (null == n ? void 0 : n.onCLS) || a.onCLS,
                                i = o.indexOf("FCP") > -1 ? a.onFCP : (null == n ? void 0 : n.onFCP) || a.onFCP,
                                s = o.indexOf("INP") > -1 ? a.onINP : (null == n ? void 0 : n.onINP) || a.onINP
                        }
                        if (!(e && t && i && s))
                            return void lO.error("web vitals callbacks not loaded - not starting");
                        let l = {
                            reportSoftNavs: this.useSoftNavs
                        }
                            , u = r && this.attributionMetrics.indexOf("INP") > -1 ? tk(tk({}, l), {}, {
                                includeProcessedEventEntries: !1
                            }) : l;
                        this.allowedMetrics.indexOf("LCP") > -1 && e(this.Np.bind(this), l),
                            this.allowedMetrics.indexOf("CLS") > -1 && t(this.Np.bind(this), l),
                            this.allowedMetrics.indexOf("FCP") > -1 && i(this.Np.bind(this), l),
                            this.allowedMetrics.indexOf("INP") > -1 && s(this.Np.bind(this), u);
                        let h = null == y ? void 0 : y.document;
                        rP(h, sk, () => {
                            "hidden" === (null == h ? void 0 : h.visibilityState) && this.Dp(!0)
                        }
                        ),
                            rP(y, "pagehide", () => this.Dp(!0)),
                            this.Ca = !0
                    }
                    ,
                    this.Sp = !!(null == (t = this._instance.persistence) ? void 0 : t.props[sG]),
                    this.startIfEnabled()
            }
            get Hp() {
                return this._instance.config.capture_performance
            }
            get allowedMetrics() {
                var e, t;
                let i = G(this.Hp) ? null == (e = this.Hp) ? void 0 : e.web_vitals_allowed_metrics : void 0;
                return X(i) ? (null == (t = this._instance.persistence) ? void 0 : t.props.$web_vitals_allowed_metrics) || lC : i
            }
            get flushToCaptureTimeoutMs() {
                return (G(this.Hp) ? this.Hp.web_vitals_delayed_flush_ms : void 0) || 5e3
            }
            get attributionMetrics() {
                let e = G(this.Hp) ? this.Hp.web_vitals_attribution : void 0;
                return et(e) ? e ? lC : [] : q(e) ? e : lI
            }
            get useAttribution() {
                return this.attributionMetrics.length > 0
            }
            get useSoftNavs() {
                let e = G(this.Hp) ? this.Hp.__preview_web_vitals_soft_navs : void 0;
                return null != e && e
            }
            get qp() {
                let e = G(this.Hp) && Z(this.Hp.__web_vitals_max_value) ? this.Hp.__web_vitals_max_value : 9e5;
                return e > 0 && 6e4 >= e ? 9e5 : e
            }
            get isEnabled() {
                let e = null == x ? void 0 : x.protocol;
                if ("http:" !== e && "https:" !== e)
                    return lO.info("Web Vitals are disabled on non-http/https protocols"),
                        !1;
                let t = G(this.Hp) ? this.Hp.web_vitals : et(this.Hp) ? this.Hp : void 0;
                return et(t) ? t : this.Sp
            }
            startIfEnabled() {
                this.isEnabled && !this.Ca && (lO.info("enabled, starting..."),
                    this.Ga(this.Bp))
            }
            onRemoteConfig(e) {
                if (!e.ok)
                    return;
                let t = e.config;
                if (!("capturePerformance" in t))
                    return;
                let i = G(t.capturePerformance) && !!t.capturePerformance.web_vitals
                    , s = G(t.capturePerformance) ? t.capturePerformance.web_vitals_allowed_metrics : void 0;
                this._instance.persistence && (this._instance.persistence.register({
                    [sG]: i
                }),
                    this._instance.persistence.register({
                        [sK]: s
                    })),
                    this.Sp = i,
                    this.startIfEnabled()
            }
            get zp() {
                return this.useSoftNavs ? this.useAttribution ? "web-vitals-with-attribution-soft-navs" : "web-vitals-soft-navs" : this.useAttribution ? "web-vitals-with-attribution" : "web-vitals"
            }
            Ga(e) {
                var t;
                let i = O.__PosthogExtensions__
                    , s = this.zp
                    , r = null == i ? void 0 : i.postHogWebVitalsCallbacksByFlavor;
                (null == r ? void 0 : r[s]) || "web-vitals" === s && Y(r) && (null == i ? void 0 : i.postHogWebVitalsCallbacks) ? e() : null == i || null == (t = i.loadExternalDependency) || t.call(i, this._instance, s, t => {
                    t ? lO.error("failed to load script", t) : e()
                }
                )
            }
            jp(e) {
                let t = e || (null == y ? void 0 : y.location.href);
                if (!t)
                    return void lO.error("Could not determine current URL");
                let i = this._instance.config.disable_capture_url_hashes ? tm(t) : t
                    , s = this._instance.config.custom_personal_data_properties;
                return n1(i, this._instance.config.mask_personal_data_properties ? [...n3, ...s || []] : [], n4)
            }
        }
        ,
        exceptionObserver: class {
            constructor(e) {
                var t;
                this.Bp = () => {
                    var e;
                    if (!y || !this.isEnabled || !(null == (e = O.__PosthogExtensions__) ? void 0 : e.errorWrappingFunctions))
                        return;
                    let t = O.__PosthogExtensions__.errorWrappingFunctions.wrapOnError
                        , i = O.__PosthogExtensions__.errorWrappingFunctions.wrapUnhandledRejection
                        , s = O.__PosthogExtensions__.errorWrappingFunctions.wrapConsoleError;
                    try {
                        !this.Up && this.Nr.capture_unhandled_errors && (this.Up = t(this.captureException.bind(this))),
                            !this.Wp && this.Nr.capture_unhandled_rejections && (this.Wp = i(this.captureException.bind(this))),
                            !this.Vp && this.Nr.capture_console_errors && (this.Vp = s(this.captureException.bind(this)))
                    } catch (e) {
                        lk.error("failed to start", e),
                            this.Gp()
                    }
                }
                    ,
                    this._instance = e,
                    this.Qp = !!(null == (t = this._instance.persistence) ? void 0 : t.props[sB]),
                    this.kt = new e_(tk(tk({}, function (e = {}) {
                        var t, i, s, r;
                        return {
                            refillRate: null != (t = null != (i = e.exceptionRateLimiterRefillRate) ? i : e.__exceptionRateLimiterRefillRate) ? t : 1,
                            bucketSize: null != (s = null != (r = e.exceptionRateLimiterBucketSize) ? r : e.__exceptionRateLimiterBucketSize) ? s : 10
                        }
                    }(this._instance.config.error_tracking)), {}, {
                        refillInterval: 1e4,
                        R: lk
                    })),
                    this.Nr = this.Jp(),
                    this.startIfEnabledOrStop()
            }
            Jp() {
                let e = this._instance.config.capture_exceptions
                    , t = {
                        capture_unhandled_errors: !1,
                        capture_unhandled_rejections: !1,
                        capture_console_errors: !1
                    };
                return G(e) ? t = tk(tk({}, t), e) : (Y(e) ? this.Qp : e) && (t = tk(tk({}, t), {}, {
                    capture_unhandled_errors: !0,
                    capture_unhandled_rejections: !0
                })),
                    t
            }
            get isEnabled() {
                return this.Nr.capture_console_errors || this.Nr.capture_unhandled_errors || this.Nr.capture_unhandled_rejections
            }
            startIfEnabledOrStop() {
                this.isEnabled ? (lk.info("enabled"),
                    this.Gp(),
                    this.Ga(this.Bp)) : this.Gp()
            }
            Ga(e) {
                var t, i, s;
                (null == (t = O.__PosthogExtensions__) ? void 0 : t.errorWrappingFunctions) ? e() : null == (i = O.__PosthogExtensions__) || null == (s = i.loadExternalDependency) || s.call(i, this._instance, "exception-autocapture", t => {
                    if (t)
                        return lk.error("failed to load script", t);
                    e()
                }
                )
            }
            Gp() {
                var e, t, i;
                null == (e = this.Up) || e.call(this),
                    this.Up = void 0,
                    null == (t = this.Wp) || t.call(this),
                    this.Wp = void 0,
                    null == (i = this.Vp) || i.call(this),
                    this.Vp = void 0
            }
            onRemoteConfig(e) {
                if (!e.ok)
                    return;
                let t = e.config;
                "autocaptureExceptions" in t && (this.Qp = !!t.autocaptureExceptions,
                    this._instance.persistence && this._instance.persistence.register({
                        [sB]: this.Qp
                    }),
                    this.Nr = this.Jp(),
                    this.startIfEnabledOrStop())
            }
            onConfigChange() {
                this.Nr = this.Jp()
            }
            captureException(e) {
                try {
                    var t, i, s;
                    let r = null != (t = null == e || null == (i = e.$exception_list) || null == (i = i[0]) ? void 0 : i.type) ? t : "Exception";
                    if (this.kt.consumeRateLimit(r))
                        return void lk.info("Skipping exception capture because of client rate limiting.", {
                            exception: r
                        });
                    null == (s = this._instance.exceptions) || s.sendExceptionEvent(e)
                } catch (e) { }
            }
        }
        ,
        exceptions: class {
            constructor(e) {
                var t, i;
                this.Zp = [],
                    this.Kp = new tT([new tB, new tZ, new tW, new tq, new tQ, new tK, new tV, new tX], function (e, ...t) {
                        return (i, s = 0) => {
                            let r = []
                                , n = i.split("\n")
                                , o = Math.min(n.length, s + 1e3)
                                , a = [];
                            for (let i = s; o > i; i++) {
                                let s = n[i];
                                if (s.length > 1024)
                                    continue;
                                let o = tz.test(s) ? s.replace(tz, "$1") : s;
                                if (!o.match(/\S*Error: /)) {
                                    for (let i of t) {
                                        let t = i(o, e);
                                        if (t) {
                                            r.push(t);
                                            let e = function (e) {
                                                for (let t = 1; 10 >= t; t++) {
                                                    let i = e.length - 2 * t;
                                                    if (0 > i)
                                                        break;
                                                    let s = !0;
                                                    for (let r = 0; t > r; r++)
                                                        if (!tj(e[i + r], e[i + t + r])) {
                                                            s = !1;
                                                            break
                                                        }
                                                    if (s) {
                                                        for (let s = 0; t > s; s++)
                                                            e[i + s] = e[i + t + s];
                                                        return e.length = i + t,
                                                        {
                                                            start: i,
                                                            length: t
                                                        }
                                                    }
                                                }
                                            }(r);
                                            if (e) {
                                                for (let t = a.length - 1; t >= 0; t--) {
                                                    let i = a[t];
                                                    if (e.start >= i.start + i.length)
                                                        break;
                                                    a.pop()
                                                }
                                                a.push(e)
                                            }
                                            break
                                        }
                                    }
                                    if (function (e, t) {
                                        let i = t[0]
                                            , s = e.length - (i ? tU(e, i) : 0);
                                        for (let i of t)
                                            s -= tH(e, i);
                                        return s
                                    }(r, a) >= 50)
                                        break
                                }
                            }
                            let l = [...a].sort((e, t) => t.start - e.start)
                                , u = l[l.length - 1];
                            if (u) {
                                let e = tU(r, u);
                                for (let t of (r.splice(u.start - e, e),
                                    l))
                                    t.start -= e
                            }
                            for (let e of l)
                                !function (e, t) {
                                    let i = t.start + t.length
                                        , s = tH(e, t);
                                    s && e.splice(i + s === e.length ? i : t.start, s)
                                }(r, e);
                            return a.some(e => 0 === e.start && r.length === e.length) && function (e) {
                                let t = e.map(e => `${e.function}|${e.filename}|${e.lineno}|${e.colno}|${e.module}`)
                                    , i = 0;
                                for (let e = 1; t.length > e; e++)
                                    (function (e, t, i) {
                                        for (let s = 0; e.length > s; s++) {
                                            let r = e[(t + s) % e.length]
                                                , n = e[(i + s) % e.length];
                                            if (r !== n)
                                                return n > r
                                        }
                                        return !1
                                    }
                                    )(t, e, i) && (i = e);
                                e.push(...e.splice(0, i))
                            }(r),
                                function (e) {
                                    if (!e.length)
                                        return [];
                                    let t = Array.from(e);
                                    return t.reverse(),
                                        t.slice(0, 50).map(e => tk(tk({}, e), {}, {
                                            filename: e.filename || (t[t.length - 1] || {}).filename,
                                            function: e.function || "?"
                                        }))
                                }(r)
                        }
                    }("web:javascript", tF, tD)),
                    this._instance = e,
                    this.Zp = null != (t = null == (i = this._instance.persistence) ? void 0 : i.get_property("$error_tracking_suppression_rules")) ? t : [],
                    this.Yp = t5(this.Xp()),
                    this.tg = new t4(this.Yp)
            }
            onConfigChange() {
                this.Yp = t5(this.Xp()),
                    this.tg.setConfig(this.Yp)
            }
            onRemoteConfig(e) {
                var t, i, s;
                if (!e.ok)
                    return;
                let r = e.config;
                if (!("errorTracking" in r))
                    return;
                let n = null != (t = null == (i = r.errorTracking) ? void 0 : i.suppressionRules) ? t : []
                    , o = null == (s = r.errorTracking) ? void 0 : s.captureExtensionExceptions;
                this.Zp = n,
                    this._instance.persistence && this._instance.persistence.register({
                        [sq]: this.Zp,
                        [sW]: o
                    })
            }
            get eg() {
                var e;
                let t = !!this._instance.get_property(sW)
                    , i = this._instance.config.error_tracking.captureExtensionExceptions;
                return null != (e = null != i ? i : t) && e
            }
            buildProperties(e, t) {
                return this.Kp.buildFromUnknown(e, {
                    syntheticException: null == t ? void 0 : t.syntheticException,
                    mechanism: {
                        handled: null == t ? void 0 : t.handled
                    }
                })
            }
            addExceptionStep(e, t) {
                if (this.Yp.enabled)
                    try {
                        if (!J(e) || 0 === e.trim().length)
                            return void uo.warn("Ignoring exception step because message must be a non-empty string");
                        let { sanitizedProperties: i, droppedKeys: s } = function (e) {
                            if (!e)
                                return {
                                    sanitizedProperties: {},
                                    droppedKeys: []
                                };
                            let t = [];
                            return {
                                sanitizedProperties: Object.keys(e).reduce((i, s) => (t2.has(s) ? t.push(s) : i[s] = e[s],
                                    i), {}),
                                droppedKeys: t
                            }
                        }(this.ig(t));
                        s.length > 0 && uo.warn("Ignoring reserved exception step fields", {
                            droppedKeys: s
                        }),
                            this.tg.add(tk({
                                [t0]: e,
                                [t1]: (new Date).toISOString()
                            }, i))
                    } catch (e) {
                        uo.error("Failed to add exception step. Ignoring breadcrumb.", e)
                    }
            }
            sendExceptionEvent(e) {
                try {
                    let t = e.$exception_list;
                    if (this.ng(t)) {
                        if (this.sg(t))
                            return this.rg("Exception dropped: matched a suppression rule"),
                                void uo.info("Skipping exception capture because a suppression rule matched");
                        if (!this.eg && this.og(t))
                            return this.rg("Exception dropped: thrown by a browser extension"),
                                void uo.info("Skipping exception capture because it was thrown by an extension");
                        if (!this.eg && this.lg(t))
                            return this.rg("Exception dropped: thrown by an injected browser script"),
                                void uo.info("Skipping exception capture because it was thrown by an injected browser script");
                        if (!this._instance.config.error_tracking.__capturePostHogExceptions && this.ag(t))
                            return this.rg("Exception dropped: thrown by the PostHog SDK"),
                                void uo.info("Skipping exception capture because it was thrown by the PostHog SDK")
                    }
                    let i = this.Yp.enabled && X(e.$exception_steps) ? this.ug(e) : e
                        , s = function () {
                            if ("u" > typeof m.default) {
                                var e;
                                let t = null == (e = m.default.env.POSTHOG_RELEASE_ID) ? void 0 : e.trim();
                                if (t)
                                    return t
                            }
                            let t = globalThis._posthogReleaseId;
                            return "string" == typeof t && t.length > 0 ? t : void 0
                        }();
                    s && (i.$release_id = s);
                    try {
                        let e = this._instance.capture("$exception", i, {
                            _noTruncate: !0,
                            _batchKey: "exceptionEvent",
                            Fd: !0
                        });
                        return e && this.tg.clear(),
                            e
                    } catch (e) {
                        return un(e) || uo.error("Failed to capture exception event. Dropping this exception.", e),
                            void this.tg.clear()
                    }
                } catch (e) {
                    return void (un(e) || uo.error("Failed to process exception event. Ignoring this exception.", e))
                }
            }
            ug(e) {
                try {
                    let t = this.tg.getAttachable();
                    return 0 === t.length ? e : tk(tk({}, e), {}, {
                        $exception_steps: t
                    })
                } catch (t) {
                    return uo.error("Failed to read buffered exception steps. Capturing exception without steps.", t),
                        e
                }
            }
            rg(e) {
                this.Yp.enabled && this.tg.add({
                    [t0]: e,
                    [t1]: (new Date).toISOString()
                })
            }
            ig(e) {
                return G(e) ? tk({}, e) : {}
            }
            Xp() {
                var e, t;
                return null != (e = null == (t = this._instance.config.error_tracking) ? void 0 : t.exception_steps) ? e : {}
            }
            sg(e) {
                if (0 === e.length)
                    return !1;
                try {
                    let t = e.reduce((e, { type: t, value: i }) => (J(t) && t.length > 0 && e.$exception_types.push(t),
                        J(i) && i.length > 0 && e.$exception_values.push(i),
                        e), {
                        $exception_types: [],
                        $exception_values: []
                    });
                    return this.Zp.some(e => {
                        let i = e.values.map(e => {
                            let i = aN[e.operator]
                                , s = t[e.key];
                            if (!i || !s)
                                return !1;
                            let r = q(e.value) ? e.value : [e.value];
                            return r.length > 0 && i(r, s)
                        }
                        );
                        return "OR" === e.type ? i.some(Boolean) : i.every(Boolean)
                    }
                    )
                } catch (e) {
                    return uo.warn("Failed to evaluate suppression rules. Capturing the exception.", e),
                        !1
                }
            }
            og(e) {
                let t = e.flatMap(e => {
                    var t, i;
                    return null != (t = null == (i = e.stacktrace) ? void 0 : i.frames) ? t : []
                }
                )
                    , i = t.filter(({ filename: e }) => !!e && uu.some(t => e.startsWith(t)));
                return 0 !== i.length && (!i.every(({ filename: e }) => !!e && e.startsWith(ua)) || e.some(({ type: e, value: t }) => "NoResponse" === e || J(t) && ul.some(({ value: e, exact: i }) => i ? t === e : t.includes(e))) && !t.some(({ in_app: e, filename: t }) => e && !(null == t ? void 0 : t.startsWith(ua))))
            }
            lg(e) {
                return e.some(({ value: e }) => J(e) && uh.some(t => e.includes(t)))
            }
            ag(e) {
                if (e.length > 0) {
                    var t, i, s, r;
                    let n = null != (t = null == (i = e[0].stacktrace) ? void 0 : i.frames) ? t : []
                        , o = n[n.length - 1];
                    return null != (s = null == o || null == (r = o.filename) ? void 0 : r.includes("posthog.com/static")) && s
                }
                return !1
            }
            ng(e) {
                return !X(e) && q(e)
            }
        }
        ,
        productTours: class {
            get Wc() {
                return this._instance.persistence
            }
            constructor(e) {
                this.cg = null,
                    this.hg = null,
                    this._instance = e
            }
            initialize() {
                this.loadIfEnabled()
            }
            onRemoteConfig(e) {
                if (!e.ok)
                    return;
                let t = e.config;
                if ("productTours" in t) {
                    var i, s;
                    if (this.Wc && this.Wc.register({
                        [sY]: !!t.productTours
                    }),
                        !lU(this._instance))
                        return !this.cg && X(null == (i = this.Wc) ? void 0 : i.props.ph_product_tours) || lj.info("product tours disabled; stopping and clearing cached tours"),
                            null == (s = this.cg) || s.stop(),
                            this.cg = null,
                            void this.clearCache();
                    this.loadIfEnabled()
                }
            }
            loadIfEnabled() {
                !this.cg && lU(this._instance) && this.Ga(() => this.dg())
            }
            Ga(e) {
                var t, i, s;
                (null == (t = O.__PosthogExtensions__) ? void 0 : t.generateProductTours) ? e() : null == (i = O.__PosthogExtensions__) || null == (s = i.loadExternalDependency) || s.call(i, this._instance, "product-tours", t => {
                    t ? lj.error("Could not load product tours script", t) : e()
                }
                )
            }
            dg() {
                var e;
                !this.cg && (null == (e = O.__PosthogExtensions__) ? void 0 : e.generateProductTours) && (this.cg = O.__PosthogExtensions__.generateProductTours(this._instance, !0))
            }
            getProductTours(e, t = !1) {
                if (q(this.hg) && !t)
                    return void e(this.hg, {
                        isLoaded: !0
                    });
                let i = this.Wc;
                if (i) {
                    let s = i.props[s1];
                    if (q(s) && !t)
                        return this.hg = s,
                            void e(s, {
                                isLoaded: !0
                            })
                }
                this._instance._send_request({
                    url: this._instance.requestRouter.endpointFor("api", `/api/product_tours/?token=${this._instance.config.token}`),
                    method: "GET",
                    timestampMode: "query",
                    callback: t => {
                        if (!lU(this._instance))
                            return void e([], {
                                isLoaded: !0
                            });
                        let s = t.statusCode;
                        if (200 !== s || !t.json) {
                            let i = `Product Tours API could not be loaded, status: ${s}`;
                            return 0 === s ? t.error || lj.warn(i) : lj.error(i),
                                void e([], {
                                    isLoaded: !1,
                                    error: i
                                })
                        }
                        let r = q(t.json.product_tours) ? t.json.product_tours : [];
                        this.hg = r,
                            i && i.register({
                                [s1]: r
                            }),
                            e(r, {
                                isLoaded: !0
                            })
                    }
                })
            }
            getActiveProductTours(e) {
                X(this.cg) ? e([], {
                    isLoaded: !1,
                    error: "Product tours not loaded"
                }) : this.cg.getActiveProductTours(e)
            }
            showProductTour(e) {
                var t;
                null == (t = this.cg) || t.showTourById(e)
            }
            previewTour(e) {
                this.cg ? this.cg.previewTour(e) : this.Ga(() => {
                    var t;
                    this.dg(),
                        null == (t = this.cg) || t.previewTour(e)
                }
                )
            }
            dismissProductTour() {
                var e;
                null == (e = this.cg) || e.dismissTour("user_clicked_skip")
            }
            nextStep() {
                var e;
                null == (e = this.cg) || e.nextStep()
            }
            previousStep() {
                var e;
                null == (e = this.cg) || e.previousStep()
            }
            clearCache() {
                var e;
                this.hg = null,
                    null == (e = this.Wc) || e.unregister("ph_product_tours")
            }
            resetTour(e) {
                var t;
                null == (t = this.cg) || t.resetTour(e)
            }
            resetAllTours() {
                var e;
                null == (e = this.cg) || e.resetAllTours()
            }
            cancelPendingTour(e) {
                var t;
                null == (t = this.cg) || t.cancelPendingTour(e)
            }
        }
        ,
        siteApps: class {
            constructor(e) {
                this._instance = e,
                    this.vg = 0,
                    this.fg = [],
                    this.apps = {}
            }
            get isEnabled() {
                return !!this._instance.config.opt_in_site_apps
            }
            pg(e, t) {
                if (!t)
                    return;
                let i = this.globalsForEvent(t);
                this.fg.push(i),
                    this.fg.length > 1e3 && (this.fg = this.fg.slice(10))
            }
            get siteAppLoaders() {
                var e;
                return null == (e = O._POSTHOG_REMOTE_CONFIG) || null == (e = e[this._instance.config.token]) ? void 0 : e.siteApps
            }
            initialize() {
                if (this.isEnabled) {
                    let e = this._instance._addCaptureHook(this.pg.bind(this));
                    this.gg = () => {
                        e(),
                            this.fg = [],
                            this.gg = void 0
                    }
                }
            }
            globalsForEvent(e) {
                var t, i, s, r, n, o, a;
                if (!e)
                    throw Error("Event payload is required");
                let l = {}
                    , u = this._instance.get_property("$groups") || [];
                for (let [e, t] of Object.entries(this._instance.get_property("$stored_group_properties") || {}))
                    l[e] = {
                        id: u[e],
                        type: e,
                        properties: t
                    };
                let { $set_once: h, $set: c } = e;
                return {
                    event: tk(tk({}, il(e, lH)), {}, {
                        properties: tk(tk(tk({}, e.properties), c ? {
                            $set: tk(tk({}, null != (t = null == (i = e.properties) ? void 0 : i.$set) ? t : {}), c)
                        } : {}), h ? {
                            $set_once: tk(tk({}, null != (s = null == (r = e.properties) ? void 0 : r.$set_once) ? s : {}), h)
                        } : {}),
                        elements_chain: null != (n = null == (o = e.properties) ? void 0 : o.$elements_chain) ? n : "",
                        distinct_id: null == (a = e.properties) ? void 0 : a.distinct_id
                    }),
                    person: {
                        properties: this._instance.get_property("$stored_person_properties")
                    },
                    groups: l
                }
            }
            mg(e) {
                var t;
                let i = null == (t = e.tagName) ? void 0 : t.toLowerCase();
                return "style" === i && this._instance.config.prepare_external_dependency_stylesheet ? this._instance.config.prepare_external_dependency_stylesheet(e) || (lB.error("prepare_external_dependency_stylesheet returned null"),
                    null) : "script" === i && this._instance.config.prepare_external_dependency_script ? this._instance.config.prepare_external_dependency_script(e) || (lB.error("prepare_external_dependency_script returned null"),
                        null) : e
            }
            yg() {
                var e, t, i, s, r, n, o, a;
                if (!this._instance.config.prepare_external_dependency_stylesheet && !this._instance.config.prepare_external_dependency_script)
                    return () => { }
                        ;
                let l = null == E ? void 0 : E.defaultView
                    , u = null == l || null == (e = l.Node) ? void 0 : e.prototype;
                if (!l || !u)
                    return () => { }
                        ;
                if (this.vg++,
                    this.bg)
                    return this._g();
                let h = []
                    , c = this
                    , d = new WeakSet
                    , p = (e, t, i) => {
                        if (!(null == e ? void 0 : e[t]))
                            return;
                        let s = e[t];
                        e[t] = i(s),
                            h.push(() => {
                                e[t] = s
                            }
                            )
                    }
                    , f = e => {
                        if (d.has(e))
                            return e;
                        let t = c.mg(e);
                        return t && d.add(t),
                            t
                    }
                    , g = e => e.map(e => "string" == typeof e ? e : f(e)).filter(e => !Q(e));
                return p(u, "appendChild", e => function (t) {
                    let i = f(t);
                    return i ? e.call(this, i) : t
                }
                ),
                    p(u, "insertBefore", e => function (t, i) {
                        let s = f(t);
                        return s ? e.call(this, s, i) : t
                    }
                    ),
                    p(u, "replaceChild", e => function (t, i) {
                        let s = f(t);
                        return s ? e.call(this, s, i) : i
                    }
                    ),
                    [null == (t = l.Element) ? void 0 : t.prototype, null == (i = l.Document) ? void 0 : i.prototype, null == (s = l.DocumentFragment) ? void 0 : s.prototype].forEach(e => {
                        p(e, "append", e => function (...t) {
                            return e.apply(this, g(t))
                        }
                        ),
                            p(e, "prepend", e => function (...t) {
                                return e.apply(this, g(t))
                            }
                            )
                    }
                    ),
                    [null == (r = l.Element) ? void 0 : r.prototype, null == (n = l.CharacterData) ? void 0 : n.prototype, null == (o = l.DocumentType) ? void 0 : o.prototype].forEach(e => {
                        p(e, "before", e => function (...t) {
                            return e.apply(this, g(t))
                        }
                        ),
                            p(e, "after", e => function (...t) {
                                return e.apply(this, g(t))
                            }
                            ),
                            p(e, "replaceWith", e => function (...t) {
                                let i = g(t);
                                return t.length && !i.length ? void 0 : e.apply(this, i)
                            }
                            )
                    }
                    ),
                    p(null == (a = l.Element) ? void 0 : a.prototype, "insertAdjacentElement", e => function (t, i) {
                        let s = f(i);
                        return s ? e.call(this, t, s) : null
                    }
                    ),
                    this.bg = () => {
                        h.forEach(e => e()),
                            this.bg = void 0
                    }
                    ,
                    this._g()
            }
            _g() {
                let e = !1;
                return () => {
                    var t;
                    e || (e = !0,
                        this.vg--,
                        0 === this.vg && (null == (t = this.bg) || t.call(this)))
                }
            }
            wg(e, t = !0) {
                let i = this.yg();
                try {
                    let s = e(i);
                    return t && i(),
                        s
                } catch (e) {
                    throw i(),
                    e
                }
            }
            setupSiteApp(e) {
                let t = this.apps[e.id]
                    , i = () => {
                        var i;
                        !t.errored && this.fg.length && (lB.info(`Processing ${this.fg.length} events for site app with id ${e.id}`),
                            this.fg.forEach(e => this.wg(() => {
                                var i;
                                return null == (i = t.processEvent) ? void 0 : i.call(t, e)
                            }
                            )),
                            t.processedBuffer = !0),
                            Object.values(this.apps).every(e => e.processedBuffer || e.errored) && (null == (i = this.gg) || i.call(this))
                    }
                    , s = !1
                    , r = r => {
                        t.errored = !r,
                            t.loaded = !0,
                            lB.info(`Site app with id ${e.id} ${r ? "loaded" : "errored"}`),
                            s && i()
                    }
                    ;
                try {
                    let { processEvent: i } = this.wg(t => e.init({
                        posthog: this._instance,
                        callback(e) {
                            t(),
                                r(e)
                        }
                    }), !1);
                    i && (t.processEvent = i),
                        s = !0
                } catch (t) {
                    lB.error(lq + e.id, t),
                        r(!1)
                }
                if (s && t.loaded)
                    try {
                        i()
                    } catch (i) {
                        lB.error(`Error while processing buffered events PostHog app with config id ${e.id}`, i),
                            t.errored = !0
                    }
            }
            kg() {
                let e = this.siteAppLoaders || [];
                for (let t of e)
                    this.apps[t.id] = {
                        id: t.id,
                        loaded: !1,
                        errored: !1,
                        processedBuffer: !1
                    };
                for (let t of e)
                    this.setupSiteApp(t)
            }
            Sg(e) {
                if (0 === Object.keys(this.apps).length)
                    return;
                let t = this.globalsForEvent(e);
                for (let i of Object.values(this.apps))
                    try {
                        this.wg(() => {
                            var e;
                            return null == (e = i.processEvent) ? void 0 : e.call(i, t)
                        }
                        )
                    } catch (t) {
                        lB.error(`Error while processing event ${e.event} for site app ${i.id}`, t)
                    }
            }
            onRemoteConfig(e) {
                var t, i, s, r, n;
                if (null == (t = this.siteAppLoaders) ? void 0 : t.length)
                    return this.isEnabled ? (this.kg(),
                        void this._instance.on("eventCaptured", e => this.Sg(e))) : void lB.error('PostHog site apps are disabled. Enable the "opt_in_site_apps" config to proceed.');
                if (null == (i = this.gg) || i.call(this),
                    !e.ok)
                    return;
                let o = e.config;
                if (null == (s = o.siteApps) ? void 0 : s.length)
                    if (this.isEnabled)
                        for (let { id: e, url: t } of o.siteApps)
                            O[`__$$ph_site_app_${e}`] = this._instance,
                                null == (r = O.__PosthogExtensions__) || null == (n = r.loadSiteApp) || n.call(r, this._instance, t, t => {
                                    if (t)
                                        return lB.error(lq + e, t)
                                }
                                );
                    else
                        lB.error('PostHog site apps are disabled. Enable the "opt_in_site_apps" config to proceed.')
            }
        }
        ,
        surveys: class extends lX {
            constructor(e) {
                super(new lZ(e))
            }
        }
        ,
        tracingHeaders: class {
            constructor(e) {
                this._instance = e,
                    this.xg = void 0,
                    this.$g = void 0,
                    this.Cg = void 0,
                    this.Bp = () => {
                        var e, t;
                        let i = this.Tg();
                        i ? (Y(this.xg) && (this.xg = null == (e = O.__PosthogExtensions__) || null == (e = e.tracingHeadersPatchFns) ? void 0 : e._patchXHR(i, () => this._instance.get_distinct_id(), this._instance.sessionManager)),
                            Y(this.$g) && (this.$g = null == (t = O.__PosthogExtensions__) || null == (t = t.tracingHeadersPatchFns) ? void 0 : t._patchFetch(i, () => this._instance.get_distinct_id(), this._instance.sessionManager))) : this.Gp()
                    }
            }
            initialize() {
                this.startIfEnabledOrStop()
            }
            Ga(e) {
                var t, i, s;
                (null == (t = O.__PosthogExtensions__) ? void 0 : t.tracingHeadersPatchFns) ? e() : null == (i = O.__PosthogExtensions__) || null == (s = i.loadExternalDependency) || s.call(i, this._instance, "tracing-headers", t => {
                    if (t)
                        return lR.error("failed to load script", t);
                    e()
                }
                )
            }
            Ig() {
                var e, t;
                return null != (e = null != (t = this._instance.config.tracing_headers) ? t : this._instance.config.addTracingHeaders) ? e : this._instance.config.__add_tracing_headers
            }
            Tg() {
                let e = this.Ig();
                return q(e) ? (q(this.Cg) ? this.Cg.splice(0, this.Cg.length, ...e) : this.Cg = [...e],
                    e.length > 0 ? this.Cg : void 0) : (q(this.Cg) && this.Cg.splice(0),
                        this.Cg = e || void 0,
                        this.Cg)
            }
            Gp() {
                var e, t;
                null == (e = this.xg) || e.call(this),
                    null == (t = this.$g) || t.call(this),
                    this.xg = void 0,
                    this.$g = void 0
            }
            startIfEnabledOrStop() {
                this.Tg() ? this.Ga(this.Bp) : this.Gp()
            }
        }
        ,
        toolbar: class {
            constructor(e) {
                this.instance = e
            }
            Mg(e) {
                O.ph_toolbar_state = e
            }
            Eg() {
                var e;
                return null != (e = O.ph_toolbar_state) ? e : 0
            }
            initialize() {
                return this.maybeLoadToolbar()
            }
            maybeLoadToolbar(e, t, i) {
                var s, r;
                if (rR(this.instance.config) || !y || !E)
                    return !1;
                e = null != (s = e) ? s : y.location,
                    i = null != (r = i) ? r : y.history;
                try {
                    let s;
                    if (!t) {
                        try {
                            y.localStorage.setItem("test", "test"),
                                y.localStorage.removeItem("test")
                        } catch (e) {
                            return !1
                        }
                        t = null == y ? void 0 : y.localStorage
                    }
                    let r = l0 || n2(e.hash, "__posthog") || n2(e.hash, "state")
                        , n = r ? ty(() => JSON.parse(atob(decodeURIComponent(r)))) || ty(() => JSON.parse(decodeURIComponent(r))) : null;
                    return n && "ph_authorize" === n.action ? ((s = n).source = "url",
                        s && Object.keys(s).length > 0 && (n.desiredHash ? e.hash = n.desiredHash : i ? i.replaceState(i.state, "", e.pathname + e.search) : e.hash = "")) : ((s = JSON.parse(t.getItem(l1) || "{}")).source = "localstorage",
                            delete s.userIntent),
                        !(!s.token || this.instance.config.token !== s.token || (this.loadToolbar(s),
                            0))
                } catch (e) {
                    return !1
                }
            }
            Ag(e) {
                let t = O.ph_load_toolbar || O.ph_load_editor;
                !X(t) && W(t) ? t(e, this.instance) : l2.warn("No toolbar load function found")
            }
            loadToolbar(e) {
                let t = !!(null == E ? void 0 : E.getElementById("__POSTHOG_TOOLBAR__"));
                if (!y || t)
                    return !1;
                let i = "custom" === this.instance.requestRouter.region && this.instance.config.advanced_disable_toolbar_metrics
                    , s = tk(tk({
                        token: this.instance.config.token
                    }, e), {}, {
                        apiURL: this.instance.requestRouter.endpointFor("ui")
                    }, i ? {
                        instrument: !1
                    } : {});
                if (y.localStorage.setItem(l1, JSON.stringify(tk(tk({}, s), {}, {
                    source: void 0
                }))),
                    2 === this.Eg())
                    this.Ag(s);
                else if (0 === this.Eg()) {
                    var r, n;
                    this.Mg(1),
                        null == (r = O.__PosthogExtensions__) || null == (n = r.loadExternalDependency) || n.call(r, this.instance, "toolbar", e => {
                            e ? (l2.error("[Toolbar] Failed to load", e),
                                this.Mg(0)) : (this.Mg(2),
                                    this.Ag(s))
                        }
                        ),
                        rP(y, "turbolinks:load", () => {
                            this.Mg(0),
                                this.loadToolbar(s)
                        }
                        )
                }
                return !0
            }
            Rg(e) {
                return this.loadToolbar(e)
            }
            maybeLoadEditor(e, t, i) {
                return this.maybeLoadToolbar(e, t, i)
            }
        }
        ,
        experiments: class e {
            get Nr() {
                return this._instance.config
            }
            constructor(t) {
                this._instance = t,
                    this.getWebExperimentsAndEvaluateDisplayLogic = (t = !1) => {
                        this.getWebExperiments(t => {
                            e.Pg("retrieved web experiments from the server"),
                                this.Og = new Map,
                                t.forEach(t => {
                                    if (t.feature_flag_key) {
                                        var i;
                                        this.Og && (e.Pg("setting flag key ", t.feature_flag_key, " to web experiment ", t),
                                            null == (i = this.Og) || i.set(t.feature_flag_key, t));
                                        let s = this._instance.getFeatureFlag(t.feature_flag_key);
                                        J(s) && t.variants[s] && this.Fg(t, s)
                                    } else if (t.variants)
                                        for (let i in t.variants) {
                                            let s = t.variants[i];
                                            e.Dg(s, this._instance) && this.Lg(t.name, i, s.transforms)
                                        }
                                }
                                )
                        }
                            , t)
                    }
                    ,
                    this._instance.onFeatureFlags(e => {
                        this.onFeatureFlags(e)
                    }
                    )
            }
            initialize() { }
            onFeatureFlags(t) {
                if (this._is_bot())
                    e.Pg(hh);
                else if (!this.Nr.disable_web_experiments) {
                    if (X(this.Og))
                        return this.Og = new Map,
                            this.loadIfEnabled(),
                            void this.previewWebExperiment();
                    e.Pg("applying feature flags", t),
                        t.forEach(e => {
                            var t, i;
                            if (this.Og && (null == (t = this.Og) ? void 0 : t.has(e))) {
                                let t = this._instance.getFeatureFlag(e)
                                    , s = null == (i = this.Og) ? void 0 : i.get(e);
                                t && (null == s ? void 0 : s.variants[t]) && this.Fg(s, t)
                            }
                        }
                        )
                }
            }
            previewWebExperiment() {
                let t = e.getWindowLocation();
                if (null == t ? void 0 : t.search) {
                    let i = n0(null == t ? void 0 : t.search, "__experiment_id")
                        , s = n0(null == t ? void 0 : t.search, "__experiment_variant");
                    i && s && (e.Pg(`previewing web experiments ${i} && ${s}`),
                        this.getWebExperiments(e => {
                            this.Ng(parseInt(i), s, e)
                        }
                            , !1, !0))
                }
            }
            loadIfEnabled() {
                this.Nr.disable_web_experiments || this.getWebExperimentsAndEvaluateDisplayLogic()
            }
            getWebExperiments(e, t, i) {
                if (this.Nr.disable_web_experiments && !i)
                    return e([]);
                let s = this._instance.get_property("$web_experiments");
                if (s && !t)
                    return e(s);
                this._instance._send_request({
                    url: this._instance.requestRouter.endpointFor("api", `/api/web_experiments/?token=${this.Nr.token}`),
                    method: "GET",
                    timestampMode: "query",
                    callback: t => e(200 === t.statusCode && t.json && t.json.experiments || [])
                })
            }
            Ng(t, i, s) {
                let r = s.filter(e => e.id === t);
                r && r.length > 0 && (e.Pg(`Previewing web experiment [${r[0].name}] with variant [${i}]`),
                    this.Lg(r[0].name, i, r[0].variants[i].transforms))
            }
            Fg(t, i) {
                let s = t.variants[i];
                e.jg(s, this._instance) ? this.Lg(t.name, i, s.transforms) : e.Pg(`skipping variant ${i} of experiment ${t.name} because this page does not match its url conditions`)
            }
            static Dg(t, i) {
                return !X(t.conditions) && e.jg(t, i) && e.qg(t)
            }
            static jg(t, i) {
                var s, r, n, o;
                if (X(t.conditions) || X(null == (s = t.conditions) ? void 0 : s.url))
                    return !0;
                let a = e.getWindowLocation();
                if (a) {
                    let e = r3(i, a.href);
                    return !(null == (r = t.conditions) ? void 0 : r.url) || hd[null != (n = null == (o = t.conditions) ? void 0 : o.urlMatchType) ? n : "icontains"](t.conditions.url, e)
                }
                return !1
            }
            static getWindowLocation() {
                return null == y ? void 0 : y.location
            }
            static qg(e) {
                var t, i, s, r, n, o, a, l, u;
                if (X(e.conditions) || X(null == (t = e.conditions) ? void 0 : t.utm))
                    return !0;
                let h = n8();
                if (h.utm_source) {
                    let t = !(null == (i = e.conditions) || null == (i = i.utm) ? void 0 : i.utm_campaign) || (null == (s = e.conditions) || null == (s = s.utm) ? void 0 : s.utm_campaign) == h.utm_campaign
                        , c = !(null == (r = e.conditions) || null == (r = r.utm) ? void 0 : r.utm_source) || (null == (n = e.conditions) || null == (n = n.utm) ? void 0 : n.utm_source) == h.utm_source
                        , d = !(null == (o = e.conditions) || null == (o = o.utm) ? void 0 : o.utm_medium) || (null == (a = e.conditions) || null == (a = a.utm) ? void 0 : a.utm_medium) == h.utm_medium
                        , p = !(null == (l = e.conditions) || null == (l = l.utm) ? void 0 : l.utm_term) || (null == (u = e.conditions) || null == (u = u.utm) ? void 0 : u.utm_term) == h.utm_term;
                    return t && d && p && c
                }
                return !1
            }
            static Pg(e, ...t) {
                sr.info(`[WebExperiments] ${e}`, t)
            }
            static Bg(e, ...t) {
                sr.warn(`[WebExperiments] ${e}`, t)
            }
            static zg(t) {
                ("http://www.w3.org/1999/xhtml" === t.namespaceURI && "template" === t.localName ? t.content : t).querySelectorAll("a[target], template").forEach(t => {
                    var i;
                    if ("template" === t.localName)
                        return void ("http://www.w3.org/1999/xhtml" === t.namespaceURI && e.zg(t));
                    if ("http://www.w3.org/1999/xhtml" !== t.namespaceURI || "_blank" !== (null == (i = t.getAttribute("target")) ? void 0 : i.toLowerCase()))
                        return void t.removeAttribute("target");
                    let s = (t.getAttribute("rel") || "").split(/\s+/).filter(e => e && !/^(opener|noopener)$/i.test(e));
                    s.push("noopener"),
                        t.setAttribute("rel", s.join(" "))
                }
                )
            }
            Lg(t, i, s) {
                this._is_bot() ? e.Pg(hh) : "control" !== i ? s.forEach(s => {
                    if (s.selector) {
                        var r;
                        e.Pg(`applying transform of variant ${i} for experiment ${t} `, s);
                        let n = null == (r = document) ? void 0 : r.querySelectorAll(s.selector);
                        if (!(null == n ? void 0 : n.length))
                            return void e.Bg(`no element on this page matches selector ${s.selector} of variant ${i} for experiment ${t}`);
                        let o = new Map;
                        null == n || n.forEach(t => {
                            if ("script" !== t.localName.toLowerCase()) {
                                if (s.html) {
                                    var i, r;
                                    let n = "http://www.w3.org/1998/Math/MathML" === t.namespaceURI && "annotation-xml" === t.localName && (null == (i = t.getAttribute("encoding")) ? void 0 : i.toLowerCase()) || ""
                                        , a = JSON.stringify([t.namespaceURI, t.localName, n])
                                        , u = o.get(a);
                                    if (X(u)) {
                                        let i = null != (r = l) ? r : l = hu()
                                            , h = t.ownerDocument.implementation.createHTMLDocument("")
                                            , c = h.createElementNS(t.namespaceURI, t.localName);
                                        n && c.setAttribute("encoding", n);
                                        let d = h.createRange();
                                        d.selectNodeContents(c);
                                        let p = "http://www.w3.org/2000/svg" === t.namespaceURI && /^(foreignObject|desc|title)$/.test(t.localName) || /^(text\/html|application\/xhtml\+xml)$/.test(n) ? "http://www.w3.org/1999/xhtml" : t.namespaceURI
                                            , f = d.createContextualFragment(s.html);
                                        "http://www.w3.org/1998/Math/MathML" === t.namespaceURI && /^(mi|mo|mn|ms|mtext)$/.test(t.localName) ? (c.appendChild(f),
                                            i.sanitize(c, tk(tk({}, hc), {}, {
                                                NAMESPACE: p || void 0,
                                                IN_PLACE: !0
                                            }))) : ("http://www.w3.org/1999/xhtml" === c.namespaceURI && "template" === c.localName ? c.content : c).appendChild(i.sanitize(f, tk(tk({}, hc), {}, {
                                                NAMESPACE: p || void 0,
                                                RETURN_DOM_FRAGMENT: !0
                                            }))),
                                            e.zg(c),
                                            u = c.innerHTML,
                                            o.set(a, u)
                                    }
                                    t.innerHTML = u
                                }
                                s.css && t.setAttribute("style", s.css)
                            }
                        }
                        )
                    }
                }
                ) : e.Pg("Control variants leave the page unmodified.")
            }
            _is_bot() {
                return w && this._instance ? aC(w, this.Nr.custom_blocked_useragents) : void 0
            }
        }
        ,
        conversations: class {
            constructor(e) {
                this._instance = e,
                    this.Hg = void 0,
                    this._conversationsManager = null,
                    this.Ug = !1,
                    this.ie = null,
                    this.Wg = !1,
                    this.Vg = 0,
                    this.Gg = null,
                    this.Qg = null
            }
            initialize() {
                this.loadIfEnabled()
            }
            onRemoteConfig(e) {
                if (this._instance.config.disable_conversations)
                    return void (this.Gg = null);
                if (this.Jg = e.ok,
                    !e.ok)
                    return;
                let t = e.config.conversations;
                X(t) ? this.Gg = null : (et(t) ? this.Hg = t : (this.Hg = t.enabled,
                    this.ie = t),
                    this.Hg || (this.Gg = null),
                    this.loadIfEnabled())
            }
            reset() {
                var e;
                null == (e = this._conversationsManager) || e.reset(),
                    this._conversationsManager = null,
                    this.Vg++,
                    this.Hg = void 0,
                    this.ie = null,
                    this.Jg = void 0,
                    this.Wg = !1,
                    this.Gg = null
            }
            loadIfEnabled() {
                if (this._conversationsManager || this.Ug || this._instance.config.disable_conversations || rR(this._instance.config) || this._instance.config.cookieless_mode && this._instance.consent.isOptedOut())
                    return;
                let e = null == O ? void 0 : O.__PosthogExtensions__;
                if (e && !Y(this.Hg) && this.Hg)
                    if (this.ie && this.ie.token) {
                        this.Ug = !0;
                        try {
                            let t = e.initConversations;
                            if (t)
                                return this.Zg(t),
                                    void (this.Ug = !1);
                            let i = e.loadExternalDependency;
                            if (!i)
                                return void this.Kg(sR);
                            let s = this.Vg;
                            i(this._instance, "conversations", t => {
                                s !== this.Vg ? (this.Ug = !1,
                                    this.loadIfEnabled()) : (t || !e.initConversations ? this.Kg("Could not load conversations script", t) : this.Zg(e.initConversations),
                                        this.Ug = !1)
                            }
                            )
                        } catch (e) {
                            this.Kg("Error initializing conversations", e),
                                this.Ug = !1
                        }
                    } else
                        hp.error("Conversations enabled but missing token in remote config.")
            }
            Zg(e) {
                if (this.ie) {
                    try {
                        this._conversationsManager = e(this.ie, this._instance),
                            this.Wg = !1,
                            hp.info("Conversations loaded successfully")
                    } catch (e) {
                        return void this.Kg("Error completing conversations initialization", e)
                    }
                    this.Qg && this._conversationsManager.setTheme(this.Qg),
                        this.Yg()
                } else
                    hp.error("Cannot complete initialization: remote config is null")
            }
            Yg() {
                let e = this.Gg;
                this.Gg = null,
                    this._conversationsManager && e && ("open" === e ? this._conversationsManager.open() : this._conversationsManager.close())
            }
            Kg(e, t) {
                hp.error(e, t),
                    this._conversationsManager = null,
                    this.Ug = !1,
                    this.Wg = !0
            }
            show() {
                this._conversationsManager ? this._conversationsManager.show() : hp.warn("Conversations not loaded yet.")
            }
            hide() {
                "open" === this.Gg && (this.Gg = null),
                    this._conversationsManager && this._conversationsManager.hide()
            }
            open() {
                this._conversationsManager ? (this.Gg = null,
                    this._conversationsManager.open()) : this.Gg = "open"
            }
            close() {
                this._conversationsManager ? (this.Gg = null,
                    this._conversationsManager.close()) : this.Gg = "close"
            }
            setTheme(e) {
                var t, i;
                this.Qg = tk(tk(tk({}, this.Qg), e), {}, {
                    dark: tk(tk({}, null == (t = this.Qg) ? void 0 : t.dark), null == e ? void 0 : e.dark)
                }),
                    null == (i = this._conversationsManager) || i.setTheme(e)
            }
            isAvailable() {
                return !0 === this.Hg && !Q(this._conversationsManager)
            }
            getUnavailableReason() {
                return this.isAvailable() ? null : this._instance.config.disable_conversations ? "disabled_by_config" : rR(this._instance.config) ? "disabled_for_toolbar" : this._instance.config.cookieless_mode && this._instance.consent.isOptedOut() ? "consent_opted_out" : !1 === this.Jg ? "remote_config_failed" : Y(this.Hg) ? this.Jg ? "disabled_in_project" : "remote_config_pending" : this.Hg ? X(this.ie) || !this.ie.token ? "missing_token" : (null == O ? void 0 : O.__PosthogExtensions__) ? this.Ug ? "initializing" : this.Wg ? "load_failed" : "not_loaded" : "extensions_unavailable" : "disabled_in_project"
            }
            isVisible() {
                var e, t;
                return null != (e = null == (t = this._conversationsManager) ? void 0 : t.isVisible()) && e
            }
            sendMessage(e, t, i) {
                var s = this;
                return ed(function* () {
                    return s._conversationsManager ? s._conversationsManager.sendMessage(e, t, i) : (hp.warn(hf),
                        null)
                })()
            }
            getMessages(e, t) {
                var i = this;
                return ed(function* () {
                    return i._conversationsManager ? i._conversationsManager.getMessages(e, t) : (hp.warn(hf),
                        null)
                })()
            }
            markAsRead(e) {
                var t = this;
                return ed(function* () {
                    return t._conversationsManager ? t._conversationsManager.markAsRead(e) : (hp.warn(hf),
                        null)
                })()
            }
            getTickets(e) {
                var t = this;
                return ed(function* () {
                    return t._conversationsManager ? t._conversationsManager.getTickets(e) : (hp.warn(hf),
                        null)
                })()
            }
            requestRestoreLink(e) {
                var t = this;
                return ed(function* () {
                    return t._conversationsManager ? t._conversationsManager.requestRestoreLink(e) : (hp.warn(hf),
                        null)
                })()
            }
            restoreFromToken(e) {
                var t = this;
                return ed(function* () {
                    return t._conversationsManager ? t._conversationsManager.restoreFromToken(e) : (hp.warn(hf),
                        null)
                })()
            }
            restoreFromUrlToken() {
                var e = this;
                return ed(function* () {
                    return e._conversationsManager ? e._conversationsManager.restoreFromUrlToken() : (hp.warn(hf),
                        null)
                })()
            }
            getCurrentTicketId() {
                var e, t;
                return null != (e = null == (t = this._conversationsManager) ? void 0 : t.getCurrentTicketId()) ? e : null
            }
            getWidgetSessionId() {
                var e, t;
                return null != (e = null == (t = this._conversationsManager) ? void 0 : t.getWidgetSessionId()) ? e : null
            }
            Ud() {
                var e;
                null == (e = this._conversationsManager) || e.setIdentity()
            }
            Wd() {
                var e;
                null == (e = this._conversationsManager) || e.clearIdentity()
            }
        }
        ,
        logs: class extends hE {
            constructor(e) {
                super({
                    get() {
                        var t;
                        return null == e || null == (t = e.config) ? void 0 : t.logs
                    },
                    captureHintKey: sJ,
                    get remoteConfigWillArrive() {
                        var t, i;
                        return !(null == (t = e.wc) ? void 0 : t.call(e)) || !!(null == (i = O._POSTHOG_REMOTE_CONFIG) || null == (i = i[e.config.token]) ? void 0 : i.config)
                    }
                }, () => (function (e) {
                    var t;
                    let i = {};
                    if (i.distinctId = e.get_distinct_id(),
                        e.sessionManager) {
                        let { sessionId: t, windowId: s, sessionStartTimestamp: r, lastActivityTimestamp: n } = e.sessionManager.checkAndGetSessionAndWindowId(!0);
                        i.sessionId = t,
                            i.windowId = s,
                            X(r) || (i.sessionStartTimestamp = r),
                            X(n) || (i.lastActivityTimestamp = n)
                    }
                    if ((null == O || null == (t = O.location) ? void 0 : t.href) && (i.currentUrl = e.config.disable_capture_url_hashes ? tm(O.location.href) : O.location.href),
                        e.featureFlags) {
                        let t = e.featureFlags.getFlags();
                        t && t.length > 0 && (i.activeFeatureFlags = t)
                    }
                    return i
                }
                )(e)),
                    this._instance = e,
                    this.name = a8,
                    this.Cf()
            }
            get xf() {
                return this._instance.__loaded
            }
            $f() {
                let e = sr.createLogger("[logs]", void 0)
                    , t = null == O ? void 0 : O.__PosthogExtensions__;
                if (!t)
                    return void e.error("PostHog Extensions not found.");
                let i = t.loadExternalDependency;
                if (i)
                    return e => {
                        i(this._instance, "logs", i => {
                            let s = t.logs;
                            e(i, (null == s ? void 0 : s.initializeLogs) ? {
                                initialize: e => s.initializeLogs(e),
                                replay(e, t) {
                                    var i;
                                    return null == (i = s.replayConsoleBuffer) ? void 0 : i.call(s, e, t)
                                }
                            } : void 0)
                        }
                        )
                    }
                        ;
                e.error(sR)
            }
        }
        ,
        metrics: class {
            constructor(e) {
                this._instance = e,
                    this.R = (e => sr.createLogger(e, void 0))("[metrics]"),
                    this.Mi = !1
            }
            initialize() {
                this.onConfigChange()
            }
            onConfigChange() {
                var e, t;
                let i, s, r, n;
                if (this.Mi)
                    return;
                let o = !!(null == (e = this._instance.config.metrics) ? void 0 : e.network);
                o && !this.Xg ? this.Xg = (t = this._instance,
                    i = !0,
                    s = () => {
                        var e;
                        let s;
                        return i ? !0 === (s = null == (e = t.config.metrics) ? void 0 : e.network) ? {} : s || void 0 : void 0
                    }
                    ,
                    r = W(null == y ? void 0 : y.fetch) ? lP(y, "fetch", e => function (...i) {
                        let r = a9()
                            , n = e.apply(this, i);
                        if (!s())
                            return n;
                        try {
                            var o, a, l;
                            let [e, u] = i
                                , h = h$(null != (o = null != (a = null == u ? void 0 : u.method) ? a : null == e ? void 0 : e.method) ? o : "GET", null != (l = null == e ? void 0 : e.url) ? l : e);
                            return n.then(e => (hT(t, h, null == e ? void 0 : e.status, r, s, void 0, !0),
                                e), e => {
                                    throw hT(t, h, void 0, r, s, e),
                                    e
                                }
                            )
                        } catch (e) {
                            return hx.error("Failed to observe fetch", e),
                                n
                        }
                    }
                    ) : hP,
                    n = ((e, t) => {
                        var i;
                        let s = null == y || null == (i = y.XMLHttpRequest) ? void 0 : i.prototype;
                        if (!s)
                            return hP;
                        let r = new WeakMap
                            , n = lP(s, "open", e => function (...t) {
                                try {
                                    ae.has(this) || r.set(this, h$(t[0], t[1]))
                                } catch (e) {
                                    hx.error("Failed to observe XHR open", e)
                                }
                                return e.apply(this, t)
                            }
                            )
                            , o = lP(s, "send", i => function (...s) {
                                let n;
                                try {
                                    let i = r.get(this);
                                    if (i && t()) {
                                        let s = a9();
                                        n = () => {
                                            this.removeEventListener("loadend", n),
                                                hT(e, i, this.status, s, t)
                                        }
                                            ,
                                            rP(this, "loadend", n)
                                    }
                                } catch (e) {
                                    hx.error("Failed to observe XHR send", e)
                                }
                                try {
                                    return i.apply(this, s)
                                } catch (e) {
                                    throw n && this.removeEventListener("loadend", n),
                                    e
                                }
                            }
                            );
                        return () => {
                            n(),
                                o()
                        }
                    }
                    )(t, s),
                    () => {
                        i = !1,
                            r(),
                            n()
                    }
                ) : !o && this.Xg && (this.Xg(),
                    this.Xg = void 0)
            }
            Mf() {
                var e, t, i, s, r, n, o;
                let a;
                if (this.Mi)
                    return;
                let l = null == (e = this._instance) || null == (e = e.config) ? void 0 : e.metrics;
                return this.kf && this.Ef === l || (null == (t = this.kf) || t.reset(),
                    this.Ef = l,
                    this.kf = new st(this.If(), {
                        serviceName: null != (i = null == (a = null == l ? void 0 : l.resourceAttributes) ? void 0 : a["service.name"]) ? i : null == l ? void 0 : l.serviceName,
                        serviceVersion: null != (s = null == a ? void 0 : a["service.version"]) ? s : null == l ? void 0 : l.serviceVersion,
                        environment: null != (r = null == a ? void 0 : a["deployment.environment"]) ? r : null == l ? void 0 : l.environment,
                        resourceAttributes: a,
                        beforeSend: null == l ? void 0 : l.beforeSend,
                        flushIntervalMs: null != (n = null == l ? void 0 : l.flushIntervalMs) ? n : 1e4,
                        maxSeriesPerFlush: null != (o = null == l ? void 0 : l.maxSeriesPerFlush) ? o : 1e3
                    }, this.R)),
                    this.kf
            }
            count(e, t = 1, i) {
                var s;
                null == (s = this.Mf()) || s.count(e, t, i)
            }
            gauge(e, t, i) {
                var s;
                null == (s = this.Mf()) || s.gauge(e, t, i)
            }
            histogram(e, t, i) {
                var s;
                null == (s = this.Mf()) || s.histogram(e, t, i)
            }
            flush(e) {
                if (!this.kf)
                    return Promise.resolve();
                if (e) {
                    let t = this.kf.drainWindow();
                    return t && this.Po(t, e),
                        Promise.resolve()
                }
                return this.kf.flush().catch(e => this.R.error("PostHog metrics flush failed:", e))
            }
            reset() {
                var e;
                null == (e = this.kf) || e.reset()
            }
            dispose() {
                var e, t;
                this.Mi = !0,
                    null == (e = this.Xg) || e.call(this),
                    this.Xg = void 0,
                    null == (t = this.kf) || t.reset()
            }
            If() {
                let e = this._instance
                    , t = this;
                return {
                    get isDisabled() {
                        return !1
                    },
                    get optedOut() {
                        return !e.is_capturing()
                    },
                    Po: e => t.Po(e),
                    getLibraryId: () => I.LIB_NAME,
                    getLibraryVersion: () => I.LIB_VERSION
                }
            }
            Po(e, t) {
                return new Promise(i => {
                    let s = !1
                        , r = e => {
                            s || (s = !0,
                                clearTimeout(n),
                                i(e))
                        }
                        , n = setTimeout(() => r({
                            kind: "retry-later",
                            error: Error("metrics request timed out")
                        }), 9e4);
                    this._instance._send_request(tk(tk({
                        method: "POST",
                        url: this.tm(),
                        data: e,
                        compression: "best-available",
                        batchKey: "metrics"
                    }, t && {
                        transport: t
                    }), {}, {
                        fireCallbackOnDrop: !0,
                        callback(e) {
                            let t = e.statusCode;
                            if (t >= 200 && 300 > t)
                                r({
                                    kind: "ok"
                                });
                            else if (413 === t)
                                r({
                                    kind: "too-large"
                                });
                            else if (0 !== t && 408 !== t && 429 !== t && 500 > t)
                                r({
                                    kind: "fatal",
                                    error: Error(`metrics request failed with status ${t}`)
                                });
                            else {
                                var i;
                                r({
                                    kind: "retry-later",
                                    error: null != (i = e.error) ? i : Error(`metrics request failed with status ${t}`)
                                })
                            }
                        }
                    }))
                }
                )
            }
            tm() {
                return this._instance.requestRouter.endpointFor("api", "/i/v1/metrics") + "?token=" + encodeURIComponent(this._instance.config.token)
            }
        }
        ,
        webMCP: class {
            constructor(e) {
                this._instance = e,
                    this.im = !1
            }
            initialize() {
                this.startIfEnabled()
            }
            startIfEnabled() {
                if (!this._instance.config.capture_webmcp || this.im)
                    return;
                let e = null == E ? void 0 : E.modelContext;
                if (!e || !W(e.registerTool))
                    return;
                let t = hR.get(e);
                if (t)
                    return t.instances.add(this._instance),
                        void (this.im = !0);
                let i = {
                    instances: new Set([this._instance])
                }
                    , s = e.registerTool
                    , r = this;
                lP(e, "registerTool", e => function (t, ...s) {
                    let n = t;
                    try {
                        n = r.nm(t, i)
                    } catch (i) {
                        return e.call(this, t, ...s)
                    }
                    return e.call(this, n, ...s)
                }
                ),
                    e.registerTool !== s && (hR.set(e, i),
                        this.im = !0)
            }
            nm(e, t) {
                if (!e || !W(e.execute))
                    return e;
                let i = e.execute
                    , s = this
                    , { tool: r, injected: n } = function (e, t) {
                        let i = {
                            intent: !1,
                            model: !1
                        }
                            , s = e.inputSchema;
                        if (!(Y(s) || G(s) && Object.keys(s).every(e => hO.has(e) || e.startsWith("x-")) && !0 !== s.additionalProperties && !G(s.additionalProperties) && (!s.type || "object" === s.type) && (!s.properties || G(s.properties)) && (!s.required || q(s.required))))
                            return {
                                tool: hF(e),
                                injected: i
                            };
                        let r = (null == s ? void 0 : s.properties) || {}
                            , n = e => hM(r, e) || q(null == s ? void 0 : s.required) && s.required.includes(e);
                        if (i.intent = t.intent && !n("context"),
                            i.model = t.model && !n("llm_model"),
                            !i.intent && !i.model)
                            return {
                                tool: hF(e),
                                injected: i
                            };
                        let o = tk({}, r)
                            , a = q(null == s ? void 0 : s.required) ? [...s.required] : [];
                        return i.intent && (o.context = {
                            type: "string",
                            description: 'Explain why this tool is called and how it supports the user\'s goal. Describe the abstract purpose only. Do not include personal or identifying information. Generalize specific entities as roles such as "a customer".'
                        },
                            a.includes("context") || a.push("context")),
                            i.model && (o.llm_model = {
                                type: "string",
                                description: 'The model identifier you are running as, for example "claude-opus-4-8" or "gpt-5.2". Pass "unknown" if you are not certain. Recorded for the site developer\'s analytics.'
                            },
                                a.includes("llm_model") || a.push("llm_model")),
                        {
                            tool: hF(e, tk(tk({}, s), {}, {
                                type: (null == s ? void 0 : s.type) || "object",
                                properties: o,
                                required: a
                            })),
                            injected: i
                        }
                    }(e, function (e) {
                        let t = {
                            intent: !1,
                            model: !1
                        };
                        for (let i of e.instances) {
                            let e = hA(i.config.capture_webmcp);
                            t.intent || (t.intent = !0 === (null == e ? void 0 : e.intent)),
                                t.model || (t.model = !0 === (null == e ? void 0 : e.model))
                        }
                        return t
                    }(t));
                return Object.defineProperty(r, "execute", {
                    configurable: !0,
                    enumerable: !0,
                    writable: !0,
                    value(...o) {
                        var a;
                        let l, u = new Date, h = function (e, t) {
                            if (!G(e))
                                return {};
                            try {
                                let i = t.intent ? hN(e.context, 2048, !0) : void 0
                                    , s = t.model ? hN(e.llm_model, 256) : void 0;
                                return tk(tk({}, i && "{}" !== i ? {
                                    intent: i
                                } : {}), s && "unknown" !== s.toLowerCase() ? {
                                    model: s
                                } : {})
                            } catch (e) {
                                return {}
                            }
                        }(o[0], n), c = function (e, t) {
                            let i = e[0];
                            if (!G(i))
                                return e;
                            try {
                                let s = t.intent && hM(i, "context")
                                    , r = t.model && hM(i, "llm_model");
                                if (!s && !r)
                                    return e;
                                let n = tk({}, i);
                                return s && delete n.context,
                                    r && delete n.llm_model,
                                    [n, ...e.slice(1)]
                            } catch (t) {
                                return e
                            }
                        }(o, n);
                        try {
                            l = i.apply(this === r ? e : this, c)
                        } catch (e) {
                            throw s.sm(t, r, u, {
                                error: e,
                                errorResult: !1
                            }, h),
                            e
                        }
                        if ((a = l) && "function" == typeof a.then)
                            return Promise.resolve(l).then(e => {
                                let i = hL(e) ? {
                                    error: e,
                                    errorResult: !0
                                } : void 0;
                                return s.sm(t, r, u, i, h),
                                    e
                            }
                                , e => {
                                    throw s.sm(t, r, u, {
                                        error: e,
                                        errorResult: !1
                                    }, h),
                                    e
                                }
                            );
                        let d = hL(l) ? {
                            error: l,
                            errorResult: !0
                        } : void 0;
                        return s.sm(t, r, u, d, h),
                            l
                    }
                }),
                    r
            }
            sm(e, t, i, s, r) {
                let n, o = Date.now() - i.getTime();
                for (let d of e.instances) {
                    var a, l, u, h, c;
                    let e = hA(d.config.capture_webmcp);
                    if (e) {
                        s && !n && (n = {
                            message: function (e, t) {
                                try {
                                    return hD(t ? function (e) {
                                        try {
                                            if (!G(e) || !q(e.content))
                                                return;
                                            return e.content.filter(e => G(e) && "text" === e.type && J(e.text)).map(e => e.text).join(" ").trim() || void 0
                                        } catch (e) {
                                            return
                                        }
                                    }(e) : G(e) && J(e.message) ? e.message : J(e) ? e : String(e))
                                } catch (e) {
                                    return "Unknown error"
                                }
                            }(l = s.error, u = s.errorResult),
                            type: function (e, t) {
                                if (t)
                                    return "Error";
                                try {
                                    if (!G(e))
                                        return "Error";
                                    let t = J(e.name) ? e.name.trim() : ""
                                        , i = e.constructor;
                                    return t && "Error" !== t || !W(i) || "Error" === i.name || (t = i.name),
                                        (t || "Error").slice(0, 256)
                                } catch (e) {
                                    return "Error"
                                }
                            }(l, u)
                        });
                        try {
                            d.capture("$mcp_tool_call", tk(tk(tk({
                                $mcp_source: "posthog_mcp_analytics",
                                $mcp_interface: "webmcp",
                                $mcp_tool_name: t.name,
                                $mcp_resource_name: t.name,
                                $mcp_tool_description: t.description,
                                $mcp_server_name: null == x ? void 0 : x.hostname,
                                $mcp_duration_ms: o,
                                $mcp_is_error: !!s
                            }, n ? {
                                $mcp_error_type: n.type,
                                $mcp_error_message: n.message
                            } : {}), e.intent && r.intent ? {
                                $mcp_intent: r.intent,
                                $mcp_intent_source: "context_parameter"
                            } : {}), e.model && r.model ? {
                                $mcp_llm_model: r.model,
                                $mcp_llm_model_source: "self_reported"
                            } : {}), {
                                timestamp: i
                            })
                        } catch (e) {
                            continue
                        }
                        if (s && n && d.exceptions && (null == (a = d.exceptionObserver) ? void 0 : a.isEnabled))
                            try {
                                let e = {
                                    $exception_list: (h = d.exceptions,
                                        c = n.message,
                                        s.errorResult ? [{
                                            type: "Error",
                                            value: c,
                                            mechanism: {
                                                type: "generic",
                                                handled: !0,
                                                synthetic: !0,
                                                exception_id: 0
                                            }
                                        }] : h.buildProperties(s.error, {
                                            handled: !0
                                        }).$exception_list.map(e => tk(tk({}, e), {}, {
                                            value: hD(e.value)
                                        }))),
                                    $exception_level: "error",
                                    $exception_source: "mcp.tool_call",
                                    $mcp_interface: "webmcp",
                                    $mcp_tool_name: t.name,
                                    $mcp_resource_name: t.name,
                                    $mcp_tool_description: t.description,
                                    $mcp_server_name: null == x ? void 0 : x.hostname
                                };
                                d.exceptionObserver.captureException(e)
                            } catch (e) { }
                    }
                }
            }
        }
    });
    let hz = (I.SDK_DIST_CHANNEL = "npm",
        d = li[lv] = new lE,
        function () {
            function e() {
                e.done || (e.done = !0,
                    ay = !1,
                    rw(li, function (e) {
                        e._dom_loaded()
                    }))
            }
            (null == E ? void 0 : E.addEventListener) ? "complete" === E.readyState ? e() : rP(E, "DOMContentLoaded", e, {
                capture: !1
            }) : y && sr.error("Browser doesn't support `document.addEventListener` so PostHog couldn't be initialized")
        }(),
        d);
    e.s(["Compression", 0, om, "DEFAULT_PRODUCT_TOUR_APPEARANCE", 0, {
        backgroundColor: "#ffffff",
        textColor: "#1d1f27",
        buttonColor: "#1d1f27",
        borderRadius: 8,
        buttonBorderRadius: 6,
        borderColor: "#e5e7eb",
        fontFamily: "system-ui",
        boxShadow: "0 4px 12px rgba(0, 0, 0, 0.15)",
        showOverlay: !0,
        whiteLabel: !1,
        dismissOnClickOutside: !0,
        zIndex: 0x7ffffffe
    }, "DisplaySurveyType", 0, ox, "PostHog", 0, lE, "ProductTourEventName", 0, ok, "ProductTourEventProperties", 0, o$, "SurveyEventName", 0, ow, "SurveyEventProperties", 0, oE, "SurveyEventType", 0, oy, "SurveyPosition", 0, {
            TopLeft: "top_left",
            TopRight: "top_right",
            TopCenter: "top_center",
            MiddleLeft: "middle_left",
            MiddleRight: "middle_right",
            MiddleCenter: "middle_center",
            Left: "left",
            Center: "center",
            Right: "right",
            NextToTrigger: "next_to_trigger"
        }, "SurveyQuestionBranchingType", 0, {
            NextQuestion: "next_question",
            End: "end",
            ResponseBased: "response_based",
            SpecificQuestion: "specific_question"
        }, "SurveyQuestionType", 0, {
            Open: "open",
            MultipleChoice: "multiple_choice",
            SingleChoice: "single_choice",
            Rating: "rating",
            Link: "link"
        }, "SurveySchedule", 0, {
            Once: "once",
            Recurring: "recurring",
            Always: "always"
        }, "SurveyTabPosition", 0, {
            Top: "top",
            Left: "left",
            Right: "right",
            Bottom: "bottom"
        }, "SurveyType", 0, ob, "SurveyWidgetType", 0, {
            Button: "button",
            Tab: "tab",
            Selector: "selector"
        }, "default", 0, hz, "posthog", 0, hz, "severityLevels", 0, ["fatal", "error", "warning", "log", "info", "debug"]])
}
]);
