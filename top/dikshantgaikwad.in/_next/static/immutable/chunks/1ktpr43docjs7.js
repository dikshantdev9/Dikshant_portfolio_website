(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 68945, e => {
    e.v({
        appear: "photos-module__CobqyW__appear",
        bar: "photos-module__CobqyW__bar",
        big: "photos-module__CobqyW__big",
        close: "photos-module__CobqyW__close",
        contacts: "photos-module__CobqyW__contacts",
        curtain: "photos-module__CobqyW__curtain",
        fade: "photos-module__CobqyW__fade",
        frame: "photos-module__CobqyW__frame",
        grid: "photos-module__CobqyW__grid",
        intro: "photos-module__CobqyW__intro",
        item: "photos-module__CobqyW__item",
        lead: "photos-module__CobqyW__lead",
        letter: "photos-module__CobqyW__letter",
        lift: "photos-module__CobqyW__lift",
        main: "photos-module__CobqyW__main",
        next: "photos-module__CobqyW__next",
        page: "photos-module__CobqyW__page",
        prev: "photos-module__CobqyW__prev",
        settle: "photos-module__CobqyW__settle",
        title: "photos-module__CobqyW__title",
        top: "photos-module__CobqyW__top",
        viewer: "photos-module__CobqyW__viewer",
        profile: "photos-module__CobqyW__profile",
        photoCol: "photos-module__CobqyW__photoCol",
        photoFrame: "photos-module__CobqyW__photoFrame",
        photoImg: "photos-module__CobqyW__photoImg",
        infoCol: "photos-module__CobqyW__infoCol",
        infoHeader: "photos-module__CobqyW__infoHeader",
        brand: "photos-module__CobqyW__brand",
        roleTitle: "photos-module__CobqyW__roleTitle",
        kicker: "photos-module__CobqyW__kicker",
        stats: "photos-module__CobqyW__stats",
        stat: "photos-module__CobqyW__stat",
        statVal: "photos-module__CobqyW__statVal",
        statLabel: "photos-module__CobqyW__statLabel",
        sections: "photos-module__CobqyW__sections",
        sec: "photos-module__CobqyW__sec",
        secHead: "photos-module__CobqyW__secHead",
        secBody: "photos-module__CobqyW__secBody",
        cta: "photos-module__CobqyW__cta",
        ctaLine: "photos-module__CobqyW__ctaLine",
        ctaLinks: "photos-module__CobqyW__ctaLinks",
        ctaBtn: "photos-module__CobqyW__ctaBtn",
        ctaPrimary: "photos-module__CobqyW__ctaPrimary"
    })
}
, 11115, e => {
    "use strict";
    var t = e.i(43476)
      , l = e.i(71645)
      , o = e.i(22016)
      , s = e.i(53913)
      , n = e.i(58249)
      , r = e.i(68945);

    var SECTIONS = [
        {
            heading: "WHO I AM",
            body: "Computer Engineering Student | Full Stack Developer | AI Enthusiast | Data Analyst"
        },
        {
            heading: "WHAT I KNOW",
            body: "Python · SQL · Java · React · Node.js · MySQL · MongoDB · AI Integration"
        },
        {
            heading: "WHAT I HAVE BUILT",
            body: "CareerPilot AI · Smart CNG Booking System"
        },
        {
            heading: "EXPERIENCE",
            body: "Mobile Application Developer Intern – Sumago Infotech"
        },
        {
            heading: "EDUCATION",
            body: "B.E. Computer Engineering (2028) · Diploma IT (88.44%)"
        },
        {
            heading: "ACHIEVEMENTS",
            body: "State-Level 1st Place · 2 Research Papers"
        }
    ];

    var STATS = [
        { value: "8+", label: "Projects" },
        { value: "2", label: "Research papers" },
        { value: "1st", label: "State-level award" }
    ];

    e.s(["Photos", 0, function () {
        (0, l.useEffect)(() => {
            if ("function" == typeof n.startAnalytics) n.startAnalytics();
        }, []);

        return (0, t.jsxs)("div", {
            className: r.default.page,
            children: [
                (0, t.jsx)("div", {
                    className: r.default.curtain,
                    "aria-hidden": !0
                }),
                (0, t.jsxs)("header", {
                    className: r.default.top,
                    children: [
                        (0, t.jsx)(o.default, {
                            href: "/",
                            children: "Dikshant Gaikwad"
                        }),
                        (0, t.jsxs)("nav", {
                            className: r.default.contacts,
                            children: [
                                (0, t.jsx)(o.default, {
                                    href: "/",
                                    children: "Work"
                                }),
                                s.CONTACTS.map(e => (0, t.jsx)("a", {
                                    "data-k": e.label,
                                    href: e.href,
                                    target: e.href.startsWith("http") ? "_blank" : void 0,
                                    rel: "noreferrer",
                                    onClick: () => (0, n.track)("contact_clicked", {
                                        channel: e.label,
                                        place: "photos"
                                    }),
                                    children: e.label
                                }, e.label))
                            ]
                        })
                    ]
                }),
                (0, t.jsx)("main", {
                    className: r.default.main,
                    children: (0, t.jsxs)("section", {
                        className: r.default.profile,
                        "aria-label": "Professional Profile",
                        children: [
                            (0, t.jsx)("div", {
                                className: r.default.photoCol,
                                children: (0, t.jsx)("div", {
                                    className: r.default.photoFrame,
                                    children: (0, t.jsx)("img", {
                                        src: "/photos/profile.jpg",
                                        alt: "Dikshant Gaikwad",
                                        className: r.default.photoImg
                                    })
                                })
                            }),
                            (0, t.jsxs)("div", {
                                className: r.default.infoCol,
                                children: [
                                    (0, t.jsxs)("div", {
                                        className: r.default.infoHeader,
                                        children: [
                                            (0, t.jsx)("p", {
                                                className: r.default.kicker,
                                                children: "RECRUITER OVERVIEW · 2026"
                                            }),
                                            (0, t.jsx)("h1", {
                                                className: r.default.brand,
                                                children: "DIKSHANT®"
                                            }),
                                            (0, t.jsx)("p", {
                                                className: r.default.roleTitle,
                                                children: "Professional Profile"
                                            })
                                        ]
                                    }),
                                    (0, t.jsx)("div", {
                                        className: r.default.stats,
                                        children: STATS.map(item => (0, t.jsxs)("div", {
                                            className: r.default.stat,
                                            children: [
                                                (0, t.jsx)("span", {
                                                    className: r.default.statVal,
                                                    children: item.value
                                                }),
                                                (0, t.jsx)("span", {
                                                    className: r.default.statLabel,
                                                    children: item.label
                                                })
                                            ]
                                        }, item.label))
                                    }),
                                    (0, t.jsx)("div", {
                                        className: r.default.sections,
                                        children: SECTIONS.map(sec => (0, t.jsxs)("div", {
                                            className: r.default.sec,
                                            children: [
                                                (0, t.jsx)("h2", {
                                                    className: r.default.secHead,
                                                    children: sec.heading
                                                }),
                                                (0, t.jsx)("p", {
                                                    className: r.default.secBody,
                                                    children: sec.body
                                                })
                                            ]
                                        }, sec.heading))
                                    }),
                                    (0, t.jsxs)("div", {
                                        className: r.default.cta,
                                        children: [
                                            (0, t.jsx)("p", {
                                                className: r.default.ctaLine,
                                                children: "Let's Build Something Meaningful."
                                            }),
                                            (0, t.jsxs)("div", {
                                                className: r.default.ctaLinks,
                                                children: [
                                                    (0, t.jsx)("a", {
                                                        className: r.default.ctaBtn,
                                                        href: "https://www.linkedin.com/in/dikshantgaikwad/",
                                                        target: "_blank",
                                                        rel: "noreferrer",
                                                        onClick: () => (0, n.track)("contact_clicked", { channel: "LinkedIn", place: "profile" }),
                                                        children: "LinkedIn"
                                                    }),
                                                    (0, t.jsx)("a", {
                                                        className: r.default.ctaBtn,
                                                        href: "https://github.com/dikshantdev9",
                                                        target: "_blank",
                                                        rel: "noreferrer",
                                                        onClick: () => (0, n.track)("contact_clicked", { channel: "GitHub", place: "profile" }),
                                                        children: "GitHub"
                                                    }),
                                                    (0, t.jsx)("a", {
                                                        className: r.default.ctaBtn,
                                                        href: "mailto:gaikwaddikshant55@gmail.com",
                                                        onClick: () => (0, n.track)("contact_clicked", { channel: "Email", place: "profile" }),
                                                        children: "Email"
                                                    }),
                                                    (0, t.jsx)("a", {
                                                        className: r.default.ctaPrimary,
                                                        href: "/resume.pdf",
                                                        download: "Dikshant_Gaikwad_Resume.pdf",
                                                        onClick: () => (0, n.track)("resume_downloaded", { place: "profile" }),
                                                        children: "Download Resume"
                                                    })
                                                ]
                                            })
                                        ]
                                    })
                                ]
                            })
                        ]
                    })
                })
            ]
        });
    }])
}
, 4435, e => {
    e.v(t => Promise.all(["static/immutable/chunks/30h61hoq6fq-9.js"].map(t => e.l(t))).then(() => t(69430)))
}
]);
