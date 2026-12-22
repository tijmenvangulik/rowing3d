/* tslint:disable */
/* eslint-disable */
export function decode_texture(fmt: PixelFormat, palette_fmt: PaletteFormat | null | undefined, src: Uint8Array, palette_src: Uint8Array | null | undefined, w: number, h: number): Uint8Array;
export function yaz0dec(src: Uint8Array): Uint8Array;
export enum IntersectionState {
  Inside = 0,
  Outside = 1,
  Intersection = 2,
}
export enum PaletteFormat {
  IA8 = 0,
  RGB565 = 1,
  RGB5A3 = 2,
}
export enum PixelFormat {
  I4 = 0,
  I8 = 1,
  IA4 = 2,
  IA8 = 3,
  RGB565 = 4,
  RGB5A3 = 5,
  RGBA8 = 6,
  CMPR = 7,
  C4 = 8,
  C8 = 9,
  C14X2 = 10,
}
export class ConvexHull {
  free(): void;
  push_plane(x: number, y: number, z: number, d: number): void;
  js_transform(mat_slice: Float32Array): void;
  js_contains_aabb(min_x: number, min_y: number, min_z: number, max_x: number, max_y: number, max_z: number): boolean;
  js_contains_point(pt_slice: Float32Array): boolean;
  js_intersect_aabb(min_x: number, min_y: number, min_z: number, max_x: number, max_y: number, max_z: number): IntersectionState;
  js_contains_sphere(x: number, y: number, z: number, radius: number): boolean;
  js_intersect_sphere(x: number, y: number, z: number, radius: number): IntersectionState;
  constructor();
  copy(): ConvexHull;
  clear(): void;
  debug_str(): string;
}

export type InitInput = RequestInfo | URL | Response | BufferSource | WebAssembly.Module;

export interface InitOutput {
  readonly memory: WebAssembly.Memory;
  readonly __wbg_convexhull_free: (a: number, b: number) => void;
  readonly convexhull_clear: (a: number) => void;
  readonly convexhull_copy: (a: number) => number;
  readonly convexhull_debug_str: (a: number) => [number, number];
  readonly convexhull_js_contains_aabb: (a: number, b: number, c: number, d: number, e: number, f: number, g: number) => number;
  readonly convexhull_js_contains_point: (a: number, b: number, c: number) => number;
  readonly convexhull_js_contains_sphere: (a: number, b: number, c: number, d: number, e: number) => number;
  readonly convexhull_js_intersect_aabb: (a: number, b: number, c: number, d: number, e: number, f: number, g: number) => number;
  readonly convexhull_js_intersect_sphere: (a: number, b: number, c: number, d: number, e: number) => number;
  readonly convexhull_js_transform: (a: number, b: number, c: number) => void;
  readonly convexhull_new: () => number;
  readonly convexhull_push_plane: (a: number, b: number, c: number, d: number, e: number) => void;
  readonly decode_texture: (a: number, b: number, c: number, d: number, e: number, f: number, g: number, h: number) => [number, number];
  readonly yaz0dec: (a: number, b: number) => [number, number];
  readonly __wbindgen_export_0: WebAssembly.Table;
  readonly __wbindgen_malloc: (a: number, b: number) => number;
  readonly __wbindgen_free: (a: number, b: number, c: number) => void;
  readonly __wbindgen_start: () => void;
}

export type SyncInitInput = BufferSource | WebAssembly.Module;
/**
* Instantiates the given `module`, which can either be bytes or
* a precompiled `WebAssembly.Module`.
*
* @param {{ module: SyncInitInput }} module - Passing `SyncInitInput` directly is deprecated.
*
* @returns {InitOutput}
*/
export function initSync(module: { module: SyncInitInput } | SyncInitInput): InitOutput;

/**
* If `module_or_path` is {RequestInfo} or {URL}, makes a request and
* for everything else, calls `WebAssembly.instantiate` directly.
*
* @param {{ module_or_path: InitInput | Promise<InitInput> }} module_or_path - Passing `InitInput` directly is deprecated.
*
* @returns {Promise<InitOutput>}
*/
export default function __wbg_init (module_or_path?: { module_or_path: InitInput | Promise<InitInput> } | InitInput | Promise<InitInput>): Promise<InitOutput>;
