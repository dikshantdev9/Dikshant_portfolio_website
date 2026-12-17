(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 88664, e => {
    e.v({
        about: "dots-module__CJz_gW__about",
        begin: "dots-module__CJz_gW__begin",
        beginHint: "dots-module__CJz_gW__beginHint",
        canvas: "dots-module__CJz_gW__canvas",
        case: "dots-module__CJz_gW__case",
        caseBar: "dots-module__CJz_gW__caseBar",
        caseCover: "dots-module__CJz_gW__caseCover",
        caseFacts: "dots-module__CJz_gW__caseFacts",
        caseFoot: "dots-module__CJz_gW__caseFoot",
        caseMedia: "dots-module__CJz_gW__caseMedia",
        casePart: "dots-module__CJz_gW__casePart",
        casePartHead: "dots-module__CJz_gW__casePartHead",
        casePlay: "dots-module__CJz_gW__casePlay",
        caseScene: "dots-module__CJz_gW__caseScene",
        caseScroll: "dots-module__CJz_gW__caseScroll",
        caseShade: "dots-module__CJz_gW__caseShade",
        caseSheet: "dots-module__CJz_gW__caseSheet",
        caseStage: "dots-module__CJz_gW__caseStage",
        caseStory: "dots-module__CJz_gW__caseStory",
        caseTitle: "dots-module__CJz_gW__caseTitle",
        contacts: "dots-module__CJz_gW__contacts",
        cue: "dots-module__CJz_gW__cue",
        cueMouse: "dots-module__CJz_gW__cueMouse",
        cueTouch: "dots-module__CJz_gW__cueTouch",
        did: "dots-module__CJz_gW__did",
        dots: "dots-module__CJz_gW__dots",
        extra: "dots-module__CJz_gW__extra",
        ghost: "dots-module__CJz_gW__ghost",
        home: "dots-module__CJz_gW__home",
        hud: "dots-module__CJz_gW__hud",
        keep: "dots-module__CJz_gW__keep",
        knob: "dots-module__CJz_gW__knob",
        label: "dots-module__CJz_gW__label",
        lead: "dots-module__CJz_gW__lead",
        left: "dots-module__CJz_gW__left",
        letter: "dots-module__CJz_gW__letter",
        loader: "dots-module__CJz_gW__loader",
        loaderIn: "dots-module__CJz_gW__loaderIn",
        loaderSpin: "dots-module__CJz_gW__loaderSpin",
        mail: "dots-module__CJz_gW__mail",
        mouse: "dots-module__CJz_gW__mouse",
        next: "dots-module__CJz_gW__next",
        nextButton: "dots-module__CJz_gW__nextButton",
        note: "dots-module__CJz_gW__note",
        nudge: "dots-module__CJz_gW__nudge",
        panel: "dots-module__CJz_gW__panel",
        preview: "dots-module__CJz_gW__preview",
        previewCard: "dots-module__CJz_gW__previewCard",
        projectNote: "dots-module__CJz_gW__projectNote",
        projectOpen: "dots-module__CJz_gW__projectOpen",
        projectTag: "dots-module__CJz_gW__projectTag",
        projects: "dots-module__CJz_gW__projects",
        rail: "dots-module__CJz_gW__rail",
        right: "dots-module__CJz_gW__right",
        rise: "dots-module__CJz_gW__rise",
        role: "dots-module__CJz_gW__role",
        sr: "dots-module__CJz_gW__sr",
        start: "dots-module__CJz_gW__start",
        stop: "dots-module__CJz_gW__stop",
        stopLabel: "dots-module__CJz_gW__stopLabel",
        stopName: "dots-module__CJz_gW__stopName",
        stopYear: "dots-module__CJz_gW__stopYear",
        swipe: "dots-module__CJz_gW__swipe",
        team: "dots-module__CJz_gW__team",
        thesis: "dots-module__CJz_gW__thesis",
        tip: "dots-module__CJz_gW__tip",
        top: "dots-module__CJz_gW__top",
        track: "dots-module__CJz_gW__track",
        wheel: "dots-module__CJz_gW__wheel",
        work: "dots-module__CJz_gW__work",
        years: "dots-module__CJz_gW__years"
    })
}
    , 10914, e => {
        "use strict";
        e.s(["default", 0, function (t, r) {
            return (a, o) => (function (t, r, a, o) {
                let l = "SharedWorker" === t.name
                    , n = e.b
                    , i = [a.map(t => e.h("string" == typeof t ? t : t.path, n)).reverse(), e.X, n]
                    , s = ["NEXT_DEPLOYMENT_ID", "NEXT_CLIENT_ASSET_SUFFIX"];
                for (let e = 0; e < s.length; e++)
                    i.push(globalThis[s[e]]);
                let u = new URL(e.h(r, n), location.origin)
                    , c = JSON.stringify(i);
                return l ? u.searchParams.set("params", c) : u.hash = "#params=" + encodeURIComponent(c),
                    new t(u, o ? {
                        ...o,
                        type: void 0
                    } : void 0)
            }
            )(a, t, r, o)
        }
        ])
    }
    , 81052, e => {
        e.v(e.r(10914).default("static/immutable/chunks/turbopack-worker-2g80pj3ycf14_.js", ["static/immutable/chunks/08qvctnltfv_b.js", "static/immutable/chunks/turbopack-16967mhdfv0tk.js"]))
    }
    , 30988, e => {
        "use strict";
        var t = e.i(43476)
            , r = e.i(71645)
            , a = e.i(22016)
            , o = e.i(90072)
            , l = e.i(75056)
            , n = e.i(92599)
            , i = e.i(53913)
            , s = e.i(58249)
            , u = e.i(86538);
        let c = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/<>—+";
        function d({ text: e, delay: a = .3, duration: o = .55 }) {
            let [l, n] = (0,
                r.useState)(e);
            return (0,
                r.useEffect)(() => {
                    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches)
                        return n(e);
                    let t = 0
                        , r = performance.now() + 1e3 * a
                        , l = a => {
                            let i = (a - r) / (1e3 * o);
                            if (i >= 1)
                                return n(e);
                            n([...e].map((t, r) => " " === t || 1.35 * i > r / e.length + .08 ? t : c[Math.floor(Math.random() * c.length)]).join("")),
                                t = requestAnimationFrame(l)
                        }
                        ;
                    return t = requestAnimationFrame(l),
                        () => cancelAnimationFrame(t)
                }
                    , [e, a, o]),
                (0,
                    t.jsxs)(t.Fragment, {
                        children: [(0,
                            t.jsx)("span", {
                                "aria-hidden": !0,
                                children: l
                            }), (0,
                                t.jsx)("span", {
                                    style: {
                                        position: "absolute",
                                        width: 1,
                                        height: 1,
                                        overflow: "hidden",
                                        clipPath: "inset(50%)"
                                    },
                                    children: e
                                })]
                    })
        }
        function m({ text: e, delay: r = .4, step: a = .035 }) {
            let o = 0;
            return (0,
                t.jsxs)(t.Fragment, {
                    children: [(0,
                        t.jsx)("span", {
                            "data-rise": !0,
                            "aria-hidden": !0,
                            children: e.split(" ").map((e, l) => (0,
                                t.jsx)("span", {
                                    children: [...e].map(e => (0,
                                        t.jsx)("span", {
                                            style: {
                                                animationDelay: `${r + o++ * a}s`
                                            },
                                            children: e
                                        }, o))
                                }, l))
                        }), (0,
                            t.jsx)("span", {
                                style: {
                                    position: "absolute",
                                    width: 1,
                                    height: 1,
                                    overflow: "hidden",
                                    clipPath: "inset(50%)"
                                },
                                children: e
                            })]
                })
        }
        var p = e.i(88664);
        function h({ project: e, list: a, tone: o, onPick: l, onClose: n }) {
            let [i, u] = (0,
                r.useState)(e);
            e && e !== i && u(e);
            let [c, d] = (0,
                r.useState)(!1)
                , f = (0,
                    r.useRef)(null)
                , v = (0,
                    r.useRef)(null)
                , g = (0,
                    r.useRef)(null)
                , x = null !== e;
            (0,
                r.useEffect)(() => {
                    d(!1),
                        v.current?.scrollTo(0, 0)
                }
                    , [e]),
                (0,
                    r.useEffect)(() => {
                        if (!x)
                            return;
                        g.current = document.activeElement,
                            f.current?.focus({
                                preventScroll: !0
                            });
                        let e = e => {
                            "Escape" === e.key && n()
                        }
                            ;
                        return window.addEventListener("keydown", e),
                            () => {
                                window.removeEventListener("keydown", e),
                                    g.current?.focus({
                                        preventScroll: !0
                                    })
                            }
                    }
                        , [x, n]),
                (0,
                    r.useEffect)(() => {
                        let e = v.current;
                        if (!x || !e)
                            return;
                        let t = [...e.querySelectorAll("[data-reveal]")];
                        t.forEach(e => e.removeAttribute("data-in"));
                        let r = new IntersectionObserver(e => {
                            for (let t of e)
                                t.isIntersecting && (t.target.setAttribute("data-in", ""),
                                    r.unobserve(t.target))
                        }
                            , {
                                root: e,
                                rootMargin: "0px 0px -12% 0px",
                                threshold: .12
                            });
                        return t.forEach(e => r.observe(e)),
                            () => r.disconnect()
                    }
                        , [x, i]);
            let w = i?.more
                , y = i ? a.indexOf(i) : -1
                , _ = a.length > 1 && y >= 0 ? a[(y + 1) % a.length] : null
                , b = i?.href?.includes("vimeo.com");
            return (0,
                t.jsxs)("div", {
                    className: p.default.case,
                    "data-open": x || void 0,
                    "data-tone": o,
                    inert: !x,
                    children: [(0,
                        t.jsx)("button", {
                            type: "button",
                            className: p.default.caseShade,
                            onClick: n,
                            "aria-label": "Close the case",
                            tabIndex: -1
                        }), (0,
                            t.jsxs)("div", {
                                className: p.default.caseSheet,
                                "data-rich": !!w?.parts || void 0,
                                role: "dialog",
                                "aria-modal": "true",
                                "aria-label": i ? `${i.label}: case` : void 0,
                                children: [(0,
                                    t.jsxs)("div", {
                                        className: p.default.caseBar,
                                        children: [(0,
                                            t.jsxs)("span", {
                                                children: ["Case", y >= 0 && a.length > 1 ? ` ${y + 1} / ${a.length}` : "", w ? ` \xb7 ${w.year}` : ""]
                                            }), (0,
                                                t.jsxs)("button", {
                                                    type: "button",
                                                    ref: f,
                                                    onClick: n,
                                                    children: ["Close ", (0,
                                                        t.jsx)("span", {
                                                            "aria-hidden": !0,
                                                            children: "✕"
                                                        })]
                                                })]
                                    }), (0,
                                        t.jsx)("div", {
                                            className: p.default.caseScroll,
                                            ref: v,
                                            "data-case-scroll": !0,
                                            children: i && w && (0,
                                                t.jsxs)(t.Fragment, {
                                                    children: [(0,
                                                        t.jsx)("h2", {
                                                            className: p.default.caseTitle,
                                                            children: (0,
                                                                t.jsx)(m, {
                                                                    text: i.label,
                                                                    delay: .22 * !!x,
                                                                    step: .025
                                                                })
                                                        }), w.cover ? (0,
                                                            t.jsx)("div", {
                                                                className: p.default.caseCover,
                                                                "data-reveal": !0,
                                                                children: (0,
                                                                    t.jsx)("div", {
                                                                        className: p.default.caseStage,
                                                                        children: w.cover.slice(0, 3).map((e, r) => (0,
                                                                            t.jsx)("img", {
                                                                                src: e.src,
                                                                                alt: e.alt,
                                                                                width: 828,
                                                                                height: 1738,
                                                                                "data-at": r,
                                                                                decoding: "async"
                                                                            }, e.src))
                                                                    })
                                                            }) : (0,
                                                                t.jsx)("div", {
                                                                    className: p.default.caseMedia,
                                                                    children: c && w.video ? (0,
                                                                        t.jsx)("iframe", {
                                                                            src: `https://player.vimeo.com/video/${w.video.id}?h=${w.video.hash}&autoplay=1&muted=1&loop=1&dnt=1&title=0&byline=0&portrait=0`,
                                                                            title: `${i.label}: screen recording`,
                                                                            allow: "autoplay; fullscreen; picture-in-picture",
                                                                            allowFullScreen: !0
                                                                        }) : (0,
                                                                            t.jsxs)(t.Fragment, {
                                                                                children: [i.image && (0,
                                                                                    t.jsx)("img", {
                                                                                        src: i.image,
                                                                                        alt: `${i.label}: screenshot`
                                                                                    }), w.video && (0,
                                                                                        t.jsxs)("button", {
                                                                                            type: "button",
                                                                                            className: p.default.casePlay,
                                                                                            onClick: () => d(!0),
                                                                                            children: [(0,
                                                                                                t.jsx)("span", {
                                                                                                    "aria-hidden": !0,
                                                                                                    children: "▶"
                                                                                                }), " Play the recording"]
                                                                                        })]
                                                                            })
                                                                }), (0,
                                                                    t.jsxs)("dl", {
                                                                        className: p.default.caseFacts,
                                                                        children: [(0,
                                                                            t.jsxs)("div", {
                                                                                children: [(0,
                                                                                    t.jsx)("dt", {
                                                                                        children: "Role"
                                                                                    }), (0,
                                                                                        t.jsx)("dd", {
                                                                                            children: w.role
                                                                                        })]
                                                                            }), (0,
                                                                                t.jsxs)("div", {
                                                                                    children: [(0,
                                                                                        t.jsx)("dt", {
                                                                                            children: "Year"
                                                                                        }), (0,
                                                                                            t.jsx)("dd", {
                                                                                                children: w.year
                                                                                            })]
                                                                                }), (0,
                                                                                    t.jsxs)("div", {
                                                                                        children: [(0,
                                                                                            t.jsx)("dt", {
                                                                                                children: "Stack"
                                                                                            }), (0,
                                                                                                t.jsx)("dd", {
                                                                                                    children: w.stack.join(" · ")
                                                                                                })]
                                                                                    })]
                                                                    }), (0,
                                                                        t.jsx)("div", {
                                                                            className: p.default.caseStory,
                                                                            children: w.story.map(e => (0,
                                                                                t.jsx)("p", {
                                                                                    children: e
                                                                                }, e))
                                                                        }), w.parts?.map(e => (0,
                                                                            t.jsxs)("section", {
                                                                                className: p.default.casePart,
                                                                                "data-kind": e.kind,
                                                                                children: [(0,
                                                                                    t.jsxs)("header", {
                                                                                        className: p.default.casePartHead,
                                                                                        "data-reveal": !0,
                                                                                        children: [(0,
                                                                                            t.jsx)("h3", {
                                                                                                children: e.label
                                                                                            }), e.lead && (0,
                                                                                                t.jsx)("p", {
                                                                                                    children: e.lead
                                                                                                })]
                                                                                    }), e.screens.map((r, a) => (0,
                                                                                        t.jsxs)("figure", {
                                                                                            className: p.default.caseScene,
                                                                                            "data-flip": a % 2 == 1 || void 0,
                                                                                            "data-reveal": !0,
                                                                                            children: [(0,
                                                                                                t.jsx)("div", {
                                                                                                    className: p.default.caseStage,
                                                                                                    children: (0,
                                                                                                        t.jsx)("img", {
                                                                                                            src: r.src,
                                                                                                            alt: r.alt,
                                                                                                            width: "phone" === e.kind ? 828 : 1920,
                                                                                                            height: "phone" === e.kind ? 1738 : 1202,
                                                                                                            loading: "lazy",
                                                                                                            decoding: "async"
                                                                                                        })
                                                                                                }), (0,
                                                                                                    t.jsxs)("figcaption", {
                                                                                                        children: [(0,
                                                                                                            t.jsx)("span", {
                                                                                                                children: String(a + 1).padStart(2, "0")
                                                                                                            }), (0,
                                                                                                                t.jsx)("h4", {
                                                                                                                    children: r.title
                                                                                                                }), (0,
                                                                                                                    t.jsx)("p", {
                                                                                                                        children: r.text
                                                                                                                    })]
                                                                                                    })]
                                                                                        }, r.src))]
                                                                            }, e.label)), (0,
                                                                                t.jsxs)("div", {
                                                                                    className: p.default.caseFoot,
                                                                                    children: [i.href && (0,
                                                                                        t.jsxs)("a", {
                                                                                            href: i.href,
                                                                                            target: "_blank",
                                                                                            rel: "noreferrer",
                                                                                            onClick: () => (0,
                                                                                                s.track)("project_link_clicked", {
                                                                                                    project: i.label,
                                                                                                    place: "case"
                                                                                                }),
                                                                                            children: [b ? "Watch on Vimeo" : "Open the site", " ", (0,
                                                                                                t.jsx)("span", {
                                                                                                    "aria-hidden": !0,
                                                                                                    children: "↗"
                                                                                                })]
                                                                                        }), _ && (0,
                                                                                            t.jsxs)("button", {
                                                                                                type: "button",
                                                                                                onClick: () => l(_),
                                                                                                children: ["Next case: ", _.label, " ", (0,
                                                                                                    t.jsx)("span", {
                                                                                                        "aria-hidden": !0,
                                                                                                        children: "→"
                                                                                                    })]
                                                                                            })]
                                                                                })]
                                                })
                                        }, i?.label)]
                            })]
                })
        }
        var f = e.i(95393)
            , v = e.i(90874)
            , g = o;
        let x = new g.Vector3;
        function w(e, t, r, a, o, l) {
            let n = 2 * Math.PI * o / 4
                , i = Math.max(l - 2 * o, 0)
                , s = Math.PI / 4;
            x.copy(t),
                x[a] = 0,
                x.normalize();
            let u = .5 * n / (n + i)
                , c = 1 - x.angleTo(e) / s;
            return 1 === Math.sign(x[r]) ? c * u : i / (n + i) + u + u * (1 - c)
        }
        class y extends g.BoxGeometry {
            constructor(e = 1, t = 1, r = 1, a = 2, o = .1) {
                const l = 2 * a + 1;
                if (o = Math.min(e / 2, t / 2, r / 2, o),
                    super(1, 1, 1, l, l, l),
                    this.type = "RoundedBoxGeometry",
                    this.parameters = {
                        width: e,
                        height: t,
                        depth: r,
                        segments: a,
                        radius: o
                    },
                    1 === l)
                    return;
                const n = this.toNonIndexed();
                this.index = null,
                    this.attributes.position = n.attributes.position,
                    this.attributes.normal = n.attributes.normal,
                    this.attributes.uv = n.attributes.uv;
                const i = new g.Vector3
                    , s = new g.Vector3
                    , u = new g.Vector3(e, t, r).divideScalar(2).subScalar(o)
                    , c = this.attributes.position.array
                    , d = this.attributes.normal.array
                    , m = this.attributes.uv.array
                    , p = c.length / 6
                    , h = new g.Vector3
                    , f = .5 / l;
                for (let a = 0, l = 0; a < c.length; a += 3,
                    l += 2)
                    switch (i.fromArray(c, a),
                    s.copy(i),
                    s.x -= Math.sign(s.x) * f,
                    s.y -= Math.sign(s.y) * f,
                    s.z -= Math.sign(s.z) * f,
                    s.normalize(),
                    c[a + 0] = u.x * Math.sign(i.x) + s.x * o,
                    c[a + 1] = u.y * Math.sign(i.y) + s.y * o,
                    c[a + 2] = u.z * Math.sign(i.z) + s.z * o,
                    d[a + 0] = s.x,
                    d[a + 1] = s.y,
                    d[a + 2] = s.z,
                    Math.floor(a / p)) {
                        case 0:
                            h.set(1, 0, 0),
                                m[l + 0] = w(h, s, "z", "y", o, r),
                                m[l + 1] = 1 - w(h, s, "y", "z", o, t);
                            break;
                        case 1:
                            h.set(-1, 0, 0),
                                m[l + 0] = 1 - w(h, s, "z", "y", o, r),
                                m[l + 1] = 1 - w(h, s, "y", "z", o, t);
                            break;
                        case 2:
                            h.set(0, 1, 0),
                                m[l + 0] = 1 - w(h, s, "x", "z", o, e),
                                m[l + 1] = w(h, s, "z", "x", o, r);
                            break;
                        case 3:
                            h.set(0, -1, 0),
                                m[l + 0] = 1 - w(h, s, "x", "z", o, e),
                                m[l + 1] = 1 - w(h, s, "z", "x", o, r);
                            break;
                        case 4:
                            h.set(0, 0, 1),
                                m[l + 0] = 1 - w(h, s, "x", "y", o, e),
                                m[l + 1] = 1 - w(h, s, "y", "x", o, t);
                            break;
                        case 5:
                            h.set(0, 0, -1),
                                m[l + 0] = w(h, s, "x", "y", o, e),
                                m[l + 1] = 1 - w(h, s, "y", "x", o, t)
                    }
            }
            static fromJSON(e) {
                return new y(e.width, e.height, e.depth, e.segments, e.radius)
            }
        }
        function _(e) {
            let t, r, a, l = -1, n = 0;
            for (let o = 0; o < e.length; ++o) {
                let i = e[o];
                if (void 0 === t && (t = i.array.constructor),
                    t !== i.array.constructor)
                    return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),
                        null;
                if (void 0 === r && (r = i.itemSize),
                    r !== i.itemSize)
                    return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),
                        null;
                if (void 0 === a && (a = i.normalized),
                    a !== i.normalized)
                    return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),
                        null;
                if (-1 === l && (l = i.gpuType),
                    l !== i.gpuType)
                    return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),
                        null;
                n += i.count * r
            }
            let i = new t(n)
                , s = new o.BufferAttribute(i, r, a)
                , u = 0;
            for (let t = 0; t < e.length; ++t) {
                let a = e[t];
                if (a.isInterleavedBufferAttribute) {
                    let e = u / r;
                    for (let t = 0, o = a.count; t < o; t++)
                        for (let o = 0; o < r; o++) {
                            let r = a.getComponent(t, o);
                            s.setComponent(t + e, o, r)
                        }
                } else
                    i.set(a.array, u);
                u += a.count * r
            }
            return void 0 !== l && (s.gpuType = l),
                s
        }
        let b = {
            Email: "M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.548l6.545-4.91 1.528-1.145C21.69 2.28 24 3.434 24 5.457z",
            GitHub: "M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12",
            Telegram: "M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z",
            LinkedIn: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z",
            Instagram: "M12 0C8.74 0 8.333.015 7.053.072 5.775.132 4.905.333 4.14.63c-.789.306-1.459.717-2.126 1.384S.935 3.35.63 4.14C.333 4.905.131 5.775.072 7.053.012 8.333 0 8.74 0 12s.015 3.667.072 4.947c.06 1.277.261 2.148.558 2.913.306.788.717 1.459 1.384 2.126.667.666 1.336 1.079 2.126 1.384.766.296 1.636.499 2.913.558C8.333 23.988 8.74 24 12 24s3.667-.015 4.947-.072c1.277-.06 2.148-.262 2.913-.558.788-.306 1.459-.718 2.126-1.384.666-.667 1.079-1.335 1.384-2.126.296-.765.499-1.636.558-2.913.06-1.28.072-1.687.072-4.947s-.015-3.667-.072-4.947c-.06-1.277-.262-2.149-.558-2.913-.306-.789-.718-1.459-1.384-2.126C21.319 1.347 20.651.935 19.86.63c-.765-.297-1.636-.499-2.913-.558C15.667.012 15.26 0 12 0zm0 2.16c3.203 0 3.585.016 4.85.071 1.17.055 1.805.249 2.227.415.562.217.96.477 1.382.896.419.42.679.819.896 1.381.164.422.36 1.057.413 2.227.057 1.266.07 1.646.07 4.85s-.015 3.585-.074 4.85c-.061 1.17-.256 1.805-.421 2.227-.224.562-.479.96-.899 1.382-.419.419-.824.679-1.38.896-.42.164-1.065.36-2.235.413-1.274.057-1.649.07-4.859.07-3.211 0-3.586-.015-4.859-.074-1.171-.061-1.816-.256-2.236-.421-.569-.224-.96-.479-1.379-.899-.421-.419-.69-.824-.9-1.38-.165-.42-.359-1.065-.42-2.235-.045-1.26-.061-1.649-.061-4.844 0-3.196.016-3.586.061-4.861.061-1.17.255-1.814.42-2.234.21-.57.479-.96.9-1.381.419-.419.81-.689 1.379-.898.42-.166 1.051-.361 2.221-.421 1.275-.045 1.65-.06 4.859-.06l.045.03zm0 3.678c-3.405 0-6.162 2.76-6.162 6.162 0 3.405 2.76 6.162 6.162 6.162 3.405 0 6.162-2.76 6.162-6.162 0-3.405-2.76-6.162-6.162-6.162zM12 16c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4zm7.846-10.405c0 .795-.646 1.44-1.44 1.44-.795 0-1.44-.646-1.44-1.44 0-.794.646-1.439 1.44-1.439.793-.001 1.44.645 1.44 1.439z"
        }
            , M = `
  uniform vec2 uCenter, uScreen;
  uniform float uProgress, uCell, uPolA, uPolB;
  /** 0 — тёмный фон в этой точке экрана, 1 — светлый */
  float paperAt(vec2 frag) {
    vec2 cell = (floor(frag / uCell) + 0.5) * uCell;
    float sweep = 0.82 * (1.0 - cell.x / uScreen.x) + 0.18 * (cell.y / uScreen.y);
    float grow = clamp((uProgress - sweep * 0.62) / 0.38, 0.0, 1.0);
    float r = grow * grow * (3.0 - 2.0 * grow) * uCell * 0.74;
    float inside = 1.0 - smoothstep(r - 1.0, r + 1.0, distance(frag, cell));
    return mix(uPolA, uPolB, inside);
  }
`
            , z = "vec3(0.047, 0.047, 0.051)"
            , C = "vec3(0.953, 0.953, 0.941)"
            , j = "vec3(1.0, 0.45, 0.06)"
            , S = e => "phone" === e || "tall" === e;
        function A(e, t) {
            return 1 - 2 * (Math.min(28, Math.max(16, .02 * t)) + ("low" === e ? Math.min(.26 * t, 240) : Math.min(.25 * t, 360))) / t
        }
        let P = () => ({
            wipe: {
                uCenter: {
                    value: new o.Vector2
                },
                uScreen: {
                    value: new o.Vector2(1, 1)
                },
                uProgress: {
                    value: 0
                },
                uCell: {
                    value: 24
                },
                uPolA: {
                    value: 0
                },
                uPolB: {
                    value: 0
                }
            },
            x: 0,
            y: 0,
            scale: 1,
            smooth: 0,
            mode: "wide",
            slot: new o.Vector3,
            titleWidth: .5,
            intro: 0,
            parts: 0,
            spin: 0,
            keep: 1
        })
            , E = new o.Matrix4
            , T = new o.Ray
            , k = new o.Vector3;
        function N(e, t) {
            let r = this.userData.hitBox ?? this.geometry.boundingBox;
            !r || (E.copy(this.matrixWorld).invert(),
                T.copy(e.ray).applyMatrix4(E),
                T.intersectBox(r, k) && (k.applyMatrix4(this.matrixWorld),
                    t.push({
                        distance: e.ray.origin.distanceTo(k),
                        point: k.clone(),
                        object: this
                    })))
        }
        let { damp: F, clamp: R } = o.MathUtils
            , B = () => { }
            , W = e => "function" == typeof window.requestIdleCallback ? window.requestIdleCallback(e, {
                timeout: 200
            }) : setTimeout(e, 16)
            , V = new o.Vector3(0, 0, 1)
            , L = `
  attribute float aTone;
  varying vec3 vNormal;
  varying float vTone;
  void main() {
    vNormal = normalize(normalMatrix * normal);
    vTone = aTone;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`
            , $ = `
  ${M}
  uniform float uHot;
  varying vec3 vNormal;
  varying float vTone;
  void main() {
    float paper = paperAt(gl_FragCoord.xy);
    vec3 bg = mix(${z}, ${C}, paper);
    vec3 body = mix(mix(${C}, ${z}, paper), ${j}, uHot);
    vec3 n = normalize(vNormal);
    float light = clamp(dot(n, normalize(vec3(-0.4, 0.7, 0.6))), 0.0, 1.0);
    // ножки наполовину к фону, скруглённые бока чуть темнее лица
    vec3 color = mix(bg, body, mix(0.5, 1.0, vTone));
    color = mix(color, bg, (1.0 - light) * 0.3 * (1.0 - abs(n.z)));
    gl_FragColor = vec4(color, 1.0);
  }
`
            , I = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`
            , J = `
  ${M}
  uniform sampler2D uMap;
  uniform float uHot;
  varying vec2 vUv;
  void main() {
    float a = texture2D(uMap, vUv).a;
    if (a < 0.02) discard;
    vec3 bg = mix(${z}, ${C}, paperAt(gl_FragCoord.xy));
    gl_FragColor = vec4(mix(bg, ${z}, uHot), a);
  }
`;
        function H({ shared: e, stage: a }) {
            let [l, n] = (0,
                r.useState)(null)
                , u = (0,
                    v.useThree)(e => e.gl)
                , c = (0,
                    r.useMemo)(() => ({
                        plane: new o.Plane,
                        hit: new o.Vector3,
                        target: new o.Vector3,
                        prev: new o.Vector3,
                        still: !1,
                        clocks: [],
                        held: []
                    }), []);
            (0,
                r.useEffect)(() => {
                    c.still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
                    let e = !1
                        , t = []
                        , r = getComputedStyle(document.documentElement).getPropertyValue("--font-mono").trim() || "monospace";
                    return document.fonts.load(`600 44px ${r}`).then(() => {
                        if (e)
                            return;
                        let l = (e, t, r, l, n, i, s, c) => {
                            u.initTexture(n);
                            let d = {
                                value: 0
                            }
                                , m = new o.Mesh(function (e, t = .07) {
                                    let r = (e, t) => {
                                        let r = e.index ? e.toNonIndexed() : e;
                                        return r.setAttribute("aTone", new o.Float32BufferAttribute(new Float32Array(r.attributes.position.count).fill(t), 1)),
                                            r !== e && e.dispose(),
                                            r
                                    }
                                        , a = [r(new y(e, t, .022, 3, .01), 1)]
                                        , l = Math.max(2, Math.floor((e - .04) / .026));
                                    for (let n = 0; n < l; n++) {
                                        let i = (n / (l - 1) - .5) * (e - .05);
                                        for (let e of [-1, 1]) {
                                            let l = new o.BoxGeometry(.011, .024, .005);
                                            l.translate(i, e * (t / 2 + .008), -.0044),
                                                a.push(r(l, 0))
                                        }
                                    }
                                    let n = function (e, t = !1) {
                                        let r = null !== e[0].index
                                            , a = new Set(Object.keys(e[0].attributes))
                                            , l = new Set(Object.keys(e[0].morphAttributes))
                                            , n = {}
                                            , i = {}
                                            , s = e[0].morphTargetsRelative
                                            , u = new o.BufferGeometry
                                            , c = 0;
                                        for (let o = 0; o < e.length; ++o) {
                                            let d = e[o]
                                                , m = 0;
                                            if (r !== (null !== d.index))
                                                return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + o + ". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),
                                                    null;
                                            for (let e in d.attributes) {
                                                if (!a.has(e))
                                                    return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + o + '. All geometries must have compatible attributes; make sure "' + e + '" attribute exists among all geometries, or in none of them.'),
                                                        null;
                                                void 0 === n[e] && (n[e] = []),
                                                    n[e].push(d.attributes[e]),
                                                    m++
                                            }
                                            if (m !== a.size)
                                                return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + o + ". Make sure all geometries have the same number of attributes."),
                                                    null;
                                            if (s !== d.morphTargetsRelative)
                                                return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + o + ". .morphTargetsRelative must be consistent throughout all geometries."),
                                                    null;
                                            for (let e in d.morphAttributes) {
                                                if (!l.has(e))
                                                    return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + o + ".  .morphAttributes must be consistent throughout all geometries."),
                                                        null;
                                                void 0 === i[e] && (i[e] = []),
                                                    i[e].push(d.morphAttributes[e])
                                            }
                                            if (t) {
                                                let e;
                                                if (r)
                                                    e = d.index.count;
                                                else {
                                                    if (void 0 === d.attributes.position)
                                                        return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + o + ". The geometry must have either an index or a position attribute"),
                                                            null;
                                                    e = d.attributes.position.count
                                                }
                                                u.addGroup(c, e, o),
                                                    c += e
                                            }
                                        }
                                        if (r) {
                                            let t = 0
                                                , r = [];
                                            for (let a = 0; a < e.length; ++a) {
                                                let o = e[a].index;
                                                for (let e = 0; e < o.count; ++e)
                                                    r.push(o.getX(e) + t);
                                                t += e[a].attributes.position.count
                                            }
                                            u.setIndex(r)
                                        }
                                        for (let e in n) {
                                            let t = _(n[e]);
                                            if (!t)
                                                return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the " + e + " attribute."),
                                                    null;
                                            u.setAttribute(e, t)
                                        }
                                        for (let e in i) {
                                            let t = i[e][0].length;
                                            if (0 !== t) {
                                                u.morphAttributes = u.morphAttributes || {},
                                                    u.morphAttributes[e] = [];
                                                for (let r = 0; r < t; ++r) {
                                                    let t = [];
                                                    for (let a = 0; a < i[e].length; ++a)
                                                        t.push(i[e][a][r]);
                                                    let a = _(t);
                                                    if (!a)
                                                        return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the " + e + " morphAttribute."),
                                                            null;
                                                    u.morphAttributes[e].push(a)
                                                }
                                            }
                                        }
                                        return u
                                    }(a);
                                    return a.forEach(e => e.dispose()),
                                        n
                                }(i, s), new o.ShaderMaterial({
                                    vertexShader: L,
                                    fragmentShader: $,
                                    uniforms: {
                                        ...a.wipe,
                                        uHot: d
                                    }
                                }))
                                , p = new o.Mesh(new o.PlaneGeometry(i, s), new o.ShaderMaterial({
                                    vertexShader: I,
                                    fragmentShader: J,
                                    uniforms: {
                                        ...a.wipe,
                                        uHot: d,
                                        uMap: {
                                            value: n
                                        }
                                    },
                                    transparent: !0,
                                    depthWrite: !1
                                }));
                            m.geometry.computeBoundingBox(),
                                m.userData.hitBox = m.geometry.boundingBox.clone().expandByVector(new o.Vector3(.02, .03, .03)),
                                p.position.z = .0118,
                                p.raycast = B;
                            let h = new o.Group;
                            return h.add(m, p),
                                h.visible = !1,
                            {
                                key: e,
                                href: c,
                                stop: t,
                                index: r,
                                count: l,
                                phase: Math.random() * Math.PI * 2,
                                group: h,
                                body: m,
                                hot: d,
                                pos: new o.Vector3,
                                vel: new o.Vector3,
                                flip: 0,
                                flipVel: 0,
                                present: 0,
                                wait: 0,
                                fresh: 2,
                                on: !1,
                                hover: !1,
                                drag: !1,
                                moved: 0,
                                dragTo: new o.Vector3,
                                dispose: () => {
                                    m.geometry.dispose(),
                                        m.material.dispose(),
                                        p.geometry.dispose(),
                                        p.material.dispose(),
                                        n.dispose()
                                }
                            }
                        }
                            , s = i.CONTACTS.filter(e => b[e.label])
                            , c = [...i.CHAPTERS.map((e, t) => () => e.stack.map((a, n) => {
                                let i, s, u, c, { texture: d, length: m } = (s = (i = document.createElement("canvas")).getContext("2d"),
                                    s.font = u = `600 44px ${r}`,
                                    i.width = Math.ceil(s.measureText(a).width + 118),
                                    i.height = 96,
                                    s.font = u,
                                    s.fillStyle = "#fff",
                                    s.textBaseline = "middle",
                                    s.fillText(a, 72, 50),
                                    s.globalAlpha = .55,
                                    s.beginPath(),
                                    s.arc(38, 48, 9, 0, 2 * Math.PI),
                                    s.fill(),
                                    (c = new o.CanvasTexture(i)).anisotropy = 4,
                                {
                                    texture: c,
                                    length: .07 * i.width / 96
                                });
                                return l(`${e.id}-${a}`, t + 1, n, e.stack.length, d, m, .07)
                            }
                            )), () => s.map((e, t) => {
                                var r;
                                let a, n, u;
                                return l(`contact-${e.label}`, i.CHAPTERS.length + 1, t, s.length, (r = b[e.label],
                                    (a = document.createElement("canvas")).width = a.height = 192,
                                    n = a.getContext("2d"),
                                    n.translate(80.64000000000001 / 2, 80.64000000000001 / 2),
                                    n.scale(4.64, 4.64),
                                    n.fillStyle = "#fff",
                                    n.fill(new Path2D(r)),
                                    (u = new o.CanvasTexture(a)).anisotropy = 4,
                                    u), .125, .125, e.href)
                            }
                            )]
                            , d = () => {
                                if (e)
                                    return;
                                let r = c.shift();
                                r && (n(t = [...t, ...r()]),
                                    c.length === i.CHAPTERS.length && a.parts++,
                                    W(d))
                            }
                            ;
                        d()
                    }
                    ),
                        () => {
                            e = !0,
                                t.forEach(e => e.dispose())
                        }
                }
                    , [a, c, u]);
            let d = e => document.body.style.cursor = e;
            return (0,
                f.useFrame)((e, t) => {
                    if (!l)
                        return;
                    let r = Math.min(t, 1 / 30)
                        , o = c.still ? 0 : e.clock.elapsedTime
                        , n = S(a.mode)
                        , i = a.scale * (n ? .5 : .66)
                        , s = .78 * a.scale
                        , u = c.target
                        , { clocks: d, held: m } = c;
                    for (let e of (m.fill(!1),
                        l))
                        e.on && (e.hover || e.drag) && (m[e.stop] = !0);
                    for (let e of l)
                        0 === e.index && (d[e.stop] ??= 0,
                            c.still || !e.on || m[e.stop] || (d[e.stop] += r));
                    for (let e of l) {
                        if (e.fresh > 0) {
                            e.fresh--,
                                e.group.visible = e.fresh > 0,
                                e.group.position.set(a.x, a.y, -.5),
                                e.group.scale.setScalar(1e-4);
                            continue
                        }
                        let t = .38 > Math.abs(a.smooth - e.stop);
                        if (t && !e.on) {
                            let t = e.count > 1 ? e.index / (e.count - 1) - .5 : 0;
                            e.pos.copy(a.slot).add(u.set(t * a.titleWidth * .8, 0, 0)),
                                e.vel.set((Math.random() - .5) * .6, 1.4 + .6 * Math.random(), .3).multiplyScalar(a.scale),
                                e.flipVel = 10 + 6 * Math.random(),
                                e.wait = c.still ? 0 : .12 + .07 * e.index,
                                e.present = 0
                        }
                        if (!t && e.on && (u.set(e.pos.x - a.x, .4, e.pos.z).normalize().multiplyScalar(2 * a.scale),
                            e.vel.add(u),
                            e.drag = !1),
                            e.on = t,
                            e.wait > 0) {
                            e.wait -= r,
                                e.group.visible = !1;
                            continue
                        }
                        e.present = F(e.present, +!!t, t ? 6 : 7, r);
                        let l = e.present > .01;
                        if (e.group.visible = l,
                            e.body.raycast = l && t ? N : B,
                            !l)
                            continue;
                        let m = e.index / e.count * Math.PI * 2 + .16 * d[e.stop] + .9 * e.stop;
                        if (u.set(a.x + Math.cos(m) * i, a.y + a.scale * (.1 - .19 * Math.sin(m) + .04 * Math.sin(.9 * o + e.phase)), Math.sin(m) * s),
                            e.drag) {
                            let t = c.prev.copy(e.pos);
                            e.pos.x = F(e.pos.x, e.dragTo.x, 30, r),
                                e.pos.y = F(e.pos.y, e.dragTo.y, 30, r),
                                e.pos.z = F(e.pos.z, e.dragTo.z, 30, r),
                                e.vel.copy(e.pos).sub(t).divideScalar(r)
                        } else {
                            let a = 14 * !!t;
                            e.vel.x += ((u.x - e.pos.x) * a - 3.6 * e.vel.x) * r,
                                e.vel.y += ((u.y - e.pos.y) * a - 3.6 * e.vel.y) * r,
                                e.vel.z += ((u.z - e.pos.z) * a - 3.6 * e.vel.z) * r,
                                e.pos.addScaledVector(e.vel, r)
                        }
                        let p = Math.round(e.flip / (2 * Math.PI)) * Math.PI * 2;
                        e.flipVel += ((p - e.flip) * 18 - 4.5 * e.flipVel) * r,
                            e.flip += e.flipVel * r,
                            e.hot.value = F(e.hot.value, e.hover || e.drag ? 1 : 0, 10, r),
                            e.group.position.copy(e.pos),
                            e.group.rotation.set(e.flip + .14 * Math.sin(.8 * o + e.phase), -(.45 * Math.cos(m)), .1 * Math.sin(.6 * o + e.phase));
                        let h = 1 - Math.pow(1 - e.present, 3);
                        e.group.scale.setScalar(a.scale * (n ? .72 : .85) * h * (1 + .15 * e.hot.value))
                    }
                }
                ),
                (0,
                    t.jsx)(t.Fragment, {
                        children: l?.map(r => (0,
                            t.jsx)("primitive", {
                                object: r.group,
                                ...{
                                    onPointerOver: e => {
                                        e.stopPropagation(),
                                            r.hover = !0,
                                            r.drag || d(r.href ? "pointer" : "grab")
                                    }
                                    ,
                                    onPointerOut: () => {
                                        r.hover = !1,
                                            r.drag || d("")
                                    }
                                    ,
                                    onPointerDown: t => {
                                        t.stopPropagation(),
                                            t.target.setPointerCapture(t.pointerId),
                                            r.drag = !0,
                                            r.moved = 0,
                                            c.plane.set(V, -Math.max(r.pos.z, .9 * a.scale)),
                                            e.current.grabbing = !0,
                                            r.dragTo.copy(r.pos),
                                            t.ray.intersectPlane(c.plane, c.hit) && r.dragTo.copy(c.hit),
                                            document.body.style.userSelect = "none",
                                            d("grabbing")
                                    }
                                    ,
                                    onPointerMove: e => {
                                        r.drag && (r.moved += Math.abs(e.nativeEvent.movementX) + Math.abs(e.nativeEvent.movementY),
                                            e.ray.intersectPlane(c.plane, c.hit) && r.dragTo.copy(c.hit))
                                    }
                                    ,
                                    onPointerUp: t => {
                                        r.drag && (t.target.releasePointerCapture(t.pointerId),
                                            r.drag = !1,
                                            e.current.grabbing = !1,
                                            r.flipVel += r.moved < 5 ? 15 : R(7 * r.vel.length(), 0, 22),
                                            r.moved >= 5 && (0,
                                                s.trackOnce)("chip_dragged", {
                                                    chip: r.key
                                                }),
                                            r.href && r.moved < 5 && ((0,
                                                s.track)("contact_clicked", {
                                                    channel: r.key.replace("contact-", ""),
                                                    place: "chip"
                                                }),
                                                r.href.startsWith("mailto:") ? window.location.href = r.href : window.open(r.href, "_blank", "noopener,noreferrer")),
                                            document.body.style.userSelect = "",
                                            d(r.hover ? r.href ? "pointer" : "grab" : ""))
                                    }
                                    ,
                                    onPointerCancel: () => {
                                        r.drag = !1,
                                            e.current.grabbing = !1,
                                            document.body.style.userSelect = "",
                                            d("")
                                    }
                                }
                            }, r.key))
                    })
        }
        var O = e.i(78801);
        let G = [{
            count: 1e5,
            file: "/models/portrait-dots-100k.bin",
            media: "(pointer: coarse) and (max-device-width: 599px), (pointer: coarse) and (max-device-height: 599px)"
        }, {
            count: 14e4,
            file: "/models/portrait-dots-140k.bin",
            media: "(pointer: coarse) and (min-device-width: 600px) and (min-device-height: 600px)"
        }, {
            count: 2e5,
            file: "/models/portrait-dots.bin",
            media: "not all and (pointer: coarse)"
        }]
            , { clamp: D, damp: q, smoothstep: U } = o.MathUtils
            , Y = `
  ${M}
  varying float vAlpha, vTaxi;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;
    float paper = paperAt(gl_FragCoord.xy);
    vec3 dot = mix(${C}, ${z}, paper);
    // оранжевый один на обеих сторонах
    vec3 color = mix(dot, ${j}, vTaxi);
    float alpha = vAlpha * mix(1.0, 1.55, paper) + vTaxi * 0.5;
    gl_FragColor = vec4(color, clamp(alpha, 0.0, 1.0) * (1.0 - smoothstep(0.25, 0.5, d)));
  }
`
            , X = `
  void main() {
    gl_Position = vec4(position.xy, 0.999, 1.0);
  }
`
            , K = `
  ${M}
  uniform float uFlash;
  void main() {
    vec3 color = mix(${z}, ${C}, paperAt(gl_FragCoord.xy));
    // вспышка из центра в момент взрыва
    float glow = 1.0 - smoothstep(0.0, 900.0, distance(gl_FragCoord.xy, uCenter));
    gl_FragColor = vec4(color + uFlash * glow * 0.28, 1.0);
  }
`
            , Z = {
                portrait: !0,
                twist: .62
            };
        function Q({ shared: a, stage: l, onStation: n, onReady: i }) {
            let [s, u] = (0,
                r.useState)(null)
                , c = (0,
                    r.useRef)([])
                , d = (0,
                    r.useRef)([])
                , m = (0,
                    r.useRef)(!1)
                , p = (0,
                    r.useRef)([])
                , h = (0,
                    r.useRef)({
                        segment: -1,
                        active: -1,
                        smooth: 0,
                        pitch: 0,
                        yaw: 0,
                        scale: 1,
                        x: 0,
                        y: 0,
                        mouseOn: 0,
                        placed: !1,
                        warm: 0,
                        pulse: 0
                    })
                , v = (0,
                    r.useRef)({
                        t: 0,
                        collapse: 0,
                        burst: 0,
                        after: 0,
                        spin: 0,
                        loaded: !1,
                        told: !1
                    })
                , g = (0,
                    r.useRef)({
                        ray: new o.Raycaster,
                        plane: new o.Plane(new o.Vector3(0, 0, 1), 0),
                        v: new o.Vector3,
                        ndc: new o.Vector3
                    })
                , { wipe: x } = l
                , w = (0,
                    r.useMemo)(() => {
                        let e = new o.Mesh(new o.PlaneGeometry(2, 2), new o.ShaderMaterial({
                            vertexShader: X,
                            fragmentShader: K,
                            uniforms: {
                                ...x,
                                uFlash: {
                                    value: 0
                                }
                            },
                            depthTest: !1,
                            depthWrite: !1
                        }));
                        return e.frustumCulled = !1,
                            e.renderOrder = -1,
                            e
                    }
                        , [x, l]);
            return (0,
                r.useEffect)(() => {
                    let t;
                    m.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
                    let r = !1
                        , a = function () {
                            let e = window;
                            if (e.__portrait)
                                return e.__portrait;
                            let { count: t, file: r } = G.find(e => window.matchMedia(e.media).matches) ?? G[2]
                                , a = fetch(r).then(e => {
                                    if (!e.ok)
                                        throw Error(`portrait ${e.status}`);
                                    return e.arrayBuffer()
                                }
                                );
                            return e.__portrait = {
                                count: t,
                                file: r,
                                data: a
                            }
                        }()
                        , n = a.count
                        , i = new o.BufferGeometry;
                    for (let [e, t] of [["position", 3], ["aLum", 1]])
                        i.setAttribute(e, new o.BufferAttribute(new Float32Array(n * t), t));
                    let s = new o.DataTexture(new Float32Array(4), 1, 1, o.RGBAFormat, o.FloatType)
                        , h = new Float32Array(4 * n);
                    for (let e = 0; e < h.length; e++)
                        h[e] = Math.random();
                    i.setAttribute("aRand", new o.BufferAttribute(h, 4));
                    let f = new o.ShaderMaterial({
                        vertexShader: (t = Math.ceil(n / 1024),
                            `
  attribute vec4 aRand;
  // предметы целиком в текстурах: переход не гоняет мегабайты в видеокарту, а только меняет номера
  uniform sampler2D uPos, uMotion;
  uniform float uShapeA, uShapeB, uLoaded, uKeep;
  attribute float aLum;
  uniform float uMix, uTime, uScale, uPortraitA, uPortraitB, uMouseOn;
  // вход: галактика из темноты (uFade), сжимается (uGather), крутится (uSpin), взрывается в предмет (uBurst)
  uniform float uFade, uGather, uSpin, uBurst;
  uniform vec3 uMouse, uPulse;
  uniform float uPulseAge;
  uniform vec2 uPivot;
  varying float vAlpha, vTaxi;

  vec3 flow(vec3 p, float t) {
    return vec3(
      sin(p.y * 3.1 + t * 0.9) + sin(p.z * 2.3 - t * 0.7),
      sin(p.z * 2.7 + t * 0.8) + sin(p.x * 3.3 + t * 0.6),
      sin(p.x * 2.9 - t * 1.1) + sin(p.y * 2.1 + t * 0.5)
    ) * 0.5;
  }

  // набор: в каждый такт жмётся случайная клавиша, иногда сразу две, пробел чаще остальных
  float keyPress(vec4 m) {
    float beat = uTime * 7.0;
    float slot = floor(beat);
    float k = floor(fract(sin(slot * 12.9898) * 43758.5453) * (m.z + 6.0));
    float k2 = floor(fract(sin(slot * 78.233 + 1.3) * 12543.11) * m.z);
    k = min(k, m.z - 1.0);
    float hit = abs(k - m.y) < 0.5 || (abs(k2 - m.y) < 0.5 && fract(slot * 0.37) > 0.6) ? 1.0 : 0.0;
    return hit * sin(3.14159265 * clamp(fract(beat) * 1.6, 0.0, 1.0));
  }

  // цветное только то, что катится, бьёт или работает: такси, молоток, кисть, лупа, мазок;
  // клавиша — пока нажата
  // круг заполнения: дашборд Symmetre и приложение fatstack собираются по очереди и гаснут.
  // Без движения стоят собранными
  float built() { return uTime > 0.0 ? fract(uTime / ${O.PIPE.LOOP.toFixed(1)}) : 0.9; }

  float accent(vec4 m) {
    if (m.w <= 0.0) return 0.0;
    if (m.x > 8.5 && m.x < 9.5) return keyPress(m);
    // письмо оранжевое всю дорогу
    if (m.x > 13.5) return 1.0;
    // монета оранжевая, пока летит, и гаснет, когда легла; до своей очереди её нет вовсе
    if (m.x > 12.5) {
      float t = (built() - m.y) / ${O.DROP.toFixed(3)};
      return smoothstep(0.0, 0.2, t) * (1.0 - smoothstep(1.0, 2.2, t)) * (1.0 - smoothstep(0.95, 1.0, built()));
    }
    return m.x < 1.5 || (m.x > 2.5 && m.x < 3.5) || (m.x > 5.5 && m.x < 7.5) || (m.x > 9.5 && m.x < 11.5) ? 1.0 : 0.0;
  }

  // картина на холсте Beta: круги рисуются по очереди, кисть обводит и закрашивает каждый,
  // нарисованные дышат и чуть плывут; в конце круга всё гаснет и начинается сначала
  const vec3 CIRCLES[${O.EASEL.CIRCLES.length}] = vec3[](${O.EASEL.CIRCLES.map(([e, t, r]) => `vec3(${e.toFixed(4)}, ${t.toFixed(4)}, ${r.toFixed(4)})`).join(", ")});
  float drawn() { return fract(uTime / ${O.EASEL.LOOP.toFixed(1)}); }
  vec3 circleNow(float i) {
    vec3 c = CIRCLES[int(i)];
    vec2 drift = vec2(sin(uTime * 0.5 + i * 2.1), cos(uTime * 0.6 + i * 1.3)) * 0.006;
    return vec3(c.xy + drift, c.z * (1.0 + 0.04 * sin(uTime * 0.8 + i * 1.7)));
  }

  // где лупа: переезжает от места к месту и задерживается на каждом, будто вчитывается
  vec2 lensStop(float k) {
    k = mod(k, 7.0);
    if (k < 0.5) return vec2(-0.3, 0.0);
    if (k < 1.5) return vec2(0.29, 0.22);
    if (k < 2.5) return vec2(0.2, 0.1);
    if (k < 3.5) return vec2(0.32, 0.03);
    if (k < 4.5) return vec2(-0.15, -0.13);
    if (k < 5.5) return vec2(-0.32, -0.27);
    return vec2(0.34, -0.27);
  }
  vec2 lensAt(float t) {
    float k = floor(t / 2.4);
    vec2 c = mix(lensStop(k), lensStop(k + 1.0), smoothstep(0.0, 0.55, fract(t / 2.4)));
    return c + vec2(sin(t * 3.1), cos(t * 2.3)) * 0.005;
  }

  /** Виды 5–10: картина, кисть, лупа, документ под ней, клавиши, оранжевый мазок. */
  vec3 art(vec3 p, vec4 m, inout float fade) {
    if (m.x < 5.5) {
      // точка круга проявляется, когда до её угла дошла кисть; круг дышит вокруг своего центра
      float order = (m.y + m.z) / ${O.EASEL.CIRCLES.length.toFixed(1)};
      fade *= smoothstep(order - 0.003, order, drawn() * 1.18) * (1.0 - smoothstep(0.9, 1.0, drawn()));
      vec3 c = circleNow(m.y);
      vec3 home = CIRCLES[int(m.y)];
      return vec3(c.xy + (p.xy - home.xy) * (c.z / home.z), p.z);
    }
    if (m.x < 6.5) {
      // кончик кисти идёт по кругу, который сейчас рисуется
      float r = min(drawn() * 1.18, 0.999) * ${O.EASEL.CIRCLES.length.toFixed(1)};
      vec3 c = circleNow(floor(r));
      float a = fract(r) * 6.2831853;
      return p + vec3(c.xy + vec2(cos(a), sin(a)) * c.z, ${(O.EASEL.CZ + .012).toFixed(4)});
    }
    if (m.x > 9.5 && m.x < 10.5) return p;
    if (m.x > 8.5) {
      // клавиша уходит вниз поперёк наклонённой клавиатуры
      return p - vec3(0.0, ${Math.cos(O.EASEL.KEY_TILT).toFixed(4)}, ${Math.sin(O.EASEL.KEY_TILT).toFixed(4)}) * keyPress(m) * m.w;
    }
    vec2 c = lensAt(uTime);
    if (m.x < 7.5) return p + vec3(c, 0.0);
    // под стеклом: середина вдвое крупнее, к ободу сжимается, за ободом как есть
    vec2 d = p.xy - c;
    float x = length(d) / m.w;
    if (x >= 1.0) return p;
    return vec3(c + d * 2.0 / (1.0 + x), p.z + 0.03 * (1.0 - x));
  }

  // Symmetre: пакет данных бежит по проводу от крыши к дашборду (вид 11), содержимое дашборда
  // появляется по очереди и в конце круга гаснет (вид 12). fatstack: то же на экране телефона
  const vec3 WIRES[${3 * O.PIPE.WIRES.length}] = vec3[](${O.PIPE.WIRES.flat().map(([e, t, r]) => `vec3(${e.toFixed(3)}, ${t.toFixed(3)}, ${r.toFixed(3)})`).join(", ")});
  vec3 feed(vec3 p, vec4 m, inout float fade) {
    if (m.x < 11.5) {
      float t = fract(m.z + uTime * ${O.PIPE.SPEED.toFixed(2)});
      int i = int(m.y) * 3;
      float s = 1.0 - t;
      fade *= smoothstep(0.0, 0.06, t) * (1.0 - smoothstep(0.93, 1.0, t));
      return WIRES[i] * s * s + WIRES[i + 1] * 2.0 * s * t + WIRES[i + 2] * t * t + p;
    }
    // последний экран: письмо появляется в стороне, по дуге подлетает к лицу, уменьшается и гаснет
    // (вид 14). m.y — очередь письма, m.z — с какой стороны летит, m.w — издалека ли. Без движения висит на полпути
    if (m.x > 13.5) {
      // полёт занимает меньше половины круга, остальное время письма нет: в кадре их одно-два, а не все сразу
      float t = uTime > 0.0 ? min(fract(uTime / ${O.MAIL.LOOP.toFixed(1)} + m.y) / ${O.MAIL.FLIGHT.toFixed(2)}, 1.0) : 0.3 + m.y * 0.3;
      float go = t * t * (3.0 - 2.0 * t);
      vec3 aim = vec3(${O.MAIL.AIM.map(e => e.toFixed(3)).join(", ")});
      vec3 at = aim + vec3(cos(m.z) * m.w, sin(m.z) * m.w * 0.75, 0.0) * (1.0 - go);
      float arc = sin(3.14159265 * go);
      at += vec3(0.0, 0.1, 0.16) * arc;
      float size = smoothstep(0.0, 0.14, t) * (1.0 - smoothstep(0.52, 0.93, t));
      fade *= smoothstep(0.0, 0.1, t) * (1.0 - smoothstep(0.8, 0.95, t));
      // в полёте конверт наклонён и выравнивается к прилёту
      float lean = (1.0 - go) * 0.6 * sin(m.z * 3.0 + 1.0);
      float c = cos(lean), s = sin(lean);
      return at + vec3(p.x * c - p.y * s, p.x * s + p.y * c, p.z) * size;
    }
    float now = built();
    float gone = 1.0 - smoothstep(0.95, 1.0, now);
    if (m.x < 12.5) {
      fade *= smoothstep(m.y - 0.012, m.y, now) * gone;
      return p;
    }
    // fatstack: монета появляется над стопкой и падает на неё, разгоняясь (вид 13)
    float t = clamp((now - m.y) / ${O.DROP.toFixed(3)}, 0.0, 1.0);
    fade *= smoothstep(0.0, 0.2, t) * gone;
    return p + vec3(0.0, (1.0 - t * t) * m.w, 0.0);
  }

  vec3 drive(vec3 p, vec4 m, inout float fade) {
    if (m.w <= 0.0) return p;
    if (m.x > 10.5) return feed(p, m, fade);
    if (m.x > 4.5) return art(p, m, fade);
    if (m.x > 1.5) {
      // рывок с отскоком: в момент удара beat = 0
      float beat = abs(sin(uTime * m.z + m.y));
      if (m.x > 3.5) return p + vec3(0.0, pow(1.0 - beat, 10.0) * m.w, 0.0);
      float c = cos(beat * m.w), s = sin(beat * m.w);
      vec2 d = p.xy - uPivot;
      return vec3(uPivot + vec2(d.x * c - d.y * s, d.x * s + d.y * c), p.z);
    }
    // вдоль улицы: у всех точек одной машины сдвиг общий, на краю города машина гаснет
    float d = mod(m.y + uTime * m.z, m.w) - m.w * 0.5;
    fade *= 1.0 - smoothstep(m.w * 0.5 - 0.07, m.w * 0.5 - 0.01, abs(d));
    return p + mix(vec3(1.0, 0.0, 0.0), vec3(0.0, 0.0, 1.0), m.x) * d;
  }

  /** Узел (2, 5) из точек, которые текут вдоль нити, и редкая оболочка вокруг. Всё сжимается к центру. */
  vec3 swirl(vec4 r) {
    float squeeze = 1.0 - uGather * 0.95;
    vec3 q;
    if (r.w > 0.86) {
      float theta = r.y * 6.2831853 + uSpin * 0.12;
      float z = r.z * 2.0 - 1.0;
      q = vec3(sqrt(1.0 - z * z) * vec2(cos(theta), sin(theta)), z) * (0.7 + r.x * 0.12) * squeeze;
    } else {
      float phi = r.x * 6.2831853 + uSpin * 0.3;
      float tube = 0.17 * squeeze;
      float ring = 0.4 * squeeze + tube * cos(5.0 * phi);
      vec3 jitter = (vec3(r.y, r.z, fract(r.w * 7.13)) - 0.5) * (0.02 + 0.07 * r.y * r.y) * squeeze;
      q = vec3(ring * cos(2.0 * phi), ring * sin(2.0 * phi), tube * sin(5.0 * phi)) + jitter;
    }
    // медленно кувыркается, чтобы читался объём
    float a = uSpin * 0.22, b = 0.45 + sin(uSpin * 0.15) * 0.3;
    q = vec3(q.x * cos(a) + q.z * sin(a), q.y, -q.x * sin(a) + q.z * cos(a));
    return vec3(q.x, q.y * cos(b) - q.z * sin(b), q.y * sin(b) + q.z * cos(b));
  }

  vec4 fetchAt(sampler2D tex, float shape) {
    int id = gl_VertexID;
    return texelFetch(tex, ivec2(id % 1024, int(shape) * ${t} + id / 1024), 0);
  }

  void main() {
    // страховка по скорости: когда кадры не успевают, часть точек не рисуется вовсе
    if (fract(aRand.x * 7.31 + aRand.y * 3.17) > uKeep) {
      gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
      gl_PointSize = 0.0;
      vAlpha = 0.0;
      vTaxi = 0.0;
      return;
    }
    vec3 posA = vec3(0.0), posB = vec3(0.0);
    vec4 aMotionA = vec4(0.0), aMotionB = vec4(0.0);
    if (uLoaded > 0.5) {
      posA = fetchAt(uPos, uShapeA).xyz;
      posB = fetchAt(uPos, uShapeB).xyz;
      aMotionA = fetchAt(uMotion, uShapeA);
      aMotionB = fetchAt(uMotion, uShapeB);
    }
    // точки стартуют не разом, а лавиной
    float t = clamp((uMix - aRand.x * 0.45) / 0.55, 0.0, 1.0);
    t = t * t * (3.0 - 2.0 * t);
    float fadeA = 1.0, fadeB = 1.0;
    vec3 a = drive(posA, aMotionA, fadeA);
    vec3 b = drive(posB, aMotionB, fadeB);
    vec3 p = mix(a, b, t);
    float burst = sin(3.14159265 * t);
    p += flow(p * 1.6 + aRand.w * 5.0, uTime * 0.5 + aRand.y * 6.28) * burst * (0.1 + aRand.z * 0.22);
    p += flow(p * 5.0 + aRand.xyz, uTime * 0.6) * 0.0012;

    // вход: из галактики в предмет рывком, с разлётом наружу
    float shaped = 1.0;
    if (uBurst < 1.0) {
      vec3 s = swirl(aRand);
      float tb = clamp((uBurst - aRand.x * 0.35) / 0.65, 0.0, 1.0);
      shaped = 1.0 - pow(1.0 - tb, 4.0);
      p = mix(s, p, shaped) + normalize(p - s + 1e-4) * sin(3.14159265 * tb) * (0.06 + aRand.z * 0.16);
    }

    // клик по предмету: от места клика по точкам расходится волна и гаснет
    float wave = 0.0;
    if (uPulseAge < 2.4) {
      vec3 away = p - uPulse;
      float front = uPulseAge * 1.15;
      wave = exp(-pow((length(away) - front) / 0.07, 2.0)) * exp(-uPulseAge * 1.3);
      p += normalize(away + 1e-4) * wave * 0.075;
    }

    // курсор как фонарик: точки рядом ярче и чуть крупнее, но остаются на месте
    float vLight = (1.0 - smoothstep(0.0, 0.26, length(p.xy - uMouse.xy))) * uMouseOn;

    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = (0.9 + aRand.y * 0.9) * (1.0 + vLight * 0.55 + wave * 0.9) * uScale / -mv.z;

    float alphaA = mix(0.5, 0.16 + aLum * 0.95, uPortraitA) * fadeA;
    float alphaB = mix(0.5, 0.16 + aLum * 0.95, uPortraitB) * fadeB;
    vTaxi = mix(accent(aMotionA), accent(aMotionB), t);
    // по портрету снизу вверх проходит полоса света: он не стоит мёртвым
    float scanY = mod(uTime * 0.2, 2.2) - 1.0;
    float scan = exp(-pow((p.y - scanY) / 0.035, 2.0)) * mix(uPortraitA, uPortraitB, t);
    vAlpha = (mix(mix(alphaA, alphaB, t), 0.42, 1.0 - shaped) + scan * 0.45 + vLight * 0.5 + wave * 0.7) * uFade;
  }
`),
                        fragmentShader: Y,
                        uniforms: {
                            ...x,
                            uMix: {
                                value: 0
                            },
                            uTime: {
                                value: 0
                            },
                            uScale: {
                                value: 1
                            },
                            uPortraitA: {
                                value: 1
                            },
                            uPortraitB: {
                                value: 1
                            },
                            uMouse: {
                                value: new o.Vector3(9, 9, 9)
                            },
                            uMouseOn: {
                                value: 0
                            },
                            uPulse: {
                                value: new o.Vector3
                            },
                            uPulseAge: {
                                value: 9
                            },
                            uPivot: {
                                value: new o.Vector2
                            },
                            uPos: {
                                value: s
                            },
                            uMotion: {
                                value: s
                            },
                            uShapeA: {
                                value: 0
                            },
                            uShapeB: {
                                value: 1
                            },
                            uLoaded: {
                                value: 0
                            },
                            uKeep: {
                                value: 1
                            },
                            uFade: {
                                value: 0
                            },
                            uGather: {
                                value: 0
                            },
                            uSpin: {
                                value: 0
                            },
                            uBurst: {
                                value: 0
                            }
                        },
                        transparent: !0,
                        depthWrite: !1
                    })
                        , g = new o.Points(i, f);
                    g.frustumCulled = !1,
                        u(g);
                    let w = e => {
                        if (r)
                            return;
                        let t = t => {
                            let r = new o.DataTexture(t, 1024, e.rows * e.shapes.length, o.RGBAFormat, o.FloatType);
                            return r.needsUpdate = !0,
                                r
                        }
                            ;
                        p.current.push(() => f.uniforms.uPos.value = t(e.pos), () => f.uniforms.uMotion.value = t(e.motion), () => {
                            i.attributes.aLum.array.set(e.lum),
                                i.attributes.aLum.needsUpdate = !0,
                                f.uniforms.uLoaded.value = 1,
                                f.uniforms.uPivot.value.set(...e.shapes.find(e => e.pivot)?.pivot ?? [0, 0]),
                                c.current = e.shapes,
                                d.current = e.shapes.map(e => {
                                    if (!e.solids)
                                        return null;
                                    let t = function ({ boxes: e, balls: t, ground: r }) {
                                        let a = new o.Group;
                                        a.position.y = r,
                                            a.visible = !1;
                                        let l = new o.MeshBasicMaterial({
                                            colorWrite: !1
                                        })
                                            , n = new o.Matrix4
                                            , i = (e, t, r) => {
                                                let i = new o.InstancedMesh(e, l, t);
                                                for (let e = 0; e < t; e++)
                                                    r(e),
                                                        i.setMatrixAt(e, n);
                                                i.frustumCulled = !1,
                                                    i.renderOrder = -.5,
                                                    a.add(i)
                                            }
                                            ;
                                        return i(new o.BoxGeometry(1, 1, 1), e.length / 6, t => {
                                            let [r, a, o, l, i, s] = e.subarray(6 * t, 6 * t + 6);
                                            n.makeScale(2 * i - .006, o - a - .003, 2 * s - .006),
                                                n.setPosition(r, (a + o) / 2 - .0015, l)
                                        }
                                        ),
                                            t && i(new o.SphereGeometry(1, 20, 14), t.length / 6, e => {
                                                let [r, a, o, l, i, s] = t.subarray(6 * e, 6 * e + 6);
                                                n.makeScale(l - .004, i - .004, s - .004),
                                                    n.setPosition(r, a, o)
                                            }
                                            ),
                                            a
                                    }(e.solids);
                                    return g.add(t),
                                        t
                                }
                                ),
                                v.current.loaded = !0,
                                l.parts++
                        }
                        )
                    }
                        , y = null
                        , _ = t => e.A(56062).then(e => w(e.build(t, n, 1024)))
                        , b = t => {
                            if (!r) {
                                try {
                                    y = e.r(81052)(Worker, {
                                        type: "module"
                                    })
                                } catch {
                                    return void _(t)
                                }
                                y.onmessage = e => {
                                    y?.terminate(),
                                        w(e.data)
                                }
                                    ,
                                    y.onerror = () => {
                                        y?.terminate(),
                                            _(t)
                                    }
                                    ,
                                    y.postMessage({
                                        buffer: t,
                                        count: n,
                                        cols: 1024
                                    })
                            }
                        }
                        ;
                    return a.data.then(b, () => {
                        window.setTimeout(() => {
                            r || fetch(a.file).then(e => e.arrayBuffer()).then(b)
                        }
                            , 1500)
                    }
                    ),
                        () => {
                            r = !0,
                                y?.terminate(),
                                p.current.length = 0,
                                i.dispose(),
                                f.dispose()
                        }
                }
                    , [x]),
                (0,
                    f.useFrame)((e, t) => {
                        if (!s)
                            return;
                        p.current.shift()?.();
                        let r = Math.min(t, .05)
                            , u = h.current
                            , f = s.material.uniforms
                            , y = c.current
                            , _ = y.length - 1
                            , b = a.current
                            , { width: M, height: z } = e.size
                            , C = e.viewport.dpr
                            , j = 5 * M <= 6 * z ? M < 600 ? "phone" : "tall" : z <= 520 ? "low" : "wide"
                            , S = e.viewport.width / 2
                            , P = e.viewport.height / 2;
                        u.smooth = q(u.smooth, b.station, 7, r),
                            l.smooth = u.smooth,
                            l.mode = j;
                        let E = y.length > 0
                            , T = E ? Math.min(Math.floor(u.smooth), _ - 1) : 0
                            , k = E ? u.smooth - T : 0
                            , N = U(k, .08, .92);
                        E && T !== u.segment && (u.segment = T,
                            f.uShapeA.value = T,
                            f.uShapeB.value = T + 1,
                            f.uPortraitA.value = +!!y[T].portrait,
                            f.uPortraitB.value = +!!y[T + 1].portrait,
                            x.uPolA.value = T % 2,
                            x.uPolB.value = (T + 1) % 2);
                        let F = E && u.warm < 3;
                        F && u.warm++,
                            d.current.forEach((e, t) => {
                                if (!e)
                                    return;
                                let r = U(t === T ? 1 - N : t === T + 1 ? N : 0, .75, 1);
                                e.visible = r > .001 || F,
                                    e.scale.y = Math.max(r, .001)
                            }
                            );
                        let R = N > .5 ? T + 1 : T;
                        E && R !== u.active && (u.active = R,
                            n(R));
                        let B = m.current ? 0 : e.clock.elapsedTime;
                        f.uMix.value = N,
                            f.uTime.value = B,
                            f.uKeep.value = l.keep,
                            f.uScale.value = z * C * .0026 * Math.pow(l.keep, -.3);
                        let W = v.current;
                        m.current && W.loaded && (W.collapse = 1,
                            W.burst = 1,
                            W.after = 9),
                            W.t += r;
                        let V = U(W.t, .2, 2.2);
                        W.loaded && W.t > 2.2 && (W.collapse = Math.min(1, W.collapse + r / .5)),
                            W.collapse >= 1 && (W.burst = Math.min(1, W.burst + r / 1.2),
                                W.after += r),
                            m.current || (W.spin += (.5 + 2 * V + 14 * W.collapse ** 2) * r),
                            f.uFade.value = m.current ? 1 : U(W.t, .3, 1.8),
                            f.uGather.value = .45 * V + .55 * W.collapse ** 3,
                            f.uSpin.value = W.spin,
                            f.uBurst.value = W.burst,
                            w.material.uniforms.uFlash.value = W.after > 0 && !m.current ? Math.exp(-(5 * W.after)) : 0,
                            l.intro = D((W.after - .3) / 1.4, 0, 1),
                            !W.told && W.after > .8 && (W.told = !0,
                                i());
                        let L = y[R] ?? Z
                            , $ = function (e, t, r, a, o) {
                                if ("phone" === e || "tall" === e) {
                                    let [t, l] = "phone" === e ? r < 620 ? [.08, .5] : [.07, .55] : r < 900 ? [.07, .53] : [.065, .555]
                                        , n = (l - t) * 2 * o
                                        , i = Math.min(1, n / 1.4, .96 * a / .62);
                                    return {
                                        y: o * (1 - 2 * t) - (n - 1.4 * i) / 2 - .6 * i,
                                        scale: i
                                    }
                                }
                                let l = a * (A(e, t) - 24 / t)
                                    , n = o * ("low" === e ? .2 : .15)
                                    , i = Math.min(1, .6 * o / .62, l / .72);
                                if ("wide" === e) {
                                    let e = o / 2.5
                                        , t = -(1 - 196 / r);
                                    i = Math.min(i, (n - 2.5 * t * e) / (.49 + 1.15 * 1.16 * .10977830083717481 + .0800134658855141 - 1.15 * 1.16 * t * .9939560979566968 * e))
                                }
                                return {
                                    y: n,
                                    scale: i
                                }
                            }(j, M, z, S, P)
                            , I = $.y
                            , J = (L.scale ?? 1) * $.scale;
                        u.placed || (u.x = 0,
                            u.y = I,
                            u.scale = J,
                            u.placed = !0),
                            u.x = q(u.x, 0, 3.5, r),
                            u.y = q(u.y, I, 3.5, r),
                            u.scale = q(u.scale, J, 3.5, r);
                        let H = m.current ? 1 : U(W.after, .4, 1.4)
                            , O = +!!b.inside
                            , G = L.portrait ? .45 * O : .25
                            , Y = L.portrait ? .2 * O : .14
                            , X = L.sway ? Math.sin(.3 * B) * L.sway : 0;
                        u.yaw = q(u.yaw, (L.yaw ?? 0) + (X + b.pointer.x * G) * H, 3.5, r),
                            u.pitch = q(u.pitch, (L.pitch ?? 0) - b.pointer.y * Y * H, 3.5, r),
                            b.turning || (b.twistVel *= Math.exp(-2.4 * r),
                                b.twistVel -= 7 * b.twist * r,
                                b.twist += b.twistVel * r);
                        let K = L.twist ?? 1.3;
                        Math.abs(b.twist) > K && (b.twist = Math.sign(b.twist) * K,
                            b.twistVel *= -.25),
                            s.position.set(u.x, u.y, 0),
                            s.rotation.set(u.pitch, u.yaw + b.twist, 0),
                            s.scale.setScalar(u.scale),
                            s.updateMatrixWorld(),
                            l.x = u.x,
                            l.y = u.y,
                            l.scale = u.scale / (L.scale ?? 1);
                        let Q = g.current;
                        Q.ndc.set(u.x, u.y, 0).project(e.camera),
                            x.uCenter.value.set((.5 * Q.ndc.x + .5) * M * C, (.5 * Q.ndc.y + .5) * z * C),
                            x.uScreen.value.set(M * C, z * C),
                            x.uCell.value = ("phone" === j || "low" === j ? 18 : 24) * C,
                            x.uProgress.value = U(k, .06, .94),
                            b.model.x = (.5 * Q.ndc.x + .5) * M,
                            b.model.y = (.5 - .5 * Q.ndc.y) * z,
                            b.model.rx = .5 * u.scale / S * .5 * M,
                            b.model.ry = .6 * u.scale / P * .5 * z,
                            Q.ray.setFromCamera(e.pointer, e.camera),
                            Q.ray.ray.intersectPlane(Q.plane, Q.v) && f.uMouse.value.copy(s.worldToLocal(Q.v.clone())),
                            b.pulse.n !== u.pulse && (u.pulse = b.pulse.n,
                                Q.ray.setFromCamera(new o.Vector2(b.pulse.x, b.pulse.y), e.camera),
                                Q.ray.ray.intersectPlane(Q.plane, Q.v) && (f.uPulse.value.copy(s.worldToLocal(Q.v.clone())),
                                    f.uPulseAge.value = 0)),
                            f.uPulseAge.value += r,
                            u.mouseOn = q(u.mouseOn, +!!b.inside, 6, r),
                            f.uMouseOn.value = u.mouseOn
                    }
                    ),
                (0,
                    t.jsxs)(t.Fragment, {
                        children: [(0,
                            t.jsx)("primitive", {
                                object: w
                            }), s && (0,
                                t.jsx)("primitive", {
                                    object: s
                                })]
                    })
        }
        o.Loader;
        class ee {
            constructor(e) {
                this.isFont = !0,
                    this.type = "Font",
                    this.data = e
            }
            generateShapes(e, t = 100, r = "ltr") {
                let a = []
                    , l = function (e, t, r, a) {
                        let l = Array.from(e)
                            , n = t / r.resolution
                            , i = (r.boundingBox.yMax - r.boundingBox.yMin + r.underlineThickness) * n
                            , s = []
                            , u = 0
                            , c = 0;
                        ("rtl" == a || "tb" == a) && l.reverse();
                        for (let e = 0; e < l.length; e++) {
                            let t = l[e];
                            if ("\n" === t)
                                u = 0,
                                    c -= i;
                            else {
                                let e = function (e, t, r, a, l) {
                                    let n, i, s, u, c, d, m, p, h = l.glyphs[e] || l.glyphs["?"];
                                    if (!h)
                                        return void console.error('THREE.Font: character "' + e + '" does not exists in font family ' + l.familyName + ".");
                                    let f = new o.ShapePath;
                                    if (h.o) {
                                        let e = h._cachedOutline || (h._cachedOutline = h.o.split(" "));
                                        for (let o = 0, l = e.length; o < l;)
                                            switch (e[o++]) {
                                                case "m":
                                                    n = e[o++] * t + r,
                                                        i = e[o++] * t + a,
                                                        f.moveTo(n, i);
                                                    break;
                                                case "l":
                                                    n = e[o++] * t + r,
                                                        i = e[o++] * t + a,
                                                        f.lineTo(n, i);
                                                    break;
                                                case "q":
                                                    s = e[o++] * t + r,
                                                        u = e[o++] * t + a,
                                                        c = e[o++] * t + r,
                                                        d = e[o++] * t + a,
                                                        f.quadraticCurveTo(c, d, s, u);
                                                    break;
                                                case "b":
                                                    s = e[o++] * t + r,
                                                        u = e[o++] * t + a,
                                                        c = e[o++] * t + r,
                                                        d = e[o++] * t + a,
                                                        m = e[o++] * t + r,
                                                        p = e[o++] * t + a,
                                                        f.bezierCurveTo(c, d, m, p, s, u)
                                            }
                                    }
                                    return {
                                        offsetX: h.ha * t,
                                        path: f
                                    }
                                }(t, n, u, c, r);
                                "tb" == a ? (u = 0,
                                    c += r.ascender * n) : u += e.offsetX,
                                    s.push(e.path)
                            }
                        }
                        return s
                    }(e, t, this.data, r);
                for (let e = 0, t = l.length; e < t; e++)
                    a.push(...l[e].toShapes());
                return a
            }
        }
        var et = o;
        class er extends et.ExtrudeGeometry {
            constructor(e, t = {}) {
                const r = t.font;
                if (void 0 === r)
                    super();
                else {
                    const a = r.generateShapes(e, t.size, t.direction);
                    void 0 === t.depth && (t.depth = 50),
                        void 0 === t.bevelThickness && (t.bevelThickness = 10),
                        void 0 === t.bevelSize && (t.bevelSize = 8),
                        void 0 === t.bevelEnabled && (t.bevelEnabled = !1),
                        super(a, t)
                }
                this.type = "TextGeometry"
            }
            toJSON() {
                return super.toJSON()
            }
            static fromJSON(e) {
                let t = e.options;
                return t.font = new ee(t.font.data),
                    new er(t.text, t)
            }
        }
        let ea = [i.INTRO.name, ...i.CHAPTERS.map(e => e.place), `${i.EMAIL} \u29C9`].map(e => e.toUpperCase())
            , { clamp: eo, damp: el, smoothstep: en } = o.MathUtils
            , ei = new o.Vector3(0, 1, 0)
            , es = new o.Vector3(0, 0, 1)
            , eu = () => { }
            , ec = new o.Vector3
            , ed = `
  varying vec3 vNormal;
  void main() {
    vNormal = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`
            , em = `
  ${M}
  uniform float uSide;
  varying vec3 vNormal;
  void main() {
    float paper = paperAt(gl_FragCoord.xy);
    vec3 bg = mix(${z}, ${C}, paper);
    vec3 fg = mix(${C}, ${z}, paper);
    float light = clamp(dot(normalize(vNormal), normalize(vec3(-0.45, 0.7, 0.55))), 0.0, 1.0);
    vec3 side = mix(bg, fg, 0.16 + 0.6 * light);
    gl_FragColor = vec4(mix(fg, side, uSide), 1.0);
  }
`
            , ep = `
  uniform float uSize, uAlpha;
  attribute float aAlpha;
  varying float vAlpha;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = uSize / -mv.z;
    vAlpha = aAlpha * uAlpha;
  }
`
            , eh = `
  ${M}
  varying float vAlpha;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;
    float paper = paperAt(gl_FragCoord.xy);
    gl_FragColor = vec4(mix(${C}, ${z}, paper), vAlpha * (1.0 - smoothstep(0.3, 0.5, d)));
  }
`
            , ef = Math.PI / 2
            , ev = e => e - Math.round(e / (2 * Math.PI)) * Math.PI * 2;
        function eg(e) {
            let t = e.mesh.geometry;
            if (e.free)
                return t.userData.shape;
            let r = t.boundingBox;
            return t.userData.block ??= {
                hull: [[r.min.x, 0], [r.max.x, 0], [r.max.x, r.max.y], [r.min.x, r.max.y]],
                com: [(r.min.x + r.max.x) / 2, r.max.y / 2]
            }
        }
        function ex(e) {
            let { hull: t, com: r } = eg(e)
                , a = Math.cos(e.roll)
                , o = Math.sin(e.roll)
                , l = e.pivot.x
                , n = e.pivot.y
                , i = l + a * (r[0] - l) - o * (r[1] - n)
                , s = 1 / 0
                , u = -1 / 0
                , c = 1 / 0
                , d = -1 / 0;
            for (let [e, r] of t) {
                let t = l + a * (e - l) - o * (r - n)
                    , i = n + o * (e - l) + a * (r - n);
                t < s && (s = t),
                    t > u && (u = t),
                    i < c && (c = i),
                    i > d && (d = i)
            }
            let m = 0
                , p = 1 / 0;
            return t.forEach(([t, r], s) => {
                if (n + o * (t - l) + a * (r - n) > c + .002)
                    return;
                let u = l + a * (t - l) - o * (r - n)
                    , d = Math.abs(e.rollVel) > .05 ? u * Math.sign(e.rollVel) : Math.abs(u - i);
                d < p && (p = d,
                    m = s)
            }
            ),
            {
                s0: s,
                s1: u,
                y0: c,
                y1: d,
                low: m,
                comX: i
            }
        }
        function ew(e, t, r, a, o, l) {
            let n = e.pivot.x - t
                , i = e.pivot.y - r;
            if (1e-5 > Math.abs(n) && 1e-5 > Math.abs(i))
                return !1;
            let s = Math.cos(e.roll)
                , u = Math.sin(e.roll);
            if (e.pivot.set(t, r),
                e.hop += (i - (u * n + s * i)) * a / o,
                !e.free)
                return !0;
            let c = (n - (s * n - u * i)) * a;
            return e.free.x += c * Math.cos(l),
                e.free.y -= c * Math.sin(l),
                !0
        }
        function ey(e, t) {
            let r = t.cx - e.cx
                , a = t.cz - e.cz;
            for (let [o, l] of [e.ax, e.az, t.ax, t.az]) {
                let n = e => e.hw * Math.abs(e.ax[0] * o + e.ax[1] * l) + e.hd * Math.abs(e.az[0] * o + e.az[1] * l);
                if (n(e) + n(t) <= Math.abs(r * o + a * l))
                    return !1
            }
            return !0
        }
        let e_ = `
  varying vec3 vNormal, vLocal;
  void main() {
    vNormal = normalize(normalMatrix * normal);
    vLocal = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`
            , eb = `
  ${M}
  uniform float uAlpha;
  varying vec3 vNormal, vLocal;
  void main() {
    float paper = paperAt(gl_FragCoord.xy);
    vec3 bg = mix(${z}, ${C}, paper);
    vec3 fg = mix(${C}, ${z}, paper);
    float r = length(vLocal.xz);
    float top = step(0.499, vLocal.y);
    float light = clamp(dot(normalize(vNormal), normalize(vec3(-0.45, 0.7, 0.55))), 0.0, 1.0);
    // кромка в одну линию, толщиной в пару пикселей на любом расстоянии
    float rim = 1.0 - smoothstep(0.0, fwidth(r) * 2.0, 1.0 - r);
    vec3 face = mix(bg, fg, 0.055 + rim * 0.5);
    vec3 side = mix(bg, fg, 0.08 + 0.24 * light);
    // на входе диск проявляется из цвета фона
    gl_FragColor = vec4(mix(bg, mix(side, face, top), uAlpha), 1.0);
  }
`;
        function eM({ shared: e, stage: a }) {
            let [l, n] = (0,
                r.useState)(null)
                , u = (0,
                    r.useRef)(!1)
                , c = (0,
                    r.useRef)({
                        spin: 0,
                        tilt: .11,
                        radius: 0
                    })
                , d = (0,
                    r.useMemo)(() => new o.Group, [])
                , m = (0,
                    r.useMemo)(() => new o.Group, [])
                , p = (0,
                    r.useMemo)(() => {
                        let e = e => new o.ShaderMaterial({
                            vertexShader: ed,
                            fragmentShader: em,
                            uniforms: {
                                ...a.wipe,
                                uSide: {
                                    value: e
                                }
                            }
                        });
                        return [e(0), e(1)]
                    }
                        , [a])
                , h = (0,
                    r.useMemo)(() => {
                        let e, t, r, l, n = new o.Points((e = [],
                            t = [],
                            (r = (r, a, o) => {
                                for (let l = 0; l < a; l++) {
                                    let n = l / a * Math.PI * 2;
                                    e.push(Math.sin(n) * r, .004, Math.cos(n) * r),
                                        t.push(o)
                                }
                            }
                            )(.55, 260, .3),
                            r(.78, 380, .42),
                            (l = new o.BufferGeometry).setAttribute("position", new o.Float32BufferAttribute(e, 3)),
                            l.setAttribute("aAlpha", new o.Float32BufferAttribute(t, 1)),
                            l), new o.ShaderMaterial({
                                vertexShader: ep,
                                fragmentShader: eh,
                                uniforms: {
                                    ...a.wipe,
                                    uSize: {
                                        value: 4
                                    },
                                    uAlpha: {
                                        value: 0
                                    }
                                },
                                transparent: !0,
                                depthWrite: !1
                            }));
                        return n.frustumCulled = !1,
                            n
                    }
                        , [a])
                , v = (0,
                    r.useMemo)(() => {
                        let e = new o.Mesh(new o.CylinderGeometry(1, 1, 1, 128, 1), new o.ShaderMaterial({
                            vertexShader: e_,
                            fragmentShader: eb,
                            uniforms: {
                                ...a.wipe,
                                uAlpha: {
                                    value: 0
                                }
                            }
                        }));
                        return e.frustumCulled = !1,
                            e.raycast = eu,
                            e
                    }
                        , [a]);
            (0,
                r.useEffect)(() => {
                    u.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches,
                        d.add(m),
                        m.add(h),
                        m.add(v);
                    let e = !1
                        , t = new Map;
                    return fetch("/fonts/archivo-title.json").then(e => e.json()).then(r => {
                        if (e)
                            return;
                        let l = new ee(r)
                            , i = e => "⧉" === e ? 1.02 : (r.glyphs[e]?.ha ?? 300) / r.resolution
                            , s = e => {
                                let r = t.get(e);
                                if (!r) {
                                    let a, n, s, u, c, d = {
                                        depth: .42,
                                        curveSegments: 6,
                                        bevelEnabled: !0,
                                        bevelThickness: .025,
                                        bevelSize: .018,
                                        bevelSegments: 3
                                    };
                                    (r = "⧉" === e ? (a = (e, t, r, a) => {
                                        let o = a / 2
                                            , l = r / 2 - o;
                                        return e.moveTo(t - l, -o),
                                            e.lineTo(t + l, -o),
                                            e.absarc(t + l, 0, o, -Math.PI / 2, Math.PI / 2, !1),
                                            e.lineTo(t - l, o),
                                            e.absarc(t - l, 0, o, Math.PI / 2, 1.5 * Math.PI, !1),
                                            e
                                    }
                                        ,
                                        n = e => {
                                            let t = a(new o.Shape, e, .64, .46);
                                            return t.holes.push(a(new o.Path, e, .33, .46 - .31)),
                                                t
                                        }
                                        ,
                                        (s = new o.ExtrudeGeometry([n(-.2), n(.2)], d)).rotateZ(Math.PI / 4),
                                        s.computeBoundingBox(),
                                        c = .92 / ((u = s.boundingBox).max.y - u.min.y),
                                        s.scale(c, c, 1),
                                        s.translate(.51 - (u.min.x + u.max.x) / 2 * c, -u.min.y * c, 0),
                                        s) : new er(e, {
                                            font: l,
                                            size: 1,
                                            ...d
                                        })).translate(-i(e) / 2, 0, -.21),
                                        r.computeBoundingBox(),
                                        r.userData.shape = function (e) {
                                            let t = e.attributes.position
                                                , r = new Map;
                                            for (let e = 0; e < t.count; e++) {
                                                let a = Math.round(200 * t.getX(e)) / 200
                                                    , o = Math.round(200 * t.getY(e)) / 200;
                                                r.set(`${a},${o}`, [a, o])
                                            }
                                            let a = [...r.values()].sort((e, t) => e[0] - t[0] || e[1] - t[1])
                                                , o = (e, t, r) => (t[0] - e[0]) * (r[1] - e[1]) - (t[1] - e[1]) * (r[0] - e[0])
                                                , l = e => {
                                                    let t = [];
                                                    for (let r of e) {
                                                        for (; t.length >= 2 && 1e-7 >= o(t[t.length - 2], t[t.length - 1], r);)
                                                            t.pop();
                                                        t.push(r)
                                                    }
                                                    return t.pop(),
                                                        t
                                                }
                                                , n = [...l(a), ...l([...a].reverse())]
                                                , i = 0
                                                , s = 0
                                                , u = 0;
                                            return n.forEach((e, t) => {
                                                let r = n[(t + 1) % n.length]
                                                    , a = e[0] * r[1] - r[0] * e[1];
                                                i += a,
                                                    s += (e[0] + r[0]) * a,
                                                    u += (e[1] + r[1]) * a
                                            }
                                            ),
                                            {
                                                hull: n,
                                                com: [s / (3 * i), u / (3 * i)]
                                            }
                                        }(r),
                                        t.set(e, r)
                                }
                                return r
                            }
                            , u = []
                            , c = () => {
                                e || u.length === ea.length || (u.push(((e, t) => {
                                    let r = new o.Group;
                                    r.rotation.y = 1.75 * t;
                                    let a = []
                                        , l = [...e].reduce((e, t) => e + i(t), 0) + .05 * (e.length - 1)
                                        , n = -l / 2;
                                    for (let l of e) {
                                        let e = i(l);
                                        if (" " !== l) {
                                            let i = new o.Mesh(s(l), p);
                                            i.visible = !1,
                                                r.add(i);
                                            let u = {
                                                mesh: i,
                                                at: n + e / 2,
                                                hop: 0,
                                                hopVel: 0,
                                                roll: 0,
                                                rollVel: 0,
                                                pivot: new o.Vector2,
                                                grounded: !0,
                                                poise: 0,
                                                from: 0,
                                                free: null,
                                                aim: new o.Vector2,
                                                aimHop: 0,
                                                grab: new o.Vector3,
                                                held: !1,
                                                turn: 0,
                                                lean: new o.Vector2,
                                                mail: t === ea.length - 1,
                                                copy: "⧉" === l
                                            };
                                            i.userData.letter = u,
                                                a.push(u)
                                        }
                                        n += e + .05
                                    }
                                    return m.add(r),
                                    {
                                        group: r,
                                        letters: a,
                                        width: l
                                    }
                                }
                                )(ea[u.length], u.length)),
                                    n([...u]),
                                    1 === u.length && a.parts++,
                                    W(c))
                            }
                            ;
                        c()
                    }
                    ),
                        () => {
                            e = !0,
                                t.forEach(e => e.dispose()),
                                h.geometry.dispose(),
                                h.material.dispose(),
                                v.geometry.dispose(),
                                v.material.dispose(),
                                p.forEach(e => e.dispose()),
                                m.clear(),
                                d.clear()
                        }
                }
                    , [d, m, h, v, p, a]);
            let g = (0,
                r.useRef)(null)
                , x = (0,
                    r.useRef)({
                        off: !1,
                        plays: 0,
                        idle: 0,
                        t: -1,
                        letter: null,
                        settle: null,
                        home: new o.Vector2,
                        hop: 0,
                        ring: 0,
                        x: 0,
                        y: 0
                    })
                , w = (0,
                    r.useMemo)(() => ({
                        hit: new o.Vector3,
                        plane: new o.Plane
                    }), [])
                , y = e => document.body.style.cursor = e
                , _ = (0,
                    r.useRef)({
                        over: null,
                        at: null,
                        until: 0,
                        press: null
                    })
                , b = t => {
                    let r = e.current.tip;
                    r && r.textContent !== t && (r.textContent = t)
                }
                , M = t => {
                    let r = g.current;
                    if (!r)
                        return;
                    t.target.releasePointerCapture(t.pointerId);
                    let a = _.current.press;
                    _.current.press = null;
                    let o = a ? Math.hypot(t.nativeEvent.clientX - a.x, t.nativeEvent.clientY - a.y) : 0;
                    a && a.letter === r && r.mail && performance.now() - a.t < 400 && o < 6 && (e => {
                        let t = () => {
                            _.current.at = e,
                                _.current.until = performance.now() + 1800,
                                b("Copied"),
                                (0,
                                    s.track)("email_copied", {
                                        place: e.copy ? "icon" : "letters"
                                    })
                        }
                            ;
                        if (navigator.clipboard?.writeText)
                            return navigator.clipboard.writeText(i.EMAIL).then(t, () => { }
                            );
                        let r = document.createElement("textarea");
                        r.value = i.EMAIL,
                            r.style.cssText = "position:fixed;opacity:0",
                            document.body.appendChild(r),
                            r.select(),
                            document.execCommand("copy") && t(),
                            r.remove()
                    }
                    )(r),
                        o > 12 && (0,
                            s.trackOnce)("letter_dragged", {
                                on_email: !!r.mail
                            }),
                        r.held = !1,
                        r.hopVel = 0,
                        g.current = null,
                        e.current.grabbing = !1,
                        document.body.style.userSelect = "",
                        y(r.copy ? "pointer" : "grab")
                }
                , z = (t, r, a, l, n, i, s, c) => {
                    let d = x.current
                        , m = e.current.ghost;
                    if (d.settle && !d.settle.held && d.settle.grounded && .03 > Math.abs(d.settle.roll) && .05 > Math.abs(d.settle.rollVel)) {
                        let e = d.settle;
                        e.free = null,
                            e.roll = 0,
                            e.rollVel = 0,
                            e.pivot.set(0, 0),
                            d.settle = null
                    }
                    if (d.off || u.current || !n || g.current || e.current.grabbing || e.current.turning || d.plays >= 3) {
                        d.t >= 0 && (d.letter && (d.letter.held = !1),
                            d.letter = null,
                            d.t = -1),
                            d.idle = 0,
                            d.ring = el(d.ring, 0, 12, l),
                            m && (m.style.opacity = d.ring.toFixed(3));
                        return
                    }
                    if (d.t < 0) {
                        if (d.idle += l,
                            d.ring = el(d.ring, 0, 12, l),
                            m && (m.style.opacity = d.ring.toFixed(3)),
                            d.idle < (d.plays ? 9 : 2.4))
                            return;
                        let e = [5, 6, 4, 7, 3].map(e => t.letters[e]).find(e => e && e.grounded && !e.held && .08 > Math.abs(e.roll));
                        if (!e)
                            return;
                        d.letter = e,
                            d.t = 0,
                            d.idle = 0;
                        return
                    }
                    let p = d.letter;
                    d.t += l;
                    let h = p.mesh.geometry.boundingBox.max.y
                        , f = ec.set(.1, .86 * h, .21);
                    p.mesh.localToWorld(f).project(i);
                    let v = (.5 * f.x + .5) * s
                        , w = (.5 - .5 * f.y) * c;
                    if (d.t < .7) {
                        let e = en(d.t / .7, 0, 1);
                        d.x = v + (1 - e) * 70,
                            d.y = w - (1 - e) * 90,
                            d.ring = el(d.ring, 1, 10, l),
                            m && m.style.setProperty("--press", "0")
                    } else {
                        let e = d.t - .7;
                        if (!p.held) {
                            p.held = !0,
                                p.free || (p.free = new o.Vector2(p.mesh.position.x, p.mesh.position.z),
                                    p.turn = p.mesh.rotation.y),
                                ew(p, .1, .86 * h, r, a, p.turn);
                            let e = Math.cos(p.turn)
                                , t = Math.sin(p.turn);
                            p.grab.set(e * p.pivot.x * r, p.pivot.y * r, -t * p.pivot.x * r),
                                d.home.copy(p.free),
                                d.hop = p.hop,
                                p.aim.copy(p.free),
                                p.aimHop = p.hop,
                                p.poise = p.roll,
                                p.from = p.hop,
                                p.rollVel = 0,
                                p.hopVel = 0,
                                p.grounded = !1
                        }
                        let t = en(e, 0, .5) * (1 - .8 * en(e, 2.3 - .5, 2.3))
                            , n = .36 * Math.sin(eo((e - .5) / 1.15, 0, 1) * Math.PI * 2) * r
                            , i = Math.cos(p.turn)
                            , s = Math.sin(p.turn);
                        p.aim.set(d.home.x + n * i, d.home.y - n * s),
                            p.aimHop = d.hop + 2.3 * t,
                            d.x = v,
                            d.y = w,
                            d.ring = el(d.ring, 1, 10, l),
                            m && m.style.setProperty("--press", en(e, 0, .14).toFixed(3)),
                            e >= 2.3 && (p.held = !1,
                                p.hopVel = 0,
                                d.letter = null,
                                d.settle = p,
                                d.t = -1,
                                d.plays++,
                                m && m.style.setProperty("--press", "0"))
                    }
                    m && (m.style.translate = `${d.x.toFixed(1)}px ${d.y.toFixed(1)}px`,
                        m.style.opacity = d.ring.toFixed(3))
                }
                ;
            return (0,
                f.useFrame)((t, r) => {
                    if (!l)
                        return;
                    let n = Math.min(r, .05)
                        , i = c.current
                        , s = e.current
                        , { width: u, height: p } = t.size
                        , f = S(a.mode)
                        , g = a.scale * (f ? 1 : 1.15);
                    i.radius = g;
                    let w = a.y - a.scale * (f ? .6 : .49);
                    d.position.set(a.x, w, 0),
                        i.tilt = el(i.tilt, .11 - .015 * s.pointer.y, 3, n),
                        d.rotation.x = i.tilt,
                        i.spin = el(i.spin, -(1.75 * a.smooth) + .04 * s.pointer.x, 6, n),
                        m.rotation.y = i.spin,
                        a.spin = i.spin;
                    let y = a.intro;
                    h.scale.setScalar(g * (.25 + .75 * (1 - Math.pow(1 - y, 3))));
                    let b = h.material.uniforms;
                    b.uSize.value = p * t.viewport.dpr * .0042,
                        b.uAlpha.value = y;
                    let M = 1.16 * g * (.25 + .75 * (1 - Math.pow(1 - y, 3)));
                    v.visible = y > .001,
                        v.scale.set(M, .07 * g, M),
                        v.position.y = -(.07 * g * .5),
                        v.material.uniforms.uAlpha.value = y;
                    let C = t.camera
                        , j = C.position.z - .9939560979566968 * g
                        , P = f ? .84 : "wide" === a.mode && u < 1200 ? A("wide", u) : .62
                        , E = 2 * j * Math.tan(o.MathUtils.degToRad(C.fov / 2)) * C.aspect * P;
                    l.forEach((e, r) => {
                        let l = r - a.smooth
                            , i = (1 - en(Math.abs(l), .18, .8)) * y;
                        if (e.group.visible = i > .001,
                            0 !== r || e.group.visible || z(e, 1, 1, n, !1, t.camera, u, p),
                            !e.group.visible)
                            return void e.letters.forEach(e => {
                                e.mesh.raycast = eu,
                                    e.free = null,
                                    e.held = !1,
                                    e.roll = 0,
                                    e.rollVel = 0,
                                    e.pivot.set(0, 0),
                                    e.grounded = !0
                            }
                            );
                        let c = Math.min(g * (f ? .24 : .21), Math.min(1.45 * g, E) / e.width)
                            , h = e.letters.length
                            , v = .35 * c;
                        0 === r && z(e, c, v, n, .02 > Math.abs(l) && y >= .999, t.camera, u, p);
                        let w = e.letters.map((e, t) => {
                            let r = eo(1.55 * i - .55 * (h > 1 ? l >= 0 ? t / (h - 1) : 1 - t / (h - 1) : 0), 0, 1)
                                , a = e.at * c / g
                                , o = Math.sin(a) * g
                                , s = Math.cos(a) * g;
                            e.copy && (a *= .25);
                            let u = e.free?.x ?? o
                                , d = e.free?.y ?? s;
                            return e.free && (e.held && (e.free.x = el(e.free.x, e.aim.x, 14, n),
                                e.free.y = el(e.free.y, e.aim.y, 14, n)),
                                a = e.turn,
                                o = e.free.x,
                                s = e.free.y),
                            {
                                l: e,
                                j: t,
                                x: o,
                                z: s,
                                px: u,
                                pz: d,
                                angle: a,
                                grown: 1 + 2.9 * Math.pow(r - 1, 3) + 1.9 * Math.pow(r - 1, 2),
                                rise: r
                            }
                        }
                        )
                            , _ = e => {
                                var t, r, a, o, l;
                                let n, i, s, u, d, m;
                                return t = e.l,
                                    r = e.x,
                                    a = e.z,
                                    o = e.angle,
                                    l = e.grown,
                                    n = t.mesh.geometry.boundingBox,
                                    i = Math.cos(o),
                                    s = Math.sin(o),
                                    d = ((u = ex(t)).s0 + u.s1) / 2 * c,
                                    m = t.hop * v + u.y0 * c,
                                {
                                    cx: r + i * d,
                                    cz: a - s * d,
                                    ax: [i, -s],
                                    az: [s, i],
                                    hw: (u.s1 - u.s0) / 2 * c * .92,
                                    hd: (n.max.z - n.min.z) / 2 * c * .92,
                                    y0: m,
                                    top: m + (u.y1 - u.y0) * c * Math.max(l, .002)
                                }
                            }
                            , b = w.find(e => e.l.held && e.l.free && e.l !== x.current.letter);
                        if (b)
                            for (let e = 0; e < 3; e++)
                                for (let e of w) {
                                    if (e === b || e.rise <= .002)
                                        continue;
                                    let t = _(b)
                                        , r = _(e);
                                    t.y0 >= r.top - .02 * c || r.y0 >= t.top - .02 * c || ey(t, r) && (b.l.free.x += function (e, t) {
                                        let r = t.cx - e.cx
                                            , a = t.cz - e.cz
                                            , o = 1 / 0
                                            , l = 0;
                                        for (let [n, i] of [e.ax, e.az, t.ax, t.az]) {
                                            if (.05 > Math.abs(n))
                                                continue;
                                            let s = e => e.hw * Math.abs(e.ax[0] * n + e.ax[1] * i) + e.hd * Math.abs(e.az[0] * n + e.az[1] * i)
                                                , u = r * n + a * i
                                                , c = (s(e) + s(t) - Math.abs(u)) / Math.abs(n);
                                            c < o && (o = c,
                                                l = (u > 0 ? -1 : 1) * Math.sign(n) * c)
                                        }
                                        return l
                                    }(t, r),
                                        b.x = b.l.free.x)
                                }
                        if (e.letters.forEach((e, t) => {
                            let r, a, l, i, s = w[t], u = _(s), d = 0;
                            for (let e of w) {
                                if (e === s || e.rise <= .002)
                                    continue;
                                let t = _(e);
                                t.top <= u.y0 + .02 * c && ey(u, t) && (d = Math.max(d, t.top))
                            }
                            let m = e.mesh.geometry.boundingBox
                                , p = Math.cos(s.angle)
                                , h = Math.sin(s.angle)
                                , f = eg(e);
                            if (e.held) {
                                let t = f.com[0] - e.pivot.x
                                    , r = f.com[1] - e.pivot.y
                                    , a = Math.hypot(t, r) > .08 ? ev(-ef - Math.atan2(r, t) - e.poise) : 0
                                    , o = en((e.aimHop - e.from) * v / (m.max.y * c), .04, .5)
                                    , l = e.free ? ((s.x - s.px) * p - (s.z - s.pz) * h) / n : 0
                                    , i = e.poise + a * o - eo(.5 * l, -.6, .6);
                                e.rollVel += ((i - e.roll) * 46 - 4.2 * e.rollVel) * n,
                                    e.roll += e.rollVel * n
                            } else if (e.grounded) {
                                let t = ex(e)
                                    , [r, a] = f.hull[t.low];
                                ew(e, r, a, c, v, s.angle);
                                let o = f.hull.length
                                    , l = Math.cos(e.roll)
                                    , i = Math.sin(e.roll)
                                    , u = l * (f.com[0] - r) - i * (f.com[1] - a)
                                    , [d, m] = f.hull[(t.low + (u > 0 ? 1 : o - 1)) % o]
                                    , p = l * (d - r) - i * (m - a)
                                    , h = i * (d - r) + l * (m - a)
                                    , g = u > 0 ? -Math.atan2(h, p) : ev(Math.PI - Math.atan2(h, p));
                                if (.03 > Math.abs(g) && (u > 0 ? u <= p : u >= p) && .5 > Math.abs(e.rollVel))
                                    e.roll += g,
                                        e.rollVel = 0;
                                else {
                                    let t = Math.hypot(f.com[0] - r, f.com[1] - a);
                                    e.rollVel += (-22 * u / (t * t + .05) - 2.6 * e.rollVel) * n;
                                    let o = e.rollVel * n;
                                    Math.abs(g) > 1e-4 && o * g > 0 && Math.abs(o) >= Math.abs(g) ? (e.roll += g,
                                        e.rollVel *= .5) : e.roll += o
                                }
                                !e.free && Math.abs(e.roll) > .26 && (e.roll = .26 * Math.sign(e.roll),
                                    e.rollVel *= -.3)
                            } else {
                                (Math.abs(e.rollVel) > .01 || Math.abs(e.roll) > .01) && (e.free || (e.free = new o.Vector2(s.x, s.z),
                                    e.turn = s.angle));
                                let t = eg(e);
                                ew(e, t.com[0], t.com[1], c, v, s.angle),
                                    e.rollVel *= Math.exp(-1.2 * n),
                                    e.roll += e.rollVel * n
                            }
                            e.free && (s.x = e.free.x,
                                s.z = e.free.y);
                            let g = (d - ex(e).y0 * c) / v;
                            if (e.held)
                                e.hop = Math.max(el(e.hop, e.aimHop, 16, n), g),
                                    e.hopVel = 0;
                            else if (e.hopVel -= 85 * n,
                                e.hop += e.hopVel * n,
                                e.hop <= g) {
                                e.hop = g;
                                let t = -e.hopVel;
                                t > 2.4 && (e.rollVel += (Math.random() - .5) * Math.min(.03 * t, .6)),
                                    e.hopVel = .3 * t > 1.2 ? .3 * t : 0,
                                    e.grounded = !0
                            } else
                                e.hop > g + .08 && (e.grounded = !1);
                            if (e.free) {
                                let t = (s.x - s.px) / n
                                    , r = (s.z - s.pz) / n;
                                e.lean.y = el(e.lean.y, e.held ? eo((t * h + r * p) * .5, -.5, .5) : 0, 8, n)
                            }
                            let x = e.mesh;
                            x.visible = s.rise > .002,
                                x.raycast = x.visible ? N : eu;
                            let [y, b] = (r = Math.cos(e.roll),
                                a = Math.sin(e.roll),
                                l = 0 - e.pivot.x,
                                i = 0 - e.pivot.y,
                                [e.pivot.x + r * l - a * i, e.pivot.y + a * l + r * i]);
                            x.position.set(s.x + y * c * p, e.hop * v + b * c, s.z - y * c * h),
                                x.rotation.set(e.lean.y, s.angle, e.roll),
                                x.scale.set(c, c * Math.max(s.grown, .002), c)
                        }
                        ),
                            .5 > Math.abs(l)) {
                            a.titleWidth = e.width * c,
                                a.slot.set(0, .4 * c, g),
                                d.updateMatrixWorld(),
                                m.localToWorld(a.slot.applyAxisAngle(ei, 1.75 * r));
                            let t = ec.copy(a.slot).project(C)
                                , l = p / (2 * Math.tan(o.MathUtils.degToRad(C.fov / 2)) * (C.position.z - a.slot.z))
                                , n = (.5 * t.x + .5) * u
                                , i = (.5 - .5 * t.y) * p
                                , h = a.titleWidth / 2 * l
                                , f = .45 * c * l;
                            s.title.x0 = n - h,
                                s.title.x1 = n + h,
                                s.title.y0 = i - f,
                                s.title.y1 = i + f
                        }
                    }
                    );
                    let T = s.tip;
                    if (T) {
                        let e = _.current
                            , r = performance.now() < e.until ? e.at : e.over;
                        if (r && r.mesh.visible) {
                            let e = r.mesh.scale.x;
                            r.mesh.getWorldPosition(ec),
                                ec.y += .95 * e,
                                ec.project(t.camera),
                                T.style.transform = `translate(${((.5 * ec.x + .5) * u).toFixed(1)}px, ${((.5 - .5 * ec.y) * p).toFixed(1)}px) translate(-50%, -100%)`
                        }
                        T.style.opacity = r && r.mesh.visible ? "1" : "0"
                    }
                }
                ),
                (0,
                    t.jsx)("primitive", {
                        object: d,
                        onPointerOver: e => {
                            let t = e.object.userData.letter;
                            if (!t || (e.stopPropagation(),
                                g.current || y(t.copy ? "pointer" : "grab"),
                                t.copy && !g.current && (_.current.over = t,
                                    performance.now() > _.current.until && b("Copy email")),
                                g.current || t.held || u.current || !t.grounded))
                                return;
                            let r = Math.sign(e.nativeEvent.movementX) || (.5 > Math.random() ? -1 : 1);
                            t.rollVel = eo(t.rollVel - 1.9 * r, -2.6, 2.6)
                        }
                        ,
                        onPointerOut: () => {
                            _.current.over = null,
                                g.current || y("")
                        }
                        ,
                        onPointerDown: t => {
                            let r = t.object.userData.letter;
                            if (!r)
                                return;
                            t.stopPropagation(),
                                t.target.setPointerCapture(t.pointerId),
                                x.current.off = !0,
                                x.current.letter && x.current.letter !== r && (x.current.letter.held = !1),
                                x.current.letter = null,
                                x.current.settle = null,
                                g.current = r,
                                _.current.press = {
                                    letter: r,
                                    x: t.nativeEvent.clientX,
                                    y: t.nativeEvent.clientY,
                                    t: performance.now()
                                },
                                r.held = !0,
                                r.free || (r.free = new o.Vector2(r.mesh.position.x, r.mesh.position.z),
                                    r.turn = r.mesh.rotation.y),
                                w.plane.setFromNormalAndCoplanarPoint(es, t.point);
                            let a = r.mesh.scale.x
                                , l = r.mesh.worldToLocal(w.hit.copy(t.point));
                            ew(r, l.x, eo(l.y, 0, r.mesh.geometry.boundingBox.max.y), a, .35 * a, r.turn);
                            let n = Math.cos(r.turn)
                                , i = Math.sin(r.turn);
                            r.grab.set((n * r.pivot.x + i * l.z) * a, r.pivot.y * a, (-i * r.pivot.x + n * l.z) * a),
                                r.aim.copy(r.free),
                                r.aimHop = r.hop,
                                r.poise = r.roll,
                                r.from = r.hop,
                                r.rollVel = 0,
                                r.hopVel = 0,
                                r.grounded = !1,
                                e.current.grabbing = !0,
                                document.body.style.userSelect = "none",
                                y("grabbing")
                        }
                        ,
                        onPointerMove: e => {
                            g.current && ((e, t) => {
                                if (!e.ray.intersectPlane(w.plane, w.hit))
                                    return;
                                t.mesh.parent.worldToLocal(w.hit).sub(t.grab);
                                let r = .35 * t.mesh.scale.x
                                    , a = c.current.radius
                                    , o = Math.hypot(w.hit.x, w.hit.z)
                                    , l = Math.max(o, .3 * a) / Math.max(o, 1e-4);
                                t.aim.set(w.hit.x * l, w.hit.z * l),
                                    t.aimHop = Math.max(0, w.hit.y / r)
                            }
                            )(e, g.current)
                        }
                        ,
                        onPointerUp: M,
                        onPointerCancel: M
                    })
        }
        let { clamp: ez, damp: eC, smoothstep: ej } = o.MathUtils
            , eS = `
  uniform vec3 uRoom;
  uniform vec2 uLean;
  uniform float uPush;
  attribute float aFace;
  varying vec3 vAt;
  varying float vFace;
  void main() {
    // position: x и y от -1 до 1 по проёму, z — доля глубины. Пока стену не оттолкнуло, глубины нет
    float deep = position.z * uRoom.z * uPush;
    vAt = vec3(position.xy * uRoom.xy * 0.5, deep);
    vFace = aFace;
    // чем глубже, тем сильнее сдвиг: проём стоит на месте, задняя стена уезжает за точкой схода
    vec3 p = vec3(vAt.xy + uLean * deep, 0.80 - deep);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  }
`
            , eA = `
  ${M}
  uniform vec3 uRoom;
  uniform float uPush, uDrift, uAlpha, uPixel;
  uniform vec4 uClear[2];
  varying vec3 vAt;
  varying float vFace;

  // окно под текстом: прямоугольник в пикселях экрана, внутри сетки нет, наружу она возвращается плавно
  float outside(vec4 r) {
    if (r.z <= r.x) return 1.0;
    vec2 d = abs(gl_FragCoord.xy - (r.xy + r.zw) * 0.5) - (r.zw - r.xy) * 0.5;
    float dist = length(max(d, 0.0)) + min(max(d.x, d.y), 0.0);
    return smoothstep(10.0 * uPixel, 64.0 * uPixel, dist);
  }

  // линия сетки толщиной в один пиксель экрана на любой глубине; v — координата в шагах сетки.
  // Там, где линии в перспективе сливаются, они гаснут, а не рябят
  float rule(float v) {
    float w = max(fwidth(v), 1e-5);
    float d = abs(fract(v - 0.5) - 0.5) / w;
    return (1.0 - smoothstep(0.5 * uPixel, 0.5 * uPixel + 1.0, d)) * (1.0 - smoothstep(0.2, 0.45, w));
  }

  void main() {
    vec2 half_ = uRoom.xy * 0.5;
    float deep = uRoom.z * uPush;
    // across — координата вдоль стены поперёк взгляда, along — вторая: высота или глубина
    float across, along, edge, shade;
    if (vFace < 0.5) {
      across = vAt.x - uDrift;
      along = vAt.y;
      edge = min(half_.x - abs(vAt.x), half_.y - abs(vAt.y));
      shade = 0.6;
    } else if (vFace < 1.5) {
      across = vAt.y;
      along = vAt.z;
      edge = min(deep - vAt.z, half_.y - abs(vAt.y));
      shade = 0.62;
    } else {
      across = vAt.x - uDrift;
      along = vAt.z;
      edge = min(deep - vAt.z, half_.x - abs(vAt.x));
      // пол светлее потолка: на нём стоит сцена
      shade = vAt.y < 0.0 ? 0.9 : 0.5;
    }
    // у самого проёма стены тают: там сетка крупная и лезла бы под текст
    if (vFace > 0.5) shade *= smoothstep(0.0, 0.8, vAt.z);
    // ребро, где стены сходятся
    float seam = (1.0 - smoothstep(0.5 * uPixel, 0.5 * uPixel + 1.0, edge / max(fwidth(edge), 1e-5))) * step(0.02, uPush);
    float lines = max(rule(across / 0.30), rule(along / 0.30));
    float paper = paperAt(gl_FragCoord.xy);
    // на светлой стороне тёмная сетка заметнее, чем светлая на тёмной: там она бледнее
    float alpha = max(lines * 0.17, seam * 0.3) * shade * mix(1.0, 0.7, paper);
    alpha *= uAlpha * outside(uClear[0]) * outside(uClear[1]);
    if (alpha < 0.004) discard;
    gl_FragColor = vec4(mix(${C}, ${z}, paper), alpha);
  }
`;
        function eP({ shared: e, stage: a }) {
            let l = (0,
                r.useMemo)(() => {
                    let e, t, r, l, n = new o.Mesh((e = [],
                        t = [],
                        (r = (r, a, o, l, n) => {
                            for (let i of [a, o, l, a, l, n])
                                e.push(...i),
                                    t.push(r)
                        }
                        )(0, [-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1]),
                        r(1, [-1, -1, 0], [-1, -1, 1], [-1, 1, 1], [-1, 1, 0]),
                        r(1, [1, -1, 1], [1, -1, 0], [1, 1, 0], [1, 1, 1]),
                        r(2, [-1, -1, 0], [1, -1, 0], [1, -1, 1], [-1, -1, 1]),
                        r(2, [-1, 1, 1], [1, 1, 1], [1, 1, 0], [-1, 1, 0]),
                        (l = new o.BufferGeometry).setAttribute("position", new o.Float32BufferAttribute(e, 3)),
                        l.setAttribute("aFace", new o.Float32BufferAttribute(t, 1)),
                        l), new o.ShaderMaterial({
                            vertexShader: eS,
                            fragmentShader: eA,
                            uniforms: {
                                ...a.wipe,
                                uRoom: {
                                    value: new o.Vector3(1, 1, 2.1)
                                },
                                uLean: {
                                    value: new o.Vector2
                                },
                                uPush: {
                                    value: 0
                                },
                                uDrift: {
                                    value: 0
                                },
                                uAlpha: {
                                    value: 0
                                },
                                uPixel: {
                                    value: 1
                                },
                                uClear: {
                                    value: [new o.Vector4, new o.Vector4]
                                }
                            },
                            transparent: !0,
                            depthWrite: !1,
                            side: o.DoubleSide
                        }));
                    return n.frustumCulled = !1,
                        n.renderOrder = -.9,
                        n
                }
                    , [a])
                , n = (0,
                    r.useRef)({
                        x: 0,
                        y: 0,
                        age: 0,
                        frame: 0,
                        nodes: []
                    });
            return (0,
                r.useEffect)(() => () => {
                    l.geometry.dispose(),
                        l.material.dispose()
                }
                    , [l]),
                (0,
                    f.useFrame)((t, r) => {
                        let i = Math.min(r, .05)
                            , s = l.material.uniforms
                            , u = t.camera
                            , c = n.current
                            , d = u.position.z - .8
                            , m = 2 * d * Math.tan(o.MathUtils.degToRad(u.fov / 2));
                        s.uRoom.value.set(m * u.aspect * 1.01, 1.01 * m, 2.1);
                        let p = (d + 2.1) / u.position.z
                            , h = e.current.pointer;
                        c.x = eC(c.x, a.x * p - .11 * h.x, 4, i),
                            c.y = eC(c.y, a.y * p - .07 * h.y, 4, i),
                            s.uLean.value.set(c.x / 2.1, c.y / 2.1);
                        let f = ez(a.intro, 0, 1) - 1;
                        s.uPush.value = 1 + 2.4 * f * f * f + 1.4 * f * f,
                            s.uDrift.value = -(.32 * a.spin),
                            s.uPixel.value = t.viewport.dpr,
                            c.age += i,
                            s.uAlpha.value = ej(c.age, .3, 1.6),
                            c.frame++ % 8 == 0 && (c.nodes = [...document.querySelectorAll("[data-clear]")].slice(0, 2));
                        let v = t.gl.domElement.getBoundingClientRect()
                            , g = t.viewport.dpr;
                        s.uClear.value.forEach((e, t) => {
                            let r = c.nodes[t]
                                , a = r?.isConnected ? r.getBoundingClientRect() : null;
                            if (!a || a.width < 2 || a.height < 2)
                                return void e.set(0, 0, 0, 0);
                            let o = (a.left - v.left) * g
                                , l = (a.right - v.left) * g
                                , n = (v.bottom - a.bottom) * g
                                , s = (v.bottom - a.top) * g;
                            e.z <= e.x ? e.set(o, n, l, s) : e.set(eC(e.x, o, 10, i), eC(e.y, n, 10, i), eC(e.z, l, 10, i), eC(e.w, s, 10, i))
                        }
                        )
                    }
                    ),
                (0,
                    t.jsx)("primitive", {
                        object: l
                    })
        }
        let eE = (0,
            r.memo)(function ({ shared: e, onStation: a, onReady: o }) {
                let l = (0,
                    r.useMemo)(P, [])
                    , n = (0,
                        r.useRef)(!1);
                (0,
                    f.useFrame)(({ gl: e, scene: t, camera: r }) => {
                        n.current || l.parts < 3 || (n.current = !0,
                            e.compileAsync(t, r))
                    }
                    );
                let i = (0,
                    r.useRef)({
                        levels: null,
                        level: 0,
                        time: 0,
                        frames: 0,
                        slow: 0,
                        settle: 0,
                        before: 0,
                        trial: !1,
                        done: !1
                    });
                return (0,
                    f.useFrame)((e, t) => {
                        let r = i.current;
                        if (!r.levels) {
                            let t = e.viewport.dpr
                                , a = [[t, 1], [Math.max(1, .75 * t), 1], [Math.max(1, .6 * t), .75], [1, .55]];
                            r.levels = a.filter(([e, t], r) => 0 === r || e !== a[r - 1][0] || t !== a[r - 1][1])
                        }
                        if (r.done || l.intro < 1 || document.hidden || t > .1)
                            return;
                        if (r.settle > 0)
                            return void r.settle--;
                        if (r.time += t,
                            ++r.frames < 90)
                            return;
                        let a = r.time / r.frames;
                        r.time = 0,
                            r.frames = 0;
                        let o = t => {
                            t > r.level && (0,
                                s.track)("quality_lowered", {
                                    level: t,
                                    dpr: r.levels[t][0],
                                    points_share: r.levels[t][1]
                                }),
                                r.level = t,
                                e.setDpr(r.levels[t][0]),
                                l.keep = r.levels[t][1],
                                r.settle = 20
                        }
                            ;
                        if (r.trial && (r.trial = !1,
                            a > .92 * r.before)) {
                            o(r.level - 1),
                                r.done = !0;
                            return
                        }
                        a <= .02 ? r.slow = 0 : ++r.slow < 2 || r.level >= r.levels.length - 1 || (r.slow = 0,
                            r.before = a,
                            r.trial = !0,
                            o(r.level + 1))
                    }
                    ),
                    (0,
                        t.jsxs)(t.Fragment, {
                            children: [(0,
                                t.jsx)(eP, {
                                    shared: e,
                                    stage: l
                                }), (0,
                                    t.jsx)(Q, {
                                        shared: e,
                                        stage: l,
                                        onStation: a,
                                        onReady: o
                                    }), (0,
                                        t.jsx)(eM, {
                                            shared: e,
                                            stage: l
                                        }), (0,
                                            t.jsx)(H, {
                                                shared: e,
                                                stage: l
                                            })]
                        })
            })
            , eT = i.CHAPTERS.length + 2;
        o.setConsoleFunction((e, t, ...r) => {
            "warn" === e && t.startsWith("THREE.Clock: This module has been deprecated") || console[e](t, ...r)
        }
        );
        let ek = ["intro", ...i.CHAPTERS.map(e => e.id), "contact"]
            , eN = eT - 1
            , eF = (e, t, r) => Math.min(r, Math.max(t, e))
            , eR = () => document.documentElement.scrollHeight - window.innerHeight
            , eB = e => e / eN * eR()
            , eW = () => eR() > 0 ? window.scrollY / eR() * eN : 0;
        class eV extends r.Component {
            state = {
                failed: !1
            };
            static getDerivedStateFromError() {
                return {
                    failed: !0
                }
            }
            componentDidCatch() {
                this.props.onFail()
            }
            render() {
                return this.state.failed ? null : this.props.children
            }
        }
        e.s(["DotsStory", 0, function () {
            let e = (0,
                r.useRef)({
                    station: 0,
                    pointer: new o.Vector2,
                    inside: !1,
                    grabbing: !1,
                    twist: 0,
                    twistVel: 0,
                    turning: !1,
                    model: {
                        x: 0,
                        y: 0,
                        rx: 0,
                        ry: 0
                    },
                    pulse: {
                        x: 0,
                        y: 0,
                        n: 0
                    },
                    title: {
                        x0: 0,
                        y0: 0,
                        x1: 0,
                        y1: 0
                    },
                    tip: null,
                    ghost: null
                })
                , c = (0,
                    r.useRef)(null)
                , f = (0,
                    r.useRef)(!1)
                , v = (0,
                    r.useRef)(null)
                , g = (0,
                    r.useRef)({
                        moving: !1,
                        held: !1,
                        pull: 0,
                        from: 0,
                        quiet: 0,
                        guard: 0,
                        scrub: !1,
                        touchY: null,
                        dir: 0,
                        low: 1 / 0,
                        target: 0,
                        back: 0,
                        rise: 0,
                        recent: [],
                        slow: [],
                        queued: 0,
                        stepAt: 0,
                        active: !1
                    })
                , x = (0,
                    r.useRef)(null)
                , [w, y] = (0,
                    r.useState)(0)
                , [_, b] = (0,
                    r.useState)(!1)
                , [M, z] = (0,
                    r.useState)(!1)
                , [C, j] = (0,
                    r.useState)(!1)
                , S = (0,
                    r.useRef)(!1);
            (0,
                r.useEffect)(() => {
                    if (S.current = C,
                        C)
                        return document.documentElement.dataset.flat = "",
                            c.current?.destroy(),
                            () => void delete document.documentElement.dataset.flat
                }
                    , [C]);
            let [A, P] = (0,
                r.useState)(!1)
                , [E, T] = (0,
                    r.useState)(!1)
                , [k, N] = (0,
                    r.useState)(null)
                , F = (0,
                    r.useRef)(!1)
                , R = (0,
                    r.useCallback)(() => N(null), [])
                , B = (0,
                    r.useCallback)(() => b(!0), [])
                , W = (0,
                    r.useRef)({
                        via: "load",
                        at: 0,
                        max: 0,
                        last: -1
                    });
            (0,
                r.useEffect)(() => {
                    let e = window.setTimeout(s.startAnalytics, 6e3);
                    return () => window.clearTimeout(e)
                }
                    , []),
                (0,
                    r.useEffect)(() => {
                        if (!_)
                            return;
                        (0,
                            s.startAnalytics)();
                        let e = window.matchMedia("(max-aspect-ratio: 6/5)").matches;
                        (0,
                            s.track)("scene_ready", {
                                ms: Math.round(performance.now()),
                                layout: e ? window.innerWidth < 600 ? "phone" : "tablet" : "wide",
                                width: window.innerWidth,
                                height: window.innerHeight,
                                dpr: window.devicePixelRatio,
                                reduced_motion: window.matchMedia("(prefers-reduced-motion: reduce)").matches
                            })
                    }
                        , [_]),
                (0,
                    r.useEffect)(() => {
                        let e = W.current;
                        if (!_ || e.last === w)
                            return;
                        let t = window.setTimeout(() => {
                            let t = performance.now();
                            e.max = Math.max(e.max, w),
                                (0,
                                    s.remember)({
                                        last_stop: ek[w],
                                        max_stop: e.max
                                    }),
                                (0,
                                    s.track)("stop_viewed", {
                                        stop: w,
                                        stop_id: ek[w],
                                        via: e.via,
                                        previous: e.last < 0 ? null : ek[e.last],
                                        previous_seconds: e.last < 0 ? null : Math.round((t - e.at) / 1e3),
                                        max_stop: e.max
                                    }),
                                e.last = w,
                                e.at = t,
                                e.via = "scroll"
                        }
                            , e.last < 0 ? 0 : 900);
                        return () => window.clearTimeout(t)
                    }
                        , [w, _]),
                (0,
                    r.useEffect)(() => {
                        k && (0,
                            s.track)("case_opened", {
                                project: k.label,
                                stop_id: ek[w]
                            })
                    }
                        , [k]);
            let V = (e, t) => {
                W.current.via = e,
                    g.current.queued = 0,
                    I(t)
            }
                , L = (0,
                    r.useRef)([])
                , $ = (0,
                    r.useCallback)(e => {
                        let t = L.current;
                        if (t.length < 2)
                            return;
                        let r = eF(Math.floor(e), 0, t.length - 2);
                        v.current?.style.setProperty("--x", `${(t[r] + (t[r + 1] - t[r]) * (e - r)).toFixed(2)}px`)
                    }
                        , [])
                , I = (0,
                    r.useCallback)((e, t = 1.5) => {
                        let r = eB(eF(e, 0, eN))
                            , a = g.current;
                        if (!c.current)
                            return window.scrollTo(0, r);
                        a.moving = !0,
                            window.clearTimeout(a.guard),
                            a.guard = window.setTimeout(() => a.moving = !1, 1e3 * t + 300),
                            c.current.scrollTo(r, {
                                duration: t,
                                force: !0,
                                onComplete: () => {
                                    a.moving = !1,
                                        x.current?.()
                                }
                            })
                    }
                        , [])
                , J = (0,
                    r.useCallback)(e => {
                        let t = eB(eF(e, 0, eN));
                        c.current ? c.current.scrollTo(t, {
                            immediate: !0,
                            force: !0
                        }) : window.scrollTo(0, t)
                    }
                        , []);
            (0,
                r.useEffect)(() => {
                    let t = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? null : new n.default({
                        autoRaf: !0,
                        smoothWheel: !1,
                        virtualScroll: () => !1
                    });
                    c.current = t,
                        f.current || t?.stop();
                    let r = g.current
                        , a = 0
                        , o = () => {
                            if (r.moving || r.scrub || 0 !== r.pull)
                                return;
                            let e = eW();
                            Math.abs(e - Math.round(e)) > .004 && I(Math.round(e), .9)
                        }
                        , l = () => {
                            let t = eW();
                            e.current.station = t,
                                $(t),
                                t > .02 && P(!0),
                                window.clearTimeout(a),
                                a = window.setTimeout(o, 200)
                        }
                        ;
                    window.addEventListener("scroll", l, {
                        passive: !0
                    }),
                        l();
                    let i = {
                        w: window.innerWidth,
                        h: window.innerHeight,
                        at: Math.round(eW()),
                        timer: 0,
                        lock: !1
                    }
                        , u = () => {
                            i.lock || 0 !== r.pull || r.scrub || (i.at = Math.round(eW()))
                        }
                        ;
                    window.addEventListener("scroll", u, {
                        passive: !0
                    });
                    let d = () => {
                        if (window.innerWidth === i.w && 140 > Math.abs(window.innerHeight - i.h))
                            return;
                        i.w = window.innerWidth,
                            i.h = window.innerHeight,
                            i.lock = !0;
                        let e = i.at
                            , t = () => {
                                c.current?.resize(),
                                    window.scrollTo(0, eB(e))
                            }
                            ;
                        t(),
                            window.clearTimeout(i.timer),
                            i.timer = window.setTimeout(() => {
                                t(),
                                    i.lock = !1
                            }
                                , 200)
                    }
                        ;
                    window.addEventListener("resize", d);
                    let m = v.current?.parentElement
                        , p = () => {
                            if (!v.current || !m)
                                return;
                            let e = v.current.getBoundingClientRect().left;
                            L.current = [...m.querySelectorAll("[data-mark]")].map(t => {
                                let r = t.getBoundingClientRect();
                                return r.left + r.width / 2 - e
                            }
                            ),
                                $(eW())
                        }
                        , h = new ResizeObserver(p);
                    m && h.observe(m),
                        p(),
                        document.fonts?.ready.then(p);
                    let w = e => {
                        let t = r.from + e;
                        r.pull = 0,
                            r.held = !0,
                            r.dir = e,
                            r.low = 1 / 0,
                            r.slow.length = 0,
                            r.back = 0,
                            r.rise = 0,
                            r.queued = 0,
                            r.stepAt = performance.now(),
                            r.target = t < 0 || t > eN ? r.from : t,
                            I(r.target, t < 0 || t > eN ? .5 : 1.2)
                    }
                        ;
                    x.current = () => {
                        if (!r.queued)
                            return;
                        let e = r.queued;
                        r.from = r.target,
                            w(e),
                            r.active || (r.held = !1)
                    }
                        ;
                    let y = () => {
                        r.active = !1,
                            r.held = !1,
                            0 === r.pull || r.moving || I(r.from, .5),
                            r.pull = 0
                    }
                        , _ = t => {
                            if (t.ctrlKey || S.current)
                                return;
                            if (F.current) {
                                t.target.closest?.("[data-case-scroll]") || t.preventDefault();
                                return
                            }
                            if (t.preventDefault(),
                                !f.current || r.scrub || e.current.grabbing)
                                return;
                            window.clearTimeout(r.quiet),
                                r.quiet = window.setTimeout(y, 220),
                                r.active = !0;
                            let a = 1 === t.deltaMode ? 16 * t.deltaY : 2 === t.deltaMode ? t.deltaY * window.innerHeight : t.deltaY;
                            for (r.recent.push([t.timeStamp, Math.abs(a)]); r.recent.length > 1 && t.timeStamp - r.recent[0][0] > 70;)
                                r.recent.shift();
                            let o = r.recent.reduce((e, t) => e + t[1], 0) / 70;
                            if (r.held) {
                                if (Math.sign(a) === -r.dir) {
                                    if (r.back += Math.abs(a),
                                        r.back < 36)
                                        return;
                                    return r.from = r.moving ? r.target : Math.round(eW()),
                                        void w(-r.dir)
                                }
                                for (r.back = 0,
                                    r.slow.push([t.timeStamp, o]); r.slow.length > 1 && t.timeStamp - r.slow[0][0] > 400;)
                                    r.slow.shift();
                                let e = r.slow.findLast(e => t.timeStamp - e[0] >= 110);
                                if (r.moving) {
                                    let a = t.timeStamp - r.stepAt > 300 && o > .5 && !!e && o >= 1.5 * e[1];
                                    r.rise = a ? r.rise + 1 : 0,
                                        r.rise >= 3 && (r.queued = r.dir,
                                            r.rise = 0);
                                    return
                                }
                                if (r.rise = o > .3 && e && o >= .92 * e[1] ? r.rise + 1 : 0,
                                    r.rise < 3)
                                    return;
                                r.held = !1,
                                    r.pull = 0
                            }
                            r.moving || (0 === r.pull && (r.from = Math.round(eW())),
                                r.pull += a,
                                Math.abs(r.pull) >= 120 ? w(Math.sign(r.pull)) : J(r.from + r.pull / 120 * .12))
                        }
                        ;
                    window.addEventListener("wheel", _, {
                        passive: !1
                    });
                    let b = e => {
                        S.current || 1 !== e.touches.length || r.moving || F.current || (r.touchY = e.touches[0].clientY,
                            r.from = Math.round(eW()),
                            r.held = !1)
                    }
                        , M = t => {
                            if (S.current || 1 !== t.touches.length)
                                return;
                            if (F.current) {
                                t.target.closest?.("[data-case-scroll]") || t.preventDefault();
                                return
                            }
                            if (t.preventDefault(),
                                !f.current || null === r.touchY || r.held || r.moving || e.current.grabbing)
                                return;
                            let a = r.touchY - t.touches[0].clientY;
                            r.pull = a,
                                Math.abs(a) >= 60 ? w(Math.sign(a)) : J(r.from + a / 60 * .12)
                        }
                        , z = () => {
                            r.touchY = null,
                                y()
                        }
                        ;
                    window.addEventListener("touchstart", b, {
                        passive: !0
                    }),
                        window.addEventListener("touchmove", M, {
                            passive: !1
                        }),
                        window.addEventListener("touchend", z),
                        window.addEventListener("touchcancel", z);
                    let C = e.current
                        , j = e => ((e.clientX - C.model.x) / C.model.rx) ** 2 + ((e.clientY - C.model.y) / C.model.ry) ** 2 < 1
                        , A = null
                        , E = null
                        , T = !1
                        , k = e => {
                            if (C.pointer.set(e.clientX / window.innerWidth * 2 - 1, -(2 * (e.clientY / window.innerHeight)) + 1),
                                C.inside = "mouse" === e.pointerType,
                                A) {
                                let t = performance.now()
                                    , r = (e.clientX - A.x) * .009;
                                C.twist += r,
                                    C.twistVel = r / Math.max(.008, (t - A.t) / 1e3),
                                    A = {
                                        x: e.clientX,
                                        t: t
                                    };
                                return
                            }
                            let t = f.current && "mouse" === e.pointerType && !C.grabbing && j(e) && "CANVAS" === e.target.tagName;
                            t && "" === document.body.style.cursor ? (document.body.style.cursor = "grab",
                                T = !0) : !t && T && "grab" === document.body.style.cursor && (document.body.style.cursor = "",
                                    T = !1)
                        }
                        , N = e => {
                            f.current && 0 === e.button && !C.grabbing && j(e) && "CANVAS" === e.target.tagName && (A = {
                                x: e.clientX,
                                t: performance.now()
                            },
                                E = {
                                    x: e.clientX,
                                    y: e.clientY,
                                    t: A.t
                                },
                                C.turning = !0,
                                C.twistVel = 0,
                                document.body.style.cursor = "grabbing",
                                T = !0)
                        }
                        , R = e => {
                            A && (E && "pointerup" === e.type && performance.now() - E.t < 350 && 6 > Math.hypot(e.clientX - E.x, e.clientY - E.y) ? (C.pulse.x = e.clientX / window.innerWidth * 2 - 1,
                                C.pulse.y = -(2 * (e.clientY / window.innerHeight)) + 1,
                                C.pulse.n++) : Math.abs(C.twist) > .15 && (0,
                                    s.trackOnce)("model_rotated"),
                                E = null,
                                performance.now() - A.t > 80 && (C.twistVel = 0),
                                A = null,
                                C.turning = !1,
                                document.body.style.cursor = "grab")
                        }
                        ;
                    window.addEventListener("pointermove", k),
                        window.addEventListener("pointerdown", N),
                        window.addEventListener("pointerup", R),
                        window.addEventListener("pointercancel", R);
                    let B = () => e.current.inside = !1;
                    document.documentElement.addEventListener("mouseleave", B);
                    let V = e => {
                        if (S.current)
                            return;
                        let t = ["ArrowDown", "ArrowRight", "PageDown"].includes(e.key) || " " === e.key && !e.shiftKey
                            , a = ["ArrowUp", "ArrowLeft", "PageUp"].includes(e.key) || " " === e.key && e.shiftKey;
                        if (!t && !a || F.current)
                            return;
                        if (!f.current)
                            return e.preventDefault();
                        let o = document.activeElement?.tagName;
                        (" " !== e.key || "BUTTON" !== o && "A" !== o) && (e.preventDefault(),
                            r.moving || (W.current.via = "key",
                                I(Math.round(eW()) + (t ? 1 : -1))))
                    }
                        ;
                    return window.addEventListener("keydown", V),
                        () => {
                            window.clearTimeout(a),
                                window.clearTimeout(r.quiet),
                                window.clearTimeout(r.guard),
                                window.removeEventListener("scroll", l),
                                window.removeEventListener("scroll", u),
                                window.removeEventListener("resize", d),
                                window.clearTimeout(i.timer),
                                h.disconnect(),
                                window.removeEventListener("wheel", _),
                                window.removeEventListener("touchstart", b),
                                window.removeEventListener("touchmove", M),
                                window.removeEventListener("touchend", z),
                                window.removeEventListener("touchcancel", z),
                                window.removeEventListener("pointermove", k),
                                window.removeEventListener("pointerdown", N),
                                window.removeEventListener("pointerup", R),
                                window.removeEventListener("pointercancel", R),
                                document.documentElement.removeEventListener("mouseleave", B),
                                window.removeEventListener("keydown", V),
                                t?.destroy(),
                                c.current = null
                        }
                }
                    , [I, J]),
                (0,
                    r.useEffect)(() => {
                        f.current = _,
                            _ && c.current?.start()
                    }
                        , [_]);
            let H = e => {
                let t = e - v.current.getBoundingClientRect().left
                    , r = L.current
                    , a = 0;
                for (; a < r.length - 2 && t > r[a + 1];)
                    a++;
                J(r.length < 2 ? 0 : eF(a + (t - r[a]) / (r[a + 1] - r[a]), 0, eN))
            }
                , O = {
                    onPointerDown: e => {
                        _ && (e.currentTarget.setPointerCapture(e.pointerId),
                            g.current.scrub = !0,
                            W.current.via = "scrub",
                            (0,
                                s.trackOnce)("timeline_scrubbed"),
                            T(!0),
                            H(e.clientX))
                    }
                    ,
                    onPointerMove: e => {
                        g.current.scrub && H(e.clientX)
                    }
                    ,
                    onPointerUp: () => {
                        g.current.scrub && (g.current.scrub = !1,
                            T(!1),
                            I(Math.round(eW()), .6))
                    }
                }
                , G = (0,
                    r.useRef)(null)
                , [D, q] = (0,
                    r.useState)(null);
            (0,
                r.useEffect)(() => {
                    let e = G.current;
                    if (!e)
                        return;
                    let t = {
                        x: 0,
                        y: 0
                    }
                        , r = {
                            x: 0,
                            y: 0,
                            placed: !1
                        }
                        , a = e => {
                            t.x = e.clientX,
                                t.y = e.clientY,
                                r.placed || (r.x = t.x,
                                    r.y = t.y,
                                    r.placed = !0)
                        }
                        , o = 0
                        , l = () => {
                            r.x += (t.x - r.x) * .16,
                                r.y += (t.y - r.y) * .16,
                                e.style.transform = `translate3d(${r.x}px, ${r.y}px, 0)`,
                                o = requestAnimationFrame(l)
                        }
                        ;
                    return window.addEventListener("pointermove", a),
                        o = requestAnimationFrame(l),
                        () => {
                            window.removeEventListener("pointermove", a),
                                cancelAnimationFrame(o)
                        }
                }
                    , []);
            let U = e => e ? {
                onPointerEnter: t => "mouse" === t.pointerType && q(e),
                onPointerLeave: () => q(null)
            } : {};
            (0,
                r.useEffect)(() => {
                    q(null),
                        N(null)
                }
                    , [w]),
                (0,
                    r.useEffect)(() => {
                        F.current = null !== k,
                            k && q(null),
                            f.current && (k ? c.current?.stop() : c.current?.start())
                    }
                        , [k]);
            let Y = w >= 1 && w <= i.CHAPTERS.length ? i.CHAPTERS[w - 1] : null
                , X = w < i.CHAPTERS.length ? i.CHAPTERS[w] : null;
            return (0,
                t.jsxs)("div", {
                    className: p.default.dots,
                    "data-live": M || void 0,
                    style: {
                        height: `calc(100svh + ${120 * eN}vh)`
                    },
                    children: [(0,
                        t.jsx)("div", {
                            className: p.default.loader,
                            "aria-hidden": !0,
                            children: (0,
                                t.jsx)("span", {})
                        }), (0,
                            t.jsx)("div", {
                                className: p.default.canvas,
                                children: !C && (0,
                                    t.jsx)(eV, {
                                        onFail: () => j(!0),
                                        children: (0,
                                            t.jsx)(l.Canvas, {
                                                dpr: [1, 2],
                                                camera: {
                                                    fov: 30,
                                                    near: .1,
                                                    far: 20,
                                                    position: [0, 0, 2.5]
                                                },
                                                gl: {
                                                    antialias: !1,
                                                    powerPreference: "high-performance"
                                                },
                                                onCreated: () => z(!0),
                                                children: (0,
                                                    t.jsx)(eE, {
                                                        shared: e,
                                                        onStation: y,
                                                        onReady: B
                                                    })
                                            })
                                    })
                            }), (0,
                                t.jsx)("div", {
                                    className: p.default.preview,
                                    ref: G,
                                    "aria-hidden": !0,
                                    children: (0,
                                        t.jsx)("div", {
                                            className: p.default.previewCard,
                                            "data-on": !!D || void 0,
                                            children: D && (0,
                                                t.jsx)("img", {
                                                    src: D,
                                                    alt: ""
                                                })
                                        })
                                }), (0,
                                    t.jsx)(h, {
                                        project: k,
                                        list: Y?.links?.filter(e => e.more) ?? [],
                                        tone: w % 2 == 0 ? "paper" : "ink",
                                        onPick: N,
                                        onClose: R
                                    }), (0,
                                    t.jsxs)("div", {
                                        className: p.default.hud,
                                        "data-ready": _ || void 0,
                                        "data-stop": w,
                                        children: [(0,
                                                t.jsxs)("header", {
                                                    className: p.default.top,
                                                    children: [(0,
                                                        t.jsx)("button", {
                                                            type: "button",
                                                            className: p.default.home,
                                                            onClick: () => V("home", 0),
                                                            children: "Dikshant Gaikwad"
                                                        }), (0,
                                                            t.jsxs)("nav", {
                                                                className: p.default.contacts,
                                                                "data-more": u.PHOTOS_OPEN || void 0,
                                                                children: [u.PHOTOS_OPEN && (0,
                                                                    t.jsx)(a.default, {
                                                                        href: "/photos",
                                                                        onClick: () => (0,
                                                                            s.track)("photos_opened", {
                                                                                place: "header"
                                                                            }),
                                                                        children: "About"
                                                                    }), i.CONTACTS.map(e => (0,
                                                                        t.jsx)("a", {
                                                                            "data-k": e.label,
                                                                            href: e.href,
                                                                            target: e.href.startsWith("http") ? "_blank" : void 0,
                                                                            rel: "noreferrer",
                                                                            onClick: () => (0,
                                                                                s.track)("contact_clicked", {
                                                                                    channel: e.label,
                                                                                    place: "header"
                                                                                }),
                                                                            children: e.label
                                                                        }, e.label))]
                                                            })]
                                                }), (0,
                                                    t.jsxs)("section", {
                                                        className: p.default.panel,
                                                        "aria-live": "polite",
                                                        children: [0 === w && (0,
                                                            t.jsxs)("div", {
                                                                className: p.default.left,
                                                                children: [(0,
                                                                    t.jsx)("h1", {
                                                                        className: p.default.sr,
                                                                        children: "Dikshant Gaikwad"
                                                                    }), (0,
                                                                        t.jsxs)("p", {
                                                                            className: p.default.lead,
                                                                            children: ["Full Stack Developer,", (0,
                                                                                t.jsx)("br", {}), "AI Enthusiast & ", (0,
                                                                                t.jsx)("span", {
                                                                                    className: p.default.keep,
                                                                                    children: "Data Analyst."
                                                                                })]
                                                                        }), (0,
                                                                            t.jsx)("p", {
                                                                                className: p.default.note,
                                                                                children: "I'm a Computer Engineering student passionate about building modern web applications, developing AI-powered solutions, and transforming complex data into meaningful insights. Explore my journey through projects, internships, and achievements in technology."
                                                                            }), (0,
                                                                                t.jsxs)("div", {
                                                                                    className: p.default.begin,
                                                                                    children: [(0,
                                                                                        t.jsxs)("button", {
                                                                                            type: "button",
                                                                                            className: p.default.start,
                                                                                            onClick: () => V("start", 1),
                                                                                            disabled: !_,
                                                                                            children: ["Start at 2025 ", (0,
                                                                                                t.jsx)("span", {
                                                                                                    "aria-hidden": !0,
                                                                                                    children: "↓"
                                                                                                })]
                                                                                        }), (0,
                                                                                            t.jsxs)("span", {
                                                                                                className: p.default.beginHint,
                                                                                                "aria-hidden": !0,
                                                                                                children: [(0,
                                                                                                    t.jsx)("span", {
                                                                                                        className: p.default.cueMouse,
                                                                                                        children: "or scroll down"
                                                                                                    }), (0,
                                                                                                        t.jsx)("span", {
                                                                                                            className: p.default.cueTouch,
                                                                                                            children: "or swipe up"
                                                                                                        })]
                                                                                            })]
                                                                                })]
                                                            }), Y && (0,
                                                                t.jsxs)(t.Fragment, {
                                                                    children: [(0,
                                                                        t.jsxs)("div", {
                                                                            className: p.default.left,
                                                                            children: [(0,
                                                                                t.jsx)("h2", {
                                                                                    className: p.default.sr,
                                                                                    children: Y.place
                                                                                }), (0,
                                                                                    t.jsx)("p", {
                                                                                        className: p.default.years,
                                                                                        children: (0,
                                                                                            t.jsx)(m, {
                                                                                                text: Y.years.replace(/ —$/, " — now"),
                                                                                                delay: .3
                                                                                            })
                                                                                    }), (0,
                                                                                        t.jsx)("p", {
                                                                                            className: p.default.role,
                                                                                            children: (0,
                                                                                                t.jsx)(d, {
                                                                                                    text: Y.role,
                                                                                                    delay: .38
                                                                                                })
                                                                                        }), (0,
                                                                                            t.jsx)("p", {
                                                                                                className: p.default.about,
                                                                                                children: Y.about
                                                                                            }), (0,
                                                                                                t.jsxs)("p", {
                                                                                                    className: p.default.work,
                                                                                                    children: [Y.line, Y.extra && (0,
                                                                                                        t.jsxs)("span", {
                                                                                                            className: p.default.extra,
                                                                                                            children: [" ", Y.extra]
                                                                                                        })]
                                                                                                }), Y.team && (0,
                                                                                                    t.jsx)("p", {
                                                                                                        className: p.default.team,
                                                                                                        children: (0,
                                                                                                            t.jsx)(d, {
                                                                                                                text: Y.team,
                                                                                                                delay: .5
                                                                                                            })
                                                                                                    }), Y.second && (0,
                                                                                                        t.jsxs)("div", {
                                                                                                            className: p.default.left,
                                                                                                            "data-second": !0,
                                                                                                            children: [(0,
                                                                                                                t.jsx)("p", {
                                                                                                                    className: p.default.years,
                                                                                                                    children: (0,
                                                                                                                        t.jsx)(m, {
                                                                                                                            text: Y.second.years,
                                                                                                                            delay: .42
                                                                                                                        })
                                                                                                                }), (0,
                                                                                                                    t.jsx)("p", {
                                                                                                                        className: p.default.role,
                                                                                                                        children: (0,
                                                                                                                            t.jsx)(d, {
                                                                                                                                text: Y.second.role,
                                                                                                                                delay: .48
                                                                                                                            })
                                                                                                                    }), (0,
                                                                                                                        t.jsx)("p", {
                                                                                                                            className: p.default.about,
                                                                                                                            children: Y.second.about
                                                                                                                        }), (0,
                                                                                                                            t.jsx)("p", {
                                                                                                                                className: p.default.work,
                                                                                                                                children: Y.second.line
                                                                                                                            })]
                                                                                                        })]
                                                                        }), (0,
                                                                            t.jsxs)("div", {
                                                                                className: p.default.right,
                                                                                "data-compact": Y.compact || void 0,
                                                                                children: [Y.did && (0,
                                                                                    t.jsxs)(t.Fragment, {
                                                                                        children: [(0,
                                                                                            t.jsx)("p", {
                                                                                                className: p.default.label,
                                                                                                children: (0,
                                                                                                    t.jsx)(d, {
                                                                                                        text: Y.didLabel ?? "What I did",
                                                                                                        delay: .42
                                                                                                    })
                                                                                            }), (0,
                                                                                                t.jsx)("ul", {
                                                                                                    className: p.default.did,
                                                                                                    "data-compact": Y.compact || void 0,
                                                                                                    children: Y.did.map(e => (0,
                                                                                                        t.jsx)("li", {
                                                                                                            children: e
                                                                                                        }, e))
                                                                                                })]
                                                                                    }), Y.secondDid && (0,
                                                                                        t.jsxs)(t.Fragment, {
                                                                                            children: [(0,
                                                                                                t.jsx)("p", {
                                                                                                    className: p.default.label,
                                                                                                    children: (0,
                                                                                                        t.jsx)(d, {
                                                                                                            text: Y.secondDidLabel ?? "Highlights",
                                                                                                            delay: .5
                                                                                                        })
                                                                                                }), (0,
                                                                                                    t.jsx)("ul", {
                                                                                                        className: p.default.did,
                                                                                                        "data-compact": Y.compact || void 0,
                                                                                                        children: Y.secondDid.map(e => (0,
                                                                                                            t.jsx)("li", {
                                                                                                                children: e
                                                                                                            }, e))
                                                                                                    })]
                                                                                        }), Y.groups && (0,
                                                                                        t.jsxs)(t.Fragment, {
                                                                                            children: [(0,
                                                                                                t.jsx)("p", {
                                                                                                    className: p.default.label,
                                                                                                    children: (0,
                                                                                                        t.jsx)(d, {
                                                                                                            text: Y.didLabel ?? "What I work with",
                                                                                                            delay: .42
                                                                                                        })
                                                                                                }), Y.groups.map(e => (0,
                                                                                                    t.jsxs)(t.Fragment, {
                                                                                                        children: [(0,
                                                                                                            t.jsx)("p", {
                                                                                                                className: p.default.label,
                                                                                                                "data-sub": !0,
                                                                                                                children: e.title
                                                                                                            }), (0,
                                                                                                                t.jsx)("ul", {
                                                                                                                    className: p.default.did,
                                                                                                                    "data-compact": !0,
                                                                                                                    children: e.items.map(e => (0,
                                                                                                                        t.jsx)("li", {
                                                                                                                            children: e
                                                                                                                        }, e))
                                                                                                                })]
                                                                                                    }, e.title))]
                                                                                        }), (0,
                                                                                            t.jsxs)("p", {
                                                                                            className: p.default.sr,
                                                                                            children: ["Stack: ", Y.stack.join(", ")]
                                                                                        }), Y.links && (0,
                                                                                            t.jsxs)(t.Fragment, {
                                                                                                children: [(0,
                                                                                                    t.jsx)("p", {
                                                                                                        className: p.default.label,
                                                                                                        children: (0,
                                                                                                            t.jsx)(d, {
                                                                                                                text: Y.linksLabel ?? (Y.links.length > 1 ? "Projects" : "Project"),
                                                                                                                delay: .5
                                                                                                            })
                                                                                                    }), (0,
                                                                                                        t.jsx)("ul", {
                                                                                                            className: p.default.projects,
                                                                                                            children: Y.links.map(e => (0,
                                                                                                                t.jsxs)("li", {
                                                                                                                    children: [e.more ? (0,
                                                                                                                        t.jsxs)("button", {
                                                                                                                            type: "button",
                                                                                                                            className: p.default.projectOpen,
                                                                                                                            onClick: () => N(e),
                                                                                                                            "aria-haspopup": "dialog",
                                                                                                                            ...U(e.image),
                                                                                                                            children: [e.label, (0,
                                                                                                                                t.jsx)("span", {
                                                                                                                                    className: p.default.projectTag,
                                                                                                                                    children: e.tag ?? "case"
                                                                                                                                })]
                                                                                                                        }) : e.href ? (0,
                                                                                                                            t.jsxs)("a", {
                                                                                                                                href: e.href,
                                                                                                                                target: "_blank",
                                                                                                                                rel: "noreferrer",
                                                                                                                                onClick: () => (0,
                                                                                                                                    s.track)("project_link_clicked", {
                                                                                                                                        project: e.label,
                                                                                                                                        place: "list"
                                                                                                                                    }),
                                                                                                                                ...U(e.image),
                                                                                                                                children: [e.label, (0,
                                                                                                                                    t.jsx)("span", {
                                                                                                                                        className: p.default.projectTag,
                                                                                                                                        "aria-hidden": !0,
                                                                                                                                        children: e.tag ?? "↗"
                                                                                                                                    })]
                                                                                                                            }) : (0,
                                                                                                                                t.jsxs)(t.Fragment, {
                                                                                                                                    children: [(0,
                                                                                                                                        t.jsx)("span", {
                                                                                                                                            children: e.label
                                                                                                                                        }), e.tag && (0,
                                                                                                                                            t.jsx)("span", {
                                                                                                                                                className: p.default.projectTag,
                                                                                                                                                children: e.tag
                                                                                                                                            })]
                                                                                                                                }), e.note && (0,
                                                                                                                                t.jsxs)("span", {
                                                                                                                                    className: p.default.projectNote,
                                                                                                                                    children: [" — ", e.note]
                                                                                                                                }), e.details && (0,
                                                                                                                                    t.jsx)("ul", {
                                                                                                                                        className: p.default.did,
                                                                                                                                        "data-compact": !0,
                                                                                                                                        style: { width: "100%", marginTop: 4 },
                                                                                                                                        children: e.details.map(e => (0,
                                                                                                                                            t.jsx)("li", {
                                                                                                                                                children: e
                                                                                                                                            }, e))
                                                                                                                                    })]
                                                                                                                }, e.label))
                                                                                                        })]
                                                                                            }), Y.afterDid && (0,
                                                                                                t.jsxs)(t.Fragment, {
                                                                                                    children: [(0,
                                                                                                        t.jsx)("p", {
                                                                                                            className: p.default.label,
                                                                                                            children: (0,
                                                                                                                t.jsx)(d, {
                                                                                                                    text: Y.afterDidLabel ?? "Achievements",
                                                                                                                    delay: .55
                                                                                                                })
                                                                                                        }), (0,
                                                                                                            t.jsx)("ul", {
                                                                                                                className: p.default.did,
                                                                                                                children: Y.afterDid.map(e => (0,
                                                                                                                    t.jsx)("li", {
                                                                                                                        children: e
                                                                                                                    }, e))
                                                                                                            })]
                                                                                                })]
                                                                            })]
                                                                }), w === eN && (0,
                                                                    t.jsxs)("p", {
                                                                        className: p.default.sr,
                                                                        children: [i.THESIS, " ", (0,
                                                                            t.jsx)("a", {
                                                                                href: `mailto:${i.EMAIL}`,
                                                                                children: i.EMAIL
                                                                            })]
                                                                    })]
                                                    }, w), (0,
                                                        t.jsx)("div", {
                                                            className: p.default.next,
                                                            children: 0 === w ? null : X ? (0,
                                                                t.jsxs)("button", {
                                                                    type: "button",
                                                                    className: p.default.nextButton,
                                                                    onClick: () => V("next", w + 1),
                                                                    children: ["Next: ", X.place, " ", (0,
                                                                        t.jsx)("span", {
                                                                            "aria-hidden": !0,
                                                                            children: "↓"
                                                                        })]
                                                                }) : w < eN ? (0,
                                                                    t.jsxs)("button", {
                                                                        type: "button",
                                                                        className: p.default.nextButton,
                                                                        onClick: () => V("next", eN),
                                                                        children: ["Next: Contact Me ", (0,
                                                                            t.jsx)("span", {
                                                                                "aria-hidden": !0,
                                                                                children: "↓"
                                                                            })]
                                                                    }) : (0,
                                                                        t.jsxs)("button", {
                                                                            type: "button",
                                                                            className: p.default.nextButton,
                                                                            onClick: () => V("back", 0),
                                                                            children: ["Back to start ", (0,
                                                                                t.jsx)("span", {
                                                                                    "aria-hidden": !0,
                                                                                    children: "↑"
                                                                                })]
                                                                        })
                                                        }), _ && 0 === w && !A && (0,
                                                            t.jsxs)("div", {
                                                                className: p.default.cue,
                                                                "aria-hidden": !0,
                                                                children: [(0,
                                                                    t.jsx)("span", {
                                                                        className: p.default.mouse
                                                                    }), (0,
                                                                        t.jsx)("span", {
                                                                            className: p.default.cueMouse,
                                                                            children: "Scroll down"
                                                                        }), (0,
                                                                            t.jsx)("span", {
                                                                                className: p.default.cueTouch,
                                                                                children: "Swipe up"
                                                                            })]
                                                            }), (0,
                                                                t.jsx)("div", {
                                                                    className: p.default.tip,
                                                                    style: {
                                                                        opacity: 0
                                                                    },
                                                                    role: "status",
                                                                    "aria-live": "polite",
                                                                    ref: t => void (e.current.tip = t)
                                                                }), (0,
                                                                    t.jsx)("div", {
                                                                        className: p.default.ghost,
                                                                        style: {
                                                                            opacity: 0
                                                                        },
                                                                        "aria-hidden": !0,
                                                                        ref: t => void (e.current.ghost = t)
                                                                    }), (0,
                                                                        t.jsxs)("nav", {
                                                                            className: p.default.rail,
                                                                            "aria-label": "Career stops",
                                                                            children: [(0,
                                                                                t.jsx)("div", {
                                                                                    className: p.default.track,
                                                                                    ref: v,
                                                                                    "data-drag": E || void 0,
                                                                                    role: "slider",
                                                                                    "aria-label": "Timeline",
                                                                                    "aria-valuemin": 0,
                                                                                    "aria-valuemax": eN,
                                                                                    "aria-valuenow": w,
                                                                                    ...O,
                                                                                    onPointerCancel: O.onPointerUp,
                                                                                    children: (0,
                                                                                        t.jsx)("span", {
                                                                                            className: p.default.knob
                                                                                        })
                                                                                }), (0,
                                                                                    t.jsxs)("ol", {
                                                                                        children: [(0,
                                                                                            t.jsx)("li", {
                                                                                                children: (0,
                                                                                                    t.jsx)("button", {
                                                                                                        type: "button",
                                                                                                        className: p.default.stop,
                                                                                                        "data-on": 0 === w || void 0,
                                                                                                        onClick: () => V("timeline", 0),
                                                                                                        children: (0,
                                                                                                            t.jsx)("span", {
                                                                                                                className: p.default.stopLabel,
                                                                                                                "data-mark": !0,
                                                                                                                children: (0,
                                                                                                                    t.jsx)("span", {
                                                                                                                        className: p.default.stopName,
                                                                                                                        children: "Home"
                                                                                                                    })
                                                                                                            })
                                                                                                    })
                                                                                            }), i.CHAPTERS.map((e, r) => (0,
                                                                                                t.jsx)("li", {
                                                                                                    children: (0,
                                                                                                        t.jsx)("button", {
                                                                                                            type: "button",
                                                                                                            className: p.default.stop,
                                                                                                            "data-on": w === r + 1 || void 0,
                                                                                                            "aria-current": w === r + 1 ? "step" : void 0,
                                                                                                            onClick: () => V("timeline", r + 1),
                                                                                                            children: (0,
                                                                                                                t.jsx)("span", {
                                                                                                                    className: p.default.stopLabel,
                                                                                                                    "data-mark": !0,
                                                                                                                    children: (0,
                                                                                                                        t.jsx)("span", {
                                                                                                                            className: p.default.stopName,
                                                                                                                            children: e.place
                                                                                                                        })
                                                                                                                })
                                                                                                        })
                                                                                                }, e.id)), (0,
                                                                                                    t.jsx)("li", {
                                                                                                        children: (0,
                                                                                                            t.jsx)("button", {
                                                                                                                type: "button",
                                                                                                                className: p.default.stop,
                                                                                                                "data-on": w === eN || void 0,
                                                                                                                onClick: () => V("timeline", eN),
                                                                                                                children: (0,
                                                                                                                    t.jsx)("span", {
                                                                                                                        className: p.default.stopLabel,
                                                                                                                        "data-mark": !0,
                                                                                                                        children: (0,
                                                                                                                            t.jsx)("span", {
                                                                                                                                className: p.default.stopName,
                                                                                                                                children: "Contact Me"
                                                                                                                            })
                                                                                                                    })
                                                                                                            })
                                                                                                    })]
                                                                                    })]
                                                                        })]
                                        })]
                })
        }
        ], 30988)
    }
]);
