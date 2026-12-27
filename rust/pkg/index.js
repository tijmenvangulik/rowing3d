let wasm;

function addToExternrefTable0(obj) {
    const idx = wasm.__externref_table_alloc();
    wasm.__wbindgen_export_2.set(idx, obj);
    return idx;
}

function handleError(f, args) {
    try {
        return f.apply(this, args);
    } catch (e) {
        const idx = addToExternrefTable0(e);
        wasm.__wbindgen_exn_store(idx);
    }
}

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

let WASM_VECTOR_LEN = 0;

const cachedTextEncoder = (typeof TextEncoder !== 'undefined' ? new TextEncoder('utf-8') : { encode: () => { throw Error('TextEncoder not available') } } );

const encodeString = (typeof cachedTextEncoder.encodeInto === 'function'
    ? function (arg, view) {
    return cachedTextEncoder.encodeInto(arg, view);
}
    : function (arg, view) {
    const buf = cachedTextEncoder.encode(arg);
    view.set(buf);
    return {
        read: arg.length,
        written: buf.length
    };
});

function passStringToWasm0(arg, malloc, realloc) {

    if (realloc === undefined) {
        const buf = cachedTextEncoder.encode(arg);
        const ptr = malloc(buf.length, 1) >>> 0;
        getUint8ArrayMemory0().subarray(ptr, ptr + buf.length).set(buf);
        WASM_VECTOR_LEN = buf.length;
        return ptr;
    }

    let len = arg.length;
    let ptr = malloc(len, 1) >>> 0;

    const mem = getUint8ArrayMemory0();

    let offset = 0;

    for (; offset < len; offset++) {
        const code = arg.charCodeAt(offset);
        if (code > 0x7F) break;
        mem[ptr + offset] = code;
    }

    if (offset !== len) {
        if (offset !== 0) {
            arg = arg.slice(offset);
        }
        ptr = realloc(ptr, len, len = offset + arg.length * 3, 1) >>> 0;
        const view = getUint8ArrayMemory0().subarray(ptr + offset, ptr + len);
        const ret = encodeString(arg, view);

        offset += ret.written;
        ptr = realloc(ptr, len, offset, 1) >>> 0;
    }

    WASM_VECTOR_LEN = offset;
    return ptr;
}

let cachedDataViewMemory0 = null;

function getDataViewMemory0() {
    if (cachedDataViewMemory0 === null || cachedDataViewMemory0.buffer.detached === true || (cachedDataViewMemory0.buffer.detached === undefined && cachedDataViewMemory0.buffer !== wasm.memory.buffer)) {
        cachedDataViewMemory0 = new DataView(wasm.memory.buffer);
    }
    return cachedDataViewMemory0;
}

function isLikeNone(x) {
    return x === undefined || x === null;
}

function _assertClass(instance, klass) {
    if (!(instance instanceof klass)) {
        throw new Error(`expected instance of ${klass.name}`);
    }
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
 * @param {Uint8Array} src
 * @param {PMTOKCompressedTextureFormat} format
 * @param {number} width
 * @param {number} height
 * @returns {Uint8Array}
 */
export function pmtok_decode_texture(src, format, width, height) {
    const ptr0 = passArray8ToWasm0(src, wasm.__wbindgen_malloc);
    const len0 = WASM_VECTOR_LEN;
    const ret = wasm.pmtok_decode_texture(ptr0, len0, format, width, height);
    var v2 = getArrayU8FromWasm0(ret[0], ret[1]).slice();
    wasm.__wbindgen_free(ret[0], ret[1] * 1, 1);
    return v2;
}

function getArrayJsValueFromWasm0(ptr, len) {
    ptr = ptr >>> 0;
    const mem = getDataViewMemory0();
    const result = [];
    for (let i = ptr; i < ptr + 4 * len; i += 4) {
        result.push(wasm.__wbindgen_export_2.get(mem.getUint32(i, true)));
    }
    wasm.__externref_drop_slice(ptr, len);
    return result;
}

function takeFromExternrefTable0(idx) {
    const value = wasm.__wbindgen_export_2.get(idx);
    wasm.__externref_table_dealloc(idx);
    return value;
}

let cachedUint16ArrayMemory0 = null;

function getUint16ArrayMemory0() {
    if (cachedUint16ArrayMemory0 === null || cachedUint16ArrayMemory0.byteLength === 0) {
        cachedUint16ArrayMemory0 = new Uint16Array(wasm.memory.buffer);
    }
    return cachedUint16ArrayMemory0;
}

function getArrayU16FromWasm0(ptr, len) {
    ptr = ptr >>> 0;
    return getUint16ArrayMemory0().subarray(ptr / 2, ptr / 2 + len);
}

let cachedUint32ArrayMemory0 = null;

function getUint32ArrayMemory0() {
    if (cachedUint32ArrayMemory0 === null || cachedUint32ArrayMemory0.byteLength === 0) {
        cachedUint32ArrayMemory0 = new Uint32Array(wasm.memory.buffer);
    }
    return cachedUint32ArrayMemory0;
}

function getArrayU32FromWasm0(ptr, len) {
    ptr = ptr >>> 0;
    return getUint32ArrayMemory0().subarray(ptr / 4, ptr / 4 + len);
}

function passArrayJsValueToWasm0(array, malloc) {
    const ptr = malloc(array.length * 4, 4) >>> 0;
    for (let i = 0; i < array.length; i++) {
        const add = addToExternrefTable0(array[i]);
        getDataViewMemory0().setUint32(ptr + 4 * i, add, true);
    }
    WASM_VECTOR_LEN = array.length;
    return ptr;
}

function passArray32ToWasm0(arg, malloc) {
    const ptr = malloc(arg.length * 4, 4) >>> 0;
    getUint32ArrayMemory0().set(arg, ptr / 4);
    WASM_VECTOR_LEN = arg.length;
    return ptr;
}

let cachedFloat32ArrayMemory0 = null;

function getFloat32ArrayMemory0() {
    if (cachedFloat32ArrayMemory0 === null || cachedFloat32ArrayMemory0.byteLength === 0) {
        cachedFloat32ArrayMemory0 = new Float32Array(wasm.memory.buffer);
    }
    return cachedFloat32ArrayMemory0;
}

function getArrayF32FromWasm0(ptr, len) {
    ptr = ptr >>> 0;
    return getFloat32ArrayMemory0().subarray(ptr / 4, ptr / 4 + len);
}

function passArrayF32ToWasm0(arg, malloc) {
    const ptr = malloc(arg.length * 4, 4) >>> 0;
    getFloat32ArrayMemory0().set(arg, ptr / 4);
    WASM_VECTOR_LEN = arg.length;
    return ptr;
}

let cachedInt32ArrayMemory0 = null;

function getInt32ArrayMemory0() {
    if (cachedInt32ArrayMemory0 === null || cachedInt32ArrayMemory0.byteLength === 0) {
        cachedInt32ArrayMemory0 = new Int32Array(wasm.memory.buffer);
    }
    return cachedInt32ArrayMemory0;
}

function getArrayI32FromWasm0(ptr, len) {
    ptr = ptr >>> 0;
    return getInt32ArrayMemory0().subarray(ptr / 4, ptr / 4 + len);
}

export function init_panic_hook() {
    wasm.init_panic_hook();
}

/**
 * @param {Uint8Array} src
 * @param {number} lc
 * @param {number} lp
 * @param {number} pb
 * @param {number} dict_size
 * @param {bigint} unpacked_size
 * @returns {Uint8Array}
 */
export function lzma_decompress(src, lc, lp, pb, dict_size, unpacked_size) {
    const ptr0 = passArray8ToWasm0(src, wasm.__wbindgen_malloc);
    const len0 = WASM_VECTOR_LEN;
    const ret = wasm.lzma_decompress(ptr0, len0, lc, lp, pb, dict_size, unpacked_size);
    var v2 = getArrayU8FromWasm0(ret[0], ret[1]).slice();
    wasm.__wbindgen_free(ret[0], ret[1] * 1, 1);
    return v2;
}

/**
 * @param {Uint8Array} src
 * @returns {Uint8Array}
 */
export function deflate_raw_decompress(src) {
    const ptr0 = passArray8ToWasm0(src, wasm.__wbindgen_malloc);
    const len0 = WASM_VECTOR_LEN;
    const ret = wasm.deflate_raw_decompress(ptr0, len0);
    var v2 = getArrayU8FromWasm0(ret[0], ret[1]).slice();
    wasm.__wbindgen_free(ret[0], ret[1] * 1, 1);
    return v2;
}

/**
 * @param {Uint8Array} src
 * @returns {Uint8Array}
 */
export function deflate_decompress(src) {
    const ptr0 = passArray8ToWasm0(src, wasm.__wbindgen_malloc);
    const len0 = WASM_VECTOR_LEN;
    const ret = wasm.deflate_decompress(ptr0, len0);
    var v2 = getArrayU8FromWasm0(ret[0], ret[1]).slice();
    wasm.__wbindgen_free(ret[0], ret[1] * 1, 1);
    return v2;
}

/**
 * @param {Uint8Array} src
 * @param {number} uncompressed_size
 * @returns {Uint8Array}
 */
export function lz4_decompress(src, uncompressed_size) {
    const ptr0 = passArray8ToWasm0(src, wasm.__wbindgen_malloc);
    const len0 = WASM_VECTOR_LEN;
    const ret = wasm.lz4_decompress(ptr0, len0, uncompressed_size);
    var v2 = getArrayU8FromWasm0(ret[0], ret[1]).slice();
    wasm.__wbindgen_free(ret[0], ret[1] * 1, 1);
    return v2;
}

function passArray16ToWasm0(arg, malloc) {
    const ptr = malloc(arg.length * 2, 2) >>> 0;
    getUint16ArrayMemory0().set(arg, ptr / 2);
    WASM_VECTOR_LEN = arg.length;
    return ptr;
}

let cachedInt16ArrayMemory0 = null;

function getInt16ArrayMemory0() {
    if (cachedInt16ArrayMemory0 === null || cachedInt16ArrayMemory0.byteLength === 0) {
        cachedInt16ArrayMemory0 = new Int16Array(wasm.memory.buffer);
    }
    return cachedInt16ArrayMemory0;
}

function getArrayI16FromWasm0(ptr, len) {
    ptr = ptr >>> 0;
    return getInt16ArrayMemory0().subarray(ptr / 2, ptr / 2 + len);
}
/**
 * @param {number} width
 * @param {number} height
 * @param {number} block_width
 * @param {number} block_height
 * @param {number} bytes_per_block
 * @param {number | null} [mipmap_count]
 * @param {number | null} [depth]
 * @param {number | null} [layer_count]
 * @param {number | null} [block_depth]
 * @returns {number}
 */
export function tegra_deswizzled_size(width, height, block_width, block_height, bytes_per_block, mipmap_count, depth, layer_count, block_depth) {
    const ret = wasm.tegra_deswizzled_size(width, height, block_width, block_height, bytes_per_block, isLikeNone(mipmap_count) ? 0x100000001 : (mipmap_count) >>> 0, isLikeNone(depth) ? 0x100000001 : (depth) >>> 0, isLikeNone(layer_count) ? 0x100000001 : (layer_count) >>> 0, isLikeNone(block_depth) ? 0x100000001 : (block_depth) >>> 0);
    return ret >>> 0;
}

/**
 * @param {Uint8Array} src
 * @param {number} width
 * @param {number} height
 * @param {number} block_width
 * @param {number} block_height
 * @param {number} bytes_per_block
 * @param {number | null} [mipmap_count]
 * @param {number | null} [depth]
 * @param {number | null} [layer_count]
 * @param {number | null} [block_depth]
 * @returns {Uint8Array}
 */
export function tegra_deswizzle(src, width, height, block_width, block_height, bytes_per_block, mipmap_count, depth, layer_count, block_depth) {
    const ptr0 = passArray8ToWasm0(src, wasm.__wbindgen_malloc);
    const len0 = WASM_VECTOR_LEN;
    const ret = wasm.tegra_deswizzle(ptr0, len0, width, height, block_width, block_height, bytes_per_block, isLikeNone(mipmap_count) ? 0x100000001 : (mipmap_count) >>> 0, isLikeNone(depth) ? 0x100000001 : (depth) >>> 0, isLikeNone(layer_count) ? 0x100000001 : (layer_count) >>> 0, isLikeNone(block_depth) ? 0x100000001 : (block_depth) >>> 0);
    var v2 = getArrayU8FromWasm0(ret[0], ret[1]).slice();
    wasm.__wbindgen_free(ret[0], ret[1] * 1, 1);
    return v2;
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
 * @param {string} source
 * @param {string} stage
 * @param {boolean} validation_enabled
 * @returns {string}
 */
export function glsl_compile(source, stage, validation_enabled) {
    let deferred3_0;
    let deferred3_1;
    try {
        const ptr0 = passStringToWasm0(source, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ptr1 = passStringToWasm0(stage, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len1 = WASM_VECTOR_LEN;
        const ret = wasm.glsl_compile(ptr0, len0, ptr1, len1, validation_enabled);
        deferred3_0 = ret[0];
        deferred3_1 = ret[1];
        return getStringFromWasm0(ret[0], ret[1]);
    } finally {
        wasm.__wbindgen_free(deferred3_0, deferred3_1, 1);
    }
}

/**
 * @enum {0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11}
 */
export const AnimationFunction = Object.freeze({
    One: 0, "0": "One",
    Zero: 1, "1": "Zero",
    Cosine: 2, "2": "Cosine",
    CosineVariablePeriod: 3, "3": "CosineVariablePeriod",
    DiagonalWave: 4, "4": "DiagonalWave",
    DiagonalWaveVariablePeriod: 5, "5": "DiagonalWaveVariablePeriod",
    Slide: 6, "6": "Slide",
    SlideVariablePeriod: 7, "7": "SlideVariablePeriod",
    Noise: 8, "8": "Noise",
    Jitter: 9, "9": "Jitter",
    Wander: 10, "10": "Wander",
    Spark: 11, "11": "Spark",
});
/**
 * @enum {0 | 1 | 2 | 3}
 */
export const BitmapDataType = Object.freeze({
    Tex2D: 0, "0": "Tex2D",
    Tex3D: 1, "1": "Tex3D",
    CubeMap: 2, "2": "CubeMap",
    White: 3, "3": "White",
});
/**
 * @enum {0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19 | 20 | 21 | 22}
 */
export const BitmapFormat = Object.freeze({
    A8: 0, "0": "A8",
    Y8: 1, "1": "Y8",
    Ay8: 2, "2": "Ay8",
    A8y8: 3, "3": "A8y8",
    Unused1: 4, "4": "Unused1",
    Unused2: 5, "5": "Unused2",
    R5g6b5: 6, "6": "R5g6b5",
    Unused3: 7, "7": "Unused3",
    A1r5g5b5: 8, "8": "A1r5g5b5",
    A4r4g4b4: 9, "9": "A4r4g4b4",
    X8r8g8b8: 10, "10": "X8r8g8b8",
    A8r8g8b8: 11, "11": "A8r8g8b8",
    Unused4: 12, "12": "Unused4",
    Unused5: 13, "13": "Unused5",
    Dxt1: 14, "14": "Dxt1",
    Dxt3: 15, "15": "Dxt3",
    Dxt5: 16, "16": "Dxt5",
    P8Bump: 17, "17": "P8Bump",
    P8: 18, "18": "P8",
    ARGBFP32: 19, "19": "ARGBFP32",
    RGBFP32: 20, "20": "RGBFP32",
    RGBFP16: 21, "21": "RGBFP16",
    U8V8: 22, "22": "U8V8",
});
/**
 * @enum {0 | 1 | 2}
 */
export const CTShapeDrawType = Object.freeze({
    Opaque: 0, "0": "Opaque",
    Transparent: 1, "1": "Transparent",
    Unk: 2, "2": "Unk",
});
/**
 * @enum {0 | 1 | 2}
 */
export const DetailBitmapFunction = Object.freeze({
    DoubleBiasedMultiply: 0, "0": "DoubleBiasedMultiply",
    Multiply: 1, "1": "Multiply",
    DoubleBiasedAdd: 2, "2": "DoubleBiasedAdd",
});
/**
 * @enum {0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8}
 */
export const DetailBitmapMask = Object.freeze({
    None: 0, "0": "None",
    ReflectionMaskInverse: 1, "1": "ReflectionMaskInverse",
    ReflectionMask: 2, "2": "ReflectionMask",
    SelfIlluminationMaskInverse: 3, "3": "SelfIlluminationMaskInverse",
    SelfIlluminationMask: 4, "4": "SelfIlluminationMask",
    ChangeColorMaskInverse: 5, "5": "ChangeColorMaskInverse",
    ChangeColorMask: 6, "6": "ChangeColorMask",
    AuxiliaryMaskInverse: 7, "7": "AuxiliaryMaskInverse",
    AuxiliaryMask: 8, "8": "AuxiliaryMask",
});
/**
 * @enum {0 | 1 | 2 | 3 | 4 | 5 | 6 | 7}
 */
export const FramebufferBlendFunction = Object.freeze({
    AlphaBlend: 0, "0": "AlphaBlend",
    Multiply: 1, "1": "Multiply",
    DoubleMultiply: 2, "2": "DoubleMultiply",
    Add: 3, "3": "Add",
    Subtract: 4, "4": "Subtract",
    ComponentMin: 5, "5": "ComponentMin",
    ComponentMax: 6, "6": "ComponentMax",
    AlphaMultiplyAdd: 7, "7": "AlphaMultiplyAdd",
});
/**
 * @enum {0 | 1 | 2}
 */
export const FramebufferFadeMode = Object.freeze({
    None: 0, "0": "None",
    FadeWhenPerpendicular: 1, "1": "FadeWhenPerpendicular",
    FadeWhenParallel: 2, "2": "FadeWhenParallel",
});
/**
 * @enum {0 | 1 | 2 | 3 | 4}
 */
export const FunctionSource = Object.freeze({
    None: 0, "0": "None",
    A: 1, "1": "A",
    B: 2, "2": "B",
    C: 3, "3": "C",
    D: 4, "4": "D",
});
/**
 * @enum {4294967295 | 0 | 1633907826 | 1633907830 | 1634628641 | 1634628722 | 1651077220 | 1651078253 | 1651470189 | 1667525991 | 1668246636 | 1668246639 | 1668247156 | 1668575852 | 1684366177 | 1147489377 | 1684371043 | 1684371049 | 1685021283 | 1701209701 | 1701931376 | 1718378855 | 1718576928 | 1718578804 | 1718579060 | 1734439522 | 1735161633 | 1735551081 | 1752003616 | 1752523811 | 1752523879 | 1769235821 | 1769237859 | 1785754657 | 1818586739 | 1701602659 | 1818846825 | 1818847080 | 1819504228 | 1835098984 | 1835103335 | 1835365490 | 1835496242 | 1836016690 | 1836016741 | 1836084345 | 1852272754 | 1868720741 | 1885434484 | 1885566060 | 1885895027 | 1886151011 | 1886414969 | 1886547818 | 1918986606 | 1935831920 | 1935893870 | 1935893880 | 1935894633 | 1935896178 | 1936027254 | 1936157793 | 1936221298 | 1936423200 | 1936549236 | 1936614433 | 1936614501 | 1936683887 | 1936684146 | 1399813484 | 1936747617 | 1936941925 | 1937011235 | 1937203572 | 1952540515 | 1953653099 | 1969515623 | 1970169961 | 1970170228 | 1970500722 | 1986227065 | 1986357353 | 2003132784 | 2003398244 | 2003855465}
 */
export const HaloBitmapClass = Object.freeze({
    None: 4294967295, "4294967295": "None",
    Null: 0, "0": "Null",
    Actor: 1633907826, "1633907826": "Actor",
    ActorVariant: 1633907830, "1633907830": "ActorVariant",
    Antenna: 1634628641, "1634628641": "Antenna",
    ModelAnimations: 1634628722, "1634628722": "ModelAnimations",
    Biped: 1651077220, "1651077220": "Biped",
    Bitmap: 1651078253, "1651078253": "Bitmap",
    Spheroid: 1651470189, "1651470189": "Spheroid",
    ContinuousDamageEffect: 1667525991, "1667525991": "ContinuousDamageEffect",
    ModelCollisionGeometry: 1668246636, "1668246636": "ModelCollisionGeometry",
    ColorTable: 1668246639, "1668246639": "ColorTable",
    Contrail: 1668247156, "1668247156": "Contrail",
    DeviceControl: 1668575852, "1668575852": "DeviceControl",
    Decal: 1684366177, "1684366177": "Decal",
    UiWidgetDefinition: 1147489377, "1147489377": "UiWidgetDefinition",
    InputDeviceDefaults: 1684371043, "1684371043": "InputDeviceDefaults",
    Device: 1684371049, "1684371049": "Device",
    DetailObjectCollection: 1685021283, "1685021283": "DetailObjectCollection",
    Effect: 1701209701, "1701209701": "Effect",
    Equipment: 1701931376, "1701931376": "Equipment",
    Flag: 1718378855, "1718378855": "Flag",
    Fog: 1718576928, "1718576928": "Fog",
    Font: 1718578804, "1718578804": "Font",
    MaterialEffects: 1718579060, "1718579060": "MaterialEffects",
    Garbage: 1734439522, "1734439522": "Garbage",
    Glow: 1735161633, "1735161633": "Glow",
    GrenadeHudInterface: 1735551081, "1735551081": "GrenadeHudInterface",
    HudMessageText: 1752003616, "1752003616": "HudMessageText",
    HudNumber: 1752523811, "1752523811": "HudNumber",
    HudGlobals: 1752523879, "1752523879": "HudGlobals",
    Item: 1769235821, "1769235821": "Item",
    ItemCollection: 1769237859, "1769237859": "ItemCollection",
    DamageEffect: 1785754657, "1785754657": "DamageEffect",
    LensFlare: 1818586739, "1818586739": "LensFlare",
    Lightning: 1701602659, "1701602659": "Lightning",
    DeviceLightFixture: 1818846825, "1818846825": "DeviceLightFixture",
    Light: 1818847080, "1818847080": "Light",
    SoundLooping: 1819504228, "1819504228": "SoundLooping",
    DeviceMachine: 1835098984, "1835098984": "DeviceMachine",
    Globals: 1835103335, "1835103335": "Globals",
    Meter: 1835365490, "1835365490": "Meter",
    LightVolume: 1835496242, "1835496242": "LightVolume",
    Gbxmodel: 1836016690, "1836016690": "Gbxmodel",
    Model: 1836016741, "1836016741": "Model",
    MultiplayerScenarioDescription: 1836084345, "1836084345": "MultiplayerScenarioDescription",
    PreferencesNetworkGame: 1852272754, "1852272754": "PreferencesNetworkGame",
    Object: 1868720741, "1868720741": "Object",
    Particle: 1885434484, "1885434484": "Particle",
    ParticleSystem: 1885566060, "1885566060": "ParticleSystem",
    Physics: 1885895027, "1885895027": "Physics",
    Placeholder: 1886151011, "1886151011": "Placeholder",
    PointPhysics: 1886414969, "1886414969": "PointPhysics",
    Projectile: 1886547818, "1886547818": "Projectile",
    WeatherParticleSystem: 1918986606, "1918986606": "WeatherParticleSystem",
    ScenarioStructureBsp: 1935831920, "1935831920": "ScenarioStructureBsp",
    Scenery: 1935893870, "1935893870": "Scenery",
    ShaderTransparentChicagoExtended: 1935893880, "1935893880": "ShaderTransparentChicagoExtended",
    ShaderTransparentChicago: 1935894633, "1935894633": "ShaderTransparentChicago",
    Scenario: 1935896178, "1935896178": "Scenario",
    ShaderEnvironment: 1936027254, "1936027254": "ShaderEnvironment",
    ShaderTransparentGlass: 1936157793, "1936157793": "ShaderTransparentGlass",
    Shader: 1936221298, "1936221298": "Shader",
    Sky: 1936423200, "1936423200": "Sky",
    ShaderTransparentMeter: 1936549236, "1936549236": "ShaderTransparentMeter",
    Sound: 1936614433, "1936614433": "Sound",
    SoundEnvironment: 1936614501, "1936614501": "SoundEnvironment",
    ShaderModel: 1936683887, "1936683887": "ShaderModel",
    ShaderTransparentGeneric: 1936684146, "1936684146": "ShaderTransparentGeneric",
    UiWidgetCollection: 1399813484, "1399813484": "UiWidgetCollection",
    ShaderTransparentPlasma: 1936747617, "1936747617": "ShaderTransparentPlasma",
    SoundScenery: 1936941925, "1936941925": "SoundScenery",
    StringList: 1937011235, "1937011235": "StringList",
    ShaderTransparentWater: 1937203572, "1937203572": "ShaderTransparentWater",
    TagCollection: 1952540515, "1952540515": "TagCollection",
    CameraTrack: 1953653099, "1953653099": "CameraTrack",
    Dialogue: 1969515623, "1969515623": "Dialogue",
    UnitHudInterface: 1970169961, "1970169961": "UnitHudInterface",
    Unit: 1970170228, "1970170228": "Unit",
    UnicodeStringList: 1970500722, "1970500722": "UnicodeStringList",
    VirtualKeyboard: 1986227065, "1986227065": "VirtualKeyboard",
    Vehicle: 1986357353, "1986357353": "Vehicle",
    Weapon: 2003132784, "2003132784": "Weapon",
    Wind: 2003398244, "2003398244": "Wind",
    WeaponHudInterface: 2003855465, "2003855465": "WeaponHudInterface",
});
/**
 * @enum {0 | 1 | 2 | 3 | 4 | 5}
 */
export const HaloBitmapEncodingFormat = Object.freeze({
    Dxt1: 0, "0": "Dxt1",
    Dxt3: 1, "1": "Dxt3",
    Dxt5: 2, "2": "Dxt5",
    Bit16: 3, "3": "Bit16",
    Bit32: 4, "4": "Bit32",
    Monochrome: 5, "5": "Monochrome",
});
/**
 * @enum {0 | 1 | 2}
 */
export const HaloBitmapSpriteUsage = Object.freeze({
    BlendAddSubtractMax: 0, "0": "BlendAddSubtractMax",
    MultiplyMin: 1, "1": "MultiplyMin",
    DoubleMultiply: 2, "2": "DoubleMultiply",
});
/**
 * @enum {0 | 1 | 2 | 3 | 4}
 */
export const HaloBitmapType = Object.freeze({
    Tex2D: 0, "0": "Tex2D",
    Tex3D: 1, "1": "Tex3D",
    CubeMaps: 2, "2": "CubeMaps",
    Sprites: 3, "3": "Sprites",
    InterfaceBitmaps: 4, "4": "InterfaceBitmaps",
});
/**
 * @enum {0 | 1 | 2 | 3 | 4 | 5}
 */
export const HaloBitmapUsage = Object.freeze({
    AlphaBlend: 0, "0": "AlphaBlend",
    Default: 1, "1": "Default",
    Heightmap: 2, "2": "Heightmap",
    Detailmap: 3, "3": "Detailmap",
    Lightmap: 4, "4": "Lightmap",
    Vectormap: 5, "5": "Vectormap",
});
/**
 * @enum {1633907826 | 1633907830 | 1634628641 | 1634628722 | 1651077220 | 1651078253 | 1651470189 | 1667525991 | 1668246636 | 1668246639 | 1668247156 | 1668575852 | 1684366177 | 1147489377 | 1684371043 | 1684371049 | 1685021283 | 1701209701 | 1701931376 | 1718378855 | 1718576928 | 1718578804 | 1718579060 | 1734439522 | 1735161633 | 1735551081 | 1752003616 | 1752523811 | 1752523879 | 1769235821 | 1769237859 | 1785754657 | 1818586739 | 1701602659 | 1818846825 | 1818847080 | 1819504228 | 1835098984 | 1835103335 | 1835365490 | 1835496242 | 1836016690 | 1836016741 | 1836084345 | 1852272754 | 0 | 1868720741 | 1885434484 | 1885566060 | 1885895027 | 1886151011 | 1886414969 | 1886547818 | 1918986606 | 1935831920 | 1935893870 | 1935893880 | 1935894633 | 1935896178 | 1936027254 | 1936157793 | 1936221298 | 1936423200 | 1936549236 | 1936614433 | 1936614501 | 1936683887 | 1936684146 | 1399813484 | 1936747617 | 1936941925 | 1937011235 | 1937203572 | 1952540515 | 1953653099 | 1969515623 | 1970169961 | 1970170228 | 1970500722 | 1986227065 | 1986357353 | 2003132784 | 2003398244 | 2003855465}
 */
export const HaloTagClass = Object.freeze({
    Actor: 1633907826, "1633907826": "Actor",
    ActorVariant: 1633907830, "1633907830": "ActorVariant",
    Antenna: 1634628641, "1634628641": "Antenna",
    ModelAnimations: 1634628722, "1634628722": "ModelAnimations",
    Biped: 1651077220, "1651077220": "Biped",
    Bitmap: 1651078253, "1651078253": "Bitmap",
    Spheroid: 1651470189, "1651470189": "Spheroid",
    ContinuousDamageEffect: 1667525991, "1667525991": "ContinuousDamageEffect",
    ModelCollisionGeometry: 1668246636, "1668246636": "ModelCollisionGeometry",
    ColorTable: 1668246639, "1668246639": "ColorTable",
    Contrail: 1668247156, "1668247156": "Contrail",
    DeviceControl: 1668575852, "1668575852": "DeviceControl",
    Decal: 1684366177, "1684366177": "Decal",
    UIWidgetDefinition: 1147489377, "1147489377": "UIWidgetDefinition",
    InputDeviceDefaults: 1684371043, "1684371043": "InputDeviceDefaults",
    Device: 1684371049, "1684371049": "Device",
    DetailObjectCollection: 1685021283, "1685021283": "DetailObjectCollection",
    Effect: 1701209701, "1701209701": "Effect",
    Equipment: 1701931376, "1701931376": "Equipment",
    Flag: 1718378855, "1718378855": "Flag",
    Fog: 1718576928, "1718576928": "Fog",
    Font: 1718578804, "1718578804": "Font",
    MaterialEffects: 1718579060, "1718579060": "MaterialEffects",
    Garbage: 1734439522, "1734439522": "Garbage",
    Glow: 1735161633, "1735161633": "Glow",
    GrenadeHudInterface: 1735551081, "1735551081": "GrenadeHudInterface",
    HudMessageText: 1752003616, "1752003616": "HudMessageText",
    HudNumber: 1752523811, "1752523811": "HudNumber",
    HudGlobals: 1752523879, "1752523879": "HudGlobals",
    Item: 1769235821, "1769235821": "Item",
    ItemCollection: 1769237859, "1769237859": "ItemCollection",
    DamageEffect: 1785754657, "1785754657": "DamageEffect",
    LensFlare: 1818586739, "1818586739": "LensFlare",
    Lightning: 1701602659, "1701602659": "Lightning",
    DeviceLightFixture: 1818846825, "1818846825": "DeviceLightFixture",
    Light: 1818847080, "1818847080": "Light",
    SoundLooping: 1819504228, "1819504228": "SoundLooping",
    DeviceMachine: 1835098984, "1835098984": "DeviceMachine",
    Globals: 1835103335, "1835103335": "Globals",
    Meter: 1835365490, "1835365490": "Meter",
    LightVolume: 1835496242, "1835496242": "LightVolume",
    GbxModel: 1836016690, "1836016690": "GbxModel",
    Model: 1836016741, "1836016741": "Model",
    MultiplayerScenarioDescription: 1836084345, "1836084345": "MultiplayerScenarioDescription",
    PreferencesNetworkGame: 1852272754, "1852272754": "PreferencesNetworkGame",
    Null: 0, "0": "Null",
    Object: 1868720741, "1868720741": "Object",
    Particle: 1885434484, "1885434484": "Particle",
    ParticleSystem: 1885566060, "1885566060": "ParticleSystem",
    Physics: 1885895027, "1885895027": "Physics",
    Placeholder: 1886151011, "1886151011": "Placeholder",
    PointPhysics: 1886414969, "1886414969": "PointPhysics",
    Projectile: 1886547818, "1886547818": "Projectile",
    WeatherParticleSystem: 1918986606, "1918986606": "WeatherParticleSystem",
    ScenarioStructureBsp: 1935831920, "1935831920": "ScenarioStructureBsp",
    Scenery: 1935893870, "1935893870": "Scenery",
    ShaderTransparentChicagoExtended: 1935893880, "1935893880": "ShaderTransparentChicagoExtended",
    ShaderTransparentChicago: 1935894633, "1935894633": "ShaderTransparentChicago",
    Scenario: 1935896178, "1935896178": "Scenario",
    ShaderEnvironment: 1936027254, "1936027254": "ShaderEnvironment",
    ShaderTransparentGlass: 1936157793, "1936157793": "ShaderTransparentGlass",
    Shader: 1936221298, "1936221298": "Shader",
    Sky: 1936423200, "1936423200": "Sky",
    ShaderTransparentMeter: 1936549236, "1936549236": "ShaderTransparentMeter",
    Sound: 1936614433, "1936614433": "Sound",
    SoundEnvironment: 1936614501, "1936614501": "SoundEnvironment",
    ShaderModel: 1936683887, "1936683887": "ShaderModel",
    ShaderTransparentGeneric: 1936684146, "1936684146": "ShaderTransparentGeneric",
    UIWidgetCollection: 1399813484, "1399813484": "UIWidgetCollection",
    ShaderTransparentPlasma: 1936747617, "1936747617": "ShaderTransparentPlasma",
    SoundScenery: 1936941925, "1936941925": "SoundScenery",
    StringList: 1937011235, "1937011235": "StringList",
    ShaderTransparentWater: 1937203572, "1937203572": "ShaderTransparentWater",
    TagCollection: 1952540515, "1952540515": "TagCollection",
    CameraTrack: 1953653099, "1953653099": "CameraTrack",
    Dialogue: 1969515623, "1969515623": "Dialogue",
    UnitHudInterface: 1970169961, "1970169961": "UnitHudInterface",
    Unit: 1970170228, "1970170228": "Unit",
    UnicodeStringList: 1970500722, "1970500722": "UnicodeStringList",
    VirtualKeyboard: 1986227065, "1986227065": "VirtualKeyboard",
    Vehicle: 1986357353, "1986357353": "Vehicle",
    Weapon: 2003132784, "2003132784": "Weapon",
    Wind: 2003398244, "2003398244": "Wind",
    WeaponHudInterface: 2003855465, "2003855465": "WeaponHudInterface",
});
/**
 * @enum {0 | 1 | 2}
 */
export const IntersectionState = Object.freeze({
    Inside: 0, "0": "Inside",
    Outside: 1, "1": "Outside",
    Intersection: 2, "2": "Intersection",
});
/**
 * @enum {0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9}
 */
export const PMTOKCompressedTextureFormat = Object.freeze({
    BC1: 0, "0": "BC1",
    BC3: 1, "1": "BC3",
    BC4: 2, "2": "BC4",
    BC5: 3, "3": "BC5",
    BC6H: 4, "4": "BC6H",
    BC6S: 5, "5": "BC6S",
    BC7: 6, "6": "BC7",
    ASTC8x5: 7, "7": "ASTC8x5",
    ASTC8x6: 8, "8": "ASTC8x6",
    ASTC8x8: 9, "9": "ASTC8x8",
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
/**
 * @enum {0 | 1 | 2 | 3}
 */
export const RadiosityDetailLevel = Object.freeze({
    High: 0, "0": "High",
    Medium: 1, "1": "Medium",
    Low: 2, "2": "Low",
    Turd: 3, "3": "Turd",
});
/**
 * @enum {0 | 1 | 2 | 3 | 4 | 5}
 */
export const RenderedVerticesType = Object.freeze({
    StructureBSPUncompressedRenderedVertices: 0, "0": "StructureBSPUncompressedRenderedVertices",
    StructureBSPCompressedRenderedVertices: 1, "1": "StructureBSPCompressedRenderedVertices",
    StructureBSPUncompressedLightmapVertices: 2, "2": "StructureBSPUncompressedLightmapVertices",
    StructureBSPCompressedLightmapVertices: 3, "3": "StructureBSPCompressedLightmapVertices",
    ModelUncompressed: 4, "4": "ModelUncompressed",
    ModelCompressed: 5, "5": "ModelCompressed",
});
/**
 * @enum {0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19 | 20 | 21 | 22 | 23 | 24}
 */
export const ShaderAlphaInput = Object.freeze({
    Zero: 0, "0": "Zero",
    One: 1, "1": "One",
    OneHalf: 2, "2": "OneHalf",
    NegativeOne: 3, "3": "NegativeOne",
    NegativeOneHalf: 4, "4": "NegativeOneHalf",
    Texture0Alpha: 5, "5": "Texture0Alpha",
    Texture1Alpha: 6, "6": "Texture1Alpha",
    Texture2Alpha: 7, "7": "Texture2Alpha",
    Texture3Alpha: 8, "8": "Texture3Alpha",
    VertexColor0Alpha: 9, "9": "VertexColor0Alpha",
    VertexColor1Alpha: 10, "10": "VertexColor1Alpha",
    Scratch0Alpha: 11, "11": "Scratch0Alpha",
    Scratch1Alpha: 12, "12": "Scratch1Alpha",
    Constant0Alpha: 13, "13": "Constant0Alpha",
    Constant1Alpha: 14, "14": "Constant1Alpha",
    Texture0Blue: 15, "15": "Texture0Blue",
    Texture1Blue: 16, "16": "Texture1Blue",
    Texture2Blue: 17, "17": "Texture2Blue",
    Texture3Blue: 18, "18": "Texture3Blue",
    VertexColor0Blue: 19, "19": "VertexColor0Blue",
    VertexColor1Blue: 20, "20": "VertexColor1Blue",
    Scratch0Blue: 21, "21": "Scratch0Blue",
    Scratch1Blue: 22, "22": "Scratch1Blue",
    Constant0Blue: 23, "23": "Constant0Blue",
    Constant1Blue: 24, "24": "Constant1Blue",
});
/**
 * @enum {0 | 1 | 2}
 */
export const ShaderEnvironmentReflectionType = Object.freeze({
    BumpedCubeMap: 0, "0": "BumpedCubeMap",
    FlatCubeMap: 1, "1": "FlatCubeMap",
    BumpedRadiosity: 2, "2": "BumpedRadiosity",
});
/**
 * @enum {0 | 1 | 2}
 */
export const ShaderEnvironmentType = Object.freeze({
    Normal: 0, "0": "Normal",
    Blended: 1, "1": "Blended",
    BlendedBaseSpecular: 2, "2": "BlendedBaseSpecular",
});
/**
 * @enum {0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19 | 20 | 21 | 22 | 23 | 24}
 */
export const ShaderInput = Object.freeze({
    Zero: 0, "0": "Zero",
    One: 1, "1": "One",
    OneHalf: 2, "2": "OneHalf",
    NegativeOne: 3, "3": "NegativeOne",
    NegativeOneHalf: 4, "4": "NegativeOneHalf",
    Texture0Color: 5, "5": "Texture0Color",
    Texture1Color: 6, "6": "Texture1Color",
    Texture2Color: 7, "7": "Texture2Color",
    Texture3Color: 8, "8": "Texture3Color",
    VertexColor0Color: 9, "9": "VertexColor0Color",
    VertexColor1Color: 10, "10": "VertexColor1Color",
    Scratch0Color: 11, "11": "Scratch0Color",
    Scratch1Color: 12, "12": "Scratch1Color",
    Constant0Color: 13, "13": "Constant0Color",
    Constant1Color: 14, "14": "Constant1Color",
    Texture0Alpha: 15, "15": "Texture0Alpha",
    Texture1Alpha: 16, "16": "Texture1Alpha",
    Texture2Alpha: 17, "17": "Texture2Alpha",
    Texture3Alpha: 18, "18": "Texture3Alpha",
    VertexColor0Alpha: 19, "19": "VertexColor0Alpha",
    VertexColor1Alpha: 20, "20": "VertexColor1Alpha",
    Scratch0Alpha: 21, "21": "Scratch0Alpha",
    Scratch1Alpha: 22, "22": "Scratch1Alpha",
    Constant0Alpha: 23, "23": "Constant0Alpha",
    Constant1Alpha: 24, "24": "Constant1Alpha",
});
/**
 * @enum {0 | 1 | 2 | 3 | 4 | 5 | 6 | 7}
 */
export const ShaderMapping = Object.freeze({
    UnsignedIdentity: 0, "0": "UnsignedIdentity",
    UnsignedInvert: 1, "1": "UnsignedInvert",
    ExpandNormal: 2, "2": "ExpandNormal",
    ExpandNegate: 3, "3": "ExpandNegate",
    HalfbiasNormal: 4, "4": "HalfbiasNormal",
    HalfbiasNegate: 5, "5": "HalfbiasNegate",
    SignedIdentity: 6, "6": "SignedIdentity",
    SignedNegate: 7, "7": "SignedNegate",
});
/**
 * @enum {0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8}
 */
export const ShaderOutput = Object.freeze({
    Discard: 0, "0": "Discard",
    Scratch0: 1, "1": "Scratch0",
    Scratch1: 2, "2": "Scratch1",
    VertexColor0: 3, "3": "VertexColor0",
    VertexColor1: 4, "4": "VertexColor1",
    Texture0: 5, "5": "Texture0",
    Texture1: 6, "6": "Texture1",
    Texture2: 7, "7": "Texture2",
    Texture3: 8, "8": "Texture3",
});
/**
 * @enum {0 | 1}
 */
export const ShaderOutputFunction = Object.freeze({
    Multiply: 0, "0": "Multiply",
    DotProduct: 1, "1": "DotProduct",
});
/**
 * @enum {0 | 1 | 2 | 3 | 4 | 5}
 */
export const ShaderOutputMapping = Object.freeze({
    Identity: 0, "0": "Identity",
    ScaleByHalf: 1, "1": "ScaleByHalf",
    ScaleByTwo: 2, "2": "ScaleByTwo",
    ScaleByFour: 3, "3": "ScaleByFour",
    BiasByHalf: 4, "4": "BiasByHalf",
    ExpandNormal: 5, "5": "ExpandNormal",
});
/**
 * @enum {0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12}
 */
export const ShaderTransparentChicagoColorFunction = Object.freeze({
    Current: 0, "0": "Current",
    NextMap: 1, "1": "NextMap",
    Multiply: 2, "2": "Multiply",
    DoubleMultiply: 3, "3": "DoubleMultiply",
    Add: 4, "4": "Add",
    AddSignedCurrent: 5, "5": "AddSignedCurrent",
    AddSignedNextMap: 6, "6": "AddSignedNextMap",
    SubtractCurrent: 7, "7": "SubtractCurrent",
    SubtractNextMap: 8, "8": "SubtractNextMap",
    BlendCurrentAlpha: 9, "9": "BlendCurrentAlpha",
    BlendCurrentAlphaInverse: 10, "10": "BlendCurrentAlphaInverse",
    BlendNextMapAlpha: 11, "11": "BlendNextMapAlpha",
    BlendNextMapAlphaInverse: 12, "12": "BlendNextMapAlphaInverse",
});
/**
 * @enum {0 | 1 | 2 | 3}
 */
export const ShaderTransparentGenericMapType = Object.freeze({
    Map2D: 0, "0": "Map2D",
    ReflectionCubeMap: 1, "1": "ReflectionCubeMap",
    ObjectCenteredCubeMap: 2, "2": "ObjectCenteredCubeMap",
    ViewerCenteredCubeMap: 3, "3": "ViewerCenteredCubeMap",
});
/**
 * @enum {0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19 | 20 | 21 | 22 | 23 | 24 | 25 | 26 | 27 | 28 | 29 | 30 | 31 | 32 | 33 | 34 | 35 | 36 | 37 | 38 | 39 | 40 | 41 | 42 | 43 | 44 | 45 | 46 | 47 | 48 | 49 | 50 | 51 | 52 | 53 | 54 | 55 | 56 | 57 | 58 | 59 | 60 | 61 | 62 | 63 | 64 | 65 | 66 | 67 | 68 | 69 | 70 | 71 | 72 | 73 | 74 | 75 | 76 | 77 | 78 | 79 | 80 | 81 | 82 | 83 | 84 | 85 | 86 | 87 | 88 | 89 | 90 | 91 | 92 | 93 | 94 | 95 | 96 | 97 | 98 | 99 | 100 | 101 | 102 | 103 | 104 | 105 | 106 | 107 | 108 | 109 | 110 | 111 | 112 | 113 | 114 | 115 | 116 | 117 | 118 | 119 | 120 | 121 | 122 | 123 | 124 | 125 | 126 | 127 | 128 | 129 | 130 | 131 | 132 | 133 | 134 | 135 | 136 | 137 | 138 | 139 | 140 | 141 | 142 | 143 | 144 | 145 | 146 | 147 | 148 | 149 | 150 | 151 | 152 | 153 | 154 | 155 | 156 | 157 | 158 | 159 | 160 | 161 | 162 | 163 | 164 | 165 | 166 | 167 | 168 | 169 | 170 | 171 | 172 | 173 | 174 | 175 | 176 | 177 | 178 | 179 | 180 | 181 | 182 | 183 | 184 | 185 | 186 | 187 | 188 | 189 | 190 | 191 | 192 | 193 | 194 | 195 | 196 | 197 | 198 | 199 | 200 | 201 | 202 | 203 | 204 | 205 | 206 | 207 | 208 | 209 | 210 | 211 | 212 | 213 | 214 | 215 | 216 | 217 | 218 | 219 | 220 | 221 | 222 | 223 | 224 | 225 | 226 | 227 | 228 | 229 | 230 | 231 | 232 | 233 | 234 | 235 | 236 | 237 | 238 | 239 | 240 | 241 | 242 | 243 | 244 | 245 | 246 | 247 | 248 | 249 | 250 | 251 | 252 | 253 | 254 | 255 | 256 | 257 | 258 | 259 | 260 | 261 | 262 | 263 | 264 | 265 | 266 | 267 | 268 | 269 | 270 | 271 | 272 | 273 | 274 | 275 | 276 | 277 | 278 | 279 | 280 | 281 | 282 | 283 | 284 | 285 | 286 | 287 | 288 | 289 | 290 | 291 | 292 | 293 | 294 | 295 | 296 | 297 | 298 | 299 | 300 | 301 | 302 | 303 | 304 | 305 | 306 | 307 | 308 | 309 | 310 | 311 | 312 | 313 | 314 | 315 | 316 | 317 | 318 | 319 | 320 | 321 | 322 | 323 | 324 | 325 | 326 | 327 | 328 | 329 | 330 | 331 | 332 | 333 | 334 | 335 | 336 | 337 | 338 | 339 | 340 | 341 | 342 | 343 | 344 | 345 | 346 | 347 | 348 | 349 | 350 | 351 | 352 | 353 | 354 | 355 | 356 | 357 | 358 | 359 | 360 | 361 | 362 | 363 | 364 | 365 | 366 | 367 | 368 | 369 | 370 | 371 | 372 | 373 | 374 | 375 | 376 | 377 | 378 | 379}
 */
export const UnityClassID = Object.freeze({
    UnknownType: 0, "0": "UnknownType",
    Object: 1, "1": "Object",
    GameObject: 2, "2": "GameObject",
    Component: 3, "3": "Component",
    LevelGameManager: 4, "4": "LevelGameManager",
    Transform: 5, "5": "Transform",
    TimeManager: 6, "6": "TimeManager",
    GlobalGameManager: 7, "7": "GlobalGameManager",
    BehaviorManager: 8, "8": "BehaviorManager",
    Behavior: 9, "9": "Behavior",
    GameManager: 10, "10": "GameManager",
    AudioManager: 11, "11": "AudioManager",
    ParticleAnimator: 12, "12": "ParticleAnimator",
    InputManager: 13, "13": "InputManager",
    EllipsoidParticleEmitter: 14, "14": "EllipsoidParticleEmitter",
    Filter: 15, "15": "Filter",
    Pipeline: 16, "16": "Pipeline",
    EditorExtension: 17, "17": "EditorExtension",
    Physics2DSettings: 18, "18": "Physics2DSettings",
    Camera: 19, "19": "Camera",
    Material: 20, "20": "Material",
    MeshRenderer: 21, "21": "MeshRenderer",
    Renderer: 22, "22": "Renderer",
    ParticleRenderer: 23, "23": "ParticleRenderer",
    Texture: 24, "24": "Texture",
    Texture2D: 25, "25": "Texture2D",
    Scene: 26, "26": "Scene",
    OcclusionCullingSettings: 27, "27": "OcclusionCullingSettings",
    RenderManager: 28, "28": "RenderManager",
    GraphicsSettings: 29, "29": "GraphicsSettings",
    PipelineManager: 30, "30": "PipelineManager",
    MeshFilter: 31, "31": "MeshFilter",
    BaseBehaviorManager: 32, "32": "BaseBehaviorManager",
    LateBehaviorManager: 33, "33": "LateBehaviorManager",
    OcclusionPortal: 34, "34": "OcclusionPortal",
    Mesh: 35, "35": "Mesh",
    Skybox: 36, "36": "Skybox",
    FixedBehaviorManager: 37, "37": "FixedBehaviorManager",
    QualitySettings: 38, "38": "QualitySettings",
    Shader: 39, "39": "Shader",
    Script: 40, "40": "Script",
    TextAsset: 41, "41": "TextAsset",
    Rigidbody2D: 42, "42": "Rigidbody2D",
    Physics2DManager: 43, "43": "Physics2DManager",
    NotificationManager: 44, "44": "NotificationManager",
    Collider2D: 45, "45": "Collider2D",
    Rigidbody: 46, "46": "Rigidbody",
    PhysicsManager: 47, "47": "PhysicsManager",
    Collider: 48, "48": "Collider",
    Joint: 49, "49": "Joint",
    CircleCollider2D: 50, "50": "CircleCollider2D",
    HingeJoint: 51, "51": "HingeJoint",
    PolygonCollider2D: 52, "52": "PolygonCollider2D",
    BoxCollider2D: 53, "53": "BoxCollider2D",
    PhysicsMaterial2D: 54, "54": "PhysicsMaterial2D",
    UpdateManager: 55, "55": "UpdateManager",
    MeshCollider: 56, "56": "MeshCollider",
    BoxCollider: 57, "57": "BoxCollider",
    SpriteCollider2D: 58, "58": "SpriteCollider2D",
    CompositeCollider2D: 59, "59": "CompositeCollider2D",
    RenderLayer: 60, "60": "RenderLayer",
    EdgeCollider2D: 61, "61": "EdgeCollider2D",
    CapsuleCollider2D: 62, "62": "CapsuleCollider2D",
    AnimationManager: 63, "63": "AnimationManager",
    ComputeShader: 64, "64": "ComputeShader",
    AnimationClip: 65, "65": "AnimationClip",
    ConstantForce: 66, "66": "ConstantForce",
    WorldParticleCollider: 67, "67": "WorldParticleCollider",
    TagManager: 68, "68": "TagManager",
    AudioListener: 69, "69": "AudioListener",
    AudioSource: 70, "70": "AudioSource",
    AudioClip: 71, "71": "AudioClip",
    RenderTexture: 72, "72": "RenderTexture",
    CustomRenderTexture: 73, "73": "CustomRenderTexture",
    MeshParticleEmitter: 74, "74": "MeshParticleEmitter",
    ParticleEmitter: 75, "75": "ParticleEmitter",
    Cubemap: 76, "76": "Cubemap",
    Avatar: 77, "77": "Avatar",
    AnimatorController: 78, "78": "AnimatorController",
    GUILayer: 79, "79": "GUILayer",
    RuntimeAnimatorController: 80, "80": "RuntimeAnimatorController",
    ScriptMapper: 81, "81": "ScriptMapper",
    Animator: 82, "82": "Animator",
    TrailRenderer: 83, "83": "TrailRenderer",
    DelayedCallManager: 84, "84": "DelayedCallManager",
    TextMesh: 85, "85": "TextMesh",
    RenderSettings: 86, "86": "RenderSettings",
    Light: 87, "87": "Light",
    CGProgram: 88, "88": "CGProgram",
    BaseAnimationTrack: 89, "89": "BaseAnimationTrack",
    Animation: 90, "90": "Animation",
    MonoBehavior: 91, "91": "MonoBehavior",
    MonoScript: 92, "92": "MonoScript",
    MonoManager: 93, "93": "MonoManager",
    Texture3D: 94, "94": "Texture3D",
    NewAnimationTrack: 95, "95": "NewAnimationTrack",
    Projector: 96, "96": "Projector",
    LineRenderer: 97, "97": "LineRenderer",
    Flare: 98, "98": "Flare",
    Halo: 99, "99": "Halo",
    LensFlare: 100, "100": "LensFlare",
    FlareLayer: 101, "101": "FlareLayer",
    HaloLayer: 102, "102": "HaloLayer",
    NavMeshLayers: 103, "103": "NavMeshLayers",
    NavMeshProjectSettings: 104, "104": "NavMeshProjectSettings",
    HaloManager: 105, "105": "HaloManager",
    Font: 106, "106": "Font",
    PlayerSettings: 107, "107": "PlayerSettings",
    NamedObject: 108, "108": "NamedObject",
    GUITexture: 109, "109": "GUITexture",
    GUIText: 110, "110": "GUIText",
    GUIElement: 111, "111": "GUIElement",
    PhysicMaterial: 112, "112": "PhysicMaterial",
    SphereCollider: 113, "113": "SphereCollider",
    CapsuleCollider: 114, "114": "CapsuleCollider",
    SkinnedMeshFilter: 115, "115": "SkinnedMeshFilter",
    SkinnedMeshRenderer: 116, "116": "SkinnedMeshRenderer",
    FixedJoint: 117, "117": "FixedJoint",
    RaycastCollider: 118, "118": "RaycastCollider",
    BuildSettings: 119, "119": "BuildSettings",
    AssetBundle: 120, "120": "AssetBundle",
    CharacterController: 121, "121": "CharacterController",
    CharacterJoint: 122, "122": "CharacterJoint",
    SpringJoint: 123, "123": "SpringJoint",
    WheelCollider: 124, "124": "WheelCollider",
    ResourceManager: 125, "125": "ResourceManager",
    NetworkView: 126, "126": "NetworkView",
    NetworkManager: 127, "127": "NetworkManager",
    PreloadData: 128, "128": "PreloadData",
    MovieTexture: 129, "129": "MovieTexture",
    ConfigurableJoint: 130, "130": "ConfigurableJoint",
    TerrainCollider: 131, "131": "TerrainCollider",
    MasterServerInterface: 132, "132": "MasterServerInterface",
    TerrainData: 133, "133": "TerrainData",
    LightmapSettings: 134, "134": "LightmapSettings",
    WebCamTexture: 135, "135": "WebCamTexture",
    EditorSettings: 136, "136": "EditorSettings",
    InteractiveCloth: 137, "137": "InteractiveCloth",
    ClothRenderer: 138, "138": "ClothRenderer",
    EditorUserSettings: 139, "139": "EditorUserSettings",
    SkinnedCloth: 140, "140": "SkinnedCloth",
    AudioReverbFilter: 141, "141": "AudioReverbFilter",
    AudioHighPassFilter: 142, "142": "AudioHighPassFilter",
    AudioChorusFilter: 143, "143": "AudioChorusFilter",
    AudioReverbZone: 144, "144": "AudioReverbZone",
    AudioEchoFilter: 145, "145": "AudioEchoFilter",
    AudioLowPassFilter: 146, "146": "AudioLowPassFilter",
    AudioDistortionFilter: 147, "147": "AudioDistortionFilter",
    SparseTexture: 148, "148": "SparseTexture",
    AudioBehavior: 149, "149": "AudioBehavior",
    AudioFilter: 150, "150": "AudioFilter",
    WindZone: 151, "151": "WindZone",
    Cloth: 152, "152": "Cloth",
    SubstanceArchive: 153, "153": "SubstanceArchive",
    ProceduralMaterial: 154, "154": "ProceduralMaterial",
    ProceduralTexture: 155, "155": "ProceduralTexture",
    Texture2DArray: 156, "156": "Texture2DArray",
    CubemapArray: 157, "157": "CubemapArray",
    OffMeshLink: 158, "158": "OffMeshLink",
    OcclusionArea: 159, "159": "OcclusionArea",
    Tree: 160, "160": "Tree",
    NavMesh: 161, "161": "NavMesh",
    NavMeshObsolete: 162, "162": "NavMeshObsolete",
    NavMeshAgent: 163, "163": "NavMeshAgent",
    NavMeshSettings: 164, "164": "NavMeshSettings",
    LightProbesLegacy: 165, "165": "LightProbesLegacy",
    ParticleSystem: 166, "166": "ParticleSystem",
    ParticleSystemRenderer: 167, "167": "ParticleSystemRenderer",
    ShaderVariantCollection: 168, "168": "ShaderVariantCollection",
    LODGroup: 169, "169": "LODGroup",
    BlendTree: 170, "170": "BlendTree",
    Motion: 171, "171": "Motion",
    NavMeshObstacle: 172, "172": "NavMeshObstacle",
    SortingGroup: 173, "173": "SortingGroup",
    SpriteRenderer: 174, "174": "SpriteRenderer",
    Sprite: 175, "175": "Sprite",
    CachedSpriteAtlas: 176, "176": "CachedSpriteAtlas",
    ReflectionProbe: 177, "177": "ReflectionProbe",
    ReflectionProbes: 178, "178": "ReflectionProbes",
    Terrain: 179, "179": "Terrain",
    LightProbeGroup: 180, "180": "LightProbeGroup",
    AnimatorOverrideController: 181, "181": "AnimatorOverrideController",
    CanvasRenderer: 182, "182": "CanvasRenderer",
    Canvas: 183, "183": "Canvas",
    RectTransform: 184, "184": "RectTransform",
    CanvasGroup: 185, "185": "CanvasGroup",
    BillboardAsset: 186, "186": "BillboardAsset",
    BillboardRenderer: 187, "187": "BillboardRenderer",
    SpeedTreeWindAsset: 188, "188": "SpeedTreeWindAsset",
    AnchoredJoint2D: 189, "189": "AnchoredJoint2D",
    Joint2D: 190, "190": "Joint2D",
    SpringJoint2D: 191, "191": "SpringJoint2D",
    DistanceJoint2D: 192, "192": "DistanceJoint2D",
    HingeJoint2D: 193, "193": "HingeJoint2D",
    SliderJoint2D: 194, "194": "SliderJoint2D",
    WheelJoint2D: 195, "195": "WheelJoint2D",
    ClusterInputManager: 196, "196": "ClusterInputManager",
    BaseVideoTexture: 197, "197": "BaseVideoTexture",
    NavMeshData: 198, "198": "NavMeshData",
    AudioMixer: 199, "199": "AudioMixer",
    AudioMixerController: 200, "200": "AudioMixerController",
    AudioMixerGroupController: 201, "201": "AudioMixerGroupController",
    AudioMixerEffectController: 202, "202": "AudioMixerEffectController",
    AudioMixerSnapshotController: 203, "203": "AudioMixerSnapshotController",
    PhysicsUpdateBehavior2D: 204, "204": "PhysicsUpdateBehavior2D",
    ConstantForce2D: 205, "205": "ConstantForce2D",
    Effector2D: 206, "206": "Effector2D",
    AreaEffector2D: 207, "207": "AreaEffector2D",
    PointEffector2D: 208, "208": "PointEffector2D",
    PlatformEffector2D: 209, "209": "PlatformEffector2D",
    SurfaceEffector2D: 210, "210": "SurfaceEffector2D",
    BuoyancyEffector2D: 211, "211": "BuoyancyEffector2D",
    RelativeJoint2D: 212, "212": "RelativeJoint2D",
    FixedJoint2D: 213, "213": "FixedJoint2D",
    FrictionJoint2D: 214, "214": "FrictionJoint2D",
    TargetJoint2D: 215, "215": "TargetJoint2D",
    LightProbes: 216, "216": "LightProbes",
    LightProbeProxyVolume: 217, "217": "LightProbeProxyVolume",
    SampleClip: 218, "218": "SampleClip",
    AudioMixerSnapshot: 219, "219": "AudioMixerSnapshot",
    AudioMixerGroup: 220, "220": "AudioMixerGroup",
    NScreenBridge: 221, "221": "NScreenBridge",
    AssetBundleManifest: 222, "222": "AssetBundleManifest",
    UnityAdsManager: 223, "223": "UnityAdsManager",
    RuntimeInitializeOnLoadManager: 224, "224": "RuntimeInitializeOnLoadManager",
    CloudWebServicesManager: 225, "225": "CloudWebServicesManager",
    UnityAnalyticsManager: 226, "226": "UnityAnalyticsManager",
    CrashReportManager: 227, "227": "CrashReportManager",
    PerformanceReportingManager: 228, "228": "PerformanceReportingManager",
    UnityConnectSettings: 229, "229": "UnityConnectSettings",
    AvatarMask: 230, "230": "AvatarMask",
    PlayableDirector: 231, "231": "PlayableDirector",
    VideoClipOld: 232, "232": "VideoClipOld",
    VideoPlayer: 233, "233": "VideoPlayer",
    VideoClip: 234, "234": "VideoClip",
    ParticleSystemForceField: 235, "235": "ParticleSystemForceField",
    SpriteMask: 236, "236": "SpriteMask",
    WorldAnchor: 237, "237": "WorldAnchor",
    OcclusionCullingData: 238, "238": "OcclusionCullingData",
    DataTemplate: 239, "239": "DataTemplate",
    PrefabInstance: 240, "240": "PrefabInstance",
    EditorExtensionImpl: 241, "241": "EditorExtensionImpl",
    AssetImporter: 242, "242": "AssetImporter",
    AssetDatabase: 243, "243": "AssetDatabase",
    Mesh3DSImporter: 244, "244": "Mesh3DSImporter",
    TextureImporter: 245, "245": "TextureImporter",
    ShaderImporter: 246, "246": "ShaderImporter",
    ComputeShaderImporter: 247, "247": "ComputeShaderImporter",
    AvatarMaskOld: 248, "248": "AvatarMaskOld",
    AudioImporter: 249, "249": "AudioImporter",
    HierarchyState: 250, "250": "HierarchyState",
    GUIDSerializer: 251, "251": "GUIDSerializer",
    AssetMetaData: 252, "252": "AssetMetaData",
    DefaultAsset: 253, "253": "DefaultAsset",
    DefaultImporter: 254, "254": "DefaultImporter",
    TextScriptImporter: 255, "255": "TextScriptImporter",
    SceneAsset: 256, "256": "SceneAsset",
    NativeFormatImporter: 257, "257": "NativeFormatImporter",
    MonoImporter: 258, "258": "MonoImporter",
    AssetServerCache: 259, "259": "AssetServerCache",
    LibraryAssetImporter: 260, "260": "LibraryAssetImporter",
    ModelImporter: 261, "261": "ModelImporter",
    FBXImporter: 262, "262": "FBXImporter",
    TrueTypeFontImporter: 263, "263": "TrueTypeFontImporter",
    MovieImporter: 264, "264": "MovieImporter",
    EditorBuildSettings: 265, "265": "EditorBuildSettings",
    DDSImporter: 266, "266": "DDSImporter",
    InspectorExpandedState: 267, "267": "InspectorExpandedState",
    AnnotationManager: 268, "268": "AnnotationManager",
    MonoAssemblyImporter: 269, "269": "MonoAssemblyImporter",
    PluginImporter: 270, "270": "PluginImporter",
    EditorUserBuildSettings: 271, "271": "EditorUserBuildSettings",
    PVRImporter: 272, "272": "PVRImporter",
    ASTCImporter: 273, "273": "ASTCImporter",
    KTXImporter: 274, "274": "KTXImporter",
    IHVImageFormatImporter: 275, "275": "IHVImageFormatImporter",
    AnimatorStateTransition: 276, "276": "AnimatorStateTransition",
    AnimatorState: 277, "277": "AnimatorState",
    HumanTemplate: 278, "278": "HumanTemplate",
    AnimatorStateMachine: 279, "279": "AnimatorStateMachine",
    PreviewAssetType: 280, "280": "PreviewAssetType",
    AnimatorTransition: 281, "281": "AnimatorTransition",
    SpeedTreeImporter: 282, "282": "SpeedTreeImporter",
    AnimatorTransitionBase: 283, "283": "AnimatorTransitionBase",
    SubstanceImporter: 284, "284": "SubstanceImporter",
    EnlightenSystemBuildParameters: 285, "285": "EnlightenSystemBuildParameters",
    LightmapParameters: 286, "286": "LightmapParameters",
    LightmapSnapshot: 287, "287": "LightmapSnapshot",
    LightingDataAsset: 288, "288": "LightingDataAsset",
    GISRaster: 289, "289": "GISRaster",
    GISRasterImporter: 290, "290": "GISRasterImporter",
    CadImporter: 291, "291": "CadImporter",
    SketchUpImporter: 292, "292": "SketchUpImporter",
    BuildReport: 293, "293": "BuildReport",
    PackedAssets: 294, "294": "PackedAssets",
    VideoClipImporter: 295, "295": "VideoClipImporter",
    /**
     * <summary>
     * ???
     * </summary>
     */
    ActivationLogComponent: 296, "296": "ActivationLogComponent",
    Int: 297, "297": "Int",
    Bool: 298, "298": "Bool",
    Float: 299, "299": "Float",
    MonoObject: 300, "300": "MonoObject",
    Collision: 301, "301": "Collision",
    Vector3f: 302, "302": "Vector3f",
    RootMotionData: 303, "303": "RootMotionData",
    Collision2D: 304, "304": "Collision2D",
    AudioMixerLiveUpdateFloat: 305, "305": "AudioMixerLiveUpdateFloat",
    AudioMixerLiveUpdateBool: 306, "306": "AudioMixerLiveUpdateBool",
    Polygon2D: 307, "307": "Polygon2D",
    Void: 308, "308": "Void",
    TilemapCollider2D: 309, "309": "TilemapCollider2D",
    AssetImporterLog: 310, "310": "AssetImporterLog",
    VFXRenderer: 311, "311": "VFXRenderer",
    SerializableManagedRefTestClass: 312, "312": "SerializableManagedRefTestClass",
    Grid: 313, "313": "Grid",
    Preset: 314, "314": "Preset",
    EmptyObject: 315, "315": "EmptyObject",
    IConstraint: 316, "316": "IConstraint",
    TestObjectWithSpecialLayoutOne: 317, "317": "TestObjectWithSpecialLayoutOne",
    AssemblyDefinitionReferenceImporter: 318, "318": "AssemblyDefinitionReferenceImporter",
    SiblingDerived: 319, "319": "SiblingDerived",
    TestObjectWithSerializedMapStringNonAlignedStruct: 320, "320": "TestObjectWithSerializedMapStringNonAlignedStruct",
    SubDerived: 321, "321": "SubDerived",
    AssetImportInProgressProxy: 322, "322": "AssetImportInProgressProxy",
    EditorProjectAccess: 323, "323": "EditorProjectAccess",
    PrefabImporter: 324, "324": "PrefabImporter",
    TestObjectWithSerializedArray: 325, "325": "TestObjectWithSerializedArray",
    TestObjectWithSerializedAnimationCurve: 326, "326": "TestObjectWithSerializedAnimationCurve",
    TilemapRenderer: 327, "327": "TilemapRenderer",
    SpriteAtlasDatabase: 328, "328": "SpriteAtlasDatabase",
    CachedSpriteAtlasRuntimeData: 329, "329": "CachedSpriteAtlasRuntimeData",
    RendererFake: 330, "330": "RendererFake",
    AssemblyDefinitionReferenceAsset: 331, "331": "AssemblyDefinitionReferenceAsset",
    BuiltAssetBundleInfoSet: 332, "332": "BuiltAssetBundleInfoSet",
    SpriteAtlas: 333, "333": "SpriteAtlas",
    LightingSettings: 334, "334": "LightingSettings",
    PlatformModuleSetup: 335, "335": "PlatformModuleSetup",
    AimConstraint: 336, "336": "AimConstraint",
    VFXManager: 337, "337": "VFXManager",
    VisualEffectSubgraph: 338, "338": "VisualEffectSubgraph",
    VisualEffectSubgraphOperator: 339, "339": "VisualEffectSubgraphOperator",
    VisualEffectSubgraphBlock: 340, "340": "VisualEffectSubgraphBlock",
    Prefab: 341, "341": "Prefab",
    LocalizationImporter: 342, "342": "LocalizationImporter",
    Derived: 343, "343": "Derived",
    PropertyModificationsTargetTestObject: 344, "344": "PropertyModificationsTargetTestObject",
    ReferencesArtifactGenerator: 345, "345": "ReferencesArtifactGenerator",
    AssemblyDefinitionAsset: 346, "346": "AssemblyDefinitionAsset",
    SceneVisibilityState: 347, "347": "SceneVisibilityState",
    LookAtConstraint: 348, "348": "LookAtConstraint",
    MultiArtifactTestImporter: 349, "349": "MultiArtifactTestImporter",
    GameObjectRecorder: 350, "350": "GameObjectRecorder",
    LightingDataAssetParent: 351, "351": "LightingDataAssetParent",
    PresetManager: 352, "352": "PresetManager",
    TestObjectWithSpecialLayoutTwo: 353, "353": "TestObjectWithSpecialLayoutTwo",
    StreamingManager: 354, "354": "StreamingManager",
    LowerResBlitTexture: 355, "355": "LowerResBlitTexture",
    StreamingController: 356, "356": "StreamingController",
    TestObjectVectorPairStringBool: 357, "357": "TestObjectVectorPairStringBool",
    GridLayout: 358, "358": "GridLayout",
    AssemblyDefinitionImporter: 359, "359": "AssemblyDefinitionImporter",
    ParentConstraint: 360, "360": "ParentConstraint",
    FakeComponent: 361, "361": "FakeComponent",
    PositionConstraint: 362, "362": "PositionConstraint",
    RotationConstraint: 363, "363": "RotationConstraint",
    ScaleConstraint: 364, "364": "ScaleConstraint",
    Tilemap: 365, "365": "Tilemap",
    PackageManifest: 366, "366": "PackageManifest",
    PackageManifestImporter: 367, "367": "PackageManifestImporter",
    TerrainLayer: 368, "368": "TerrainLayer",
    SpriteShapeRenderer: 369, "369": "SpriteShapeRenderer",
    NativeObjectType: 370, "370": "NativeObjectType",
    TestObjectWithSerializedMapStringBool: 371, "371": "TestObjectWithSerializedMapStringBool",
    SerializableManagedHost: 372, "372": "SerializableManagedHost",
    VisualEffectAsset: 373, "373": "VisualEffectAsset",
    VisualEffectImporter: 374, "374": "VisualEffectImporter",
    VisualEffectResource: 375, "375": "VisualEffectResource",
    VisualEffectObject: 376, "376": "VisualEffectObject",
    VisualEffect: 377, "377": "VisualEffect",
    LocalizationAsset: 378, "378": "LocalizationAsset",
    ScriptedImporter: 379, "379": "ScriptedImporter",
});
/**
 * @enum {0 | 1}
 */
export const UnityIndexFormat = Object.freeze({
    UInt16: 0, "0": "UInt16",
    UInt32: 1, "1": "UInt32",
});
/**
 * @enum {0 | 1 | 2 | 3}
 */
export const UnityMeshCompression = Object.freeze({
    Off: 0, "0": "Off",
    Low: 1, "1": "Low",
    Medium: 2, "2": "Medium",
    High: 3, "3": "High",
});
/**
 * @enum {0 | 1}
 */
export const UnityTextureColorSpace = Object.freeze({
    Linear: 0, "0": "Linear",
    SRGB: 1, "1": "SRGB",
});
/**
 * @enum {0 | 1 | 2}
 */
export const UnityTextureFilterMode = Object.freeze({
    Nearest: 0, "0": "Nearest",
    Bilinear: 1, "1": "Bilinear",
    Trilinear: 2, "2": "Trilinear",
});
/**
 * @enum {1 | 2 | 3 | 4 | 5 | 7 | 9 | 10 | 12 | 13 | 15 | 16 | 17 | 18 | 19 | 20 | 22 | 26 | 27 | 24 | 25 | 28 | 29 | 34 | 41 | 42 | 43 | 44 | 45 | 46 | 47 | 48 | 49 | 50 | 51 | 52 | 53 | 62 | 63 | 64 | 65 | 66 | 67 | 68 | 69 | 70 | 71 | 72 | 73 | 74 | 75 | 76 | 77 | 78 | 79 | 80 | 81 | 82}
 */
export const UnityTextureFormat = Object.freeze({
    Alpha8: 1, "1": "Alpha8",
    ARGB16: 2, "2": "ARGB16",
    RGB24: 3, "3": "RGB24",
    RGBA32: 4, "4": "RGBA32",
    ARGB32: 5, "5": "ARGB32",
    RGB16: 7, "7": "RGB16",
    R16: 9, "9": "R16",
    DXT1: 10, "10": "DXT1",
    DXT5: 12, "12": "DXT5",
    RGBA16: 13, "13": "RGBA16",
    RHalf: 15, "15": "RHalf",
    RGHalf: 16, "16": "RGHalf",
    RGBAHalf: 17, "17": "RGBAHalf",
    RFloat: 18, "18": "RFloat",
    RGFloat: 19, "19": "RGFloat",
    RGBAFloat: 20, "20": "RGBAFloat",
    RGB9E5: 22, "22": "RGB9E5",
    BC4: 26, "26": "BC4",
    BC5: 27, "27": "BC5",
    BC6H: 24, "24": "BC6H",
    BC7: 25, "25": "BC7",
    DXT1Crunched: 28, "28": "DXT1Crunched",
    DXT5Crunched: 29, "29": "DXT5Crunched",
    EtcRGB4: 34, "34": "EtcRGB4",
    EacR: 41, "41": "EacR",
    EacRSigned: 42, "42": "EacRSigned",
    EacRG: 43, "43": "EacRG",
    EacRGSigned: 44, "44": "EacRGSigned",
    Etc2RGB4: 45, "45": "Etc2RGB4",
    Etc2RGB4PunchthroughAlpha: 46, "46": "Etc2RGB4PunchthroughAlpha",
    Etc2RGBA8: 47, "47": "Etc2RGBA8",
    Astc4x4: 48, "48": "Astc4x4",
    Astc5x5: 49, "49": "Astc5x5",
    Astc6x6: 50, "50": "Astc6x6",
    Astc8x8: 51, "51": "Astc8x8",
    Astc10x10: 52, "52": "Astc10x10",
    Astc12x12: 53, "53": "Astc12x12",
    RG16: 62, "62": "RG16",
    R8: 63, "63": "R8",
    EtcRGB4Crunched: 64, "64": "EtcRGB4Crunched",
    Etc2RGBA8Crunched: 65, "65": "Etc2RGBA8Crunched",
    AstcHdr4x4: 66, "66": "AstcHdr4x4",
    AstcHdr5x5: 67, "67": "AstcHdr5x5",
    AstcHdr6x6: 68, "68": "AstcHdr6x6",
    AstcHdr8x8: 69, "69": "AstcHdr8x8",
    AstcHdr10x10: 70, "70": "AstcHdr10x10",
    AstcHdr12x12: 71, "71": "AstcHdr12x12",
    RG32: 72, "72": "RG32",
    RGB48: 73, "73": "RGB48",
    RGBA64: 74, "74": "RGBA64",
    R8Signed: 75, "75": "R8Signed",
    RG16Signed: 76, "76": "RG16Signed",
    RGB24Signed: 77, "77": "RGB24Signed",
    RGBA32Signed: 78, "78": "RGBA32Signed",
    R16Signed: 79, "79": "R16Signed",
    RG32Signed: 80, "80": "RG32Signed",
    RGB48Signed: 81, "81": "RGB48Signed",
    RGBA64Signed: 82, "82": "RGBA64Signed",
});
/**
 * @enum {0 | 1 | 2 | 3}
 */
export const UnityTextureWrapMode = Object.freeze({
    Repeat: 0, "0": "Repeat",
    Clamp: 1, "1": "Clamp",
    Mirror: 2, "2": "Mirror",
    MirrorOnce: 3, "3": "MirrorOnce",
});
/**
 * @enum {0 | 1 | 2}
 */
export const UnityVersion = Object.freeze({
    V2019_4_39f1: 0, "0": "V2019_4_39f1",
    V2020_3_16f1: 1, "1": "V2020_3_16f1",
    V2021_3_27f1: 2, "2": "V2021_3_27f1",
});
/**
 * @enum {0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11}
 */
export const UnityVertexFormat = Object.freeze({
    Float: 0, "0": "Float",
    Float16: 1, "1": "Float16",
    UNorm8: 2, "2": "UNorm8",
    SNorm8: 3, "3": "SNorm8",
    UNorm16: 4, "4": "UNorm16",
    SNorm16: 5, "5": "SNorm16",
    UInt8: 6, "6": "UInt8",
    SInt8: 7, "7": "SInt8",
    UInt16: 8, "8": "UInt16",
    SInt16: 9, "9": "SInt16",
    UInt32: 10, "10": "UInt32",
    SInt32: 11, "11": "SInt32",
});
/**
 * @enum {0 | 1 | 2}
 */
export const WowColorEncoding = Object.freeze({
    Uncompressed: 0, "0": "Uncompressed",
    Dxtc: 1, "1": "Dxtc",
    A8R8G8B8: 2, "2": "A8R8G8B8",
});
/**
 * @enum {0 | 1 | 2 | 3 | 4 | 5 | 6 | 7}
 */
export const WowM2BlendingMode = Object.freeze({
    Opaque: 0, "0": "Opaque",
    AlphaKey: 1, "1": "AlphaKey",
    Alpha: 2, "2": "Alpha",
    NoAlphaAdd: 3, "3": "NoAlphaAdd",
    Add: 4, "4": "Add",
    Mod: 5, "5": "Mod",
    Mod2x: 6, "6": "Mod2x",
    BlendAdd: 7, "7": "BlendAdd",
});
/**
 * @enum {0 | 1 | 2 | 3 | 4}
 */
export const WowM2ParticleShaderType = Object.freeze({
    Mod: 0, "0": "Mod",
    TwoColorTexThreeAlphaTex: 1, "1": "TwoColorTexThreeAlphaTex",
    ThreeColorTexThreeAlphaTex: 2, "2": "ThreeColorTexThreeAlphaTex",
    ThreeColorTexThreeAlphaTexUV: 3, "3": "ThreeColorTexThreeAlphaTexUV",
    Refraction: 4, "4": "Refraction",
});
/**
 * @enum {0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10}
 */
export const WowPixelFormat = Object.freeze({
    Dxt1: 0, "0": "Dxt1",
    Dxt3: 1, "1": "Dxt3",
    Argb8888: 2, "2": "Argb8888",
    Argb1555: 3, "3": "Argb1555",
    Argb4444: 4, "4": "Argb4444",
    Rgb565: 5, "5": "Rgb565",
    A8: 6, "6": "A8",
    Dxt5: 7, "7": "Dxt5",
    Unspecified: 8, "8": "Unspecified",
    Argb2565: 9, "9": "Argb2565",
    Pc511: 10, "10": "Pc511",
});
/**
 * @enum {0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19 | 20 | 22 | 23 | 24 | 25 | 26 | 27 | 28 | 29 | 30 | 31 | 32 | 33 | 34 | 35 | 36}
 */
export const WowPixelShader = Object.freeze({
    CombinersOpaque: 0, "0": "CombinersOpaque",
    CombinersMod: 1, "1": "CombinersMod",
    CombinersOpaqueMod: 2, "2": "CombinersOpaqueMod",
    CombinersOpaqueMod2x: 3, "3": "CombinersOpaqueMod2x",
    CombinersOpaqueMod2xNA: 4, "4": "CombinersOpaqueMod2xNA",
    CombinersOpaqueOpaque: 5, "5": "CombinersOpaqueOpaque",
    CombinersModMod: 6, "6": "CombinersModMod",
    CombinersModMod2x: 7, "7": "CombinersModMod2x",
    CombinersModAdd: 8, "8": "CombinersModAdd",
    CombinersModMod2xNA: 9, "9": "CombinersModMod2xNA",
    CombinersModAddNA: 10, "10": "CombinersModAddNA",
    CombinersModOpaque: 11, "11": "CombinersModOpaque",
    CombinersOpaqueMod2xNAAlpha: 12, "12": "CombinersOpaqueMod2xNAAlpha",
    CombinersOpaqueAddAlpha: 13, "13": "CombinersOpaqueAddAlpha",
    CombinersOpaqueAddAlphaAlpha: 14, "14": "CombinersOpaqueAddAlphaAlpha",
    CombinersOpaqueMod2xNAAlphaAdd: 15, "15": "CombinersOpaqueMod2xNAAlphaAdd",
    CombinersModAddAlpha: 16, "16": "CombinersModAddAlpha",
    CombinersModAddAlphaAlpha: 17, "17": "CombinersModAddAlphaAlpha",
    CombinersOpaqueAlphaAlpha: 18, "18": "CombinersOpaqueAlphaAlpha",
    CombinersOpaqueMod2xNAAlpha3s: 19, "19": "CombinersOpaqueMod2xNAAlpha3s",
    CombinersOpaqueAddAlphaWgt: 20, "20": "CombinersOpaqueAddAlphaWgt",
    CombinersOpaqueModNAAlpha: 22, "22": "CombinersOpaqueModNAAlpha",
    CombinersModAddAlphaWgt: 23, "23": "CombinersModAddAlphaWgt",
    CombinersOpaqueModAddWgt: 24, "24": "CombinersOpaqueModAddWgt",
    CombinersOpaqueMod2xNAAlphaUnshAlpha: 25, "25": "CombinersOpaqueMod2xNAAlphaUnshAlpha",
    CombinersModDualCrossfade: 26, "26": "CombinersModDualCrossfade",
    CombinersOpaqueMod2xNAAlphaAlpha: 27, "27": "CombinersOpaqueMod2xNAAlphaAlpha",
    CombinersModMaskedDualCrossfade: 28, "28": "CombinersModMaskedDualCrossfade",
    CombinersOpaqueAlpha: 29, "29": "CombinersOpaqueAlpha",
    Guild: 30, "30": "Guild",
    GuildNoBorder: 31, "31": "GuildNoBorder",
    GuildOpaque: 32, "32": "GuildOpaque",
    CombinersModDepth: 33, "33": "CombinersModDepth",
    Illum: 34, "34": "Illum",
    CombinersModModModConst: 35, "35": "CombinersModModModConst",
    NewUnkCombiner: 36, "36": "NewUnkCombiner",
});
/**
 * @enum {0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18}
 */
export const WowVertexShader = Object.freeze({
    DiffuseT1: 0, "0": "DiffuseT1",
    DiffuseEnv: 1, "1": "DiffuseEnv",
    DiffuseT1T2: 2, "2": "DiffuseT1T2",
    DiffuseT1Env: 3, "3": "DiffuseT1Env",
    DiffuseEnvT1: 4, "4": "DiffuseEnvT1",
    DiffuseEnvEnv: 5, "5": "DiffuseEnvEnv",
    DiffuseT1EnvT1: 6, "6": "DiffuseT1EnvT1",
    DiffuseT1T1: 7, "7": "DiffuseT1T1",
    DiffuseT1T1T1: 8, "8": "DiffuseT1T1T1",
    DiffuseEdgeFadeT1: 9, "9": "DiffuseEdgeFadeT1",
    DiffuseT2: 10, "10": "DiffuseT2",
    DiffuseT1EnvT2: 11, "11": "DiffuseT1EnvT2",
    DiffuseEdgeFadeT1T2: 12, "12": "DiffuseEdgeFadeT1T2",
    DiffuseEdgeFadeEnv: 13, "13": "DiffuseEdgeFadeEnv",
    DiffuseT1T2T1: 14, "14": "DiffuseT1T2T1",
    DiffuseT1T2T3: 15, "15": "DiffuseT1T2T3",
    ColorT1T2T3: 16, "16": "ColorT1T2T3",
    BWDiffuseT1: 17, "17": "BWDiffuseT1",
    BWDiffuseT1T2: 18, "18": "BWDiffuseT1T2",
});
/**
 * @enum {0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19 | 20 | 21}
 */
export const WowWmoMaterialPixelShader = Object.freeze({
    Diffuse: 0, "0": "Diffuse",
    Specular: 1, "1": "Specular",
    Metal: 2, "2": "Metal",
    Env: 3, "3": "Env",
    Opaque: 4, "4": "Opaque",
    EnvMetal: 5, "5": "EnvMetal",
    TwoLayerDiffuse: 6, "6": "TwoLayerDiffuse",
    TwoLayerEnvMetal: 7, "7": "TwoLayerEnvMetal",
    TwoLayerTerrain: 8, "8": "TwoLayerTerrain",
    DiffuseEmissive: 9, "9": "DiffuseEmissive",
    MaskedEnvMetal: 10, "10": "MaskedEnvMetal",
    EnvMetalEmissive: 11, "11": "EnvMetalEmissive",
    TwoLayerDiffuseOpaque: 12, "12": "TwoLayerDiffuseOpaque",
    TwoLayerDiffuseEmissive: 13, "13": "TwoLayerDiffuseEmissive",
    AdditiveMaskedEnvMetal: 14, "14": "AdditiveMaskedEnvMetal",
    TwoLayerDiffuseMod2x: 15, "15": "TwoLayerDiffuseMod2x",
    TwoLayerDiffuseMod2xNA: 16, "16": "TwoLayerDiffuseMod2xNA",
    TwoLayerDiffuseAlpha: 17, "17": "TwoLayerDiffuseAlpha",
    Lod: 18, "18": "Lod",
    Parallax: 19, "19": "Parallax",
    UnkShader: 20, "20": "UnkShader",
    None: 21, "21": "None",
});
/**
 * @enum {0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9}
 */
export const WowWmoMaterialVertexShader = Object.freeze({
    DiffuseT1: 0, "0": "DiffuseT1",
    DiffuseT1Refl: 1, "1": "DiffuseT1Refl",
    DiffuseT1EnvT2: 2, "2": "DiffuseT1EnvT2",
    SpecularT1: 3, "3": "SpecularT1",
    DiffuseComp: 4, "4": "DiffuseComp",
    DiffuseCompRefl: 5, "5": "DiffuseCompRefl",
    DiffuseCompTerrain: 6, "6": "DiffuseCompTerrain",
    DiffuseCompAlpha: 7, "7": "DiffuseCompAlpha",
    Parallax: 8, "8": "Parallax",
    None: 9, "9": "None",
});

const BlpHeaderFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_blpheader_free(ptr >>> 0, 1));

export class BlpHeader {

    static __wrap(ptr) {
        ptr = ptr >>> 0;
        const obj = Object.create(BlpHeader.prototype);
        obj.__wbg_ptr = ptr;
        BlpHeaderFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }

    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        BlpHeaderFinalization.unregister(this);
        return ptr;
    }

    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_blpheader_free(ptr, 0);
    }
    /**
     * @returns {WowColorEncoding}
     */
    get color_encoding() {
        const ret = wasm.__wbg_get_blpheader_color_encoding(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {WowColorEncoding} arg0
     */
    set color_encoding(arg0) {
        wasm.__wbg_set_blpheader_color_encoding(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get alpha_bit_depth() {
        const ret = wasm.__wbg_get_blpheader_alpha_bit_depth(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set alpha_bit_depth(arg0) {
        wasm.__wbg_set_blpheader_alpha_bit_depth(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {WowPixelFormat}
     */
    get preferred_format() {
        const ret = wasm.__wbg_get_blpheader_preferred_format(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {WowPixelFormat} arg0
     */
    set preferred_format(arg0) {
        wasm.__wbg_set_blpheader_preferred_format(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get has_mips() {
        const ret = wasm.__wbg_get_blpheader_has_mips(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set has_mips(arg0) {
        wasm.__wbg_set_blpheader_has_mips(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get width() {
        const ret = wasm.__wbg_get_blpheader_width(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @param {number} arg0
     */
    set width(arg0) {
        wasm.__wbg_set_blpheader_width(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get height() {
        const ret = wasm.__wbg_get_blpheader_height(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @param {number} arg0
     */
    set height(arg0) {
        wasm.__wbg_set_blpheader_height(this.__wbg_ptr, arg0);
    }
}

const CTFileLocFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_ctfileloc_free(ptr >>> 0, 1));

export class CTFileLoc {

    static __wrap(ptr) {
        ptr = ptr >>> 0;
        const obj = Object.create(CTFileLoc.prototype);
        obj.__wbg_ptr = ptr;
        CTFileLocFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }

    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        CTFileLocFinalization.unregister(this);
        return ptr;
    }

    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_ctfileloc_free(ptr, 0);
    }
    /**
     * @returns {number}
     */
    get file_id() {
        const ret = wasm.__wbg_get_ctfileloc_file_id(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @param {number} arg0
     */
    set file_id(arg0) {
        wasm.__wbg_set_ctfileloc_file_id(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get offset() {
        const ret = wasm.__wbg_get_ctfileloc_offset(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @param {number} arg0
     */
    set offset(arg0) {
        wasm.__wbg_set_ctfileloc_offset(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get length() {
        const ret = wasm.__wbg_get_ctfileloc_length(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @param {number} arg0
     */
    set length(arg0) {
        wasm.__wbg_set_ctfileloc_length(this.__wbg_ptr, arg0);
    }
}

const CTFileStoreFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_ctfilestore_free(ptr >>> 0, 1));

export class CTFileStore {

    static __wrap(ptr) {
        ptr = ptr >>> 0;
        const obj = Object.create(CTFileStore.prototype);
        obj.__wbg_ptr = ptr;
        CTFileStoreFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }

    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        CTFileStoreFinalization.unregister(this);
        return ptr;
    }

    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_ctfilestore_free(ptr, 0);
    }
    /**
     * @param {string} name
     * @param {Uint8Array} data
     */
    append_file(name, data) {
        const ptr0 = passStringToWasm0(name, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ptr1 = passArray8ToWasm0(data, wasm.__wbindgen_malloc);
        const len1 = WASM_VECTOR_LEN;
        const ret = wasm.ctfilestore_append_file(this.__wbg_ptr, ptr0, len0, ptr1, len1);
        if (ret[1]) {
            throw takeFromExternrefTable0(ret[0]);
        }
    }
    /**
     * @param {string} name
     * @returns {CTTexture | undefined}
     */
    get_texture(name) {
        const ptr0 = passStringToWasm0(name, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.ctfilestore_get_texture(this.__wbg_ptr, ptr0, len0);
        return ret === 0 ? undefined : CTTexture.__wrap(ret);
    }
    /**
     * @returns {string[]}
     */
    list_shapes() {
        const ret = wasm.ctfilestore_list_shapes(this.__wbg_ptr);
        var v1 = getArrayJsValueFromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        return v1;
    }
    /**
     * @returns {string[]}
     */
    list_textures() {
        const ret = wasm.ctfilestore_list_textures(this.__wbg_ptr);
        var v1 = getArrayJsValueFromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        return v1;
    }
    /**
     * @param {string} name
     * @param {Uint8Array} data
     */
    append_archive(name, data) {
        const ptr0 = passStringToWasm0(name, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ptr1 = passArray8ToWasm0(data, wasm.__wbindgen_malloc);
        const len1 = WASM_VECTOR_LEN;
        const ret = wasm.ctfilestore_append_archive(this.__wbg_ptr, ptr0, len0, ptr1, len1);
        if (ret[1]) {
            throw takeFromExternrefTable0(ret[0]);
        }
    }
    /**
     * @returns {CTFileStore}
     */
    static new() {
        const ret = wasm.ctfilestore_new();
        return CTFileStore.__wrap(ret);
    }
    /**
     * @param {string} name
     * @returns {CTShape | undefined}
     */
    get_shape(name) {
        const ptr0 = passStringToWasm0(name, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.ctfilestore_get_shape(this.__wbg_ptr, ptr0, len0);
        return ret === 0 ? undefined : CTShape.__wrap(ret);
    }
}

const CTShapeFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_ctshape_free(ptr >>> 0, 1));

export class CTShape {

    static __wrap(ptr) {
        ptr = ptr >>> 0;
        const obj = Object.create(CTShape.prototype);
        obj.__wbg_ptr = ptr;
        CTShapeFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }

    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        CTShapeFinalization.unregister(this);
        return ptr;
    }

    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_ctshape_free(ptr, 0);
    }
    /**
     * @returns {number}
     */
    get file_id() {
        const ret = wasm.__wbg_get_ctshape_file_id(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @param {number} arg0
     */
    set file_id(arg0) {
        wasm.__wbg_set_ctshape_file_id(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get offset() {
        const ret = wasm.__wbg_get_ctshape_offset(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @param {number} arg0
     */
    set offset(arg0) {
        wasm.__wbg_set_ctshape_offset(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get length() {
        const ret = wasm.__wbg_get_ctshape_length(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @param {number} arg0
     */
    set length(arg0) {
        wasm.__wbg_set_ctshape_length(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {string[]}
     */
    get textures() {
        const ret = wasm.__wbg_get_ctshape_textures(this.__wbg_ptr);
        var v1 = getArrayJsValueFromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        return v1;
    }
    /**
     * @param {string[]} arg0
     */
    set textures(arg0) {
        const ptr0 = passArrayJsValueToWasm0(arg0, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.__wbg_set_ctshape_textures(this.__wbg_ptr, ptr0, len0);
    }
    /**
     * @returns {CTFileLoc}
     */
    header_loc() {
        const ret = wasm.ctshape_header_loc(this.__wbg_ptr);
        return CTFileLoc.__wrap(ret);
    }
    /**
     * @returns {CTFileLoc | undefined}
     */
    draw_list_loc() {
        const ret = wasm.ctshape_draw_list_loc(this.__wbg_ptr);
        return ret === 0 ? undefined : CTFileLoc.__wrap(ret);
    }
    /**
     * @returns {number}
     */
    num_unk_draws() {
        const ret = wasm.ctshape_num_unk_draws(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @returns {Float32Array}
     */
    pos_and_scale() {
        const ret = wasm.ctshape_pos_and_scale(this.__wbg_ptr);
        var v1 = getArrayF32FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        return v1;
    }
    /**
     * @returns {number}
     */
    bounding_radius() {
        const ret = wasm.ctshape_bounding_radius(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {Uint8Array} data
     * @returns {CTShapeDrawInfo[]}
     */
    parse_draw_data(data) {
        const ptr0 = passArray8ToWasm0(data, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.ctshape_parse_draw_data(this.__wbg_ptr, ptr0, len0);
        if (ret[3]) {
            throw takeFromExternrefTable0(ret[2]);
        }
        var v2 = getArrayJsValueFromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        return v2;
    }
    /**
     * @returns {CTFileLoc | undefined}
     */
    display_list_loc() {
        const ret = wasm.ctshape_display_list_loc(this.__wbg_ptr);
        return ret === 0 ? undefined : CTFileLoc.__wrap(ret);
    }
    /**
     * @returns {number}
     */
    num_opaque_draws() {
        const ret = wasm.ctshape_num_opaque_draws(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @returns {number}
     */
    display_list_offs() {
        const ret = wasm.ctshape_display_list_offs(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @returns {number}
     */
    default_material_id() {
        const ret = wasm.ctshape_default_material_id(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @returns {number}
     */
    num_transparent_draws() {
        const ret = wasm.ctshape_num_transparent_draws(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @param {number} n
     * @returns {CTFileLoc | undefined}
     */
    clr_loc(n) {
        const ret = wasm.ctshape_clr_loc(this.__wbg_ptr, n);
        return ret === 0 ? undefined : CTFileLoc.__wrap(ret);
    }
    /**
     * @returns {CTFileLoc | undefined}
     */
    nrm_loc() {
        const ret = wasm.ctshape_nrm_loc(this.__wbg_ptr);
        return ret === 0 ? undefined : CTFileLoc.__wrap(ret);
    }
    /**
     * @returns {CTFileLoc}
     */
    pos_loc() {
        const ret = wasm.ctshape_pos_loc(this.__wbg_ptr);
        return CTFileLoc.__wrap(ret);
    }
    /**
     * @param {number} n
     * @returns {CTFileLoc | undefined}
     */
    tex_loc(n) {
        const ret = wasm.ctshape_tex_loc(this.__wbg_ptr, n);
        return ret === 0 ? undefined : CTFileLoc.__wrap(ret);
    }
    /**
     * @returns {Uint32Array}
     */
    dbg_offs() {
        const ret = wasm.ctshape_dbg_offs(this.__wbg_ptr);
        var v1 = getArrayU32FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        return v1;
    }
}

const CTShapeDrawInfoFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_ctshapedrawinfo_free(ptr >>> 0, 1));

export class CTShapeDrawInfo {

    static __wrap(ptr) {
        ptr = ptr >>> 0;
        const obj = Object.create(CTShapeDrawInfo.prototype);
        obj.__wbg_ptr = ptr;
        CTShapeDrawInfoFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }

    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        CTShapeDrawInfoFinalization.unregister(this);
        return ptr;
    }

    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_ctshapedrawinfo_free(ptr, 0);
    }
    /**
     * @returns {number}
     */
    get display_list_addr() {
        const ret = wasm.__wbg_get_ctshapedrawinfo_display_list_addr(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @param {number} arg0
     */
    set display_list_addr(arg0) {
        wasm.__wbg_set_ctshapedrawinfo_display_list_addr(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get display_list_size() {
        const ret = wasm.__wbg_get_ctshapedrawinfo_display_list_size(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @param {number} arg0
     */
    set display_list_size(arg0) {
        wasm.__wbg_set_ctshapedrawinfo_display_list_size(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get texture_index() {
        const ret = wasm.__wbg_get_ctshapedrawinfo_texture_index(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @param {number} arg0
     */
    set texture_index(arg0) {
        wasm.__wbg_set_ctshapedrawinfo_texture_index(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get unk_0x0c() {
        const ret = wasm.__wbg_get_ctshapedrawinfo_unk_0x0c(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @param {number} arg0
     */
    set unk_0x0c(arg0) {
        wasm.__wbg_set_ctshapedrawinfo_unk_0x0c(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get unk_0x10() {
        const ret = wasm.__wbg_get_ctshapedrawinfo_unk_0x10(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @param {number} arg0
     */
    set unk_0x10(arg0) {
        wasm.__wbg_set_ctshapedrawinfo_unk_0x10(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get unk_0x14() {
        const ret = wasm.__wbg_get_ctshapedrawinfo_unk_0x14(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @param {number} arg0
     */
    set unk_0x14(arg0) {
        wasm.__wbg_set_ctshapedrawinfo_unk_0x14(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get material_id() {
        const ret = wasm.__wbg_get_ctshapedrawinfo_material_id(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @param {number} arg0
     */
    set material_id(arg0) {
        wasm.__wbg_set_ctshapedrawinfo_material_id(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get unk_0x1c() {
        const ret = wasm.__wbg_get_ctshapedrawinfo_unk_0x1c(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @param {number} arg0
     */
    set unk_0x1c(arg0) {
        wasm.__wbg_set_ctshapedrawinfo_unk_0x1c(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get unk_r() {
        const ret = wasm.__wbg_get_ctshapedrawinfo_unk_r(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set unk_r(arg0) {
        wasm.__wbg_set_ctshapedrawinfo_unk_r(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get unk_g() {
        const ret = wasm.__wbg_get_ctshapedrawinfo_unk_g(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set unk_g(arg0) {
        wasm.__wbg_set_ctshapedrawinfo_unk_g(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get unk_b() {
        const ret = wasm.__wbg_get_ctshapedrawinfo_unk_b(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set unk_b(arg0) {
        wasm.__wbg_set_ctshapedrawinfo_unk_b(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get unk_a() {
        const ret = wasm.__wbg_get_ctshapedrawinfo_unk_a(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set unk_a(arg0) {
        wasm.__wbg_set_ctshapedrawinfo_unk_a(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {CTShapeDrawType}
     */
    get draw_type() {
        const ret = wasm.__wbg_get_ctshapedrawinfo_draw_type(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {CTShapeDrawType} arg0
     */
    set draw_type(arg0) {
        wasm.__wbg_set_ctshapedrawinfo_draw_type(this.__wbg_ptr, arg0);
    }
}

const CTTextureFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_cttexture_free(ptr >>> 0, 1));

export class CTTexture {

    static __wrap(ptr) {
        ptr = ptr >>> 0;
        const obj = Object.create(CTTexture.prototype);
        obj.__wbg_ptr = ptr;
        CTTextureFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }

    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        CTTextureFinalization.unregister(this);
        return ptr;
    }

    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_cttexture_free(ptr, 0);
    }
    /**
     * @returns {number}
     */
    get file_id() {
        const ret = wasm.__wbg_get_cttexture_file_id(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @param {number} arg0
     */
    set file_id(arg0) {
        wasm.__wbg_set_cttexture_file_id(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get offset() {
        const ret = wasm.__wbg_get_cttexture_offset(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @param {number} arg0
     */
    set offset(arg0) {
        wasm.__wbg_set_cttexture_offset(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get length() {
        const ret = wasm.__wbg_get_cttexture_length(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @param {number} arg0
     */
    set length(arg0) {
        wasm.__wbg_set_cttexture_length(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {CTFileLoc}
     */
    header_loc() {
        const ret = wasm.cttexture_header_loc(this.__wbg_ptr);
        return CTFileLoc.__wrap(ret);
    }
    /**
     * @returns {number}
     */
    width() {
        const ret = wasm.cttexture_width(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @returns {number}
     */
    format() {
        const ret = wasm.cttexture_format(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @returns {number}
     */
    height() {
        const ret = wasm.cttexture_height(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @returns {CTFileLoc}
     */
    data_loc() {
        const ret = wasm.cttexture_data_loc(this.__wbg_ptr);
        return CTFileLoc.__wrap(ret);
    }
    /**
     * @returns {Uint32Array}
     */
    dbg_unks() {
        const ret = wasm.cttexture_dbg_unks(this.__wbg_ptr);
        var v1 = getArrayU32FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        return v1;
    }
    /**
     * @returns {number}
     */
    num_mips() {
        const ret = wasm.cttexture_num_mips(this.__wbg_ptr);
        return ret >>> 0;
    }
}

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

const CrunchTextureFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_crunchtexture_free(ptr >>> 0, 1));

export class CrunchTexture {

    static __wrap(ptr) {
        ptr = ptr >>> 0;
        const obj = Object.create(CrunchTexture.prototype);
        obj.__wbg_ptr = ptr;
        CrunchTextureFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }

    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        CrunchTextureFinalization.unregister(this);
        return ptr;
    }

    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_crunchtexture_free(ptr, 0);
    }
    /**
     * @param {Uint8Array} data
     * @param {number} level_index
     * @returns {Uint8Array}
     */
    decode_level(data, level_index) {
        const ptr0 = passArray8ToWasm0(data, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.crunchtexture_decode_level(this.__wbg_ptr, ptr0, len0, level_index);
        if (ret[3]) {
            throw takeFromExternrefTable0(ret[2]);
        }
        var v2 = getArrayU8FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 1, 1);
        return v2;
    }
    /**
     * @returns {number}
     */
    get_num_levels() {
        const ret = wasm.crunchtexture_get_num_levels(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @param {Uint8Array} data
     * @returns {CrunchTexture}
     */
    static new(data) {
        const ptr0 = passArray8ToWasm0(data, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.crunchtexture_new(ptr0, len0);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return CrunchTexture.__wrap(ret[0]);
    }
}

const HaloBSPFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_halobsp_free(ptr >>> 0, 1));

export class HaloBSP {

    static __wrap(ptr) {
        ptr = ptr >>> 0;
        const obj = Object.create(HaloBSP.prototype);
        obj.__wbg_ptr = ptr;
        HaloBSPFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }

    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        HaloBSPFinalization.unregister(this);
        return ptr;
    }

    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_halobsp_free(ptr, 0);
    }
    /**
     * @returns {HaloTagDependency}
     */
    get lightmaps_bitmap() {
        const ret = wasm.__wbg_get_halobsp_lightmaps_bitmap(this.__wbg_ptr);
        return HaloTagDependency.__wrap(ret);
    }
    /**
     * @param {HaloTagDependency} arg0
     */
    set lightmaps_bitmap(arg0) {
        _assertClass(arg0, HaloTagDependency);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_halobsp_lightmaps_bitmap(this.__wbg_ptr, ptr0);
    }
    /**
     * @returns {HaloColorRGB}
     */
    get default_ambient_color() {
        const ret = wasm.__wbg_get_halobsp_default_ambient_color(this.__wbg_ptr);
        return HaloColorRGB.__wrap(ret);
    }
    /**
     * @param {HaloColorRGB} arg0
     */
    set default_ambient_color(arg0) {
        _assertClass(arg0, HaloColorRGB);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_halobsp_default_ambient_color(this.__wbg_ptr, ptr0);
    }
    /**
     * @returns {HaloColorRGB}
     */
    get default_distant_light0_color() {
        const ret = wasm.__wbg_get_halobsp_default_distant_light0_color(this.__wbg_ptr);
        return HaloColorRGB.__wrap(ret);
    }
    /**
     * @param {HaloColorRGB} arg0
     */
    set default_distant_light0_color(arg0) {
        _assertClass(arg0, HaloColorRGB);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_halobsp_default_distant_light0_color(this.__wbg_ptr, ptr0);
    }
    /**
     * @returns {HaloVector3D}
     */
    get default_distant_light0_direction() {
        const ret = wasm.__wbg_get_halobsp_default_distant_light0_direction(this.__wbg_ptr);
        return HaloVector3D.__wrap(ret);
    }
    /**
     * @param {HaloVector3D} arg0
     */
    set default_distant_light0_direction(arg0) {
        _assertClass(arg0, HaloVector3D);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_halobsp_default_distant_light0_direction(this.__wbg_ptr, ptr0);
    }
    /**
     * @returns {HaloColorRGB}
     */
    get default_distant_light1_color() {
        const ret = wasm.__wbg_get_halobsp_default_distant_light1_color(this.__wbg_ptr);
        return HaloColorRGB.__wrap(ret);
    }
    /**
     * @param {HaloColorRGB} arg0
     */
    set default_distant_light1_color(arg0) {
        _assertClass(arg0, HaloColorRGB);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_halobsp_default_distant_light1_color(this.__wbg_ptr, ptr0);
    }
    /**
     * @returns {HaloVector3D}
     */
    get default_distant_light1_direction() {
        const ret = wasm.__wbg_get_halobsp_default_distant_light1_direction(this.__wbg_ptr);
        return HaloVector3D.__wrap(ret);
    }
    /**
     * @param {HaloVector3D} arg0
     */
    set default_distant_light1_direction(arg0) {
        _assertClass(arg0, HaloVector3D);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_halobsp_default_distant_light1_direction(this.__wbg_ptr, ptr0);
    }
    /**
     * @returns {HaloColorARGB}
     */
    get default_reflection_tint() {
        const ret = wasm.__wbg_get_halobsp_default_reflection_tint(this.__wbg_ptr);
        return HaloColorARGB.__wrap(ret);
    }
    /**
     * @param {HaloColorARGB} arg0
     */
    set default_reflection_tint(arg0) {
        _assertClass(arg0, HaloColorARGB);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_halobsp_default_reflection_tint(this.__wbg_ptr, ptr0);
    }
    /**
     * @returns {HaloVector3D}
     */
    get default_shadow_vector() {
        const ret = wasm.__wbg_get_halobsp_default_shadow_vector(this.__wbg_ptr);
        return HaloVector3D.__wrap(ret);
    }
    /**
     * @param {HaloVector3D} arg0
     */
    set default_shadow_vector(arg0) {
        _assertClass(arg0, HaloVector3D);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_halobsp_default_shadow_vector(this.__wbg_ptr, ptr0);
    }
    /**
     * @returns {HaloColorRGB}
     */
    get default_shadow_color() {
        const ret = wasm.__wbg_get_halobsp_default_shadow_color(this.__wbg_ptr);
        return HaloColorRGB.__wrap(ret);
    }
    /**
     * @param {HaloColorRGB} arg0
     */
    set default_shadow_color(arg0) {
        _assertClass(arg0, HaloColorRGB);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_halobsp_default_shadow_color(this.__wbg_ptr, ptr0);
    }
}

const HaloBitmapFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_halobitmap_free(ptr >>> 0, 1));

export class HaloBitmap {

    static __wrap(ptr) {
        ptr = ptr >>> 0;
        const obj = Object.create(HaloBitmap.prototype);
        obj.__wbg_ptr = ptr;
        HaloBitmapFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }

    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        HaloBitmapFinalization.unregister(this);
        return ptr;
    }

    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_halobitmap_free(ptr, 0);
    }
    /**
     * @returns {HaloBitmapType}
     */
    get bitmap_type() {
        const ret = wasm.__wbg_get_halobitmap_bitmap_type(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {HaloBitmapType} arg0
     */
    set bitmap_type(arg0) {
        wasm.__wbg_set_halobitmap_bitmap_type(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {HaloBitmapEncodingFormat}
     */
    get encoding_format() {
        const ret = wasm.__wbg_get_halobitmap_encoding_format(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {HaloBitmapEncodingFormat} arg0
     */
    set encoding_format(arg0) {
        wasm.__wbg_set_halobitmap_encoding_format(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {HaloBitmapUsage}
     */
    get usage() {
        const ret = wasm.__wbg_get_halobitmap_usage(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {HaloBitmapUsage} arg0
     */
    set usage(arg0) {
        wasm.__wbg_set_halobitmap_usage(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get flags() {
        const ret = wasm.__wbg_get_halobitmap_flags(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set flags(arg0) {
        wasm.__wbg_set_halobitmap_flags(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get _detail_fade_factor() {
        const ret = wasm.__wbg_get_halobitmap__detail_fade_factor(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set _detail_fade_factor(arg0) {
        wasm.__wbg_set_halobitmap__detail_fade_factor(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get _sharpen_amount() {
        const ret = wasm.__wbg_get_halobitmap__sharpen_amount(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set _sharpen_amount(arg0) {
        wasm.__wbg_set_halobitmap__sharpen_amount(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get _bump_height() {
        const ret = wasm.__wbg_get_halobitmap__bump_height(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set _bump_height(arg0) {
        wasm.__wbg_set_halobitmap__bump_height(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get _color_plate_width() {
        const ret = wasm.__wbg_get_halobitmap__color_plate_width(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set _color_plate_width(arg0) {
        wasm.__wbg_set_halobitmap__color_plate_width(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get _color_plate_height() {
        const ret = wasm.__wbg_get_halobitmap__color_plate_height(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set _color_plate_height(arg0) {
        wasm.__wbg_set_halobitmap__color_plate_height(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get _blur_filter_size() {
        const ret = wasm.__wbg_get_halobitmap__blur_filter_size(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set _blur_filter_size(arg0) {
        wasm.__wbg_set_halobitmap__blur_filter_size(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get _alpha_bias() {
        const ret = wasm.__wbg_get_halobitmap__alpha_bias(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set _alpha_bias(arg0) {
        wasm.__wbg_set_halobitmap__alpha_bias(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get mipmap_count() {
        const ret = wasm.__wbg_get_halobitmap_mipmap_count(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set mipmap_count(arg0) {
        wasm.__wbg_set_halobitmap_mipmap_count(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {HaloBitmapSpriteUsage}
     */
    get sprite_usage() {
        const ret = wasm.__wbg_get_halobitmap_sprite_usage(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {HaloBitmapSpriteUsage} arg0
     */
    set sprite_usage(arg0) {
        wasm.__wbg_set_halobitmap_sprite_usage(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get sprite_spacing() {
        const ret = wasm.__wbg_get_halobitmap_sprite_spacing(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set sprite_spacing(arg0) {
        wasm.__wbg_set_halobitmap_sprite_spacing(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get_tag_id() {
        const ret = wasm.halobitmap_get_tag_id(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @param {number} index
     * @returns {HaloBitmapMetadata}
     */
    get_metadata_for_index(index) {
        const ret = wasm.halobitmap_get_metadata_for_index(this.__wbg_ptr, index);
        return HaloBitmapMetadata.__wrap(ret);
    }
}

const HaloBitmapMetadataFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_halobitmapmetadata_free(ptr >>> 0, 1));

export class HaloBitmapMetadata {

    static __wrap(ptr) {
        ptr = ptr >>> 0;
        const obj = Object.create(HaloBitmapMetadata.prototype);
        obj.__wbg_ptr = ptr;
        HaloBitmapMetadataFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }

    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        HaloBitmapMetadataFinalization.unregister(this);
        return ptr;
    }

    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_halobitmapmetadata_free(ptr, 0);
    }
    /**
     * @returns {boolean}
     */
    is_external() {
        const ret = wasm.halobitmapmetadata_is_external(this.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * @returns {HaloBitmapClass}
     */
    get bitmap_class() {
        const ret = wasm.__wbg_get_halobitmapmetadata_bitmap_class(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {HaloBitmapClass} arg0
     */
    set bitmap_class(arg0) {
        wasm.__wbg_set_halobitmapmetadata_bitmap_class(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get width() {
        const ret = wasm.__wbg_get_halobitmapmetadata_width(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set width(arg0) {
        wasm.__wbg_set_halobitmapmetadata_width(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get height() {
        const ret = wasm.__wbg_get_halobitmapmetadata_height(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set height(arg0) {
        wasm.__wbg_set_halobitmapmetadata_height(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get depth() {
        const ret = wasm.__wbg_get_halobitmapmetadata_depth(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set depth(arg0) {
        wasm.__wbg_set_halobitmapmetadata_depth(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {BitmapDataType}
     */
    get bitmap_type() {
        const ret = wasm.__wbg_get_halobitmapmetadata_bitmap_type(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {BitmapDataType} arg0
     */
    set bitmap_type(arg0) {
        wasm.__wbg_set_halobitmapmetadata_bitmap_type(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {BitmapFormat}
     */
    get format() {
        const ret = wasm.__wbg_get_halobitmapmetadata_format(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {BitmapFormat} arg0
     */
    set format(arg0) {
        wasm.__wbg_set_halobitmapmetadata_format(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get flags() {
        const ret = wasm.__wbg_get_halobitmapmetadata_flags(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set flags(arg0) {
        wasm.__wbg_set_halobitmapmetadata_flags(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {HaloPoint2DInt}
     */
    get registration_point() {
        const ret = wasm.__wbg_get_halobitmapmetadata_registration_point(this.__wbg_ptr);
        return HaloPoint2DInt.__wrap(ret);
    }
    /**
     * @param {HaloPoint2DInt} arg0
     */
    set registration_point(arg0) {
        _assertClass(arg0, HaloPoint2DInt);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_halobitmapmetadata_registration_point(this.__wbg_ptr, ptr0);
    }
    /**
     * @returns {number}
     */
    get mipmap_count() {
        const ret = wasm.__wbg_get_halobitmapmetadata_mipmap_count(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set mipmap_count(arg0) {
        wasm.__wbg_set_halobitmapmetadata_mipmap_count(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get pixel_data_offset() {
        const ret = wasm.__wbg_get_halobitmapmetadata_pixel_data_offset(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @param {number} arg0
     */
    set pixel_data_offset(arg0) {
        wasm.__wbg_set_halobitmapmetadata_pixel_data_offset(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get pixel_data_size() {
        const ret = wasm.__wbg_get_halobitmapmetadata_pixel_data_size(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @param {number} arg0
     */
    set pixel_data_size(arg0) {
        wasm.__wbg_set_halobitmapmetadata_pixel_data_size(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get bitmap_tag_id() {
        const ret = wasm.__wbg_get_halobitmapmetadata_bitmap_tag_id(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @param {number} arg0
     */
    set bitmap_tag_id(arg0) {
        wasm.__wbg_set_halobitmapmetadata_bitmap_tag_id(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get pointer() {
        const ret = wasm.__wbg_get_halobitmapmetadata_pointer(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @param {number} arg0
     */
    set pointer(arg0) {
        wasm.__wbg_set_halobitmapmetadata_pointer(this.__wbg_ptr, arg0);
    }
}

const HaloBitmapReaderFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_halobitmapreader_free(ptr >>> 0, 1));

export class HaloBitmapReader {

    static __wrap(ptr) {
        ptr = ptr >>> 0;
        const obj = Object.create(HaloBitmapReader.prototype);
        obj.__wbg_ptr = ptr;
        HaloBitmapReaderFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }

    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        HaloBitmapReaderFinalization.unregister(this);
        return ptr;
    }

    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_halobitmapreader_free(ptr, 0);
    }
    /**
     * @param {HaloBitmap} bitmap
     * @param {number} submap
     * @returns {Uint8Array}
     */
    get_and_convert_bitmap_data(bitmap, submap) {
        _assertClass(bitmap, HaloBitmap);
        const ret = wasm.halobitmapreader_get_and_convert_bitmap_data(this.__wbg_ptr, bitmap.__wbg_ptr, submap);
        var v1 = getArrayU8FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 1, 1);
        return v1;
    }
    /**
     * @param {Uint8Array} data
     * @returns {HaloBitmapReader}
     */
    static new(data) {
        const ptr0 = passArray8ToWasm0(data, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.halobitmapreader_new(ptr0, len0);
        return HaloBitmapReader.__wrap(ret);
    }
    destroy() {
        const ptr = this.__destroy_into_raw();
        wasm.halobitmapreader_destroy(ptr);
    }
}

const HaloColorARGBFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_halocolorargb_free(ptr >>> 0, 1));

export class HaloColorARGB {

    static __wrap(ptr) {
        ptr = ptr >>> 0;
        const obj = Object.create(HaloColorARGB.prototype);
        obj.__wbg_ptr = ptr;
        HaloColorARGBFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }

    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        HaloColorARGBFinalization.unregister(this);
        return ptr;
    }

    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_halocolorargb_free(ptr, 0);
    }
    /**
     * @returns {number}
     */
    get a() {
        const ret = wasm.__wbg_get_halocolorargb_a(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set a(arg0) {
        wasm.__wbg_set_halocolorargb_a(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get r() {
        const ret = wasm.__wbg_get_halocolorargb_r(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set r(arg0) {
        wasm.__wbg_set_halocolorargb_r(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get g() {
        const ret = wasm.__wbg_get_halocolorargb_g(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set g(arg0) {
        wasm.__wbg_set_halocolorargb_g(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get b() {
        const ret = wasm.__wbg_get_halocolorargb_b(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set b(arg0) {
        wasm.__wbg_set_halocolorargb_b(this.__wbg_ptr, arg0);
    }
}

const HaloColorRGBFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_halocolorrgb_free(ptr >>> 0, 1));

export class HaloColorRGB {

    static __wrap(ptr) {
        ptr = ptr >>> 0;
        const obj = Object.create(HaloColorRGB.prototype);
        obj.__wbg_ptr = ptr;
        HaloColorRGBFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }

    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        HaloColorRGBFinalization.unregister(this);
        return ptr;
    }

    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_halocolorrgb_free(ptr, 0);
    }
    /**
     * @returns {number}
     */
    get r() {
        const ret = wasm.__wbg_get_halocolorargb_a(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set r(arg0) {
        wasm.__wbg_set_halocolorargb_a(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get g() {
        const ret = wasm.__wbg_get_halocolorargb_r(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set g(arg0) {
        wasm.__wbg_set_halocolorargb_r(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get b() {
        const ret = wasm.__wbg_get_halocolorargb_g(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set b(arg0) {
        wasm.__wbg_set_halocolorargb_g(this.__wbg_ptr, arg0);
    }
}

const HaloEuler3DFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_haloeuler3d_free(ptr >>> 0, 1));

export class HaloEuler3D {

    static __wrap(ptr) {
        ptr = ptr >>> 0;
        const obj = Object.create(HaloEuler3D.prototype);
        obj.__wbg_ptr = ptr;
        HaloEuler3DFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }

    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        HaloEuler3DFinalization.unregister(this);
        return ptr;
    }

    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_haloeuler3d_free(ptr, 0);
    }
    /**
     * @returns {number}
     */
    get yaw() {
        const ret = wasm.__wbg_get_halocolorargb_a(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set yaw(arg0) {
        wasm.__wbg_set_halocolorargb_a(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get pitch() {
        const ret = wasm.__wbg_get_halocolorargb_r(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set pitch(arg0) {
        wasm.__wbg_set_halocolorargb_r(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get roll() {
        const ret = wasm.__wbg_get_halocolorargb_g(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set roll(arg0) {
        wasm.__wbg_set_halocolorargb_g(this.__wbg_ptr, arg0);
    }
}

const HaloLightmapFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_halolightmap_free(ptr >>> 0, 1));

export class HaloLightmap {

    static __wrap(ptr) {
        ptr = ptr >>> 0;
        const obj = Object.create(HaloLightmap.prototype);
        obj.__wbg_ptr = ptr;
        HaloLightmapFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }

    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        HaloLightmapFinalization.unregister(this);
        return ptr;
    }

    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_halolightmap_free(ptr, 0);
    }
    /**
     * @returns {number}
     */
    get bitmap_index() {
        const ret = wasm.__wbg_get_halolightmap_bitmap_index(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set bitmap_index(arg0) {
        wasm.__wbg_set_halolightmap_bitmap_index(this.__wbg_ptr, arg0);
    }
}

const HaloMaterialFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_halomaterial_free(ptr >>> 0, 1));

export class HaloMaterial {

    static __wrap(ptr) {
        ptr = ptr >>> 0;
        const obj = Object.create(HaloMaterial.prototype);
        obj.__wbg_ptr = ptr;
        HaloMaterialFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }

    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        HaloMaterialFinalization.unregister(this);
        return ptr;
    }

    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_halomaterial_free(ptr, 0);
    }
    /**
     * @returns {number}
     */
    get_num_indices() {
        const ret = wasm.halomaterial_get_num_indices(this.__wbg_ptr);
        return ret;
    }
    /**
     * @returns {number}
     */
    get_index_offset() {
        const ret = wasm.halomaterial_get_index_offset(this.__wbg_ptr);
        return ret;
    }
    /**
     * @returns {number}
     */
    get shader_permutation() {
        const ret = wasm.__wbg_get_halomaterial_shader_permutation(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set shader_permutation(arg0) {
        wasm.__wbg_set_halomaterial_shader_permutation(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get flags() {
        const ret = wasm.__wbg_get_halomaterial_flags(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set flags(arg0) {
        wasm.__wbg_set_halomaterial_flags(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get surfaces() {
        const ret = wasm.__wbg_get_halomaterial_surfaces(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set surfaces(arg0) {
        wasm.__wbg_set_halomaterial_surfaces(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get surface_count() {
        const ret = wasm.__wbg_get_halomaterial_surface_count(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set surface_count(arg0) {
        wasm.__wbg_set_halomaterial_surface_count(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {HaloPoint3D}
     */
    get centroid() {
        const ret = wasm.__wbg_get_halomaterial_centroid(this.__wbg_ptr);
        return HaloPoint3D.__wrap(ret);
    }
    /**
     * @param {HaloPoint3D} arg0
     */
    set centroid(arg0) {
        _assertClass(arg0, HaloPoint3D);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_halomaterial_centroid(this.__wbg_ptr, ptr0);
    }
    /**
     * @returns {HaloColorRGB}
     */
    get ambient_color() {
        const ret = wasm.__wbg_get_halomaterial_ambient_color(this.__wbg_ptr);
        return HaloColorRGB.__wrap(ret);
    }
    /**
     * @param {HaloColorRGB} arg0
     */
    set ambient_color(arg0) {
        _assertClass(arg0, HaloColorRGB);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_halomaterial_ambient_color(this.__wbg_ptr, ptr0);
    }
    /**
     * @returns {number}
     */
    get distant_light_count() {
        const ret = wasm.__wbg_get_halomaterial_distant_light_count(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set distant_light_count(arg0) {
        wasm.__wbg_set_halomaterial_distant_light_count(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {HaloColorRGB}
     */
    get distant_light0_color() {
        const ret = wasm.__wbg_get_halomaterial_distant_light0_color(this.__wbg_ptr);
        return HaloColorRGB.__wrap(ret);
    }
    /**
     * @param {HaloColorRGB} arg0
     */
    set distant_light0_color(arg0) {
        _assertClass(arg0, HaloColorRGB);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_halomaterial_distant_light0_color(this.__wbg_ptr, ptr0);
    }
    /**
     * @returns {HaloVector3D}
     */
    get distant_light0_direction() {
        const ret = wasm.__wbg_get_halomaterial_distant_light0_direction(this.__wbg_ptr);
        return HaloVector3D.__wrap(ret);
    }
    /**
     * @param {HaloVector3D} arg0
     */
    set distant_light0_direction(arg0) {
        _assertClass(arg0, HaloVector3D);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_halomaterial_distant_light0_direction(this.__wbg_ptr, ptr0);
    }
    /**
     * @returns {HaloColorRGB}
     */
    get distant_light1_color() {
        const ret = wasm.__wbg_get_halomaterial_distant_light1_color(this.__wbg_ptr);
        return HaloColorRGB.__wrap(ret);
    }
    /**
     * @param {HaloColorRGB} arg0
     */
    set distant_light1_color(arg0) {
        _assertClass(arg0, HaloColorRGB);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_halomaterial_distant_light1_color(this.__wbg_ptr, ptr0);
    }
    /**
     * @returns {HaloVector3D}
     */
    get distant_light1_direction() {
        const ret = wasm.__wbg_get_halomaterial_distant_light1_direction(this.__wbg_ptr);
        return HaloVector3D.__wrap(ret);
    }
    /**
     * @param {HaloVector3D} arg0
     */
    set distant_light1_direction(arg0) {
        _assertClass(arg0, HaloVector3D);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_halomaterial_distant_light1_direction(this.__wbg_ptr, ptr0);
    }
    /**
     * @returns {HaloColorARGB}
     */
    get reflection_tint() {
        const ret = wasm.__wbg_get_halomaterial_reflection_tint(this.__wbg_ptr);
        return HaloColorARGB.__wrap(ret);
    }
    /**
     * @param {HaloColorARGB} arg0
     */
    set reflection_tint(arg0) {
        _assertClass(arg0, HaloColorARGB);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_halomaterial_reflection_tint(this.__wbg_ptr, ptr0);
    }
    /**
     * @returns {HaloVector3D}
     */
    get shadow_vector() {
        const ret = wasm.__wbg_get_halomaterial_shadow_vector(this.__wbg_ptr);
        return HaloVector3D.__wrap(ret);
    }
    /**
     * @param {HaloVector3D} arg0
     */
    set shadow_vector(arg0) {
        _assertClass(arg0, HaloVector3D);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_halomaterial_shadow_vector(this.__wbg_ptr, ptr0);
    }
    /**
     * @returns {HaloColorRGB}
     */
    get shadow_color() {
        const ret = wasm.__wbg_get_halomaterial_shadow_color(this.__wbg_ptr);
        return HaloColorRGB.__wrap(ret);
    }
    /**
     * @param {HaloColorRGB} arg0
     */
    set shadow_color(arg0) {
        _assertClass(arg0, HaloColorRGB);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_halomaterial_shadow_color(this.__wbg_ptr, ptr0);
    }
    /**
     * @returns {HaloPlane3D}
     */
    get plane() {
        const ret = wasm.__wbg_get_halomaterial_plane(this.__wbg_ptr);
        return HaloPlane3D.__wrap(ret);
    }
    /**
     * @param {HaloPlane3D} arg0
     */
    set plane(arg0) {
        _assertClass(arg0, HaloPlane3D);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_halomaterial_plane(this.__wbg_ptr, ptr0);
    }
    /**
     * @returns {RenderedVerticesType}
     */
    get rendered_vertices_type() {
        const ret = wasm.__wbg_get_halomaterial_rendered_vertices_type(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {RenderedVerticesType} arg0
     */
    set rendered_vertices_type(arg0) {
        wasm.__wbg_set_halomaterial_rendered_vertices_type(this.__wbg_ptr, arg0);
    }
}

const HaloModelFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_halomodel_free(ptr >>> 0, 1));

export class HaloModel {

    static __wrap(ptr) {
        ptr = ptr >>> 0;
        const obj = Object.create(HaloModel.prototype);
        obj.__wbg_ptr = ptr;
        HaloModelFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }

    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        HaloModelFinalization.unregister(this);
        return ptr;
    }

    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_halomodel_free(ptr, 0);
    }
    /**
     * @returns {number}
     */
    get base_bitmap_u_scale() {
        const ret = wasm.__wbg_get_halobitmap__detail_fade_factor(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set base_bitmap_u_scale(arg0) {
        wasm.__wbg_set_halobitmap__detail_fade_factor(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get base_bitmap_v_scale() {
        const ret = wasm.__wbg_get_halobitmap__sharpen_amount(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set base_bitmap_v_scale(arg0) {
        wasm.__wbg_set_halobitmap__sharpen_amount(this.__wbg_ptr, arg0);
    }
}

const HaloModelPartFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_halomodelpart_free(ptr >>> 0, 1));

export class HaloModelPart {

    static __wrap(ptr) {
        ptr = ptr >>> 0;
        const obj = Object.create(HaloModelPart.prototype);
        obj.__wbg_ptr = ptr;
        HaloModelPartFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }

    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        HaloModelPartFinalization.unregister(this);
        return ptr;
    }

    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_halomodelpart_free(ptr, 0);
    }
    /**
     * @returns {number}
     */
    tri_count() {
        const ret = wasm.halomodelpart_tri_count(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @returns {number}
     */
    get shader_index() {
        const ret = wasm.__wbg_get_halobitmapmetadata_width(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set shader_index(arg0) {
        wasm.__wbg_set_halobitmapmetadata_width(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {HaloPoint3D}
     */
    get centroid() {
        const ret = wasm.__wbg_get_halomodelpart_centroid(this.__wbg_ptr);
        return HaloPoint3D.__wrap(ret);
    }
    /**
     * @param {HaloPoint3D} arg0
     */
    set centroid(arg0) {
        _assertClass(arg0, HaloPoint3D);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_halomodelpart_centroid(this.__wbg_ptr, ptr0);
    }
    /**
     * @returns {number}
     */
    get off_by_two_tri_count() {
        const ret = wasm.__wbg_get_halobitmapmetadata_pixel_data_size(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @param {number} arg0
     */
    set off_by_two_tri_count(arg0) {
        wasm.__wbg_set_halobitmapmetadata_pixel_data_size(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get tri_offset() {
        const ret = wasm.__wbg_get_halobitmapmetadata_bitmap_tag_id(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @param {number} arg0
     */
    set tri_offset(arg0) {
        wasm.__wbg_set_halobitmapmetadata_bitmap_tag_id(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get vert_count() {
        const ret = wasm.__wbg_get_halobitmapmetadata_pointer(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @param {number} arg0
     */
    set vert_count(arg0) {
        wasm.__wbg_set_halobitmapmetadata_pointer(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get vert_offset() {
        const ret = wasm.__wbg_get_halomodelpart_vert_offset(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @param {number} arg0
     */
    set vert_offset(arg0) {
        wasm.__wbg_set_halomodelpart_vert_offset(this.__wbg_ptr, arg0);
    }
}

const HaloPlane3DFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_haloplane3d_free(ptr >>> 0, 1));

export class HaloPlane3D {

    static __wrap(ptr) {
        ptr = ptr >>> 0;
        const obj = Object.create(HaloPlane3D.prototype);
        obj.__wbg_ptr = ptr;
        HaloPlane3DFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }

    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        HaloPlane3DFinalization.unregister(this);
        return ptr;
    }

    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_haloplane3d_free(ptr, 0);
    }
    /**
     * @returns {HaloVector3D}
     */
    get norm() {
        const ret = wasm.__wbg_get_haloplane3d_norm(this.__wbg_ptr);
        return HaloVector3D.__wrap(ret);
    }
    /**
     * @param {HaloVector3D} arg0
     */
    set norm(arg0) {
        _assertClass(arg0, HaloVector3D);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_haloplane3d_norm(this.__wbg_ptr, ptr0);
    }
    /**
     * @returns {number}
     */
    get w() {
        const ret = wasm.__wbg_get_halocolorargb_b(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set w(arg0) {
        wasm.__wbg_set_halocolorargb_b(this.__wbg_ptr, arg0);
    }
}

const HaloPoint2DFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_halopoint2d_free(ptr >>> 0, 1));

export class HaloPoint2D {

    static __wrap(ptr) {
        ptr = ptr >>> 0;
        const obj = Object.create(HaloPoint2D.prototype);
        obj.__wbg_ptr = ptr;
        HaloPoint2DFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }

    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        HaloPoint2DFinalization.unregister(this);
        return ptr;
    }

    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_halopoint2d_free(ptr, 0);
    }
    /**
     * @returns {number}
     */
    get x() {
        const ret = wasm.__wbg_get_halocolorargb_a(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set x(arg0) {
        wasm.__wbg_set_halocolorargb_a(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get y() {
        const ret = wasm.__wbg_get_halocolorargb_r(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set y(arg0) {
        wasm.__wbg_set_halocolorargb_r(this.__wbg_ptr, arg0);
    }
}

const HaloPoint2DIntFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_halopoint2dint_free(ptr >>> 0, 1));

export class HaloPoint2DInt {

    static __wrap(ptr) {
        ptr = ptr >>> 0;
        const obj = Object.create(HaloPoint2DInt.prototype);
        obj.__wbg_ptr = ptr;
        HaloPoint2DIntFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }

    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        HaloPoint2DIntFinalization.unregister(this);
        return ptr;
    }

    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_halopoint2dint_free(ptr, 0);
    }
    /**
     * @returns {number}
     */
    get x() {
        const ret = wasm.__wbg_get_halopoint2dint_x(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set x(arg0) {
        wasm.__wbg_set_halopoint2dint_x(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get y() {
        const ret = wasm.__wbg_get_halopoint2dint_y(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set y(arg0) {
        wasm.__wbg_set_halopoint2dint_y(this.__wbg_ptr, arg0);
    }
}

const HaloPoint3DFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_halopoint3d_free(ptr >>> 0, 1));

export class HaloPoint3D {

    static __wrap(ptr) {
        ptr = ptr >>> 0;
        const obj = Object.create(HaloPoint3D.prototype);
        obj.__wbg_ptr = ptr;
        HaloPoint3DFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }

    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        HaloPoint3DFinalization.unregister(this);
        return ptr;
    }

    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_halopoint3d_free(ptr, 0);
    }
    /**
     * @returns {number}
     */
    get x() {
        const ret = wasm.__wbg_get_halocolorargb_a(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set x(arg0) {
        wasm.__wbg_set_halocolorargb_a(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get y() {
        const ret = wasm.__wbg_get_halocolorargb_r(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set y(arg0) {
        wasm.__wbg_set_halocolorargb_r(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get z() {
        const ret = wasm.__wbg_get_halocolorargb_g(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set z(arg0) {
        wasm.__wbg_set_halocolorargb_g(this.__wbg_ptr, arg0);
    }
}

const HaloSceneManagerFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_haloscenemanager_free(ptr >>> 0, 1));

export class HaloSceneManager {

    static __wrap(ptr) {
        ptr = ptr >>> 0;
        const obj = Object.create(HaloSceneManager.prototype);
        obj.__wbg_ptr = ptr;
        HaloSceneManagerFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }

    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        HaloSceneManagerFinalization.unregister(this);
        return ptr;
    }

    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_haloscenemanager_free(ptr, 0);
    }
    /**
     * @param {HaloBSP} bsp
     * @returns {Uint16Array}
     */
    get_bsp_indices(bsp) {
        _assertClass(bsp, HaloBSP);
        const ret = wasm.haloscenemanager_get_bsp_indices(this.__wbg_ptr, bsp.__wbg_ptr);
        var v1 = getArrayU16FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 2, 2);
        return v1;
    }
    /**
     * @param {HaloModel} model
     * @returns {HaloModelPart[]}
     */
    get_model_parts(model) {
        _assertClass(model, HaloModel);
        const ret = wasm.haloscenemanager_get_model_parts(this.__wbg_ptr, model.__wbg_ptr);
        var v1 = getArrayJsValueFromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        return v1;
    }
    /**
     * @param {HaloBSP} bsp
     * @returns {HaloLightmap[]}
     */
    get_bsp_lightmaps(bsp) {
        _assertClass(bsp, HaloBSP);
        const ret = wasm.haloscenemanager_get_bsp_lightmaps(this.__wbg_ptr, bsp.__wbg_ptr);
        var v1 = getArrayJsValueFromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        return v1;
    }
    /**
     * @param {HaloModel} model
     * @returns {Array<any>}
     */
    get_model_shaders(model) {
        _assertClass(model, HaloModel);
        const ret = wasm.haloscenemanager_get_model_shaders(this.__wbg_ptr, model.__wbg_ptr);
        return ret;
    }
    /**
     * @param {HaloScenery} scenery
     * @returns {HaloModel | undefined}
     */
    get_scenery_model(scenery) {
        _assertClass(scenery, HaloScenery);
        const ret = wasm.haloscenemanager_get_scenery_model(this.__wbg_ptr, scenery.__wbg_ptr);
        return ret === 0 ? undefined : HaloModel.__wrap(ret);
    }
    /**
     * @param {HaloMaterial} material
     * @returns {any}
     */
    get_material_shader(material) {
        _assertClass(material, HaloMaterial);
        const ret = wasm.haloscenemanager_get_material_shader(this.__wbg_ptr, material.__wbg_ptr);
        return ret;
    }
    /**
     * @returns {HaloScenery[]}
     */
    get_scenery_palette() {
        const ret = wasm.haloscenemanager_get_scenery_palette(this.__wbg_ptr);
        var v1 = getArrayJsValueFromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        return v1;
    }
    /**
     * @returns {HaloSceneryInstance[]}
     */
    get_scenery_instances() {
        const ret = wasm.haloscenemanager_get_scenery_instances(this.__wbg_ptr);
        var v1 = getArrayJsValueFromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        return v1;
    }
    /**
     * @param {HaloLightmap} lightmap
     * @returns {HaloMaterial[]}
     */
    get_lightmap_materials(lightmap) {
        _assertClass(lightmap, HaloLightmap);
        const ret = wasm.haloscenemanager_get_lightmap_materials(this.__wbg_ptr, lightmap.__wbg_ptr);
        var v1 = getArrayJsValueFromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        return v1;
    }
    /**
     * @param {HaloModelPart} part
     * @returns {Uint16Array}
     */
    get_model_part_indices(part) {
        _assertClass(part, HaloModelPart);
        const ret = wasm.haloscenemanager_get_model_part_indices(this.__wbg_ptr, part.__wbg_ptr);
        var v1 = getArrayU16FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 2, 2);
        return v1;
    }
    /**
     * @param {HaloModelPart} part
     * @returns {Uint8Array}
     */
    get_model_part_vertices(part) {
        _assertClass(part, HaloModelPart);
        const ret = wasm.haloscenemanager_get_model_part_vertices(this.__wbg_ptr, part.__wbg_ptr);
        var v1 = getArrayU8FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 1, 1);
        return v1;
    }
    /**
     * @param {HaloMaterial} material
     * @param {HaloBSP} bsp
     * @returns {Uint8Array}
     */
    get_material_vertex_data(material, bsp) {
        _assertClass(material, HaloMaterial);
        _assertClass(bsp, HaloBSP);
        const ret = wasm.haloscenemanager_get_material_vertex_data(this.__wbg_ptr, material.__wbg_ptr, bsp.__wbg_ptr);
        var v1 = getArrayU8FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 1, 1);
        return v1;
    }
    /**
     * @param {HaloTagDependency} dependency
     * @returns {HaloModel | undefined}
     */
    resolve_model_dependency(dependency) {
        _assertClass(dependency, HaloTagDependency);
        const ret = wasm.haloscenemanager_resolve_model_dependency(this.__wbg_ptr, dependency.__wbg_ptr);
        return ret === 0 ? undefined : HaloModel.__wrap(ret);
    }
    /**
     * @param {HaloTagDependency} dependency
     * @returns {HaloBitmap | undefined}
     */
    resolve_bitmap_dependency(dependency) {
        _assertClass(dependency, HaloTagDependency);
        const ret = wasm.haloscenemanager_resolve_bitmap_dependency(this.__wbg_ptr, dependency.__wbg_ptr);
        return ret === 0 ? undefined : HaloBitmap.__wrap(ret);
    }
    /**
     * @param {HaloMaterial} material
     * @param {HaloBSP} bsp
     * @returns {Uint8Array}
     */
    get_material_lightmap_data(material, bsp) {
        _assertClass(material, HaloMaterial);
        _assertClass(bsp, HaloBSP);
        const ret = wasm.haloscenemanager_get_material_lightmap_data(this.__wbg_ptr, material.__wbg_ptr, bsp.__wbg_ptr);
        var v1 = getArrayU8FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 1, 1);
        return v1;
    }
    /**
     * @param {HaloBitmap} bitmap
     * @param {number} submap
     * @returns {Uint8Array}
     */
    get_and_convert_bitmap_data(bitmap, submap) {
        _assertClass(bitmap, HaloBitmap);
        const ret = wasm.haloscenemanager_get_and_convert_bitmap_data(this.__wbg_ptr, bitmap.__wbg_ptr, submap);
        var v1 = getArrayU8FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 1, 1);
        return v1;
    }
    /**
     * @param {Uint8Array} map_data
     * @returns {HaloSceneManager}
     */
    static new(map_data) {
        const ptr0 = passArray8ToWasm0(map_data, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.haloscenemanager_new(ptr0, len0);
        return HaloSceneManager.__wrap(ret);
    }
    /**
     * @returns {HaloBSP[]}
     */
    get_bsps() {
        const ret = wasm.haloscenemanager_get_bsps(this.__wbg_ptr);
        var v1 = getArrayJsValueFromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        return v1;
    }
    /**
     * @returns {HaloSky[]}
     */
    get_skies() {
        const ret = wasm.haloscenemanager_get_skies(this.__wbg_ptr);
        var v1 = getArrayJsValueFromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        return v1;
    }
}

const HaloSceneryFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_haloscenery_free(ptr >>> 0, 1));

export class HaloScenery {

    static __wrap(ptr) {
        ptr = ptr >>> 0;
        const obj = Object.create(HaloScenery.prototype);
        obj.__wbg_ptr = ptr;
        HaloSceneryFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }

    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        HaloSceneryFinalization.unregister(this);
        return ptr;
    }

    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_haloscenery_free(ptr, 0);
    }
    /**
     * @returns {number}
     */
    get flags() {
        const ret = wasm.__wbg_get_haloscenery_flags(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set flags(arg0) {
        wasm.__wbg_set_haloscenery_flags(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get bounding_radius() {
        const ret = wasm.__wbg_get_haloscenery_bounding_radius(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set bounding_radius(arg0) {
        wasm.__wbg_set_haloscenery_bounding_radius(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {HaloPoint3D}
     */
    get bounding_offset() {
        const ret = wasm.__wbg_get_haloscenery_bounding_offset(this.__wbg_ptr);
        return HaloPoint3D.__wrap(ret);
    }
    /**
     * @param {HaloPoint3D} arg0
     */
    set bounding_offset(arg0) {
        _assertClass(arg0, HaloPoint3D);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_haloscenery_bounding_offset(this.__wbg_ptr, ptr0);
    }
    /**
     * @returns {HaloPoint3D}
     */
    get origin_offset() {
        const ret = wasm.__wbg_get_haloscenery_origin_offset(this.__wbg_ptr);
        return HaloPoint3D.__wrap(ret);
    }
    /**
     * @param {HaloPoint3D} arg0
     */
    set origin_offset(arg0) {
        _assertClass(arg0, HaloPoint3D);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_haloscenery_origin_offset(this.__wbg_ptr, ptr0);
    }
    /**
     * @returns {HaloTagDependency}
     */
    get modifier_shader() {
        const ret = wasm.__wbg_get_haloscenery_modifier_shader(this.__wbg_ptr);
        return HaloTagDependency.__wrap(ret);
    }
    /**
     * @param {HaloTagDependency} arg0
     */
    set modifier_shader(arg0) {
        _assertClass(arg0, HaloTagDependency);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_haloscenery_modifier_shader(this.__wbg_ptr, ptr0);
    }
}

const HaloSceneryInstanceFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_halosceneryinstance_free(ptr >>> 0, 1));

export class HaloSceneryInstance {

    static __wrap(ptr) {
        ptr = ptr >>> 0;
        const obj = Object.create(HaloSceneryInstance.prototype);
        obj.__wbg_ptr = ptr;
        HaloSceneryInstanceFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }

    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        HaloSceneryInstanceFinalization.unregister(this);
        return ptr;
    }

    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_halosceneryinstance_free(ptr, 0);
    }
    /**
     * @returns {number}
     */
    get scenery_type() {
        const ret = wasm.__wbg_get_halobitmapmetadata_width(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set scenery_type(arg0) {
        wasm.__wbg_set_halobitmapmetadata_width(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get name_index() {
        const ret = wasm.__wbg_get_halobitmapmetadata_height(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set name_index(arg0) {
        wasm.__wbg_set_halobitmapmetadata_height(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get not_placed() {
        const ret = wasm.__wbg_get_halosceneryinstance_not_placed(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @param {number} arg0
     */
    set not_placed(arg0) {
        wasm.__wbg_set_halosceneryinstance_not_placed(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {HaloPoint3D}
     */
    get position() {
        const ret = wasm.__wbg_get_halosceneryinstance_position(this.__wbg_ptr);
        return HaloPoint3D.__wrap(ret);
    }
    /**
     * @param {HaloPoint3D} arg0
     */
    set position(arg0) {
        _assertClass(arg0, HaloPoint3D);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_halosceneryinstance_position(this.__wbg_ptr, ptr0);
    }
    /**
     * @returns {HaloEuler3D}
     */
    get rotation() {
        const ret = wasm.__wbg_get_halosceneryinstance_rotation(this.__wbg_ptr);
        return HaloEuler3D.__wrap(ret);
    }
    /**
     * @param {HaloEuler3D} arg0
     */
    set rotation(arg0) {
        _assertClass(arg0, HaloEuler3D);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_halosceneryinstance_rotation(this.__wbg_ptr, ptr0);
    }
    /**
     * @returns {number}
     */
    get _appearance_player_index() {
        const ret = wasm.__wbg_get_halobitmapmetadata_depth(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set _appearance_player_index(arg0) {
        wasm.__wbg_set_halobitmapmetadata_depth(this.__wbg_ptr, arg0);
    }
}

const HaloShaderEnvironmentFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_haloshaderenvironment_free(ptr >>> 0, 1));

export class HaloShaderEnvironment {

    static __wrap(ptr) {
        ptr = ptr >>> 0;
        const obj = Object.create(HaloShaderEnvironment.prototype);
        obj.__wbg_ptr = ptr;
        HaloShaderEnvironmentFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }

    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        HaloShaderEnvironmentFinalization.unregister(this);
        return ptr;
    }

    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_haloshaderenvironment_free(ptr, 0);
    }
    /**
     * @returns {number}
     */
    get radiosity_flags() {
        const ret = wasm.__wbg_get_halomaterial_distant_light_count(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set radiosity_flags(arg0) {
        wasm.__wbg_set_halomaterial_distant_light_count(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {RadiosityDetailLevel}
     */
    get radiosity_detail_level() {
        const ret = wasm.__wbg_get_haloshaderenvironment_radiosity_detail_level(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {RadiosityDetailLevel} arg0
     */
    set radiosity_detail_level(arg0) {
        wasm.__wbg_set_haloshaderenvironment_radiosity_detail_level(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get radiosity_light_power() {
        const ret = wasm.__wbg_get_haloshaderenvironment_radiosity_light_power(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set radiosity_light_power(arg0) {
        wasm.__wbg_set_haloshaderenvironment_radiosity_light_power(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {HaloColorRGB}
     */
    get radiosity_light_color() {
        const ret = wasm.__wbg_get_haloshaderenvironment_radiosity_light_color(this.__wbg_ptr);
        return HaloColorRGB.__wrap(ret);
    }
    /**
     * @param {HaloColorRGB} arg0
     */
    set radiosity_light_color(arg0) {
        _assertClass(arg0, HaloColorRGB);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_haloshaderenvironment_radiosity_light_color(this.__wbg_ptr, ptr0);
    }
    /**
     * @returns {HaloColorRGB}
     */
    get radiosity_tint_color() {
        const ret = wasm.__wbg_get_haloshaderenvironment_radiosity_tint_color(this.__wbg_ptr);
        return HaloColorRGB.__wrap(ret);
    }
    /**
     * @param {HaloColorRGB} arg0
     */
    set radiosity_tint_color(arg0) {
        _assertClass(arg0, HaloColorRGB);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_haloshaderenvironment_radiosity_tint_color(this.__wbg_ptr, ptr0);
    }
    /**
     * @returns {number}
     */
    get flags() {
        const ret = wasm.__wbg_get_haloshaderenvironment_flags(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set flags(arg0) {
        wasm.__wbg_set_haloshaderenvironment_flags(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {ShaderEnvironmentType}
     */
    get shader_environment_type() {
        const ret = wasm.__wbg_get_haloshaderenvironment_shader_environment_type(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {ShaderEnvironmentType} arg0
     */
    set shader_environment_type(arg0) {
        wasm.__wbg_set_haloshaderenvironment_shader_environment_type(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get lens_flare_spacing() {
        const ret = wasm.__wbg_get_haloshaderenvironment_lens_flare_spacing(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set lens_flare_spacing(arg0) {
        wasm.__wbg_set_haloshaderenvironment_lens_flare_spacing(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {HaloTagDependency}
     */
    get lens_flare() {
        const ret = wasm.__wbg_get_halobsp_lightmaps_bitmap(this.__wbg_ptr);
        return HaloTagDependency.__wrap(ret);
    }
    /**
     * @param {HaloTagDependency} arg0
     */
    set lens_flare(arg0) {
        _assertClass(arg0, HaloTagDependency);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_halobsp_lightmaps_bitmap(this.__wbg_ptr, ptr0);
    }
    /**
     * @returns {number}
     */
    get diffuse_flags() {
        const ret = wasm.__wbg_get_haloshaderenvironment_diffuse_flags(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set diffuse_flags(arg0) {
        wasm.__wbg_set_haloshaderenvironment_diffuse_flags(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {HaloTagDependency}
     */
    get base_bitmap() {
        const ret = wasm.__wbg_get_haloscenery_modifier_shader(this.__wbg_ptr);
        return HaloTagDependency.__wrap(ret);
    }
    /**
     * @param {HaloTagDependency} arg0
     */
    set base_bitmap(arg0) {
        _assertClass(arg0, HaloTagDependency);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_haloscenery_modifier_shader(this.__wbg_ptr, ptr0);
    }
    /**
     * @returns {DetailBitmapFunction}
     */
    get detail_bitmap_function() {
        const ret = wasm.__wbg_get_haloshaderenvironment_detail_bitmap_function(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {DetailBitmapFunction} arg0
     */
    set detail_bitmap_function(arg0) {
        wasm.__wbg_set_haloshaderenvironment_detail_bitmap_function(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get primary_detail_bitmap_scale() {
        const ret = wasm.__wbg_get_haloshaderenvironment_primary_detail_bitmap_scale(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set primary_detail_bitmap_scale(arg0) {
        wasm.__wbg_set_haloshaderenvironment_primary_detail_bitmap_scale(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {HaloTagDependency}
     */
    get primary_detail_bitmap() {
        const ret = wasm.__wbg_get_haloshaderenvironment_primary_detail_bitmap(this.__wbg_ptr);
        return HaloTagDependency.__wrap(ret);
    }
    /**
     * @param {HaloTagDependency} arg0
     */
    set primary_detail_bitmap(arg0) {
        _assertClass(arg0, HaloTagDependency);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_haloshaderenvironment_primary_detail_bitmap(this.__wbg_ptr, ptr0);
    }
    /**
     * @returns {number}
     */
    get secondary_detail_bitmap_scale() {
        const ret = wasm.__wbg_get_haloshaderenvironment_secondary_detail_bitmap_scale(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set secondary_detail_bitmap_scale(arg0) {
        wasm.__wbg_set_haloshaderenvironment_secondary_detail_bitmap_scale(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {HaloTagDependency}
     */
    get secondary_detail_bitmap() {
        const ret = wasm.__wbg_get_haloshaderenvironment_secondary_detail_bitmap(this.__wbg_ptr);
        return HaloTagDependency.__wrap(ret);
    }
    /**
     * @param {HaloTagDependency} arg0
     */
    set secondary_detail_bitmap(arg0) {
        _assertClass(arg0, HaloTagDependency);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_haloshaderenvironment_secondary_detail_bitmap(this.__wbg_ptr, ptr0);
    }
    /**
     * @returns {DetailBitmapFunction}
     */
    get micro_detail_bitmap_function() {
        const ret = wasm.__wbg_get_haloshaderenvironment_micro_detail_bitmap_function(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {DetailBitmapFunction} arg0
     */
    set micro_detail_bitmap_function(arg0) {
        wasm.__wbg_set_haloshaderenvironment_micro_detail_bitmap_function(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get micro_detail_bitmap_scale() {
        const ret = wasm.__wbg_get_haloshaderenvironment_micro_detail_bitmap_scale(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set micro_detail_bitmap_scale(arg0) {
        wasm.__wbg_set_haloshaderenvironment_micro_detail_bitmap_scale(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {HaloTagDependency}
     */
    get micro_detail_bitmap() {
        const ret = wasm.__wbg_get_haloshaderenvironment_micro_detail_bitmap(this.__wbg_ptr);
        return HaloTagDependency.__wrap(ret);
    }
    /**
     * @param {HaloTagDependency} arg0
     */
    set micro_detail_bitmap(arg0) {
        _assertClass(arg0, HaloTagDependency);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_haloshaderenvironment_micro_detail_bitmap(this.__wbg_ptr, ptr0);
    }
    /**
     * @returns {HaloColorRGB}
     */
    get material_color() {
        const ret = wasm.__wbg_get_haloshaderenvironment_material_color(this.__wbg_ptr);
        return HaloColorRGB.__wrap(ret);
    }
    /**
     * @param {HaloColorRGB} arg0
     */
    set material_color(arg0) {
        _assertClass(arg0, HaloColorRGB);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_haloshaderenvironment_material_color(this.__wbg_ptr, ptr0);
    }
    /**
     * @returns {number}
     */
    get bump_map_scale() {
        const ret = wasm.__wbg_get_haloshaderenvironment_bump_map_scale(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set bump_map_scale(arg0) {
        wasm.__wbg_set_haloshaderenvironment_bump_map_scale(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {HaloTagDependency}
     */
    get bump_map() {
        const ret = wasm.__wbg_get_haloshaderenvironment_bump_map(this.__wbg_ptr);
        return HaloTagDependency.__wrap(ret);
    }
    /**
     * @param {HaloTagDependency} arg0
     */
    set bump_map(arg0) {
        _assertClass(arg0, HaloTagDependency);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_haloshaderenvironment_bump_map(this.__wbg_ptr, ptr0);
    }
    /**
     * @returns {number}
     */
    get specular_flags() {
        const ret = wasm.__wbg_get_haloshaderenvironment_specular_flags(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set specular_flags(arg0) {
        wasm.__wbg_set_haloshaderenvironment_specular_flags(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get brightness() {
        const ret = wasm.__wbg_get_haloshaderenvironment_brightness(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set brightness(arg0) {
        wasm.__wbg_set_haloshaderenvironment_brightness(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {HaloColorRGB}
     */
    get perpendicular_color() {
        const ret = wasm.__wbg_get_haloshaderenvironment_perpendicular_color(this.__wbg_ptr);
        return HaloColorRGB.__wrap(ret);
    }
    /**
     * @param {HaloColorRGB} arg0
     */
    set perpendicular_color(arg0) {
        _assertClass(arg0, HaloColorRGB);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_haloshaderenvironment_perpendicular_color(this.__wbg_ptr, ptr0);
    }
    /**
     * @returns {HaloColorRGB}
     */
    get parallel_color() {
        const ret = wasm.__wbg_get_haloshaderenvironment_parallel_color(this.__wbg_ptr);
        return HaloColorRGB.__wrap(ret);
    }
    /**
     * @param {HaloColorRGB} arg0
     */
    set parallel_color(arg0) {
        _assertClass(arg0, HaloColorRGB);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_haloshaderenvironment_parallel_color(this.__wbg_ptr, ptr0);
    }
    /**
     * @returns {number}
     */
    get reflection_flags() {
        const ret = wasm.__wbg_get_haloshaderenvironment_reflection_flags(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set reflection_flags(arg0) {
        wasm.__wbg_set_haloshaderenvironment_reflection_flags(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {ShaderEnvironmentReflectionType}
     */
    get reflection_type() {
        const ret = wasm.__wbg_get_haloshaderenvironment_reflection_type(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {ShaderEnvironmentReflectionType} arg0
     */
    set reflection_type(arg0) {
        wasm.__wbg_set_haloshaderenvironment_reflection_type(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get lightmap_brightness_scale() {
        const ret = wasm.__wbg_get_haloshaderenvironment_lightmap_brightness_scale(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set lightmap_brightness_scale(arg0) {
        wasm.__wbg_set_haloshaderenvironment_lightmap_brightness_scale(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get perpendicular_brightness() {
        const ret = wasm.__wbg_get_haloshaderenvironment_perpendicular_brightness(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set perpendicular_brightness(arg0) {
        wasm.__wbg_set_haloshaderenvironment_perpendicular_brightness(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get parallel_brightness() {
        const ret = wasm.__wbg_get_haloshaderenvironment_parallel_brightness(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set parallel_brightness(arg0) {
        wasm.__wbg_set_haloshaderenvironment_parallel_brightness(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {HaloTagDependency}
     */
    get reflection_cube_map() {
        const ret = wasm.__wbg_get_haloshaderenvironment_reflection_cube_map(this.__wbg_ptr);
        return HaloTagDependency.__wrap(ret);
    }
    /**
     * @param {HaloTagDependency} arg0
     */
    set reflection_cube_map(arg0) {
        _assertClass(arg0, HaloTagDependency);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_haloshaderenvironment_reflection_cube_map(this.__wbg_ptr, ptr0);
    }
}

const HaloShaderModelFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_haloshadermodel_free(ptr >>> 0, 1));

export class HaloShaderModel {

    static __wrap(ptr) {
        ptr = ptr >>> 0;
        const obj = Object.create(HaloShaderModel.prototype);
        obj.__wbg_ptr = ptr;
        HaloShaderModelFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }

    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        HaloShaderModelFinalization.unregister(this);
        return ptr;
    }

    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_haloshadermodel_free(ptr, 0);
    }
    /**
     * @returns {number}
     */
    get radiosity_flags() {
        const ret = wasm.__wbg_get_haloshadermodel_radiosity_flags(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set radiosity_flags(arg0) {
        wasm.__wbg_set_haloshadermodel_radiosity_flags(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {RadiosityDetailLevel}
     */
    get radiosity_detail_level() {
        const ret = wasm.__wbg_get_haloshadermodel_radiosity_detail_level(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {RadiosityDetailLevel} arg0
     */
    set radiosity_detail_level(arg0) {
        wasm.__wbg_set_haloshadermodel_radiosity_detail_level(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get radiosity_light_power() {
        const ret = wasm.__wbg_get_halobitmap__alpha_bias(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set radiosity_light_power(arg0) {
        wasm.__wbg_set_halobitmap__alpha_bias(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {HaloColorRGB}
     */
    get radiosity_light_color() {
        const ret = wasm.__wbg_get_haloshadermodel_radiosity_light_color(this.__wbg_ptr);
        return HaloColorRGB.__wrap(ret);
    }
    /**
     * @param {HaloColorRGB} arg0
     */
    set radiosity_light_color(arg0) {
        _assertClass(arg0, HaloColorRGB);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_haloshadermodel_radiosity_light_color(this.__wbg_ptr, ptr0);
    }
    /**
     * @returns {HaloColorRGB}
     */
    get radiosity_tint_color() {
        const ret = wasm.__wbg_get_haloshadermodel_radiosity_tint_color(this.__wbg_ptr);
        return HaloColorRGB.__wrap(ret);
    }
    /**
     * @param {HaloColorRGB} arg0
     */
    set radiosity_tint_color(arg0) {
        _assertClass(arg0, HaloColorRGB);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_haloshadermodel_radiosity_tint_color(this.__wbg_ptr, ptr0);
    }
    /**
     * @returns {number}
     */
    get flags() {
        const ret = wasm.__wbg_get_haloshadermodel_flags(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set flags(arg0) {
        wasm.__wbg_set_haloshadermodel_flags(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get translucency() {
        const ret = wasm.__wbg_get_haloshadermodel_translucency(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set translucency(arg0) {
        wasm.__wbg_set_haloshadermodel_translucency(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {AnimationFunction}
     */
    get animation_function() {
        const ret = wasm.__wbg_get_haloshadermodel_animation_function(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {AnimationFunction} arg0
     */
    set animation_function(arg0) {
        wasm.__wbg_set_haloshadermodel_animation_function(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get animation_period() {
        const ret = wasm.__wbg_get_haloshadermodel_animation_period(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set animation_period(arg0) {
        wasm.__wbg_set_haloshadermodel_animation_period(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {HaloColorRGB}
     */
    get animation_color_lower_bound() {
        const ret = wasm.__wbg_get_haloshadermodel_animation_color_lower_bound(this.__wbg_ptr);
        return HaloColorRGB.__wrap(ret);
    }
    /**
     * @param {HaloColorRGB} arg0
     */
    set animation_color_lower_bound(arg0) {
        _assertClass(arg0, HaloColorRGB);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_haloshadermodel_animation_color_lower_bound(this.__wbg_ptr, ptr0);
    }
    /**
     * @returns {HaloColorRGB}
     */
    get animation_color_upper_bound() {
        const ret = wasm.__wbg_get_halomaterial_distant_light1_color(this.__wbg_ptr);
        return HaloColorRGB.__wrap(ret);
    }
    /**
     * @param {HaloColorRGB} arg0
     */
    set animation_color_upper_bound(arg0) {
        _assertClass(arg0, HaloColorRGB);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_halomaterial_distant_light1_color(this.__wbg_ptr, ptr0);
    }
    /**
     * @returns {number}
     */
    get map_u_scale() {
        const ret = wasm.__wbg_get_haloshadermodel_map_u_scale(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set map_u_scale(arg0) {
        wasm.__wbg_set_haloshadermodel_map_u_scale(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get map_v_scale() {
        const ret = wasm.__wbg_get_haloshadermodel_map_v_scale(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set map_v_scale(arg0) {
        wasm.__wbg_set_haloshadermodel_map_v_scale(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {HaloTagDependency}
     */
    get base_map() {
        const ret = wasm.__wbg_get_halobsp_lightmaps_bitmap(this.__wbg_ptr);
        return HaloTagDependency.__wrap(ret);
    }
    /**
     * @param {HaloTagDependency} arg0
     */
    set base_map(arg0) {
        _assertClass(arg0, HaloTagDependency);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_halobsp_lightmaps_bitmap(this.__wbg_ptr, ptr0);
    }
    /**
     * @returns {HaloTagDependency}
     */
    get multipurpose_map() {
        const ret = wasm.__wbg_get_haloscenery_modifier_shader(this.__wbg_ptr);
        return HaloTagDependency.__wrap(ret);
    }
    /**
     * @param {HaloTagDependency} arg0
     */
    set multipurpose_map(arg0) {
        _assertClass(arg0, HaloTagDependency);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_haloscenery_modifier_shader(this.__wbg_ptr, ptr0);
    }
    /**
     * @returns {DetailBitmapFunction}
     */
    get detail_function() {
        const ret = wasm.__wbg_get_haloshadermodel_detail_function(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {DetailBitmapFunction} arg0
     */
    set detail_function(arg0) {
        wasm.__wbg_set_haloshadermodel_detail_function(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {DetailBitmapMask}
     */
    get detail_mask() {
        const ret = wasm.__wbg_get_haloshadermodel_detail_mask(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {DetailBitmapMask} arg0
     */
    set detail_mask(arg0) {
        wasm.__wbg_set_haloshadermodel_detail_mask(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get detail_map_scale() {
        const ret = wasm.__wbg_get_haloshadermodel_detail_map_scale(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set detail_map_scale(arg0) {
        wasm.__wbg_set_haloshadermodel_detail_map_scale(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {HaloTagDependency}
     */
    get detail_map() {
        const ret = wasm.__wbg_get_haloshaderenvironment_primary_detail_bitmap(this.__wbg_ptr);
        return HaloTagDependency.__wrap(ret);
    }
    /**
     * @param {HaloTagDependency} arg0
     */
    set detail_map(arg0) {
        _assertClass(arg0, HaloTagDependency);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_haloshaderenvironment_primary_detail_bitmap(this.__wbg_ptr, ptr0);
    }
    /**
     * @returns {number}
     */
    get detail_map_v_scale() {
        const ret = wasm.__wbg_get_haloshadermodel_detail_map_v_scale(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set detail_map_v_scale(arg0) {
        wasm.__wbg_set_haloshadermodel_detail_map_v_scale(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {FunctionSource}
     */
    get u_animation_source() {
        const ret = wasm.__wbg_get_haloshadermodel_u_animation_source(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {FunctionSource} arg0
     */
    set u_animation_source(arg0) {
        wasm.__wbg_set_haloshadermodel_u_animation_source(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {AnimationFunction}
     */
    get u_animation_function() {
        const ret = wasm.__wbg_get_haloshadermodel_u_animation_function(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {AnimationFunction} arg0
     */
    set u_animation_function(arg0) {
        wasm.__wbg_set_haloshadermodel_u_animation_function(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get u_animation_period() {
        const ret = wasm.__wbg_get_haloshaderenvironment_lens_flare_spacing(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set u_animation_period(arg0) {
        wasm.__wbg_set_haloshaderenvironment_lens_flare_spacing(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get u_animation_phase() {
        const ret = wasm.__wbg_get_haloshaderenvironment_primary_detail_bitmap_scale(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set u_animation_phase(arg0) {
        wasm.__wbg_set_haloshaderenvironment_primary_detail_bitmap_scale(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get u_animation_scale() {
        const ret = wasm.__wbg_get_haloshaderenvironment_secondary_detail_bitmap_scale(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set u_animation_scale(arg0) {
        wasm.__wbg_set_haloshaderenvironment_secondary_detail_bitmap_scale(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {FunctionSource}
     */
    get v_animation_source() {
        const ret = wasm.__wbg_get_haloshadermodel_v_animation_source(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {FunctionSource} arg0
     */
    set v_animation_source(arg0) {
        wasm.__wbg_set_haloshadermodel_v_animation_source(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {AnimationFunction}
     */
    get v_animation_function() {
        const ret = wasm.__wbg_get_haloshadermodel_v_animation_function(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {AnimationFunction} arg0
     */
    set v_animation_function(arg0) {
        wasm.__wbg_set_haloshadermodel_v_animation_function(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get v_animation_period() {
        const ret = wasm.__wbg_get_haloshaderenvironment_micro_detail_bitmap_scale(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set v_animation_period(arg0) {
        wasm.__wbg_set_haloshaderenvironment_micro_detail_bitmap_scale(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get v_animation_phase() {
        const ret = wasm.__wbg_get_haloshadermodel_v_animation_phase(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set v_animation_phase(arg0) {
        wasm.__wbg_set_haloshadermodel_v_animation_phase(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get v_animation_scale() {
        const ret = wasm.__wbg_get_haloshadermodel_v_animation_scale(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set v_animation_scale(arg0) {
        wasm.__wbg_set_haloshadermodel_v_animation_scale(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {FunctionSource}
     */
    get rotation_animation_source() {
        const ret = wasm.__wbg_get_haloshadermodel_rotation_animation_source(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {FunctionSource} arg0
     */
    set rotation_animation_source(arg0) {
        wasm.__wbg_set_haloshadermodel_rotation_animation_source(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {AnimationFunction}
     */
    get rotation_animation_function() {
        const ret = wasm.__wbg_get_haloshadermodel_rotation_animation_function(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {AnimationFunction} arg0
     */
    set rotation_animation_function(arg0) {
        wasm.__wbg_set_haloshadermodel_rotation_animation_function(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get rotation_animation_period() {
        const ret = wasm.__wbg_get_haloshadermodel_rotation_animation_period(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set rotation_animation_period(arg0) {
        wasm.__wbg_set_haloshadermodel_rotation_animation_period(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get rotation_animation_phase() {
        const ret = wasm.__wbg_get_haloshaderenvironment_bump_map_scale(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set rotation_animation_phase(arg0) {
        wasm.__wbg_set_haloshaderenvironment_bump_map_scale(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get rotation_animation_scale() {
        const ret = wasm.__wbg_get_haloshaderenvironment_brightness(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set rotation_animation_scale(arg0) {
        wasm.__wbg_set_haloshaderenvironment_brightness(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {HaloPoint2D}
     */
    get rotation_animation_center() {
        const ret = wasm.__wbg_get_haloshadermodel_rotation_animation_center(this.__wbg_ptr);
        return HaloPoint2D.__wrap(ret);
    }
    /**
     * @param {HaloPoint2D} arg0
     */
    set rotation_animation_center(arg0) {
        _assertClass(arg0, HaloPoint2D);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_haloshadermodel_rotation_animation_center(this.__wbg_ptr, ptr0);
    }
    /**
     * @returns {number}
     */
    get reflection_falloff_distance() {
        const ret = wasm.__wbg_get_haloshadermodel_reflection_falloff_distance(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set reflection_falloff_distance(arg0) {
        wasm.__wbg_set_haloshadermodel_reflection_falloff_distance(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get reflection_cutoff_distance() {
        const ret = wasm.__wbg_get_haloshadermodel_reflection_cutoff_distance(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set reflection_cutoff_distance(arg0) {
        wasm.__wbg_set_haloshadermodel_reflection_cutoff_distance(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get perpendicular_brightness() {
        const ret = wasm.__wbg_get_haloshadermodel_perpendicular_brightness(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set perpendicular_brightness(arg0) {
        wasm.__wbg_set_haloshadermodel_perpendicular_brightness(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {HaloColorRGB}
     */
    get perpendicular_tint_color() {
        const ret = wasm.__wbg_get_haloshadermodel_perpendicular_tint_color(this.__wbg_ptr);
        return HaloColorRGB.__wrap(ret);
    }
    /**
     * @param {HaloColorRGB} arg0
     */
    set perpendicular_tint_color(arg0) {
        _assertClass(arg0, HaloColorRGB);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_haloshadermodel_perpendicular_tint_color(this.__wbg_ptr, ptr0);
    }
    /**
     * @returns {number}
     */
    get parallel_brightness() {
        const ret = wasm.__wbg_get_haloshaderenvironment_parallel_brightness(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set parallel_brightness(arg0) {
        wasm.__wbg_set_haloshaderenvironment_parallel_brightness(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {HaloColorRGB}
     */
    get parallel_tint_color() {
        const ret = wasm.__wbg_get_haloshadermodel_parallel_tint_color(this.__wbg_ptr);
        return HaloColorRGB.__wrap(ret);
    }
    /**
     * @param {HaloColorRGB} arg0
     */
    set parallel_tint_color(arg0) {
        _assertClass(arg0, HaloColorRGB);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_haloshadermodel_parallel_tint_color(this.__wbg_ptr, ptr0);
    }
    /**
     * @returns {HaloTagDependency}
     */
    get reflection_cube_map() {
        const ret = wasm.__wbg_get_haloshaderenvironment_secondary_detail_bitmap(this.__wbg_ptr);
        return HaloTagDependency.__wrap(ret);
    }
    /**
     * @param {HaloTagDependency} arg0
     */
    set reflection_cube_map(arg0) {
        _assertClass(arg0, HaloTagDependency);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_haloshaderenvironment_secondary_detail_bitmap(this.__wbg_ptr, ptr0);
    }
}

const HaloShaderTransparencyChicagoFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_haloshadertransparencychicago_free(ptr >>> 0, 1));

export class HaloShaderTransparencyChicago {

    static __wrap(ptr) {
        ptr = ptr >>> 0;
        const obj = Object.create(HaloShaderTransparencyChicago.prototype);
        obj.__wbg_ptr = ptr;
        HaloShaderTransparencyChicagoFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }

    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        HaloShaderTransparencyChicagoFinalization.unregister(this);
        return ptr;
    }

    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_haloshadertransparencychicago_free(ptr, 0);
    }
    /**
     * @returns {number}
     */
    get radiosity_flags() {
        const ret = wasm.__wbg_get_haloshadertransparencychicago_radiosity_flags(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set radiosity_flags(arg0) {
        wasm.__wbg_set_haloshadertransparencychicago_radiosity_flags(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {RadiosityDetailLevel}
     */
    get radiosity_detail_level() {
        const ret = wasm.__wbg_get_haloshadertransparencychicago_radiosity_detail_level(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {RadiosityDetailLevel} arg0
     */
    set radiosity_detail_level(arg0) {
        wasm.__wbg_set_haloshadertransparencychicago_radiosity_detail_level(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get radiosity_light_power() {
        const ret = wasm.__wbg_get_haloshadertransparencychicago_radiosity_light_power(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set radiosity_light_power(arg0) {
        wasm.__wbg_set_haloshadertransparencychicago_radiosity_light_power(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {HaloColorRGB}
     */
    get radiosity_light_color() {
        const ret = wasm.__wbg_get_haloshadertransparencychicago_radiosity_light_color(this.__wbg_ptr);
        return HaloColorRGB.__wrap(ret);
    }
    /**
     * @param {HaloColorRGB} arg0
     */
    set radiosity_light_color(arg0) {
        _assertClass(arg0, HaloColorRGB);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_haloshadertransparencychicago_radiosity_light_color(this.__wbg_ptr, ptr0);
    }
    /**
     * @returns {HaloColorRGB}
     */
    get radiosity_tint_color() {
        const ret = wasm.__wbg_get_halobsp_default_ambient_color(this.__wbg_ptr);
        return HaloColorRGB.__wrap(ret);
    }
    /**
     * @param {HaloColorRGB} arg0
     */
    set radiosity_tint_color(arg0) {
        _assertClass(arg0, HaloColorRGB);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_halobsp_default_ambient_color(this.__wbg_ptr, ptr0);
    }
    /**
     * @returns {number}
     */
    get numeric_counter_limit() {
        const ret = wasm.__wbg_get_haloshadertransparencychicago_numeric_counter_limit(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set numeric_counter_limit(arg0) {
        wasm.__wbg_set_haloshadertransparencychicago_numeric_counter_limit(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get flags() {
        const ret = wasm.__wbg_get_haloshadertransparencychicago_flags(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set flags(arg0) {
        wasm.__wbg_set_haloshadertransparencychicago_flags(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {ShaderTransparentGenericMapType}
     */
    get first_map_type() {
        const ret = wasm.__wbg_get_haloshadertransparencychicago_first_map_type(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {ShaderTransparentGenericMapType} arg0
     */
    set first_map_type(arg0) {
        wasm.__wbg_set_haloshadertransparencychicago_first_map_type(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {FramebufferBlendFunction}
     */
    get framebuffer_blend_function() {
        const ret = wasm.__wbg_get_haloshadertransparencychicago_framebuffer_blend_function(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {FramebufferBlendFunction} arg0
     */
    set framebuffer_blend_function(arg0) {
        wasm.__wbg_set_haloshadertransparencychicago_framebuffer_blend_function(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {FramebufferFadeMode}
     */
    get framebuffer_fade_mode() {
        const ret = wasm.__wbg_get_haloshadertransparencychicago_framebuffer_fade_mode(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {FramebufferFadeMode} arg0
     */
    set framebuffer_fade_mode(arg0) {
        wasm.__wbg_set_haloshadertransparencychicago_framebuffer_fade_mode(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {FunctionSource}
     */
    get framebuffer_fade_source() {
        const ret = wasm.__wbg_get_haloshadertransparencychicago_framebuffer_fade_source(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {FunctionSource} arg0
     */
    set framebuffer_fade_source(arg0) {
        wasm.__wbg_set_haloshadertransparencychicago_framebuffer_fade_source(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get lens_flare_spacing() {
        const ret = wasm.__wbg_get_haloshadertransparencychicago_lens_flare_spacing(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set lens_flare_spacing(arg0) {
        wasm.__wbg_set_haloshadertransparencychicago_lens_flare_spacing(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {HaloTagDependency}
     */
    get lens_flare() {
        const ret = wasm.__wbg_get_halobsp_lightmaps_bitmap(this.__wbg_ptr);
        return HaloTagDependency.__wrap(ret);
    }
    /**
     * @param {HaloTagDependency} arg0
     */
    set lens_flare(arg0) {
        _assertClass(arg0, HaloTagDependency);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_halobsp_lightmaps_bitmap(this.__wbg_ptr, ptr0);
    }
    /**
     * @returns {HaloShaderTransparentChicagoBitmap[]}
     */
    get_bitmaps() {
        const ret = wasm.haloshadertransparencychicago_get_bitmaps(this.__wbg_ptr);
        var v1 = getArrayJsValueFromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        return v1;
    }
}

const HaloShaderTransparencyGenericFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_haloshadertransparencygeneric_free(ptr >>> 0, 1));

export class HaloShaderTransparencyGeneric {

    static __wrap(ptr) {
        ptr = ptr >>> 0;
        const obj = Object.create(HaloShaderTransparencyGeneric.prototype);
        obj.__wbg_ptr = ptr;
        HaloShaderTransparencyGenericFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }

    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        HaloShaderTransparencyGenericFinalization.unregister(this);
        return ptr;
    }

    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_haloshadertransparencygeneric_free(ptr, 0);
    }
    /**
     * @returns {number}
     */
    get radiosity_flags() {
        const ret = wasm.__wbg_get_haloshadertransparencygeneric_radiosity_flags(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set radiosity_flags(arg0) {
        wasm.__wbg_set_haloshadertransparencygeneric_radiosity_flags(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {RadiosityDetailLevel}
     */
    get radiosity_detail_level() {
        const ret = wasm.__wbg_get_haloshadertransparencygeneric_radiosity_detail_level(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {RadiosityDetailLevel} arg0
     */
    set radiosity_detail_level(arg0) {
        wasm.__wbg_set_haloshadertransparencygeneric_radiosity_detail_level(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get radiosity_light_power() {
        const ret = wasm.__wbg_get_haloshadertransparencygeneric_radiosity_light_power(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set radiosity_light_power(arg0) {
        wasm.__wbg_set_haloshadertransparencygeneric_radiosity_light_power(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {HaloColorRGB}
     */
    get radiosity_light_color() {
        const ret = wasm.__wbg_get_haloshadermodel_radiosity_tint_color(this.__wbg_ptr);
        return HaloColorRGB.__wrap(ret);
    }
    /**
     * @param {HaloColorRGB} arg0
     */
    set radiosity_light_color(arg0) {
        _assertClass(arg0, HaloColorRGB);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_haloshadermodel_radiosity_tint_color(this.__wbg_ptr, ptr0);
    }
    /**
     * @returns {HaloColorRGB}
     */
    get radiosity_tint_color() {
        const ret = wasm.__wbg_get_haloshadertransparencygeneric_radiosity_tint_color(this.__wbg_ptr);
        return HaloColorRGB.__wrap(ret);
    }
    /**
     * @param {HaloColorRGB} arg0
     */
    set radiosity_tint_color(arg0) {
        _assertClass(arg0, HaloColorRGB);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_haloshadertransparencygeneric_radiosity_tint_color(this.__wbg_ptr, ptr0);
    }
    /**
     * @returns {number}
     */
    get numeric_counter_limit() {
        const ret = wasm.__wbg_get_haloshadertransparencygeneric_numeric_counter_limit(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set numeric_counter_limit(arg0) {
        wasm.__wbg_set_haloshadertransparencygeneric_numeric_counter_limit(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get flags() {
        const ret = wasm.__wbg_get_haloshadertransparencygeneric_flags(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set flags(arg0) {
        wasm.__wbg_set_haloshadertransparencygeneric_flags(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {ShaderTransparentGenericMapType}
     */
    get first_map_type() {
        const ret = wasm.__wbg_get_haloshadertransparencygeneric_first_map_type(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {ShaderTransparentGenericMapType} arg0
     */
    set first_map_type(arg0) {
        wasm.__wbg_set_haloshadertransparencygeneric_first_map_type(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {FramebufferBlendFunction}
     */
    get framebuffer_blend_function() {
        const ret = wasm.__wbg_get_haloshadertransparencygeneric_framebuffer_blend_function(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {FramebufferBlendFunction} arg0
     */
    set framebuffer_blend_function(arg0) {
        wasm.__wbg_set_haloshadertransparencygeneric_framebuffer_blend_function(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {FramebufferFadeMode}
     */
    get framebuffer_fade_mode() {
        const ret = wasm.__wbg_get_haloshadertransparencygeneric_framebuffer_fade_mode(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {FramebufferFadeMode} arg0
     */
    set framebuffer_fade_mode(arg0) {
        wasm.__wbg_set_haloshadertransparencygeneric_framebuffer_fade_mode(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {FunctionSource}
     */
    get framebuffer_fade_source() {
        const ret = wasm.__wbg_get_haloshadertransparencygeneric_framebuffer_fade_source(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {FunctionSource} arg0
     */
    set framebuffer_fade_source(arg0) {
        wasm.__wbg_set_haloshadertransparencygeneric_framebuffer_fade_source(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get lens_flare_spacing() {
        const ret = wasm.__wbg_get_haloshadertransparencygeneric_lens_flare_spacing(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set lens_flare_spacing(arg0) {
        wasm.__wbg_set_haloshadertransparencygeneric_lens_flare_spacing(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {HaloTagDependency}
     */
    get lens_flare() {
        const ret = wasm.__wbg_get_halobsp_lightmaps_bitmap(this.__wbg_ptr);
        return HaloTagDependency.__wrap(ret);
    }
    /**
     * @param {HaloTagDependency} arg0
     */
    set lens_flare(arg0) {
        _assertClass(arg0, HaloTagDependency);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_halobsp_lightmaps_bitmap(this.__wbg_ptr, ptr0);
    }
    /**
     * @returns {HaloShaderTransparentGenericStage[]}
     */
    get_stages() {
        const ret = wasm.haloshadertransparencygeneric_get_stages(this.__wbg_ptr);
        var v1 = getArrayJsValueFromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        return v1;
    }
    /**
     * @returns {HaloShaderTransparentGenericMap[]}
     */
    get_bitmaps() {
        const ret = wasm.haloshadertransparencygeneric_get_bitmaps(this.__wbg_ptr);
        var v1 = getArrayJsValueFromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        return v1;
    }
}

const HaloShaderTransparentChicagoBitmapFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_haloshadertransparentchicagobitmap_free(ptr >>> 0, 1));

export class HaloShaderTransparentChicagoBitmap {

    static __wrap(ptr) {
        ptr = ptr >>> 0;
        const obj = Object.create(HaloShaderTransparentChicagoBitmap.prototype);
        obj.__wbg_ptr = ptr;
        HaloShaderTransparentChicagoBitmapFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }

    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        HaloShaderTransparentChicagoBitmapFinalization.unregister(this);
        return ptr;
    }

    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_haloshadertransparentchicagobitmap_free(ptr, 0);
    }
    /**
     * @returns {number}
     */
    get flags() {
        const ret = wasm.__wbg_get_haloshadertransparentchicagobitmap_flags(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set flags(arg0) {
        wasm.__wbg_set_haloshadertransparentchicagobitmap_flags(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {ShaderTransparentChicagoColorFunction}
     */
    get color_function() {
        const ret = wasm.__wbg_get_haloshadertransparentchicagobitmap_color_function(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {ShaderTransparentChicagoColorFunction} arg0
     */
    set color_function(arg0) {
        wasm.__wbg_set_haloshadertransparentchicagobitmap_color_function(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {ShaderTransparentChicagoColorFunction}
     */
    get alpha_function() {
        const ret = wasm.__wbg_get_haloshadertransparentchicagobitmap_alpha_function(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {ShaderTransparentChicagoColorFunction} arg0
     */
    set alpha_function(arg0) {
        wasm.__wbg_set_haloshadertransparentchicagobitmap_alpha_function(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get map_u_scale() {
        const ret = wasm.__wbg_get_haloshadertransparentchicagobitmap_map_u_scale(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set map_u_scale(arg0) {
        wasm.__wbg_set_haloshadertransparentchicagobitmap_map_u_scale(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get map_v_scale() {
        const ret = wasm.__wbg_get_haloshadertransparentchicagobitmap_map_v_scale(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set map_v_scale(arg0) {
        wasm.__wbg_set_haloshadertransparentchicagobitmap_map_v_scale(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get map_u_offset() {
        const ret = wasm.__wbg_get_haloshadertransparentchicagobitmap_map_u_offset(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set map_u_offset(arg0) {
        wasm.__wbg_set_haloshadertransparentchicagobitmap_map_u_offset(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get map_v_offset() {
        const ret = wasm.__wbg_get_haloshadertransparentchicagobitmap_map_v_offset(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set map_v_offset(arg0) {
        wasm.__wbg_set_haloshadertransparentchicagobitmap_map_v_offset(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get map_rotation() {
        const ret = wasm.__wbg_get_haloscenery_bounding_radius(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set map_rotation(arg0) {
        wasm.__wbg_set_haloscenery_bounding_radius(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get mipmap_bias() {
        const ret = wasm.__wbg_get_haloshadertransparentchicagobitmap_mipmap_bias(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set mipmap_bias(arg0) {
        wasm.__wbg_set_haloshadertransparentchicagobitmap_mipmap_bias(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {HaloTagDependency}
     */
    get bitmap() {
        const ret = wasm.__wbg_get_halobsp_lightmaps_bitmap(this.__wbg_ptr);
        return HaloTagDependency.__wrap(ret);
    }
    /**
     * @param {HaloTagDependency} arg0
     */
    set bitmap(arg0) {
        _assertClass(arg0, HaloTagDependency);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_halobsp_lightmaps_bitmap(this.__wbg_ptr, ptr0);
    }
    /**
     * @returns {FunctionSource}
     */
    get u_animation_source() {
        const ret = wasm.__wbg_get_haloshadertransparentchicagobitmap_u_animation_source(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {FunctionSource} arg0
     */
    set u_animation_source(arg0) {
        wasm.__wbg_set_haloshadertransparentchicagobitmap_u_animation_source(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {AnimationFunction}
     */
    get u_animation_function() {
        const ret = wasm.__wbg_get_haloshadertransparentchicagobitmap_u_animation_function(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {AnimationFunction} arg0
     */
    set u_animation_function(arg0) {
        wasm.__wbg_set_haloshadertransparentchicagobitmap_u_animation_function(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get u_animation_period() {
        const ret = wasm.__wbg_get_halobitmap__detail_fade_factor(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set u_animation_period(arg0) {
        wasm.__wbg_set_halobitmap__detail_fade_factor(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get u_animation_phase() {
        const ret = wasm.__wbg_get_halobitmap__sharpen_amount(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set u_animation_phase(arg0) {
        wasm.__wbg_set_halobitmap__sharpen_amount(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get u_animation_scale() {
        const ret = wasm.__wbg_get_halobitmap__bump_height(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set u_animation_scale(arg0) {
        wasm.__wbg_set_halobitmap__bump_height(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {FunctionSource}
     */
    get v_animation_source() {
        const ret = wasm.__wbg_get_haloshadertransparentchicagobitmap_v_animation_source(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {FunctionSource} arg0
     */
    set v_animation_source(arg0) {
        wasm.__wbg_set_haloshadertransparentchicagobitmap_v_animation_source(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {AnimationFunction}
     */
    get v_animation_function() {
        const ret = wasm.__wbg_get_haloshadertransparentchicagobitmap_v_animation_function(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {AnimationFunction} arg0
     */
    set v_animation_function(arg0) {
        wasm.__wbg_set_haloshadertransparentchicagobitmap_v_animation_function(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get v_animation_period() {
        const ret = wasm.__wbg_get_haloshadertransparentchicagobitmap_v_animation_period(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set v_animation_period(arg0) {
        wasm.__wbg_set_haloshadertransparentchicagobitmap_v_animation_period(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get v_animation_phase() {
        const ret = wasm.__wbg_get_haloshadertransparencychicago_radiosity_light_power(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set v_animation_phase(arg0) {
        wasm.__wbg_set_haloshadertransparencychicago_radiosity_light_power(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get v_animation_scale() {
        const ret = wasm.__wbg_get_halobitmap__blur_filter_size(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set v_animation_scale(arg0) {
        wasm.__wbg_set_halobitmap__blur_filter_size(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {FunctionSource}
     */
    get rotation_animation_source() {
        const ret = wasm.__wbg_get_haloshadertransparentchicagobitmap_rotation_animation_source(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {FunctionSource} arg0
     */
    set rotation_animation_source(arg0) {
        wasm.__wbg_set_haloshadertransparentchicagobitmap_rotation_animation_source(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {AnimationFunction}
     */
    get rotation_animation_function() {
        const ret = wasm.__wbg_get_haloshadertransparentchicagobitmap_rotation_animation_function(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {AnimationFunction} arg0
     */
    set rotation_animation_function(arg0) {
        wasm.__wbg_set_haloshadertransparentchicagobitmap_rotation_animation_function(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get rotation_animation_period() {
        const ret = wasm.__wbg_get_halobitmap__alpha_bias(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set rotation_animation_period(arg0) {
        wasm.__wbg_set_halobitmap__alpha_bias(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get rotation_animation_phase() {
        const ret = wasm.__wbg_get_haloshadertransparentchicagobitmap_rotation_animation_phase(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set rotation_animation_phase(arg0) {
        wasm.__wbg_set_haloshadertransparentchicagobitmap_rotation_animation_phase(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get rotation_animation_scale() {
        const ret = wasm.__wbg_get_haloshadertransparentchicagobitmap_rotation_animation_scale(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set rotation_animation_scale(arg0) {
        wasm.__wbg_set_haloshadertransparentchicagobitmap_rotation_animation_scale(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {HaloPoint2D}
     */
    get rotation_animation_center() {
        const ret = wasm.__wbg_get_haloshadertransparentchicagobitmap_rotation_animation_center(this.__wbg_ptr);
        return HaloPoint2D.__wrap(ret);
    }
    /**
     * @param {HaloPoint2D} arg0
     */
    set rotation_animation_center(arg0) {
        _assertClass(arg0, HaloPoint2D);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_haloshadertransparentchicagobitmap_rotation_animation_center(this.__wbg_ptr, ptr0);
    }
}

const HaloShaderTransparentGenericMapFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_haloshadertransparentgenericmap_free(ptr >>> 0, 1));

export class HaloShaderTransparentGenericMap {

    static __wrap(ptr) {
        ptr = ptr >>> 0;
        const obj = Object.create(HaloShaderTransparentGenericMap.prototype);
        obj.__wbg_ptr = ptr;
        HaloShaderTransparentGenericMapFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }

    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        HaloShaderTransparentGenericMapFinalization.unregister(this);
        return ptr;
    }

    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_haloshadertransparentgenericmap_free(ptr, 0);
    }
    /**
     * @returns {number}
     */
    get flags() {
        const ret = wasm.__wbg_get_haloshadertransparentgenericmap_flags(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set flags(arg0) {
        wasm.__wbg_set_haloshadertransparentgenericmap_flags(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get map_u_scale() {
        const ret = wasm.__wbg_get_haloshadertransparentchicagobitmap_map_u_scale(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set map_u_scale(arg0) {
        wasm.__wbg_set_haloshadertransparentchicagobitmap_map_u_scale(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get map_v_scale() {
        const ret = wasm.__wbg_get_haloshadertransparentchicagobitmap_map_v_scale(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set map_v_scale(arg0) {
        wasm.__wbg_set_haloshadertransparentchicagobitmap_map_v_scale(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get map_u_offset() {
        const ret = wasm.__wbg_get_haloshadertransparentchicagobitmap_map_u_offset(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set map_u_offset(arg0) {
        wasm.__wbg_set_haloshadertransparentchicagobitmap_map_u_offset(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get map_v_offset() {
        const ret = wasm.__wbg_get_haloshadertransparentchicagobitmap_map_v_offset(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set map_v_offset(arg0) {
        wasm.__wbg_set_haloshadertransparentchicagobitmap_map_v_offset(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get map_rotation() {
        const ret = wasm.__wbg_get_haloscenery_bounding_radius(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set map_rotation(arg0) {
        wasm.__wbg_set_haloscenery_bounding_radius(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get mipmap_bias() {
        const ret = wasm.__wbg_get_haloshadertransparentchicagobitmap_mipmap_bias(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set mipmap_bias(arg0) {
        wasm.__wbg_set_haloshadertransparentchicagobitmap_mipmap_bias(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {HaloTagDependency}
     */
    get bitmap() {
        const ret = wasm.__wbg_get_halobsp_lightmaps_bitmap(this.__wbg_ptr);
        return HaloTagDependency.__wrap(ret);
    }
    /**
     * @param {HaloTagDependency} arg0
     */
    set bitmap(arg0) {
        _assertClass(arg0, HaloTagDependency);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_halobsp_lightmaps_bitmap(this.__wbg_ptr, ptr0);
    }
    /**
     * @returns {FunctionSource}
     */
    get u_animation_source() {
        const ret = wasm.__wbg_get_haloshadertransparentchicagobitmap_u_animation_source(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {FunctionSource} arg0
     */
    set u_animation_source(arg0) {
        wasm.__wbg_set_haloshadertransparentchicagobitmap_u_animation_source(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {AnimationFunction}
     */
    get u_animation_function() {
        const ret = wasm.__wbg_get_haloshadertransparentchicagobitmap_u_animation_function(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {AnimationFunction} arg0
     */
    set u_animation_function(arg0) {
        wasm.__wbg_set_haloshadertransparentchicagobitmap_u_animation_function(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get u_animation_period() {
        const ret = wasm.__wbg_get_halobitmap__detail_fade_factor(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set u_animation_period(arg0) {
        wasm.__wbg_set_halobitmap__detail_fade_factor(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get u_animation_phase() {
        const ret = wasm.__wbg_get_halobitmap__sharpen_amount(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set u_animation_phase(arg0) {
        wasm.__wbg_set_halobitmap__sharpen_amount(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get u_animation_scale() {
        const ret = wasm.__wbg_get_halobitmap__bump_height(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set u_animation_scale(arg0) {
        wasm.__wbg_set_halobitmap__bump_height(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {FunctionSource}
     */
    get v_animation_source() {
        const ret = wasm.__wbg_get_haloshadertransparentchicagobitmap_v_animation_source(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {FunctionSource} arg0
     */
    set v_animation_source(arg0) {
        wasm.__wbg_set_haloshadertransparentchicagobitmap_v_animation_source(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {AnimationFunction}
     */
    get v_animation_function() {
        const ret = wasm.__wbg_get_haloshadertransparentchicagobitmap_v_animation_function(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {AnimationFunction} arg0
     */
    set v_animation_function(arg0) {
        wasm.__wbg_set_haloshadertransparentchicagobitmap_v_animation_function(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get v_animation_period() {
        const ret = wasm.__wbg_get_haloshadertransparentchicagobitmap_v_animation_period(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set v_animation_period(arg0) {
        wasm.__wbg_set_haloshadertransparentchicagobitmap_v_animation_period(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get v_animation_phase() {
        const ret = wasm.__wbg_get_haloshadertransparencychicago_radiosity_light_power(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set v_animation_phase(arg0) {
        wasm.__wbg_set_haloshadertransparencychicago_radiosity_light_power(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get v_animation_scale() {
        const ret = wasm.__wbg_get_halobitmap__blur_filter_size(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set v_animation_scale(arg0) {
        wasm.__wbg_set_halobitmap__blur_filter_size(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {FunctionSource}
     */
    get rotation_animation_source() {
        const ret = wasm.__wbg_get_haloshadertransparentchicagobitmap_rotation_animation_source(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {FunctionSource} arg0
     */
    set rotation_animation_source(arg0) {
        wasm.__wbg_set_haloshadertransparentchicagobitmap_rotation_animation_source(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {AnimationFunction}
     */
    get rotation_animation_function() {
        const ret = wasm.__wbg_get_haloshadertransparentchicagobitmap_rotation_animation_function(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {AnimationFunction} arg0
     */
    set rotation_animation_function(arg0) {
        wasm.__wbg_set_haloshadertransparentchicagobitmap_rotation_animation_function(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get rotation_animation_period() {
        const ret = wasm.__wbg_get_halobitmap__alpha_bias(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set rotation_animation_period(arg0) {
        wasm.__wbg_set_halobitmap__alpha_bias(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get rotation_animation_phase() {
        const ret = wasm.__wbg_get_haloshadertransparentchicagobitmap_rotation_animation_phase(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set rotation_animation_phase(arg0) {
        wasm.__wbg_set_haloshadertransparentchicagobitmap_rotation_animation_phase(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get rotation_animation_scale() {
        const ret = wasm.__wbg_get_haloshadertransparentchicagobitmap_rotation_animation_scale(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set rotation_animation_scale(arg0) {
        wasm.__wbg_set_haloshadertransparentchicagobitmap_rotation_animation_scale(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {HaloPoint2D}
     */
    get rotation_animation_center() {
        const ret = wasm.__wbg_get_haloshadertransparentchicagobitmap_rotation_animation_center(this.__wbg_ptr);
        return HaloPoint2D.__wrap(ret);
    }
    /**
     * @param {HaloPoint2D} arg0
     */
    set rotation_animation_center(arg0) {
        _assertClass(arg0, HaloPoint2D);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_haloshadertransparentchicagobitmap_rotation_animation_center(this.__wbg_ptr, ptr0);
    }
}

const HaloShaderTransparentGenericStageFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_haloshadertransparentgenericstage_free(ptr >>> 0, 1));

export class HaloShaderTransparentGenericStage {

    static __wrap(ptr) {
        ptr = ptr >>> 0;
        const obj = Object.create(HaloShaderTransparentGenericStage.prototype);
        obj.__wbg_ptr = ptr;
        HaloShaderTransparentGenericStageFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }

    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        HaloShaderTransparentGenericStageFinalization.unregister(this);
        return ptr;
    }

    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_haloshadertransparentgenericstage_free(ptr, 0);
    }
    /**
     * @returns {number}
     */
    get flags() {
        const ret = wasm.__wbg_get_haloshadertransparentgenericstage_flags(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set flags(arg0) {
        wasm.__wbg_set_haloshadertransparentgenericstage_flags(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {FunctionSource}
     */
    get color0_source() {
        const ret = wasm.__wbg_get_haloshadertransparentgenericstage_color0_source(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {FunctionSource} arg0
     */
    set color0_source(arg0) {
        wasm.__wbg_set_haloshadertransparentgenericstage_color0_source(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {AnimationFunction}
     */
    get color0_animation_function() {
        const ret = wasm.__wbg_get_haloshadertransparentgenericstage_color0_animation_function(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {AnimationFunction} arg0
     */
    set color0_animation_function(arg0) {
        wasm.__wbg_set_haloshadertransparentgenericstage_color0_animation_function(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get color0_animation_period() {
        const ret = wasm.__wbg_get_halobitmap__bump_height(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set color0_animation_period(arg0) {
        wasm.__wbg_set_halobitmap__bump_height(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {HaloColorARGB}
     */
    get color0_animation_lower_bound() {
        const ret = wasm.__wbg_get_haloshadertransparentgenericstage_color0_animation_lower_bound(this.__wbg_ptr);
        return HaloColorARGB.__wrap(ret);
    }
    /**
     * @param {HaloColorARGB} arg0
     */
    set color0_animation_lower_bound(arg0) {
        _assertClass(arg0, HaloColorARGB);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_haloshadertransparentgenericstage_color0_animation_lower_bound(this.__wbg_ptr, ptr0);
    }
    /**
     * @returns {HaloColorARGB}
     */
    get color0_animation_upper_bound() {
        const ret = wasm.__wbg_get_haloshadertransparentgenericstage_color0_animation_upper_bound(this.__wbg_ptr);
        return HaloColorARGB.__wrap(ret);
    }
    /**
     * @param {HaloColorARGB} arg0
     */
    set color0_animation_upper_bound(arg0) {
        _assertClass(arg0, HaloColorARGB);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_haloshadertransparentgenericstage_color0_animation_upper_bound(this.__wbg_ptr, ptr0);
    }
    /**
     * @returns {HaloColorARGB}
     */
    get color1() {
        const ret = wasm.__wbg_get_haloshadertransparentgenericstage_color1(this.__wbg_ptr);
        return HaloColorARGB.__wrap(ret);
    }
    /**
     * @param {HaloColorARGB} arg0
     */
    set color1(arg0) {
        _assertClass(arg0, HaloColorARGB);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_haloshadertransparentgenericstage_color1(this.__wbg_ptr, ptr0);
    }
    /**
     * @returns {ShaderInput}
     */
    get input_a() {
        const ret = wasm.__wbg_get_haloshadertransparentgenericstage_input_a(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {ShaderInput} arg0
     */
    set input_a(arg0) {
        wasm.__wbg_set_haloshadertransparentgenericstage_input_a(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {ShaderMapping}
     */
    get input_a_mapping() {
        const ret = wasm.__wbg_get_haloshadertransparentgenericstage_input_a_mapping(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {ShaderMapping} arg0
     */
    set input_a_mapping(arg0) {
        wasm.__wbg_set_haloshadertransparentgenericstage_input_a_mapping(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {ShaderInput}
     */
    get input_b() {
        const ret = wasm.__wbg_get_haloshadertransparentgenericstage_input_b(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {ShaderInput} arg0
     */
    set input_b(arg0) {
        wasm.__wbg_set_haloshadertransparentgenericstage_input_b(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {ShaderMapping}
     */
    get input_b_mapping() {
        const ret = wasm.__wbg_get_haloshadertransparentgenericstage_input_b_mapping(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {ShaderMapping} arg0
     */
    set input_b_mapping(arg0) {
        wasm.__wbg_set_haloshadertransparentgenericstage_input_b_mapping(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {ShaderInput}
     */
    get input_c() {
        const ret = wasm.__wbg_get_haloshadertransparentgenericstage_input_c(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {ShaderInput} arg0
     */
    set input_c(arg0) {
        wasm.__wbg_set_haloshadertransparentgenericstage_input_c(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {ShaderMapping}
     */
    get input_c_mapping() {
        const ret = wasm.__wbg_get_haloshadertransparentgenericstage_input_c_mapping(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {ShaderMapping} arg0
     */
    set input_c_mapping(arg0) {
        wasm.__wbg_set_haloshadertransparentgenericstage_input_c_mapping(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {ShaderInput}
     */
    get input_d() {
        const ret = wasm.__wbg_get_haloshadertransparentgenericstage_input_d(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {ShaderInput} arg0
     */
    set input_d(arg0) {
        wasm.__wbg_set_haloshadertransparentgenericstage_input_d(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {ShaderMapping}
     */
    get input_d_mapping() {
        const ret = wasm.__wbg_get_haloshadertransparentgenericstage_input_d_mapping(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {ShaderMapping} arg0
     */
    set input_d_mapping(arg0) {
        wasm.__wbg_set_haloshadertransparentgenericstage_input_d_mapping(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {ShaderOutput}
     */
    get output_ab() {
        const ret = wasm.__wbg_get_haloshadertransparentgenericstage_output_ab(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {ShaderOutput} arg0
     */
    set output_ab(arg0) {
        wasm.__wbg_set_haloshadertransparentgenericstage_output_ab(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {ShaderOutputFunction}
     */
    get output_ab_function() {
        const ret = wasm.__wbg_get_haloshadertransparentgenericstage_output_ab_function(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {ShaderOutputFunction} arg0
     */
    set output_ab_function(arg0) {
        wasm.__wbg_set_haloshadertransparentgenericstage_output_ab_function(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {ShaderOutput}
     */
    get output_cd() {
        const ret = wasm.__wbg_get_haloshadertransparentgenericstage_output_cd(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {ShaderOutput} arg0
     */
    set output_cd(arg0) {
        wasm.__wbg_set_haloshadertransparentgenericstage_output_cd(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {ShaderOutputFunction}
     */
    get output_cd_function() {
        const ret = wasm.__wbg_get_haloshadertransparentgenericstage_output_cd_function(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {ShaderOutputFunction} arg0
     */
    set output_cd_function(arg0) {
        wasm.__wbg_set_haloshadertransparentgenericstage_output_cd_function(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {ShaderOutput}
     */
    get output_ab_cd_mux_sum() {
        const ret = wasm.__wbg_get_haloshadertransparentgenericstage_output_ab_cd_mux_sum(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {ShaderOutput} arg0
     */
    set output_ab_cd_mux_sum(arg0) {
        wasm.__wbg_set_haloshadertransparentgenericstage_output_ab_cd_mux_sum(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {ShaderOutputMapping}
     */
    get output_mapping_color() {
        const ret = wasm.__wbg_get_haloshadertransparentgenericstage_output_mapping_color(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {ShaderOutputMapping} arg0
     */
    set output_mapping_color(arg0) {
        wasm.__wbg_set_haloshadertransparentgenericstage_output_mapping_color(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {ShaderAlphaInput}
     */
    get input_a_alpha() {
        const ret = wasm.__wbg_get_haloshadertransparentgenericstage_input_a_alpha(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {ShaderAlphaInput} arg0
     */
    set input_a_alpha(arg0) {
        wasm.__wbg_set_haloshadertransparentgenericstage_input_a_alpha(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {ShaderMapping}
     */
    get input_a_mapping_alpha() {
        const ret = wasm.__wbg_get_haloshadertransparentgenericstage_input_a_mapping_alpha(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {ShaderMapping} arg0
     */
    set input_a_mapping_alpha(arg0) {
        wasm.__wbg_set_haloshadertransparentgenericstage_input_a_mapping_alpha(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {ShaderAlphaInput}
     */
    get input_b_alpha() {
        const ret = wasm.__wbg_get_haloshadertransparentgenericstage_input_b_alpha(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {ShaderAlphaInput} arg0
     */
    set input_b_alpha(arg0) {
        wasm.__wbg_set_haloshadertransparentgenericstage_input_b_alpha(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {ShaderMapping}
     */
    get input_b_mapping_alpha() {
        const ret = wasm.__wbg_get_haloshadertransparentgenericstage_input_b_mapping_alpha(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {ShaderMapping} arg0
     */
    set input_b_mapping_alpha(arg0) {
        wasm.__wbg_set_haloshadertransparentgenericstage_input_b_mapping_alpha(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {ShaderAlphaInput}
     */
    get input_c_alpha() {
        const ret = wasm.__wbg_get_haloshadertransparentgenericstage_input_c_alpha(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {ShaderAlphaInput} arg0
     */
    set input_c_alpha(arg0) {
        wasm.__wbg_set_haloshadertransparentgenericstage_input_c_alpha(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {ShaderMapping}
     */
    get input_c_mapping_alpha() {
        const ret = wasm.__wbg_get_haloshadertransparencychicago_framebuffer_blend_function(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {ShaderMapping} arg0
     */
    set input_c_mapping_alpha(arg0) {
        wasm.__wbg_set_haloshadertransparencychicago_framebuffer_blend_function(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {ShaderAlphaInput}
     */
    get input_d_alpha() {
        const ret = wasm.__wbg_get_haloshadertransparentgenericstage_input_d_alpha(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {ShaderAlphaInput} arg0
     */
    set input_d_alpha(arg0) {
        wasm.__wbg_set_haloshadertransparentgenericstage_input_d_alpha(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {ShaderMapping}
     */
    get input_d_mapping_alpha() {
        const ret = wasm.__wbg_get_haloshadertransparentgenericstage_input_d_mapping_alpha(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {ShaderMapping} arg0
     */
    set input_d_mapping_alpha(arg0) {
        wasm.__wbg_set_haloshadertransparentgenericstage_input_d_mapping_alpha(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {ShaderOutput}
     */
    get output_ab_alpha() {
        const ret = wasm.__wbg_get_haloshadertransparentgenericstage_output_ab_alpha(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {ShaderOutput} arg0
     */
    set output_ab_alpha(arg0) {
        wasm.__wbg_set_haloshadertransparentgenericstage_output_ab_alpha(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {ShaderOutput}
     */
    get output_cd_alpha() {
        const ret = wasm.__wbg_get_haloshadertransparentgenericstage_output_cd_alpha(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {ShaderOutput} arg0
     */
    set output_cd_alpha(arg0) {
        wasm.__wbg_set_haloshadertransparentgenericstage_output_cd_alpha(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {ShaderOutput}
     */
    get output_ab_cd_mux_sum_alpha() {
        const ret = wasm.__wbg_get_haloshadertransparentgenericstage_output_ab_cd_mux_sum_alpha(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {ShaderOutput} arg0
     */
    set output_ab_cd_mux_sum_alpha(arg0) {
        wasm.__wbg_set_haloshadertransparentgenericstage_output_ab_cd_mux_sum_alpha(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {ShaderOutputMapping}
     */
    get output_mapping_alpha() {
        const ret = wasm.__wbg_get_haloshadertransparentgenericstage_output_mapping_alpha(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {ShaderOutputMapping} arg0
     */
    set output_mapping_alpha(arg0) {
        wasm.__wbg_set_haloshadertransparentgenericstage_output_mapping_alpha(this.__wbg_ptr, arg0);
    }
}

const HaloShaderTransparentWaterFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_haloshadertransparentwater_free(ptr >>> 0, 1));

export class HaloShaderTransparentWater {

    static __wrap(ptr) {
        ptr = ptr >>> 0;
        const obj = Object.create(HaloShaderTransparentWater.prototype);
        obj.__wbg_ptr = ptr;
        HaloShaderTransparentWaterFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }

    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        HaloShaderTransparentWaterFinalization.unregister(this);
        return ptr;
    }

    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_haloshadertransparentwater_free(ptr, 0);
    }
    /**
     * @returns {number}
     */
    get radiosity_flags() {
        const ret = wasm.__wbg_get_haloshadertransparentwater_radiosity_flags(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set radiosity_flags(arg0) {
        wasm.__wbg_set_haloshadertransparentwater_radiosity_flags(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {RadiosityDetailLevel}
     */
    get radiosity_detail_level() {
        const ret = wasm.__wbg_get_haloshadertransparentwater_radiosity_detail_level(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {RadiosityDetailLevel} arg0
     */
    set radiosity_detail_level(arg0) {
        wasm.__wbg_set_haloshadertransparentwater_radiosity_detail_level(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get radiosity_light_power() {
        const ret = wasm.__wbg_get_haloshadertransparentchicagobitmap_rotation_animation_phase(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set radiosity_light_power(arg0) {
        wasm.__wbg_set_haloshadertransparentchicagobitmap_rotation_animation_phase(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {HaloColorRGB}
     */
    get radiosity_light_color() {
        const ret = wasm.__wbg_get_halobsp_default_ambient_color(this.__wbg_ptr);
        return HaloColorRGB.__wrap(ret);
    }
    /**
     * @param {HaloColorRGB} arg0
     */
    set radiosity_light_color(arg0) {
        _assertClass(arg0, HaloColorRGB);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_halobsp_default_ambient_color(this.__wbg_ptr, ptr0);
    }
    /**
     * @returns {HaloColorRGB}
     */
    get radiosity_tint_color() {
        const ret = wasm.__wbg_get_halobsp_default_distant_light0_color(this.__wbg_ptr);
        return HaloColorRGB.__wrap(ret);
    }
    /**
     * @param {HaloColorRGB} arg0
     */
    set radiosity_tint_color(arg0) {
        _assertClass(arg0, HaloColorRGB);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_halobsp_default_distant_light0_color(this.__wbg_ptr, ptr0);
    }
    /**
     * @returns {number}
     */
    get flags() {
        const ret = wasm.__wbg_get_haloshadertransparentwater_flags(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set flags(arg0) {
        wasm.__wbg_set_haloshadertransparentwater_flags(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {HaloTagDependency}
     */
    get base_bitmap() {
        const ret = wasm.__wbg_get_halobsp_lightmaps_bitmap(this.__wbg_ptr);
        return HaloTagDependency.__wrap(ret);
    }
    /**
     * @param {HaloTagDependency} arg0
     */
    set base_bitmap(arg0) {
        _assertClass(arg0, HaloTagDependency);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_halobsp_lightmaps_bitmap(this.__wbg_ptr, ptr0);
    }
    /**
     * @returns {number}
     */
    get view_perpendicular_brightness() {
        const ret = wasm.__wbg_get_haloshadermodel_animation_period(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set view_perpendicular_brightness(arg0) {
        wasm.__wbg_set_haloshadermodel_animation_period(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {HaloColorRGB}
     */
    get view_perpendicular_tint_color() {
        const ret = wasm.__wbg_get_haloshadermodel_animation_color_lower_bound(this.__wbg_ptr);
        return HaloColorRGB.__wrap(ret);
    }
    /**
     * @param {HaloColorRGB} arg0
     */
    set view_perpendicular_tint_color(arg0) {
        _assertClass(arg0, HaloColorRGB);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_haloshadermodel_animation_color_lower_bound(this.__wbg_ptr, ptr0);
    }
    /**
     * @returns {number}
     */
    get view_parallel_brightness() {
        const ret = wasm.__wbg_get_haloshaderenvironment_radiosity_light_power(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set view_parallel_brightness(arg0) {
        wasm.__wbg_set_haloshaderenvironment_radiosity_light_power(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {HaloColorRGB}
     */
    get view_parallel_tint_color() {
        const ret = wasm.__wbg_get_haloshaderenvironment_radiosity_light_color(this.__wbg_ptr);
        return HaloColorRGB.__wrap(ret);
    }
    /**
     * @param {HaloColorRGB} arg0
     */
    set view_parallel_tint_color(arg0) {
        _assertClass(arg0, HaloColorRGB);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_haloshaderenvironment_radiosity_light_color(this.__wbg_ptr, ptr0);
    }
    /**
     * @returns {HaloTagDependency}
     */
    get reflection_bitmap() {
        const ret = wasm.__wbg_get_haloscenery_modifier_shader(this.__wbg_ptr);
        return HaloTagDependency.__wrap(ret);
    }
    /**
     * @param {HaloTagDependency} arg0
     */
    set reflection_bitmap(arg0) {
        _assertClass(arg0, HaloTagDependency);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_haloscenery_modifier_shader(this.__wbg_ptr, ptr0);
    }
    /**
     * @returns {number}
     */
    get ripple_animation_angle() {
        const ret = wasm.__wbg_get_haloshadermodel_map_v_scale(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set ripple_animation_angle(arg0) {
        wasm.__wbg_set_haloshadermodel_map_v_scale(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get ripple_animation_velocity() {
        const ret = wasm.__wbg_get_haloshadermodel_detail_map_scale(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set ripple_animation_velocity(arg0) {
        wasm.__wbg_set_haloshadermodel_detail_map_scale(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get ripple_scale() {
        const ret = wasm.__wbg_get_haloshadermodel_detail_map_v_scale(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set ripple_scale(arg0) {
        wasm.__wbg_set_haloshadermodel_detail_map_v_scale(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {HaloTagDependency}
     */
    get ripple_bitmap() {
        const ret = wasm.__wbg_get_haloshaderenvironment_primary_detail_bitmap(this.__wbg_ptr);
        return HaloTagDependency.__wrap(ret);
    }
    /**
     * @param {HaloTagDependency} arg0
     */
    set ripple_bitmap(arg0) {
        _assertClass(arg0, HaloTagDependency);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_haloshaderenvironment_primary_detail_bitmap(this.__wbg_ptr, ptr0);
    }
    /**
     * @returns {number}
     */
    get ripple_mipmap_levels() {
        const ret = wasm.__wbg_get_haloshadertransparentwater_ripple_mipmap_levels(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set ripple_mipmap_levels(arg0) {
        wasm.__wbg_set_haloshadertransparentwater_ripple_mipmap_levels(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get ripple_mipmap_fade_factor() {
        const ret = wasm.__wbg_get_haloshaderenvironment_lens_flare_spacing(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set ripple_mipmap_fade_factor(arg0) {
        wasm.__wbg_set_haloshaderenvironment_lens_flare_spacing(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get ripple_mipmap_detail_bias() {
        const ret = wasm.__wbg_get_haloshaderenvironment_primary_detail_bitmap_scale(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set ripple_mipmap_detail_bias(arg0) {
        wasm.__wbg_set_haloshaderenvironment_primary_detail_bitmap_scale(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {HaloShaderTransparentWaterRipple[]}
     */
    get_ripples() {
        const ret = wasm.haloshadertransparentwater_get_ripples(this.__wbg_ptr);
        var v1 = getArrayJsValueFromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        return v1;
    }
}

const HaloShaderTransparentWaterRippleFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_haloshadertransparentwaterripple_free(ptr >>> 0, 1));

export class HaloShaderTransparentWaterRipple {

    static __wrap(ptr) {
        ptr = ptr >>> 0;
        const obj = Object.create(HaloShaderTransparentWaterRipple.prototype);
        obj.__wbg_ptr = ptr;
        HaloShaderTransparentWaterRippleFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }

    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        HaloShaderTransparentWaterRippleFinalization.unregister(this);
        return ptr;
    }

    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_haloshadertransparentwaterripple_free(ptr, 0);
    }
    /**
     * @returns {number}
     */
    get contribution_factor() {
        const ret = wasm.__wbg_get_haloshadertransparentwaterripple_contribution_factor(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set contribution_factor(arg0) {
        wasm.__wbg_set_haloshadertransparentwaterripple_contribution_factor(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get animation_angle() {
        const ret = wasm.__wbg_get_haloshadertransparentwaterripple_animation_angle(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set animation_angle(arg0) {
        wasm.__wbg_set_haloshadertransparentwaterripple_animation_angle(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get animation_velocity() {
        const ret = wasm.__wbg_get_haloshadertransparentwaterripple_animation_velocity(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set animation_velocity(arg0) {
        wasm.__wbg_set_haloshadertransparentwaterripple_animation_velocity(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get map_u_offset() {
        const ret = wasm.__wbg_get_haloshadertransparentwaterripple_map_u_offset(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set map_u_offset(arg0) {
        wasm.__wbg_set_haloshadertransparentwaterripple_map_u_offset(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get map_v_offset() {
        const ret = wasm.__wbg_get_haloshadertransparentchicagobitmap_map_u_scale(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set map_v_offset(arg0) {
        wasm.__wbg_set_haloshadertransparentchicagobitmap_map_u_scale(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get map_repeats() {
        const ret = wasm.__wbg_get_halolightmap_bitmap_index(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set map_repeats(arg0) {
        wasm.__wbg_set_halolightmap_bitmap_index(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get map_index() {
        const ret = wasm.__wbg_get_haloshadertransparentwaterripple_map_index(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set map_index(arg0) {
        wasm.__wbg_set_haloshadertransparentwaterripple_map_index(this.__wbg_ptr, arg0);
    }
}

const HaloSkyFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_halosky_free(ptr >>> 0, 1));

export class HaloSky {

    static __wrap(ptr) {
        ptr = ptr >>> 0;
        const obj = Object.create(HaloSky.prototype);
        obj.__wbg_ptr = ptr;
        HaloSkyFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }

    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        HaloSkyFinalization.unregister(this);
        return ptr;
    }

    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_halosky_free(ptr, 0);
    }
    /**
     * @returns {HaloTagDependency}
     */
    get model() {
        const ret = wasm.__wbg_get_halobsp_lightmaps_bitmap(this.__wbg_ptr);
        return HaloTagDependency.__wrap(ret);
    }
    /**
     * @param {HaloTagDependency} arg0
     */
    set model(arg0) {
        _assertClass(arg0, HaloTagDependency);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_halobsp_lightmaps_bitmap(this.__wbg_ptr, ptr0);
    }
    /**
     * @returns {HaloTagDependency}
     */
    get animation_graph() {
        const ret = wasm.__wbg_get_haloscenery_modifier_shader(this.__wbg_ptr);
        return HaloTagDependency.__wrap(ret);
    }
    /**
     * @param {HaloTagDependency} arg0
     */
    set animation_graph(arg0) {
        _assertClass(arg0, HaloTagDependency);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_haloscenery_modifier_shader(this.__wbg_ptr, ptr0);
    }
    /**
     * @returns {HaloColorRGB}
     */
    get indoor_ambient_radiosity_color() {
        const ret = wasm.__wbg_get_halosky_indoor_ambient_radiosity_color(this.__wbg_ptr);
        return HaloColorRGB.__wrap(ret);
    }
    /**
     * @param {HaloColorRGB} arg0
     */
    set indoor_ambient_radiosity_color(arg0) {
        _assertClass(arg0, HaloColorRGB);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_halosky_indoor_ambient_radiosity_color(this.__wbg_ptr, ptr0);
    }
    /**
     * @returns {number}
     */
    get indoor_ambient_radiosity_power() {
        const ret = wasm.__wbg_get_halobitmap__sharpen_amount(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set indoor_ambient_radiosity_power(arg0) {
        wasm.__wbg_set_halobitmap__sharpen_amount(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {HaloColorRGB}
     */
    get outdoor_ambient_radiosity_color() {
        const ret = wasm.__wbg_get_halosky_outdoor_ambient_radiosity_color(this.__wbg_ptr);
        return HaloColorRGB.__wrap(ret);
    }
    /**
     * @param {HaloColorRGB} arg0
     */
    set outdoor_ambient_radiosity_color(arg0) {
        _assertClass(arg0, HaloColorRGB);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_halosky_outdoor_ambient_radiosity_color(this.__wbg_ptr, ptr0);
    }
    /**
     * @returns {number}
     */
    get outdoor_ambient_radiosity_power() {
        const ret = wasm.__wbg_get_halobitmap__blur_filter_size(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set outdoor_ambient_radiosity_power(arg0) {
        wasm.__wbg_set_halobitmap__blur_filter_size(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {HaloColorRGB}
     */
    get outdoor_fog_color() {
        const ret = wasm.__wbg_get_halosky_outdoor_fog_color(this.__wbg_ptr);
        return HaloColorRGB.__wrap(ret);
    }
    /**
     * @param {HaloColorRGB} arg0
     */
    set outdoor_fog_color(arg0) {
        _assertClass(arg0, HaloColorRGB);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_halosky_outdoor_fog_color(this.__wbg_ptr, ptr0);
    }
    /**
     * @returns {number}
     */
    get outdoor_fog_max_density() {
        const ret = wasm.__wbg_get_haloshadertransparencygeneric_radiosity_light_power(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set outdoor_fog_max_density(arg0) {
        wasm.__wbg_set_haloshadertransparencygeneric_radiosity_light_power(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get outdoor_fog_start_distance() {
        const ret = wasm.__wbg_get_halosky_outdoor_fog_start_distance(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set outdoor_fog_start_distance(arg0) {
        wasm.__wbg_set_halosky_outdoor_fog_start_distance(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get outdoor_fog_opaque_distance() {
        const ret = wasm.__wbg_get_haloshadertransparencychicago_lens_flare_spacing(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set outdoor_fog_opaque_distance(arg0) {
        wasm.__wbg_set_haloshadertransparencychicago_lens_flare_spacing(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {HaloColorRGB}
     */
    get indoor_fog_color() {
        const ret = wasm.__wbg_get_halomaterial_distant_light0_color(this.__wbg_ptr);
        return HaloColorRGB.__wrap(ret);
    }
    /**
     * @param {HaloColorRGB} arg0
     */
    set indoor_fog_color(arg0) {
        _assertClass(arg0, HaloColorRGB);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_halomaterial_distant_light0_color(this.__wbg_ptr, ptr0);
    }
    /**
     * @returns {number}
     */
    get indoor_fog_max_density() {
        const ret = wasm.__wbg_get_halosky_indoor_fog_max_density(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set indoor_fog_max_density(arg0) {
        wasm.__wbg_set_halosky_indoor_fog_max_density(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get indoor_fog_start_distance() {
        const ret = wasm.__wbg_get_haloshadertransparencygeneric_lens_flare_spacing(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set indoor_fog_start_distance(arg0) {
        wasm.__wbg_set_haloshadertransparencygeneric_lens_flare_spacing(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get indoor_fog_opaque_distance() {
        const ret = wasm.__wbg_get_halosky_indoor_fog_opaque_distance(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set indoor_fog_opaque_distance(arg0) {
        wasm.__wbg_set_halosky_indoor_fog_opaque_distance(this.__wbg_ptr, arg0);
    }
}

const HaloTagDependencyFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_halotagdependency_free(ptr >>> 0, 1));

export class HaloTagDependency {

    static __wrap(ptr) {
        ptr = ptr >>> 0;
        const obj = Object.create(HaloTagDependency.prototype);
        obj.__wbg_ptr = ptr;
        HaloTagDependencyFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }

    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        HaloTagDependencyFinalization.unregister(this);
        return ptr;
    }

    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_halotagdependency_free(ptr, 0);
    }
    /**
     * @returns {HaloTagClass}
     */
    get tag_class() {
        const ret = wasm.__wbg_get_halotagdependency_tag_class(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {HaloTagClass} arg0
     */
    set tag_class(arg0) {
        wasm.__wbg_set_halotagdependency_tag_class(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get path_pointer() {
        const ret = wasm.__wbg_get_halotagdependency_path_pointer(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @param {number} arg0
     */
    set path_pointer(arg0) {
        wasm.__wbg_set_halotagdependency_path_pointer(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get global_id() {
        const ret = wasm.__wbg_get_halobitmapmetadata_pixel_data_offset(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @param {number} arg0
     */
    set global_id(arg0) {
        wasm.__wbg_set_halobitmapmetadata_pixel_data_offset(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get tag_id() {
        const ret = wasm.__wbg_get_halobitmapmetadata_pixel_data_size(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @param {number} arg0
     */
    set tag_id(arg0) {
        wasm.__wbg_set_halobitmapmetadata_pixel_data_size(this.__wbg_ptr, arg0);
    }
}

const HaloVector3DFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_halovector3d_free(ptr >>> 0, 1));

export class HaloVector3D {

    static __wrap(ptr) {
        ptr = ptr >>> 0;
        const obj = Object.create(HaloVector3D.prototype);
        obj.__wbg_ptr = ptr;
        HaloVector3DFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }

    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        HaloVector3DFinalization.unregister(this);
        return ptr;
    }

    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_halovector3d_free(ptr, 0);
    }
    /**
     * @returns {number}
     */
    get i() {
        const ret = wasm.__wbg_get_halocolorargb_a(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set i(arg0) {
        wasm.__wbg_set_halocolorargb_a(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get j() {
        const ret = wasm.__wbg_get_halocolorargb_r(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set j(arg0) {
        wasm.__wbg_set_halocolorargb_r(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get k() {
        const ret = wasm.__wbg_get_halocolorargb_g(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set k(arg0) {
        wasm.__wbg_set_halocolorargb_g(this.__wbg_ptr, arg0);
    }
}

const UnityAABBFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_unityaabb_free(ptr >>> 0, 1));

export class UnityAABB {

    static __wrap(ptr) {
        ptr = ptr >>> 0;
        const obj = Object.create(UnityAABB.prototype);
        obj.__wbg_ptr = ptr;
        UnityAABBFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }

    static __unwrap(jsValue) {
        if (!(jsValue instanceof UnityAABB)) {
            return 0;
        }
        return jsValue.__destroy_into_raw();
    }

    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        UnityAABBFinalization.unregister(this);
        return ptr;
    }

    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_unityaabb_free(ptr, 0);
    }
    /**
     * @returns {UnityVec3}
     */
    get center() {
        const ret = wasm.__wbg_get_unityaabb_center(this.__wbg_ptr);
        return UnityVec3.__wrap(ret);
    }
    /**
     * @param {UnityVec3} arg0
     */
    set center(arg0) {
        _assertClass(arg0, UnityVec3);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_unityaabb_center(this.__wbg_ptr, ptr0);
    }
    /**
     * @returns {UnityVec3}
     */
    get extent() {
        const ret = wasm.__wbg_get_unityaabb_extent(this.__wbg_ptr);
        return UnityVec3.__wrap(ret);
    }
    /**
     * @param {UnityVec3} arg0
     */
    set extent(arg0) {
        _assertClass(arg0, UnityVec3);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_unityaabb_extent(this.__wbg_ptr, ptr0);
    }
}

const UnityAssetFileFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_unityassetfile_free(ptr >>> 0, 1));

export class UnityAssetFile {

    static __wrap(ptr) {
        ptr = ptr >>> 0;
        const obj = Object.create(UnityAssetFile.prototype);
        obj.__wbg_ptr = ptr;
        UnityAssetFileFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }

    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        UnityAssetFileFinalization.unregister(this);
        return ptr;
    }

    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_unityassetfile_free(ptr, 0);
    }
    /**
     * @returns {UnityAssetFileObject[]}
     */
    get_objects() {
        const ret = wasm.unityassetfile_get_objects(this.__wbg_ptr);
        var v1 = getArrayJsValueFromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        return v1;
    }
    /**
     * @returns {bigint}
     */
    get_data_offset() {
        const ret = wasm.unityassetfile_get_data_offset(this.__wbg_ptr);
        return BigInt.asUintN(64, ret);
    }
    /**
     * @param {UnityPPtr} pptr
     * @returns {string | undefined}
     */
    get_external_path(pptr) {
        _assertClass(pptr, UnityPPtr);
        const ret = wasm.unityassetfile_get_external_path(this.__wbg_ptr, pptr.__wbg_ptr);
        let v1;
        if (ret[0] !== 0) {
            v1 = getStringFromWasm0(ret[0], ret[1]).slice();
            wasm.__wbindgen_free(ret[0], ret[1] * 1, 1);
        }
        return v1;
    }
    /**
     * @returns {string}
     */
    get_version_string() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.unityassetfile_get_version_string(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * @param {Uint8Array} data
     */
    append_metadata_chunk(data) {
        const ptr0 = passArray8ToWasm0(data, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.unityassetfile_append_metadata_chunk(this.__wbg_ptr, ptr0, len0);
        if (ret[1]) {
            throw takeFromExternrefTable0(ret[0]);
        }
    }
    /**
     * @param {Uint8Array} data
     * @returns {UnityAssetFile}
     */
    static initialize_with_header_chunk(data) {
        const ptr0 = passArray8ToWasm0(data, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.unityassetfile_initialize_with_header_chunk(ptr0, len0);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return UnityAssetFile.__wrap(ret[0]);
    }
}

const UnityAssetFileObjectFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_unityassetfileobject_free(ptr >>> 0, 1));

export class UnityAssetFileObject {

    static __wrap(ptr) {
        ptr = ptr >>> 0;
        const obj = Object.create(UnityAssetFileObject.prototype);
        obj.__wbg_ptr = ptr;
        UnityAssetFileObjectFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }

    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        UnityAssetFileObjectFinalization.unregister(this);
        return ptr;
    }

    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_unityassetfileobject_free(ptr, 0);
    }
    /**
     * @returns {bigint}
     */
    get file_id() {
        const ret = wasm.__wbg_get_unityassetfileobject_file_id(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {bigint} arg0
     */
    set file_id(arg0) {
        wasm.__wbg_set_unityassetfileobject_file_id(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {bigint}
     */
    get byte_start() {
        const ret = wasm.__wbg_get_unityassetfileobject_byte_start(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {bigint} arg0
     */
    set byte_start(arg0) {
        wasm.__wbg_set_unityassetfileobject_byte_start(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get byte_size() {
        const ret = wasm.__wbg_get_unityassetfileobject_byte_size(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @param {number} arg0
     */
    set byte_size(arg0) {
        wasm.__wbg_set_unityassetfileobject_byte_size(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {UnityClassID}
     */
    get class_id() {
        const ret = wasm.__wbg_get_unityassetfileobject_class_id(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {UnityClassID} arg0
     */
    set class_id(arg0) {
        wasm.__wbg_set_unityassetfileobject_class_id(this.__wbg_ptr, arg0);
    }
}

const UnityChannelInfoFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_unitychannelinfo_free(ptr >>> 0, 1));

export class UnityChannelInfo {

    static __wrap(ptr) {
        ptr = ptr >>> 0;
        const obj = Object.create(UnityChannelInfo.prototype);
        obj.__wbg_ptr = ptr;
        UnityChannelInfoFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }

    static __unwrap(jsValue) {
        if (!(jsValue instanceof UnityChannelInfo)) {
            return 0;
        }
        return jsValue.__destroy_into_raw();
    }

    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        UnityChannelInfoFinalization.unregister(this);
        return ptr;
    }

    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_unitychannelinfo_free(ptr, 0);
    }
    /**
     * @returns {number}
     */
    get stream() {
        const ret = wasm.__wbg_get_unitychannelinfo_stream(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set stream(arg0) {
        wasm.__wbg_set_unitychannelinfo_stream(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get offset() {
        const ret = wasm.__wbg_get_unitychannelinfo_offset(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set offset(arg0) {
        wasm.__wbg_set_unitychannelinfo_offset(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {UnityVertexFormat}
     */
    get format() {
        const ret = wasm.__wbg_get_unitychannelinfo_format(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {UnityVertexFormat} arg0
     */
    set format(arg0) {
        wasm.__wbg_set_unitychannelinfo_format(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get dimension() {
        const ret = wasm.__wbg_get_unitychannelinfo_dimension(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set dimension(arg0) {
        wasm.__wbg_set_unitychannelinfo_dimension(this.__wbg_ptr, arg0);
    }
}

const UnityColorRGBAFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_unitycolorrgba_free(ptr >>> 0, 1));

export class UnityColorRGBA {

    static __wrap(ptr) {
        ptr = ptr >>> 0;
        const obj = Object.create(UnityColorRGBA.prototype);
        obj.__wbg_ptr = ptr;
        UnityColorRGBAFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }

    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        UnityColorRGBAFinalization.unregister(this);
        return ptr;
    }

    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_unitycolorrgba_free(ptr, 0);
    }
    /**
     * @returns {number}
     */
    get r() {
        const ret = wasm.__wbg_get_unitycolorrgba_r(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set r(arg0) {
        wasm.__wbg_set_unitycolorrgba_r(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get g() {
        const ret = wasm.__wbg_get_unitycolorrgba_g(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set g(arg0) {
        wasm.__wbg_set_unitycolorrgba_g(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get b() {
        const ret = wasm.__wbg_get_unitycolorrgba_b(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set b(arg0) {
        wasm.__wbg_set_unitycolorrgba_b(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get a() {
        const ret = wasm.__wbg_get_unitycolorrgba_a(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set a(arg0) {
        wasm.__wbg_set_unitycolorrgba_a(this.__wbg_ptr, arg0);
    }
}

const UnityComponentFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_unitycomponent_free(ptr >>> 0, 1));

export class UnityComponent {

    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        UnityComponentFinalization.unregister(this);
        return ptr;
    }

    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_unitycomponent_free(ptr, 0);
    }
    /**
     * @returns {UnityPPtr}
     */
    get game_object() {
        const ret = wasm.__wbg_get_unitycomponent_game_object(this.__wbg_ptr);
        return UnityPPtr.__wrap(ret);
    }
    /**
     * @param {UnityPPtr} arg0
     */
    set game_object(arg0) {
        _assertClass(arg0, UnityPPtr);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_unitycomponent_game_object(this.__wbg_ptr, ptr0);
    }
}

const UnityCompressedMeshFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_unitycompressedmesh_free(ptr >>> 0, 1));

export class UnityCompressedMesh {

    static __wrap(ptr) {
        ptr = ptr >>> 0;
        const obj = Object.create(UnityCompressedMesh.prototype);
        obj.__wbg_ptr = ptr;
        UnityCompressedMeshFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }

    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        UnityCompressedMeshFinalization.unregister(this);
        return ptr;
    }

    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_unitycompressedmesh_free(ptr, 0);
    }
    /**
     * @returns {Float32Array}
     */
    get vertices() {
        const ret = wasm.__wbg_get_unitycompressedmesh_vertices(this.__wbg_ptr);
        var v1 = getArrayF32FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        return v1;
    }
    /**
     * @param {Float32Array} arg0
     */
    set vertices(arg0) {
        const ptr0 = passArrayF32ToWasm0(arg0, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.__wbg_set_unitycompressedmesh_vertices(this.__wbg_ptr, ptr0, len0);
    }
    /**
     * @returns {Float32Array}
     */
    get uv() {
        const ret = wasm.__wbg_get_unitycompressedmesh_uv(this.__wbg_ptr);
        var v1 = getArrayF32FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        return v1;
    }
    /**
     * @param {Float32Array} arg0
     */
    set uv(arg0) {
        const ptr0 = passArrayF32ToWasm0(arg0, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.__wbg_set_unitycompressedmesh_uv(this.__wbg_ptr, ptr0, len0);
    }
    /**
     * @returns {Float32Array}
     */
    get normals() {
        const ret = wasm.__wbg_get_unitycompressedmesh_normals(this.__wbg_ptr);
        var v1 = getArrayF32FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        return v1;
    }
    /**
     * @param {Float32Array} arg0
     */
    set normals(arg0) {
        const ptr0 = passArrayF32ToWasm0(arg0, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.__wbg_set_unitycompressedmesh_normals(this.__wbg_ptr, ptr0, len0);
    }
    /**
     * @returns {Float32Array}
     */
    get tangents() {
        const ret = wasm.__wbg_get_unitycompressedmesh_tangents(this.__wbg_ptr);
        var v1 = getArrayF32FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        return v1;
    }
    /**
     * @param {Float32Array} arg0
     */
    set tangents(arg0) {
        const ptr0 = passArrayF32ToWasm0(arg0, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.__wbg_set_unitycompressedmesh_tangents(this.__wbg_ptr, ptr0, len0);
    }
    /**
     * @returns {Int32Array}
     */
    get weights() {
        const ret = wasm.__wbg_get_unitycompressedmesh_weights(this.__wbg_ptr);
        var v1 = getArrayI32FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        return v1;
    }
    /**
     * @param {Int32Array} arg0
     */
    set weights(arg0) {
        const ptr0 = passArray32ToWasm0(arg0, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.__wbg_set_unitycompressedmesh_weights(this.__wbg_ptr, ptr0, len0);
    }
    /**
     * @returns {Int32Array}
     */
    get normal_signs() {
        const ret = wasm.__wbg_get_unitycompressedmesh_normal_signs(this.__wbg_ptr);
        var v1 = getArrayI32FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        return v1;
    }
    /**
     * @param {Int32Array} arg0
     */
    set normal_signs(arg0) {
        const ptr0 = passArray32ToWasm0(arg0, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.__wbg_set_unitycompressedmesh_normal_signs(this.__wbg_ptr, ptr0, len0);
    }
    /**
     * @returns {Int32Array}
     */
    get tangent_signs() {
        const ret = wasm.__wbg_get_unitycompressedmesh_tangent_signs(this.__wbg_ptr);
        var v1 = getArrayI32FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        return v1;
    }
    /**
     * @param {Int32Array} arg0
     */
    set tangent_signs(arg0) {
        const ptr0 = passArray32ToWasm0(arg0, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.__wbg_set_unitycompressedmesh_tangent_signs(this.__wbg_ptr, ptr0, len0);
    }
    /**
     * @returns {Float32Array}
     */
    get float_colors() {
        const ret = wasm.__wbg_get_unitycompressedmesh_float_colors(this.__wbg_ptr);
        var v1 = getArrayF32FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        return v1;
    }
    /**
     * @param {Float32Array} arg0
     */
    set float_colors(arg0) {
        const ptr0 = passArrayF32ToWasm0(arg0, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.__wbg_set_unitycompressedmesh_float_colors(this.__wbg_ptr, ptr0, len0);
    }
    /**
     * @returns {Int32Array}
     */
    get bone_indices() {
        const ret = wasm.__wbg_get_unitycompressedmesh_bone_indices(this.__wbg_ptr);
        var v1 = getArrayI32FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        return v1;
    }
    /**
     * @param {Int32Array} arg0
     */
    set bone_indices(arg0) {
        const ptr0 = passArray32ToWasm0(arg0, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.__wbg_set_unitycompressedmesh_bone_indices(this.__wbg_ptr, ptr0, len0);
    }
    /**
     * @returns {Int32Array}
     */
    get triangles() {
        const ret = wasm.__wbg_get_unitycompressedmesh_triangles(this.__wbg_ptr);
        var v1 = getArrayI32FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        return v1;
    }
    /**
     * @param {Int32Array} arg0
     */
    set triangles(arg0) {
        const ptr0 = passArray32ToWasm0(arg0, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.__wbg_set_unitycompressedmesh_triangles(this.__wbg_ptr, ptr0, len0);
    }
    /**
     * @returns {number}
     */
    get uv_info() {
        const ret = wasm.__wbg_get_unitycompressedmesh_uv_info(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @param {number} arg0
     */
    set uv_info(arg0) {
        wasm.__wbg_set_unitycompressedmesh_uv_info(this.__wbg_ptr, arg0);
    }
}

const UnityGLTextureSettingsFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_unitygltexturesettings_free(ptr >>> 0, 1));

export class UnityGLTextureSettings {

    static __wrap(ptr) {
        ptr = ptr >>> 0;
        const obj = Object.create(UnityGLTextureSettings.prototype);
        obj.__wbg_ptr = ptr;
        UnityGLTextureSettingsFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }

    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        UnityGLTextureSettingsFinalization.unregister(this);
        return ptr;
    }

    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_unitygltexturesettings_free(ptr, 0);
    }
    /**
     * @returns {UnityTextureFilterMode}
     */
    get filter_mode() {
        const ret = wasm.__wbg_get_unitygltexturesettings_filter_mode(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {UnityTextureFilterMode} arg0
     */
    set filter_mode(arg0) {
        wasm.__wbg_set_unitygltexturesettings_filter_mode(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get aniso() {
        const ret = wasm.__wbg_get_unitygltexturesettings_aniso(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set aniso(arg0) {
        wasm.__wbg_set_unitygltexturesettings_aniso(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get mip_bias() {
        const ret = wasm.__wbg_get_unitygltexturesettings_mip_bias(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set mip_bias(arg0) {
        wasm.__wbg_set_unitygltexturesettings_mip_bias(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {UnityTextureWrapMode}
     */
    get wrap_u() {
        const ret = wasm.__wbg_get_unitygltexturesettings_wrap_u(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {UnityTextureWrapMode} arg0
     */
    set wrap_u(arg0) {
        wasm.__wbg_set_unitygltexturesettings_wrap_u(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {UnityTextureWrapMode}
     */
    get wrap_v() {
        const ret = wasm.__wbg_get_unitygltexturesettings_wrap_v(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {UnityTextureWrapMode} arg0
     */
    set wrap_v(arg0) {
        wasm.__wbg_set_unitygltexturesettings_wrap_v(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {UnityTextureWrapMode}
     */
    get wrap_w() {
        const ret = wasm.__wbg_get_unitygltexturesettings_wrap_w(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {UnityTextureWrapMode} arg0
     */
    set wrap_w(arg0) {
        wasm.__wbg_set_unitygltexturesettings_wrap_w(this.__wbg_ptr, arg0);
    }
}

const UnityGameObjectFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_unitygameobject_free(ptr >>> 0, 1));

export class UnityGameObject {

    static __wrap(ptr) {
        ptr = ptr >>> 0;
        const obj = Object.create(UnityGameObject.prototype);
        obj.__wbg_ptr = ptr;
        UnityGameObjectFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }

    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        UnityGameObjectFinalization.unregister(this);
        return ptr;
    }

    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_unitygameobject_free(ptr, 0);
    }
    /**
     * @param {UnityVersion} version
     * @param {Uint8Array} data
     * @returns {UnityGameObject}
     */
    static create(version, data) {
        const ptr0 = passArray8ToWasm0(data, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.unitygameobject_create(version, ptr0, len0);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return UnityGameObject.__wrap(ret[0]);
    }
    /**
     * @returns {UnityPPtr[]}
     */
    get components() {
        const ret = wasm.__wbg_get_unitygameobject_components(this.__wbg_ptr);
        var v1 = getArrayJsValueFromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        return v1;
    }
    /**
     * @param {UnityPPtr[]} arg0
     */
    set components(arg0) {
        const ptr0 = passArrayJsValueToWasm0(arg0, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.__wbg_set_unitygameobject_components(this.__wbg_ptr, ptr0, len0);
    }
    /**
     * @returns {number}
     */
    get layer() {
        const ret = wasm.__wbg_get_unitygameobject_layer(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @param {number} arg0
     */
    set layer(arg0) {
        wasm.__wbg_set_unitygameobject_layer(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {string}
     */
    get name() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.__wbg_get_unitygameobject_name(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * @param {string} arg0
     */
    set name(arg0) {
        const ptr0 = passStringToWasm0(arg0, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.__wbg_set_unitygameobject_name(this.__wbg_ptr, ptr0, len0);
    }
    /**
     * @returns {number}
     */
    get tag() {
        const ret = wasm.__wbg_get_unitygameobject_tag(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set tag(arg0) {
        wasm.__wbg_set_unitygameobject_tag(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get is_active() {
        const ret = wasm.__wbg_get_unitygameobject_is_active(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set is_active(arg0) {
        wasm.__wbg_set_unitygameobject_is_active(this.__wbg_ptr, arg0);
    }
}

const UnityMat4Finalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_unitymat4_free(ptr >>> 0, 1));

export class UnityMat4 {

    static __wrap(ptr) {
        ptr = ptr >>> 0;
        const obj = Object.create(UnityMat4.prototype);
        obj.__wbg_ptr = ptr;
        UnityMat4Finalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }

    static __unwrap(jsValue) {
        if (!(jsValue instanceof UnityMat4)) {
            return 0;
        }
        return jsValue.__destroy_into_raw();
    }

    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        UnityMat4Finalization.unregister(this);
        return ptr;
    }

    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_unitymat4_free(ptr, 0);
    }
    /**
     * @returns {UnityVec4}
     */
    get e0() {
        const ret = wasm.__wbg_get_unitymat4_e0(this.__wbg_ptr);
        return UnityVec4.__wrap(ret);
    }
    /**
     * @param {UnityVec4} arg0
     */
    set e0(arg0) {
        _assertClass(arg0, UnityVec4);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_unitymat4_e0(this.__wbg_ptr, ptr0);
    }
    /**
     * @returns {UnityVec4}
     */
    get e1() {
        const ret = wasm.__wbg_get_unitymat4_e1(this.__wbg_ptr);
        return UnityVec4.__wrap(ret);
    }
    /**
     * @param {UnityVec4} arg0
     */
    set e1(arg0) {
        _assertClass(arg0, UnityVec4);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_unitymat4_e1(this.__wbg_ptr, ptr0);
    }
    /**
     * @returns {UnityVec4}
     */
    get e2() {
        const ret = wasm.__wbg_get_unitymat4_e2(this.__wbg_ptr);
        return UnityVec4.__wrap(ret);
    }
    /**
     * @param {UnityVec4} arg0
     */
    set e2(arg0) {
        _assertClass(arg0, UnityVec4);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_unitymat4_e2(this.__wbg_ptr, ptr0);
    }
    /**
     * @returns {UnityVec4}
     */
    get e3() {
        const ret = wasm.__wbg_get_unitymat4_e3(this.__wbg_ptr);
        return UnityVec4.__wrap(ret);
    }
    /**
     * @param {UnityVec4} arg0
     */
    set e3(arg0) {
        _assertClass(arg0, UnityVec4);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_unitymat4_e3(this.__wbg_ptr, ptr0);
    }
}

const UnityMaterialFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_unitymaterial_free(ptr >>> 0, 1));

export class UnityMaterial {

    static __wrap(ptr) {
        ptr = ptr >>> 0;
        const obj = Object.create(UnityMaterial.prototype);
        obj.__wbg_ptr = ptr;
        UnityMaterialFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }

    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        UnityMaterialFinalization.unregister(this);
        return ptr;
    }

    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_unitymaterial_free(ptr, 0);
    }
    /**
     * @returns {string}
     */
    get name() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.__wbg_get_unitymaterial_name(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * @param {string} arg0
     */
    set name(arg0) {
        const ptr0 = passStringToWasm0(arg0, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.__wbg_set_unitymaterial_name(this.__wbg_ptr, ptr0, len0);
    }
    /**
     * @returns {UnityPPtr}
     */
    get shader() {
        const ret = wasm.__wbg_get_unitymaterial_shader(this.__wbg_ptr);
        return UnityPPtr.__wrap(ret);
    }
    /**
     * @param {UnityPPtr} arg0
     */
    set shader(arg0) {
        _assertClass(arg0, UnityPPtr);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_unitymaterial_shader(this.__wbg_ptr, ptr0);
    }
    /**
     * @returns {string | undefined}
     */
    get shader_keywords() {
        const ret = wasm.__wbg_get_unitymaterial_shader_keywords(this.__wbg_ptr);
        let v1;
        if (ret[0] !== 0) {
            v1 = getStringFromWasm0(ret[0], ret[1]).slice();
            wasm.__wbindgen_free(ret[0], ret[1] * 1, 1);
        }
        return v1;
    }
    /**
     * @param {string | null} [arg0]
     */
    set shader_keywords(arg0) {
        var ptr0 = isLikeNone(arg0) ? 0 : passStringToWasm0(arg0, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        var len0 = WASM_VECTOR_LEN;
        wasm.__wbg_set_unitymaterial_shader_keywords(this.__wbg_ptr, ptr0, len0);
    }
    /**
     * @returns {string[] | undefined}
     */
    get valid_keywords() {
        const ret = wasm.__wbg_get_unitymaterial_valid_keywords(this.__wbg_ptr);
        let v1;
        if (ret[0] !== 0) {
            v1 = getArrayJsValueFromWasm0(ret[0], ret[1]).slice();
            wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        }
        return v1;
    }
    /**
     * @param {string[] | null} [arg0]
     */
    set valid_keywords(arg0) {
        var ptr0 = isLikeNone(arg0) ? 0 : passArrayJsValueToWasm0(arg0, wasm.__wbindgen_malloc);
        var len0 = WASM_VECTOR_LEN;
        wasm.__wbg_set_unitymaterial_valid_keywords(this.__wbg_ptr, ptr0, len0);
    }
    /**
     * @returns {string[] | undefined}
     */
    get invalid_keywords() {
        const ret = wasm.__wbg_get_unitymaterial_invalid_keywords(this.__wbg_ptr);
        let v1;
        if (ret[0] !== 0) {
            v1 = getArrayJsValueFromWasm0(ret[0], ret[1]).slice();
            wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        }
        return v1;
    }
    /**
     * @param {string[] | null} [arg0]
     */
    set invalid_keywords(arg0) {
        var ptr0 = isLikeNone(arg0) ? 0 : passArrayJsValueToWasm0(arg0, wasm.__wbindgen_malloc);
        var len0 = WASM_VECTOR_LEN;
        wasm.__wbg_set_unitymaterial_invalid_keywords(this.__wbg_ptr, ptr0, len0);
    }
    /**
     * @returns {number}
     */
    get lightmap_flags() {
        const ret = wasm.__wbg_get_unitymaterial_lightmap_flags(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @param {number} arg0
     */
    set lightmap_flags(arg0) {
        wasm.__wbg_set_unitymaterial_lightmap_flags(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get enable_instancing_variants() {
        const ret = wasm.__wbg_get_unitymaterial_enable_instancing_variants(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set enable_instancing_variants(arg0) {
        wasm.__wbg_set_unitymaterial_enable_instancing_variants(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get double_sided_gi() {
        const ret = wasm.__wbg_get_unitymaterial_double_sided_gi(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set double_sided_gi(arg0) {
        wasm.__wbg_set_unitymaterial_double_sided_gi(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get custom_render_queue() {
        const ret = wasm.__wbg_get_unitymaterial_custom_render_queue(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @param {number} arg0
     */
    set custom_render_queue(arg0) {
        wasm.__wbg_set_unitymaterial_custom_render_queue(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {string[]}
     */
    get disabled_shader_passes() {
        const ret = wasm.__wbg_get_unitymaterial_disabled_shader_passes(this.__wbg_ptr);
        var v1 = getArrayJsValueFromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        return v1;
    }
    /**
     * @param {string[]} arg0
     */
    set disabled_shader_passes(arg0) {
        const ptr0 = passArrayJsValueToWasm0(arg0, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.__wbg_set_unitymaterial_disabled_shader_passes(this.__wbg_ptr, ptr0, len0);
    }
    /**
     * @returns {string[]}
     */
    get_color_keys() {
        const ret = wasm.unitymaterial_get_color_keys(this.__wbg_ptr);
        var v1 = getArrayJsValueFromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        return v1;
    }
    /**
     * @returns {string[]}
     */
    get_float_keys() {
        const ret = wasm.unitymaterial_get_float_keys(this.__wbg_ptr);
        var v1 = getArrayJsValueFromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        return v1;
    }
    /**
     * @param {string} key
     * @returns {UnityColorRGBA | undefined}
     */
    get_color_by_key(key) {
        const ptr0 = passStringToWasm0(key, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.unitymaterial_get_color_by_key(this.__wbg_ptr, ptr0, len0);
        return ret === 0 ? undefined : UnityColorRGBA.__wrap(ret);
    }
    /**
     * @param {string} key
     * @returns {number | undefined}
     */
    get_float_by_key(key) {
        const ptr0 = passStringToWasm0(key, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.unitymaterial_get_float_by_key(this.__wbg_ptr, ptr0, len0);
        return ret === 0x100000001 ? undefined : ret;
    }
    /**
     * @returns {string[]}
     */
    get_tex_env_keys() {
        const ret = wasm.unitymaterial_get_tex_env_keys(this.__wbg_ptr);
        var v1 = getArrayJsValueFromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        return v1;
    }
    /**
     * @param {string} key
     * @returns {UnityTexEnv | undefined}
     */
    get_tex_env_by_key(key) {
        const ptr0 = passStringToWasm0(key, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.unitymaterial_get_tex_env_by_key(this.__wbg_ptr, ptr0, len0);
        return ret === 0 ? undefined : UnityTexEnv.__wrap(ret);
    }
    /**
     * @param {UnityVersion} version
     * @param {Uint8Array} data
     * @returns {UnityMaterial}
     */
    static create(version, data) {
        const ptr0 = passArray8ToWasm0(data, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.unitymaterial_create(version, ptr0, len0);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return UnityMaterial.__wrap(ret[0]);
    }
}

const UnityMeshFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_unitymesh_free(ptr >>> 0, 1));

export class UnityMesh {

    static __wrap(ptr) {
        ptr = ptr >>> 0;
        const obj = Object.create(UnityMesh.prototype);
        obj.__wbg_ptr = ptr;
        UnityMeshFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }

    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        UnityMeshFinalization.unregister(this);
        return ptr;
    }

    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_unitymesh_free(ptr, 0);
    }
    /**
     * @returns {string}
     */
    get name() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.__wbg_get_unitymesh_name(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * @param {string} arg0
     */
    set name(arg0) {
        const ptr0 = passStringToWasm0(arg0, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.__wbg_set_unitymesh_name(this.__wbg_ptr, ptr0, len0);
    }
    /**
     * @returns {UnitySubMesh[]}
     */
    get submeshes() {
        const ret = wasm.__wbg_get_unitymesh_submeshes(this.__wbg_ptr);
        var v1 = getArrayJsValueFromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        return v1;
    }
    /**
     * @param {UnitySubMesh[]} arg0
     */
    set submeshes(arg0) {
        const ptr0 = passArrayJsValueToWasm0(arg0, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.__wbg_set_unitymesh_submeshes(this.__wbg_ptr, ptr0, len0);
    }
    /**
     * @returns {UnityMat4[]}
     */
    get bind_pose() {
        const ret = wasm.__wbg_get_unitymesh_bind_pose(this.__wbg_ptr);
        var v1 = getArrayJsValueFromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        return v1;
    }
    /**
     * @param {UnityMat4[]} arg0
     */
    set bind_pose(arg0) {
        const ptr0 = passArrayJsValueToWasm0(arg0, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.__wbg_set_unitymesh_bind_pose(this.__wbg_ptr, ptr0, len0);
    }
    /**
     * @returns {Uint32Array}
     */
    get bone_name_hashes() {
        const ret = wasm.__wbg_get_unitymesh_bone_name_hashes(this.__wbg_ptr);
        var v1 = getArrayU32FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        return v1;
    }
    /**
     * @param {Uint32Array} arg0
     */
    set bone_name_hashes(arg0) {
        const ptr0 = passArray32ToWasm0(arg0, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.__wbg_set_unitymesh_bone_name_hashes(this.__wbg_ptr, ptr0, len0);
    }
    /**
     * @returns {number}
     */
    get root_bone_name_hash() {
        const ret = wasm.__wbg_get_unitymesh_root_bone_name_hash(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @param {number} arg0
     */
    set root_bone_name_hash(arg0) {
        wasm.__wbg_set_unitymesh_root_bone_name_hash(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {UnityAABB[]}
     */
    get bones_aabb() {
        const ret = wasm.__wbg_get_unitymesh_bones_aabb(this.__wbg_ptr);
        var v1 = getArrayJsValueFromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        return v1;
    }
    /**
     * @param {UnityAABB[]} arg0
     */
    set bones_aabb(arg0) {
        const ptr0 = passArrayJsValueToWasm0(arg0, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.__wbg_set_unitymesh_bones_aabb(this.__wbg_ptr, ptr0, len0);
    }
    /**
     * @returns {Uint32Array}
     */
    get variable_bone_count_weights() {
        const ret = wasm.__wbg_get_unitymesh_variable_bone_count_weights(this.__wbg_ptr);
        var v1 = getArrayU32FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        return v1;
    }
    /**
     * @param {Uint32Array} arg0
     */
    set variable_bone_count_weights(arg0) {
        const ptr0 = passArray32ToWasm0(arg0, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.__wbg_set_unitymesh_variable_bone_count_weights(this.__wbg_ptr, ptr0, len0);
    }
    /**
     * @returns {UnityMeshCompression}
     */
    get mesh_compression() {
        const ret = wasm.__wbg_get_unitymesh_mesh_compression(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {UnityMeshCompression} arg0
     */
    set mesh_compression(arg0) {
        wasm.__wbg_set_unitymesh_mesh_compression(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get is_readable() {
        const ret = wasm.__wbg_get_unitymesh_is_readable(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set is_readable(arg0) {
        wasm.__wbg_set_unitymesh_is_readable(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get keep_vertices() {
        const ret = wasm.__wbg_get_unitymesh_keep_vertices(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set keep_vertices(arg0) {
        wasm.__wbg_set_unitymesh_keep_vertices(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get keep_indices() {
        const ret = wasm.__wbg_get_unitymesh_keep_indices(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set keep_indices(arg0) {
        wasm.__wbg_set_unitymesh_keep_indices(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {UnityIndexFormat}
     */
    get index_format() {
        const ret = wasm.__wbg_get_unitymesh_index_format(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {UnityIndexFormat} arg0
     */
    set index_format(arg0) {
        wasm.__wbg_set_unitymesh_index_format(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {Uint8Array}
     */
    get index_buffer() {
        const ret = wasm.__wbg_get_unitymesh_index_buffer(this.__wbg_ptr);
        var v1 = getArrayU8FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 1, 1);
        return v1;
    }
    /**
     * @param {Uint8Array} arg0
     */
    set index_buffer(arg0) {
        const ptr0 = passArray8ToWasm0(arg0, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.__wbg_set_unitymesh_index_buffer(this.__wbg_ptr, ptr0, len0);
    }
    /**
     * @returns {UnityVertexData}
     */
    get vertex_data() {
        const ret = wasm.__wbg_get_unitymesh_vertex_data(this.__wbg_ptr);
        return UnityVertexData.__wrap(ret);
    }
    /**
     * @param {UnityVertexData} arg0
     */
    set vertex_data(arg0) {
        _assertClass(arg0, UnityVertexData);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_unitymesh_vertex_data(this.__wbg_ptr, ptr0);
    }
    /**
     * @returns {UnityCompressedMesh}
     */
    get compressed_mesh() {
        const ret = wasm.__wbg_get_unitymesh_compressed_mesh(this.__wbg_ptr);
        return UnityCompressedMesh.__wrap(ret);
    }
    /**
     * @param {UnityCompressedMesh} arg0
     */
    set compressed_mesh(arg0) {
        _assertClass(arg0, UnityCompressedMesh);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_unitymesh_compressed_mesh(this.__wbg_ptr, ptr0);
    }
    /**
     * @returns {UnityAABB}
     */
    get local_aabb() {
        const ret = wasm.__wbg_get_unitymesh_local_aabb(this.__wbg_ptr);
        return UnityAABB.__wrap(ret);
    }
    /**
     * @param {UnityAABB} arg0
     */
    set local_aabb(arg0) {
        _assertClass(arg0, UnityAABB);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_unitymesh_local_aabb(this.__wbg_ptr, ptr0);
    }
    /**
     * @returns {number}
     */
    get mesh_usage_flags() {
        const ret = wasm.__wbg_get_unitymesh_mesh_usage_flags(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set mesh_usage_flags(arg0) {
        wasm.__wbg_set_unitymesh_mesh_usage_flags(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {Uint8Array}
     */
    get baked_convex_collision_mesh() {
        const ret = wasm.__wbg_get_unitymesh_baked_convex_collision_mesh(this.__wbg_ptr);
        var v1 = getArrayU8FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 1, 1);
        return v1;
    }
    /**
     * @param {Uint8Array} arg0
     */
    set baked_convex_collision_mesh(arg0) {
        const ptr0 = passArray8ToWasm0(arg0, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.__wbg_set_unitymesh_baked_convex_collision_mesh(this.__wbg_ptr, ptr0, len0);
    }
    /**
     * @returns {Uint8Array}
     */
    get baked_triangle_collision_mesh() {
        const ret = wasm.__wbg_get_unitymesh_baked_triangle_collision_mesh(this.__wbg_ptr);
        var v1 = getArrayU8FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 1, 1);
        return v1;
    }
    /**
     * @param {Uint8Array} arg0
     */
    set baked_triangle_collision_mesh(arg0) {
        const ptr0 = passArray8ToWasm0(arg0, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.__wbg_set_unitymesh_baked_triangle_collision_mesh(this.__wbg_ptr, ptr0, len0);
    }
    /**
     * @returns {UnityStreamingInfo}
     */
    get streaming_info() {
        const ret = wasm.__wbg_get_unitymesh_streaming_info(this.__wbg_ptr);
        return UnityStreamingInfo.__wrap(ret);
    }
    /**
     * @param {UnityStreamingInfo} arg0
     */
    set streaming_info(arg0) {
        _assertClass(arg0, UnityStreamingInfo);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_unitymesh_streaming_info(this.__wbg_ptr, ptr0);
    }
    /**
     * @returns {VertexStreamInfo[]}
     */
    get_streams() {
        const ret = wasm.unitymesh_get_streams(this.__wbg_ptr);
        var v1 = getArrayJsValueFromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        return v1;
    }
    /**
     * @returns {UnityChannelInfo[]}
     */
    get_channels() {
        const ret = wasm.unitymesh_get_channels(this.__wbg_ptr);
        var v1 = getArrayJsValueFromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        return v1;
    }
    /**
     * @returns {Uint8Array}
     */
    get_index_data() {
        const ret = wasm.unitymesh_get_index_data(this.__wbg_ptr);
        var v1 = getArrayU8FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 1, 1);
        return v1;
    }
    /**
     * @returns {Int32Array | undefined}
     */
    unpack_indices() {
        const ret = wasm.unitymesh_unpack_indices(this.__wbg_ptr);
        let v1;
        if (ret[0] !== 0) {
            v1 = getArrayI32FromWasm0(ret[0], ret[1]).slice();
            wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        }
        return v1;
    }
    /**
     * @returns {Float32Array | undefined}
     */
    unpack_normals() {
        const ret = wasm.unitymesh_unpack_normals(this.__wbg_ptr);
        let v1;
        if (ret[0] !== 0) {
            v1 = getArrayF32FromWasm0(ret[0], ret[1]).slice();
            wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        }
        return v1;
    }
    /**
     * @returns {Uint8Array}
     */
    get_vertex_data() {
        const ret = wasm.unitymesh_get_vertex_data(this.__wbg_ptr);
        var v1 = getArrayU8FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 1, 1);
        return v1;
    }
    /**
     * @param {Uint8Array} data
     */
    set_vertex_data(data) {
        const ptr0 = passArray8ToWasm0(data, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.unitymesh_set_vertex_data(this.__wbg_ptr, ptr0, len0);
    }
    /**
     * @returns {Float32Array | undefined}
     */
    unpack_vertices() {
        const ret = wasm.unitymesh_unpack_vertices(this.__wbg_ptr);
        let v1;
        if (ret[0] !== 0) {
            v1 = getArrayF32FromWasm0(ret[0], ret[1]).slice();
            wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        }
        return v1;
    }
    /**
     * @returns {number}
     */
    get_channel_count() {
        const ret = wasm.unitymesh_get_channel_count(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @param {UnityVersion} version
     * @param {Uint8Array} data
     * @returns {UnityMesh}
     */
    static create(version, data) {
        const ptr0 = passArray8ToWasm0(data, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.unitymesh_create(version, ptr0, len0);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return UnityMesh.__wrap(ret[0]);
    }
}

const UnityMeshFilterFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_unitymeshfilter_free(ptr >>> 0, 1));

export class UnityMeshFilter {

    static __wrap(ptr) {
        ptr = ptr >>> 0;
        const obj = Object.create(UnityMeshFilter.prototype);
        obj.__wbg_ptr = ptr;
        UnityMeshFilterFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }

    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        UnityMeshFilterFinalization.unregister(this);
        return ptr;
    }

    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_unitymeshfilter_free(ptr, 0);
    }
    /**
     * @param {UnityVersion} version
     * @param {Uint8Array} data
     * @returns {UnityMeshFilter}
     */
    static create(version, data) {
        const ptr0 = passArray8ToWasm0(data, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.unitymeshfilter_create(version, ptr0, len0);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return UnityMeshFilter.__wrap(ret[0]);
    }
    /**
     * @returns {UnityPPtr}
     */
    get game_object() {
        const ret = wasm.__wbg_get_unitymeshfilter_game_object(this.__wbg_ptr);
        return UnityPPtr.__wrap(ret);
    }
    /**
     * @param {UnityPPtr} arg0
     */
    set game_object(arg0) {
        _assertClass(arg0, UnityPPtr);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_unitycomponent_game_object(this.__wbg_ptr, ptr0);
    }
    /**
     * @returns {UnityPPtr}
     */
    get mesh() {
        const ret = wasm.__wbg_get_unitymeshfilter_mesh(this.__wbg_ptr);
        return UnityPPtr.__wrap(ret);
    }
    /**
     * @param {UnityPPtr} arg0
     */
    set mesh(arg0) {
        _assertClass(arg0, UnityPPtr);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_unitymeshfilter_mesh(this.__wbg_ptr, ptr0);
    }
}

const UnityMeshRendererFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_unitymeshrenderer_free(ptr >>> 0, 1));

export class UnityMeshRenderer {

    static __wrap(ptr) {
        ptr = ptr >>> 0;
        const obj = Object.create(UnityMeshRenderer.prototype);
        obj.__wbg_ptr = ptr;
        UnityMeshRendererFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }

    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        UnityMeshRendererFinalization.unregister(this);
        return ptr;
    }

    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_unitymeshrenderer_free(ptr, 0);
    }
    /**
     * @param {UnityVersion} version
     * @param {Uint8Array} data
     * @returns {UnityMeshRenderer}
     */
    static create(version, data) {
        const ptr0 = passArray8ToWasm0(data, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.unitymeshrenderer_create(version, ptr0, len0);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return UnityMeshRenderer.__wrap(ret[0]);
    }
    /**
     * @returns {UnityPPtr}
     */
    get game_object() {
        const ret = wasm.__wbg_get_unitymeshfilter_game_object(this.__wbg_ptr);
        return UnityPPtr.__wrap(ret);
    }
    /**
     * @param {UnityPPtr} arg0
     */
    set game_object(arg0) {
        _assertClass(arg0, UnityPPtr);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_unitycomponent_game_object(this.__wbg_ptr, ptr0);
    }
    /**
     * @returns {number}
     */
    get enabled() {
        const ret = wasm.__wbg_get_unitymeshrenderer_enabled(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set enabled(arg0) {
        wasm.__wbg_set_unitymeshrenderer_enabled(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get cast_shadows() {
        const ret = wasm.__wbg_get_unitymeshrenderer_cast_shadows(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set cast_shadows(arg0) {
        wasm.__wbg_set_unitymeshrenderer_cast_shadows(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get receive_shadows() {
        const ret = wasm.__wbg_get_unitymeshrenderer_receive_shadows(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set receive_shadows(arg0) {
        wasm.__wbg_set_unitymeshrenderer_receive_shadows(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get dynamic_occludee() {
        const ret = wasm.__wbg_get_unitymeshrenderer_dynamic_occludee(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set dynamic_occludee(arg0) {
        wasm.__wbg_set_unitymeshrenderer_dynamic_occludee(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get motion_vectors() {
        const ret = wasm.__wbg_get_unitymeshrenderer_motion_vectors(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set motion_vectors(arg0) {
        wasm.__wbg_set_unitymeshrenderer_motion_vectors(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get light_probe_usage() {
        const ret = wasm.__wbg_get_unitymeshrenderer_light_probe_usage(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set light_probe_usage(arg0) {
        wasm.__wbg_set_unitymeshrenderer_light_probe_usage(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get reflection_probe_usage() {
        const ret = wasm.__wbg_get_unitymeshrenderer_reflection_probe_usage(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set reflection_probe_usage(arg0) {
        wasm.__wbg_set_unitymeshrenderer_reflection_probe_usage(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get ray_tracing_mode() {
        const ret = wasm.__wbg_get_unitymeshrenderer_ray_tracing_mode(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set ray_tracing_mode(arg0) {
        wasm.__wbg_set_unitymeshrenderer_ray_tracing_mode(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get rendering_layer_mask() {
        const ret = wasm.__wbg_get_unitymeshrenderer_rendering_layer_mask(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @param {number} arg0
     */
    set rendering_layer_mask(arg0) {
        wasm.__wbg_set_unitymeshrenderer_rendering_layer_mask(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get renderer_priority() {
        const ret = wasm.__wbg_get_unitymeshrenderer_renderer_priority(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set renderer_priority(arg0) {
        wasm.__wbg_set_unitycompressedmesh_uv_info(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get lightmap_index() {
        const ret = wasm.__wbg_get_unitymeshrenderer_lightmap_index(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set lightmap_index(arg0) {
        wasm.__wbg_set_unitymeshrenderer_lightmap_index(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get lightmap_index_dynamic() {
        const ret = wasm.__wbg_get_unitymeshrenderer_lightmap_index_dynamic(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set lightmap_index_dynamic(arg0) {
        wasm.__wbg_set_unitymeshrenderer_lightmap_index_dynamic(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {UnityVec4}
     */
    get lightmap_tiling_offset() {
        const ret = wasm.__wbg_get_unitymeshrenderer_lightmap_tiling_offset(this.__wbg_ptr);
        return UnityVec4.__wrap(ret);
    }
    /**
     * @param {UnityVec4} arg0
     */
    set lightmap_tiling_offset(arg0) {
        _assertClass(arg0, UnityVec4);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_unitymeshrenderer_lightmap_tiling_offset(this.__wbg_ptr, ptr0);
    }
    /**
     * @returns {UnityVec4}
     */
    get lightmap_tiling_offset_dynamic() {
        const ret = wasm.__wbg_get_unitymeshrenderer_lightmap_tiling_offset_dynamic(this.__wbg_ptr);
        return UnityVec4.__wrap(ret);
    }
    /**
     * @param {UnityVec4} arg0
     */
    set lightmap_tiling_offset_dynamic(arg0) {
        _assertClass(arg0, UnityVec4);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_unitymeshrenderer_lightmap_tiling_offset_dynamic(this.__wbg_ptr, ptr0);
    }
    /**
     * @returns {UnityPPtr[]}
     */
    get materials() {
        const ret = wasm.__wbg_get_unitymeshrenderer_materials(this.__wbg_ptr);
        var v1 = getArrayJsValueFromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        return v1;
    }
    /**
     * @param {UnityPPtr[]} arg0
     */
    set materials(arg0) {
        const ptr0 = passArrayJsValueToWasm0(arg0, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.__wbg_set_unitymeshrenderer_materials(this.__wbg_ptr, ptr0, len0);
    }
    /**
     * @returns {UnityStaticBatchInfo}
     */
    get static_batch_info() {
        const ret = wasm.__wbg_get_unitymeshrenderer_static_batch_info(this.__wbg_ptr);
        return UnityStaticBatchInfo.__wrap(ret);
    }
    /**
     * @param {UnityStaticBatchInfo} arg0
     */
    set static_batch_info(arg0) {
        _assertClass(arg0, UnityStaticBatchInfo);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_unitymeshrenderer_static_batch_info(this.__wbg_ptr, ptr0);
    }
    /**
     * @returns {UnityPPtr}
     */
    get static_batch_root() {
        const ret = wasm.__wbg_get_unitymeshrenderer_static_batch_root(this.__wbg_ptr);
        return UnityPPtr.__wrap(ret);
    }
    /**
     * @param {UnityPPtr} arg0
     */
    set static_batch_root(arg0) {
        _assertClass(arg0, UnityPPtr);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_unitymeshrenderer_static_batch_root(this.__wbg_ptr, ptr0);
    }
    /**
     * @returns {UnityPPtr}
     */
    get probe_anchor() {
        const ret = wasm.__wbg_get_unitymeshrenderer_probe_anchor(this.__wbg_ptr);
        return UnityPPtr.__wrap(ret);
    }
    /**
     * @param {UnityPPtr} arg0
     */
    set probe_anchor(arg0) {
        _assertClass(arg0, UnityPPtr);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_unitymeshrenderer_probe_anchor(this.__wbg_ptr, ptr0);
    }
    /**
     * @returns {UnityPPtr}
     */
    get light_probe_volume_override() {
        const ret = wasm.__wbg_get_unitymeshrenderer_light_probe_volume_override(this.__wbg_ptr);
        return UnityPPtr.__wrap(ret);
    }
    /**
     * @param {UnityPPtr} arg0
     */
    set light_probe_volume_override(arg0) {
        _assertClass(arg0, UnityPPtr);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_unitymeshrenderer_light_probe_volume_override(this.__wbg_ptr, ptr0);
    }
    /**
     * @returns {number}
     */
    get sorting_layer_id() {
        const ret = wasm.__wbg_get_unitymeshrenderer_sorting_layer_id(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set sorting_layer_id(arg0) {
        wasm.__wbg_set_unitymeshrenderer_sorting_layer_id(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get sorting_layer() {
        const ret = wasm.__wbg_get_unitymeshrenderer_sorting_layer(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set sorting_layer(arg0) {
        wasm.__wbg_set_unitymeshrenderer_sorting_layer(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get sorting_order() {
        const ret = wasm.__wbg_get_unitymeshrenderer_sorting_order(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set sorting_order(arg0) {
        wasm.__wbg_set_unitymeshrenderer_sorting_order(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {UnityPPtr}
     */
    get additional_vertex_streams() {
        const ret = wasm.__wbg_get_unitymeshrenderer_additional_vertex_streams(this.__wbg_ptr);
        return UnityPPtr.__wrap(ret);
    }
    /**
     * @param {UnityPPtr} arg0
     */
    set additional_vertex_streams(arg0) {
        _assertClass(arg0, UnityPPtr);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_unitymeshrenderer_additional_vertex_streams(this.__wbg_ptr, ptr0);
    }
}

const UnityPPtrFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_unitypptr_free(ptr >>> 0, 1));

export class UnityPPtr {

    static __wrap(ptr) {
        ptr = ptr >>> 0;
        const obj = Object.create(UnityPPtr.prototype);
        obj.__wbg_ptr = ptr;
        UnityPPtrFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }

    static __unwrap(jsValue) {
        if (!(jsValue instanceof UnityPPtr)) {
            return 0;
        }
        return jsValue.__destroy_into_raw();
    }

    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        UnityPPtrFinalization.unregister(this);
        return ptr;
    }

    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_unitypptr_free(ptr, 0);
    }
    /**
     * @returns {number}
     */
    get file_index() {
        const ret = wasm.__wbg_get_unitypptr_file_index(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @param {number} arg0
     */
    set file_index(arg0) {
        wasm.__wbg_set_unitypptr_file_index(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {bigint}
     */
    get path_id() {
        const ret = wasm.__wbg_get_unitypptr_path_id(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {bigint} arg0
     */
    set path_id(arg0) {
        wasm.__wbg_set_unitypptr_path_id(this.__wbg_ptr, arg0);
    }
}

const UnityQuaternionFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_unityquaternion_free(ptr >>> 0, 1));

export class UnityQuaternion {

    static __wrap(ptr) {
        ptr = ptr >>> 0;
        const obj = Object.create(UnityQuaternion.prototype);
        obj.__wbg_ptr = ptr;
        UnityQuaternionFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }

    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        UnityQuaternionFinalization.unregister(this);
        return ptr;
    }

    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_unityquaternion_free(ptr, 0);
    }
    /**
     * @returns {number}
     */
    get x() {
        const ret = wasm.__wbg_get_unitycolorrgba_r(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set x(arg0) {
        wasm.__wbg_set_unitycolorrgba_r(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get y() {
        const ret = wasm.__wbg_get_unitycolorrgba_g(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set y(arg0) {
        wasm.__wbg_set_unitycolorrgba_g(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get z() {
        const ret = wasm.__wbg_get_unitycolorrgba_b(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set z(arg0) {
        wasm.__wbg_set_unitycolorrgba_b(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get w() {
        const ret = wasm.__wbg_get_unitycolorrgba_a(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set w(arg0) {
        wasm.__wbg_set_unitycolorrgba_a(this.__wbg_ptr, arg0);
    }
}

const UnityScriptMapperFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_unityscriptmapper_free(ptr >>> 0, 1));

export class UnityScriptMapper {

    static __wrap(ptr) {
        ptr = ptr >>> 0;
        const obj = Object.create(UnityScriptMapper.prototype);
        obj.__wbg_ptr = ptr;
        UnityScriptMapperFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }

    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        UnityScriptMapperFinalization.unregister(this);
        return ptr;
    }

    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_unityscriptmapper_free(ptr, 0);
    }
    /**
     * @returns {string[]}
     */
    get_shader_names() {
        const ret = wasm.unityscriptmapper_get_shader_names(this.__wbg_ptr);
        var v1 = getArrayJsValueFromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        return v1;
    }
    /**
     * @returns {UnityPPtr[]}
     */
    get_shader_pointers() {
        const ret = wasm.unityscriptmapper_get_shader_pointers(this.__wbg_ptr);
        var v1 = getArrayJsValueFromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        return v1;
    }
    /**
     * @param {UnityVersion} version
     * @param {Uint8Array} data
     * @returns {UnityScriptMapper}
     */
    static create(version, data) {
        const ptr0 = passArray8ToWasm0(data, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.unityscriptmapper_create(version, ptr0, len0);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return UnityScriptMapper.__wrap(ret[0]);
    }
}

const UnityShaderFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_unityshader_free(ptr >>> 0, 1));

export class UnityShader {

    static __wrap(ptr) {
        ptr = ptr >>> 0;
        const obj = Object.create(UnityShader.prototype);
        obj.__wbg_ptr = ptr;
        UnityShaderFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }

    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        UnityShaderFinalization.unregister(this);
        return ptr;
    }

    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_unityshader_free(ptr, 0);
    }
    /**
     * @returns {string}
     */
    get name() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.__wbg_get_unityshader_name(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * @param {string} arg0
     */
    set name(arg0) {
        const ptr0 = passStringToWasm0(arg0, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.__wbg_set_unityshader_name(this.__wbg_ptr, ptr0, len0);
    }
    /**
     * @param {UnityVersion} _version
     * @param {Uint8Array} data
     * @returns {UnityShader}
     */
    static create(_version, data) {
        const ptr0 = passArray8ToWasm0(data, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.unityshader_create(_version, ptr0, len0);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return UnityShader.__wrap(ret[0]);
    }
}

const UnityStaticBatchInfoFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_unitystaticbatchinfo_free(ptr >>> 0, 1));

export class UnityStaticBatchInfo {

    static __wrap(ptr) {
        ptr = ptr >>> 0;
        const obj = Object.create(UnityStaticBatchInfo.prototype);
        obj.__wbg_ptr = ptr;
        UnityStaticBatchInfoFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }

    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        UnityStaticBatchInfoFinalization.unregister(this);
        return ptr;
    }

    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_unitystaticbatchinfo_free(ptr, 0);
    }
    /**
     * @returns {number}
     */
    get first_submesh() {
        const ret = wasm.__wbg_get_unitystaticbatchinfo_first_submesh(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set first_submesh(arg0) {
        wasm.__wbg_set_unitystaticbatchinfo_first_submesh(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get submesh_count() {
        const ret = wasm.__wbg_get_unitystaticbatchinfo_submesh_count(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set submesh_count(arg0) {
        wasm.__wbg_set_unitystaticbatchinfo_submesh_count(this.__wbg_ptr, arg0);
    }
}

const UnityStreamingInfoFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_unitystreaminginfo_free(ptr >>> 0, 1));

export class UnityStreamingInfo {

    static __wrap(ptr) {
        ptr = ptr >>> 0;
        const obj = Object.create(UnityStreamingInfo.prototype);
        obj.__wbg_ptr = ptr;
        UnityStreamingInfoFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }

    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        UnityStreamingInfoFinalization.unregister(this);
        return ptr;
    }

    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_unitystreaminginfo_free(ptr, 0);
    }
    /**
     * @returns {bigint}
     */
    get offset() {
        const ret = wasm.__wbg_get_unitypptr_path_id(this.__wbg_ptr);
        return BigInt.asUintN(64, ret);
    }
    /**
     * @param {bigint} arg0
     */
    set offset(arg0) {
        wasm.__wbg_set_unitypptr_path_id(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get size() {
        const ret = wasm.__wbg_get_unitygameobject_layer(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @param {number} arg0
     */
    set size(arg0) {
        wasm.__wbg_set_unitygameobject_layer(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {string}
     */
    get path() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.__wbg_get_unitystreaminginfo_path(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * @param {string} arg0
     */
    set path(arg0) {
        const ptr0 = passStringToWasm0(arg0, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.__wbg_set_unitystreaminginfo_path(this.__wbg_ptr, ptr0, len0);
    }
}

const UnitySubMeshFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_unitysubmesh_free(ptr >>> 0, 1));

export class UnitySubMesh {

    static __wrap(ptr) {
        ptr = ptr >>> 0;
        const obj = Object.create(UnitySubMesh.prototype);
        obj.__wbg_ptr = ptr;
        UnitySubMeshFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }

    static __unwrap(jsValue) {
        if (!(jsValue instanceof UnitySubMesh)) {
            return 0;
        }
        return jsValue.__destroy_into_raw();
    }

    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        UnitySubMeshFinalization.unregister(this);
        return ptr;
    }

    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_unitysubmesh_free(ptr, 0);
    }
    /**
     * @returns {number}
     */
    get first_byte() {
        const ret = wasm.__wbg_get_unitygameobject_layer(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @param {number} arg0
     */
    set first_byte(arg0) {
        wasm.__wbg_set_unitygameobject_layer(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get index_count() {
        const ret = wasm.__wbg_get_unitysubmesh_index_count(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @param {number} arg0
     */
    set index_count(arg0) {
        wasm.__wbg_set_unitysubmesh_index_count(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get topology() {
        const ret = wasm.__wbg_get_unitysubmesh_topology(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set topology(arg0) {
        wasm.__wbg_set_unitysubmesh_topology(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get base_vertex() {
        const ret = wasm.__wbg_get_unitysubmesh_base_vertex(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @param {number} arg0
     */
    set base_vertex(arg0) {
        wasm.__wbg_set_unitysubmesh_base_vertex(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get first_vertex() {
        const ret = wasm.__wbg_get_unitysubmesh_first_vertex(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @param {number} arg0
     */
    set first_vertex(arg0) {
        wasm.__wbg_set_unitysubmesh_first_vertex(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get vertex_count() {
        const ret = wasm.__wbg_get_unitysubmesh_vertex_count(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @param {number} arg0
     */
    set vertex_count(arg0) {
        wasm.__wbg_set_unitysubmesh_vertex_count(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {UnityAABB}
     */
    get local_aabb() {
        const ret = wasm.__wbg_get_unitysubmesh_local_aabb(this.__wbg_ptr);
        return UnityAABB.__wrap(ret);
    }
    /**
     * @param {UnityAABB} arg0
     */
    set local_aabb(arg0) {
        _assertClass(arg0, UnityAABB);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_unitysubmesh_local_aabb(this.__wbg_ptr, ptr0);
    }
}

const UnityTexEnvFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_unitytexenv_free(ptr >>> 0, 1));

export class UnityTexEnv {

    static __wrap(ptr) {
        ptr = ptr >>> 0;
        const obj = Object.create(UnityTexEnv.prototype);
        obj.__wbg_ptr = ptr;
        UnityTexEnvFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }

    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        UnityTexEnvFinalization.unregister(this);
        return ptr;
    }

    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_unitytexenv_free(ptr, 0);
    }
    /**
     * @returns {UnityPPtr}
     */
    get texture() {
        const ret = wasm.__wbg_get_unitycomponent_game_object(this.__wbg_ptr);
        return UnityPPtr.__wrap(ret);
    }
    /**
     * @param {UnityPPtr} arg0
     */
    set texture(arg0) {
        _assertClass(arg0, UnityPPtr);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_unitycomponent_game_object(this.__wbg_ptr, ptr0);
    }
    /**
     * @returns {UnityVec2}
     */
    get scale() {
        const ret = wasm.__wbg_get_unitytexenv_scale(this.__wbg_ptr);
        return UnityVec2.__wrap(ret);
    }
    /**
     * @param {UnityVec2} arg0
     */
    set scale(arg0) {
        _assertClass(arg0, UnityVec2);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_unitytexenv_scale(this.__wbg_ptr, ptr0);
    }
    /**
     * @returns {UnityVec2}
     */
    get offset() {
        const ret = wasm.__wbg_get_unitytexenv_offset(this.__wbg_ptr);
        return UnityVec2.__wrap(ret);
    }
    /**
     * @param {UnityVec2} arg0
     */
    set offset(arg0) {
        _assertClass(arg0, UnityVec2);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_unitytexenv_offset(this.__wbg_ptr, ptr0);
    }
}

const UnityTexture2DFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_unitytexture2d_free(ptr >>> 0, 1));

export class UnityTexture2D {

    static __wrap(ptr) {
        ptr = ptr >>> 0;
        const obj = Object.create(UnityTexture2D.prototype);
        obj.__wbg_ptr = ptr;
        UnityTexture2DFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }

    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        UnityTexture2DFinalization.unregister(this);
        return ptr;
    }

    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_unitytexture2d_free(ptr, 0);
    }
    /**
     * @returns {string}
     */
    get name() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.__wbg_get_unitytexture2d_name(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * @param {string} arg0
     */
    set name(arg0) {
        const ptr0 = passStringToWasm0(arg0, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.__wbg_set_unitytexture2d_name(this.__wbg_ptr, ptr0, len0);
    }
    /**
     * @returns {number}
     */
    get forced_fallback_format() {
        const ret = wasm.__wbg_get_unitytexture2d_forced_fallback_format(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set forced_fallback_format(arg0) {
        wasm.__wbg_set_unitytexture2d_forced_fallback_format(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get downscale_fallback() {
        const ret = wasm.__wbg_get_unitytexture2d_downscale_fallback(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set downscale_fallback(arg0) {
        wasm.__wbg_set_unitytexture2d_downscale_fallback(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get width() {
        const ret = wasm.__wbg_get_unitytexture2d_width(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set width(arg0) {
        wasm.__wbg_set_unitytexture2d_width(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get height() {
        const ret = wasm.__wbg_get_unitytexture2d_height(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set height(arg0) {
        wasm.__wbg_set_unitytexture2d_height(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get complete_image_size() {
        const ret = wasm.__wbg_get_unitytexture2d_complete_image_size(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @param {number} arg0
     */
    set complete_image_size(arg0) {
        wasm.__wbg_set_unitytexture2d_complete_image_size(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {UnityTextureFormat}
     */
    get texture_format() {
        const ret = wasm.__wbg_get_unitytexture2d_texture_format(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {UnityTextureFormat} arg0
     */
    set texture_format(arg0) {
        wasm.__wbg_set_unitytexture2d_texture_format(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get mip_count() {
        const ret = wasm.__wbg_get_unitytexture2d_mip_count(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set mip_count(arg0) {
        wasm.__wbg_set_unitytexture2d_mip_count(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get is_readable() {
        const ret = wasm.__wbg_get_unitytexture2d_is_readable(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set is_readable(arg0) {
        wasm.__wbg_set_unitytexture2d_is_readable(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get ignore_master_texture_limit() {
        const ret = wasm.__wbg_get_unitytexture2d_ignore_master_texture_limit(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set ignore_master_texture_limit(arg0) {
        wasm.__wbg_set_unitytexture2d_ignore_master_texture_limit(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get is_preprocessed() {
        const ret = wasm.__wbg_get_unitytexture2d_is_preprocessed(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set is_preprocessed(arg0) {
        wasm.__wbg_set_unitytexture2d_is_preprocessed(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get streaming_mipmaps() {
        const ret = wasm.__wbg_get_unitytexture2d_streaming_mipmaps(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set streaming_mipmaps(arg0) {
        wasm.__wbg_set_unitytexture2d_streaming_mipmaps(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get streaming_mipmaps_priority() {
        const ret = wasm.__wbg_get_unitytexture2d_streaming_mipmaps_priority(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set streaming_mipmaps_priority(arg0) {
        wasm.__wbg_set_unitytexture2d_streaming_mipmaps_priority(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get image_count() {
        const ret = wasm.__wbg_get_unitytexture2d_image_count(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set image_count(arg0) {
        wasm.__wbg_set_unitytexture2d_image_count(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get texture_dimension() {
        const ret = wasm.__wbg_get_unitytexture2d_texture_dimension(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set texture_dimension(arg0) {
        wasm.__wbg_set_unitytexture2d_texture_dimension(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {UnityGLTextureSettings}
     */
    get texture_settings() {
        const ret = wasm.__wbg_get_unitytexture2d_texture_settings(this.__wbg_ptr);
        return UnityGLTextureSettings.__wrap(ret);
    }
    /**
     * @param {UnityGLTextureSettings} arg0
     */
    set texture_settings(arg0) {
        _assertClass(arg0, UnityGLTextureSettings);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_unitytexture2d_texture_settings(this.__wbg_ptr, ptr0);
    }
    /**
     * @returns {number}
     */
    get lightmap_format() {
        const ret = wasm.__wbg_get_unitytexture2d_lightmap_format(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set lightmap_format(arg0) {
        wasm.__wbg_set_unitytexture2d_lightmap_format(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {UnityTextureColorSpace}
     */
    get color_space() {
        const ret = wasm.__wbg_get_unitytexture2d_color_space(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {UnityTextureColorSpace} arg0
     */
    set color_space(arg0) {
        wasm.__wbg_set_unitytexture2d_color_space(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {Uint8Array}
     */
    get data() {
        const ret = wasm.__wbg_get_unitytexture2d_data(this.__wbg_ptr);
        var v1 = getArrayU8FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 1, 1);
        return v1;
    }
    /**
     * @param {Uint8Array} arg0
     */
    set data(arg0) {
        const ptr0 = passArray8ToWasm0(arg0, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.__wbg_set_unitytexture2d_data(this.__wbg_ptr, ptr0, len0);
    }
    /**
     * @returns {UnityStreamingInfo}
     */
    get streaming_info() {
        const ret = wasm.__wbg_get_unitymesh_streaming_info(this.__wbg_ptr);
        return UnityStreamingInfo.__wrap(ret);
    }
    /**
     * @param {UnityStreamingInfo} arg0
     */
    set streaming_info(arg0) {
        _assertClass(arg0, UnityStreamingInfo);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_unitymesh_streaming_info(this.__wbg_ptr, ptr0);
    }
    /**
     * @param {UnityVersion} version
     * @param {Uint8Array} data
     * @returns {UnityTexture2D}
     */
    static create(version, data) {
        const ptr0 = passArray8ToWasm0(data, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.unitytexture2d_create(version, ptr0, len0);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return UnityTexture2D.__wrap(ret[0]);
    }
}

const UnityTransformFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_unitytransform_free(ptr >>> 0, 1));

export class UnityTransform {

    static __wrap(ptr) {
        ptr = ptr >>> 0;
        const obj = Object.create(UnityTransform.prototype);
        obj.__wbg_ptr = ptr;
        UnityTransformFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }

    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        UnityTransformFinalization.unregister(this);
        return ptr;
    }

    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_unitytransform_free(ptr, 0);
    }
    /**
     * @returns {UnityPPtr}
     */
    get game_object() {
        const ret = wasm.__wbg_get_unitymeshfilter_game_object(this.__wbg_ptr);
        return UnityPPtr.__wrap(ret);
    }
    /**
     * @param {UnityPPtr} arg0
     */
    set game_object(arg0) {
        _assertClass(arg0, UnityPPtr);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_unitycomponent_game_object(this.__wbg_ptr, ptr0);
    }
    /**
     * @returns {UnityQuaternion}
     */
    get local_rotation() {
        const ret = wasm.__wbg_get_unitytransform_local_rotation(this.__wbg_ptr);
        return UnityQuaternion.__wrap(ret);
    }
    /**
     * @param {UnityQuaternion} arg0
     */
    set local_rotation(arg0) {
        _assertClass(arg0, UnityQuaternion);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_unitytransform_local_rotation(this.__wbg_ptr, ptr0);
    }
    /**
     * @returns {UnityVec3}
     */
    get local_position() {
        const ret = wasm.__wbg_get_unitytransform_local_position(this.__wbg_ptr);
        return UnityVec3.__wrap(ret);
    }
    /**
     * @param {UnityVec3} arg0
     */
    set local_position(arg0) {
        _assertClass(arg0, UnityVec3);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_unitytransform_local_position(this.__wbg_ptr, ptr0);
    }
    /**
     * @returns {UnityVec3}
     */
    get local_scale() {
        const ret = wasm.__wbg_get_unitytransform_local_scale(this.__wbg_ptr);
        return UnityVec3.__wrap(ret);
    }
    /**
     * @param {UnityVec3} arg0
     */
    set local_scale(arg0) {
        _assertClass(arg0, UnityVec3);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_unitytransform_local_scale(this.__wbg_ptr, ptr0);
    }
    /**
     * @returns {UnityPPtr[]}
     */
    get children() {
        const ret = wasm.__wbg_get_unitytransform_children(this.__wbg_ptr);
        var v1 = getArrayJsValueFromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        return v1;
    }
    /**
     * @param {UnityPPtr[]} arg0
     */
    set children(arg0) {
        const ptr0 = passArrayJsValueToWasm0(arg0, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.__wbg_set_unitytransform_children(this.__wbg_ptr, ptr0, len0);
    }
    /**
     * @returns {UnityPPtr}
     */
    get parent() {
        const ret = wasm.__wbg_get_unitytransform_parent(this.__wbg_ptr);
        return UnityPPtr.__wrap(ret);
    }
    /**
     * @param {UnityPPtr} arg0
     */
    set parent(arg0) {
        _assertClass(arg0, UnityPPtr);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_unitytransform_parent(this.__wbg_ptr, ptr0);
    }
    /**
     * @param {UnityVersion} version
     * @param {Uint8Array} data
     * @returns {UnityTransform}
     */
    static create(version, data) {
        const ptr0 = passArray8ToWasm0(data, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.unitytransform_create(version, ptr0, len0);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return UnityTransform.__wrap(ret[0]);
    }
}

const UnityVec2Finalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_unityvec2_free(ptr >>> 0, 1));

export class UnityVec2 {

    static __wrap(ptr) {
        ptr = ptr >>> 0;
        const obj = Object.create(UnityVec2.prototype);
        obj.__wbg_ptr = ptr;
        UnityVec2Finalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }

    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        UnityVec2Finalization.unregister(this);
        return ptr;
    }

    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_unityvec2_free(ptr, 0);
    }
    /**
     * @returns {number}
     */
    get x() {
        const ret = wasm.__wbg_get_unitycolorrgba_r(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set x(arg0) {
        wasm.__wbg_set_unitycolorrgba_r(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get y() {
        const ret = wasm.__wbg_get_unitycolorrgba_g(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set y(arg0) {
        wasm.__wbg_set_unitycolorrgba_g(this.__wbg_ptr, arg0);
    }
}

const UnityVec3Finalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_unityvec3_free(ptr >>> 0, 1));

export class UnityVec3 {

    static __wrap(ptr) {
        ptr = ptr >>> 0;
        const obj = Object.create(UnityVec3.prototype);
        obj.__wbg_ptr = ptr;
        UnityVec3Finalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }

    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        UnityVec3Finalization.unregister(this);
        return ptr;
    }

    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_unityvec3_free(ptr, 0);
    }
    /**
     * @returns {number}
     */
    get x() {
        const ret = wasm.__wbg_get_unitycolorrgba_r(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set x(arg0) {
        wasm.__wbg_set_unitycolorrgba_r(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get y() {
        const ret = wasm.__wbg_get_unitycolorrgba_g(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set y(arg0) {
        wasm.__wbg_set_unitycolorrgba_g(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get z() {
        const ret = wasm.__wbg_get_unitycolorrgba_b(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set z(arg0) {
        wasm.__wbg_set_unitycolorrgba_b(this.__wbg_ptr, arg0);
    }
}

const UnityVec4Finalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_unityvec4_free(ptr >>> 0, 1));

export class UnityVec4 {

    static __wrap(ptr) {
        ptr = ptr >>> 0;
        const obj = Object.create(UnityVec4.prototype);
        obj.__wbg_ptr = ptr;
        UnityVec4Finalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }

    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        UnityVec4Finalization.unregister(this);
        return ptr;
    }

    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_unityvec4_free(ptr, 0);
    }
    /**
     * @returns {number}
     */
    get x() {
        const ret = wasm.__wbg_get_unitycolorrgba_r(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set x(arg0) {
        wasm.__wbg_set_unitycolorrgba_r(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get y() {
        const ret = wasm.__wbg_get_unitycolorrgba_g(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set y(arg0) {
        wasm.__wbg_set_unitycolorrgba_g(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get z() {
        const ret = wasm.__wbg_get_unitycolorrgba_b(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set z(arg0) {
        wasm.__wbg_set_unitycolorrgba_b(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get w() {
        const ret = wasm.__wbg_get_unitycolorrgba_a(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set w(arg0) {
        wasm.__wbg_set_unitycolorrgba_a(this.__wbg_ptr, arg0);
    }
}

const UnityVertexDataFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_unityvertexdata_free(ptr >>> 0, 1));

export class UnityVertexData {

    static __wrap(ptr) {
        ptr = ptr >>> 0;
        const obj = Object.create(UnityVertexData.prototype);
        obj.__wbg_ptr = ptr;
        UnityVertexDataFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }

    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        UnityVertexDataFinalization.unregister(this);
        return ptr;
    }

    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_unityvertexdata_free(ptr, 0);
    }
    /**
     * @param {UnityVersion} version
     * @param {Uint8Array} data
     * @returns {UnityVertexData}
     */
    static create(version, data) {
        const ptr0 = passArray8ToWasm0(data, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.unityvertexdata_create(version, ptr0, len0);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return UnityVertexData.__wrap(ret[0]);
    }
    /**
     * @returns {number}
     */
    get vertex_count() {
        const ret = wasm.__wbg_get_unitygameobject_layer(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @param {number} arg0
     */
    set vertex_count(arg0) {
        wasm.__wbg_set_unitygameobject_layer(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {UnityChannelInfo[]}
     */
    get channels() {
        const ret = wasm.__wbg_get_unityvertexdata_channels(this.__wbg_ptr);
        var v1 = getArrayJsValueFromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        return v1;
    }
    /**
     * @param {UnityChannelInfo[]} arg0
     */
    set channels(arg0) {
        const ptr0 = passArrayJsValueToWasm0(arg0, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.__wbg_set_unityvertexdata_channels(this.__wbg_ptr, ptr0, len0);
    }
    /**
     * @returns {Uint8Array}
     */
    get data() {
        const ret = wasm.__wbg_get_unityvertexdata_data(this.__wbg_ptr);
        var v1 = getArrayU8FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 1, 1);
        return v1;
    }
    /**
     * @param {Uint8Array} arg0
     */
    set data(arg0) {
        const ptr0 = passArray8ToWasm0(arg0, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.__wbg_set_unitygameobject_name(this.__wbg_ptr, ptr0, len0);
    }
}

const VertexStreamInfoFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_vertexstreaminfo_free(ptr >>> 0, 1));

export class VertexStreamInfo {

    static __wrap(ptr) {
        ptr = ptr >>> 0;
        const obj = Object.create(VertexStreamInfo.prototype);
        obj.__wbg_ptr = ptr;
        VertexStreamInfoFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }

    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        VertexStreamInfoFinalization.unregister(this);
        return ptr;
    }

    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_vertexstreaminfo_free(ptr, 0);
    }
    /**
     * @returns {number}
     */
    get channel_mask() {
        const ret = wasm.__wbg_get_vertexstreaminfo_channel_mask(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @param {number} arg0
     */
    set channel_mask(arg0) {
        wasm.__wbg_set_unitygltexturesettings_aniso(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get offset() {
        const ret = wasm.__wbg_get_vertexstreaminfo_offset(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @param {number} arg0
     */
    set offset(arg0) {
        wasm.__wbg_set_vertexstreaminfo_offset(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get stride() {
        const ret = wasm.__wbg_get_vertexstreaminfo_stride(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @param {number} arg0
     */
    set stride(arg0) {
        wasm.__wbg_set_vertexstreaminfo_stride(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get divider_op() {
        const ret = wasm.__wbg_get_vertexstreaminfo_divider_op(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set divider_op(arg0) {
        wasm.__wbg_set_vertexstreaminfo_divider_op(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get frequency() {
        const ret = wasm.__wbg_get_vertexstreaminfo_frequency(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @param {number} arg0
     */
    set frequency(arg0) {
        wasm.__wbg_set_vertexstreaminfo_frequency(this.__wbg_ptr, arg0);
    }
}

const WowAABBoxFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_wowaabbox_free(ptr >>> 0, 1));

export class WowAABBox {

    static __wrap(ptr) {
        ptr = ptr >>> 0;
        const obj = Object.create(WowAABBox.prototype);
        obj.__wbg_ptr = ptr;
        WowAABBoxFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }

    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WowAABBoxFinalization.unregister(this);
        return ptr;
    }

    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_wowaabbox_free(ptr, 0);
    }
    /**
     * @returns {WowVec3}
     */
    get min() {
        const ret = wasm.__wbg_get_wowaabbox_min(this.__wbg_ptr);
        return WowVec3.__wrap(ret);
    }
    /**
     * @param {WowVec3} arg0
     */
    set min(arg0) {
        _assertClass(arg0, WowVec3);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_wowaabbox_min(this.__wbg_ptr, ptr0);
    }
    /**
     * @returns {WowVec3}
     */
    get max() {
        const ret = wasm.__wbg_get_wowaabbox_max(this.__wbg_ptr);
        return WowVec3.__wrap(ret);
    }
    /**
     * @param {WowVec3} arg0
     */
    set max(arg0) {
        _assertClass(arg0, WowVec3);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_wowaabbox_max(this.__wbg_ptr, ptr0);
    }
}

const WowAdtFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_wowadt_free(ptr >>> 0, 1));

export class WowAdt {

    static __wrap(ptr) {
        ptr = ptr >>> 0;
        const obj = Object.create(WowAdt.prototype);
        obj.__wbg_ptr = ptr;
        WowAdtFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }

    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WowAdtFinalization.unregister(this);
        return ptr;
    }

    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_wowadt_free(ptr, 0);
    }
    /**
     * @param {number} lod_level
     * @returns {WowDoodad[]}
     */
    get_doodads(lod_level) {
        const ret = wasm.wowadt_get_doodads(this.__wbg_ptr, lod_level);
        var v1 = getArrayJsValueFromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        return v1;
    }
    /**
     * @returns {WowAdtVBOInfo}
     */
    static get_vbo_info() {
        const ret = wasm.wowadt_get_vbo_info();
        return WowAdtVBOInfo.__wrap(ret);
    }
    /**
     * @param {number} lod_level
     * @returns {WowAdtWmoDefinition[]}
     */
    get_wmo_defs(lod_level) {
        const ret = wasm.wowadt_get_wmo_defs(this.__wbg_ptr, lod_level);
        var v1 = getArrayJsValueFromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        return v1;
    }
    /**
     * @param {Uint8Array} data
     */
    append_obj_adt(data) {
        const ptr0 = passArray8ToWasm0(data, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.wowadt_append_obj_adt(this.__wbg_ptr, ptr0, len0);
        if (ret[1]) {
            throw takeFromExternrefTable0(ret[0]);
        }
    }
    /**
     * @param {Uint8Array} data
     */
    append_tex_adt(data) {
        const ptr0 = passArray8ToWasm0(data, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.wowadt_append_tex_adt(this.__wbg_ptr, ptr0, len0);
        if (ret[1]) {
            throw takeFromExternrefTable0(ret[0]);
        }
    }
    /**
     * @param {boolean} adt_has_big_alpha
     * @param {boolean} adt_has_height_texturing
     * @returns {WowAdtRenderResult}
     */
    get_render_result(adt_has_big_alpha, adt_has_height_texturing) {
        const ret = wasm.wowadt_get_render_result(this.__wbg_ptr, adt_has_big_alpha, adt_has_height_texturing);
        return WowAdtRenderResult.__wrap(ret);
    }
    /**
     * @param {Uint8Array} data
     */
    append_lod_obj_adt(data) {
        const ptr0 = passArray8ToWasm0(data, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.wowadt_append_lod_obj_adt(this.__wbg_ptr, ptr0, len0);
        if (ret[1]) {
            throw takeFromExternrefTable0(ret[0]);
        }
    }
    /**
     * @param {number} lod_level
     * @returns {Uint32Array}
     */
    get_model_file_ids(lod_level) {
        const ret = wasm.wowadt_get_model_file_ids(this.__wbg_ptr, lod_level);
        var v1 = getArrayU32FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        return v1;
    }
    /**
     * @returns {Uint32Array}
     */
    get_texture_file_ids() {
        const ret = wasm.wowadt_get_texture_file_ids(this.__wbg_ptr);
        var v1 = getArrayU32FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        return v1;
    }
    /**
     * @param {number} chunk_index
     * @returns {WowAdtLiquidLayer[] | undefined}
     */
    take_chunk_liquid_data(chunk_index) {
        const ret = wasm.wowadt_take_chunk_liquid_data(this.__wbg_ptr, chunk_index);
        let v1;
        if (ret[0] !== 0) {
            v1 = getArrayJsValueFromWasm0(ret[0], ret[1]).slice();
            wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        }
        return v1;
    }
    /**
     * @param {Uint8Array} data
     * @returns {WowAdt}
     */
    static new(data) {
        const ptr0 = passArray8ToWasm0(data, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.wowadt_new(ptr0, len0);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return WowAdt.__wrap(ret[0]);
    }
}

const WowAdtChunkDescriptorFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_wowadtchunkdescriptor_free(ptr >>> 0, 1));

export class WowAdtChunkDescriptor {

    static __wrap(ptr) {
        ptr = ptr >>> 0;
        const obj = Object.create(WowAdtChunkDescriptor.prototype);
        obj.__wbg_ptr = ptr;
        WowAdtChunkDescriptorFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }

    static __unwrap(jsValue) {
        if (!(jsValue instanceof WowAdtChunkDescriptor)) {
            return 0;
        }
        return jsValue.__destroy_into_raw();
    }

    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WowAdtChunkDescriptorFinalization.unregister(this);
        return ptr;
    }

    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_wowadtchunkdescriptor_free(ptr, 0);
    }
    /**
     * @returns {Uint32Array}
     */
    get texture_layers() {
        const ret = wasm.__wbg_get_wowadtchunkdescriptor_texture_layers(this.__wbg_ptr);
        var v1 = getArrayU32FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        return v1;
    }
    /**
     * @param {Uint32Array} arg0
     */
    set texture_layers(arg0) {
        const ptr0 = passArray32ToWasm0(arg0, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.__wbg_set_wowadtchunkdescriptor_texture_layers(this.__wbg_ptr, ptr0, len0);
    }
    /**
     * @returns {Uint8Array | undefined}
     */
    get alpha_texture() {
        const ret = wasm.__wbg_get_wowadtchunkdescriptor_alpha_texture(this.__wbg_ptr);
        let v1;
        if (ret[0] !== 0) {
            v1 = getArrayU8FromWasm0(ret[0], ret[1]).slice();
            wasm.__wbindgen_free(ret[0], ret[1] * 1, 1);
        }
        return v1;
    }
    /**
     * @param {Uint8Array | null} [arg0]
     */
    set alpha_texture(arg0) {
        var ptr0 = isLikeNone(arg0) ? 0 : passArray8ToWasm0(arg0, wasm.__wbindgen_malloc);
        var len0 = WASM_VECTOR_LEN;
        wasm.__wbg_set_wowadtchunkdescriptor_alpha_texture(this.__wbg_ptr, ptr0, len0);
    }
    /**
     * @returns {Uint8Array | undefined}
     */
    get shadow_texture() {
        const ret = wasm.__wbg_get_wowadtchunkdescriptor_shadow_texture(this.__wbg_ptr);
        let v1;
        if (ret[0] !== 0) {
            v1 = getArrayU8FromWasm0(ret[0], ret[1]).slice();
            wasm.__wbindgen_free(ret[0], ret[1] * 1, 1);
        }
        return v1;
    }
    /**
     * @param {Uint8Array | null} [arg0]
     */
    set shadow_texture(arg0) {
        var ptr0 = isLikeNone(arg0) ? 0 : passArray8ToWasm0(arg0, wasm.__wbindgen_malloc);
        var len0 = WASM_VECTOR_LEN;
        wasm.__wbg_set_wowadtchunkdescriptor_shadow_texture(this.__wbg_ptr, ptr0, len0);
    }
    /**
     * @returns {number}
     */
    get index_offset() {
        const ret = wasm.__wbg_get_wowadtchunkdescriptor_index_offset(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @param {number} arg0
     */
    set index_offset(arg0) {
        wasm.__wbg_set_wowadtchunkdescriptor_index_offset(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get index_count() {
        const ret = wasm.__wbg_get_wowadtchunkdescriptor_index_count(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @param {number} arg0
     */
    set index_count(arg0) {
        wasm.__wbg_set_wowadtchunkdescriptor_index_count(this.__wbg_ptr, arg0);
    }
}

const WowAdtChunkTextureLayerFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_wowadtchunktexturelayer_free(ptr >>> 0, 1));

export class WowAdtChunkTextureLayer {

    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WowAdtChunkTextureLayerFinalization.unregister(this);
        return ptr;
    }

    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_wowadtchunktexturelayer_free(ptr, 0);
    }
    /**
     * @returns {number}
     */
    get texture_index() {
        const ret = wasm.__wbg_get_ctshapedrawinfo_display_list_addr(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @param {number} arg0
     */
    set texture_index(arg0) {
        wasm.__wbg_set_ctshapedrawinfo_display_list_addr(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get settings() {
        const ret = wasm.__wbg_get_ctshapedrawinfo_display_list_size(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @param {number} arg0
     */
    set settings(arg0) {
        wasm.__wbg_set_ctshapedrawinfo_display_list_size(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get offset_in_mcal() {
        const ret = wasm.__wbg_get_ctshapedrawinfo_texture_index(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @param {number} arg0
     */
    set offset_in_mcal(arg0) {
        wasm.__wbg_set_ctshapedrawinfo_texture_index(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get effect_id() {
        const ret = wasm.__wbg_get_ctshapedrawinfo_unk_0x0c(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @param {number} arg0
     */
    set effect_id(arg0) {
        wasm.__wbg_set_ctshapedrawinfo_unk_0x0c(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {WowAdtChunkTextureLayerSettings}
     */
    get_settings() {
        const ret = wasm.wowadtchunktexturelayer_get_settings(this.__wbg_ptr);
        return WowAdtChunkTextureLayerSettings.__wrap(ret);
    }
}

const WowAdtChunkTextureLayerSettingsFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_wowadtchunktexturelayersettings_free(ptr >>> 0, 1));

export class WowAdtChunkTextureLayerSettings {

    static __wrap(ptr) {
        ptr = ptr >>> 0;
        const obj = Object.create(WowAdtChunkTextureLayerSettings.prototype);
        obj.__wbg_ptr = ptr;
        WowAdtChunkTextureLayerSettingsFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }

    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WowAdtChunkTextureLayerSettingsFinalization.unregister(this);
        return ptr;
    }

    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_wowadtchunktexturelayersettings_free(ptr, 0);
    }
    /**
     * @returns {boolean}
     */
    get use_cube_map_reflection() {
        const ret = wasm.__wbg_get_wowadtchunktexturelayersettings_use_cube_map_reflection(this.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * @param {boolean} arg0
     */
    set use_cube_map_reflection(arg0) {
        wasm.__wbg_set_wowadtchunktexturelayersettings_use_cube_map_reflection(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {boolean}
     */
    get alpha_map_compressed() {
        const ret = wasm.__wbg_get_wowadtchunktexturelayersettings_alpha_map_compressed(this.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * @param {boolean} arg0
     */
    set alpha_map_compressed(arg0) {
        wasm.__wbg_set_wowadtchunktexturelayersettings_alpha_map_compressed(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {boolean}
     */
    get use_alpha_map() {
        const ret = wasm.__wbg_get_wowadtchunktexturelayersettings_use_alpha_map(this.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * @param {boolean} arg0
     */
    set use_alpha_map(arg0) {
        wasm.__wbg_set_wowadtchunktexturelayersettings_use_alpha_map(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {boolean}
     */
    get overbright() {
        const ret = wasm.__wbg_get_wowadtchunktexturelayersettings_overbright(this.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * @param {boolean} arg0
     */
    set overbright(arg0) {
        wasm.__wbg_set_wowadtchunktexturelayersettings_overbright(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {boolean}
     */
    get animation_enabled() {
        const ret = wasm.__wbg_get_wowadtchunktexturelayersettings_animation_enabled(this.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * @param {boolean} arg0
     */
    set animation_enabled(arg0) {
        wasm.__wbg_set_wowadtchunktexturelayersettings_animation_enabled(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get animation_speed() {
        const ret = wasm.__wbg_get_ctshapedrawinfo_display_list_addr(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @param {number} arg0
     */
    set animation_speed(arg0) {
        wasm.__wbg_set_ctshapedrawinfo_display_list_addr(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get animation_rotation() {
        const ret = wasm.__wbg_get_ctshapedrawinfo_display_list_size(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @param {number} arg0
     */
    set animation_rotation(arg0) {
        wasm.__wbg_set_ctshapedrawinfo_display_list_size(this.__wbg_ptr, arg0);
    }
}

const WowAdtLiquidLayerFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_wowadtliquidlayer_free(ptr >>> 0, 1));

export class WowAdtLiquidLayer {

    static __wrap(ptr) {
        ptr = ptr >>> 0;
        const obj = Object.create(WowAdtLiquidLayer.prototype);
        obj.__wbg_ptr = ptr;
        WowAdtLiquidLayerFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }

    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WowAdtLiquidLayerFinalization.unregister(this);
        return ptr;
    }

    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_wowadtliquidlayer_free(ptr, 0);
    }
    /**
     * @returns {Uint16Array}
     */
    take_indices() {
        const ret = wasm.wowadtliquidlayer_take_indices(this.__wbg_ptr);
        var v1 = getArrayU16FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 2, 2);
        return v1;
    }
    /**
     * @returns {Float32Array}
     */
    take_vertices() {
        const ret = wasm.wowadtliquidlayer_take_vertices(this.__wbg_ptr);
        var v1 = getArrayF32FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        return v1;
    }
    /**
     * @returns {number}
     */
    get_liquid_type() {
        const ret = wasm.wowadtliquidlayer_get_liquid_type(this.__wbg_ptr);
        return ret;
    }
    /**
     * @returns {number}
     */
    get_liquid_object_id() {
        const ret = wasm.wowadtliquidlayer_get_liquid_object_id(this.__wbg_ptr);
        return ret;
    }
    /**
     * @returns {WowAABBox}
     */
    get extents() {
        const ret = wasm.__wbg_get_wowadtliquidlayer_extents(this.__wbg_ptr);
        return WowAABBox.__wrap(ret);
    }
    /**
     * @param {WowAABBox} arg0
     */
    set extents(arg0) {
        _assertClass(arg0, WowAABBox);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_wowadtliquidlayer_extents(this.__wbg_ptr, ptr0);
    }
}

const WowAdtRenderResultFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_wowadtrenderresult_free(ptr >>> 0, 1));

export class WowAdtRenderResult {

    static __wrap(ptr) {
        ptr = ptr >>> 0;
        const obj = Object.create(WowAdtRenderResult.prototype);
        obj.__wbg_ptr = ptr;
        WowAdtRenderResultFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }

    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WowAdtRenderResultFinalization.unregister(this);
        return ptr;
    }

    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_wowadtrenderresult_free(ptr, 0);
    }
    /**
     * @returns {Uint16Array}
     */
    take_index_buffer() {
        const ret = wasm.wowadtrenderresult_take_index_buffer(this.__wbg_ptr);
        var v1 = getArrayU16FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 2, 2);
        return v1;
    }
    /**
     * @returns {Float32Array}
     */
    take_vertex_buffer() {
        const ret = wasm.wowadtrenderresult_take_vertex_buffer(this.__wbg_ptr);
        var v1 = getArrayF32FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        return v1;
    }
    /**
     * @returns {Float32Array | undefined}
     */
    get vertex_buffer() {
        const ret = wasm.__wbg_get_wowadtrenderresult_vertex_buffer(this.__wbg_ptr);
        let v1;
        if (ret[0] !== 0) {
            v1 = getArrayF32FromWasm0(ret[0], ret[1]).slice();
            wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        }
        return v1;
    }
    /**
     * @param {Float32Array | null} [arg0]
     */
    set vertex_buffer(arg0) {
        var ptr0 = isLikeNone(arg0) ? 0 : passArrayF32ToWasm0(arg0, wasm.__wbindgen_malloc);
        var len0 = WASM_VECTOR_LEN;
        wasm.__wbg_set_wowadtrenderresult_vertex_buffer(this.__wbg_ptr, ptr0, len0);
    }
    /**
     * @returns {Uint16Array | undefined}
     */
    get index_buffer() {
        const ret = wasm.__wbg_get_wowadtrenderresult_index_buffer(this.__wbg_ptr);
        let v1;
        if (ret[0] !== 0) {
            v1 = getArrayU16FromWasm0(ret[0], ret[1]).slice();
            wasm.__wbindgen_free(ret[0], ret[1] * 2, 2);
        }
        return v1;
    }
    /**
     * @param {Uint16Array | null} [arg0]
     */
    set index_buffer(arg0) {
        var ptr0 = isLikeNone(arg0) ? 0 : passArray16ToWasm0(arg0, wasm.__wbindgen_malloc);
        var len0 = WASM_VECTOR_LEN;
        wasm.__wbg_set_wowadtrenderresult_index_buffer(this.__wbg_ptr, ptr0, len0);
    }
    /**
     * @returns {WowAdtChunkDescriptor[]}
     */
    get chunks() {
        const ret = wasm.__wbg_get_wowadtrenderresult_chunks(this.__wbg_ptr);
        var v1 = getArrayJsValueFromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        return v1;
    }
    /**
     * @param {WowAdtChunkDescriptor[]} arg0
     */
    set chunks(arg0) {
        const ptr0 = passArrayJsValueToWasm0(arg0, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.__wbg_set_wowadtrenderresult_chunks(this.__wbg_ptr, ptr0, len0);
    }
    /**
     * @returns {WowAABBox}
     */
    get extents() {
        const ret = wasm.__wbg_get_wowadtrenderresult_extents(this.__wbg_ptr);
        return WowAABBox.__wrap(ret);
    }
    /**
     * @param {WowAABBox} arg0
     */
    set extents(arg0) {
        _assertClass(arg0, WowAABBox);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_wowadtrenderresult_extents(this.__wbg_ptr, ptr0);
    }
}

const WowAdtVBOInfoFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_wowadtvboinfo_free(ptr >>> 0, 1));

export class WowAdtVBOInfo {

    static __wrap(ptr) {
        ptr = ptr >>> 0;
        const obj = Object.create(WowAdtVBOInfo.prototype);
        obj.__wbg_ptr = ptr;
        WowAdtVBOInfoFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }

    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WowAdtVBOInfoFinalization.unregister(this);
        return ptr;
    }

    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_wowadtvboinfo_free(ptr, 0);
    }
    /**
     * @returns {number}
     */
    get stride() {
        const ret = wasm.__wbg_get_ctshapedrawinfo_display_list_addr(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @param {number} arg0
     */
    set stride(arg0) {
        wasm.__wbg_set_ctshapedrawinfo_display_list_addr(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get vertex_offset() {
        const ret = wasm.__wbg_get_ctshapedrawinfo_display_list_size(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @param {number} arg0
     */
    set vertex_offset(arg0) {
        wasm.__wbg_set_ctshapedrawinfo_display_list_size(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get normal_offset() {
        const ret = wasm.__wbg_get_ctshapedrawinfo_texture_index(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @param {number} arg0
     */
    set normal_offset(arg0) {
        wasm.__wbg_set_ctshapedrawinfo_texture_index(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get color_offset() {
        const ret = wasm.__wbg_get_ctshapedrawinfo_unk_0x0c(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @param {number} arg0
     */
    set color_offset(arg0) {
        wasm.__wbg_set_ctshapedrawinfo_unk_0x0c(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get lighting_offset() {
        const ret = wasm.__wbg_get_ctshapedrawinfo_unk_0x10(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @param {number} arg0
     */
    set lighting_offset(arg0) {
        wasm.__wbg_set_ctshapedrawinfo_unk_0x10(this.__wbg_ptr, arg0);
    }
}

const WowAdtWmoDefinitionFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_wowadtwmodefinition_free(ptr >>> 0, 1));

export class WowAdtWmoDefinition {

    static __wrap(ptr) {
        ptr = ptr >>> 0;
        const obj = Object.create(WowAdtWmoDefinition.prototype);
        obj.__wbg_ptr = ptr;
        WowAdtWmoDefinitionFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }

    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WowAdtWmoDefinitionFinalization.unregister(this);
        return ptr;
    }

    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_wowadtwmodefinition_free(ptr, 0);
    }
    /**
     * @returns {number}
     */
    get name_id() {
        const ret = wasm.__wbg_get_ctshapedrawinfo_material_id(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @param {number} arg0
     */
    set name_id(arg0) {
        wasm.__wbg_set_ctshapedrawinfo_material_id(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get unique_id() {
        const ret = wasm.__wbg_get_ctshapedrawinfo_unk_0x1c(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @param {number} arg0
     */
    set unique_id(arg0) {
        wasm.__wbg_set_ctshapedrawinfo_unk_0x1c(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {WowVec3}
     */
    get position() {
        const ret = wasm.__wbg_get_wowadtwmodefinition_position(this.__wbg_ptr);
        return WowVec3.__wrap(ret);
    }
    /**
     * @param {WowVec3} arg0
     */
    set position(arg0) {
        _assertClass(arg0, WowVec3);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_wowadtwmodefinition_position(this.__wbg_ptr, ptr0);
    }
    /**
     * @returns {WowVec3}
     */
    get rotation() {
        const ret = wasm.__wbg_get_wowadtwmodefinition_rotation(this.__wbg_ptr);
        return WowVec3.__wrap(ret);
    }
    /**
     * @param {WowVec3} arg0
     */
    set rotation(arg0) {
        _assertClass(arg0, WowVec3);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_wowadtwmodefinition_rotation(this.__wbg_ptr, ptr0);
    }
    /**
     * @returns {WowAABBox}
     */
    get extents() {
        const ret = wasm.__wbg_get_wowadtwmodefinition_extents(this.__wbg_ptr);
        return WowAABBox.__wrap(ret);
    }
    /**
     * @param {WowAABBox} arg0
     */
    set extents(arg0) {
        _assertClass(arg0, WowAABBox);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_wowadtwmodefinition_extents(this.__wbg_ptr, ptr0);
    }
    /**
     * @returns {number}
     */
    get flags() {
        const ret = wasm.__wbg_get_wowadtwmodefinition_flags(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set flags(arg0) {
        wasm.__wbg_set_wowadtwmodefinition_flags(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get doodad_set() {
        const ret = wasm.__wbg_get_wowadtwmodefinition_doodad_set(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set doodad_set(arg0) {
        wasm.__wbg_set_wowadtwmodefinition_doodad_set(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get name_set() {
        const ret = wasm.__wbg_get_wowadtwmodefinition_name_set(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set name_set(arg0) {
        wasm.__wbg_set_wowadtwmodefinition_name_set(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get scale() {
        const ret = wasm.__wbg_get_wowadtwmodefinition_scale(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set scale(arg0) {
        wasm.__wbg_set_wowadtwmodefinition_scale(this.__wbg_ptr, arg0);
    }
}

const WowAreaInfoFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_wowareainfo_free(ptr >>> 0, 1));

export class WowAreaInfo {

    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WowAreaInfoFinalization.unregister(this);
        return ptr;
    }

    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_wowareainfo_free(ptr, 0);
    }
    /**
     * @returns {number}
     */
    get flags() {
        const ret = wasm.__wbg_get_wowareainfo_flags(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @param {number} arg0
     */
    set flags(arg0) {
        wasm.__wbg_set_wowareainfo_flags(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get async_id() {
        const ret = wasm.__wbg_get_wowareainfo_async_id(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @param {number} arg0
     */
    set async_id(arg0) {
        wasm.__wbg_set_wowareainfo_async_id(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {boolean}
     */
    is_all_water() {
        const ret = wasm.wowareainfo_is_all_water(this.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * @returns {boolean}
     */
    is_loaded() {
        const ret = wasm.wowareainfo_is_loaded(this.__wbg_ptr);
        return ret !== 0;
    }
}

const WowBgraFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_wowbgra_free(ptr >>> 0, 1));

export class WowBgra {

    static __wrap(ptr) {
        ptr = ptr >>> 0;
        const obj = Object.create(WowBgra.prototype);
        obj.__wbg_ptr = ptr;
        WowBgraFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }

    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WowBgraFinalization.unregister(this);
        return ptr;
    }

    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_wowbgra_free(ptr, 0);
    }
    /**
     * @returns {number}
     */
    get b() {
        const ret = wasm.__wbg_get_wowbgra_b(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set b(arg0) {
        wasm.__wbg_set_wowbgra_b(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get g() {
        const ret = wasm.__wbg_get_wowbgra_g(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set g(arg0) {
        wasm.__wbg_set_wowbgra_g(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get r() {
        const ret = wasm.__wbg_get_wowbgra_r(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set r(arg0) {
        wasm.__wbg_set_wowbgra_r(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get a() {
        const ret = wasm.__wbg_get_wowbgra_a(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set a(arg0) {
        wasm.__wbg_set_wowbgra_a(this.__wbg_ptr, arg0);
    }
}

const WowBlpFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_wowblp_free(ptr >>> 0, 1));

export class WowBlp {

    static __wrap(ptr) {
        ptr = ptr >>> 0;
        const obj = Object.create(WowBlp.prototype);
        obj.__wbg_ptr = ptr;
        WowBlpFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }

    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WowBlpFinalization.unregister(this);
        return ptr;
    }

    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_wowblp_free(ptr, 0);
    }
    /**
     * @returns {BlpHeader}
     */
    get header() {
        const ret = wasm.__wbg_get_wowblp_header(this.__wbg_ptr);
        return BlpHeader.__wrap(ret);
    }
    /**
     * @param {BlpHeader} arg0
     */
    set header(arg0) {
        _assertClass(arg0, BlpHeader);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_wowblp_header(this.__wbg_ptr, ptr0);
    }
    /**
     * @param {number} mip_level
     * @returns {Uint8Array}
     */
    get_mip_data(mip_level) {
        const ret = wasm.wowblp_get_mip_data(this.__wbg_ptr, mip_level);
        if (ret[3]) {
            throw takeFromExternrefTable0(ret[2]);
        }
        var v1 = getArrayU8FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 1, 1);
        return v1;
    }
    /**
     * @returns {number}
     */
    get_num_mips() {
        const ret = wasm.wowblp_get_num_mips(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @param {number} start
     * @param {number} size
     * @returns {Uint8Array}
     */
    get_texture_data(start, size) {
        const ret = wasm.wowblp_get_texture_data(this.__wbg_ptr, start, size);
        if (ret[3]) {
            throw takeFromExternrefTable0(ret[2]);
        }
        var v1 = getArrayU8FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 1, 1);
        return v1;
    }
    /**
     * @param {Uint8Array} data
     * @returns {WowBlp}
     */
    static new(data) {
        const ptr0 = passArray8ToWasm0(data, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.wowblp_new(ptr0, len0);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return WowBlp.__wrap(ret[0]);
    }
}

const WowBlpMipMetadataFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_wowblpmipmetadata_free(ptr >>> 0, 1));

export class WowBlpMipMetadata {

    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WowBlpMipMetadataFinalization.unregister(this);
        return ptr;
    }

    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_wowblpmipmetadata_free(ptr, 0);
    }
    /**
     * @returns {number}
     */
    get offset() {
        const ret = wasm.__wbg_get_ctfileloc_file_id(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @param {number} arg0
     */
    set offset(arg0) {
        wasm.__wbg_set_ctfileloc_file_id(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get size() {
        const ret = wasm.__wbg_get_ctfileloc_offset(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @param {number} arg0
     */
    set size(arg0) {
        wasm.__wbg_set_ctfileloc_offset(this.__wbg_ptr, arg0);
    }
}

const WowDatabaseFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_wowdatabase_free(ptr >>> 0, 1));

export class WowDatabase {

    static __wrap(ptr) {
        ptr = ptr >>> 0;
        const obj = Object.create(WowDatabase.prototype);
        obj.__wbg_ptr = ptr;
        WowDatabaseFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }

    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WowDatabaseFinalization.unregister(this);
        return ptr;
    }

    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_wowdatabase_free(ptr, 0);
    }
    /**
     * @param {number} liquid_type
     * @returns {WowLiquidResult | undefined}
     */
    get_liquid_type(liquid_type) {
        const ret = wasm.wowdatabase_get_liquid_type(this.__wbg_ptr, liquid_type);
        return ret === 0 ? undefined : WowLiquidResult.__wrap(ret);
    }
    /**
     * @param {number} map_id
     * @returns {WowSkyboxMetadata[]}
     */
    get_all_skyboxes(map_id) {
        const ret = wasm.wowdatabase_get_all_skyboxes(this.__wbg_ptr, map_id);
        var v1 = getArrayJsValueFromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        return v1;
    }
    /**
     * @param {number} map_id
     * @param {number} x
     * @param {number} y
     * @param {number} z
     * @param {number} time
     * @returns {WowLightResult}
     */
    get_lighting_data(map_id, x, y, z, time) {
        const ret = wasm.wowdatabase_get_lighting_data(this.__wbg_ptr, map_id, x, y, z, time);
        return WowLightResult.__wrap(ret);
    }
    /**
     * @param {Uint8Array} lights_db
     * @param {Uint8Array} light_data_db
     * @param {Uint8Array} light_params_db
     * @param {Uint8Array} liquid_types_db
     * @param {Uint8Array} light_skybox_db
     * @param {Uint8Array} zone_lights_db
     * @param {Uint8Array} zone_light_points_db
     * @returns {WowDatabase}
     */
    static new(lights_db, light_data_db, light_params_db, liquid_types_db, light_skybox_db, zone_lights_db, zone_light_points_db) {
        const ptr0 = passArray8ToWasm0(lights_db, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        const ptr1 = passArray8ToWasm0(light_data_db, wasm.__wbindgen_malloc);
        const len1 = WASM_VECTOR_LEN;
        const ptr2 = passArray8ToWasm0(light_params_db, wasm.__wbindgen_malloc);
        const len2 = WASM_VECTOR_LEN;
        const ptr3 = passArray8ToWasm0(liquid_types_db, wasm.__wbindgen_malloc);
        const len3 = WASM_VECTOR_LEN;
        const ptr4 = passArray8ToWasm0(light_skybox_db, wasm.__wbindgen_malloc);
        const len4 = WASM_VECTOR_LEN;
        const ptr5 = passArray8ToWasm0(zone_lights_db, wasm.__wbindgen_malloc);
        const len5 = WASM_VECTOR_LEN;
        const ptr6 = passArray8ToWasm0(zone_light_points_db, wasm.__wbindgen_malloc);
        const len6 = WASM_VECTOR_LEN;
        const ret = wasm.wowdatabase_new(ptr0, len0, ptr1, len1, ptr2, len2, ptr3, len3, ptr4, len4, ptr5, len5, ptr6, len6);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return WowDatabase.__wrap(ret[0]);
    }
}

const WowDoodadFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_wowdoodad_free(ptr >>> 0, 1));

export class WowDoodad {

    static __wrap(ptr) {
        ptr = ptr >>> 0;
        const obj = Object.create(WowDoodad.prototype);
        obj.__wbg_ptr = ptr;
        WowDoodadFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }

    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WowDoodadFinalization.unregister(this);
        return ptr;
    }

    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_wowdoodad_free(ptr, 0);
    }
    /**
     * @returns {number}
     */
    get name_id() {
        const ret = wasm.__wbg_get_ctshapedrawinfo_display_list_addr(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @param {number} arg0
     */
    set name_id(arg0) {
        wasm.__wbg_set_ctshapedrawinfo_display_list_addr(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get unique_id() {
        const ret = wasm.__wbg_get_ctshapedrawinfo_display_list_size(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @param {number} arg0
     */
    set unique_id(arg0) {
        wasm.__wbg_set_ctshapedrawinfo_display_list_size(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {WowVec3}
     */
    get position() {
        const ret = wasm.__wbg_get_wowdoodad_position(this.__wbg_ptr);
        return WowVec3.__wrap(ret);
    }
    /**
     * @param {WowVec3} arg0
     */
    set position(arg0) {
        _assertClass(arg0, WowVec3);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_wowdoodad_position(this.__wbg_ptr, ptr0);
    }
    /**
     * @returns {WowVec3}
     */
    get rotation() {
        const ret = wasm.__wbg_get_wowdoodad_rotation(this.__wbg_ptr);
        return WowVec3.__wrap(ret);
    }
    /**
     * @param {WowVec3} arg0
     */
    set rotation(arg0) {
        _assertClass(arg0, WowVec3);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_wowdoodad_rotation(this.__wbg_ptr, ptr0);
    }
    /**
     * @returns {number}
     */
    get scale() {
        const ret = wasm.__wbg_get_wowdoodad_scale(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set scale(arg0) {
        wasm.__wbg_set_wowdoodad_scale(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get flags() {
        const ret = wasm.__wbg_get_wowdoodad_flags(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set flags(arg0) {
        wasm.__wbg_set_wowdoodad_flags(this.__wbg_ptr, arg0);
    }
}

const WowDoodadDefFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_wowdoodaddef_free(ptr >>> 0, 1));

export class WowDoodadDef {

    static __wrap(ptr) {
        ptr = ptr >>> 0;
        const obj = Object.create(WowDoodadDef.prototype);
        obj.__wbg_ptr = ptr;
        WowDoodadDefFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }

    static __unwrap(jsValue) {
        if (!(jsValue instanceof WowDoodadDef)) {
            return 0;
        }
        return jsValue.__destroy_into_raw();
    }

    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WowDoodadDefFinalization.unregister(this);
        return ptr;
    }

    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_wowdoodaddef_free(ptr, 0);
    }
    /**
     * @returns {number}
     */
    get name_index() {
        const ret = wasm.__wbg_get_wowdoodaddef_name_index(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set name_index(arg0) {
        wasm.__wbg_set_wowdoodaddef_name_index(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get flags() {
        const ret = wasm.__wbg_get_wowdoodaddef_flags(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set flags(arg0) {
        wasm.__wbg_set_wowdoodaddef_flags(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {WowVec3}
     */
    get position() {
        const ret = wasm.__wbg_get_wowdoodaddef_position(this.__wbg_ptr);
        return WowVec3.__wrap(ret);
    }
    /**
     * @param {WowVec3} arg0
     */
    set position(arg0) {
        _assertClass(arg0, WowVec3);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_wowdoodaddef_position(this.__wbg_ptr, ptr0);
    }
    /**
     * @returns {WowQuat}
     */
    get orientation() {
        const ret = wasm.__wbg_get_wowdoodaddef_orientation(this.__wbg_ptr);
        return WowQuat.__wrap(ret);
    }
    /**
     * @param {WowQuat} arg0
     */
    set orientation(arg0) {
        _assertClass(arg0, WowQuat);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_wowdoodaddef_orientation(this.__wbg_ptr, ptr0);
    }
    /**
     * @returns {number}
     */
    get scale() {
        const ret = wasm.__wbg_get_wowdoodaddef_scale(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set scale(arg0) {
        wasm.__wbg_set_wowdoodaddef_scale(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {WowBgra}
     */
    get color() {
        const ret = wasm.__wbg_get_wowdoodaddef_color(this.__wbg_ptr);
        return WowBgra.__wrap(ret);
    }
    /**
     * @param {WowBgra} arg0
     */
    set color(arg0) {
        _assertClass(arg0, WowBgra);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_wowdoodaddef_color(this.__wbg_ptr, ptr0);
    }
}

const WowGlobalWmoDefinitionFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_wowglobalwmodefinition_free(ptr >>> 0, 1));

export class WowGlobalWmoDefinition {

    static __wrap(ptr) {
        ptr = ptr >>> 0;
        const obj = Object.create(WowGlobalWmoDefinition.prototype);
        obj.__wbg_ptr = ptr;
        WowGlobalWmoDefinitionFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }

    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WowGlobalWmoDefinitionFinalization.unregister(this);
        return ptr;
    }

    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_wowglobalwmodefinition_free(ptr, 0);
    }
    /**
     * @returns {number}
     */
    get name_id() {
        const ret = wasm.__wbg_get_wowglobalwmodefinition_name_id(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @param {number} arg0
     */
    set name_id(arg0) {
        wasm.__wbg_set_wowglobalwmodefinition_name_id(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get unique_id() {
        const ret = wasm.__wbg_get_wowglobalwmodefinition_unique_id(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @param {number} arg0
     */
    set unique_id(arg0) {
        wasm.__wbg_set_wowglobalwmodefinition_unique_id(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {WowVec3}
     */
    get position() {
        const ret = wasm.__wbg_get_wowglobalwmodefinition_position(this.__wbg_ptr);
        return WowVec3.__wrap(ret);
    }
    /**
     * @param {WowVec3} arg0
     */
    set position(arg0) {
        _assertClass(arg0, WowVec3);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_wowglobalwmodefinition_position(this.__wbg_ptr, ptr0);
    }
    /**
     * @returns {WowVec3}
     */
    get rotation() {
        const ret = wasm.__wbg_get_wowglobalwmodefinition_rotation(this.__wbg_ptr);
        return WowVec3.__wrap(ret);
    }
    /**
     * @param {WowVec3} arg0
     */
    set rotation(arg0) {
        _assertClass(arg0, WowVec3);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_wowglobalwmodefinition_rotation(this.__wbg_ptr, ptr0);
    }
    /**
     * @returns {WowAABBox}
     */
    get extents() {
        const ret = wasm.__wbg_get_wowglobalwmodefinition_extents(this.__wbg_ptr);
        return WowAABBox.__wrap(ret);
    }
    /**
     * @param {WowAABBox} arg0
     */
    set extents(arg0) {
        _assertClass(arg0, WowAABBox);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_wowglobalwmodefinition_extents(this.__wbg_ptr, ptr0);
    }
    /**
     * @returns {number}
     */
    get flags() {
        const ret = wasm.__wbg_get_wowglobalwmodefinition_flags(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set flags(arg0) {
        wasm.__wbg_set_wowglobalwmodefinition_flags(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get doodad_set() {
        const ret = wasm.__wbg_get_wowglobalwmodefinition_doodad_set(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set doodad_set(arg0) {
        wasm.__wbg_set_wowglobalwmodefinition_doodad_set(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get name_set() {
        const ret = wasm.__wbg_get_wowglobalwmodefinition_name_set(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set name_set(arg0) {
        wasm.__wbg_set_wowglobalwmodefinition_name_set(this.__wbg_ptr, arg0);
    }
}

const WowLightParamsRecordFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_wowlightparamsrecord_free(ptr >>> 0, 1));

export class WowLightParamsRecord {

    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WowLightParamsRecordFinalization.unregister(this);
        return ptr;
    }

    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_wowlightparamsrecord_free(ptr, 0);
    }
    /**
     * @returns {number}
     */
    get id() {
        const ret = wasm.__wbg_get_wowlightparamsrecord_id(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @param {number} arg0
     */
    set id(arg0) {
        wasm.__wbg_set_wowlightparamsrecord_id(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {boolean}
     */
    get highlight_sky() {
        const ret = wasm.__wbg_get_wowlightparamsrecord_highlight_sky(this.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * @param {boolean} arg0
     */
    set highlight_sky(arg0) {
        wasm.__wbg_set_wowlightparamsrecord_highlight_sky(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get skybox_id() {
        const ret = wasm.__wbg_get_wowlightparamsrecord_skybox_id(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @param {number} arg0
     */
    set skybox_id(arg0) {
        wasm.__wbg_set_wowlightparamsrecord_skybox_id(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get glow() {
        const ret = wasm.__wbg_get_wowlightparamsrecord_glow(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set glow(arg0) {
        wasm.__wbg_set_wowlightparamsrecord_glow(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get water_shallow_alpha() {
        const ret = wasm.__wbg_get_wowlightparamsrecord_water_shallow_alpha(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set water_shallow_alpha(arg0) {
        wasm.__wbg_set_wowlightparamsrecord_water_shallow_alpha(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get water_deep_alpha() {
        const ret = wasm.__wbg_get_wowlightparamsrecord_water_deep_alpha(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set water_deep_alpha(arg0) {
        wasm.__wbg_set_wowlightparamsrecord_water_deep_alpha(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get ocean_shallow_alpha() {
        const ret = wasm.__wbg_get_wowlightparamsrecord_ocean_shallow_alpha(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set ocean_shallow_alpha(arg0) {
        wasm.__wbg_set_wowlightparamsrecord_ocean_shallow_alpha(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get ocean_deep_alpha() {
        const ret = wasm.__wbg_get_wowlightparamsrecord_ocean_deep_alpha(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set ocean_deep_alpha(arg0) {
        wasm.__wbg_set_wowlightparamsrecord_ocean_deep_alpha(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get flags() {
        const ret = wasm.__wbg_get_wowlightparamsrecord_flags(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set flags(arg0) {
        wasm.__wbg_set_wowlightparamsrecord_flags(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get unk() {
        const ret = wasm.__wbg_get_wowlightparamsrecord_unk(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @param {number} arg0
     */
    set unk(arg0) {
        wasm.__wbg_set_wowlightparamsrecord_unk(this.__wbg_ptr, arg0);
    }
}

const WowLightRecordFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_wowlightrecord_free(ptr >>> 0, 1));

export class WowLightRecord {

    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WowLightRecordFinalization.unregister(this);
        return ptr;
    }

    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_wowlightrecord_free(ptr, 0);
    }
    /**
     * @returns {WowVec3}
     */
    get coords() {
        const ret = wasm.__wbg_get_wowlightrecord_coords(this.__wbg_ptr);
        return WowVec3.__wrap(ret);
    }
    /**
     * @param {WowVec3} arg0
     */
    set coords(arg0) {
        _assertClass(arg0, WowVec3);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_wowlightrecord_coords(this.__wbg_ptr, ptr0);
    }
    /**
     * @returns {number}
     */
    get falloff_start() {
        const ret = wasm.__wbg_get_wowlightparamsrecord_water_deep_alpha(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set falloff_start(arg0) {
        wasm.__wbg_set_wowlightparamsrecord_water_deep_alpha(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get falloff_end() {
        const ret = wasm.__wbg_get_wowlightparamsrecord_ocean_shallow_alpha(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set falloff_end(arg0) {
        wasm.__wbg_set_wowlightparamsrecord_ocean_shallow_alpha(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get map_id() {
        const ret = wasm.__wbg_get_wowlightrecord_map_id(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set map_id(arg0) {
        wasm.__wbg_set_wowlightrecord_map_id(this.__wbg_ptr, arg0);
    }
}

const WowLightResultFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_wowlightresult_free(ptr >>> 0, 1));

export class WowLightResult {

    static __wrap(ptr) {
        ptr = ptr >>> 0;
        const obj = Object.create(WowLightResult.prototype);
        obj.__wbg_ptr = ptr;
        WowLightResultFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }

    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WowLightResultFinalization.unregister(this);
        return ptr;
    }

    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_wowlightresult_free(ptr, 0);
    }
    /**
     * @returns {WowSkyboxMetadata[]}
     */
    get_skyboxes() {
        const ret = wasm.wowlightresult_get_skyboxes(this.__wbg_ptr);
        var v1 = getArrayJsValueFromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        return v1;
    }
    /**
     * @returns {number}
     */
    get glow() {
        const ret = wasm.__wbg_get_wowlightresult_glow(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set glow(arg0) {
        wasm.__wbg_set_wowlightresult_glow(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get water_shallow_alpha() {
        const ret = wasm.__wbg_get_wowlightparamsrecord_flags(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set water_shallow_alpha(arg0) {
        wasm.__wbg_set_wowlightparamsrecord_flags(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get water_deep_alpha() {
        const ret = wasm.__wbg_get_wowlightresult_water_deep_alpha(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set water_deep_alpha(arg0) {
        wasm.__wbg_set_wowlightresult_water_deep_alpha(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get ocean_shallow_alpha() {
        const ret = wasm.__wbg_get_wowlightresult_ocean_shallow_alpha(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set ocean_shallow_alpha(arg0) {
        wasm.__wbg_set_wowlightresult_ocean_shallow_alpha(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get ocean_deep_alpha() {
        const ret = wasm.__wbg_get_wowlightresult_ocean_deep_alpha(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set ocean_deep_alpha(arg0) {
        wasm.__wbg_set_wowlightresult_ocean_deep_alpha(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {boolean}
     */
    get highlight_sky() {
        const ret = wasm.__wbg_get_wowlightresult_highlight_sky(this.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * @param {boolean} arg0
     */
    set highlight_sky(arg0) {
        wasm.__wbg_set_wowlightresult_highlight_sky(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {WowVec3}
     */
    get direct_color() {
        const ret = wasm.__wbg_get_wowlightresult_direct_color(this.__wbg_ptr);
        return WowVec3.__wrap(ret);
    }
    /**
     * @param {WowVec3} arg0
     */
    set direct_color(arg0) {
        _assertClass(arg0, WowVec3);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_wowlightresult_direct_color(this.__wbg_ptr, ptr0);
    }
    /**
     * @returns {WowVec3}
     */
    get ambient_color() {
        const ret = wasm.__wbg_get_wowlightresult_ambient_color(this.__wbg_ptr);
        return WowVec3.__wrap(ret);
    }
    /**
     * @param {WowVec3} arg0
     */
    set ambient_color(arg0) {
        _assertClass(arg0, WowVec3);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_wowlightresult_ambient_color(this.__wbg_ptr, ptr0);
    }
    /**
     * @returns {WowVec3}
     */
    get sky_top_color() {
        const ret = wasm.__wbg_get_wowlightresult_sky_top_color(this.__wbg_ptr);
        return WowVec3.__wrap(ret);
    }
    /**
     * @param {WowVec3} arg0
     */
    set sky_top_color(arg0) {
        _assertClass(arg0, WowVec3);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_wowlightresult_sky_top_color(this.__wbg_ptr, ptr0);
    }
    /**
     * @returns {WowVec3}
     */
    get sky_middle_color() {
        const ret = wasm.__wbg_get_wowlightresult_sky_middle_color(this.__wbg_ptr);
        return WowVec3.__wrap(ret);
    }
    /**
     * @param {WowVec3} arg0
     */
    set sky_middle_color(arg0) {
        _assertClass(arg0, WowVec3);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_wowlightresult_sky_middle_color(this.__wbg_ptr, ptr0);
    }
    /**
     * @returns {WowVec3}
     */
    get sky_band1_color() {
        const ret = wasm.__wbg_get_wowlightresult_sky_band1_color(this.__wbg_ptr);
        return WowVec3.__wrap(ret);
    }
    /**
     * @param {WowVec3} arg0
     */
    set sky_band1_color(arg0) {
        _assertClass(arg0, WowVec3);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_wowlightresult_sky_band1_color(this.__wbg_ptr, ptr0);
    }
    /**
     * @returns {WowVec3}
     */
    get sky_band2_color() {
        const ret = wasm.__wbg_get_wowlightresult_sky_band2_color(this.__wbg_ptr);
        return WowVec3.__wrap(ret);
    }
    /**
     * @param {WowVec3} arg0
     */
    set sky_band2_color(arg0) {
        _assertClass(arg0, WowVec3);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_wowlightresult_sky_band2_color(this.__wbg_ptr, ptr0);
    }
    /**
     * @returns {WowVec3}
     */
    get sky_smog_color() {
        const ret = wasm.__wbg_get_wowlightresult_sky_smog_color(this.__wbg_ptr);
        return WowVec3.__wrap(ret);
    }
    /**
     * @param {WowVec3} arg0
     */
    set sky_smog_color(arg0) {
        _assertClass(arg0, WowVec3);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_wowlightresult_sky_smog_color(this.__wbg_ptr, ptr0);
    }
    /**
     * @returns {WowVec3}
     */
    get sky_fog_color() {
        const ret = wasm.__wbg_get_wowlightresult_sky_fog_color(this.__wbg_ptr);
        return WowVec3.__wrap(ret);
    }
    /**
     * @param {WowVec3} arg0
     */
    set sky_fog_color(arg0) {
        _assertClass(arg0, WowVec3);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_wowlightresult_sky_fog_color(this.__wbg_ptr, ptr0);
    }
    /**
     * @returns {WowVec3}
     */
    get sun_color() {
        const ret = wasm.__wbg_get_wowlightresult_sun_color(this.__wbg_ptr);
        return WowVec3.__wrap(ret);
    }
    /**
     * @param {WowVec3} arg0
     */
    set sun_color(arg0) {
        _assertClass(arg0, WowVec3);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_wowlightresult_sun_color(this.__wbg_ptr, ptr0);
    }
    /**
     * @returns {WowVec3}
     */
    get cloud_sun_color() {
        const ret = wasm.__wbg_get_wowlightresult_cloud_sun_color(this.__wbg_ptr);
        return WowVec3.__wrap(ret);
    }
    /**
     * @param {WowVec3} arg0
     */
    set cloud_sun_color(arg0) {
        _assertClass(arg0, WowVec3);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_wowlightresult_cloud_sun_color(this.__wbg_ptr, ptr0);
    }
    /**
     * @returns {WowVec3}
     */
    get cloud_emissive_color() {
        const ret = wasm.__wbg_get_wowlightresult_cloud_emissive_color(this.__wbg_ptr);
        return WowVec3.__wrap(ret);
    }
    /**
     * @param {WowVec3} arg0
     */
    set cloud_emissive_color(arg0) {
        _assertClass(arg0, WowVec3);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_wowlightresult_cloud_emissive_color(this.__wbg_ptr, ptr0);
    }
    /**
     * @returns {WowVec3}
     */
    get cloud_layer1_ambient_color() {
        const ret = wasm.__wbg_get_wowlightresult_cloud_layer1_ambient_color(this.__wbg_ptr);
        return WowVec3.__wrap(ret);
    }
    /**
     * @param {WowVec3} arg0
     */
    set cloud_layer1_ambient_color(arg0) {
        _assertClass(arg0, WowVec3);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_wowlightresult_cloud_layer1_ambient_color(this.__wbg_ptr, ptr0);
    }
    /**
     * @returns {WowVec3}
     */
    get cloud_layer2_ambient_color() {
        const ret = wasm.__wbg_get_wowlightresult_cloud_layer2_ambient_color(this.__wbg_ptr);
        return WowVec3.__wrap(ret);
    }
    /**
     * @param {WowVec3} arg0
     */
    set cloud_layer2_ambient_color(arg0) {
        _assertClass(arg0, WowVec3);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_wowlightresult_cloud_layer2_ambient_color(this.__wbg_ptr, ptr0);
    }
    /**
     * @returns {WowVec3}
     */
    get ocean_close_color() {
        const ret = wasm.__wbg_get_wowlightresult_ocean_close_color(this.__wbg_ptr);
        return WowVec3.__wrap(ret);
    }
    /**
     * @param {WowVec3} arg0
     */
    set ocean_close_color(arg0) {
        _assertClass(arg0, WowVec3);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_wowlightresult_ocean_close_color(this.__wbg_ptr, ptr0);
    }
    /**
     * @returns {WowVec3}
     */
    get ocean_far_color() {
        const ret = wasm.__wbg_get_wowlightresult_ocean_far_color(this.__wbg_ptr);
        return WowVec3.__wrap(ret);
    }
    /**
     * @param {WowVec3} arg0
     */
    set ocean_far_color(arg0) {
        _assertClass(arg0, WowVec3);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_wowlightresult_ocean_far_color(this.__wbg_ptr, ptr0);
    }
    /**
     * @returns {WowVec3}
     */
    get river_close_color() {
        const ret = wasm.__wbg_get_wowlightresult_river_close_color(this.__wbg_ptr);
        return WowVec3.__wrap(ret);
    }
    /**
     * @param {WowVec3} arg0
     */
    set river_close_color(arg0) {
        _assertClass(arg0, WowVec3);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_wowlightresult_river_close_color(this.__wbg_ptr, ptr0);
    }
    /**
     * @returns {WowVec3}
     */
    get river_far_color() {
        const ret = wasm.__wbg_get_wowlightresult_river_far_color(this.__wbg_ptr);
        return WowVec3.__wrap(ret);
    }
    /**
     * @param {WowVec3} arg0
     */
    set river_far_color(arg0) {
        _assertClass(arg0, WowVec3);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_wowlightresult_river_far_color(this.__wbg_ptr, ptr0);
    }
    /**
     * @returns {WowVec3}
     */
    get shadow_opacity() {
        const ret = wasm.__wbg_get_wowlightresult_shadow_opacity(this.__wbg_ptr);
        return WowVec3.__wrap(ret);
    }
    /**
     * @param {WowVec3} arg0
     */
    set shadow_opacity(arg0) {
        _assertClass(arg0, WowVec3);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_wowlightresult_shadow_opacity(this.__wbg_ptr, ptr0);
    }
    /**
     * @returns {number}
     */
    get fog_end() {
        const ret = wasm.__wbg_get_wowlightresult_fog_end(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set fog_end(arg0) {
        wasm.__wbg_set_wowlightresult_fog_end(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get fog_scaler() {
        const ret = wasm.__wbg_get_wowlightresult_fog_scaler(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set fog_scaler(arg0) {
        wasm.__wbg_set_wowlightresult_fog_scaler(this.__wbg_ptr, arg0);
    }
}

const WowLiquidResultFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_wowliquidresult_free(ptr >>> 0, 1));

export class WowLiquidResult {

    static __wrap(ptr) {
        ptr = ptr >>> 0;
        const obj = Object.create(WowLiquidResult.prototype);
        obj.__wbg_ptr = ptr;
        WowLiquidResultFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }

    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WowLiquidResultFinalization.unregister(this);
        return ptr;
    }

    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_wowliquidresult_free(ptr, 0);
    }
    /**
     * @returns {number}
     */
    get flags() {
        const ret = wasm.__wbg_get_wowliquidresult_flags(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set flags(arg0) {
        wasm.__wbg_set_wowliquidresult_flags(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {string}
     */
    get name() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.__wbg_get_wowliquidresult_name(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * @param {string} arg0
     */
    set name(arg0) {
        const ptr0 = passStringToWasm0(arg0, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.__wbg_set_wowliquidresult_name(this.__wbg_ptr, ptr0, len0);
    }
    /**
     * @returns {string}
     */
    get tex0() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.__wbg_get_wowliquidresult_tex0(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * @param {string} arg0
     */
    set tex0(arg0) {
        const ptr0 = passStringToWasm0(arg0, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.__wbg_set_wowliquidresult_tex0(this.__wbg_ptr, ptr0, len0);
    }
    /**
     * @returns {string}
     */
    get tex1() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.__wbg_get_wowliquidresult_tex1(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * @param {string} arg0
     */
    set tex1(arg0) {
        const ptr0 = passStringToWasm0(arg0, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.__wbg_set_wowliquidresult_tex1(this.__wbg_ptr, ptr0, len0);
    }
    /**
     * @returns {string}
     */
    get tex2() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.__wbg_get_wowliquidresult_tex2(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * @param {string} arg0
     */
    set tex2(arg0) {
        const ptr0 = passStringToWasm0(arg0, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.__wbg_set_wowliquidresult_tex2(this.__wbg_ptr, ptr0, len0);
    }
    /**
     * @returns {string}
     */
    get tex3() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.__wbg_get_wowliquidresult_tex3(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * @param {string} arg0
     */
    set tex3(arg0) {
        const ptr0 = passStringToWasm0(arg0, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.__wbg_set_wowliquidresult_tex3(this.__wbg_ptr, ptr0, len0);
    }
    /**
     * @returns {string}
     */
    get tex4() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.__wbg_get_wowliquidresult_tex4(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * @param {string} arg0
     */
    set tex4(arg0) {
        const ptr0 = passStringToWasm0(arg0, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.__wbg_set_wowliquidresult_tex4(this.__wbg_ptr, ptr0, len0);
    }
    /**
     * @returns {string}
     */
    get tex5() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.__wbg_get_wowliquidresult_tex5(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * @param {string} arg0
     */
    set tex5(arg0) {
        const ptr0 = passStringToWasm0(arg0, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.__wbg_set_wowliquidresult_tex5(this.__wbg_ptr, ptr0, len0);
    }
}

const WowM2Finalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_wowm2_free(ptr >>> 0, 1));

export class WowM2 {

    static __wrap(ptr) {
        ptr = ptr >>> 0;
        const obj = Object.create(WowM2.prototype);
        obj.__wbg_ptr = ptr;
        WowM2Finalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }

    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WowM2Finalization.unregister(this);
        return ptr;
    }

    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_wowm2_free(ptr, 0);
    }
    /**
     * @returns {Uint32Array}
     */
    get texture_ids() {
        const ret = wasm.__wbg_get_wowm2_texture_ids(this.__wbg_ptr);
        var v1 = getArrayU32FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        return v1;
    }
    /**
     * @param {Uint32Array} arg0
     */
    set texture_ids(arg0) {
        const ptr0 = passArray32ToWasm0(arg0, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.__wbg_set_wowm2_texture_ids(this.__wbg_ptr, ptr0, len0);
    }
    /**
     * @returns {number}
     */
    get flags() {
        const ret = wasm.__wbg_get_wowm2_flags(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @param {number} arg0
     */
    set flags(arg0) {
        wasm.__wbg_set_wowm2_flags(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {Uint32Array}
     */
    get skin_ids() {
        const ret = wasm.__wbg_get_wowm2_skin_ids(this.__wbg_ptr);
        var v1 = getArrayU32FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        return v1;
    }
    /**
     * @param {Uint32Array} arg0
     */
    set skin_ids(arg0) {
        const ptr0 = passArray32ToWasm0(arg0, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.__wbg_set_wowm2_skin_ids(this.__wbg_ptr, ptr0, len0);
    }
    /**
     * @returns {string}
     */
    get name() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.__wbg_get_wowm2_name(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * @param {string} arg0
     */
    set name(arg0) {
        const ptr0 = passStringToWasm0(arg0, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.__wbg_set_wowm2_name(this.__wbg_ptr, ptr0, len0);
    }
    /**
     * @returns {WowM2Material[]}
     */
    get materials() {
        const ret = wasm.__wbg_get_wowm2_materials(this.__wbg_ptr);
        var v1 = getArrayJsValueFromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        return v1;
    }
    /**
     * @param {WowM2Material[]} arg0
     */
    set materials(arg0) {
        const ptr0 = passArrayJsValueToWasm0(arg0, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.__wbg_set_wowm2_materials(this.__wbg_ptr, ptr0, len0);
    }
    /**
     * @param {number} index
     * @returns {number | undefined}
     */
    get_txac_value(index) {
        const ret = wasm.wowm2_get_txac_value(this.__wbg_ptr, index);
        return ret === 0xFFFFFF ? undefined : ret;
    }
    /**
     * @returns {WowAABBox}
     */
    get_bounding_box() {
        const ret = wasm.wowm2_get_bounding_box(this.__wbg_ptr);
        return WowAABBox.__wrap(ret);
    }
    /**
     * @returns {Uint16Array}
     */
    take_bone_lookup() {
        const ret = wasm.wowm2_take_bone_lookup(this.__wbg_ptr);
        var v1 = getArrayU16FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 2, 2);
        return v1;
    }
    /**
     * @returns {Uint8Array}
     */
    take_vertex_data() {
        const ret = wasm.wowm2_take_vertex_data(this.__wbg_ptr);
        var v1 = getArrayU8FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 1, 1);
        return v1;
    }
    /**
     * @returns {number}
     */
    static get_vertex_stride() {
        const ret = wasm.wowm2_get_vertex_stride();
        return ret >>> 0;
    }
    /**
     * @returns {number}
     */
    get_bounding_radius() {
        const ret = wasm.wowm2_get_bounding_radius(this.__wbg_ptr);
        return ret;
    }
    /**
     * @returns {Uint16Array}
     */
    take_texture_lookup() {
        const ret = wasm.wowm2_take_texture_lookup(this.__wbg_ptr);
        var v1 = getArrayU16FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 2, 2);
        return v1;
    }
    /**
     * @returns {WowM2LegacyTexture[]}
     */
    take_legacy_textures() {
        const ret = wasm.wowm2_take_legacy_textures(this.__wbg_ptr);
        var v1 = getArrayJsValueFromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        return v1;
    }
    /**
     * @returns {WowM2AnimationManager}
     */
    take_animation_manager() {
        const ret = wasm.wowm2_take_animation_manager(this.__wbg_ptr);
        return WowM2AnimationManager.__wrap(ret);
    }
    /**
     * @returns {WowM2ParticleEmitter[]}
     */
    take_particle_emitters() {
        const ret = wasm.wowm2_take_particle_emitters(this.__wbg_ptr);
        var v1 = getArrayJsValueFromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        return v1;
    }
    /**
     * @returns {Uint16Array}
     */
    take_texture_transform_lookup() {
        const ret = wasm.wowm2_take_texture_transform_lookup(this.__wbg_ptr);
        var v1 = getArrayU16FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 2, 2);
        return v1;
    }
    /**
     * @returns {Uint16Array}
     */
    take_texture_transparency_lookup() {
        const ret = wasm.wowm2_take_texture_transparency_lookup(this.__wbg_ptr);
        var v1 = getArrayU16FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 2, 2);
        return v1;
    }
    /**
     * @param {Uint8Array} data
     * @returns {WowM2}
     */
    static new(data) {
        const ptr0 = passArray8ToWasm0(data, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.wowm2_new(ptr0, len0);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return WowM2.__wrap(ret[0]);
    }
}

const WowM2AnimationManagerFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_wowm2animationmanager_free(ptr >>> 0, 1));

export class WowM2AnimationManager {

    static __wrap(ptr) {
        ptr = ptr >>> 0;
        const obj = Object.create(WowM2AnimationManager.prototype);
        obj.__wbg_ptr = ptr;
        WowM2AnimationManagerFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }

    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WowM2AnimationManagerFinalization.unregister(this);
        return ptr;
    }

    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_wowm2animationmanager_free(ptr, 0);
    }
    /**
     * @param {Float32Array} bone_translations
     * @param {Float32Array} bone_rotations
     * @param {Float32Array} bone_scalings
     */
    update_bones(bone_translations, bone_rotations, bone_scalings) {
        wasm.wowm2animationmanager_update_bones(this.__wbg_ptr, bone_translations, bone_rotations, bone_scalings);
    }
    /**
     * @returns {number}
     */
    get_num_bones() {
        const ret = wasm.wowm2animationmanager_get_num_bones(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @param {Float32Array} ambient_light_colors
     * @param {Float32Array} diffuse_light_colors
     * @param {Float32Array} light_attenuation_starts
     * @param {Float32Array} light_attenuation_ends
     * @param {Uint8Array} light_visibilities
     */
    update_lights(ambient_light_colors, diffuse_light_colors, light_attenuation_starts, light_attenuation_ends, light_visibilities) {
        wasm.wowm2animationmanager_update_lights(this.__wbg_ptr, ambient_light_colors, diffuse_light_colors, light_attenuation_starts, light_attenuation_ends, light_visibilities);
    }
    /**
     * @returns {WowM2BoneFlags[]}
     */
    get_bone_flags() {
        const ret = wasm.wowm2animationmanager_get_bone_flags(this.__wbg_ptr);
        var v1 = getArrayJsValueFromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        return v1;
    }
    /**
     * @returns {number}
     */
    get_num_colors() {
        const ret = wasm.wowm2animationmanager_get_num_colors(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @returns {number}
     */
    get_num_lights() {
        const ret = wasm.wowm2animationmanager_get_num_lights(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @returns {WowVec3[]}
     */
    get_bone_pivots() {
        const ret = wasm.wowm2animationmanager_get_bone_pivots(this.__wbg_ptr);
        var v1 = getArrayJsValueFromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        return v1;
    }
    /**
     * @returns {Int16Array}
     */
    get_light_bones() {
        const ret = wasm.wowm2animationmanager_get_light_bones(this.__wbg_ptr);
        var v1 = getArrayI16FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 2, 2);
        return v1;
    }
    /**
     * @param {number} id
     */
    set_sequence_id(id) {
        wasm.wowm2animationmanager_set_sequence_id(this.__wbg_ptr, id);
    }
    /**
     * @param {Float32Array} transparencies
     * @param {Float32Array} texture_translations
     * @param {Float32Array} texture_rotations
     * @param {Float32Array} texture_scalings
     */
    update_textures(transparencies, texture_translations, texture_rotations, texture_scalings) {
        wasm.wowm2animationmanager_update_textures(this.__wbg_ptr, transparencies, texture_translations, texture_rotations, texture_scalings);
    }
    /**
     * @returns {Int16Array}
     */
    get_bone_parents() {
        const ret = wasm.wowm2animationmanager_get_bone_parents(this.__wbg_ptr);
        var v1 = getArrayI16FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 2, 2);
        return v1;
    }
    /**
     * @returns {Uint16Array}
     */
    get_sequence_ids() {
        const ret = wasm.wowm2animationmanager_get_sequence_ids(this.__wbg_ptr);
        var v1 = getArrayU16FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 2, 2);
        return v1;
    }
    /**
     * @returns {Float32Array}
     */
    get_light_positions() {
        const ret = wasm.wowm2animationmanager_get_light_positions(this.__wbg_ptr);
        var v1 = getArrayF32FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        return v1;
    }
    /**
     * @param {Float32Array} colors
     */
    update_vertex_colors(colors) {
        wasm.wowm2animationmanager_update_vertex_colors(this.__wbg_ptr, colors);
    }
    /**
     * @returns {number}
     */
    get_num_texture_weights() {
        const ret = wasm.wowm2animationmanager_get_num_texture_weights(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @returns {number}
     */
    get_num_transformations() {
        const ret = wasm.wowm2animationmanager_get_num_transformations(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @param {number} delta_time
     */
    update(delta_time) {
        wasm.wowm2animationmanager_update(this.__wbg_ptr, delta_time);
    }
}

const WowM2BoneFlagsFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_wowm2boneflags_free(ptr >>> 0, 1));

export class WowM2BoneFlags {

    static __wrap(ptr) {
        ptr = ptr >>> 0;
        const obj = Object.create(WowM2BoneFlags.prototype);
        obj.__wbg_ptr = ptr;
        WowM2BoneFlagsFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }

    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WowM2BoneFlagsFinalization.unregister(this);
        return ptr;
    }

    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_wowm2boneflags_free(ptr, 0);
    }
    /**
     * @param {number} x
     * @returns {WowM2BoneFlags}
     */
    static new(x) {
        const ret = wasm.wowm2boneflags_new(x);
        return WowM2BoneFlags.__wrap(ret);
    }
    /**
     * @returns {boolean}
     */
    get ignore_parent_translate() {
        const ret = wasm.__wbg_get_wowm2boneflags_ignore_parent_translate(this.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * @param {boolean} arg0
     */
    set ignore_parent_translate(arg0) {
        wasm.__wbg_set_wowm2boneflags_ignore_parent_translate(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {boolean}
     */
    get ignore_parent_scale() {
        const ret = wasm.__wbg_get_wowm2boneflags_ignore_parent_scale(this.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * @param {boolean} arg0
     */
    set ignore_parent_scale(arg0) {
        wasm.__wbg_set_wowm2boneflags_ignore_parent_scale(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {boolean}
     */
    get ignore_parent_rotation() {
        const ret = wasm.__wbg_get_wowm2boneflags_ignore_parent_rotation(this.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * @param {boolean} arg0
     */
    set ignore_parent_rotation(arg0) {
        wasm.__wbg_set_wowm2boneflags_ignore_parent_rotation(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {boolean}
     */
    get spherical_billboard() {
        const ret = wasm.__wbg_get_wowm2boneflags_spherical_billboard(this.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * @param {boolean} arg0
     */
    set spherical_billboard(arg0) {
        wasm.__wbg_set_wowm2boneflags_spherical_billboard(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {boolean}
     */
    get cylindrical_billboard_lock_x() {
        const ret = wasm.__wbg_get_wowm2boneflags_cylindrical_billboard_lock_x(this.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * @param {boolean} arg0
     */
    set cylindrical_billboard_lock_x(arg0) {
        wasm.__wbg_set_wowm2boneflags_cylindrical_billboard_lock_x(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {boolean}
     */
    get cylindrical_billboard_lock_y() {
        const ret = wasm.__wbg_get_wowm2boneflags_cylindrical_billboard_lock_y(this.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * @param {boolean} arg0
     */
    set cylindrical_billboard_lock_y(arg0) {
        wasm.__wbg_set_wowm2boneflags_cylindrical_billboard_lock_y(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {boolean}
     */
    get cylindrical_billboard_lock_z() {
        const ret = wasm.__wbg_get_wowm2boneflags_cylindrical_billboard_lock_z(this.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * @param {boolean} arg0
     */
    set cylindrical_billboard_lock_z(arg0) {
        wasm.__wbg_set_wowm2boneflags_cylindrical_billboard_lock_z(this.__wbg_ptr, arg0);
    }
}

const WowM2LegacyTextureFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_wowm2legacytexture_free(ptr >>> 0, 1));

export class WowM2LegacyTexture {

    static __wrap(ptr) {
        ptr = ptr >>> 0;
        const obj = Object.create(WowM2LegacyTexture.prototype);
        obj.__wbg_ptr = ptr;
        WowM2LegacyTextureFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }

    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WowM2LegacyTextureFinalization.unregister(this);
        return ptr;
    }

    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_wowm2legacytexture_free(ptr, 0);
    }
    /**
     * @returns {string}
     */
    get filename() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.__wbg_get_wowm2legacytexture_filename(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * @param {string} arg0
     */
    set filename(arg0) {
        const ptr0 = passStringToWasm0(arg0, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.__wbg_set_wowm2legacytexture_filename(this.__wbg_ptr, ptr0, len0);
    }
    /**
     * @returns {number}
     */
    get flags() {
        const ret = wasm.__wbg_get_wowm2legacytexture_flags(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @param {number} arg0
     */
    set flags(arg0) {
        wasm.__wbg_set_wowm2legacytexture_flags(this.__wbg_ptr, arg0);
    }
}

const WowM2MaterialFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_wowm2material_free(ptr >>> 0, 1));

export class WowM2Material {

    static __wrap(ptr) {
        ptr = ptr >>> 0;
        const obj = Object.create(WowM2Material.prototype);
        obj.__wbg_ptr = ptr;
        WowM2MaterialFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }

    static __unwrap(jsValue) {
        if (!(jsValue instanceof WowM2Material)) {
            return 0;
        }
        return jsValue.__destroy_into_raw();
    }

    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WowM2MaterialFinalization.unregister(this);
        return ptr;
    }

    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_wowm2material_free(ptr, 0);
    }
    /**
     * @returns {number}
     */
    get flags() {
        const ret = wasm.__wbg_get_wowm2material_flags(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set flags(arg0) {
        wasm.__wbg_set_wowm2material_flags(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {WowM2BlendingMode}
     */
    get blending_mode() {
        const ret = wasm.__wbg_get_wowm2material_blending_mode(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {WowM2BlendingMode} arg0
     */
    set blending_mode(arg0) {
        wasm.__wbg_set_wowm2material_blending_mode(this.__wbg_ptr, arg0);
    }
}

const WowM2MaterialFlagsFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_wowm2materialflags_free(ptr >>> 0, 1));

export class WowM2MaterialFlags {

    static __wrap(ptr) {
        ptr = ptr >>> 0;
        const obj = Object.create(WowM2MaterialFlags.prototype);
        obj.__wbg_ptr = ptr;
        WowM2MaterialFlagsFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }

    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WowM2MaterialFlagsFinalization.unregister(this);
        return ptr;
    }

    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_wowm2materialflags_free(ptr, 0);
    }
    /**
     * @param {number} x
     * @returns {WowM2MaterialFlags}
     */
    static new(x) {
        const ret = wasm.wowm2materialflags_new(x);
        return WowM2MaterialFlags.__wrap(ret);
    }
    /**
     * @returns {boolean}
     */
    get unlit() {
        const ret = wasm.__wbg_get_wowm2boneflags_ignore_parent_translate(this.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * @param {boolean} arg0
     */
    set unlit(arg0) {
        wasm.__wbg_set_wowm2boneflags_ignore_parent_translate(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {boolean}
     */
    get unfogged() {
        const ret = wasm.__wbg_get_wowm2boneflags_ignore_parent_scale(this.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * @param {boolean} arg0
     */
    set unfogged(arg0) {
        wasm.__wbg_set_wowm2boneflags_ignore_parent_scale(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {boolean}
     */
    get two_sided() {
        const ret = wasm.__wbg_get_wowm2boneflags_ignore_parent_rotation(this.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * @param {boolean} arg0
     */
    set two_sided(arg0) {
        wasm.__wbg_set_wowm2boneflags_ignore_parent_rotation(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {boolean}
     */
    get depth_tested() {
        const ret = wasm.__wbg_get_wowm2boneflags_spherical_billboard(this.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * @param {boolean} arg0
     */
    set depth_tested(arg0) {
        wasm.__wbg_set_wowm2boneflags_spherical_billboard(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {boolean}
     */
    get depth_write() {
        const ret = wasm.__wbg_get_wowm2boneflags_cylindrical_billboard_lock_x(this.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * @param {boolean} arg0
     */
    set depth_write(arg0) {
        wasm.__wbg_set_wowm2boneflags_cylindrical_billboard_lock_x(this.__wbg_ptr, arg0);
    }
}

const WowM2ParticleEmitterFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_wowm2particleemitter_free(ptr >>> 0, 1));

export class WowM2ParticleEmitter {

    static __wrap(ptr) {
        ptr = ptr >>> 0;
        const obj = Object.create(WowM2ParticleEmitter.prototype);
        obj.__wbg_ptr = ptr;
        WowM2ParticleEmitterFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }

    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WowM2ParticleEmitterFinalization.unregister(this);
        return ptr;
    }

    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_wowm2particleemitter_free(ptr, 0);
    }
    /**
     * @returns {number}
     */
    get max_particles() {
        const ret = wasm.__wbg_get_wowm2particleemitter_max_particles(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @param {number} arg0
     */
    set max_particles(arg0) {
        wasm.__wbg_set_wowm2particleemitter_max_particles(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {WowM2ParticleEmitterParams}
     */
    get params() {
        const ret = wasm.__wbg_get_wowm2particleemitter_params(this.__wbg_ptr);
        return WowM2ParticleEmitterParams.__wrap(ret);
    }
    /**
     * @param {WowM2ParticleEmitterParams} arg0
     */
    set params(arg0) {
        _assertClass(arg0, WowM2ParticleEmitterParams);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_wowm2particleemitter_params(this.__wbg_ptr, ptr0);
    }
    /**
     * @returns {number}
     */
    get tex_scale_x() {
        const ret = wasm.__wbg_get_wowm2particleemitter_tex_scale_x(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set tex_scale_x(arg0) {
        wasm.__wbg_set_wowm2particleemitter_tex_scale_x(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get tex_scale_y() {
        const ret = wasm.__wbg_get_wowm2particleemitter_tex_scale_y(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set tex_scale_y(arg0) {
        wasm.__wbg_set_wowm2particleemitter_tex_scale_y(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get alpha_test() {
        const ret = wasm.__wbg_get_wowm2particleemitter_alpha_test(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set alpha_test(arg0) {
        wasm.__wbg_set_wowm2particleemitter_alpha_test(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {WowM2BlendingMode}
     */
    get blend_mode() {
        const ret = wasm.__wbg_get_wowm2particleemitter_blend_mode(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {WowM2BlendingMode} arg0
     */
    set blend_mode(arg0) {
        wasm.__wbg_set_wowm2particleemitter_blend_mode(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {WowM2ParticleShaderType}
     */
    get frag_shader_type() {
        const ret = wasm.__wbg_get_wowm2particleemitter_frag_shader_type(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {WowM2ParticleShaderType} arg0
     */
    set frag_shader_type(arg0) {
        wasm.__wbg_set_wowm2particleemitter_frag_shader_type(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get bone() {
        const ret = wasm.__wbg_get_wowm2particleemitter_bone(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set bone(arg0) {
        wasm.__wbg_set_wowm2particleemitter_bone(this.__wbg_ptr, arg0);
    }
    /**
     * @param {Float32Array} texture
     */
    fill_texture(texture) {
        wasm.wowm2particleemitter_fill_texture(this.__wbg_ptr, texture);
    }
    /**
     * @returns {number}
     */
    num_particles() {
        const ret = wasm.wowm2particleemitter_num_particles(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @returns {Uint16Array}
     */
    get_texture_ids() {
        const ret = wasm.wowm2particleemitter_get_texture_ids(this.__wbg_ptr);
        var v1 = getArrayU16FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 2, 2);
        return v1;
    }
    /**
     * @returns {number}
     */
    static get_texels_per_particle() {
        const ret = wasm.wowm2particleemitter_get_texels_per_particle();
        return ret >>> 0;
    }
    /**
     * @param {number} dt_ms
     * @param {WowM2AnimationManager} animation_manager
     * @param {Float32Array} bone_transform_slice
     * @param {Float32Array} bone_post_billboard_transform_slice
     */
    update(dt_ms, animation_manager, bone_transform_slice, bone_post_billboard_transform_slice) {
        _assertClass(animation_manager, WowM2AnimationManager);
        const ptr0 = passArrayF32ToWasm0(bone_transform_slice, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        const ptr1 = passArrayF32ToWasm0(bone_post_billboard_transform_slice, wasm.__wbindgen_malloc);
        const len1 = WASM_VECTOR_LEN;
        wasm.wowm2particleemitter_update(this.__wbg_ptr, dt_ms, animation_manager.__wbg_ptr, ptr0, len0, ptr1, len1);
    }
}

const WowM2ParticleEmitterParamsFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_wowm2particleemitterparams_free(ptr >>> 0, 1));

export class WowM2ParticleEmitterParams {

    static __wrap(ptr) {
        ptr = ptr >>> 0;
        const obj = Object.create(WowM2ParticleEmitterParams.prototype);
        obj.__wbg_ptr = ptr;
        WowM2ParticleEmitterParamsFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }

    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WowM2ParticleEmitterParamsFinalization.unregister(this);
        return ptr;
    }

    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_wowm2particleemitterparams_free(ptr, 0);
    }
    /**
     * @returns {boolean}
     */
    get enabled() {
        const ret = wasm.__wbg_get_wowm2particleemitterparams_enabled(this.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * @param {boolean} arg0
     */
    set enabled(arg0) {
        wasm.__wbg_set_wowm2particleemitterparams_enabled(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get emission_speed() {
        const ret = wasm.__wbg_get_wowm2particleemitterparams_emission_speed(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set emission_speed(arg0) {
        wasm.__wbg_set_wowm2particleemitterparams_emission_speed(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get speed_variation() {
        const ret = wasm.__wbg_get_wowm2particleemitterparams_speed_variation(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set speed_variation(arg0) {
        wasm.__wbg_set_wowm2particleemitterparams_speed_variation(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get vertical_range() {
        const ret = wasm.__wbg_get_wowm2particleemitterparams_vertical_range(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set vertical_range(arg0) {
        wasm.__wbg_set_wowm2particleemitterparams_vertical_range(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get horizontal_range() {
        const ret = wasm.__wbg_get_wowm2particleemitterparams_horizontal_range(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set horizontal_range(arg0) {
        wasm.__wbg_set_wowm2particleemitterparams_horizontal_range(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get lifespan() {
        const ret = wasm.__wbg_get_wowm2particleemitterparams_lifespan(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set lifespan(arg0) {
        wasm.__wbg_set_wowm2particleemitterparams_lifespan(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get emission_rate() {
        const ret = wasm.__wbg_get_wowm2particleemitterparams_emission_rate(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set emission_rate(arg0) {
        wasm.__wbg_set_wowm2particleemitterparams_emission_rate(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get emission_area_length() {
        const ret = wasm.__wbg_get_wowm2particleemitterparams_emission_area_length(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set emission_area_length(arg0) {
        wasm.__wbg_set_wowm2particleemitterparams_emission_area_length(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get emission_area_width() {
        const ret = wasm.__wbg_get_wowm2particleemitterparams_emission_area_width(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set emission_area_width(arg0) {
        wasm.__wbg_set_wowm2particleemitterparams_emission_area_width(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get z_source() {
        const ret = wasm.__wbg_get_wowm2particleemitterparams_z_source(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set z_source(arg0) {
        wasm.__wbg_set_wowm2particleemitterparams_z_source(this.__wbg_ptr, arg0);
    }
}

const WowMapFileDataIDsFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_wowmapfiledataids_free(ptr >>> 0, 1));

export class WowMapFileDataIDs {

    static __wrap(ptr) {
        ptr = ptr >>> 0;
        const obj = Object.create(WowMapFileDataIDs.prototype);
        obj.__wbg_ptr = ptr;
        WowMapFileDataIDsFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }

    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WowMapFileDataIDsFinalization.unregister(this);
        return ptr;
    }

    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_wowmapfiledataids_free(ptr, 0);
    }
    /**
     * @returns {number}
     */
    get root_adt() {
        const ret = wasm.__wbg_get_wowareainfo_flags(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @param {number} arg0
     */
    set root_adt(arg0) {
        wasm.__wbg_set_wowareainfo_flags(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get obj0_adt() {
        const ret = wasm.__wbg_get_wowareainfo_async_id(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @param {number} arg0
     */
    set obj0_adt(arg0) {
        wasm.__wbg_set_wowareainfo_async_id(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get obj1_adt() {
        const ret = wasm.__wbg_get_wowmapfiledataids_obj1_adt(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @param {number} arg0
     */
    set obj1_adt(arg0) {
        wasm.__wbg_set_wowmapfiledataids_obj1_adt(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get tex0_adt() {
        const ret = wasm.__wbg_get_wowmapfiledataids_tex0_adt(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @param {number} arg0
     */
    set tex0_adt(arg0) {
        wasm.__wbg_set_wowmapfiledataids_tex0_adt(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get lod_adt() {
        const ret = wasm.__wbg_get_wowmapfiledataids_lod_adt(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @param {number} arg0
     */
    set lod_adt(arg0) {
        wasm.__wbg_set_wowmapfiledataids_lod_adt(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get map_texture() {
        const ret = wasm.__wbg_get_wowmapfiledataids_map_texture(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @param {number} arg0
     */
    set map_texture(arg0) {
        wasm.__wbg_set_wowmapfiledataids_map_texture(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get map_texture_n() {
        const ret = wasm.__wbg_get_wowglobalwmodefinition_name_id(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @param {number} arg0
     */
    set map_texture_n(arg0) {
        wasm.__wbg_set_wowglobalwmodefinition_name_id(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get minimap_texture() {
        const ret = wasm.__wbg_get_wowglobalwmodefinition_unique_id(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @param {number} arg0
     */
    set minimap_texture(arg0) {
        wasm.__wbg_set_wowglobalwmodefinition_unique_id(this.__wbg_ptr, arg0);
    }
}

const WowModelBatchFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_wowmodelbatch_free(ptr >>> 0, 1));

export class WowModelBatch {

    static __wrap(ptr) {
        ptr = ptr >>> 0;
        const obj = Object.create(WowModelBatch.prototype);
        obj.__wbg_ptr = ptr;
        WowModelBatchFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }

    static __unwrap(jsValue) {
        if (!(jsValue instanceof WowModelBatch)) {
            return 0;
        }
        return jsValue.__destroy_into_raw();
    }

    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WowModelBatchFinalization.unregister(this);
        return ptr;
    }

    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_wowmodelbatch_free(ptr, 0);
    }
    /**
     * @returns {WowPixelShader}
     */
    get_pixel_shader() {
        const ret = wasm.wowmodelbatch_get_pixel_shader(this.__wbg_ptr);
        return ret;
    }
    /**
     * @returns {WowVertexShader}
     */
    get_vertex_shader() {
        const ret = wasm.wowmodelbatch_get_vertex_shader(this.__wbg_ptr);
        return ret;
    }
    /**
     * @returns {number}
     */
    get flags() {
        const ret = wasm.__wbg_get_wowmodelbatch_flags(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set flags(arg0) {
        wasm.__wbg_set_wowmodelbatch_flags(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get priority_plane() {
        const ret = wasm.__wbg_get_wowmodelbatch_priority_plane(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set priority_plane(arg0) {
        wasm.__wbg_set_wowmodelbatch_priority_plane(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get shader_id() {
        const ret = wasm.__wbg_get_wowmodelbatch_shader_id(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set shader_id(arg0) {
        wasm.__wbg_set_wowmodelbatch_shader_id(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get skin_submesh_index() {
        const ret = wasm.__wbg_get_wowm2material_flags(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set skin_submesh_index(arg0) {
        wasm.__wbg_set_wowm2material_flags(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get geoset_index() {
        const ret = wasm.__wbg_get_wowmodelbatch_geoset_index(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set geoset_index(arg0) {
        wasm.__wbg_set_wowmodelbatch_geoset_index(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get color_index() {
        const ret = wasm.__wbg_get_wowmodelbatch_color_index(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set color_index(arg0) {
        wasm.__wbg_set_wowmodelbatch_color_index(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get material_index() {
        const ret = wasm.__wbg_get_wowmodelbatch_material_index(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set material_index(arg0) {
        wasm.__wbg_set_wowmodelbatch_material_index(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get material_layer() {
        const ret = wasm.__wbg_get_wowmodelbatch_material_layer(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set material_layer(arg0) {
        wasm.__wbg_set_wowmodelbatch_material_layer(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get texture_count() {
        const ret = wasm.__wbg_get_wowmodelbatch_texture_count(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set texture_count(arg0) {
        wasm.__wbg_set_wowmodelbatch_texture_count(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get texture_combo_index() {
        const ret = wasm.__wbg_get_wowmodelbatch_texture_combo_index(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set texture_combo_index(arg0) {
        wasm.__wbg_set_wowmodelbatch_texture_combo_index(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get texture_coord_combo_index() {
        const ret = wasm.__wbg_get_wowmodelbatch_texture_coord_combo_index(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set texture_coord_combo_index(arg0) {
        wasm.__wbg_set_wowmodelbatch_texture_coord_combo_index(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get texture_weight_combo_index() {
        const ret = wasm.__wbg_get_wowmodelbatch_texture_weight_combo_index(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set texture_weight_combo_index(arg0) {
        wasm.__wbg_set_wowmodelbatch_texture_weight_combo_index(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get texture_transform_combo_index() {
        const ret = wasm.__wbg_get_wowmodelbatch_texture_transform_combo_index(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set texture_transform_combo_index(arg0) {
        wasm.__wbg_set_wowmodelbatch_texture_transform_combo_index(this.__wbg_ptr, arg0);
    }
}

const WowMphdFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_wowmphd_free(ptr >>> 0, 1));

export class WowMphd {

    static __wrap(ptr) {
        ptr = ptr >>> 0;
        const obj = Object.create(WowMphd.prototype);
        obj.__wbg_ptr = ptr;
        WowMphdFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }

    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WowMphdFinalization.unregister(this);
        return ptr;
    }

    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_wowmphd_free(ptr, 0);
    }
    /**
     * @returns {number}
     */
    get flags() {
        const ret = wasm.__wbg_get_wowareainfo_flags(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @param {number} arg0
     */
    set flags(arg0) {
        wasm.__wbg_set_wowareainfo_flags(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get lgt_file_data_id() {
        const ret = wasm.__wbg_get_wowareainfo_async_id(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @param {number} arg0
     */
    set lgt_file_data_id(arg0) {
        wasm.__wbg_set_wowareainfo_async_id(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get occ_file_data_id() {
        const ret = wasm.__wbg_get_wowmapfiledataids_obj1_adt(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @param {number} arg0
     */
    set occ_file_data_id(arg0) {
        wasm.__wbg_set_wowmapfiledataids_obj1_adt(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get fogs_file_data_id() {
        const ret = wasm.__wbg_get_wowmapfiledataids_tex0_adt(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @param {number} arg0
     */
    set fogs_file_data_id(arg0) {
        wasm.__wbg_set_wowmapfiledataids_tex0_adt(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get mpv_file_data_id() {
        const ret = wasm.__wbg_get_wowmapfiledataids_lod_adt(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @param {number} arg0
     */
    set mpv_file_data_id(arg0) {
        wasm.__wbg_set_wowmapfiledataids_lod_adt(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get tex_file_data_id() {
        const ret = wasm.__wbg_get_wowmapfiledataids_map_texture(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @param {number} arg0
     */
    set tex_file_data_id(arg0) {
        wasm.__wbg_set_wowmapfiledataids_map_texture(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get wdl_file_data_id() {
        const ret = wasm.__wbg_get_wowglobalwmodefinition_name_id(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @param {number} arg0
     */
    set wdl_file_data_id(arg0) {
        wasm.__wbg_set_wowglobalwmodefinition_name_id(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get pd4_file_data_id() {
        const ret = wasm.__wbg_get_wowglobalwmodefinition_unique_id(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @param {number} arg0
     */
    set pd4_file_data_id(arg0) {
        wasm.__wbg_set_wowglobalwmodefinition_unique_id(this.__wbg_ptr, arg0);
    }
}

const WowPlaneFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_wowplane_free(ptr >>> 0, 1));

export class WowPlane {

    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WowPlaneFinalization.unregister(this);
        return ptr;
    }

    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_wowplane_free(ptr, 0);
    }
    /**
     * @returns {WowVec3}
     */
    get normal() {
        const ret = wasm.__wbg_get_wowaabbox_min(this.__wbg_ptr);
        return WowVec3.__wrap(ret);
    }
    /**
     * @param {WowVec3} arg0
     */
    set normal(arg0) {
        _assertClass(arg0, WowVec3);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_wowaabbox_min(this.__wbg_ptr, ptr0);
    }
    /**
     * @returns {number}
     */
    get distance() {
        const ret = wasm.__wbg_get_wowplane_distance(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set distance(arg0) {
        wasm.__wbg_set_wowplane_distance(this.__wbg_ptr, arg0);
    }
}

const WowQuatFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_wowquat_free(ptr >>> 0, 1));

export class WowQuat {

    static __wrap(ptr) {
        ptr = ptr >>> 0;
        const obj = Object.create(WowQuat.prototype);
        obj.__wbg_ptr = ptr;
        WowQuatFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }

    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WowQuatFinalization.unregister(this);
        return ptr;
    }

    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_wowquat_free(ptr, 0);
    }
    /**
     * @returns {number}
     */
    get x() {
        const ret = wasm.__wbg_get_wowquat_x(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set x(arg0) {
        wasm.__wbg_set_wowquat_x(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get y() {
        const ret = wasm.__wbg_get_wowquat_y(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set y(arg0) {
        wasm.__wbg_set_wowquat_y(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get z() {
        const ret = wasm.__wbg_get_wowquat_z(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set z(arg0) {
        wasm.__wbg_set_wowquat_z(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get w() {
        const ret = wasm.__wbg_get_wowplane_distance(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set w(arg0) {
        wasm.__wbg_set_wowplane_distance(this.__wbg_ptr, arg0);
    }
}

const WowQuat16Finalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_wowquat16_free(ptr >>> 0, 1));

export class WowQuat16 {

    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WowQuat16Finalization.unregister(this);
        return ptr;
    }

    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_wowquat16_free(ptr, 0);
    }
    /**
     * @returns {number}
     */
    get x() {
        const ret = wasm.__wbg_get_wowquat16_x(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set x(arg0) {
        wasm.__wbg_set_wowquat16_x(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get y() {
        const ret = wasm.__wbg_get_wowquat16_y(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set y(arg0) {
        wasm.__wbg_set_wowquat16_y(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get z() {
        const ret = wasm.__wbg_get_wowquat16_z(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set z(arg0) {
        wasm.__wbg_set_wowquat16_z(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get w() {
        const ret = wasm.__wbg_get_wowquat16_w(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set w(arg0) {
        wasm.__wbg_set_wowquat16_w(this.__wbg_ptr, arg0);
    }
}

const WowRgbaFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_wowrgba_free(ptr >>> 0, 1));

export class WowRgba {

    static __wrap(ptr) {
        ptr = ptr >>> 0;
        const obj = Object.create(WowRgba.prototype);
        obj.__wbg_ptr = ptr;
        WowRgbaFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }

    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WowRgbaFinalization.unregister(this);
        return ptr;
    }

    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_wowrgba_free(ptr, 0);
    }
    /**
     * @returns {number}
     */
    get r() {
        const ret = wasm.__wbg_get_wowbgra_b(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set r(arg0) {
        wasm.__wbg_set_wowbgra_b(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get g() {
        const ret = wasm.__wbg_get_wowbgra_g(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set g(arg0) {
        wasm.__wbg_set_wowbgra_g(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get b() {
        const ret = wasm.__wbg_get_wowbgra_r(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set b(arg0) {
        wasm.__wbg_set_wowbgra_r(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get a() {
        const ret = wasm.__wbg_get_wowbgra_a(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set a(arg0) {
        wasm.__wbg_set_wowbgra_a(this.__wbg_ptr, arg0);
    }
}

const WowSheepfileEntryFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_wowsheepfileentry_free(ptr >>> 0, 1));
/**
 *
 * * For more information about sheepfiles, check out `src/WorldOfWarcraft/util.ts`
 * * and https://github.com/wgreenberg/polymorph.
 *
 */
export class WowSheepfileEntry {

    static __wrap(ptr) {
        ptr = ptr >>> 0;
        const obj = Object.create(WowSheepfileEntry.prototype);
        obj.__wbg_ptr = ptr;
        WowSheepfileEntryFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }

    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WowSheepfileEntryFinalization.unregister(this);
        return ptr;
    }

    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_wowsheepfileentry_free(ptr, 0);
    }
    /**
     * @returns {number}
     */
    get file_id() {
        const ret = wasm.__wbg_get_wowm2legacytexture_flags(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @param {number} arg0
     */
    set file_id(arg0) {
        wasm.__wbg_set_wowm2legacytexture_flags(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {string}
     */
    get datafile_name() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.__wbg_get_wowsheepfileentry_datafile_name(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * @param {string} arg0
     */
    set datafile_name(arg0) {
        const ptr0 = passStringToWasm0(arg0, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.__wbg_set_wowm2legacytexture_filename(this.__wbg_ptr, ptr0, len0);
    }
    /**
     * @returns {number}
     */
    get start_bytes() {
        const ret = wasm.__wbg_get_wowsheepfileentry_start_bytes(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @param {number} arg0
     */
    set start_bytes(arg0) {
        wasm.__wbg_set_wowsheepfileentry_start_bytes(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get size_bytes() {
        const ret = wasm.__wbg_get_wowsheepfileentry_size_bytes(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @param {number} arg0
     */
    set size_bytes(arg0) {
        wasm.__wbg_set_wowsheepfileentry_size_bytes(this.__wbg_ptr, arg0);
    }
}

const WowSheepfileManagerFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_wowsheepfilemanager_free(ptr >>> 0, 1));

export class WowSheepfileManager {

    static __wrap(ptr) {
        ptr = ptr >>> 0;
        const obj = Object.create(WowSheepfileManager.prototype);
        obj.__wbg_ptr = ptr;
        WowSheepfileManagerFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }

    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WowSheepfileManagerFinalization.unregister(this);
        return ptr;
    }

    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_wowsheepfilemanager_free(ptr, 0);
    }
    /**
     * @param {number} file_id
     * @returns {WowSheepfileEntry | undefined}
     */
    get_file_id(file_id) {
        const ret = wasm.wowsheepfilemanager_get_file_id(this.__wbg_ptr, file_id);
        return ret === 0 ? undefined : WowSheepfileEntry.__wrap(ret);
    }
    /**
     * @param {string} file_name
     * @returns {WowSheepfileEntry | undefined}
     */
    get_file_name(file_name) {
        const ptr0 = passStringToWasm0(file_name, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.wowsheepfilemanager_get_file_name(this.__wbg_ptr, ptr0, len0);
        return ret === 0 ? undefined : WowSheepfileEntry.__wrap(ret);
    }
    /**
     * @param {Uint8Array} data
     * @returns {WowSheepfileManager}
     */
    static new(data) {
        const ptr0 = passArray8ToWasm0(data, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.wowsheepfilemanager_new(ptr0, len0);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return WowSheepfileManager.__wrap(ret[0]);
    }
}

const WowSkinFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_wowskin_free(ptr >>> 0, 1));

export class WowSkin {

    static __wrap(ptr) {
        ptr = ptr >>> 0;
        const obj = Object.create(WowSkin.prototype);
        obj.__wbg_ptr = ptr;
        WowSkinFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }

    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WowSkinFinalization.unregister(this);
        return ptr;
    }

    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_wowskin_free(ptr, 0);
    }
    /**
     * @returns {WowSkinSubmesh[]}
     */
    get submeshes() {
        const ret = wasm.__wbg_get_wowskin_submeshes(this.__wbg_ptr);
        var v1 = getArrayJsValueFromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        return v1;
    }
    /**
     * @param {WowSkinSubmesh[]} arg0
     */
    set submeshes(arg0) {
        const ptr0 = passArrayJsValueToWasm0(arg0, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.__wbg_set_wowskin_submeshes(this.__wbg_ptr, ptr0, len0);
    }
    /**
     * @returns {WowModelBatch[]}
     */
    get batches() {
        const ret = wasm.__wbg_get_wowskin_batches(this.__wbg_ptr);
        var v1 = getArrayJsValueFromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        return v1;
    }
    /**
     * @param {WowModelBatch[]} arg0
     */
    set batches(arg0) {
        const ptr0 = passArrayJsValueToWasm0(arg0, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.__wbg_set_wowskin_batches(this.__wbg_ptr, ptr0, len0);
    }
    /**
     * @returns {Uint16Array}
     */
    take_indices() {
        const ret = wasm.wowskin_take_indices(this.__wbg_ptr);
        var v1 = getArrayU16FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 2, 2);
        return v1;
    }
    /**
     * @param {Uint8Array} data
     * @returns {WowSkin}
     */
    static new(data) {
        const ptr0 = passArray8ToWasm0(data, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.wowskin_new(ptr0, len0);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return WowSkin.__wrap(ret[0]);
    }
}

const WowSkinSubmeshFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_wowskinsubmesh_free(ptr >>> 0, 1));

export class WowSkinSubmesh {

    static __wrap(ptr) {
        ptr = ptr >>> 0;
        const obj = Object.create(WowSkinSubmesh.prototype);
        obj.__wbg_ptr = ptr;
        WowSkinSubmeshFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }

    static __unwrap(jsValue) {
        if (!(jsValue instanceof WowSkinSubmesh)) {
            return 0;
        }
        return jsValue.__destroy_into_raw();
    }

    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WowSkinSubmeshFinalization.unregister(this);
        return ptr;
    }

    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_wowskinsubmesh_free(ptr, 0);
    }
    /**
     * @returns {number}
     */
    get_index_start() {
        const ret = wasm.wowskinsubmesh_get_index_start(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @returns {number}
     */
    get skin_submesh_id() {
        const ret = wasm.__wbg_get_wowskinsubmesh_skin_submesh_id(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set skin_submesh_id(arg0) {
        wasm.__wbg_set_wowskinsubmesh_skin_submesh_id(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get level() {
        const ret = wasm.__wbg_get_wowskinsubmesh_level(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set level(arg0) {
        wasm.__wbg_set_wowskinsubmesh_level(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get vertex_start() {
        const ret = wasm.__wbg_get_wowskinsubmesh_vertex_start(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set vertex_start(arg0) {
        wasm.__wbg_set_wowskinsubmesh_vertex_start(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get vertex_count() {
        const ret = wasm.__wbg_get_wowskinsubmesh_vertex_count(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set vertex_count(arg0) {
        wasm.__wbg_set_wowskinsubmesh_vertex_count(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get index_start() {
        const ret = wasm.__wbg_get_wowskinsubmesh_index_start(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set index_start(arg0) {
        wasm.__wbg_set_wowskinsubmesh_index_start(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get index_count() {
        const ret = wasm.__wbg_get_wowskinsubmesh_index_count(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set index_count(arg0) {
        wasm.__wbg_set_wowskinsubmesh_index_count(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get bone_count() {
        const ret = wasm.__wbg_get_wowskinsubmesh_bone_count(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set bone_count(arg0) {
        wasm.__wbg_set_wowskinsubmesh_bone_count(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get bone_combo_index() {
        const ret = wasm.__wbg_get_wowskinsubmesh_bone_combo_index(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set bone_combo_index(arg0) {
        wasm.__wbg_set_wowskinsubmesh_bone_combo_index(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get bone_influences() {
        const ret = wasm.__wbg_get_wowskinsubmesh_bone_influences(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set bone_influences(arg0) {
        wasm.__wbg_set_wowskinsubmesh_bone_influences(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get center_bone_index() {
        const ret = wasm.__wbg_get_wowskinsubmesh_center_bone_index(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set center_bone_index(arg0) {
        wasm.__wbg_set_wowskinsubmesh_center_bone_index(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {WowVec3}
     */
    get center_position() {
        const ret = wasm.__wbg_get_wowskinsubmesh_center_position(this.__wbg_ptr);
        return WowVec3.__wrap(ret);
    }
    /**
     * @param {WowVec3} arg0
     */
    set center_position(arg0) {
        _assertClass(arg0, WowVec3);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_wowskinsubmesh_center_position(this.__wbg_ptr, ptr0);
    }
    /**
     * @returns {WowVec3}
     */
    get sort_center_position() {
        const ret = wasm.__wbg_get_wowskinsubmesh_sort_center_position(this.__wbg_ptr);
        return WowVec3.__wrap(ret);
    }
    /**
     * @param {WowVec3} arg0
     */
    set sort_center_position(arg0) {
        _assertClass(arg0, WowVec3);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_wowskinsubmesh_sort_center_position(this.__wbg_ptr, ptr0);
    }
    /**
     * @returns {number}
     */
    get sort_radius() {
        const ret = wasm.__wbg_get_wowskinsubmesh_sort_radius(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set sort_radius(arg0) {
        wasm.__wbg_set_wowskinsubmesh_sort_radius(this.__wbg_ptr, arg0);
    }
}

const WowSkyboxMetadataFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_wowskyboxmetadata_free(ptr >>> 0, 1));

export class WowSkyboxMetadata {

    static __wrap(ptr) {
        ptr = ptr >>> 0;
        const obj = Object.create(WowSkyboxMetadata.prototype);
        obj.__wbg_ptr = ptr;
        WowSkyboxMetadataFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }

    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WowSkyboxMetadataFinalization.unregister(this);
        return ptr;
    }

    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_wowskyboxmetadata_free(ptr, 0);
    }
    /**
     * @returns {string}
     */
    get name() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.__wbg_get_wowskyboxmetadata_name(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * @param {string} arg0
     */
    set name(arg0) {
        const ptr0 = passStringToWasm0(arg0, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.__wbg_set_wowliquidresult_name(this.__wbg_ptr, ptr0, len0);
    }
    /**
     * @returns {number}
     */
    get flags() {
        const ret = wasm.__wbg_get_wowskyboxmetadata_flags(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set flags(arg0) {
        wasm.__wbg_set_wowskyboxmetadata_flags(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get weight() {
        const ret = wasm.__wbg_get_wowskyboxmetadata_weight(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set weight(arg0) {
        wasm.__wbg_set_wowskyboxmetadata_weight(this.__wbg_ptr, arg0);
    }
}

const WowVec2Finalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_wowvec2_free(ptr >>> 0, 1));

export class WowVec2 {

    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WowVec2Finalization.unregister(this);
        return ptr;
    }

    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_wowvec2_free(ptr, 0);
    }
    /**
     * @returns {number}
     */
    get x() {
        const ret = wasm.__wbg_get_wowquat_x(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set x(arg0) {
        wasm.__wbg_set_wowquat_x(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get y() {
        const ret = wasm.__wbg_get_wowquat_y(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set y(arg0) {
        wasm.__wbg_set_wowquat_y(this.__wbg_ptr, arg0);
    }
}

const WowVec3Finalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_wowvec3_free(ptr >>> 0, 1));

export class WowVec3 {

    static __wrap(ptr) {
        ptr = ptr >>> 0;
        const obj = Object.create(WowVec3.prototype);
        obj.__wbg_ptr = ptr;
        WowVec3Finalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }

    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WowVec3Finalization.unregister(this);
        return ptr;
    }

    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_wowvec3_free(ptr, 0);
    }
    /**
     * @returns {number}
     */
    get x() {
        const ret = wasm.__wbg_get_wowquat_x(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set x(arg0) {
        wasm.__wbg_set_wowquat_x(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get y() {
        const ret = wasm.__wbg_get_wowquat_y(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set y(arg0) {
        wasm.__wbg_set_wowquat_y(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get z() {
        const ret = wasm.__wbg_get_wowquat_z(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set z(arg0) {
        wasm.__wbg_set_wowquat_z(this.__wbg_ptr, arg0);
    }
}

const WowVec4Finalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_wowvec4_free(ptr >>> 0, 1));

export class WowVec4 {

    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WowVec4Finalization.unregister(this);
        return ptr;
    }

    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_wowvec4_free(ptr, 0);
    }
    /**
     * @returns {number}
     */
    get x() {
        const ret = wasm.__wbg_get_wowquat_x(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set x(arg0) {
        wasm.__wbg_set_wowquat_x(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get y() {
        const ret = wasm.__wbg_get_wowquat_y(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set y(arg0) {
        wasm.__wbg_set_wowquat_y(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get z() {
        const ret = wasm.__wbg_get_wowquat_z(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set z(arg0) {
        wasm.__wbg_set_wowquat_z(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get w() {
        const ret = wasm.__wbg_get_wowplane_distance(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set w(arg0) {
        wasm.__wbg_set_wowplane_distance(this.__wbg_ptr, arg0);
    }
}

const WowWdtFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_wowwdt_free(ptr >>> 0, 1));

export class WowWdt {

    static __wrap(ptr) {
        ptr = ptr >>> 0;
        const obj = Object.create(WowWdt.prototype);
        obj.__wbg_ptr = ptr;
        WowWdtFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }

    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WowWdtFinalization.unregister(this);
        return ptr;
    }

    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_wowwdt_free(ptr, 0);
    }
    /**
     * @returns {WowMphd}
     */
    get header() {
        const ret = wasm.__wbg_get_wowwdt_header(this.__wbg_ptr);
        return WowMphd.__wrap(ret);
    }
    /**
     * @param {WowMphd} arg0
     */
    set header(arg0) {
        _assertClass(arg0, WowMphd);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_wowwdt_header(this.__wbg_ptr, ptr0);
    }
    /**
     * @returns {WowGlobalWmoDefinition | undefined}
     */
    get global_wmo() {
        const ret = wasm.__wbg_get_wowwdt_global_wmo(this.__wbg_ptr);
        return ret === 0 ? undefined : WowGlobalWmoDefinition.__wrap(ret);
    }
    /**
     * @param {WowGlobalWmoDefinition | null} [arg0]
     */
    set global_wmo(arg0) {
        let ptr0 = 0;
        if (!isLikeNone(arg0)) {
            _assertClass(arg0, WowGlobalWmoDefinition);
            ptr0 = arg0.__destroy_into_raw();
        }
        wasm.__wbg_set_wowwdt_global_wmo(this.__wbg_ptr, ptr0);
    }
    /**
     * @returns {boolean}
     */
    adt_has_mccv() {
        const ret = wasm.wowwdt_adt_has_mccv(this.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * @returns {WowMapFileDataIDs[]}
     */
    get_all_map_data() {
        const ret = wasm.wowwdt_get_all_map_data(this.__wbg_ptr);
        var v1 = getArrayJsValueFromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        return v1;
    }
    /**
     * @returns {boolean}
     */
    adt_has_big_alpha() {
        const ret = wasm.wowwdt_adt_has_big_alpha(this.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * @returns {WowMapFileDataIDs[]}
     */
    get_loaded_map_data() {
        const ret = wasm.wowwdt_get_loaded_map_data(this.__wbg_ptr);
        var v1 = getArrayJsValueFromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        return v1;
    }
    /**
     * @returns {boolean}
     */
    wdt_uses_global_map_obj() {
        const ret = wasm.wowwdt_wdt_uses_global_map_obj(this.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * @returns {boolean}
     */
    adt_has_height_texturing() {
        const ret = wasm.wowwdt_adt_has_height_texturing(this.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * @param {Uint8Array} data
     * @returns {WowWdt}
     */
    static new(data) {
        const ptr0 = passArray8ToWasm0(data, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.wowwdt_new(ptr0, len0);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return WowWdt.__wrap(ret[0]);
    }
}

const WowWmoFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_wowwmo_free(ptr >>> 0, 1));

export class WowWmo {

    static __wrap(ptr) {
        ptr = ptr >>> 0;
        const obj = Object.create(WowWmo.prototype);
        obj.__wbg_ptr = ptr;
        WowWmoFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }

    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WowWmoFinalization.unregister(this);
        return ptr;
    }

    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_wowwmo_free(ptr, 0);
    }
    /**
     * @returns {WowWmoHeader}
     */
    get header() {
        const ret = wasm.__wbg_get_wowwmo_header(this.__wbg_ptr);
        return WowWmoHeader.__wrap(ret);
    }
    /**
     * @param {WowWmoHeader} arg0
     */
    set header(arg0) {
        _assertClass(arg0, WowWmoHeader);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_wowwmo_header(this.__wbg_ptr, ptr0);
    }
    /**
     * @returns {WowWmoMaterial[]}
     */
    get textures() {
        const ret = wasm.__wbg_get_wowwmo_textures(this.__wbg_ptr);
        var v1 = getArrayJsValueFromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        return v1;
    }
    /**
     * @param {WowWmoMaterial[]} arg0
     */
    set textures(arg0) {
        const ptr0 = passArrayJsValueToWasm0(arg0, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.__wbg_set_wowwmo_textures(this.__wbg_ptr, ptr0, len0);
    }
    /**
     * @returns {WowWmoGroupInfo[]}
     */
    get group_infos() {
        const ret = wasm.__wbg_get_wowwmo_group_infos(this.__wbg_ptr);
        var v1 = getArrayJsValueFromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        return v1;
    }
    /**
     * @param {WowWmoGroupInfo[]} arg0
     */
    set group_infos(arg0) {
        const ptr0 = passArrayJsValueToWasm0(arg0, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.__wbg_set_wowwmo_group_infos(this.__wbg_ptr, ptr0, len0);
    }
    /**
     * @returns {Uint32Array}
     */
    get group_file_ids() {
        const ret = wasm.__wbg_get_wowwmo_group_file_ids(this.__wbg_ptr);
        var v1 = getArrayU32FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        return v1;
    }
    /**
     * @param {Uint32Array} arg0
     */
    set group_file_ids(arg0) {
        const ptr0 = passArray32ToWasm0(arg0, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.__wbg_set_wowwmo_group_file_ids(this.__wbg_ptr, ptr0, len0);
    }
    /**
     * @returns {WowDoodadDef[]}
     */
    get doodad_defs() {
        const ret = wasm.__wbg_get_wowwmo_doodad_defs(this.__wbg_ptr);
        var v1 = getArrayJsValueFromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        return v1;
    }
    /**
     * @param {WowDoodadDef[]} arg0
     */
    set doodad_defs(arg0) {
        const ptr0 = passArrayJsValueToWasm0(arg0, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.__wbg_set_wowwmo_doodad_defs(this.__wbg_ptr, ptr0, len0);
    }
    /**
     * @returns {Uint32Array}
     */
    get doodad_file_ids() {
        const ret = wasm.__wbg_get_wowwmo_doodad_file_ids(this.__wbg_ptr);
        var v1 = getArrayU32FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        return v1;
    }
    /**
     * @param {Uint32Array} arg0
     */
    set doodad_file_ids(arg0) {
        const ptr0 = passArray32ToWasm0(arg0, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.__wbg_set_wowwmo_doodad_file_ids(this.__wbg_ptr, ptr0, len0);
    }
    /**
     * @returns {WowWmoFog[]}
     */
    get fogs() {
        const ret = wasm.__wbg_get_wowwmo_fogs(this.__wbg_ptr);
        var v1 = getArrayJsValueFromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        return v1;
    }
    /**
     * @param {WowWmoFog[]} arg0
     */
    set fogs(arg0) {
        const ptr0 = passArrayJsValueToWasm0(arg0, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.__wbg_set_wowwmo_fogs(this.__wbg_ptr, ptr0, len0);
    }
    /**
     * @returns {number | undefined}
     */
    get skybox_file_id() {
        const ret = wasm.__wbg_get_wowwmo_skybox_file_id(this.__wbg_ptr);
        return ret === 0x100000001 ? undefined : ret;
    }
    /**
     * @param {number | null} [arg0]
     */
    set skybox_file_id(arg0) {
        wasm.__wbg_set_wowwmo_skybox_file_id(this.__wbg_ptr, isLikeNone(arg0) ? 0x100000001 : (arg0) >>> 0);
    }
    /**
     * @returns {string | undefined}
     */
    get skybox_name() {
        const ret = wasm.__wbg_get_wowwmo_skybox_name(this.__wbg_ptr);
        let v1;
        if (ret[0] !== 0) {
            v1 = getStringFromWasm0(ret[0], ret[1]).slice();
            wasm.__wbindgen_free(ret[0], ret[1] * 1, 1);
        }
        return v1;
    }
    /**
     * @param {string | null} [arg0]
     */
    set skybox_name(arg0) {
        var ptr0 = isLikeNone(arg0) ? 0 : passStringToWasm0(arg0, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        var len0 = WASM_VECTOR_LEN;
        wasm.__wbg_set_wowwmo_skybox_name(this.__wbg_ptr, ptr0, len0);
    }
    /**
     * @param {number} file_id
     * @param {Uint8Array} data
     */
    append_group(file_id, data) {
        const ptr0 = passArray8ToWasm0(data, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.wowwmo_append_group(this.__wbg_ptr, file_id, ptr0, len0);
        if (ret[1]) {
            throw takeFromExternrefTable0(ret[0]);
        }
    }
    /**
     * @returns {Uint16Array}
     */
    take_indices() {
        const ret = wasm.wowwmo_take_indices(this.__wbg_ptr);
        var v1 = getArrayU16FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 2, 2);
        return v1;
    }
    /**
     * @param {number} index
     * @returns {string | undefined}
     */
    get_group_text(index) {
        const ret = wasm.wowwmo_get_group_text(this.__wbg_ptr, index);
        let v1;
        if (ret[0] !== 0) {
            v1 = getStringFromWasm0(ret[0], ret[1]).slice();
            wasm.__wbindgen_free(ret[0], ret[1] * 1, 1);
        }
        return v1;
    }
    /**
     * @returns {WowDoodadDef[]}
     */
    get_doodad_defs() {
        const ret = wasm.wowwmo_get_doodad_defs(this.__wbg_ptr);
        var v1 = getArrayJsValueFromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        return v1;
    }
    /**
     * @param {number} group_id
     * @returns {Uint16Array}
     */
    get_doodad_refs(group_id) {
        const ret = wasm.wowwmo_get_doodad_refs(this.__wbg_ptr, group_id);
        var v1 = getArrayU16FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 2, 2);
        return v1;
    }
    /**
     * @param {number} group_id
     * @returns {WowWmoLiquidResult[]}
     */
    take_liquid_data(group_id) {
        const ret = wasm.wowwmo_take_liquid_data(this.__wbg_ptr, group_id);
        var v1 = getArrayJsValueFromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        return v1;
    }
    /**
     * @returns {Uint8Array}
     */
    take_vertex_data() {
        const ret = wasm.wowwmo_take_vertex_data(this.__wbg_ptr);
        var v1 = getArrayU8FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 1, 1);
        return v1;
    }
    /**
     * @param {number} doodad_set_id
     * @returns {Float32Array}
     */
    get_ambient_color(doodad_set_id) {
        const ret = wasm.wowwmo_get_ambient_color(this.__wbg_ptr, doodad_set_id);
        var v1 = getArrayF32FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        return v1;
    }
    /**
     * @param {number} group_id
     * @returns {WowWmoMaterialBatch[]}
     */
    get_group_batches(group_id) {
        const ret = wasm.wowwmo_get_group_batches(this.__wbg_ptr, group_id);
        var v1 = getArrayJsValueFromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        return v1;
    }
    /**
     * @param {number} group_id
     * @param {Float32Array} point_slice
     * @param {ConvexHull} frustum
     * @param {Array<any>} exterior_frustums_js
     * @returns {Uint32Array}
     */
    find_visible_groups(group_id, point_slice, frustum, exterior_frustums_js) {
        const ptr0 = passArrayF32ToWasm0(point_slice, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        _assertClass(frustum, ConvexHull);
        const ret = wasm.wowwmo_find_visible_groups(this.__wbg_ptr, group_id, ptr0, len0, frustum.__wbg_ptr, exterior_frustums_js);
        var v2 = getArrayU32FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        return v2;
    }
    /**
     * @param {number} doodad_set_id
     * @returns {Uint32Array}
     */
    get_doodad_set_refs(doodad_set_id) {
        const ret = wasm.wowwmo_get_doodad_set_refs(this.__wbg_ptr, doodad_set_id);
        var v1 = getArrayU32FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        return v1;
    }
    /**
     * @param {number} group_id
     * @returns {Float32Array}
     */
    dbg_get_portal_verts(group_id) {
        const ret = wasm.wowwmo_dbg_get_portal_verts(this.__wbg_ptr, group_id);
        var v1 = getArrayF32FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        return v1;
    }
    /**
     * @param {number} group_id
     * @returns {WowWmoGroupDescriptor}
     */
    get_group_descriptor(group_id) {
        const ret = wasm.wowwmo_get_group_descriptor(this.__wbg_ptr, group_id);
        return WowWmoGroupDescriptor.__wrap(ret);
    }
    /**
     * @param {number} group_id
     * @param {number} doodad_set_id
     * @returns {Float32Array}
     */
    get_group_ambient_color(group_id, doodad_set_id) {
        const ret = wasm.wowwmo_get_group_ambient_color(this.__wbg_ptr, group_id, doodad_set_id);
        var v1 = getArrayF32FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        return v1;
    }
    /**
     * @param {number} group_id
     * @param {ConvexHull} frustum
     * @returns {boolean}
     */
    group_in_modelspace_frustum(group_id, frustum) {
        _assertClass(frustum, ConvexHull);
        const ret = wasm.wowwmo_group_in_modelspace_frustum(this.__wbg_ptr, group_id, frustum.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * @param {Float32Array} point_slice
     * @returns {number | undefined}
     */
    find_group_for_modelspace_point(point_slice) {
        const ptr0 = passArrayF32ToWasm0(point_slice, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.wowwmo_find_group_for_modelspace_point(this.__wbg_ptr, ptr0, len0);
        return ret === 0x100000001 ? undefined : ret;
    }
    /**
     * @param {number} group_id
     * @param {Float32Array} point_slice
     * @returns {Float32Array | undefined}
     */
    get_vertex_color_for_modelspace_point(group_id, point_slice) {
        const ptr0 = passArrayF32ToWasm0(point_slice, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.wowwmo_get_vertex_color_for_modelspace_point(this.__wbg_ptr, group_id, ptr0, len0);
        let v2;
        if (ret[0] !== 0) {
            v2 = getArrayF32FromWasm0(ret[0], ret[1]).slice();
            wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        }
        return v2;
    }
    /**
     * @param {Uint8Array} data
     * @returns {WowWmo}
     */
    static new(data) {
        const ptr0 = passArray8ToWasm0(data, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.wowwmo_new(ptr0, len0);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return WowWmo.__wrap(ret[0]);
    }
}

const WowWmoFogFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_wowwmofog_free(ptr >>> 0, 1));

export class WowWmoFog {

    static __wrap(ptr) {
        ptr = ptr >>> 0;
        const obj = Object.create(WowWmoFog.prototype);
        obj.__wbg_ptr = ptr;
        WowWmoFogFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }

    static __unwrap(jsValue) {
        if (!(jsValue instanceof WowWmoFog)) {
            return 0;
        }
        return jsValue.__destroy_into_raw();
    }

    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WowWmoFogFinalization.unregister(this);
        return ptr;
    }

    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_wowwmofog_free(ptr, 0);
    }
    /**
     * @returns {number}
     */
    get flags() {
        const ret = wasm.__wbg_get_wowwmofog_flags(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @param {number} arg0
     */
    set flags(arg0) {
        wasm.__wbg_set_wowwmofog_flags(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {WowVec3}
     */
    get position() {
        const ret = wasm.__wbg_get_wowwmofog_position(this.__wbg_ptr);
        return WowVec3.__wrap(ret);
    }
    /**
     * @param {WowVec3} arg0
     */
    set position(arg0) {
        _assertClass(arg0, WowVec3);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_wowwmofog_position(this.__wbg_ptr, ptr0);
    }
    /**
     * @returns {number}
     */
    get smaller_radius() {
        const ret = wasm.__wbg_get_wowwmofog_smaller_radius(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set smaller_radius(arg0) {
        wasm.__wbg_set_wowwmofog_smaller_radius(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get larger_radius() {
        const ret = wasm.__wbg_get_wowwmofog_larger_radius(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set larger_radius(arg0) {
        wasm.__wbg_set_wowwmofog_larger_radius(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get fog_end() {
        const ret = wasm.__wbg_get_wowwmofog_fog_end(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set fog_end(arg0) {
        wasm.__wbg_set_wowwmofog_fog_end(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get fog_start_scalar() {
        const ret = wasm.__wbg_get_wowdoodaddef_scale(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set fog_start_scalar(arg0) {
        wasm.__wbg_set_wowdoodaddef_scale(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {WowRgba}
     */
    get fog_color() {
        const ret = wasm.__wbg_get_wowwmofog_fog_color(this.__wbg_ptr);
        return WowRgba.__wrap(ret);
    }
    /**
     * @param {WowRgba} arg0
     */
    set fog_color(arg0) {
        _assertClass(arg0, WowRgba);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_wowwmofog_fog_color(this.__wbg_ptr, ptr0);
    }
    /**
     * @returns {number}
     */
    get uw_fog_end() {
        const ret = wasm.__wbg_get_wowwmofog_uw_fog_end(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set uw_fog_end(arg0) {
        wasm.__wbg_set_wowwmofog_uw_fog_end(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get uw_fog_start_scalar() {
        const ret = wasm.__wbg_get_wowwmofog_uw_fog_start_scalar(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set uw_fog_start_scalar(arg0) {
        wasm.__wbg_set_wowwmofog_uw_fog_start_scalar(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {WowBgra}
     */
    get uw_fog_color() {
        const ret = wasm.__wbg_get_wowwmofog_uw_fog_color(this.__wbg_ptr);
        return WowBgra.__wrap(ret);
    }
    /**
     * @param {WowBgra} arg0
     */
    set uw_fog_color(arg0) {
        _assertClass(arg0, WowBgra);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_wowwmofog_uw_fog_color(this.__wbg_ptr, ptr0);
    }
}

const WowWmoGroupDescriptorFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_wowwmogroupdescriptor_free(ptr >>> 0, 1));

export class WowWmoGroupDescriptor {

    static __wrap(ptr) {
        ptr = ptr >>> 0;
        const obj = Object.create(WowWmoGroupDescriptor.prototype);
        obj.__wbg_ptr = ptr;
        WowWmoGroupDescriptorFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }

    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WowWmoGroupDescriptorFinalization.unregister(this);
        return ptr;
    }

    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_wowwmogroupdescriptor_free(ptr, 0);
    }
    /**
     * @returns {number}
     */
    get group_id() {
        const ret = wasm.__wbg_get_wowwmogroupdescriptor_group_id(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @param {number} arg0
     */
    set group_id(arg0) {
        wasm.__wbg_set_wowwmogroupdescriptor_group_id(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {boolean}
     */
    get interior() {
        const ret = wasm.__wbg_get_wowwmogroupdescriptor_interior(this.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * @param {boolean} arg0
     */
    set interior(arg0) {
        wasm.__wbg_set_wowwmogroupdescriptor_interior(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {boolean}
     */
    get exterior() {
        const ret = wasm.__wbg_get_wowwmogroupdescriptor_exterior(this.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * @param {boolean} arg0
     */
    set exterior(arg0) {
        wasm.__wbg_set_wowwmogroupdescriptor_exterior(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {boolean}
     */
    get antiportal() {
        const ret = wasm.__wbg_get_wowwmogroupdescriptor_antiportal(this.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * @param {boolean} arg0
     */
    set antiportal(arg0) {
        wasm.__wbg_set_wowwmogroupdescriptor_antiportal(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {boolean}
     */
    get always_draw() {
        const ret = wasm.__wbg_get_wowwmogroupdescriptor_always_draw(this.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * @param {boolean} arg0
     */
    set always_draw(arg0) {
        wasm.__wbg_set_wowwmogroupdescriptor_always_draw(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {boolean}
     */
    get exterior_lit() {
        const ret = wasm.__wbg_get_wowwmogroupdescriptor_exterior_lit(this.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * @param {boolean} arg0
     */
    set exterior_lit(arg0) {
        wasm.__wbg_set_wowwmogroupdescriptor_exterior_lit(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {boolean}
     */
    get show_skybox() {
        const ret = wasm.__wbg_get_wowwmogroupdescriptor_show_skybox(this.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * @param {boolean} arg0
     */
    set show_skybox(arg0) {
        wasm.__wbg_set_wowwmogroupdescriptor_show_skybox(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number | undefined}
     */
    get vertex_buffer_offset() {
        const ret = wasm.__wbg_get_wowwmogroupdescriptor_vertex_buffer_offset(this.__wbg_ptr);
        return ret === 0x100000001 ? undefined : ret;
    }
    /**
     * @param {number | null} [arg0]
     */
    set vertex_buffer_offset(arg0) {
        wasm.__wbg_set_wowwmogroupdescriptor_vertex_buffer_offset(this.__wbg_ptr, isLikeNone(arg0) ? 0x100000001 : (arg0) >>> 0);
    }
    /**
     * @returns {number | undefined}
     */
    get index_buffer_offset() {
        const ret = wasm.__wbg_get_wowwmogroupdescriptor_index_buffer_offset(this.__wbg_ptr);
        return ret === 0x100000001 ? undefined : ret;
    }
    /**
     * @param {number | null} [arg0]
     */
    set index_buffer_offset(arg0) {
        wasm.__wbg_set_wowwmogroupdescriptor_index_buffer_offset(this.__wbg_ptr, isLikeNone(arg0) ? 0x100000001 : (arg0) >>> 0);
    }
    /**
     * @returns {number}
     */
    get num_vertices() {
        const ret = wasm.__wbg_get_wowwmogroupdescriptor_num_vertices(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @param {number} arg0
     */
    set num_vertices(arg0) {
        wasm.__wbg_set_wowwmogroupdescriptor_num_vertices(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get num_uv_bufs() {
        const ret = wasm.__wbg_get_wowwmogroupdescriptor_num_uv_bufs(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @param {number} arg0
     */
    set num_uv_bufs(arg0) {
        wasm.__wbg_set_wowwmogroupdescriptor_num_uv_bufs(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get num_color_bufs() {
        const ret = wasm.__wbg_get_wowwmogroupdescriptor_num_color_bufs(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @param {number} arg0
     */
    set num_color_bufs(arg0) {
        wasm.__wbg_set_wowwmogroupdescriptor_num_color_bufs(this.__wbg_ptr, arg0);
    }
}

const WowWmoGroupFlagsFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_wowwmogroupflags_free(ptr >>> 0, 1));

export class WowWmoGroupFlags {

    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WowWmoGroupFlagsFinalization.unregister(this);
        return ptr;
    }

    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_wowwmogroupflags_free(ptr, 0);
    }
    /**
     * @returns {boolean}
     */
    get has_bsp_tree() {
        const ret = wasm.__wbg_get_wowwmogroupflags_has_bsp_tree(this.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * @param {boolean} arg0
     */
    set has_bsp_tree(arg0) {
        wasm.__wbg_set_wowwmogroupflags_has_bsp_tree(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {boolean}
     */
    get has_light_map() {
        const ret = wasm.__wbg_get_wowwmogroupflags_has_light_map(this.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * @param {boolean} arg0
     */
    set has_light_map(arg0) {
        wasm.__wbg_set_wowwmogroupflags_has_light_map(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {boolean}
     */
    get has_vertex_colors() {
        const ret = wasm.__wbg_get_wowwmogroupflags_has_vertex_colors(this.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * @param {boolean} arg0
     */
    set has_vertex_colors(arg0) {
        wasm.__wbg_set_wowwmogroupflags_has_vertex_colors(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {boolean}
     */
    get exterior() {
        const ret = wasm.__wbg_get_wowwmogroupflags_exterior(this.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * @param {boolean} arg0
     */
    set exterior(arg0) {
        wasm.__wbg_set_wowwmogroupflags_exterior(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {boolean}
     */
    get exterior_lit() {
        const ret = wasm.__wbg_get_wowwmogroupflags_exterior_lit(this.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * @param {boolean} arg0
     */
    set exterior_lit(arg0) {
        wasm.__wbg_set_wowwmogroupflags_exterior_lit(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {boolean}
     */
    get show_exterior_sky() {
        const ret = wasm.__wbg_get_wowwmogroupflags_show_exterior_sky(this.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * @param {boolean} arg0
     */
    set show_exterior_sky(arg0) {
        wasm.__wbg_set_wowwmogroupflags_show_exterior_sky(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {boolean}
     */
    get has_lights() {
        const ret = wasm.__wbg_get_wowwmogroupflags_has_lights(this.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * @param {boolean} arg0
     */
    set has_lights(arg0) {
        wasm.__wbg_set_wowwmogroupflags_has_lights(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {boolean}
     */
    get has_doodads() {
        const ret = wasm.__wbg_get_wowwmogroupflags_has_doodads(this.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * @param {boolean} arg0
     */
    set has_doodads(arg0) {
        wasm.__wbg_set_wowwmogroupflags_has_doodads(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {boolean}
     */
    get has_water() {
        const ret = wasm.__wbg_get_wowwmogroupflags_has_water(this.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * @param {boolean} arg0
     */
    set has_water(arg0) {
        wasm.__wbg_set_wowwmogroupflags_has_water(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {boolean}
     */
    get interior() {
        const ret = wasm.__wbg_get_wowwmogroupflags_interior(this.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * @param {boolean} arg0
     */
    set interior(arg0) {
        wasm.__wbg_set_wowwmogroupflags_interior(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {boolean}
     */
    get water_is_ocean() {
        const ret = wasm.__wbg_get_wowwmogroupflags_water_is_ocean(this.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * @param {boolean} arg0
     */
    set water_is_ocean(arg0) {
        wasm.__wbg_set_wowwmogroupflags_water_is_ocean(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {boolean}
     */
    get antiportal() {
        const ret = wasm.__wbg_get_wowwmogroupflags_antiportal(this.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * @param {boolean} arg0
     */
    set antiportal(arg0) {
        wasm.__wbg_set_wowwmogroupflags_antiportal(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {boolean}
     */
    get show_skybox() {
        const ret = wasm.__wbg_get_wowwmogroupflags_show_skybox(this.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * @param {boolean} arg0
     */
    set show_skybox(arg0) {
        wasm.__wbg_set_wowwmogroupflags_show_skybox(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {boolean}
     */
    get always_draw() {
        const ret = wasm.__wbg_get_wowwmogroupflags_always_draw(this.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * @param {boolean} arg0
     */
    set always_draw(arg0) {
        wasm.__wbg_set_wowwmogroupflags_always_draw(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {boolean}
     */
    get unreachable() {
        const ret = wasm.__wbg_get_wowwmogroupflags_unreachable(this.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * @param {boolean} arg0
     */
    set unreachable(arg0) {
        wasm.__wbg_set_wowwmogroupflags_unreachable(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {boolean}
     */
    get unk_skip_membership_check() {
        const ret = wasm.__wbg_get_wowwmogroupflags_unk_skip_membership_check(this.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * @param {boolean} arg0
     */
    set unk_skip_membership_check(arg0) {
        wasm.__wbg_set_wowwmogroupflags_unk_skip_membership_check(this.__wbg_ptr, arg0);
    }
}

const WowWmoGroupInfoFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_wowwmogroupinfo_free(ptr >>> 0, 1));

export class WowWmoGroupInfo {

    static __wrap(ptr) {
        ptr = ptr >>> 0;
        const obj = Object.create(WowWmoGroupInfo.prototype);
        obj.__wbg_ptr = ptr;
        WowWmoGroupInfoFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }

    static __unwrap(jsValue) {
        if (!(jsValue instanceof WowWmoGroupInfo)) {
            return 0;
        }
        return jsValue.__destroy_into_raw();
    }

    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WowWmoGroupInfoFinalization.unregister(this);
        return ptr;
    }

    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_wowwmogroupinfo_free(ptr, 0);
    }
    /**
     * @returns {number}
     */
    get flags() {
        const ret = wasm.__wbg_get_wowwmogroupdescriptor_num_uv_bufs(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @param {number} arg0
     */
    set flags(arg0) {
        wasm.__wbg_set_wowwmogroupdescriptor_num_uv_bufs(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {WowAABBox}
     */
    get bounding_box() {
        const ret = wasm.__wbg_get_wowwmogroupinfo_bounding_box(this.__wbg_ptr);
        return WowAABBox.__wrap(ret);
    }
    /**
     * @param {WowAABBox} arg0
     */
    set bounding_box(arg0) {
        _assertClass(arg0, WowAABBox);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_wowwmogroupinfo_bounding_box(this.__wbg_ptr, ptr0);
    }
    /**
     * @returns {number}
     */
    get name_offset() {
        const ret = wasm.__wbg_get_wowwmogroupinfo_name_offset(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set name_offset(arg0) {
        wasm.__wbg_set_wowwmogroupdescriptor_num_color_bufs(this.__wbg_ptr, arg0);
    }
}

const WowWmoHeaderFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_wowwmoheader_free(ptr >>> 0, 1));

export class WowWmoHeader {

    static __wrap(ptr) {
        ptr = ptr >>> 0;
        const obj = Object.create(WowWmoHeader.prototype);
        obj.__wbg_ptr = ptr;
        WowWmoHeaderFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }

    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WowWmoHeaderFinalization.unregister(this);
        return ptr;
    }

    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_wowwmoheader_free(ptr, 0);
    }
    /**
     * @returns {number}
     */
    get num_textures() {
        const ret = wasm.__wbg_get_wowwmogroupdescriptor_num_uv_bufs(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @param {number} arg0
     */
    set num_textures(arg0) {
        wasm.__wbg_set_wowwmogroupdescriptor_num_uv_bufs(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get num_groups() {
        const ret = wasm.__wbg_get_wowwmogroupdescriptor_num_color_bufs(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @param {number} arg0
     */
    set num_groups(arg0) {
        wasm.__wbg_set_wowwmogroupdescriptor_num_color_bufs(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get num_portals() {
        const ret = wasm.__wbg_get_wowwmoheader_num_portals(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @param {number} arg0
     */
    set num_portals(arg0) {
        wasm.__wbg_set_wowwmoheader_num_portals(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get num_lights() {
        const ret = wasm.__wbg_get_wowwmoheader_num_lights(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @param {number} arg0
     */
    set num_lights(arg0) {
        wasm.__wbg_set_wowwmoheader_num_lights(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get num_doodad_names() {
        const ret = wasm.__wbg_get_wowwmoheader_num_doodad_names(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @param {number} arg0
     */
    set num_doodad_names(arg0) {
        wasm.__wbg_set_wowwmoheader_num_doodad_names(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get num_doodad_defs() {
        const ret = wasm.__wbg_get_wowwmoheader_num_doodad_defs(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @param {number} arg0
     */
    set num_doodad_defs(arg0) {
        wasm.__wbg_set_wowwmoheader_num_doodad_defs(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get num_doodad_sets() {
        const ret = wasm.__wbg_get_wowwmoheader_num_doodad_sets(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @param {number} arg0
     */
    set num_doodad_sets(arg0) {
        wasm.__wbg_set_wowwmoheader_num_doodad_sets(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {WowBgra}
     */
    get ambient_color() {
        const ret = wasm.__wbg_get_wowwmoheader_ambient_color(this.__wbg_ptr);
        return WowBgra.__wrap(ret);
    }
    /**
     * @param {WowBgra} arg0
     */
    set ambient_color(arg0) {
        _assertClass(arg0, WowBgra);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_wowwmoheader_ambient_color(this.__wbg_ptr, ptr0);
    }
    /**
     * @returns {number}
     */
    get wmo_id() {
        const ret = wasm.__wbg_get_wowwmoheader_wmo_id(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @param {number} arg0
     */
    set wmo_id(arg0) {
        wasm.__wbg_set_wowwmoheader_wmo_id(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {WowAABBox}
     */
    get bounding_box() {
        const ret = wasm.__wbg_get_wowwmogroupinfo_bounding_box(this.__wbg_ptr);
        return WowAABBox.__wrap(ret);
    }
    /**
     * @param {WowAABBox} arg0
     */
    set bounding_box(arg0) {
        _assertClass(arg0, WowAABBox);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_wowwmogroupinfo_bounding_box(this.__wbg_ptr, ptr0);
    }
    /**
     * @returns {number}
     */
    get flags() {
        const ret = wasm.__wbg_get_wowwmoheader_flags(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set flags(arg0) {
        wasm.__wbg_set_wowwmoheader_flags(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get num_lod() {
        const ret = wasm.__wbg_get_wowwmoheader_num_lod(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set num_lod(arg0) {
        wasm.__wbg_set_wowwmoheader_num_lod(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {WowWmoHeaderFlags}
     */
    get_flags() {
        const ret = wasm.wowwmoheader_get_flags(this.__wbg_ptr);
        return WowWmoHeaderFlags.__wrap(ret);
    }
}

const WowWmoHeaderFlagsFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_wowwmoheaderflags_free(ptr >>> 0, 1));

export class WowWmoHeaderFlags {

    static __wrap(ptr) {
        ptr = ptr >>> 0;
        const obj = Object.create(WowWmoHeaderFlags.prototype);
        obj.__wbg_ptr = ptr;
        WowWmoHeaderFlagsFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }

    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WowWmoHeaderFlagsFinalization.unregister(this);
        return ptr;
    }

    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_wowwmoheaderflags_free(ptr, 0);
    }
    /**
     * @returns {boolean}
     */
    get attenuate_vertices_based_on_distance_to_portal() {
        const ret = wasm.__wbg_get_wowwmogroupflags_has_bsp_tree(this.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * @param {boolean} arg0
     */
    set attenuate_vertices_based_on_distance_to_portal(arg0) {
        wasm.__wbg_set_wowwmogroupflags_has_bsp_tree(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {boolean}
     */
    get skip_base_color() {
        const ret = wasm.__wbg_get_wowwmogroupflags_has_light_map(this.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * @param {boolean} arg0
     */
    set skip_base_color(arg0) {
        wasm.__wbg_set_wowwmogroupflags_has_light_map(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {boolean}
     */
    get use_liquid_type_dbc_id() {
        const ret = wasm.__wbg_get_wowwmogroupflags_has_vertex_colors(this.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * @param {boolean} arg0
     */
    set use_liquid_type_dbc_id(arg0) {
        wasm.__wbg_set_wowwmogroupflags_has_vertex_colors(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {boolean}
     */
    get lighten_interiors() {
        const ret = wasm.__wbg_get_wowwmogroupflags_exterior(this.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * @param {boolean} arg0
     */
    set lighten_interiors(arg0) {
        wasm.__wbg_set_wowwmogroupflags_exterior(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {boolean}
     */
    get lod() {
        const ret = wasm.__wbg_get_wowwmogroupflags_exterior_lit(this.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * @param {boolean} arg0
     */
    set lod(arg0) {
        wasm.__wbg_set_wowwmogroupflags_exterior_lit(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {boolean}
     */
    get default_max_lod() {
        const ret = wasm.__wbg_get_wowwmogroupflags_show_exterior_sky(this.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * @param {boolean} arg0
     */
    set default_max_lod(arg0) {
        wasm.__wbg_set_wowwmogroupflags_show_exterior_sky(this.__wbg_ptr, arg0);
    }
}

const WowWmoLiquidResultFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_wowwmoliquidresult_free(ptr >>> 0, 1));

export class WowWmoLiquidResult {

    static __wrap(ptr) {
        ptr = ptr >>> 0;
        const obj = Object.create(WowWmoLiquidResult.prototype);
        obj.__wbg_ptr = ptr;
        WowWmoLiquidResultFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }

    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WowWmoLiquidResultFinalization.unregister(this);
        return ptr;
    }

    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_wowwmoliquidresult_free(ptr, 0);
    }
    /**
     * @returns {Uint16Array}
     */
    take_indices() {
        const ret = wasm.wowwmoliquidresult_take_indices(this.__wbg_ptr);
        var v1 = getArrayU16FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 2, 2);
        return v1;
    }
    /**
     * @returns {Float32Array}
     */
    take_vertices() {
        const ret = wasm.wowwmoliquidresult_take_vertices(this.__wbg_ptr);
        var v1 = getArrayF32FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        return v1;
    }
    /**
     * @returns {number}
     */
    get material_id() {
        const ret = wasm.__wbg_get_wowwmoliquidresult_material_id(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set material_id(arg0) {
        wasm.__wbg_set_wowwmoliquidresult_material_id(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {WowAABBox}
     */
    get extents() {
        const ret = wasm.__wbg_get_wowwmoliquidresult_extents(this.__wbg_ptr);
        return WowAABBox.__wrap(ret);
    }
    /**
     * @param {WowAABBox} arg0
     */
    set extents(arg0) {
        _assertClass(arg0, WowAABBox);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_wowwmoliquidresult_extents(this.__wbg_ptr, ptr0);
    }
    /**
     * @returns {number}
     */
    get liquid_type() {
        const ret = wasm.__wbg_get_wowwmoheader_num_doodad_sets(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @param {number} arg0
     */
    set liquid_type(arg0) {
        wasm.__wbg_set_wowwmoheader_num_doodad_sets(this.__wbg_ptr, arg0);
    }
}

const WowWmoMaterialFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_wowwmomaterial_free(ptr >>> 0, 1));

export class WowWmoMaterial {

    static __wrap(ptr) {
        ptr = ptr >>> 0;
        const obj = Object.create(WowWmoMaterial.prototype);
        obj.__wbg_ptr = ptr;
        WowWmoMaterialFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }

    static __unwrap(jsValue) {
        if (!(jsValue instanceof WowWmoMaterial)) {
            return 0;
        }
        return jsValue.__destroy_into_raw();
    }

    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WowWmoMaterialFinalization.unregister(this);
        return ptr;
    }

    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_wowwmomaterial_free(ptr, 0);
    }
    /**
     * @returns {WowWmoMaterialPixelShader}
     */
    get_pixel_shader() {
        const ret = wasm.wowwmomaterial_get_pixel_shader(this.__wbg_ptr);
        return ret;
    }
    /**
     * @returns {WowWmoMaterialVertexShader}
     */
    get_vertex_shader() {
        const ret = wasm.wowwmomaterial_get_vertex_shader(this.__wbg_ptr);
        return ret;
    }
    /**
     * @returns {number}
     */
    get flags() {
        const ret = wasm.__wbg_get_wowwmogroupdescriptor_group_id(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @param {number} arg0
     */
    set flags(arg0) {
        wasm.__wbg_set_wowwmogroupdescriptor_group_id(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get shader_index() {
        const ret = wasm.__wbg_get_wowwmogroupdescriptor_num_vertices(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @param {number} arg0
     */
    set shader_index(arg0) {
        wasm.__wbg_set_wowwmogroupdescriptor_num_vertices(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get blend_mode() {
        const ret = wasm.__wbg_get_wowwmogroupdescriptor_num_uv_bufs(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @param {number} arg0
     */
    set blend_mode(arg0) {
        wasm.__wbg_set_wowwmogroupdescriptor_num_uv_bufs(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get texture_1() {
        const ret = wasm.__wbg_get_wowwmogroupdescriptor_num_color_bufs(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @param {number} arg0
     */
    set texture_1(arg0) {
        wasm.__wbg_set_wowwmogroupdescriptor_num_color_bufs(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {WowBgra}
     */
    get sidn_color() {
        const ret = wasm.__wbg_get_wowdoodaddef_color(this.__wbg_ptr);
        return WowBgra.__wrap(ret);
    }
    /**
     * @param {WowBgra} arg0
     */
    set sidn_color(arg0) {
        _assertClass(arg0, WowBgra);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_wowdoodaddef_color(this.__wbg_ptr, ptr0);
    }
    /**
     * @returns {WowBgra}
     */
    get frame_sidn_color() {
        const ret = wasm.__wbg_get_wowwmomaterial_frame_sidn_color(this.__wbg_ptr);
        return WowBgra.__wrap(ret);
    }
    /**
     * @param {WowBgra} arg0
     */
    set frame_sidn_color(arg0) {
        _assertClass(arg0, WowBgra);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_wowwmomaterial_frame_sidn_color(this.__wbg_ptr, ptr0);
    }
    /**
     * @returns {number}
     */
    get texture_2() {
        const ret = wasm.__wbg_get_wowwmoheader_num_doodad_names(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @param {number} arg0
     */
    set texture_2(arg0) {
        wasm.__wbg_set_wowwmoheader_num_doodad_names(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {WowBgra}
     */
    get diff_color() {
        const ret = wasm.__wbg_get_wowwmofog_uw_fog_color(this.__wbg_ptr);
        return WowBgra.__wrap(ret);
    }
    /**
     * @param {WowBgra} arg0
     */
    set diff_color(arg0) {
        _assertClass(arg0, WowBgra);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_wowwmofog_uw_fog_color(this.__wbg_ptr, ptr0);
    }
    /**
     * @returns {number}
     */
    get ground_type() {
        const ret = wasm.__wbg_get_wowwmoheader_num_doodad_sets(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @param {number} arg0
     */
    set ground_type(arg0) {
        wasm.__wbg_set_wowwmoheader_num_doodad_sets(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get texture_3() {
        const ret = wasm.__wbg_get_wowwmomaterial_texture_3(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @param {number} arg0
     */
    set texture_3(arg0) {
        wasm.__wbg_set_wowwmomaterial_texture_3(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {WowRgba}
     */
    get color_2() {
        const ret = wasm.__wbg_get_wowwmomaterial_color_2(this.__wbg_ptr);
        return WowRgba.__wrap(ret);
    }
    /**
     * @param {WowRgba} arg0
     */
    set color_2(arg0) {
        _assertClass(arg0, WowRgba);
        var ptr0 = arg0.__destroy_into_raw();
        wasm.__wbg_set_wowwmomaterial_color_2(this.__wbg_ptr, ptr0);
    }
    /**
     * @returns {number}
     */
    get flags_2() {
        const ret = wasm.__wbg_get_wowwmomaterial_flags_2(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @param {number} arg0
     */
    set flags_2(arg0) {
        wasm.__wbg_set_wowwmomaterial_flags_2(this.__wbg_ptr, arg0);
    }
}

const WowWmoMaterialBatchFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_wowwmomaterialbatch_free(ptr >>> 0, 1));

export class WowWmoMaterialBatch {

    static __wrap(ptr) {
        ptr = ptr >>> 0;
        const obj = Object.create(WowWmoMaterialBatch.prototype);
        obj.__wbg_ptr = ptr;
        WowWmoMaterialBatchFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }

    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WowWmoMaterialBatchFinalization.unregister(this);
        return ptr;
    }

    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_wowwmomaterialbatch_free(ptr, 0);
    }
    /**
     * @returns {number}
     */
    get material_id_large() {
        const ret = wasm.__wbg_get_wowwmomaterialbatch_material_id_large(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set material_id_large(arg0) {
        wasm.__wbg_set_wowwmomaterialbatch_material_id_large(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get start_index() {
        const ret = wasm.__wbg_get_wowwmofog_flags(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @param {number} arg0
     */
    set start_index(arg0) {
        wasm.__wbg_set_wowwmofog_flags(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get index_count() {
        const ret = wasm.__wbg_get_wowwmomaterialbatch_index_count(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set index_count(arg0) {
        wasm.__wbg_set_wowwmomaterialbatch_index_count(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get first_vertex() {
        const ret = wasm.__wbg_get_wowwmomaterialbatch_first_vertex(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set first_vertex(arg0) {
        wasm.__wbg_set_wowwmomaterialbatch_first_vertex(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get last_vertex() {
        const ret = wasm.__wbg_get_wowwmomaterialbatch_last_vertex(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set last_vertex(arg0) {
        wasm.__wbg_set_wowwmomaterialbatch_last_vertex(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get use_material_id_large() {
        const ret = wasm.__wbg_get_wowwmomaterialbatch_use_material_id_large(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set use_material_id_large(arg0) {
        wasm.__wbg_set_wowwmomaterialbatch_use_material_id_large(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get material_id() {
        const ret = wasm.__wbg_get_wowwmomaterialbatch_material_id(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set material_id(arg0) {
        wasm.__wbg_set_wowwmomaterialbatch_material_id(this.__wbg_ptr, arg0);
    }
}

const WowWmoMaterialFlagsFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_wowwmomaterialflags_free(ptr >>> 0, 1));

export class WowWmoMaterialFlags {

    static __wrap(ptr) {
        ptr = ptr >>> 0;
        const obj = Object.create(WowWmoMaterialFlags.prototype);
        obj.__wbg_ptr = ptr;
        WowWmoMaterialFlagsFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }

    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WowWmoMaterialFlagsFinalization.unregister(this);
        return ptr;
    }

    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_wowwmomaterialflags_free(ptr, 0);
    }
    /**
     * @param {number} x
     * @returns {WowWmoMaterialFlags}
     */
    static new(x) {
        const ret = wasm.wowwmomaterialflags_new(x);
        return WowWmoMaterialFlags.__wrap(ret);
    }
    /**
     * @returns {boolean}
     */
    get unlit() {
        const ret = wasm.__wbg_get_wowwmogroupflags_has_bsp_tree(this.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * @param {boolean} arg0
     */
    set unlit(arg0) {
        wasm.__wbg_set_wowwmogroupflags_has_bsp_tree(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {boolean}
     */
    get unfogged() {
        const ret = wasm.__wbg_get_wowwmogroupflags_has_light_map(this.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * @param {boolean} arg0
     */
    set unfogged(arg0) {
        wasm.__wbg_set_wowwmogroupflags_has_light_map(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {boolean}
     */
    get unculled() {
        const ret = wasm.__wbg_get_wowwmogroupflags_has_vertex_colors(this.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * @param {boolean} arg0
     */
    set unculled(arg0) {
        wasm.__wbg_set_wowwmogroupflags_has_vertex_colors(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {boolean}
     */
    get exterior_light() {
        const ret = wasm.__wbg_get_wowwmogroupflags_exterior(this.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * @param {boolean} arg0
     */
    set exterior_light(arg0) {
        wasm.__wbg_set_wowwmogroupflags_exterior(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {boolean}
     */
    get sidn() {
        const ret = wasm.__wbg_get_wowwmogroupflags_exterior_lit(this.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * @param {boolean} arg0
     */
    set sidn(arg0) {
        wasm.__wbg_set_wowwmogroupflags_exterior_lit(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {boolean}
     */
    get window() {
        const ret = wasm.__wbg_get_wowwmogroupflags_show_exterior_sky(this.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * @param {boolean} arg0
     */
    set window(arg0) {
        wasm.__wbg_set_wowwmogroupflags_show_exterior_sky(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {boolean}
     */
    get clamp_s() {
        const ret = wasm.__wbg_get_wowwmogroupflags_has_lights(this.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * @param {boolean} arg0
     */
    set clamp_s(arg0) {
        wasm.__wbg_set_wowwmogroupflags_has_lights(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {boolean}
     */
    get clamp_t() {
        const ret = wasm.__wbg_get_wowwmogroupflags_has_doodads(this.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * @param {boolean} arg0
     */
    set clamp_t(arg0) {
        wasm.__wbg_set_wowwmogroupflags_has_doodads(this.__wbg_ptr, arg0);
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
    imports.wbg.__wbg_buffer_609cc3eee51ed158 = function(arg0) {
        const ret = arg0.buffer;
        return ret;
    };
    imports.wbg.__wbg_call_672a4d21634d4a24 = function() { return handleError(function (arg0, arg1) {
        const ret = arg0.call(arg1);
        return ret;
    }, arguments) };
    imports.wbg.__wbg_call_7cccdd69e0791ae2 = function() { return handleError(function (arg0, arg1, arg2) {
        const ret = arg0.call(arg1, arg2);
        return ret;
    }, arguments) };
    imports.wbg.__wbg_convexhull_new = function(arg0) {
        const ret = ConvexHull.__wrap(arg0);
        return ret;
    };
    imports.wbg.__wbg_crypto_86f2631e91b51511 = function(arg0) {
        const ret = arg0.crypto;
        return ret;
    };
    imports.wbg.__wbg_ctshapedrawinfo_new = function(arg0) {
        const ret = CTShapeDrawInfo.__wrap(arg0);
        return ret;
    };
    imports.wbg.__wbg_error_7534b8e9a36f1ab4 = function(arg0, arg1) {
        let deferred0_0;
        let deferred0_1;
        try {
            deferred0_0 = arg0;
            deferred0_1 = arg1;
            console.error(getStringFromWasm0(arg0, arg1));
        } finally {
            wasm.__wbindgen_free(deferred0_0, deferred0_1, 1);
        }
    };
    imports.wbg.__wbg_getRandomValues_b3f15fcbfabb0f8b = function() { return handleError(function (arg0, arg1) {
        arg0.getRandomValues(arg1);
    }, arguments) };
    imports.wbg.__wbg_halobsp_new = function(arg0) {
        const ret = HaloBSP.__wrap(arg0);
        return ret;
    };
    imports.wbg.__wbg_halolightmap_new = function(arg0) {
        const ret = HaloLightmap.__wrap(arg0);
        return ret;
    };
    imports.wbg.__wbg_halomaterial_new = function(arg0) {
        const ret = HaloMaterial.__wrap(arg0);
        return ret;
    };
    imports.wbg.__wbg_halomodelpart_new = function(arg0) {
        const ret = HaloModelPart.__wrap(arg0);
        return ret;
    };
    imports.wbg.__wbg_haloscenery_new = function(arg0) {
        const ret = HaloScenery.__wrap(arg0);
        return ret;
    };
    imports.wbg.__wbg_halosceneryinstance_new = function(arg0) {
        const ret = HaloSceneryInstance.__wrap(arg0);
        return ret;
    };
    imports.wbg.__wbg_haloshaderenvironment_new = function(arg0) {
        const ret = HaloShaderEnvironment.__wrap(arg0);
        return ret;
    };
    imports.wbg.__wbg_haloshadermodel_new = function(arg0) {
        const ret = HaloShaderModel.__wrap(arg0);
        return ret;
    };
    imports.wbg.__wbg_haloshadertransparencychicago_new = function(arg0) {
        const ret = HaloShaderTransparencyChicago.__wrap(arg0);
        return ret;
    };
    imports.wbg.__wbg_haloshadertransparencygeneric_new = function(arg0) {
        const ret = HaloShaderTransparencyGeneric.__wrap(arg0);
        return ret;
    };
    imports.wbg.__wbg_haloshadertransparentchicagobitmap_new = function(arg0) {
        const ret = HaloShaderTransparentChicagoBitmap.__wrap(arg0);
        return ret;
    };
    imports.wbg.__wbg_haloshadertransparentgenericmap_new = function(arg0) {
        const ret = HaloShaderTransparentGenericMap.__wrap(arg0);
        return ret;
    };
    imports.wbg.__wbg_haloshadertransparentgenericstage_new = function(arg0) {
        const ret = HaloShaderTransparentGenericStage.__wrap(arg0);
        return ret;
    };
    imports.wbg.__wbg_haloshadertransparentwater_new = function(arg0) {
        const ret = HaloShaderTransparentWater.__wrap(arg0);
        return ret;
    };
    imports.wbg.__wbg_haloshadertransparentwaterripple_new = function(arg0) {
        const ret = HaloShaderTransparentWaterRipple.__wrap(arg0);
        return ret;
    };
    imports.wbg.__wbg_halosky_new = function(arg0) {
        const ret = HaloSky.__wrap(arg0);
        return ret;
    };
    imports.wbg.__wbg_length_3b4f022188ae8db6 = function(arg0) {
        const ret = arg0.length;
        return ret;
    };
    imports.wbg.__wbg_log_1ae1e9f741096e91 = function(arg0, arg1) {
        console.log(arg0, arg1);
    };
    imports.wbg.__wbg_log_53ca6abb454c8644 = function(arg0, arg1, arg2) {
        console.log(arg0, arg1, arg2);
    };
    imports.wbg.__wbg_log_c222819a41e063d3 = function(arg0) {
        console.log(arg0);
    };
    imports.wbg.__wbg_msCrypto_d562bbe83e0d4b91 = function(arg0) {
        const ret = arg0.msCrypto;
        return ret;
    };
    imports.wbg.__wbg_new_78feb108b6472713 = function() {
        const ret = new Array();
        return ret;
    };
    imports.wbg.__wbg_new_8a6f238a6ece86ea = function() {
        const ret = new Error();
        return ret;
    };
    imports.wbg.__wbg_new_a12002a7f91c75be = function(arg0) {
        const ret = new Uint8Array(arg0);
        return ret;
    };
    imports.wbg.__wbg_newnoargs_105ed471475aaf50 = function(arg0, arg1) {
        const ret = new Function(getStringFromWasm0(arg0, arg1));
        return ret;
    };
    imports.wbg.__wbg_newwithbyteoffsetandlength_d97e637ebe145a9a = function(arg0, arg1, arg2) {
        const ret = new Uint8Array(arg0, arg1 >>> 0, arg2 >>> 0);
        return ret;
    };
    imports.wbg.__wbg_newwithbyteoffsetandlength_e6b7e69acd4c7354 = function(arg0, arg1, arg2) {
        const ret = new Float32Array(arg0, arg1 >>> 0, arg2 >>> 0);
        return ret;
    };
    imports.wbg.__wbg_newwithlength_a381634e90c276d4 = function(arg0) {
        const ret = new Uint8Array(arg0 >>> 0);
        return ret;
    };
    imports.wbg.__wbg_node_e1f24f89a7336c2e = function(arg0) {
        const ret = arg0.node;
        return ret;
    };
    imports.wbg.__wbg_process_3975fd6c72f520aa = function(arg0) {
        const ret = arg0.process;
        return ret;
    };
    imports.wbg.__wbg_push_737cfc8c1432c2c6 = function(arg0, arg1) {
        const ret = arg0.push(arg1);
        return ret;
    };
    imports.wbg.__wbg_randomFillSync_f8c153b79f285817 = function() { return handleError(function (arg0, arg1) {
        arg0.randomFillSync(arg1);
    }, arguments) };
    imports.wbg.__wbg_require_b74f47fc2d022fd6 = function() { return handleError(function () {
        const ret = module.require;
        return ret;
    }, arguments) };
    imports.wbg.__wbg_set_10bad9bee0e9c58b = function(arg0, arg1, arg2) {
        arg0.set(arg1, arg2 >>> 0);
    };
    imports.wbg.__wbg_set_65595bdd868b3009 = function(arg0, arg1, arg2) {
        arg0.set(arg1, arg2 >>> 0);
    };
    imports.wbg.__wbg_setindex_4e73afdcd9bb95cd = function(arg0, arg1, arg2) {
        arg0[arg1 >>> 0] = arg2;
    };
    imports.wbg.__wbg_setindex_dcd71eabf405bde1 = function(arg0, arg1, arg2) {
        arg0[arg1 >>> 0] = arg2;
    };
    imports.wbg.__wbg_stack_0ed75d68575b0f3c = function(arg0, arg1) {
        const ret = arg1.stack;
        const ptr1 = passStringToWasm0(ret, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len1 = WASM_VECTOR_LEN;
        getDataViewMemory0().setInt32(arg0 + 4 * 1, len1, true);
        getDataViewMemory0().setInt32(arg0 + 4 * 0, ptr1, true);
    };
    imports.wbg.__wbg_static_accessor_GLOBAL_88a902d13a557d07 = function() {
        const ret = typeof global === 'undefined' ? null : global;
        return isLikeNone(ret) ? 0 : addToExternrefTable0(ret);
    };
    imports.wbg.__wbg_static_accessor_GLOBAL_THIS_56578be7e9f832b0 = function() {
        const ret = typeof globalThis === 'undefined' ? null : globalThis;
        return isLikeNone(ret) ? 0 : addToExternrefTable0(ret);
    };
    imports.wbg.__wbg_static_accessor_SELF_37c5d418e4bf5819 = function() {
        const ret = typeof self === 'undefined' ? null : self;
        return isLikeNone(ret) ? 0 : addToExternrefTable0(ret);
    };
    imports.wbg.__wbg_static_accessor_WINDOW_5de37043a91a9c40 = function() {
        const ret = typeof window === 'undefined' ? null : window;
        return isLikeNone(ret) ? 0 : addToExternrefTable0(ret);
    };
    imports.wbg.__wbg_subarray_aa9065fa9dc5df96 = function(arg0, arg1, arg2) {
        const ret = arg0.subarray(arg1 >>> 0, arg2 >>> 0);
        return ret;
    };
    imports.wbg.__wbg_unityaabb_new = function(arg0) {
        const ret = UnityAABB.__wrap(arg0);
        return ret;
    };
    imports.wbg.__wbg_unityaabb_unwrap = function(arg0) {
        const ret = UnityAABB.__unwrap(arg0);
        return ret;
    };
    imports.wbg.__wbg_unityassetfileobject_new = function(arg0) {
        const ret = UnityAssetFileObject.__wrap(arg0);
        return ret;
    };
    imports.wbg.__wbg_unitychannelinfo_new = function(arg0) {
        const ret = UnityChannelInfo.__wrap(arg0);
        return ret;
    };
    imports.wbg.__wbg_unitychannelinfo_unwrap = function(arg0) {
        const ret = UnityChannelInfo.__unwrap(arg0);
        return ret;
    };
    imports.wbg.__wbg_unitymat4_new = function(arg0) {
        const ret = UnityMat4.__wrap(arg0);
        return ret;
    };
    imports.wbg.__wbg_unitymat4_unwrap = function(arg0) {
        const ret = UnityMat4.__unwrap(arg0);
        return ret;
    };
    imports.wbg.__wbg_unitypptr_new = function(arg0) {
        const ret = UnityPPtr.__wrap(arg0);
        return ret;
    };
    imports.wbg.__wbg_unitypptr_unwrap = function(arg0) {
        const ret = UnityPPtr.__unwrap(arg0);
        return ret;
    };
    imports.wbg.__wbg_unitysubmesh_new = function(arg0) {
        const ret = UnitySubMesh.__wrap(arg0);
        return ret;
    };
    imports.wbg.__wbg_unitysubmesh_unwrap = function(arg0) {
        const ret = UnitySubMesh.__unwrap(arg0);
        return ret;
    };
    imports.wbg.__wbg_versions_4e31226f5e8dc909 = function(arg0) {
        const ret = arg0.versions;
        return ret;
    };
    imports.wbg.__wbg_vertexstreaminfo_new = function(arg0) {
        const ret = VertexStreamInfo.__wrap(arg0);
        return ret;
    };
    imports.wbg.__wbg_wowadtchunkdescriptor_new = function(arg0) {
        const ret = WowAdtChunkDescriptor.__wrap(arg0);
        return ret;
    };
    imports.wbg.__wbg_wowadtchunkdescriptor_unwrap = function(arg0) {
        const ret = WowAdtChunkDescriptor.__unwrap(arg0);
        return ret;
    };
    imports.wbg.__wbg_wowadtliquidlayer_new = function(arg0) {
        const ret = WowAdtLiquidLayer.__wrap(arg0);
        return ret;
    };
    imports.wbg.__wbg_wowadtwmodefinition_new = function(arg0) {
        const ret = WowAdtWmoDefinition.__wrap(arg0);
        return ret;
    };
    imports.wbg.__wbg_wowdoodad_new = function(arg0) {
        const ret = WowDoodad.__wrap(arg0);
        return ret;
    };
    imports.wbg.__wbg_wowdoodaddef_new = function(arg0) {
        const ret = WowDoodadDef.__wrap(arg0);
        return ret;
    };
    imports.wbg.__wbg_wowdoodaddef_unwrap = function(arg0) {
        const ret = WowDoodadDef.__unwrap(arg0);
        return ret;
    };
    imports.wbg.__wbg_wowm2boneflags_new = function(arg0) {
        const ret = WowM2BoneFlags.__wrap(arg0);
        return ret;
    };
    imports.wbg.__wbg_wowm2legacytexture_new = function(arg0) {
        const ret = WowM2LegacyTexture.__wrap(arg0);
        return ret;
    };
    imports.wbg.__wbg_wowm2material_new = function(arg0) {
        const ret = WowM2Material.__wrap(arg0);
        return ret;
    };
    imports.wbg.__wbg_wowm2material_unwrap = function(arg0) {
        const ret = WowM2Material.__unwrap(arg0);
        return ret;
    };
    imports.wbg.__wbg_wowm2particleemitter_new = function(arg0) {
        const ret = WowM2ParticleEmitter.__wrap(arg0);
        return ret;
    };
    imports.wbg.__wbg_wowmapfiledataids_new = function(arg0) {
        const ret = WowMapFileDataIDs.__wrap(arg0);
        return ret;
    };
    imports.wbg.__wbg_wowmodelbatch_new = function(arg0) {
        const ret = WowModelBatch.__wrap(arg0);
        return ret;
    };
    imports.wbg.__wbg_wowmodelbatch_unwrap = function(arg0) {
        const ret = WowModelBatch.__unwrap(arg0);
        return ret;
    };
    imports.wbg.__wbg_wowskinsubmesh_new = function(arg0) {
        const ret = WowSkinSubmesh.__wrap(arg0);
        return ret;
    };
    imports.wbg.__wbg_wowskinsubmesh_unwrap = function(arg0) {
        const ret = WowSkinSubmesh.__unwrap(arg0);
        return ret;
    };
    imports.wbg.__wbg_wowskyboxmetadata_new = function(arg0) {
        const ret = WowSkyboxMetadata.__wrap(arg0);
        return ret;
    };
    imports.wbg.__wbg_wowvec3_new = function(arg0) {
        const ret = WowVec3.__wrap(arg0);
        return ret;
    };
    imports.wbg.__wbg_wowwmofog_new = function(arg0) {
        const ret = WowWmoFog.__wrap(arg0);
        return ret;
    };
    imports.wbg.__wbg_wowwmofog_unwrap = function(arg0) {
        const ret = WowWmoFog.__unwrap(arg0);
        return ret;
    };
    imports.wbg.__wbg_wowwmogroupinfo_new = function(arg0) {
        const ret = WowWmoGroupInfo.__wrap(arg0);
        return ret;
    };
    imports.wbg.__wbg_wowwmogroupinfo_unwrap = function(arg0) {
        const ret = WowWmoGroupInfo.__unwrap(arg0);
        return ret;
    };
    imports.wbg.__wbg_wowwmoliquidresult_new = function(arg0) {
        const ret = WowWmoLiquidResult.__wrap(arg0);
        return ret;
    };
    imports.wbg.__wbg_wowwmomaterial_new = function(arg0) {
        const ret = WowWmoMaterial.__wrap(arg0);
        return ret;
    };
    imports.wbg.__wbg_wowwmomaterial_unwrap = function(arg0) {
        const ret = WowWmoMaterial.__unwrap(arg0);
        return ret;
    };
    imports.wbg.__wbg_wowwmomaterialbatch_new = function(arg0) {
        const ret = WowWmoMaterialBatch.__wrap(arg0);
        return ret;
    };
    imports.wbg.__wbindgen_init_externref_table = function() {
        const table = wasm.__wbindgen_export_2;
        const offset = table.grow(4);
        table.set(0, undefined);
        table.set(offset + 0, undefined);
        table.set(offset + 1, null);
        table.set(offset + 2, true);
        table.set(offset + 3, false);
        ;
    };
    imports.wbg.__wbindgen_is_function = function(arg0) {
        const ret = typeof(arg0) === 'function';
        return ret;
    };
    imports.wbg.__wbindgen_is_object = function(arg0) {
        const val = arg0;
        const ret = typeof(val) === 'object' && val !== null;
        return ret;
    };
    imports.wbg.__wbindgen_is_string = function(arg0) {
        const ret = typeof(arg0) === 'string';
        return ret;
    };
    imports.wbg.__wbindgen_is_undefined = function(arg0) {
        const ret = arg0 === undefined;
        return ret;
    };
    imports.wbg.__wbindgen_memory = function() {
        const ret = wasm.memory;
        return ret;
    };
    imports.wbg.__wbindgen_number_new = function(arg0) {
        const ret = arg0;
        return ret;
    };
    imports.wbg.__wbindgen_string_get = function(arg0, arg1) {
        const obj = arg1;
        const ret = typeof(obj) === 'string' ? obj : undefined;
        var ptr1 = isLikeNone(ret) ? 0 : passStringToWasm0(ret, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        var len1 = WASM_VECTOR_LEN;
        getDataViewMemory0().setInt32(arg0 + 4 * 1, len1, true);
        getDataViewMemory0().setInt32(arg0 + 4 * 0, ptr1, true);
    };
    imports.wbg.__wbindgen_string_new = function(arg0, arg1) {
        const ret = getStringFromWasm0(arg0, arg1);
        return ret;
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
    cachedDataViewMemory0 = null;
    cachedFloat32ArrayMemory0 = null;
    cachedInt16ArrayMemory0 = null;
    cachedInt32ArrayMemory0 = null;
    cachedUint16ArrayMemory0 = null;
    cachedUint32ArrayMemory0 = null;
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
