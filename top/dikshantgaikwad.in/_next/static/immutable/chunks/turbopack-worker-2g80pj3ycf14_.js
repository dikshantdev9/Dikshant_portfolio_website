"use strict";
(function () {
    const modules = new Map();
    globalThis.TURBOPACK = {
        push(arr) {
            for (let i = 1; i < arr.length; i += 2) {
                if (typeof arr[i] === "number" && typeof arr[i + 1] === "function") {
                    modules.set(arr[i], arr[i + 1]);
                }
            }
        }
    };
    importScripts("/_next/static/immutable/chunks/00neutkwhbl0.js");

    function loadModule(id) {
        const fn = modules.get(id);
        const exports = {};
        const ctx = {
            q() {},
            s(list) {
                for (let i = 0; i < list.length;) {
                    const name = list[i++];
                    const tag = list[i++];
                    if (tag === 0) {
                        exports[name] = list[i++];
                    } else {
                        Object.defineProperty(exports, name, { get: tag, enumerable: true });
                        if (typeof list[i] === "function") i++;
                    }
                }
            }
        };
        fn(ctx);
        return exports;
    }

    const S = loadModule(78801);

    self.onmessage = function (ev) {
        const { buffer, count, cols } = ev.data;
        const f = new Float32Array(buffer);
        const portraitPos = new Float32Array(count * 3);
        const lum = new Float32Array(count);
        for (let i = 0; i < count; i++) {
            portraitPos[3 * i] = f[4 * i];
            portraitPos[3 * i + 1] = f[4 * i + 1];
            portraitPos[3 * i + 2] = f[4 * i + 2];
            lum[i] = f[4 * i + 3];
        }
        const shapeSpecs = [
            { portrait: true, res: { positions: portraitPos, motion: null } },
            { res: S.toddler(count) },
            { res: S.easel(count), yaw: -0.18, pitch: 0.08 },
            { res: S.city(count), pitch: 0.28, yaw: -0.45 },
            { res: S.pipeline(count), yaw: -0.15 },
            { res: S.inspection(count, portraitPos) },
            { res: S.layers(count), yaw: -0.25, pitch: 0.08 },
            { res: S.stash(count), yaw: -0.2 },
            { res: S.mail(count, portraitPos) }
        ];
        const rows = Math.ceil(count / cols);
        const numShapes = shapeSpecs.length;
        const stride = cols * rows * 4;
        const pos = new Float32Array(stride * numShapes);
        const motion = new Float32Array(stride * numShapes);
        const shapes = [];
        for (let s = 0; s < numShapes; s++) {
            const spec = shapeSpecs[s];
            const r = spec.res;
            const pArr = r instanceof Float32Array ? r : r.positions;
            const mArr = r instanceof Float32Array ? null : r.motion;
            const base = s * stride;
            for (let i = 0; i < count; i++) {
                const dst = base + i * 4;
                pos[dst] = pArr[3 * i];
                pos[dst + 1] = pArr[3 * i + 1];
                pos[dst + 2] = pArr[3 * i + 2];
                pos[dst + 3] = 1;
                if (mArr) {
                    motion[dst] = mArr[4 * i];
                    motion[dst + 1] = mArr[4 * i + 1];
                    motion[dst + 2] = mArr[4 * i + 2];
                    motion[dst + 3] = mArr[4 * i + 3];
                }
            }
            shapes.push({
                portrait: !!spec.portrait,
                pivot: r && r.pivot ? r.pivot : undefined,
                solids: r && r.solids ? r.solids : undefined,
                yaw: spec.yaw,
                pitch: spec.pitch
            });
        }
        self.postMessage(
            { rows, shapes, pos, motion, lum },
            [pos.buffer, motion.buffer, lum.buffer]
        );
    };
})();
