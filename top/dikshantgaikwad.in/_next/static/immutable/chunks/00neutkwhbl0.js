(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 65340, t => {
    t.q("/_next/static/immutable/media/shapes.worker.22cge_62qj_5g.ts")
}
    , 78801, t => {
        "use strict";
        function e(t, e) {
            let i = e >>> 0
                , o = new Float32Array(3 * t)
                , s = 0;
            return {
                rnd: () => (i = 1664525 * i + 0x3c6ef35f >>> 0) / 0x100000000,
                put: (e, i, r) => {
                    !(s >= t) && (o[3 * s] = e,
                        o[3 * s + 1] = i,
                        o[3 * s + 2] = r,
                        s++)
                }
                ,
                out: o,
                left: () => t - s
            }
        }
        let i = t => Math.max(0, Math.min(1, t))
            , o = (t, e) => [t[1] * e[2] - t[2] * e[1], t[2] * e[0] - t[0] * e[2], t[0] * e[1] - t[1] * e[0]]
            , s = t => {
                let e = Math.hypot(t[0], t[1], t[2]);
                return [t[0] / e, t[1] / e, t[2] / e]
            }
            ;
        function r(t, e, i, l, n, h, a = 0, c) {
            let d = [l[0] - i[0], l[1] - i[1], l[2] - i[2]]
                , p = s(d)
                , u = s(o(.9 > Math.abs(p[1]) ? [0, 1, 0] : [1, 0, 0], p))
                , f = o(p, u);
            for (let o = 0; o < h; o++) {
                let o = e()
                    , s = e() * Math.PI * 2
                    , r = n * (1 - a * o)
                    , l = Math.cos(s) * r
                    , h = Math.sin(s) * r;
                t(i[0] + d[0] * o + u[0] * l + f[0] * h, i[1] + d[1] * o + u[1] * l + f[1] * h, i[2] + d[2] * o + u[2] * l + f[2] * h),
                    c?.()
            }
        }
        function l(t, e) {
            let i = new Float32Array(4 * t);
            return {
                motion: i,
                mark: (o, s, r, l) => i.set([o, s, r, l], (t - e() - 1) * 4)
            }
        }
        let n = {
            CW: .3,
            CY0: -.06,
            CY1: .34,
            CZ: .03,
            CIRCLES: [[-.09, .17, .105], [.12, .09, .08], [.03, .235, .048], [-.18, .03, .04], [.195, .245, .034], [-.02, .055, .03], [.085, .27, .021], [-.215, .255, .024]],
            LOOP: 10,
            KEY_TILT: .72,
            KEYS: 49,
            PRESS: .011
        }
            , h = {
                WIRES: [[[-.44, .2, .02], [-.2, -.02, .1], [.06, .25, .03]], [[-.25, .02, -.1], [-.1, -.2, .02], [.06, 0, .03]], [[-.3, -.12, .16], [-.12, -.36, .14], [.06, -.25, .03]]],
                SPEED: .2,
                LOOP: 11
            }
            , a = {
                H: ["10001", "10001", "11111", "10001", "10001"],
                T: ["11111", "00100", "00100", "00100", "00100"],
                M: ["10001", "11011", "10101", "10001", "10001"],
                L: ["10000", "10000", "10000", "10000", "11111"]
            };
        t.s(["DROP", 0, .04, "EASEL", 0, n, "MAIL", 0, {
            LOOP: 9,
            FLIGHT: .42,
            AIM: [0, .2, .34]
        }, "PIPE", 0, h, "city", 0, function (t) {
            let { rnd: i, put: o, out: s, left: r } = e(t, 81)
                , l = new Float32Array(4 * t)
                , n = [-.25, 0, .25]
                , h = t => n.some(e => .04 > Math.abs(t - e))
                , a = [[-.5, n[0] - .04], [n[0] + .04, n[1] - .04], [n[1] + .04, n[2] - .04], [n[2] + .04, .5]]
                , c = 0;
            for (let t = 0; t < 2; t++)
                for (let e of n)
                    for (let s of [1, -1]) {
                        let r = e + .019 * (0 === t ? s : -s)
                            , n = s * (.05 + .035 * i())
                            , h = 2 + Math.floor(2 * i())
                            , a = 2 * i() * .5;
                        for (let e = 0; e < h; e++) {
                            let s = a + e / h * 1 + .05 * i();
                            for (let e = 0; e < 420; e++) {
                                let e = .35 > i()
                                    , h = (i() - .5) * (e ? .026 : .052)
                                    , a = (i() - .5) * (e ? .019 : .024);
                                o(0 === t ? h : r + a, -.168 + (e ? .013 + .009 * i() : .013 * i()), 0 === t ? r + a : h),
                                    l.set([t, s, n, 1], 4 * c),
                                    c++
                            }
                        }
                    }
            let d = Math.floor(.08 * t);
            for (let t = 0; t < d; t++) {
                let t = n[Math.floor(i() * n.length)]
                    , e = (i() - .5) * 1;
                if (h(e))
                    continue;
                let s = (.5 > i() ? -1 : 1) * .04;
                if (.25 > i()) {
                    if (Math.abs(16 * e) % 1 > .45)
                        continue;
                    s = 0
                }
                .5 > i() ? o(e, -.17, t + s) : o(t + s, -.17, e)
            }
            let p = Math.floor(.06 * t);
            for (let t = 0; t < p; t++) {
                let t = (i() - .5) * 1
                    , e = (i() - .5) * 1;
                h(t) || h(e) || o(t, -.17, e)
            }
            let [u, f] = a[0]
                , [m, M] = a[3];
            for (let t = 0; t < 5; t++)
                for (let e = 0; e < 5; e++) {
                    let s = u + (t + .5) / 5 * (f - u) + (i() - .5) * .012
                        , r = m + (e + .5) / 5 * (M - m) + (i() - .5) * .012
                        , l = .009 + .006 * i();
                    for (let t = 0; t < 70; t++) {
                        let t = i() * Math.PI * 2
                            , e = Math.acos(2 * i() - 1);
                        o(s + l * Math.sin(e) * Math.cos(t), -.17 + 1.6 * l + 1.3 * l * Math.cos(e), r + l * Math.sin(e) * Math.sin(t))
                    }
                }
            let v = [];
            a.forEach(([t, e], o) => {
                a.forEach(([s, r], l) => {
                    if (0 === o && 3 === l)
                        return;
                    let n = .42 > i() ? 2 : 1
                        , h = .42 > i() ? 2 : 1;
                    for (let o = 0; o < n; o++)
                        for (let l = 0; l < h; l++) {
                            let a = (e - t) / n
                                , c = (r - s) / h
                                , d = t + (o + .5) * a
                                , p = s + (l + .5) * c
                                , u = a * (.32 + .1 * i())
                                , f = c * (.32 + .1 * i())
                                , m = Math.exp(-((d - .1) ** 2 + (p + .1) ** 2) / .09)
                                , M = Math.max(0, Math.min(1, (p - d) / .6))
                                , g = (.05 + .05 * i() + m * (.18 + .3 * i())) * (1 - .55 * M);
                            g > .24 ? (v.push({
                                x: d,
                                z: p,
                                w: u,
                                d: f,
                                y0: 0,
                                y1: .66 * g
                            }),
                                v.push({
                                    x: d,
                                    z: p,
                                    w: .66 * u,
                                    d: .66 * f,
                                    y0: .66 * g,
                                    y1: g
                                })) : v.push({
                                    x: d,
                                    z: p,
                                    w: u,
                                    d: f,
                                    y0: 0,
                                    y1: g
                                })
                        }
                }
                )
            }
            );
            let g = (t, e) => {
                let i = Math.abs(t / .022) % 1
                    , o = Math.abs(e / .024) % 1;
                return i > .22 && i < .78 && o > .28 && o < .8
            }
                , w = v.flatMap(t => {
                    let e = t.y1 - t.y0;
                    return [{
                        b: t,
                        kind: 0,
                        weight: 2 * t.d * e * 1.25
                    }, {
                        b: t,
                        kind: 1,
                        weight: 2 * t.w * e * .42
                    }, {
                        b: t,
                        kind: 2,
                        weight: 4 * t.w * t.d * .05
                    }, {
                        b: t,
                        kind: 3,
                        weight: (2 * t.w + 2 * t.d) * .024
                    }, {
                        b: t,
                        kind: 4,
                        weight: 3 * e * .024
                    }]
                }
                )
                , y = w.reduce((t, e) => t + e.weight, 0);
            for (; r() > 0;) {
                let t = i() * y
                    , e = 0;
                for (; e < w.length - 1 && t > w[e].weight;)
                    t -= w[e++].weight;
                let { b: s, kind: r } = w[e]
                    , l = (i() - .5) * 2
                    , n = (i() - .5) * 2
                    , h = s.y0 + i() * (s.y1 - s.y0);
                if (2 === r)
                    o(s.x + l * s.w, -.17 + s.y1, s.z + n * s.d);
                else if (3 === r)
                    i() < s.w / (s.w + s.d) ? o(s.x + l * s.w, -.17 + s.y1, s.z + (.5 > i() ? -s.d : s.d)) : o(s.x + (.5 > i() ? -s.w : s.w), -.17 + s.y1, s.z + n * s.d);
                else if (4 === r) {
                    let t = i();
                    t < .34 ? o(s.x - s.w, -.17 + h, s.z + s.d) : t < .67 ? o(s.x - s.w, -.17 + h, s.z - s.d) : o(s.x + s.w, -.17 + h, s.z + s.d)
                } else {
                    let t = (0 === r ? s.d : s.w) * l;
                    if (0 === r ? g(t + 10, h) && i() > .06 : Math.abs(h / .024) % 1 > .5 && i() > .1)
                        continue;
                    0 === r ? o(s.x - s.w, -.17 + h, s.z + t) : o(s.x + t, -.17 + h, s.z + s.d)
                }
            }
            let S = new Float32Array(6 * v.length);
            return v.forEach((t, e) => S.set([t.x, t.y0, t.y1, t.z, t.w, t.d], 6 * e)),
            {
                positions: s,
                motion: l,
                solids: {
                    boxes: S,
                    ground: -.17
                }
            }
        }
            , "easel", 0, function (t) {
                let { rnd: i, put: o, out: s, left: h } = e(t, 23)
                    , { motion: a, mark: c } = l(t, h)
                    , { CW: d, CY0: p, CY1: u, CZ: f, CIRCLES: m, KEY_TILT: M, KEYS: v, PRESS: g } = n;
                for (let e = 0; e < .05 * t; e++)
                    o((2 * i() - 1) * d, p + i() * (u - p), f);
                let w = Math.floor(.04 * t);
                for (let t = 0; t < w; t++) {
                    let t = Math.floor(4 * i())
                        , e = i()
                        , s = f - .03 * i();
                    0 === t ? o(-d + 2 * e * d, u, s) : 1 === t ? o(-d + 2 * e * d, p, s) : o(2 === t ? -d : d, p + e * (u - p), s)
                }
                let y = Math.floor(.02 * t);
                r(o, i, [-.21, -.52, .08], [-.035, .44, 0], .009, y),
                    r(o, i, [.21, -.52, .08], [.035, .44, 0], .009, y),
                    r(o, i, [0, .42, -.01], [0, -.52, -.3], .008, Math.floor(.8 * y)),
                    r(o, i, [-.37, p - .02, .05], [.37, p - .02, .05], .014, Math.floor(1.3 * y)),
                    r(o, i, [-.06, u + .02, .035], [.06, u + .02, .035], .011, Math.floor(.4 * y));
                let S = Math.cos(M)
                    , z = Math.sin(M)
                    , b = (t, e, i) => o(-.06 + t, -.37 + i * S + e * z, .27 - e * S + i * z);
                for (let e = 0; e < .005 * t; e++)
                    b((2 * i() - 1) * .31, (2 * i() - 1) * .115, 0);
                for (let e = 0; e < .012 * t; e++) {
                    let t = Math.floor(4 * i())
                        , e = 2 * i() - 1
                        , o = -(.018 * i());
                    t < 2 ? b(.31 * e, t ? .115 : -.115, o) : b(2 === t ? -.31 : .31, .115 * e, o)
                }
                let E = (t, e) => [-.296 + .049 * e + t % 2 * .01 + .019, .085 - .049 * t]
                    , x = [];
                for (let t = 0; t < 4; t++)
                    for (let e = 0; e < 12; e++)
                        x.push([...E(t, e), .038]);
                x.push([-.14 + .13, -.111, .26]);
                let T = Math.floor(.09 * t / (v + 3));
                x.forEach(([t, e, o], s) => {
                    for (let r = 0; r < T * (s === v - 1 ? 4 : 1); r++) {
                        let r = .08 > i();
                        b(t - o / 2 + i() * o, r ? e - .019 : e - .019 + .038 * i(), r ? .017 * i() : .017),
                            c(9, s, v, g)
                    }
                }
                );
                let L = Math.floor(.04 * t)
                    , R = (t, e, i) => {
                        let s = -.34289780745545134 * t + .9393727128473789 * e;
                        o(.4 + (.9393727128473789 * t - -.34289780745545134 * e), -.4 + .6216099682706644 * s + .7833269096274834 * i, .14 - .7833269096274834 * s + .6216099682706644 * i)
                    }
                    ;
                for (let t = 0; t < L;) {
                    let e = (2 * i() - 1) * .11
                        , o = (2 * i() - 1) * .08;
                    !((e / .11) ** 2 + (o / .08) ** 2 > 1 || .018 > Math.hypot(e + .055, o + .024) || .028 > Math.hypot(e + .1, o)) && (R(e, o, 0),
                        t++)
                }
                [[.065, .032, .02], [.018, .046, .018], [-.027, .042, .016], [.07, -.032, .018], [0, -.042, .016]].forEach(([e, o, s], r) => {
                    for (let l = 0; l < .004 * t; l++) {
                        let t = i() * Math.PI * 2
                            , l = Math.sqrt(i()) * s;
                        R(e + Math.cos(t) * l, o + Math.sin(t) * l, .006 * (1 - l / s)),
                            0 === r && c(10, 0, 0, 1)
                    }
                }
                );
                let P = () => c(6, 0, 0, 1);
                r(o, i, [.044, .044, .034], [.24, .25, .17], .007, Math.floor(.018 * t), 0, P),
                    r(o, i, [.022, .022, .02], [.044, .044, .034], .0095, Math.floor(.005 * t), 0, P),
                    r(o, i, [.022, .022, .02], [0, 0, 0], .011, Math.floor(.008 * t), .85, P);
                let I = m.map(([, , t]) => t)
                    , N = I.reduce((t, e) => t + e, 0);
                for (; h() > 0;) {
                    let t = i() * N
                        , e = 0;
                    for (; e < m.length - 1 && t > I[e];)
                        t -= I[e++];
                    let [s, r, l] = m[e]
                        , n = i() * Math.PI * 2
                        , h = .55 > i()
                        , a = h ? l * (1 + (i() - .5) * .06) : l * Math.sqrt(i()) * .97;
                    o(s + Math.cos(n) * a, r + Math.sin(n) * a, f + .004),
                        c(5, e, n / (2 * Math.PI), h ? 1 : .5)
                }
                return {
                    positions: s,
                    motion: a
                }
            }
            , "inspection", 0, function (t, i) {
                let { rnd: o, put: s, out: n, left: h } = e(t, 51)
                    , { motion: a, mark: c } = l(t, h)
                    , d = () => c(7, 0, 0, .11)
                    , p = () => c(8, 0, 0, .1056)
                    , u = Math.floor(.045 * t);
                for (let t = 0; t < u; t++) {
                    let t = o() * Math.PI * 2
                        , e = o() * Math.PI * 2;
                    s(Math.cos(t) * (.11 + .008 * Math.cos(e)), Math.sin(t) * (.11 + .008 * Math.cos(e)), .07 + .008 * Math.sin(e)),
                        d()
                }
                r(s, o, [.07919999999999999, -.07919999999999999, .07], [.2092, -.2092, .07], .016, Math.floor(.022 * t), 0, d);
                for (let e = 0; e < .004 * t; e++) {
                    let t = 1.9 + .9 * o()
                        , e = .11 * (.7 + .06 * o());
                    s(Math.cos(t) * e, Math.sin(t) * e, .07),
                        d()
                }
                let f = i.length / 3
                    , m = Math.floor(.46 * t);
                for (let t = 0; t < m;) {
                    let e = Math.floor(o() * f)
                        , r = i[3 * e + 1];
                    !(r < -.24) && (s(-.3 + .36 * i[3 * e], -.03 + (r - .165) * .36, .05 * i[3 * e + 2]),
                        p(),
                        t++)
                }
                for (let e = 0; e < .012 * t; e++) {
                    let t = o() * Math.PI * 2
                        , e = .6 > o() ? .05 : .036;
                    s(-.15 + Math.cos(t) * e, -.13 + Math.sin(t) * e, .003),
                        p()
                }
                let M = [[-.6, .38, 1.2, .005], [-.6, -.38, 1.2, .005], [-.6, -.38, .005, .76], [.6, -.38, .005, .76], [.08, .2, .42, .04], [.08, .1, .34, .025], [.08, .04, .42, .025], [.08, -.02, .26, .025], [-.07, .31, .14, .004], [-.07, .335, .14, .004], [-.07, .31, .004, .029], [.066, .31, .004, .029]];
                for (let t = 0; t < 2; t++)
                    for (let e = 0; e < 44; e++)
                        (7 * e + 3 * t) % 9 < 2 || M.push([-.55 + .025 * e, -.31 + .05 * t, .015, .024]);
                let v = M.map(t => t[2] * t[3])
                    , g = v.reduce((t, e) => t + e, 0);
                for (; h() > 0;) {
                    let t = o() * g
                        , e = 0;
                    for (; e < M.length - 1 && t > v[e];)
                        t -= v[e++];
                    let [i, r, l, n] = M[e];
                    s(i + o() * l, r + o() * n, 0),
                        p()
                }
                return {
                    positions: n,
                    motion: a
                }
            }
            , "layers", 0, function (t) {
                let i = [];
                for (let t = 0; t < 4; t++) {
                    let e = -.3 + .2 * t
                        , o = -.21 + .14 * t
                        , s = .2 - .135 * t
                        , r = (t, r, l, n) => i.push([t + o, r + s, l, n, e]);
                    if (r(-.36, .25, .72, .005),
                        r(-.36, -.25, .72, .005),
                        r(-.36, -.25, .005, .5),
                        r(.36, -.25, .005, .5),
                        0 === t && (r(-.36 + .03, -.22, .16, .44),
                            r(-.36 + .22, .09, .44, .12),
                            r(-.36 + .22, -.07, .44, .12)),
                        1 === t)
                        for (let t = 0; t < 7; t++)
                            r(-.36 + .03, -.21 + .06 * t, .72 - .06, .018);
                    2 === t && (r(-.36 + .03, -.22, .3, .44),
                        r(0, .03, .32, .18),
                        r(0, -.22, .32, .2)),
                        3 === t && (r(-.36 + .03, 0, .72 - .06, .22),
                            r(-.36 + .03, -.22, .2, .18),
                            r(-.1, -.22, .2, .18),
                            r(.13, -.22, .2, .18))
                }
                return function (t, i, o = .002) {
                    let { rnd: s, put: r, out: l } = e(t, 41)
                        , n = i.map(t => t[2] * t[3])
                        , h = n.reduce((t, e) => t + e, 0);
                    for (let e = 0; e < t; e++) {
                        let t = s() * h
                            , e = 0;
                        for (; e < i.length - 1 && t > n[e];)
                            t -= n[e++];
                        let [l, a, c, d, p] = i[e];
                        r(l + s() * c, a + s() * d, p + (s() - .5) * o)
                    }
                    return l
                }(t, i, .001)
            }
            , "mail", 0, function (t, i) {
                let { rnd: o, put: s, out: r, left: n } = e(t, 77)
                    , { motion: h, mark: a } = l(t, n)
                    , c = [[2.55, .74], [-.2, .78], [3.6, .72], [.75, .74]]
                    , d = Math.floor(.013 * t);
                c.forEach(([t, e], i) => {
                    for (let r = 0; r < d; r++) {
                        let r, l, n = o();
                        if (n < .45) {
                            let t = 2 * o() * (.17 + .115);
                            t < .17 ? [r, l] = [t - .085, .0575] : t < .34 ? [r, l] = [t - .17 - .085, -.115 / 2] : t < .455 ? [r, l] = [-.17 / 2, t - .34 - .0575] : [r, l] = [.085, t - .34 - .115 - .0575]
                        } else if (n < .75) {
                            let t = o()
                                , e = .5 > o() ? -1 : 1;
                            [r, l] = [.085 * e * (1 - t), .0575 - .0667 * t]
                        } else
                            [r, l] = [(o() - .5) * .17, (o() - .5) * .115];
                        s(r + (o() - .5) * .003, l + (o() - .5) * .003, (o() - .5) * .003),
                            a(14, i / c.length, t, e)
                    }
                }
                );
                for (let e = t - n(); e < t; e++)
                    s(i[3 * e], i[3 * e + 1], i[3 * e + 2]);
                return {
                    positions: r,
                    motion: h
                }
            }
            , "pipeline", 0, function (t) {
                let { rnd: o, put: s, out: r, left: n } = e(t, 61)
                    , { motion: a, mark: c } = l(t, n)
                    , d = e => Math.floor(t * e)
                    , p = [[-.44, .02, .07, .62], [-.25, -.1, .06, .44], [-.3, .16, .055, .3]]
                    , u = p.map(t => t[2] * t[3])
                    , f = u.reduce((t, e) => t + e, 0);
                for (let t = d(.3); t > 0; t--) {
                    let t = o() * f
                        , e = 0;
                    for (; e < p.length - 1 && t > u[e];)
                        t -= u[e++];
                    let [i, r, l, n] = p[e]
                        , h = Math.round(n / .035)
                        , a = -.42 + Math.floor(o() * (h + 1)) / h * n + .01 * (o() - .5)
                        , c = Math.floor(4 * o())
                        , d = (o() - .5) * 2 * l;
                    0 === c ? s(i + l, a, r + d) : 1 === c ? s(i - l, a, r + d) : 2 === c ? s(i + d, a, r + l) : s(i + d, a, r - l)
                }
                let m = ([t, e, i], o) => {
                    let s = 1 - o;
                    return [t[0] * s * s + 2 * e[0] * s * o + i[0] * o * o, t[1] * s * s + 2 * e[1] * s * o + i[1] * o * o, t[2] * s * s + 2 * e[2] * s * o + i[2] * o * o]
                }
                    ;
                for (let t = d(.07); t > 0; t--) {
                    let [e, i, r] = m(h.WIRES[t % h.WIRES.length], o());
                    s(e + (o() - .5) * .004, i + (o() - .5) * .004, r + (o() - .5) * .004)
                }
                for (let t = d(.035); t > 0; t--) {
                    let e = t % h.WIRES.length
                        , i = Math.floor(4 * o())
                        , r = .011 * Math.cbrt(o())
                        , l = o() * Math.PI * 2
                        , n = 2 * o() - 1
                        , a = Math.sqrt(1 - n * n);
                    s(r * a * Math.cos(l), r * n, r * a * Math.sin(l)),
                        c(11, e, (i + .37 * e) / 4, 1)
                }
                let M = (t, e, i, r, l, n) => {
                    for (let h = t; h > 0; h--) {
                        let t = o() * (r + l) * 2
                            , h = (o() - .5) * .003;
                        t < r ? s(e + t, i + h, n) : t < 2 * r ? s(e + t - r, i + l + h, n) : t < 2 * r + l ? s(e + h, i + t - 2 * r, n) : s(e + r + h, i + t - 2 * r - l, n)
                    }
                }
                    , v = (t, e, i, r, l, n) => {
                        for (let h = t; h > 0; h--) {
                            let t = e + o() * r
                                , h = i + o() * l;
                            s(t, h, .055 + (o() - .5) * .003),
                                n && c(12, n(t, h), 0, 1)
                        }
                    }
                    ;
                for (let t of (M(d(.06), .06, -.38, .5, .78, .03),
                    M(d(.012), .06, .34, .5, 1e-4, .03),
                    h.WIRES))
                    v(d(.006), .048, t[2][1] - .012, .024, .024);
                for (let t = 0; t < 3; t++) {
                    let e = .09 + t * (.135 + .0175)
                        , i = .05 + .045 * t;
                    M(d(.012), e, .2, .135, .11, .03),
                        v(d(.006), e + .014, .28, .05 + .02 * t, .008, t => i + (t - e) * .2),
                        v(d(.022), e + .014, .22, .06 + 2 * t % 3 * .018, .036, t => i + .02 + (t - e) * .25)
                }
                M(d(.014), .09, -.13, .2, .27, .03),
                    [.42, .66, .5, .86, .62, .96].forEach((t, e) => {
                        let i = .23 * t
                            , o = .2 + .035 * e;
                        v(d(.022 * t), .106 + .0295 * e, -.112, .02, i, (t, e) => o + (e - -.112) / i * .05)
                    }
                    );
                M(d(.014), .31, -.13, .22000000000000003, .27, .03);
                let g = [.3, .42, .36, .58, .5, .76, .7, .92]
                    , w = t => {
                        let e = i(t) * (g.length - 1)
                            , o = Math.min(g.length - 2, Math.floor(e))
                            , s = e - o;
                        return g[o] + (g[o + 1] - g[o]) * s * s * (3 - 2 * s)
                    }
                    , y = .324
                    , S = .19200000000000003;
                for (let t = d(.03); t > 0; t--) {
                    let t = o();
                    s(y + t * S, -.112 + .23 * w(t) + (o() - .5) * .006, .055),
                        c(12, .46 + .17 * t, 0, 1)
                }
                for (let t = d(.03); t > 0; t--) {
                    let t = o();
                    s(y + t * S, -.112 + o() * w(t) * .23, .055 - .004),
                        c(12, .48 + .17 * t, 0, 1)
                }
                M(d(.016), .09, -.35, .44, .19, .03);
                let z = [0, .3, .52, .76]
                    , b = Math.max(1, Math.floor(n() / (4 * z.length)));
                for (let t = 0; t < 4; t++) {
                    let e = -.35 + .19 - .0475 * (t + .72);
                    z.forEach((i, o) => {
                        let s = .104 + .412 * i
                            , r = (.05 + (3 * t + 5 * o) % 7 / 6 * .05) * (0 === o ? 1.5 : 1)
                            , l = .67 + .045 * t + .008 * o;
                        v(3 === t && o === z.length - 1 ? n() : b, s, e, r, .012, t => l + (t - s) * .1)
                    }
                    )
                }
                return {
                    positions: r,
                    motion: a
                }
            }
            , "stash", 0, function (t) {
                let { rnd: o, put: s, out: r, left: n } = e(t, 71)
                    , { motion: h, mark: a } = l(t, n)
                    , c = e => Math.floor(t * e)
                    , d = [[-.43, .06, 8], [-.2, -.05, 12], [-.32, .25, 5]]
                    , p = d.flatMap(([, , t], e) => Array.from({
                        length: t
                    }, (i, o) => ({
                        k: e,
                        c: o,
                        at: (o + .5) / t + .013 * e
                    })));
                p.sort((t, e) => t.at - e.at);
                let u = Math.floor(c(.5) / p.length);
                p.forEach(({ k: t, c: e }, i) => {
                    let [r, l] = d[t]
                        , n = -.38 + e * (.036 + .005)
                        , h = .006 * Math.sin(1.7 * e + t)
                        , c = .06 + i / p.length * .72;
                    for (let t = u; t > 0; t--) {
                        let t = o() * Math.PI * 2;
                        if (.55 > o())
                            s(r + h + .1 * Math.cos(t), n + .036 * o(), l + .1 * Math.sin(t));
                        else {
                            let e = .1 * Math.sqrt(o());
                            s(r + h + Math.cos(t) * e, n + .036, l + Math.sin(t) * e)
                        }
                        a(13, c, 0, .42)
                    }
                }
                );
                let f = (t, e, i) => {
                    let o = .9950041652780258 * i - .09983341664682815 * e;
                    s(.3 + .955336489125606 * t + .29552020666133955 * o, -.38 + .9950041652780258 * e + .09983341664682815 * i, .02 - .29552020666133955 * t + .955336489125606 * o)
                }
                    , m = (t, e, i = 0, s = .045) => {
                        let r = .18 - i
                            , l = .37 - i
                            , n = (r - s) * 4 + (l - s) * 4
                            , h = 2 * Math.PI * s;
                        for (let i = t; i > 0; i--) {
                            let t, i, a = o() * (n + h);
                            if (a < n) {
                                let e = Math.floor(4 * o());
                                e < 2 ? (t = (2 * o() - 1) * (r - s),
                                    i = e ? l : -l) : (t = 2 === e ? r : -r,
                                        i = (2 * o() - 1) * (l - s))
                            } else
                                t = Math.sign(Math.cos(a = o() * Math.PI * 2)) * (r - s) + Math.cos(a) * s,
                                    i = Math.sign(Math.sin(a)) * (l - s) + Math.sin(a) * s;
                            f(t + (o() - .5) * .003, i + .37 + (o() - .5) * .003, e)
                        }
                    }
                    , M = (t, e, i, s, r, l) => {
                        for (let n = t; n > 0; n--) {
                            let t = e + o() * s
                                , n = i + o() * r;
                            f(t, n, .012),
                                l && a(12, l(t, n), 0, 1)
                        }
                    }
                    ;
                m(c(.07), 0),
                    m(c(.05), -.022),
                    m(c(.03), .004, .018, .032),
                    M(c(.006), -.04, .69, .08, .008),
                    M(c(.006), -.145, .628, .1, .008);
                for (let t = 0; t < 4; t++)
                    M(c(.005), -.13 + .08 * t, .035, .022, .022);
                M(c(.035), -.145, .555, .2, .045, t => .04 + (t + .145) * .15);
                let v = [.1, .2, .16, .34, .3, .5, .46, .7, .64, .92]
                    , g = t => {
                        let e = i(t) * (v.length - 1)
                            , o = Math.min(v.length - 2, Math.floor(e))
                            , s = e - o;
                        return v[o] + (v[o + 1] - v[o]) * s * s * (3 - 2 * s)
                    }
                    ;
                for (let t = c(.05); t > 0; t--) {
                    let t = o();
                    f(-.145 + .29 * t, .3 + .22 * g(t) + (o() - .5) * .007, .012),
                        a(12, .06 + .72 * t, 0, 1)
                }
                for (let t = c(.06); t > 0; t--) {
                    let t = o();
                    f(-.145 + .29 * t, .3 + o() * g(t) * .22, .01),
                        a(12, .06 + .01 + .72 * t, 0, 1)
                }
                let w = [.225, .165, .105]
                    , y = Math.floor(n() / w.length);
                return w.forEach((t, e) => {
                    let i = e === w.length - 1
                        , s = i ? n() : y;
                    for (let e = Math.floor(.18 * s); e > 0; e--) {
                        let e = o() * Math.PI * 2
                            , i = .013 * Math.sqrt(o());
                        f(-.132 + Math.cos(e) * i, t + .012 + Math.sin(e) * i, .012)
                    }
                    M(Math.floor(.3 * s), -.105, t + .006, .06 + .02 * e, .012);
                    let r = .1 - .02 * e;
                    M(i ? n() : Math.floor(.5 * s), .145 - r, t + .003, r, .018, t => .3 + .22 * e + (t - .145 + r) * .3)
                }
                ),
                {
                    positions: r,
                    motion: h
                }
            }
            , "toddler", 0, function (t) {
                let { rnd: i, put: o, out: s, left: r } = e(t, 12)
                    , l = new Float32Array(4 * t)
                    , n = e => l.set(e, (t - r() - 1) * 4)
                    , h = t => ({
                        rim: Math.pow(1 - Math.max(0, .157 * t[0] + .139 * t[1] + .978 * t[2]), 2.4),
                        lit: Math.max(0, -.5 * t[0] + .6 * t[1] + .62 * t[2])
                    })
                    , c = (t, e, i, o) => {
                        let { rim: s, lit: r } = h(o);
                        return .035 + .13 * (1 - r) ** 2 + .58 * s
                    }
                    , hoodieTone = (t, e, i, o) => {
                        let { rim: s, lit: r } = h(o);
                        let zipper = Math.abs(t + .18) < .006 && e < .02 && e > -.30 ? .88 : 0;
                        let cordL = Math.abs(t + .225) < .006 && e < -.01 && e > -.14 && i > .08 ? .92 : 0;
                        let cordR = Math.abs(t + .135) < .006 && e < -.01 && e > -.14 && i > .08 ? .92 : 0;
                        let pocket = e < -.17 && e > -.28 && Math.abs(t + .18) < .095 && (Math.abs(e + .17) < .007 || Math.abs(Math.abs(t + .18) - .095) < .007) ? .82 : 0;
                        return Math.min(1, Math.max(zipper, cordL, cordR, pocket, .12 + .24 * (1 - r) ** 1.4 + .62 * s))
                    }
                    , hairTone = (t, e, i, o) => {
                        let { rim: s, lit: r } = h(o);
                        let wave = .14 * Math.sin(42 * t + 28 * e + 18 * i);
                        return Math.max(.22, Math.min(1, .52 + .28 * (1 - r) + .40 * s + wave))
                    }
                    , jeansTone = (t, e, i, o) => {
                        let { rim: s, lit: r } = h(o);
                        return Math.min(1, .20 + .28 * (1 - r) ** 1.4 + .58 * s)
                    }
                    , p = {
                        x: -.18,
                        y: .148,
                        z: .025,
                        rx: .152,
                        ry: .176,
                        rz: .148
                    }
                    , f = [{
                        ...p,
                        tone: (t, e, i, o) => {
                            let s = c(t, e, i, o);
                            if (i < p.z - .02)
                                return e > p.y - .02 ? hairTone(t, e, i, o) : s;
                            let r = (t - p.x) / p.rx - .05
                                , l = (e - p.y) / p.ry
                                , ax = Math.abs(r);
                            // Tapered front hairline + sideburns
                            if (l > .40 + .22 * ax * ax || (ax > .82 && l > -.06))
                                return hairTone(t, e, i, o);
                            // Clean eyebrows
                            if (Math.abs(ax - .34) < .16 && Math.abs(l - (.21 - .32 * (ax - .34) ** 2)) < .034)
                                return .96;
                            // Sleek thin-rimmed rectangular glasses
                            let gx = (ax - .34) / .195
                                , gy = (l - .025) / .125
                                , gd = Math.max(Math.abs(gx), Math.abs(gy));
                            if ((gd > .87 && gd < 1.03) || (ax < .15 && Math.abs(l - .065) < .026))
                                return .94;
                            // Expressive eyes inside glasses with crisp catchlights
                            if (((ax - .34) / .09) ** 2 + ((l - .025) / .085) ** 2 < 1)
                                return ((ax - .34 + (r > 0 ? .03 : -.03)) / .032) ** 2 + ((l - .055) / .032) ** 2 < 1 ? 0 : 1;
                            // Subtle nose bridge & tip
                            if ((r / .055) ** 2 + ((l + .18) / .042) ** 2 < 1)
                                return .46;
                            // Confident warm smile
                            let smileY = -.41 + .52 * r * r;
                            if (ax < .23 && Math.abs(l - smileY) < .024)
                                return .92;
                            return s + .09 * Math.exp(-(((ax - .54) / .16) ** 2) - ((l + .16) / .12) ** 2)
                        },
                        solid: !0
                    },
                    // Ears
                    { x: p.x - .150, y: .132, z: .015, rx: .025, ry: .042, rz: .022, tone: c, solid: !0 },
                    { x: p.x + .150, y: .132, z: .015, rx: .025, ry: .042, rz: .022, tone: c, solid: !0 },
                    // Neck
                    { a: [p.x, .01, .01], b: [p.x, -.07, .01], r1: .052, r2: .058, tone: c, solid: !0 },
                    // Hoodie collar & torso & jeans pelvis
                    { x: p.x, y: -.055, z: .01, rx: .115, ry: .048, rz: .10, tone: hoodieTone, solid: !0 },
                    { x: p.x, y: -.19, z: .005, rx: .152, ry: .182, rz: .118, tone: hoodieTone, solid: !0 },
                    { x: p.x, y: -.34, z: .02, rx: .158, ry: .078, rz: .135, tone: jeansTone, solid: !0 }];

                // Seated legs & sneakers (no overlap, clean joints)
                let m = [-.39, -.39, .22]
                    , M = [.01, -.39, .24];
                f.push(
                    { a: [-.27, -.36, .06], b: m, r1: .056, r2: .044, tone: jeansTone, solid: !0 },
                    { a: [-.09, -.36, .06], b: M, r1: .056, r2: .044, tone: jeansTone, solid: !0 },
                    { x: m[0] - .005, y: m[1] + .026, z: m[2] + .02, rx: .042, ry: .054, rz: .044, tone: hairTone, solid: !0 },
                    { x: M[0] + .005, y: M[1] + .026, z: M[2] + .02, rx: .042, ry: .054, rz: .044, tone: hairTone, solid: !0 }
                );

                // Smooth rounded hoodie arms reaching naturally toward the laptop
                let ls = [-.325, -.095, .03]
                    , le = [-.315, -.215, .15]
                    , lh = [-.21, -.295, .31]
                    , rs = [-.035, -.095, .03]
                    , re = [.005, -.215, .15]
                    , rh = [-.07, -.295, .31];
                f.push(
                    { x: ls[0], y: ls[1], z: ls[2], rx: .046, ry: .046, rz: .046, tone: hoodieTone, arm: !0 },
                    { a: ls, b: le, r1: .045, r2: .040, tone: hoodieTone, arm: !0 },
                    { x: le[0], y: le[1], z: le[2], rx: .040, ry: .040, rz: .040, tone: hoodieTone, arm: !0 },
                    { a: le, b: lh, r1: .039, r2: .032, tone: hoodieTone, arm: !0 },
                    { x: lh[0], y: lh[1], z: lh[2], rx: .031, ry: .028, rz: .031, tone: c, arm: !0 },

                    { x: rs[0], y: rs[1], z: rs[2], rx: .046, ry: .046, rz: .046, tone: hoodieTone, arm: !0 },
                    { a: rs, b: re, r1: .045, r2: .040, tone: hoodieTone, arm: !0 },
                    { x: re[0], y: re[1], z: re[2], rx: .040, ry: .040, rz: .040, tone: hoodieTone, arm: !0 },
                    { a: re, b: rh, r1: .039, r2: .032, tone: hoodieTone, arm: !0 },
                    { x: rh[0], y: rh[1], z: rh[2], rx: .031, ry: .028, rz: .031, tone: c, arm: !0 }
                );

                let y = t => {
                    let e = i() * Math.PI * 2;
                    if ("a" in t) {
                        let o = [t.b[0] - t.a[0], t.b[1] - t.a[1], t.b[2] - t.a[2]]
                            , s = Math.hypot(o[0], o[1], o[2]);
                        o[0] /= s, o[1] /= s, o[2] /= s;
                        let r = Math.abs(o[1]) > .9 ? [1, 0, 0] : [0, 1, 0]
                            , l = [o[1] * r[2] - o[2] * r[1], o[2] * r[0] - o[0] * r[2], o[0] * r[1] - o[1] * r[0]]
                            , n = Math.hypot(l[0], l[1], l[2])
                            , h = [o[1] * l[2] - o[2] * l[1], o[2] * l[0] - o[0] * l[2], o[0] * l[1] - o[1] * l[0]]
                            , a = [0, 1, 2].map(t => (Math.cos(e) * l[t] + Math.sin(e) * h[t]) / n)
                            , c = i()
                            , d = t.r1 + (t.r2 - t.r1) * c
                            , p = e => t.a[e] + o[e] * s * c + a[e] * d;
                        return { x: p(0), y: p(1), z: p(2), n: a }
                    }
                    let o = 2 * i() - 1
                        , s = Math.sqrt(1 - o * o)
                        , r = s * Math.cos(e)
                        , l = s * Math.sin(e)
                        , n = r / t.rx
                        , h = o / t.ry
                        , a = l / t.rz
                        , c = Math.hypot(n, h, a);
                    return {
                        x: t.x + r * t.rx,
                        y: t.y + o * t.ry,
                        z: t.z + l * t.rz,
                        n: [n / c, h / c, a / c]
                    }
                }
                    , S = (t, e) => {
                        if ("a" in t) {
                            let i = [t.b[0] - t.a[0], t.b[1] - t.a[1], t.b[2] - t.a[2]]
                                , o = Math.max(0, Math.min(1, ((e.x - t.a[0]) * i[0] + (e.y - t.a[1]) * i[1] + (e.z - t.a[2]) * i[2]) / (i[0] * i[0] + i[1] * i[1] + i[2] * i[2])))
                                , s = t.r1 + (t.r2 - t.r1) * o;
                            return Math.hypot(e.x - t.a[0] - i[0] * o, e.y - t.a[1] - i[1] * o, e.z - t.a[2] - i[2] * o) < .985 * s
                        }
                        return ((e.x - t.x) / t.rx) ** 2 + ((e.y - t.y) / t.ry) ** 2 + ((e.z - t.z) / t.rz) ** 2 < .985
                    }
                    , z = t => "a" in t ? 2 * Math.PI * ((t.r1 + t.r2) / 2) * Math.hypot(t.b[0] - t.a[0], t.b[1] - t.a[1], t.b[2] - t.a[2]) : 4 * Math.PI / 3 * (t.rx * t.ry + t.ry * t.rz + t.rx * t.rz)
                    , b = (t, e) => {
                        let o = i() * e
                            , s = 0;
                        for (; s < t.length - 1 && o > z(t[s]);) o -= z(t[s++]);
                        return t[s]
                    }
                    , E = t => .157 * t.n[0] + .139 * t.n[1] + .978 * t.n[2] > -.08
                    , x = [re[0], re[1]];

                // Sculpted textured wavy hair crown & front swept locks (fast direct points!)
                for (let k = 0; k < 14000; k++) {
                    let th = i() * Math.PI * 2
                        , u = .08 + .92 * i()
                        , sLat = Math.sqrt(1 - u * u)
                        , wave = 1 + .05 * Math.sin(8 * th + 6 * u)
                        , hx = p.x + Math.cos(th) * sLat * .162 * wave
                        , hy = p.y + .032 + u * .172 * wave
                        , hz = p.z + Math.sin(th) * sLat * .156;
                    if (hz > p.z - .02 && i() < .82) o(hx, hy, hz);
                }
                // Swept front hair fringe waves on top-left/right of forehead
                for (let k = 0; k < 3200; k++) {
                    let u = (2 * i() - 1) * .135
                        , v = i() * .058
                        , arch = .018 * Math.cos(u * 22);
                    o(p.x + u + .012, p.y + .095 + v + arch, p.z + .142 - .4 * u * u + (i() - .5) * .012);
                }

                // Sleek over-ear headphones (cups + band in accent color)
                for (let side of [-1, 1]) {
                    for (let k = 0; k < 1400; k++) {
                        let th = i() * Math.PI * 2, ph = i() * Math.PI * .5;
                        o(p.x + side * (.156 + Math.cos(ph) * .026), .136 + Math.sin(th) * Math.sin(ph) * .048, .022 + Math.cos(th) * Math.sin(ph) * .042);
                        n([10, 0, 0, 1]);
                    }
                    for (let k = 0; k < 500; k++) {
                        let th = i() * Math.PI * 2;
                        o(p.x + side * .184, .136 + Math.sin(th) * .034, .022 + Math.cos(th) * .032);
                        n([10, 0, 0, 1]);
                    }
                }
                for (let k = 0; k < 1200; k++) {
                    let th = -.08 + i() * (Math.PI + .16);
                    o(p.x - Math.cos(th) * .174 + (i() - .5) * .006, .142 + Math.sin(th) * .198 + (i() - .5) * .006, .022 + (i() - .5) * .020);
                    n([10, 0, 0, 1]);
                }

                // Open Laptop centered cleanly in front of him on his lap
                let lx = -.14, ly = -.31, lz = .32;
                // Laptop base & keyboard (accented frame + keys)
                for (let k = 0; k < 4400; k++) {
                    let u = (2 * i() - 1) * .148, v = (2 * i() - 1) * .092;
                    let isEdge = Math.abs(u) > .138 || Math.abs(v) > .084;
                    let isKey = Math.abs(u) < .125 && v > -.015 && v < .068 && (Math.abs(u * 45) % 1 < .65) && (Math.abs(v * 45) % 1 < .65);
                    if (i() < (isEdge ? 1 : isKey ? .85 : .22)) {
                        o(lx + u, ly - .008 + v * .10, lz + v);
                        if (isEdge || isKey) n([10, 0, 0, 1]);
                    }
                }
                // Laptop crisp frame + glowing code display screen
                for (let k = 0; k < 7200; k++) {
                    let u = (2 * i() - 1) * .148, v = i() * .172;
                    let isBorder = Math.abs(u) > .134 || v < .014 || v > .158;
                    let lineRow = Math.floor((.148 - v) / .022);
                    let lineLen = [.09, .13, .07, .11, .08, .06][Math.max(0, Math.min(5, lineRow))];
                    let isCode = !isBorder && u > -.115 && u < -.115 + lineLen && ((.148 - v) % .022) < .010;
                    if (isBorder || isCode || i() < .26) {
                        o(lx + u, ly + v * .94, lz + .088 + v * .30);
                        if (isBorder || isCode) n([10, 0, 0, 1]);
                    }
                }

                // 4 Crisp [C][O][D][E] blocks neatly spaced at bottom right without obstruction
                let codeGlyphs = {
                    C: ["01111", "10000", "10000", "10000", "01111"],
                    O: ["01110", "10001", "10001", "10001", "01110"],
                    D: ["11110", "10001", "10001", "10001", "11110"],
                    E: ["11111", "10000", "11110", "10000", "11111"]
                }
                    , A = [];
                ["C", "O", "D", "E"].forEach((t, e) => {
                    let sx = .15 + e * .124
                        , sy = -.43
                        , accentBlock = "O" === t;
                    A.push([sx, 0, .116, .045, .058, .058]);
                    let h = (t, e, i) => {
                        o(t, e, i),
                            accentBlock && n([4, 0, 4.2, .02])
                    }
                        , cFn = (e, i) => {
                            let gx = Math.floor((e + .66) / 1.32 * 5)
                                , gy = Math.floor((.66 - i) / 1.32 * 5);
                            return gx >= 0 && gx < 5 && gy >= 0 && gy < 5 && "1" === codeGlyphs[t][gy][gx]
                        }
                        , d = (t, e) => Math.abs(t) > .95 || Math.abs(e) > .95;
                    for (let k = 0; k < 3400; k++) {
                        let tx = 2 * i() - 1, ty = 2 * i() - 1;
                        i() < (cFn(tx, ty) ? 1 : d(tx, ty) ? .9 : .05) && h(sx + .058 * tx, sy + .058 + .058 * ty, .045 + .058)
                    }
                    for (let k = 0; k < 1000; k++) {
                        let tx = 2 * i() - 1, ty = 2 * i() - 1;
                        i() < (d(tx, ty) ? 1 : .12) && h(sx + .058 * tx, sy + .116, .045 + .058 * ty)
                    }
                    for (let k = 0; k < 1000; k++) {
                        let tx = 2 * i() - 1, ty = 2 * i() - 1;
                        i() < (d(tx, ty) ? .9 : .42) && h(sx + .058, sy + .058 + .058 * ty, .045 + .058 * tx)
                    }
                });

                // Coffee mug on left side beside his knee (never blocking [C][O][D][E]) + orange steam
                let mx = -.48, my = -.43, mz = .23;
                for (let k = 0; k < 1600; k++) {
                    let th = i() * Math.PI * 2, yy = i() * .072;
                    o(mx + Math.cos(th) * .028, my + yy, mz + Math.sin(th) * .028);
                }
                for (let k = 0; k < 450; k++) {
                    let u = i(), th = u * 9 + i() * .5;
                    o(mx + Math.sin(th) * .011, my + .08 + u * .075, mz + Math.cos(th) * .006);
                    n([10, 0, 0, 1]);
                }

                // Fill character solids surface cleanly & fast (< 800ms, zero closure allocation)
                let q = f.reduce((t, e) => t + z(e), 0);
                let tries = 0;
                for (; r() > 8e3 && tries < 240000; tries++) {
                    let t = b(f, q)
                        , e = y(t);
                    if (!E(e)) continue;
                    let hit = !1;
                    for (let j = 0; j < f.length; j++) {
                        let o2 = f[j];
                        if (o2 !== t && !(t.arm && o2.arm) && S(o2, e)) { hit = !0; break; }
                    }
                    if (hit || i() > t.tone(e.x, e.y, e.z, e.n)) continue;
                    o(e.x, e.y, e.z);
                }
                for (; r() > 0;) {
                    let t = i() * Math.PI * 2
                        , e = Math.sqrt(-2 * Math.log(1 - .98 * i()));
                    o(-.12 + Math.cos(t) * e * .22, -.43, .14 + Math.sin(t) * e * .14)
                }
                let V = new Float32Array(f.flatMap(t => "a" in t ? Array.from({
                    length: 13
                }, (e, i) => {
                    let o = i / 12
                        , s = t.r1 + (t.r2 - t.r1) * o;
                    return [t.a[0] + (t.b[0] - t.a[0]) * o, t.a[1] + (t.b[1] - t.a[1]) * o - -.43, t.a[2] + (t.b[2] - t.a[2]) * o, s, s, s]
                }
                ) : [[t.x, t.y - -.43, t.z, t.rx, t.ry, t.rz]]).flat());
                return {
                    positions: s,
                    motion: l,
                    pivot: x,
                    solids: {
                        ground: -.43,
                        boxes: new Float32Array(A.flat()),
                        balls: V
                    }
                }
            }
        ])
    }
    , 90874, t => {
        "use strict";
        var e = t.i(61949);
        t.s(["useThree", () => e.D])
    }
    , 92599, t => {
        "use strict";
        var e = "1.3.26";
        function i(t, e, i) {
            return Math.max(t, Math.min(e, i))
        }
        var o = class {
            isRunning = !1;
            value = 0;
            from = 0;
            to = 0;
            currentTime = 0;
            lerp;
            duration;
            easing;
            onUpdate;
            advance(t) {
                if (!this.isRunning)
                    return;
                let e = !1;
                if (this.duration && this.easing) {
                    this.currentTime += t;
                    let o = i(0, this.currentTime / this.duration, 1)
                        , s = (e = o >= 1) ? 1 : this.easing(o);
                    this.value = this.from + (this.to - this.from) * s
                } else if (this.lerp) {
                    var o, s, r, l;
                    this.value = (o = this.value,
                        s = this.to,
                        r = 60 * this.lerp,
                        (1 - (l = 1 - Math.exp(-r * t))) * o + l * s),
                        Math.round(this.value) === Math.round(this.to) && (this.value = this.to,
                            e = !0)
                } else
                    this.value = this.to,
                        e = !0;
                e && this.stop(),
                    this.onUpdate?.(this.value, e)
            }
            stop() {
                this.isRunning = !1
            }
            fromTo(t, e, { lerp: i, duration: o, easing: s, onStart: r, onUpdate: l }) {
                this.from = this.value = t,
                    this.to = e,
                    this.lerp = i,
                    this.duration = o,
                    this.easing = s,
                    this.currentTime = 0,
                    this.isRunning = !0,
                    r?.(),
                    this.onUpdate = l
            }
        }
            , s = class {
                width = 0;
                height = 0;
                scrollHeight = 0;
                scrollWidth = 0;
                debouncedResize;
                wrapperResizeObserver;
                contentResizeObserver;
                constructor(t, e, { autoResize: i = !0, debounce: o = 250 } = {}) {
                    this.wrapper = t,
                        this.content = e,
                        i && (this.debouncedResize = function (t, e) {
                            let i;
                            return function (...o) {
                                clearTimeout(i),
                                    i = setTimeout(() => {
                                        i = void 0,
                                            t.apply(this, o)
                                    }
                                        , e)
                            }
                        }(this.resize, o),
                            this.wrapper instanceof Window ? window.addEventListener("resize", this.debouncedResize) : (this.wrapperResizeObserver = new ResizeObserver(this.debouncedResize),
                                this.wrapperResizeObserver.observe(this.wrapper)),
                            this.contentResizeObserver = new ResizeObserver(this.debouncedResize),
                            this.contentResizeObserver.observe(this.content)),
                        this.resize()
                }
                destroy() {
                    this.wrapperResizeObserver?.disconnect(),
                        this.contentResizeObserver?.disconnect(),
                        this.wrapper === window && this.debouncedResize && window.removeEventListener("resize", this.debouncedResize)
                }
                resize = () => {
                    this.onWrapperResize(),
                        this.onContentResize()
                }
                    ;
                onWrapperResize = () => {
                    this.wrapper instanceof Window ? (this.width = window.innerWidth,
                        this.height = window.innerHeight) : (this.width = this.wrapper.clientWidth,
                            this.height = this.wrapper.clientHeight)
                }
                    ;
                onContentResize = () => {
                    this.wrapper instanceof Window ? (this.scrollHeight = this.content.scrollHeight,
                        this.scrollWidth = this.content.scrollWidth) : (this.scrollHeight = this.wrapper.scrollHeight,
                            this.scrollWidth = this.wrapper.scrollWidth)
                }
                    ;
                get limit() {
                    return {
                        x: this.scrollWidth - this.width,
                        y: this.scrollHeight - this.height
                    }
                }
            }
            , r = class {
                events = {};
                emit(t, ...e) {
                    let i = this.events[t] || [];
                    for (let t = 0, o = i.length; t < o; t++)
                        i[t]?.(...e)
                }
                on(t, e) {
                    return this.events[t] ? this.events[t].push(e) : this.events[t] = [e],
                        () => {
                            this.events[t] = this.events[t]?.filter(t => e !== t)
                        }
                }
                off(t, e) {
                    this.events[t] = this.events[t]?.filter(t => e !== t)
                }
                destroy() {
                    this.events = {}
                }
            }
            ;
        let l = 100 / 6
            , n = {
                passive: !1
            };
        function h(t, e) {
            return 1 === t ? l : 2 === t ? e : 1
        }
        var a = class {
            touchStart = {
                x: 0,
                y: 0
            };
            lastDelta = {
                x: 0,
                y: 0
            };
            window = {
                width: 0,
                height: 0
            };
            emitter = new r;
            constructor(t, e = {
                wheelMultiplier: 1,
                touchMultiplier: 1
            }) {
                this.element = t,
                    this.options = e,
                    window.addEventListener("resize", this.onWindowResize),
                    this.onWindowResize(),
                    this.element.addEventListener("wheel", this.onWheel, n),
                    this.element.addEventListener("touchstart", this.onTouchStart, n),
                    this.element.addEventListener("touchmove", this.onTouchMove, n),
                    this.element.addEventListener("touchend", this.onTouchEnd, n)
            }
            on(t, e) {
                return this.emitter.on(t, e)
            }
            destroy() {
                this.emitter.destroy(),
                    window.removeEventListener("resize", this.onWindowResize),
                    this.element.removeEventListener("wheel", this.onWheel, n),
                    this.element.removeEventListener("touchstart", this.onTouchStart, n),
                    this.element.removeEventListener("touchmove", this.onTouchMove, n),
                    this.element.removeEventListener("touchend", this.onTouchEnd, n)
            }
            onTouchStart = t => {
                let { clientX: e, clientY: i } = t.targetTouches ? t.targetTouches[0] : t;
                this.touchStart.x = e,
                    this.touchStart.y = i,
                    this.lastDelta = {
                        x: 0,
                        y: 0
                    },
                    this.emitter.emit("scroll", {
                        deltaX: 0,
                        deltaY: 0,
                        event: t
                    })
            }
                ;
            onTouchMove = t => {
                let { clientX: e, clientY: i } = t.targetTouches ? t.targetTouches[0] : t
                    , o = -(e - this.touchStart.x) * this.options.touchMultiplier
                    , s = -(i - this.touchStart.y) * this.options.touchMultiplier;
                this.touchStart.x = e,
                    this.touchStart.y = i,
                    this.lastDelta = {
                        x: o,
                        y: s
                    },
                    this.emitter.emit("scroll", {
                        deltaX: o,
                        deltaY: s,
                        event: t
                    })
            }
                ;
            onTouchEnd = t => {
                this.emitter.emit("scroll", {
                    deltaX: this.lastDelta.x,
                    deltaY: this.lastDelta.y,
                    event: t
                })
            }
                ;
            onWheel = t => {
                let { deltaX: e, deltaY: i, deltaMode: o } = t
                    , s = h(o, this.window.width)
                    , r = h(o, this.window.height);
                e *= s,
                    i *= r,
                    e *= this.options.wheelMultiplier,
                    i *= this.options.wheelMultiplier,
                    this.emitter.emit("scroll", {
                        deltaX: e,
                        deltaY: i,
                        event: t
                    })
            }
                ;
            onWindowResize = () => {
                this.window = {
                    width: window.innerWidth,
                    height: window.innerHeight
                }
            }
        }
            ;
        let c = t => Math.min(1, 1.001 - 2 ** (-10 * t));
        var d = class {
            _isScrolling = !1;
            _isStopped = !1;
            _isLocked = !1;
            _preventNextNativeScrollEvent = !1;
            _resetVelocityTimeout = null;
            _rafId = null;
            _isDraggingSelection = !1;
            reducedMotionMediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
            isTouching;
            isIos;
            time = 0;
            userData = {};
            lastVelocity = 0;
            velocity = 0;
            direction = 0;
            options;
            targetScroll;
            animatedScroll;
            animate = new o;
            emitter = new r;
            dimensions;
            virtualScroll;
            constructor({ wrapper: t = window, content: i = document.documentElement, eventsTarget: o = t, smoothWheel: r = !0, syncTouch: l = !1, syncTouchLerp: n = .075, touchInertiaExponent: h = 1.7, duration: d, easing: p, lerp: u = .1, infinite: f = !1, orientation: m = "vertical", gestureOrientation: M = "horizontal" === m ? "both" : "vertical", touchMultiplier: v = 1, wheelMultiplier: g = 1, autoResize: w = !0, prevent: y, virtualScroll: S, overscroll: z = !0, autoRaf: b = !1, anchors: E = !1, autoToggle: x = !1, allowNestedScroll: T = !1, __experimental__naiveDimensions: L = !1, naiveDimensions: R = L, stopInertiaOnNavigate: P = !1, respectReducedMotion: I = !0 } = {}) {
                window.lenisVersion = e,
                    window.lenis || (window.lenis = {}),
                    window.lenis.version = e,
                    "horizontal" === m && (window.lenis.horizontal = !0),
                    !0 === l && (window.lenis.touch = !0),
                    this.isIos = /(iPad|iPhone|iPod)/g.test(navigator.userAgent),
                    t && t !== document.documentElement || (t = window),
                    "number" == typeof d && "function" != typeof p ? p = c : "function" == typeof p && "number" != typeof d && (d = 1),
                    this.options = {
                        wrapper: t,
                        content: i,
                        eventsTarget: o,
                        smoothWheel: r,
                        syncTouch: l,
                        syncTouchLerp: n,
                        touchInertiaExponent: h,
                        duration: d,
                        easing: p,
                        lerp: u,
                        infinite: f,
                        gestureOrientation: M,
                        orientation: m,
                        touchMultiplier: v,
                        wheelMultiplier: g,
                        autoResize: w,
                        prevent: y,
                        virtualScroll: S,
                        overscroll: z,
                        autoRaf: b,
                        anchors: E,
                        autoToggle: x,
                        allowNestedScroll: T,
                        naiveDimensions: R,
                        stopInertiaOnNavigate: P,
                        respectReducedMotion: I
                    },
                    this.dimensions = new s(t, i, {
                        autoResize: w
                    }),
                    this.updateClassName(),
                    this.targetScroll = this.animatedScroll = this.actualScroll,
                    this.options.wrapper.addEventListener("scroll", this.onNativeScroll),
                    this.options.wrapper.addEventListener("scrollend", this.onScrollEnd, {
                        capture: !0
                    }),
                    (this.options.anchors || this.options.stopInertiaOnNavigate) && this.options.wrapper.addEventListener("click", this.onClick),
                    this.options.wrapper.addEventListener("pointerdown", this.onPointerDown),
                    this.virtualScroll = new a(o, {
                        touchMultiplier: v,
                        wheelMultiplier: g
                    }),
                    this.virtualScroll.on("scroll", this.onVirtualScroll),
                    this.options.autoToggle && (this.checkOverflow(),
                        this.rootElement.addEventListener("transitionend", this.onTransitionEnd)),
                    this.options.autoRaf && (this._rafId = requestAnimationFrame(this.raf))
            }
            destroy() {
                this.emitter.destroy(),
                    this.options.wrapper.removeEventListener("scroll", this.onNativeScroll),
                    this.options.wrapper.removeEventListener("scrollend", this.onScrollEnd, {
                        capture: !0
                    }),
                    this.options.wrapper.removeEventListener("pointerdown", this.onPointerDown),
                    (this.options.anchors || this.options.stopInertiaOnNavigate) && this.options.wrapper.removeEventListener("click", this.onClick),
                    this.virtualScroll.destroy(),
                    this.dimensions.destroy(),
                    this.cleanUpClassName(),
                    this._rafId && cancelAnimationFrame(this._rafId)
            }
            on(t, e) {
                return this.emitter.on(t, e)
            }
            off(t, e) {
                return this.emitter.off(t, e)
            }
            onScrollEnd = t => {
                t instanceof CustomEvent || "smooth" !== this.isScrolling && !1 !== this.isScrolling || t.stopPropagation()
            }
                ;
            dispatchScrollendEvent = () => {
                this.options.wrapper.dispatchEvent(new CustomEvent("scrollend", {
                    bubbles: this.options.wrapper === window,
                    detail: {
                        lenisScrollEnd: !0
                    }
                }))
            }
                ;
            get overflow() {
                let t = this.isHorizontal ? "overflow-x" : "overflow-y";
                return getComputedStyle(this.rootElement)[t]
            }
            checkOverflow() {
                ["hidden", "clip"].includes(this.overflow) ? this.internalStop() : this.internalStart()
            }
            onTransitionEnd = t => {
                t.propertyName?.includes("overflow") && t.target === this.rootElement && this.checkOverflow()
            }
                ;
            setScroll(t) {
                this.isHorizontal ? this.options.wrapper.scrollTo({
                    left: t,
                    behavior: "instant"
                }) : this.options.wrapper.scrollTo({
                    top: t,
                    behavior: "instant"
                })
            }
            onClick = t => {
                let e = t.composedPath().filter(t => t instanceof HTMLAnchorElement && t.href).map(t => new URL(t.href))
                    , i = new URL(window.location.href);
                if (this.options.anchors) {
                    let t = e.find(t => i.host === t.host && i.pathname === t.pathname && t.hash);
                    if (t) {
                        let e = "object" == typeof this.options.anchors && this.options.anchors ? this.options.anchors : void 0
                            , i = decodeURIComponent(t.hash);
                        this.scrollTo(i, e);
                        return
                    }
                }
                if (this.options.stopInertiaOnNavigate && e.some(t => i.host === t.host && i.pathname !== t.pathname))
                    return void this.reset()
            }
                ;
            onPointerDown = t => {
                1 === t.button && this.reset()
            }
                ;
            isTouchOnSelectionHandle(t) {
                let e = window.getSelection();
                if (!e || e.isCollapsed || 0 === e.rangeCount)
                    return !1;
                let i = t.targetTouches[0] ?? t.changedTouches[0];
                if (!i)
                    return !1;
                let o = e.getRangeAt(0).getClientRects();
                if (0 === o.length)
                    return !1;
                let s = o[0]
                    , r = o[o.length - 1]
                    , l = 40 >= Math.hypot(i.clientX - s.left, i.clientY - s.top)
                    , n = 40 >= Math.hypot(i.clientX - r.right, i.clientY - r.bottom);
                return l || n
            }
            onVirtualScroll = t => {
                if ("function" == typeof this.options.virtualScroll && !1 === this.options.virtualScroll(t))
                    return;
                let { deltaX: e, deltaY: i, event: o } = t;
                if (this.emitter.emit("virtual-scroll", {
                    deltaX: e,
                    deltaY: i,
                    event: o
                }),
                    o.ctrlKey || o.lenisStopPropagation)
                    return;
                let s = o.type.includes("touch")
                    , r = o.type.includes("wheel");
                if (s && this.isIos && ("touchstart" === o.type && (this._isDraggingSelection = this.isTouchOnSelectionHandle(o)),
                    this._isDraggingSelection)) {
                    "touchend" === o.type && (this._isDraggingSelection = !1);
                    return
                }
                this.isTouching = "touchstart" === o.type || "touchmove" === o.type;
                let l = 0 === e && 0 === i;
                if (this.options.syncTouch && s && "touchstart" === o.type && l && !this.isStopped && !this.isLocked)
                    return void this.reset();
                let n = "vertical" === this.options.gestureOrientation && 0 === i || "horizontal" === this.options.gestureOrientation && 0 === e;
                if (l || n)
                    return;
                let h = o.composedPath();
                h = h.slice(0, h.indexOf(this.rootElement));
                let a = this.options.prevent
                    , c = Math.abs(e) >= Math.abs(i) ? "horizontal" : "vertical";
                if (h.find(t => t instanceof HTMLElement && ("function" == typeof a && a?.(t) || t.hasAttribute?.("data-lenis-prevent") || "vertical" === c && t.hasAttribute?.("data-lenis-prevent-vertical") || "horizontal" === c && t.hasAttribute?.("data-lenis-prevent-horizontal") || s && t.hasAttribute?.("data-lenis-prevent-touch") || r && t.hasAttribute?.("data-lenis-prevent-wheel") || this.options.allowNestedScroll && this.hasNestedScroll(t, {
                    deltaX: e,
                    deltaY: i
                }))))
                    return;
                if (this.isStopped || this.isLocked) {
                    o.cancelable && o.preventDefault();
                    return
                }
                if (!(this.options.syncTouch && s || this.options.smoothWheel && r)) {
                    this.isScrolling = "native",
                        this.animate.stop(),
                        o.lenisStopPropagation = !0;
                    return
                }
                let d = i;
                "both" === this.options.gestureOrientation ? d = Math.abs(i) > Math.abs(e) ? i : e : "horizontal" === this.options.gestureOrientation && (d = e),
                    (!this.options.overscroll || this.options.infinite || this.options.wrapper !== window && this.limit > 0 && (this.animatedScroll > 0 && this.animatedScroll < this.limit || 0 === this.animatedScroll && i > 0 || this.animatedScroll === this.limit && i < 0)) && (o.lenisStopPropagation = !0),
                    o.cancelable && o.preventDefault();
                let p = s && this.options.syncTouch
                    , u = s && "touchend" === o.type;
                u && (d = Math.sign(d) * Math.abs(this.velocity) ** this.options.touchInertiaExponent),
                    this.scrollTo(this.targetScroll + d, {
                        programmatic: !1,
                        ...p ? {
                            lerp: u ? this.options.syncTouchLerp : 1
                        } : {
                            lerp: this.options.lerp,
                            duration: this.options.duration,
                            easing: this.options.easing
                        }
                    })
            }
                ;
            resize() {
                this.dimensions.resize(),
                    this.animatedScroll = this.targetScroll = this.actualScroll,
                    this.emit()
            }
            emit() {
                this.emitter.emit("scroll", this)
            }
            onNativeScroll = () => {
                if (null !== this._resetVelocityTimeout && (clearTimeout(this._resetVelocityTimeout),
                    this._resetVelocityTimeout = null),
                    this._preventNextNativeScrollEvent) {
                    this._preventNextNativeScrollEvent = !1;
                    return
                }
                if (!1 === this.isScrolling || "native" === this.isScrolling) {
                    let t = this.animatedScroll;
                    this.animatedScroll = this.targetScroll = this.actualScroll,
                        this.lastVelocity = this.velocity,
                        this.velocity = this.animatedScroll - t,
                        this.direction = Math.sign(this.animatedScroll - t),
                        this.isStopped || (this.isScrolling = "native"),
                        this.emit(),
                        0 !== this.velocity && (this._resetVelocityTimeout = setTimeout(() => {
                            this.lastVelocity = this.velocity,
                                this.velocity = 0,
                                this.isScrolling = !1,
                                this.emit()
                        }
                            , 400))
                }
            }
                ;
            reset() {
                this.isLocked = !1,
                    this.isScrolling = !1,
                    this.animatedScroll = this.targetScroll = this.actualScroll,
                    this.lastVelocity = this.velocity = 0,
                    this.animate.stop()
            }
            start() {
                if (this.isStopped) {
                    if (this.options.autoToggle)
                        return void this.rootElement.style.removeProperty("overflow");
                    this.internalStart()
                }
            }
            internalStart() {
                this.isStopped && (this.reset(),
                    this.isStopped = !1,
                    this.emit())
            }
            stop() {
                if (!this.isStopped) {
                    if (this.options.autoToggle)
                        return void this.rootElement.style.setProperty("overflow", "clip");
                    this.internalStop()
                }
            }
            internalStop() {
                this.isStopped || (this.reset(),
                    this.isStopped = !0,
                    this.emit())
            }
            raf = t => {
                let e = t - (this.time || t);
                this.time = t,
                    this.animate.advance(.001 * e),
                    this.options.autoRaf && (this._rafId = requestAnimationFrame(this.raf))
            }
                ;
            scrollTo(t, { offset: e = 0, immediate: o = !1, lock: s = !1, programmatic: r = !0, lerp: l = r ? this.options.lerp : void 0, duration: n = r ? this.options.duration : void 0, easing: h = r ? this.options.easing : void 0, onStart: a, onComplete: d, force: p = !1, userData: u } = {}) {
                if (this.prefersReducedMotion && (r ? o = !0 : (l = 1,
                    n = void 0,
                    h = void 0)),
                    (this.isStopped || this.isLocked) && !p)
                    return;
                let f = t
                    , m = e;
                if ("string" == typeof f && ["top", "left", "start", "#"].includes(f))
                    f = 0;
                else if ("string" == typeof f && ["bottom", "right", "end"].includes(f))
                    f = this.limit;
                else {
                    let t = null;
                    if ("string" == typeof f ? (t = f.startsWith("#") ? document.getElementById(f.slice(1)) : document.querySelector(f)) || ("#top" === f ? f = 0 : console.warn("Lenis: Target not found", f)) : f instanceof HTMLElement && f?.nodeType && (t = f),
                        t) {
                        if (this.options.wrapper !== window) {
                            let t = this.rootElement.getBoundingClientRect();
                            m -= this.isHorizontal ? t.left : t.top
                        }
                        let e = t.getBoundingClientRect()
                            , i = getComputedStyle(t)
                            , o = this.isHorizontal ? Number.parseFloat(i.scrollMarginLeft) : Number.parseFloat(i.scrollMarginTop)
                            , s = getComputedStyle(this.rootElement)
                            , r = this.isHorizontal ? Number.parseFloat(s.scrollPaddingLeft) : Number.parseFloat(s.scrollPaddingTop);
                        f = (this.isHorizontal ? e.left : e.top) + this.animatedScroll - (Number.isNaN(o) ? 0 : o) - (Number.isNaN(r) ? 0 : r)
                    }
                }
                if ("number" == typeof f) {
                    if (f += m,
                        this.options.infinite) {
                        if (r) {
                            this.targetScroll = this.animatedScroll = this.scroll;
                            let t = f - this.animatedScroll;
                            t > this.limit / 2 ? f -= this.limit : t < -this.limit / 2 && (f += this.limit)
                        }
                    } else
                        f = i(0, f, this.limit);
                    if (f === this.targetScroll) {
                        a?.(this),
                            d?.(this);
                        return
                    }
                    if (this.userData = u ?? {},
                        o) {
                        this.animatedScroll = this.targetScroll = f,
                            this.setScroll(this.scroll),
                            this.reset(),
                            this.preventNextNativeScrollEvent(),
                            this.emit(),
                            d?.(this),
                            this.userData = {},
                            requestAnimationFrame(() => {
                                this.dispatchScrollendEvent()
                            }
                            );
                        return
                    }
                    r || (this.targetScroll = f),
                        "number" == typeof n && "function" != typeof h ? h = c : "function" == typeof h && "number" != typeof n && (n = 1),
                        this.animate.fromTo(this.animatedScroll, f, {
                            duration: n,
                            easing: h,
                            lerp: l,
                            onStart: () => {
                                s && (this.isLocked = !0),
                                    this.isScrolling = "smooth",
                                    a?.(this)
                            }
                            ,
                            onUpdate: (t, e) => {
                                this.isScrolling = "smooth",
                                    this.lastVelocity = this.velocity,
                                    this.velocity = t - this.animatedScroll,
                                    this.direction = Math.sign(this.velocity),
                                    this.animatedScroll = t,
                                    this.setScroll(this.scroll),
                                    r && (this.targetScroll = t),
                                    e || this.emit(),
                                    e && (this.reset(),
                                        this.emit(),
                                        d?.(this),
                                        this.userData = {},
                                        requestAnimationFrame(() => {
                                            this.dispatchScrollendEvent()
                                        }
                                        ),
                                        this.preventNextNativeScrollEvent())
                            }
                        })
                }
            }
            preventNextNativeScrollEvent() {
                this._preventNextNativeScrollEvent = !0,
                    requestAnimationFrame(() => {
                        this._preventNextNativeScrollEvent = !1
                    }
                    )
            }
            hasNestedScroll(t, { deltaX: e, deltaY: i }) {
                let o, s, r, l, n, h, a, c, d, p, u, f, m, M, v, g, w = Date.now();
                t._lenis || (t._lenis = {});
                let y = t._lenis;
                if (w - (y.time ?? 0) > 2e3) {
                    y.time = Date.now();
                    let e = window.getComputedStyle(t);
                    if (y.computedStyle = e,
                        o = ["auto", "overlay", "scroll"].includes(e.overflowX),
                        s = ["auto", "overlay", "scroll"].includes(e.overflowY),
                        n = ["auto"].includes(e.overscrollBehaviorX),
                        h = ["auto"].includes(e.overscrollBehaviorY),
                        y.hasOverflowX = o,
                        y.hasOverflowY = s,
                        !(o || s))
                        return !1;
                    a = t.scrollWidth,
                        c = t.scrollHeight,
                        d = t.clientWidth,
                        p = t.clientHeight,
                        r = a > d,
                        l = c > p,
                        y.isScrollableX = r,
                        y.isScrollableY = l,
                        y.scrollWidth = a,
                        y.scrollHeight = c,
                        y.clientWidth = d,
                        y.clientHeight = p,
                        y.hasOverscrollBehaviorX = n,
                        y.hasOverscrollBehaviorY = h
                } else
                    r = y.isScrollableX,
                        l = y.isScrollableY,
                        o = y.hasOverflowX,
                        s = y.hasOverflowY,
                        a = y.scrollWidth,
                        c = y.scrollHeight,
                        d = y.clientWidth,
                        p = y.clientHeight,
                        n = y.hasOverscrollBehaviorX,
                        h = y.hasOverscrollBehaviorY;
                if (!(o && r || s && l))
                    return !1;
                let S = Math.abs(e) >= Math.abs(i) ? "horizontal" : "vertical";
                if ("horizontal" === S)
                    u = Math.round(t.scrollLeft),
                        f = a - d,
                        m = e,
                        M = o,
                        v = r,
                        g = n;
                else {
                    if ("vertical" !== S)
                        return !1;
                    u = Math.round(t.scrollTop),
                        f = c - p,
                        m = i,
                        M = s,
                        v = l,
                        g = h
                }
                return !g && (u >= f || u <= 0) || (m > 0 ? u < f : u > 0) && M && v
            }
            get rootElement() {
                return this.options.wrapper === window ? document.documentElement : this.options.wrapper
            }
            get limit() {
                return this.options.naiveDimensions ? this.isHorizontal ? this.rootElement.scrollWidth - this.rootElement.clientWidth : this.rootElement.scrollHeight - this.rootElement.clientHeight : this.dimensions.limit[this.isHorizontal ? "x" : "y"]
            }
            get isHorizontal() {
                return "horizontal" === this.options.orientation
            }
            get actualScroll() {
                let t = this.options.wrapper;
                return this.isHorizontal ? t.scrollX ?? t.scrollLeft : t.scrollY ?? t.scrollTop
            }
            get scroll() {
                var t;
                return this.options.infinite ? (this.animatedScroll % (t = this.limit) + t) % t : this.animatedScroll
            }
            get progress() {
                return 0 === this.limit ? 1 : this.scroll / this.limit
            }
            get isScrolling() {
                return this._isScrolling
            }
            set isScrolling(t) {
                this._isScrolling !== t && (this._isScrolling = t,
                    this.updateClassName())
            }
            get isStopped() {
                return this._isStopped
            }
            set isStopped(t) {
                this._isStopped !== t && (this._isStopped = t,
                    this.updateClassName())
            }
            get isLocked() {
                return this._isLocked
            }
            set isLocked(t) {
                this._isLocked !== t && (this._isLocked = t,
                    this.updateClassName())
            }
            get isSmooth() {
                return "smooth" === this.isScrolling
            }
            get prefersReducedMotion() {
                return this.options.respectReducedMotion && this.reducedMotionMediaQuery.matches
            }
            get className() {
                let t = "lenis";
                return this.options.autoToggle && (t += " lenis-autoToggle"),
                    this.isStopped && (t += " lenis-stopped"),
                    this.isLocked && (t += " lenis-locked"),
                    this.isScrolling && (t += " lenis-scrolling"),
                    "smooth" === this.isScrolling && (t += " lenis-smooth"),
                    t
            }
            updateClassName() {
                this.cleanUpClassName(),
                    this.className.split(" ").forEach(t => {
                        this.rootElement.classList.add(t)
                    }
                    )
            }
            cleanUpClassName() {
                for (let t of Array.from(this.rootElement.classList))
                    ("lenis" === t || t.startsWith("lenis-")) && this.rootElement.classList.remove(t)
            }
        }
            ;
        t.s(["default", 0, d])
    }
]);
