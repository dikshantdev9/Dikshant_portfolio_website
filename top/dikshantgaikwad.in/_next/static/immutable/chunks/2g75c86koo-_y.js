(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 58249, e => {
    "use strict";
    let t = "analytics-off"
        , a = null
        , r = !1
        , n = []
        , o = new Set;
    function i(e, t) {
        a ? a.capture(e, t) : n.length < 200 && n.push(["capture", e, t])
    }
    e.s(["remember", 0, function (e) {
        a ? a.register(e) : n.length < 200 && n.push(["register", e])
    }
        , "startAnalytics", 0, function () {
            if (r || (r = !0,
                !function () {
                    if (!/(^|\.)andreysol\.in$/.test(window.location.hostname))
                        return !1;
                    try {
                        let e = new URLSearchParams(window.location.search).get("analytics");
                        return "off" === e && window.localStorage.setItem(t, "1"),
                            "on" === e && window.localStorage.removeItem(t),
                            "1" !== window.localStorage.getItem(t)
                    } catch {
                        return !0
                    }
                }()))
                return;
            let o = Promise.race([fetch("/api/where").then(e => e.json()), new Promise(e => window.setTimeout(() => e(null), 1500))]).catch(() => null);
            Promise.all([e.A(4435), o]).then(([{ default: e }, t]) => {
                for (let r of (e.init("phc_u3j5i5tQ96QJ77qdjJVgN7zRq3SAY64trqMupLccPpyD", {
                    api_host: "/ingest",
                    ui_host: "https://eu.posthog.com",
                    defaults: "2026-08-30",
                    cookieless_mode: "always",
                    autocapture: !1,
                    capture_pageview: !0,
                    capture_pageleave: !0,
                    disable_session_recording: !0,
                    disable_surveys: !0,
                    capture_heatmaps: !1,
                    capture_dead_clicks: !1,
                    capture_exceptions: !1,
                    advanced_disable_flags: !0,
                    loaded: e => {
                        if (t?.country) {
                            let a;
                            try {
                                a = new Intl.DisplayNames(["en"], {
                                    type: "region"
                                }).of(t.country)
                            } catch { }
                            e.register({
                                $geoip_country_code: t.country,
                                $geoip_country_name: a,
                                $geoip_city_name: t.city
                            })
                        }
                        let a = new URLSearchParams(window.location.search).get("from");
                        a && e.register({
                            from: a.slice(0, 60)
                        })
                    }
                }),
                    a = e,
                    n.splice(0)))
                    "register" === r[0] ? e.register(r[1]) : e.capture(r[1], r[2])
            }
            )
        }
        , "track", 0, i, "trackOnce", 0, function (e, t) {
            o.has(e) || (o.add(e),
                i(e, t))
        }
    ])
}
    , 75736, (e, t, a) => {
        t.exports = JSON.parse('[{"slug":"01-boys-playing-football-on","width":2813,"height":1819,"widths":[480,960,1600,2200],"blur":"data:image/webp;base64,UklGRmgAAABXRUJQVlA4IFwAAADwAQCdASoQAAoAA4BaJQBOgBeEm2jX7AAA/uZvbNaQIW91t05vLLPw4wvQ3s68SY2jGrSDxFEGoNrrZwizZafWMhQTsPhpSbjMrfRZVwrce2j16FOEeL8Qv4AAAA==","alt":"Boys playing football on a street court, seen from above"},{"slug":"02-portrait-of-a-woman","width":1962,"height":2808,"widths":[480,960,1600,1962],"blur":"data:image/webp;base64,UklGRr4AAABXRUJQVlA4ILIAAADQBACdASoQABcAPu1iqU2ppaOiMAgBMB2JQBOmUBcAGQCZ6EL7JZhXwJr/WMrjAAD+v/xgSexh87a1ppuWBm00uM1WbP+MjmY4OslVc/V6/CCaPx67q2jl/ExOtu0dJfrfXYcCPZ9FulDtA+oph/dcATbvVggj6fxXLCsZJiy2mYhYAYnH1yYURFO42ALeWULSNWh69bcn+NCMbBmBxKOgvozgrwI/8TZDeCvAcj9/kAAA","alt":"Portrait of a woman among blue hydrangeas"},{"slug":"03-train-conductor-in-a","width":2539,"height":2112,"widths":[480,960,1600,2200],"blur":"data:image/webp;base64,UklGRmwAAABXRUJQVlA4IGAAAADwAQCdASoQAA0AA4BaJQBOgCKSsO5D0AAA/u7vNH0ofqT51ySiCQ+kd068n0jQNnA9MSDfW3t+PlM54yUhonzHZVzjNIyky1O/XBrOqm/qjz/nVLH8xb2l86axjc61gAA=","alt":"Train conductor in a wood-panelled carriage"},{"slug":"04-blue-rowing-boats-moored","width":2112,"height":2816,"widths":[480,960,1600,2112],"blur":"data:image/webp;base64,UklGRrgAAABXRUJQVlA4IKwAAADQAwCdASoQABUAPu1iqU2ppaOiMAgBMB2JagCdACPzPsht2hb0WuwA/oOrUxZk4unE/ESnrj126+2kUQWCtTxApcuIH4noM6cxjklAHYs6PFNcfFl8waaV3FW35cmz+ZxCVGtW56xINaQZbbQ+pLobRJ9Ax1ioDwu7g7MIEV3PgaIIArsGLtHsUj2C0+XbLmmOuuTTMAkfp6x5+4yCArGnbpQyYoYbEftc4KAA","alt":"Blue rowing boats moored side by side"},{"slug":"05-silhouettes-of-people-on","width":1776,"height":1184,"widths":[480,960,1600,1776],"blur":"data:image/webp;base64,UklGRlYAAABXRUJQVlA4IEoAAACwAQCdASoQAAsAA4BaJaQAAvjwY0EAAP5pWs7zH0QrEqk4sMysL9LjWzmdm2CMR2tDkLVOo4M1z75B449LWhmXZMqWidltn2wAAA==","alt":"Silhouettes of people on a lakeshore at sunset, black and white"},{"slug":"06-woman-looking-back-on","width":2005,"height":3024,"widths":[480,960,1600,2005],"blur":"data:image/webp;base64,UklGRn4AAABXRUJQVlA4IHIAAADQAwCdASoQABgAPu1iqU2ppaOiMAgBMB2JaQAAM47S2lzga/lS9YAA/tBH1VEqIWalZ1BtEnoSE8aaYH3cQMlgE/q+lRpsYc/eQwHL07L+FBTbd73DlXdgZmQEmlpKxB1+nPPj1P03VCBx7tZzHIZ+AAA=","alt":"Woman looking back on a city street, black and white"},{"slug":"07-football-fans-with-red","width":4547,"height":2940,"widths":[480,960,1600,2200],"blur":"data:image/webp;base64,UklGRmAAAABXRUJQVlA4IFQAAACwAQCdASoQAAoAA4BaJbACdAEGF5mAAP6qHruE97GRFuvdPVlmHKVLdDTB6fwlSHbNK1H2FmZD6jAPt7hp7LXh7in7gQmixsFtd9WD4DtTYqjOAAA=","alt":"Football fans with red flares in the stands at night"},{"slug":"08-convenience-store-front-at","width":2653,"height":4032,"widths":[480,960,1600,2200],"blur":"data:image/webp;base64,UklGRqoAAABXRUJQVlA4IJ4AAAAwBACdASoQABgAPu1iqU2ppaQiMAgBMB2JQBOgMZAczu3t/inxQuJphyAA/o+0uhCWlFPjSSNWlPlBvHkiV0dw9wYfBte6SzHHhBTg/QWQXvQ/6S2HKRbvL4wfvi5YI9vCumAYPxjzWrwxuikvR2d4aImXrg8aFy3cn6g8sjFPbvFB8PxSr9IncF+4YJIz8RjMeiXc5KcQ9oYhCRtAAA==","alt":"Convenience store front at night"},{"slug":"09-runner-passing-under-a","width":3529,"height":2640,"widths":[480,960,1600,2200],"blur":"data:image/webp;base64,UklGRlwAAABXRUJQVlA4IFAAAAAwAgCdASoQAAwAA4BaJZQC7AYqX20WTjyC6AD+6f/fLoSr/RVG8tr/VLAhHc16aXjyY8gwAsBKb6GIyB+mXgtvZdsPdI2YumcMOYg+TGAAAA==","alt":"Runner passing under a white concrete canopy in hard light"},{"slug":"10-two-women-standing-on","width":2050,"height":3015,"widths":[480,960,1600,2050],"blur":"data:image/webp;base64,UklGRpYAAABXRUJQVlA4IIoAAAAwBACdASoQABgAPu1orU2ppqSiMAgBMB2JaAC06GtuP7Ken9PYSBn/FAAA/vIIs2MryeY809cKn3QCOAtHgEJp2A/afuaOUHySXR9s4bYtSNvEc1apq2VWT1gdjZBsNT57zlDHySQPp6elt6YGcDimCp0BTfhXTuzPZNkBpDr7l/V0NKr0HwQAAAA=","alt":"Two women standing on a pebble beach by the sea"},{"slug":"11-dancer-at-the-end","width":2019,"height":1365,"widths":[480,960,1600,2019],"blur":"data:image/webp;base64,UklGRkwAAABXRUJQVlA4IEAAAADQAQCdASoQAAsAA4BaJZgCdADHSD1W+AD+TjItkxpgHGLAJX5eJOE9wCxkRIVTHyXOM6UzUHXFzR5OmDLbYIAA","alt":"Dancer at the end of a warm-lit corridor"},{"slug":"12-flock-of-sheep-on","width":1440,"height":1800,"widths":[480,960,1440],"blur":"data:image/webp;base64,UklGRloAAABXRUJQVlA4IE4AAACQAwCdASoQABQAPu1iqU2ppaQiMAgBMB2JaQAAW9n8BkfYtiwAAP3qtTF6SE4JsCgHaraBh4BrELZoMAl8CbICVQXw2y7AxNAcU+AAAAA=","alt":"Flock of sheep on a hillside, black and white"},{"slug":"13-woman-lit-by-an","width":3360,"height":2240,"widths":[480,960,1600,2200],"blur":"data:image/webp;base64,UklGRmYAAABXRUJQVlA4IFoAAADwAQCdASoQAAsAA4BaJQBOj+ACuTSxqQAA/pwed0p/P4Srhz5XvsYm9UO4PYD332XzmnN+YRGXx3oXpt7sYZps9ISxlC3LbbnUeg1qwgBS1cRHOgCoOa7gaAA=","alt":"Woman lit by an arcade machine at night"},{"slug":"14-crowded-city-street-at","width":2112,"height":2816,"widths":[480,960,1600,2112],"blur":"data:image/webp;base64,UklGRpQAAABXRUJQVlA4IIgAAAAwBACdASoQABUAPu1iqU2ppaOiMAgBMB2JZQC7AB4KCQLrBWcJJD+DBJAA/r57LqlwnEhNx5Iz4nLozXRO8EPi+gmDY8UpRew5lwETQoI1ZaZdnMttYdOUxDlNoVDjs5O4+BS9Gp83g3+Ff/RXXJaAlRQFPInNQZ3TEHJXZS7V47jZ0kW5NAAA","alt":"Crowded city street at night with neon signs"},{"slug":"15-passengers-in-a-metro","width":3881,"height":2967,"widths":[480,960,1600,2200],"blur":"data:image/webp;base64,UklGRnAAAABXRUJQVlA4IGQAAADwAQCdASoQAAwAA4BaJYwC7AYvDYKg1QAAy0ssIQK0XhvIOhN1B6KUcsSziPqm087KHWXUBNpjTjo+vUw4f8LAXg/dK3TTShVt31rQsLZKp5bYKM2Zn0G27093hJCy5hahQAAA","alt":"Passengers in a metro carriage"},{"slug":"16-beagle-walking-toward-the","width":1184,"height":1776,"widths":[480,960,1184],"blur":"data:image/webp;base64,UklGRpQAAABXRUJQVlA4IIgAAADwAwCdASoQABgAPu1iqU2ppaOiMAgBMB2JQBadA9jKlOGTAp5CzKsAAP5xxl39tlNBwH1nnkE1b6rB1m5a4ycdHIfMJ4rxuGS0cA5/wb8sxhE3TA/oJ6eiFA3qEU+67nyKO60iZ4mY5xE7+IsSXGHQEZuPdoJ3pej9vSKu9+UFAYic2jYGgAAA","alt":"Beagle walking toward the camera on grass"},{"slug":"17-girl-standing-in-front","width":2661,"height":1721,"widths":[480,960,1600,2200],"blur":"data:image/webp;base64,UklGRmgAAABXRUJQVlA4IFwAAAAQAgCdASoQAAoAA4BaJaACdH8AgoC7hkUAAP7eACLxZFVUqygalQNVym5uwl58X2XucDHkAi2GBBqr9z/lCQ+YRzHJfWPkEBMetsrrzMIA4vpOs1cQjuaUWgAAAA==","alt":"Girl standing in front of lit fountains at dusk"},{"slug":"18-car-parked-by-a","width":2005,"height":3024,"widths":[480,960,1600,2005],"blur":"data:image/webp;base64,UklGRnIAAABXRUJQVlA4IGYAAADQAwCdASoQABgAPu1iqU2ppaQiMAgBMB2JaQAAXev/1Bp95pGx3YAA/BryhAi9zFqFwLxaDUQJ1TtC2VwudNu6vZAiTnPP0u24J89e8akFjzCf5AwvdqwcH3x2647ARVGAa5AAAAA=","alt":"Car parked by a hedge in a quiet street, black and white"},{"slug":"19-three-men-sunbathing-on","width":2808,"height":2240,"widths":[480,960,1600,2200],"blur":"data:image/webp;base64,UklGRlIAAABXRUJQVlA4IEYAAADQAQCdASoQAA0AA4BaJZACdAC3zPQegAD9n05czElp3vALS7XLFo74+dNLcjMnPS3r2sl7mXIfj6RLpdul5QY82WDI4AAA","alt":"Three men sunbathing on a pebble beach in front of a city skyline"},{"slug":"20-covered-boat-on-a","width":1532,"height":2203,"widths":[480,960,1532],"blur":"data:image/webp;base64,UklGRnQAAABXRUJQVlA4IGgAAADwAwCdASoQABcAPu1iqU2ppaOiMAgBMB2JZQDA3BjxAmRLClxZVIAAAP7o1V0iB5yTY2GYXdoPwi3C1+lN+JhRIoJMVRuX51wf9bccDKHUyBtIsO/re1dcUxrsdYuLCh7XJ7fzGFkAAA==","alt":"Covered boat on a river between autumn hills"},{"slug":"21-elderly-woman-selling-fruit","width":1388,"height":1151,"widths":[480,960,1388],"blur":"data:image/webp;base64,UklGRmIAAABXRUJQVlA4IFYAAADQAQCdASoQAA0AA4BaJaQAAfcLmPPgAAD68rWmkDXd4EDLPRz9uFNepziugFWKseuZfRWQmtTMcdXmoJgIdjzSzP20aY8iw6RGp22NM6MKerd4dWoAAA==","alt":"Elderly woman selling fruit at a street market, black and white"},{"slug":"22-street-food-stall-lit","width":1124,"height":1589,"widths":[480,960,1124],"blur":"data:image/webp;base64,UklGRmwAAABXRUJQVlA4IGAAAACwAwCdASoQABcAPu1iqU2ppaOiMAgBMB2JZQAAW+n1zVPr/vs7gAD+9CYB8v/4mjtWq8EoguOd7vWA/q4dgwCg49st5kpApntqvL/uvn9hQqZ//edL7TnYHpwzYKC8IAA=","alt":"Street food stall lit at night"},{"slug":"23-man-walking-past-a","width":3654,"height":2436,"widths":[480,960,1600,2200],"blur":"data:image/webp;base64,UklGRmIAAABXRUJQVlA4IFYAAAAwAgCdASoQAAsAA4BaJZQCdAYtLlbwLkiwAAD+8wO+2Z8Qmfmc3UbM2R6zGhGLmqcrcFKyTZfXT2QCAUc+FM2YVf/+kl+yoLTpVdqBaMtJ1OORCUAAAA==","alt":"Man walking past a wall of notices in low sun"},{"slug":"24-brown-cow-standing-in","width":2135,"height":3360,"widths":[480,960,1600,2135],"blur":"data:image/webp;base64,UklGRpIAAABXRUJQVlA4IIYAAAAQBACdASoQABkAPu1iqU2ppaOiMAgBMB2JZgC7MoADPQtNXDFcMEH+EAD+8d7G+TuHAhYCg2gmehvFplEKez8VeQnEWbjqzgzIaQZWIhikwAAfgrVC6uonIIpBTR7MDJ/mtZfkDsHZufXNjqh/qyln8TphHO27yK3ag2DpXOA0JjOavgAAAA==","alt":"Brown cow standing in a green field"},{"slug":"25-people-in-kimono-coming","width":1793,"height":1386,"widths":[480,960,1600,1793],"blur":"data:image/webp;base64,UklGRl4AAABXRUJQVlA4IFIAAADwAQCdASoQAAwAA4BaJaQAAp/llBOH0wAA/uye9ceGN/G57GP9w/DamJ0P033TuQV9hAPB7KsX4GLUHwSEOPmcAcNFu0bblWX06ACuXTVxDAAA","alt":"People in kimono coming down temple steps, black and white"},{"slug":"26-old-house-with-peeling","width":4547,"height":2940,"widths":[480,960,1600,2200],"blur":"data:image/webp;base64,UklGRmYAAABXRUJQVlA4IFoAAADwAQCdASoQAAoAA4BaJQBOgBSUtBSAGwAA/pvIQnRHaxS3bqyDi0rx3JerA1hbbfgUl7wYeP43GGfbEVH60MxQ741/7Y3RxwZM8O0DhF0ImDDpvXw8cbL2AAA=","alt":"Old house with peeling walls on a cobbled street in afternoon light"},{"slug":"27-narrow-alley-with-a","width":1754,"height":1706,"widths":[480,960,1600,1754],"blur":"data:image/webp;base64,UklGRnQAAABXRUJQVlA4IGgAAAAQAgCdASoQABAAA4BaJaQAD5CMAcQOM1JQAP7zXunHIYzaZX5NQUEwt2uXedGyDbbrTXq6vMUjG5c3Iufxd9W5Lq+Z0KlhhyQLJ8wwSNK9yOvdnC93r0KyPnpbQfcH/xuBAMe30wwAAA==","alt":"Narrow alley with a paper lantern, black and white"},{"slug":"28-woman-with-wind-blown","width":4547,"height":2940,"widths":[480,960,1600,2200],"blur":"data:image/webp;base64,UklGRlYAAABXRUJQVlA4IEoAAADwAQCdASoQAAoAA4BaJZQCsAEHS+z8YUAA/uuihUz77JQp1cUaAE/Px85QkrQlpfKZc6PE5UuMRBoJ/qWQA+kHp6Jc1jAREwM4AA==","alt":"Woman with wind-blown hair by a tent in the hills"},{"slug":"29-two-figures-on-a","width":1107,"height":1577,"widths":[480,960,1107],"blur":"data:image/webp;base64,UklGRkwAAABXRUJQVlA4IEAAAABwAwCdASoQABcAPu1iqU2ppaQiMAgBMB2JZwC7ACG63f1NE0AA/rE7pPGLYYbvex8V+YyRf5fJtpZjFhYZZBgA","alt":"Two figures on a ridge under a pink dusk sky"},{"slug":"30-silhouette-of-a-hooded","width":3366,"height":2176,"widths":[480,960,1600,2200],"blur":"data:image/webp;base64,UklGRm4AAABXRUJQVlA4IGIAAABQAgCdASoQAAoAA4BaJbACdIExEEUpPcdIRAAA/qnt46WvwbvX8yhQmumP3c9mjUjuy0huhgZ46EAGSFzS5GuIHkvbHtGSphAT/ec3Qh5HcIgCZHKnAYMmVr2f7GGB3cpwAA==","alt":"Silhouette of a hooded figure against a blue sky"},{"slug":"31-young-man-in-a","width":3375,"height":2182,"widths":[480,960,1600,2200],"blur":"data:image/webp;base64,UklGRkYAAABXRUJQVlA4IDoAAADQAQCdASoQAAoAA4BaJaQAAudrnyNbAAD+9W10yd7jmUl7opEv2ecvrMMK8OCpFmtSKow3xbTIIAAA","alt":"Young man in a white T-shirt at night, black and white"},{"slug":"32-three-people-walking-through","width":3863,"height":2952,"widths":[480,960,1600,2200],"blur":"data:image/webp;base64,UklGRmoAAABXRUJQVlA4IF4AAAAQAgCdASoQAAwAA4BaJQBOgCLTLlLW5sCAAP7xg51kYbmlScz3AEFDs5pQ0BK6ummmxQC/2iv3DN4Oteq9hS+X2fZkOWyOrBRWmAar9p3scrt8QZnsXY+hsVlafwAA","alt":"Three people walking through a park in low sunlight"},{"slug":"33-three-people-wading-into","width":2048,"height":1098,"widths":[480,960,1600,2048],"blur":"data:image/webp;base64,UklGRkYAAABXRUJQVlA4IDoAAACQAQCdASoQAAkAA4BaJaQAAn+ZshgA/rYbVDwvn/ZJTf4zzcil6vkYytee21V0Fvz9KCO/IUVYAAAA","alt":"Three people wading into the sea under a headland, black and white"},{"slug":"34-church-doorway-with-painted","width":3078,"height":1990,"widths":[480,960,1600,2200],"blur":"data:image/webp;base64,UklGRlgAAABXRUJQVlA4IEwAAABQAgCdASoQAAoAA4BaJYwCdH8AGOQPyJQNisAA/tD6HBD3zoY7ahpg0YvH5IIirYYmnj4TPN6vLZUX+n2HqVtx1UDJNbwzecDUYAAA","alt":"Church doorway with painted icons on a worn wall"},{"slug":"35-blue-glass-glowing-on","width":5349,"height":3566,"widths":[480,960,1600,2200],"blur":"data:image/webp;base64,UklGRlgAAABXRUJQVlA4IEwAAADwAQCdASoQAAsAA4BaJbACdAEO+lC8XAAA/vd3PDMaWxILg1u3+UqzLRpCyeTu6wE1z3bCG0JCoCVw+fA4m0AHiRUuupsX17xjgAAA","alt":"Blue glass glowing on a table in the dark"},{"slug":"36-cat-lying-in-a","width":2048,"height":1227,"widths":[480,960,1600,2048],"blur":"data:image/webp;base64,UklGRlYAAABXRUJQVlA4IEoAAADQAQCdASoQAAoAA4BaJaQAApqo0baDsAD+0P+inA4pZBxAgEc4WmHQ0D/U2gE/0DyKo4jpgdDMay/3lxCzbAB+lu2IRIjfRpwAAA==","alt":"Cat lying in a courtyard seen through a window, black and white"},{"slug":"37-two-people-walking-through","width":1045,"height":1607,"widths":[480,960,1045],"blur":"data:image/webp;base64,UklGRmIAAABXRUJQVlA4IFYAAABwAwCdASoQABkAPu1iqU2ppaOiMAgBMB2JQAAHCHutD4CmIoAA/u6s0/mPMvfrSZnb3UHEalXJs27n/7cFln+01nNnrLKl1f2v9wdbBv4wID3VcmwAAA==","alt":"Two people walking through a dark arcade under a green neon sign"}]')
    }
    , 86538, e => {
        "use strict";
        var t = e.i(75736);
        let a = [1.5, 2 / 3, 1.5, 1, 1.5, .8, 16 / 9, 2 / 3, 1.5, 1.5, 2 / 3, 4 / 3].map((e, t) => ({
            slug: `frame-${t}`,
            width: Math.round(1200 * e),
            height: 1200
        }))
            , r = t.default.length ? t.default : a;
        e.s(["GALLERY", 0, {
            title: "About",
            lead: "Professional Profile"
        }, "PHOTOS", 0, r, "PHOTOS_OPEN", 0, !0])
    }
    , 53913, e => {
        "use strict";
        let t = {
            name: "Dikshant Gaikwad",
            role: "Full Stack Developer, AI Enthusiast & Data Analyst",
            line: "Computer Engineering student passionate about building modern web applications, AI-powered solutions, and transforming complex data into meaningful insights.",
            split: 93,
            splitNarrow: 86,
            code: `// andrey.ts
export const andrey = {
  name: ⟦"Dikshant Gaikwad"⟧,
  role: ⟦"Product designer"⟧,
  before: ⟦"Frontend, about eight years"⟧,
  stillCodes: true,
};`
        }
            , a = [{
                id: "12digital",
                kicker: "It started on the other side of the line.",
                years: "2025 — Present",
                place: "About Me",
                role: "Computer Engineering Student · Developer",
                about: "A technology enthusiast turning ideas into practical digital solutions.",
                line: "I'm a Computer Engineering student passionate about Full Stack Development, Artificial Intelligence, and Data Analytics. I enjoy building web applications, exploring emerging technologies, and working with data to solve real-world problems. My journey is driven by curiosity, continuous learning, and the desire to create meaningful technology.",
                stack: ["HTML", "CSS", "JavaScript", "React", "Python", "SQL"],
                didLabel: "What I do",
                did: ["Build responsive and user-friendly web applications.", "Develop full-stack solutions using modern technologies.", "Explore AI integration and intelligent applications.", "Analyze data and transform it into actionable insights.", "Work with databases, APIs, and backend systems.", "Continuously learn, experiment, and solve real-world problems."],
                took: "Layout",
                split: 27,
                splitNarrow: 42,
                stretch: 62,
                fit: 23,
                code: `<!-- 2017–2018 -->
<div class="job">
  <h2>⟦{{place}}⟧</h2>
  <p class="role">⟦{{role}}⟧</p>
  <p>
    ⟦First job. Sites for all kinds of clients,⟧
    ⟦mostly plain HTML, CSS and jQuery.⟧
    ⟦Design arrived as a layout.⟧
    ⟦My job was to make it real.⟧
  </p>
</div>

<script src="js/jquery.min.js"></script>
<script>
  $(document).ready(function () {
    $('.job').hide().fadeIn(400);
  });
</script>`
            }, {
                id: "beta",
                years: "MY TECH STACK",
                place: "Skills & Technologies",
                role: "Full Stack Development · Artificial Intelligence · Data Analytics",
                about: "Technologies I use to build applications, integrate intelligent solutions, and turn data into meaningful insights.",
                line: "I work across frontend and backend development, database management, and data analytics. From creating responsive user interfaces to developing APIs and analyzing datasets, I enjoy working with different technologies to build practical and scalable solutions.",
                stack: ["HTML5", "CSS3", "JavaScript", "React.js", "Node.js", "Express.js", "Python", "Flask", "PHP", "Java", "C++", "MySQL", "MongoDB", "Firebase", "SQLite", "Google Analytics"],
                didLabel: "What I work with",
                groups: [{
                    title: "Frontend Development",
                    items: ["HTML5, CSS3, JavaScript", "React.js"]
                }, {
                    title: "Backend Development",
                    items: ["Node.js, Express.js", "Python, Flask, PHP", "REST APIs"]
                }, {
                    title: "Programming Languages",
                    items: ["Python, Java, C++, JavaScript"]
                }, {
                    title: "Databases",
                    items: ["MySQL, MongoDB", "Firebase, SQLite"]
                }, {
                    title: "AI & Data Analytics",
                    items: ["Data Analysis & Data Visualization", "AI Integration & Generative AI", "Google Analytics"]
                }, {
                    title: "Tools & Platforms",
                    items: ["Git & GitHub", "VS Code, Postman", "Android Studio"]
                }],
                took: "Motion",
                split: 41,
                splitNarrow: 52,
                stretch: 72,
                fit: 15.5,
                media: {
                    src: "/work/rasu.jpg",
                    alt: "Website for Rosatom Automated Control Systems",
                    ratio: "16 / 9"
                },
                code: `<template>
  <section ref="job" class="job">
    <h2>⟦{{place}}⟧</h2>
    <p class="role">⟦{{role}}⟧</p>
    <p>
      ⟦A studio making experimental,⟧
      ⟦animation-heavy sites. Designers brought⟧
      ⟦After Effects, I made it run smoothly⟧
      ⟦in a browser, and started having opinions⟧
      ⟦about how things should move.⟧
      ⟦Ended up leading five developers.⟧
    </p>
  </section>
</template>

<script>
import gsap from 'gsap'

export default {
  mounted() {
    gsap.from(this.$refs.job, {
      y: 40,
      opacity: 0,
      ease: 'expo.out',
    })
  },
}
</script>`
            }, {
                id: "citymobil",
                years: "2025 — Present",
                place: "Projects",
                role: "Full Stack Developer · AI & Data Analytics Projects",
                about: "Building practical digital products that combine web technologies, artificial intelligence, and real-world problem-solving.",
                line: "I enjoy turning ideas into functional applications. My projects focus on solving practical problems through full-stack development, AI integration, database management, and data-driven solutions. From intelligent job application tools to smart CNG booking systems, each project reflects my interest in building useful technology.",
                stack: ["React.js", "Node.js", "Express.js", "Python", "Flask", "MySQL", "MongoDB", "Firebase"],
                linksLabel: "Featured projects",
                links: [{
                    label: "01. CareerPilot AI",
                    tag: "AI / FULL STACK",
                    note: "AI-powered job application assistant designed to simplify the job search process.",
                    more: {
                        year: "2025",
                        role: "Full Stack & AI Developer",
                        story: ["AI-powered job application assistant designed to simplify and streamline the job search process.", "Combines responsive web interfaces with backend APIs and AI-driven automation workflows."],
                        stack: ["React.js", "Node.js", "Python", "AI Integration"]
                    }
                }, {
                    label: "02. Smart CNG Station Booking System",
                    tag: "FULL STACK / QR",
                    note: "A smart CNG booking platform featuring station availability, QR code validation, and digital booking management.",
                    more: {
                        year: "2025",
                        role: "Full Stack Developer",
                        story: ["A smart CNG booking platform featuring real-time station availability, QR code validation, and digital booking management.", "Built with authentication, slot scheduling, and database-backed booking verification."],
                        stack: ["HTML5", "CSS3", "JavaScript", "PHP / Node.js", "MySQL", "QR Code"]
                    }
                }, {
                    label: "03. Business Sales & Performance Intelligence Dashboard",
                    tag: "DATA ANALYTICS",
                    note: "An analytics dashboard concept for tracking business performance, sales trends, and actionable insights.",
                    more: {
                        year: "2025",
                        role: "Data Analyst",
                        story: ["An analytics dashboard concept designed for tracking business performance, sales trends, KPIs, and actionable insights."],
                        stack: ["Python", "SQL", "Data Visualization", "Analytics"]
                    }
                }, {
                    label: "04. AI-Powered Industrial Predictive Maintenance",
                    tag: "AI / DATA ANALYTICS",
                    note: "An analytics project concept focused on identifying equipment performance patterns and predicting potential maintenance needs.",
                    more: {
                        year: "2025",
                        role: "AI & Data Analytics",
                        story: ["An analytics project concept focused on identifying equipment performance patterns and predicting potential maintenance needs before failures occur."],
                        stack: ["Python", "AI / ML", "Data Analytics"]
                    }
                }],
                took: "Data",
                split: 54,
                splitNarrow: 60,
                stretch: 84,
                fit: 16,
                media: {
                    src: "/work/fleet.jpg",
                    alt: "Fleet, the B2B product for taxi companies",
                    ratio: "1344 / 847"
                },
                code: `const Job = observer(() => {
  const { rides, filters } = useFleetStore();

  return (
    <Page title=⟦"{{place}}"⟧>
      <Role>⟦{{role}}⟧</Role>
      <Text>
        ⟦The B2B product taxi companies⟧
        ⟦run on: drivers, rides, reports.⟧
        ⟦I worked with the product designer⟧
        ⟦every day and started proposing⟧
        ⟦changes to tables and hierarchy⟧
        ⟦instead of just building them.⟧
      </Text>
      <Table rows={rides} filters={filters} />
    </Page>
  );
});`
            }, {
                id: "freelance",
                years: "2025 — Present",
                place: "Experience / Internships",
                role: "Mobile Application Developer Intern · Sumago Infotech Pvt. Ltd.",
                about: "Building Android applications and gaining hands-on experience in real-world software development.",
                line: "During my internship at Sumago Infotech, I worked on Android application development using Java and Android Studio. I explored application architecture, Firebase integration, user interface development, and debugging while strengthening my practical software development skills.",
                stack: ["Java", "Android Studio", "Firebase", "Android"],
                didLabel: "What I did",
                did: ["Developed Android application features using Java.", "Built user interfaces using Android Studio.", "Worked with Android Activities and Intents.", "Integrated Firebase for backend functionality.", "Debugged applications and improved functionality.", "Explored mobile application development practices."],
                linksLabel: "Experience",
                links: [{
                    label: "Sumago Infotech Pvt. Ltd.",
                    tag: "INTERNSHIP",
                    details: ["Role: Mobile Application Developer Intern", "Technologies: Java · Android Studio · Firebase", "Focus: Android Development · UI/UX · Debugging", "Internship Certificate: Available"],
                    more: {
                        year: "2025",
                        role: "Mobile Application Developer Intern",
                        story: ["Worked on Android application development using Java and Android Studio at Sumago Infotech Pvt. Ltd.", "Explored application architecture, Android Activities and Intents, Firebase backend integration, UI development, and debugging."],
                        stack: ["Java", "Android Studio", "Firebase", "UI/UX"]
                    }
                }],
                took: "Ownership",
                split: 66,
                splitNarrow: 68,
                stretch: 96,
                fit: 14,
                media: {
                    src: "/work/ruvento.jpg",
                    alt: "Ruvento Ventures website",
                    ratio: "16 / 9"
                },
                code: `export async function getStaticProps() {
  const job = await strapi.find('jobs', {
    slug: 'ruvento',
  });
  return { props: { job }, revalidate: 60 };
}

export default function Job({ job }) {
  return (
    <>
      <h2>⟦{{place}}⟧</h2>
      <p>⟦{{role}}⟧</p>
      <p>
        ⟦A site for an investment fund⟧
        ⟦and the admin panel behind it,⟧
        ⟦start to finish. Whatever wasn't⟧
        ⟦decided yet, I had to decide.⟧
      </p>
    </>
  );
}`
            }, {
                id: "sumsub",
                years: "2025 — 2028 (Expected)",
                place: "Education",
                role: "Bachelor of Engineering · Computer Engineering",
                about: "Dr. D. Y. Patil College of Engineering & Innovation, Pune.",
                line: "Currently pursuing my Bachelor's degree in Computer Engineering, developing a strong foundation in programming, software development, data structures, artificial intelligence, and emerging technologies. Focused on strengthening my technical knowledge through academic learning and practical projects.",
                second: {
                    years: "2022 — 2025",
                    role: "Diploma · Information Technology",
                    about: "NDMVP's Rajarshi Shahu Maharaj Polytechnic, Nashik.",
                    line: "Completed my Diploma in Information Technology with 88.44%, building a strong foundation in programming, database management, web development, and computer technologies."
                },
                stack: ["Data Structures", "AI & ML", "DBMS", "Full Stack", "Computer Networks", "Software Engineering"],
                didLabel: "What I'm learning",
                did: ["Data Structures and Algorithms", "Artificial Intelligence and Machine Learning", "Database Management Systems", "Web Technologies and Full Stack Development", "Computer Networks and Software Engineering"],
                secondDidLabel: "Key highlights",
                secondDid: ["Final Diploma Score: 88.44%", "First Place – State-Level MSBTE Project Competition", "Published two research papers", "Developed practical software and technology projects"],
                took: "Systems",
                split: 78,
                splitNarrow: 76,
                stretch: 108,
                fit: 15,
                code: `export const Job = ({ tone = 'neutral' }: JobProps) => (
  <Stack gap="s6" tone={tone}>
    <Heading size="xl">⟦{{place}}⟧</Heading>
    <Text variant="caption">⟦{{role}}⟧</Text>
    <Text>
      ⟦Identity verification. I was in the room⟧
      ⟦before implementation: layout and behaviour⟧
      ⟦talks with designers, Figma and our own⟧
      ⟦UI kit kept in sync, animated landing⟧
      ⟦pages, two developers to mentor.⟧
    </Text>
  </Stack>
);`
            }, {
                id: "symmetre",
                kicker: "Crossed the line.",
                years: "2023 — Present",
                place: "Certifications & Achievements",
                role: "Certifications · Achievements · Recognition",
                about: "Recognized for technical skills, academic excellence, and innovation through certifications, research, and project competitions.",
                line: "My journey reflects continuous learning and practical achievements. From earning industry-recognized certifications to winning state-level project competitions and publishing research papers, I actively work on improving my technical knowledge and contributing to technology.",
                compact: !0,
                stack: ["AI Data Analytics", "SQL", "Python", "AWS", "Cisco AI", "Google Analytics"],
                didLabel: "Certifications",
                did: ["AI-Powered Data Analytics – CodeWithHarry", "SQL Advanced – HackerRank", "CSS Basic – HackerRank", "Google Analytics – Skillshop", "Python 3.X – Simplilearn", "AWS Fundamentals", "Artificial Intelligence – Cisco"],
                secondDidLabel: "Achievements",
                secondDid: ["1st Place – State-Level MSBTE Project Competition, Latur", "Published 2 Research Papers – IRJMETS & IJSRD", "Project Competition Head – Diploma Techfest", "Winner – MVP's Poster Competition (2023)"],
                linksLabel: "Recognition",
                links: [{
                    label: "State-Level Project Competition",
                    tag: "1ST PLACE",
                    note: "Recognized for innovation and technical project development."
                }, {
                    label: "Research Publications",
                    tag: "2 PAPERS",
                    note: "Contributed technical research published in IRJMETS and IJSRD."
                }],
                split: 86,
                splitNarrow: 80,
                stretch: 116,
                fit: 13.5,
                code: `// report.fig
frame ⟦"{{place}}"⟧ {
  role: ⟦"{{role}}"⟧,
  layout: "table",
  columns: 14,
  density: "compact",
}`
            }, {
                id: "fatstack",
                years: "RECOMMENDATIONS & RECOGNITION",
                place: "Recommendations & Recognition",
                role: "2025 — Present",
                about: "What mentors, professors, and collaborators say about working with me.",
                line: "I'm grateful to the people who have guided, supported, and collaborated with me throughout my academic and professional journey. Their feedback motivates me to keep learning, improving, and building meaningful solutions.",
                stack: ["Mentorship", "Collaboration", "Research", "Teamwork"],
                linksLabel: "Recommendations",
                links: [{
                    label: "Internship Mentor",
                    tag: "PROFESSIONAL",
                    note: "Feedback about my development skills and internship contribution."
                }, {
                    label: "College Professor",
                    tag: "ACADEMIC",
                    note: "Feedback about my technical knowledge and project work."
                }, {
                    label: "Project Teammate",
                    tag: "COLLABORATION",
                    note: "Feedback about teamwork, problem-solving, and project contribution."
                }],
                afterDidLabel: "Achievements",
                afterDid: ["1st Place – State-Level MSBTE Project Competition.", "Published 2 Research Papers."],
                lowercase: !0,
                split: 93,
                splitNarrow: 86,
                stretch: 125,
                fit: 13,
                media: {
                    src: "/work/fatstack.jpg",
                    alt: "fatstack dashboard",
                    ratio: "1500 / 850"
                },
                code: `// design.tokens.json
{
  "product": ⟦"{{place}}"⟧,
  "color.line": "#FF4A1C",
  "still.writes.code": true
}`
            }]
            , r = "gaikwaddikshant55@gmail.com"
            , n = [{
                label: "Email",
                href: `mailto:${r}`
            }, {
                label: "GitHub",
                href: "https://github.com/dikshantdev9"
            }, {
                label: "LinkedIn",
                href: "https://www.linkedin.com/in/dikshantgaikwad/"
            }, {
                label: "Instagram",
                href: "https://www.instagram.com/artist_dikshant_/"
            }];
        e.s(["CHAPTERS", 0, a, "CONTACTS", 0, n, "EMAIL", 0, r, "INTRO", 0, t, "THESIS", 0, "If you want to talk, message me.", "WORK", 0, [{
            year: "2026",
            name: "fatstack",
            what: "Net worth tracker. Product design, landing, frontend",
            href: "https://fatstack.app"
        }, {
            year: "2022",
            name: "Ruvento Ventures",
            what: "Investment fund. Website and admin panel",
            href: "https://www.ruvento.com/"
        }, {
            year: "2021",
            name: "Fleet",
            what: "B2B product for taxi companies. Frontend"
        }, {
            year: "2021",
            name: "Absolut Insurance",
            what: "Insurance site. Led the frontend team of five"
        }, {
            year: "2020",
            name: "RASU",
            what: "Rosatom automated control systems. Animated posters, p5",
            href: "https://www.rasu.ru/en/"
        }, {
            year: "2019",
            name: "Sibur Digital",
            what: "Digital magazine. Motion, GSAP"
        }]])
    }
    , 22016, (e, t, a) => {
        "use strict";
        e.i(47167),
            Object.defineProperty(a, "__esModule", {
                value: !0
            });
        var r = {
            default: function () {
                return f
            },
            useLinkStatus: function () {
                return b
            }
        };
        for (var n in r)
            Object.defineProperty(a, n, {
                enumerable: !0,
                get: r[n]
            });
        let o = e.r(90809)
            , i = e.r(43476)
            , s = o._(e.r(71645))
            , l = e.r(95057)
            , d = e.r(8372)
            , A = e.r(18581)
            , u = e.r(18967)
            , c = e.r(5550)
            , h = e.r(88540)
            , p = e.r(91949)
            , g = e.r(73668)
            , w = e.r(9396);
        function f(t) {
            var a;
            let r, n, o, [f, b] = (0,
                s.useOptimistic)(p.IDLE_LINK_STATUS), y = (0,
                    s.useRef)(null), { href: k, as: v, children: S, prefetch: Q = null, passHref: B, replace: C, shallow: I, scroll: R, onClick: U, onMouseEnter: P, onTouchStart: j, legacyBehavior: x = !1, onNavigate: T, transitionTypes: J, ref: O, unstable_dynamicOnHover: D, ...M } = t;
            r = S,
                x && ("string" == typeof r || "number" == typeof r) && (r = (0,
                    i.jsx)("a", {
                        children: r
                    }));
            let E = s.default.useContext(d.AppRouterContext)
                , G = !1 !== Q
                , X = !1 === Q ? "none" : !0 === Q ? "full" : "auto"
                , F = "none" !== X ? "auto" === X ? w.FetchStrategy.PPR : w.FetchStrategy.Full : w.FetchStrategy.PPR
                , L = "string" == typeof (a = v || k) ? a : (0,
                    l.formatUrl)(a);
            if (x) {
                if (r?.$$typeof === Symbol.for("react.lazy"))
                    throw Object.defineProperty(Error("`<Link legacyBehavior>` received a direct child that is either a Server Component, or JSX that was loaded with React.lazy(). This is not supported. Either remove legacyBehavior, or make the direct child a Client Component that renders the Link's `<a>` tag."), "__NEXT_ERROR_CODE", {
                        value: "E863",
                        enumerable: !1,
                        configurable: !0
                    });
                n = s.default.Children.only(r)
            }
            let V = x ? n && "object" == typeof n && n.ref : O, N, Y = s.default.useCallback(e => (null !== E && (y.current = (0,
                p.mountLinkInstance)(e, L, E, F, G, b, N)),
                () => {
                    y.current && ((0,
                        p.unmountLinkForCurrentNavigation)(y.current),
                        y.current = null),
                        (0,
                            p.unmountPrefetchableInstance)(e)
                }
            ), [G, L, E, F, b, N]), H = {
                ref: (0,
                    A.useMergedRef)(Y, V),
                onClick(t) {
                    x || "function" != typeof U || U(t),
                        x && n.props && "function" == typeof n.props.onClick && n.props.onClick(t),
                        !E || t.defaultPrevented || function (t, a, r, n, o, i, l, d = "none") {
                            if ("u" > typeof window) {
                                let A, { nodeName: u } = t.currentTarget;
                                if ("A" === u.toUpperCase() && ((A = t.currentTarget.getAttribute("target")) && "_self" !== A || t.metaKey || t.ctrlKey || t.shiftKey || t.altKey || t.nativeEvent && 2 === t.nativeEvent.which) || t.currentTarget.hasAttribute("download"))
                                    return;
                                if (!(0,
                                    g.isLocalURL)(a)) {
                                    n && (t.preventDefault(),
                                        location.replace(a));
                                    return
                                }
                                if (t.preventDefault(),
                                    i) {
                                    let e = !1;
                                    if (i({
                                        preventDefault: () => {
                                            e = !0
                                        }
                                    }),
                                        e)
                                        return
                                }
                                let { dispatchNavigateAction: c } = e.r(99781);
                                s.default.startTransition(() => {
                                    c(a, n ? "replace" : "push", !1 === o ? h.ScrollBehavior.NoScroll : h.ScrollBehavior.Default, r.current, l, d)
                                }
                                )
                            }
                        }(t, L, y, C, R, T, J, X)
                },
                onMouseEnter(e) {
                    x || "function" != typeof P || P(e),
                        x && n.props && "function" == typeof n.props.onMouseEnter && n.props.onMouseEnter(e),
                        E && G && (0,
                            p.onNavigationIntent)(e.currentTarget, !0 === D)
                },
                onTouchStart: function (e) {
                    x || "function" != typeof j || j(e),
                        x && n.props && "function" == typeof n.props.onTouchStart && n.props.onTouchStart(e),
                        E && G && (0,
                            p.onNavigationIntent)(e.currentTarget, !0 === D)
                }
            };
            return (0,
                u.isAbsoluteUrl)(L) ? H.href = L : x && !B && ("a" !== n.type || "href" in n.props) || (H.href = (0,
                    c.addBasePath)(L)),
                o = x ? s.default.cloneElement(n, H) : (0,
                    i.jsx)("a", {
                        ...M,
                        ...H,
                        children: r
                    }),
                (0,
                    i.jsx)(m.Provider, {
                        value: f,
                        children: o
                    })
        }
        let m = (0,
            s.createContext)(p.IDLE_LINK_STATUS)
            , b = () => (0,
                s.useContext)(m);
        ("function" == typeof a.default || "object" == typeof a.default && null !== a.default) && void 0 === a.default.__esModule && (Object.defineProperty(a.default, "__esModule", {
            value: !0
        }),
            Object.assign(a.default, a),
            t.exports = a.default)
    }
    , 18581, (e, t, a) => {
        "use strict";
        Object.defineProperty(a, "__esModule", {
            value: !0
        }),
            Object.defineProperty(a, "useMergedRef", {
                enumerable: !0,
                get: function () {
                    return n
                }
            });
        let r = e.r(71645);
        function n(e, t) {
            let a = (0,
                r.useRef)(null)
                , n = (0,
                    r.useRef)(null);
            return (0,
                r.useCallback)(r => {
                    if (null === r) {
                        let e = a.current;
                        e && (a.current = null,
                            e());
                        let t = n.current;
                        t && (n.current = null,
                            t())
                    } else
                        e && (a.current = o(e, r)),
                            t && (n.current = o(t, r))
                }
                    , [e, t])
        }
        function o(e, t) {
            if ("function" != typeof e)
                return e.current = t,
                    () => {
                        e.current = null
                    }
                    ;
            {
                let a = e(t);
                return "function" == typeof a ? a : () => e(null)
            }
        }
        ("function" == typeof a.default || "object" == typeof a.default && null !== a.default) && void 0 === a.default.__esModule && (Object.defineProperty(a.default, "__esModule", {
            value: !0
        }),
            Object.assign(a.default, a),
            t.exports = a.default)
    }
    , 18967, (e, t, a) => {
        "use strict";
        e.i(47167),
            Object.defineProperty(a, "__esModule", {
                value: !0
            });
        var r = {
            DecodeError: function () {
                return f
            },
            MiddlewareNotFoundError: function () {
                return k
            },
            MissingStaticPage: function () {
                return y
            },
            NormalizeError: function () {
                return m
            },
            PageNotFoundError: function () {
                return b
            },
            SP: function () {
                return g
            },
            ST: function () {
                return w
            },
            WEB_VITALS: function () {
                return o
            },
            execOnce: function () {
                return i
            },
            getDisplayName: function () {
                return u
            },
            getLocationOrigin: function () {
                return d
            },
            getURL: function () {
                return A
            },
            isAbsoluteUrl: function () {
                return l
            },
            isResSent: function () {
                return c
            },
            loadGetInitialProps: function () {
                return p
            },
            normalizeRepeatedSlashes: function () {
                return h
            },
            stringifyError: function () {
                return v
            }
        };
        for (var n in r)
            Object.defineProperty(a, n, {
                enumerable: !0,
                get: r[n]
            });
        let o = ["CLS", "FCP", "FID", "INP", "LCP", "TTFB"];
        function i(e) {
            let t, a = !1;
            return (...r) => (a || (a = !0,
                t = e(...r)),
                t)
        }
        let s = /^[a-zA-Z][a-zA-Z\d+\-.]*?:/
            , l = e => {
                let t = e.charCodeAt(0);
                return !!(t >= 65 && t <= 90 || t >= 97 && t <= 122) && s.test(e)
            }
            ;
        function d() {
            let { protocol: e, hostname: t, port: a } = window.location;
            return `${e}//${t}${a ? ":" + a : ""}`
        }
        function A() {
            let { href: e } = window.location
                , t = d();
            return e.substring(t.length)
        }
        function u(e) {
            return "string" == typeof e ? e : e.displayName || e.name || "Unknown"
        }
        function c(e) {
            return e.finished || e.headersSent
        }
        function h(e) {
            let t = e.split("?");
            return t[0].replace(/\\/g, "/").replace(/\/\/+/g, "/") + (t[1] ? `?${t.slice(1).join("?")}` : "")
        }
        async function p(e, t) {
            let a = t.res || t.ctx && t.ctx.res;
            if (!e.getInitialProps)
                return t.ctx && t.Component ? {
                    pageProps: await p(t.Component, t.ctx)
                } : {};
            let r = await e.getInitialProps(t);
            if (a && c(a))
                return r;
            if (!r)
                throw Object.defineProperty(Error(`"${u(e)}.getInitialProps()" should resolve to an object. But found "${r}" instead.`), "__NEXT_ERROR_CODE", {
                    value: "E1025",
                    enumerable: !1,
                    configurable: !0
                });
            return r
        }
        let g = "u" > typeof performance
            , w = g && ["mark", "measure", "getEntriesByName"].every(e => "function" == typeof performance[e]);
        class f extends Error {
        }
        class m extends Error {
        }
        class b extends Error {
            constructor(e) {
                super(),
                    this.code = "ENOENT",
                    this.name = "PageNotFoundError",
                    this.message = `Cannot find module for page: ${e}`
            }
        }
        class y extends Error {
            constructor(e, t) {
                super(),
                    this.message = `Failed to load static file for page: ${e} ${t}`
            }
        }
        class k extends Error {
            constructor() {
                super(),
                    this.code = "ENOENT",
                    this.message = "Cannot find the middleware module"
            }
        }
        function v(e) {
            return JSON.stringify({
                message: e.message,
                stack: e.stack
            })
        }
    }
    , 73668, (e, t, a) => {
        "use strict";
        Object.defineProperty(a, "__esModule", {
            value: !0
        }),
            Object.defineProperty(a, "isLocalURL", {
                enumerable: !0,
                get: function () {
                    return o
                }
            });
        let r = e.r(18967)
            , n = e.r(52817);
        function o(e) {
            if (!(0,
                r.isAbsoluteUrl)(e))
                return !0;
            try {
                let t = (0,
                    r.getLocationOrigin)()
                    , a = new URL(e, t);
                return a.origin === t && (0,
                    n.hasBasePath)(a.pathname)
            } catch (e) {
                return !1
            }
        }
    }
    , 98183, (e, t, a) => {
        "use strict";
        Object.defineProperty(a, "__esModule", {
            value: !0
        });
        var r = {
            assign: function () {
                return l
            },
            searchParamsToUrlQuery: function () {
                return o
            },
            urlQueryToSearchParams: function () {
                return s
            }
        };
        for (var n in r)
            Object.defineProperty(a, n, {
                enumerable: !0,
                get: r[n]
            });
        function o(e) {
            let t = {};
            for (let [a, r] of e.entries()) {
                let e = t[a];
                void 0 === e ? t[a] = r : Array.isArray(e) ? e.push(r) : t[a] = [e, r]
            }
            return t
        }
        function i(e) {
            return "string" == typeof e ? e : ("number" != typeof e || isNaN(e)) && "boolean" != typeof e ? "" : String(e)
        }
        function s(e) {
            let t = new URLSearchParams;
            for (let [a, r] of Object.entries(e))
                if (Array.isArray(r))
                    for (let e of r)
                        t.append(a, i(e));
                else
                    t.set(a, i(r));
            return t
        }
        function l(e, ...t) {
            for (let a of t) {
                for (let t of a.keys())
                    e.delete(t);
                for (let [t, r] of a.entries())
                    e.append(t, r)
            }
            return e
        }
    }
    , 95057, (e, t, a) => {
        "use strict";
        e.i(47167),
            Object.defineProperty(a, "__esModule", {
                value: !0
            });
        var r = {
            formatUrl: function () {
                return s
            },
            formatWithValidation: function () {
                return d
            },
            urlObjectKeys: function () {
                return l
            }
        };
        for (var n in r)
            Object.defineProperty(a, n, {
                enumerable: !0,
                get: r[n]
            });
        let o = e.r(90809)._(e.r(98183))
            , i = /https?|ftp|gopher|file/;
        function s(e) {
            let { auth: t, hostname: a } = e
                , r = e.protocol || ""
                , n = e.pathname || ""
                , s = e.hash || ""
                , l = e.query || ""
                , d = !1;
            t = t ? encodeURIComponent(t).replace(/%3A/i, ":") + "@" : "",
                e.host ? d = t + e.host : a && (d = t + (~a.indexOf(":") ? `[${a}]` : a),
                    e.port && (d += ":" + e.port)),
                l && "object" == typeof l && (l = String(o.urlQueryToSearchParams(l)));
            let A = e.search || l && `?${l}` || "";
            return r && !r.endsWith(":") && (r += ":"),
                e.slashes || (!r || i.test(r)) && !1 !== d ? (d = "//" + (d || ""),
                    n && "/" !== n[0] && (n = "/" + n)) : d || (d = ""),
                s && "#" !== s[0] && (s = "#" + s),
                A && "?" !== A[0] && (A = "?" + A),
                n = n.replace(/[?#]/g, encodeURIComponent),
                A = A.replace("#", "%23"),
                `${r}${d}${n}${A}${s}`
        }
        let l = ["auth", "hash", "host", "hostname", "href", "path", "pathname", "port", "protocol", "query", "search", "slashes"];
        function d(e) {
            return s(e)
        }
    }
]);
