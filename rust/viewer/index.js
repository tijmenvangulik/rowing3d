let wasm;

const cachedTextDecoder = (typeof TextDecoder !== 'undefined' ? new TextDecoder('utf-8', { ignoreBOM: true, fatal: true }) : { decode: () => { throw Error('TextDecoder not available') } } );

if (typeof TextDecoder !== 'undefined') { cachedTextDecoder.decode(); };

let cachedUint8ArrayMemory0 = null;

function getUint8ArrayMemory0() {
    if (cachedUint8ArrayMemory0 === null || cachedUint8ArrayMemory0.byteLength === 0) {
        cachedUint8ArrayMemory0 = new Uint8Array(wasm.memory.buffer);
    }
    return cachedUint8ArrayMemory0;
}

function getStringFromWasm0(ptr, len) {
    ptr = ptr >>> 0;
    return cachedTextDecoder.decode(getUint8ArrayMemory0().subarray(ptr, ptr + len));
}

let cachedFloat32ArrayMemory0 = null;

function getFloat32ArrayMemory0() {
    if (cachedFloat32ArrayMemory0 === null || cachedFloat32ArrayMemory0.byteLength === 0) {
        cachedFloat32ArrayMemory0 = new Float32Array(wasm.memory.buffer);
    }
    return cachedFloat32ArrayMemory0;
}

let WASM_VECTOR_LEN = 0;

function passArrayF32ToWasm0(arg, malloc) {
    const ptr = malloc(arg.length * 4, 4) >>> 0;
    getFloat32ArrayMemory0().set(arg, ptr / 4);
    WASM_VECTOR_LEN = arg.length;
    return ptr;
}

function isLikeNone(x) {
    return x === undefined || x === null;
}

function passArray8ToWasm0(arg, malloc) {
    const ptr = malloc(arg.length * 1, 1) >>> 0;
    getUint8ArrayMemory0().set(arg, ptr / 1);
    WASM_VECTOR_LEN = arg.length;
    return ptr;
}

function getArrayU8FromWasm0(ptr, len) {
    ptr = ptr >>> 0;
    return getUint8ArrayMemory0().subarray(ptr / 1, ptr / 1 + len);
}
/**
 * @param {PixelFormat} fmt
 * @param {PaletteFormat | null | undefined} palette_fmt
 * @param {Uint8Array} src
 * @param {Uint8Array | null | undefined} palette_src
 * @param {number} w
 * @param {number} h
 * @returns {Uint8Array}
 */
export function decode_texture(fmt, palette_fmt, src, palette_src, w, h) {
    const ptr0 = passArray8ToWasm0(src, wasm.__wbindgen_malloc);
    const len0 = WASM_VECTOR_LEN;
    var ptr1 = isLikeNone(palette_src) ? 0 : passArray8ToWasm0(palette_src, wasm.__wbindgen_malloc);
    var len1 = WASM_VECTOR_LEN;
    const ret = wasm.decode_texture(fmt, isLikeNone(palette_fmt) ? 3 : palette_fmt, ptr0, len0, ptr1, len1, w, h);
    var v3 = getArrayU8FromWasm0(ret[0], ret[1]).slice();
    wasm.__wbindgen_free(ret[0], ret[1] * 1, 1);
    return v3;
}

/**
 * @param {Uint8Array} src
 * @returns {Uint8Array}
 */
export function yaz0dec(src) {
    const ptr0 = passArray8ToWasm0(src, wasm.__wbindgen_malloc);
    const len0 = WASM_VECTOR_LEN;
    const ret = wasm.yaz0dec(ptr0, len0);
    var v2 = getArrayU8FromWasm0(ret[0], ret[1]).slice();
    wasm.__wbindgen_free(ret[0], ret[1] * 1, 1);
    return v2;
}

/**
 * @enum {0 | 1 | 2}
 */
export const IntersectionState = Object.freeze({
    Inside: 0, "0": "Inside",
    Outside: 1, "1": "Outside",
    Intersection: 2, "2": "Intersection",
});
/**
 * @enum {0 | 1 | 2}
 */
export const PaletteFormat = Object.freeze({
    IA8: 0, "0": "IA8",
    RGB565: 1, "1": "RGB565",
    RGB5A3: 2, "2": "RGB5A3",
});
/**
 * @enum {0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10}
 */
export const PixelFormat = Object.freeze({
    I4: 0, "0": "I4",
    I8: 1, "1": "I8",
    IA4: 2, "2": "IA4",
    IA8: 3, "3": "IA8",
    RGB565: 4, "4": "RGB565",
    RGB5A3: 5, "5": "RGB5A3",
    RGBA8: 6, "6": "RGBA8",
    CMPR: 7, "7": "CMPR",
    C4: 8, "8": "C4",
    C8: 9, "9": "C8",
    C14X2: 10, "10": "C14X2",
});

const ConvexHullFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_convexhull_free(ptr >>> 0, 1));

export class ConvexHull {

    static __wrap(ptr) {
        ptr = ptr >>> 0;
        const obj = Object.create(ConvexHull.prototype);
        obj.__wbg_ptr = ptr;
        ConvexHullFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }

    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        ConvexHullFinalization.unregister(this);
        return ptr;
    }

    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_convexhull_free(ptr, 0);
    }
    /**
     * @param {number} x
     * @param {number} y
     * @param {number} z
     * @param {number} d
     */
    push_plane(x, y, z, d) {
        wasm.convexhull_push_plane(this.__wbg_ptr, x, y, z, d);
    }
    /**
     * @param {Float32Array} mat_slice
     */
    js_transform(mat_slice) {
        const ptr0 = passArrayF32ToWasm0(mat_slice, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.convexhull_js_transform(this.__wbg_ptr, ptr0, len0);
    }
    /**
     * @param {number} min_x
     * @param {number} min_y
     * @param {number} min_z
     * @param {number} max_x
     * @param {number} max_y
     * @param {number} max_z
     * @returns {boolean}
     */
    js_contains_aabb(min_x, min_y, min_z, max_x, max_y, max_z) {
        const ret = wasm.convexhull_js_contains_aabb(this.__wbg_ptr, min_x, min_y, min_z, max_x, max_y, max_z);
        return ret !== 0;
    }
    /**
     * @param {Float32Array} pt_slice
     * @returns {boolean}
     */
    js_contains_point(pt_slice) {
        const ptr0 = passArrayF32ToWasm0(pt_slice, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.convexhull_js_contains_point(this.__wbg_ptr, ptr0, len0);
        return ret !== 0;
    }
    /**
     * @param {number} min_x
     * @param {number} min_y
     * @param {number} min_z
     * @param {number} max_x
     * @param {number} max_y
     * @param {number} max_z
     * @returns {IntersectionState}
     */
    js_intersect_aabb(min_x, min_y, min_z, max_x, max_y, max_z) {
        const ret = wasm.convexhull_js_intersect_aabb(this.__wbg_ptr, min_x, min_y, min_z, max_x, max_y, max_z);
        return ret;
    }
    /**
     * @param {number} x
     * @param {number} y
     * @param {number} z
     * @param {number} radius
     * @returns {boolean}
     */
    js_contains_sphere(x, y, z, radius) {
        const ret = wasm.convexhull_js_contains_sphere(this.__wbg_ptr, x, y, z, radius);
        return ret !== 0;
    }
    /**
     * @param {number} x
     * @param {number} y
     * @param {number} z
     * @param {number} radius
     * @returns {IntersectionState}
     */
    js_intersect_sphere(x, y, z, radius) {
        const ret = wasm.convexhull_js_intersect_sphere(this.__wbg_ptr, x, y, z, radius);
        return ret;
    }
    constructor() {
        const ret = wasm.convexhull_new();
        this.__wbg_ptr = ret >>> 0;
        ConvexHullFinalization.register(this, this.__wbg_ptr, this);
        return this;
    }
    /**
     * @returns {ConvexHull}
     */
    copy() {
        const ret = wasm.convexhull_copy(this.__wbg_ptr);
        return ConvexHull.__wrap(ret);
    }
    clear() {
        wasm.convexhull_clear(this.__wbg_ptr);
    }
    /**
     * @returns {string}
     */
    debug_str() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.convexhull_debug_str(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
}

async function __wbg_load(module, imports) {
    if (typeof Response === 'function' && module instanceof Response) {
        if (typeof WebAssembly.instantiateStreaming === 'function') {
            try {
                return await WebAssembly.instantiateStreaming(module, imports);

            } catch (e) {
                if (module.headers.get('Content-Type') != 'application/wasm') {
                    console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", e);

                } else {
                    throw e;
                }
            }
        }

        const bytes = await module.arrayBuffer();
        return await WebAssembly.instantiate(bytes, imports);

    } else {
        const instance = await WebAssembly.instantiate(module, imports);

        if (instance instanceof WebAssembly.Instance) {
            return { instance, module };

        } else {
            return instance;
        }
    }
}

function __wbg_get_imports() {
    const imports = {};
    imports.wbg = {};
    imports.wbg.__wbindgen_init_externref_table = function() {
        const table = wasm.__wbindgen_export_0;
        const offset = table.grow(4);
        table.set(0, undefined);
        table.set(offset + 0, undefined);
        table.set(offset + 1, null);
        table.set(offset + 2, true);
        table.set(offset + 3, false);
        ;
    };
    imports.wbg.__wbindgen_throw = function(arg0, arg1) {
        throw new Error(getStringFromWasm0(arg0, arg1));
    };

    return imports;
}

function __wbg_init_memory(imports, memory) {

}

function __wbg_finalize_init(instance, module) {
    wasm = instance.exports;
    __wbg_init.__wbindgen_wasm_module = module;
    cachedFloat32ArrayMemory0 = null;
    cachedUint8ArrayMemory0 = null;


    wasm.__wbindgen_start();
    return wasm;
}

function initSync(module) {
    if (wasm !== undefined) return wasm;


    if (typeof module !== 'undefined') {
        if (Object.getPrototypeOf(module) === Object.prototype) {
            ({module} = module)
        } else {
            console.warn('using deprecated parameters for `initSync()`; pass a single object instead')
        }
    }

    const imports = __wbg_get_imports();

    __wbg_init_memory(imports);

    if (!(module instanceof WebAssembly.Module)) {
        module = new WebAssembly.Module(module);
    }

    const instance = new WebAssembly.Instance(module, imports);

    return __wbg_finalize_init(instance, module);
}

async function __wbg_init(module_or_path) {
    if (wasm !== undefined) return wasm;


    if (typeof module_or_path !== 'undefined') {
        if (Object.getPrototypeOf(module_or_path) === Object.prototype) {
            ({module_or_path} = module_or_path)
        } else {
            console.warn('using deprecated parameters for the initialization function; pass a single object instead')
        }
    }

    if (typeof module_or_path === 'undefined') {
        module_or_path = new URL('index_bg.wasm', import.meta.url);
    }
    const imports = __wbg_get_imports();

    if (typeof module_or_path === 'string' || (typeof Request === 'function' && module_or_path instanceof Request) || (typeof URL === 'function' && module_or_path instanceof URL)) {
        module_or_path = fetch(module_or_path);
    }

    __wbg_init_memory(imports);

    const { instance, module } = await __wbg_load(await module_or_path, imports);

    return __wbg_finalize_init(instance, module);
}

export { initSync };
export default __wbg_init;
