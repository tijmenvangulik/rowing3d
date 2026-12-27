/* tslint:disable */
/* eslint-disable */
export function pmtok_decode_texture(src: Uint8Array, format: PMTOKCompressedTextureFormat, width: number, height: number): Uint8Array;
export function init_panic_hook(): void;
export function lzma_decompress(src: Uint8Array, lc: number, lp: number, pb: number, dict_size: number, unpacked_size: bigint): Uint8Array;
export function deflate_raw_decompress(src: Uint8Array): Uint8Array;
export function deflate_decompress(src: Uint8Array): Uint8Array;
export function lz4_decompress(src: Uint8Array, uncompressed_size: number): Uint8Array;
export function tegra_deswizzled_size(width: number, height: number, block_width: number, block_height: number, bytes_per_block: number, mipmap_count?: number | null, depth?: number | null, layer_count?: number | null, block_depth?: number | null): number;
export function tegra_deswizzle(src: Uint8Array, width: number, height: number, block_width: number, block_height: number, bytes_per_block: number, mipmap_count?: number | null, depth?: number | null, layer_count?: number | null, block_depth?: number | null): Uint8Array;
export function yaz0dec(src: Uint8Array): Uint8Array;
export function decode_texture(fmt: PixelFormat, palette_fmt: PaletteFormat | null | undefined, src: Uint8Array, palette_src: Uint8Array | null | undefined, w: number, h: number): Uint8Array;
export function glsl_compile(source: string, stage: string, validation_enabled: boolean): string;
export enum AnimationFunction {
  One = 0,
  Zero = 1,
  Cosine = 2,
  CosineVariablePeriod = 3,
  DiagonalWave = 4,
  DiagonalWaveVariablePeriod = 5,
  Slide = 6,
  SlideVariablePeriod = 7,
  Noise = 8,
  Jitter = 9,
  Wander = 10,
  Spark = 11,
}
export enum BitmapDataType {
  Tex2D = 0,
  Tex3D = 1,
  CubeMap = 2,
  White = 3,
}
export enum BitmapFormat {
  A8 = 0,
  Y8 = 1,
  Ay8 = 2,
  A8y8 = 3,
  Unused1 = 4,
  Unused2 = 5,
  R5g6b5 = 6,
  Unused3 = 7,
  A1r5g5b5 = 8,
  A4r4g4b4 = 9,
  X8r8g8b8 = 10,
  A8r8g8b8 = 11,
  Unused4 = 12,
  Unused5 = 13,
  Dxt1 = 14,
  Dxt3 = 15,
  Dxt5 = 16,
  P8Bump = 17,
  P8 = 18,
  ARGBFP32 = 19,
  RGBFP32 = 20,
  RGBFP16 = 21,
  U8V8 = 22,
}
export enum CTShapeDrawType {
  Opaque = 0,
  Transparent = 1,
  Unk = 2,
}
export enum DetailBitmapFunction {
  DoubleBiasedMultiply = 0,
  Multiply = 1,
  DoubleBiasedAdd = 2,
}
export enum DetailBitmapMask {
  None = 0,
  ReflectionMaskInverse = 1,
  ReflectionMask = 2,
  SelfIlluminationMaskInverse = 3,
  SelfIlluminationMask = 4,
  ChangeColorMaskInverse = 5,
  ChangeColorMask = 6,
  AuxiliaryMaskInverse = 7,
  AuxiliaryMask = 8,
}
export enum FramebufferBlendFunction {
  AlphaBlend = 0,
  Multiply = 1,
  DoubleMultiply = 2,
  Add = 3,
  Subtract = 4,
  ComponentMin = 5,
  ComponentMax = 6,
  AlphaMultiplyAdd = 7,
}
export enum FramebufferFadeMode {
  None = 0,
  FadeWhenPerpendicular = 1,
  FadeWhenParallel = 2,
}
export enum FunctionSource {
  None = 0,
  A = 1,
  B = 2,
  C = 3,
  D = 4,
}
export enum HaloBitmapClass {
  None = 4294967295,
  Null = 0,
  Actor = 1633907826,
  ActorVariant = 1633907830,
  Antenna = 1634628641,
  ModelAnimations = 1634628722,
  Biped = 1651077220,
  Bitmap = 1651078253,
  Spheroid = 1651470189,
  ContinuousDamageEffect = 1667525991,
  ModelCollisionGeometry = 1668246636,
  ColorTable = 1668246639,
  Contrail = 1668247156,
  DeviceControl = 1668575852,
  Decal = 1684366177,
  UiWidgetDefinition = 1147489377,
  InputDeviceDefaults = 1684371043,
  Device = 1684371049,
  DetailObjectCollection = 1685021283,
  Effect = 1701209701,
  Equipment = 1701931376,
  Flag = 1718378855,
  Fog = 1718576928,
  Font = 1718578804,
  MaterialEffects = 1718579060,
  Garbage = 1734439522,
  Glow = 1735161633,
  GrenadeHudInterface = 1735551081,
  HudMessageText = 1752003616,
  HudNumber = 1752523811,
  HudGlobals = 1752523879,
  Item = 1769235821,
  ItemCollection = 1769237859,
  DamageEffect = 1785754657,
  LensFlare = 1818586739,
  Lightning = 1701602659,
  DeviceLightFixture = 1818846825,
  Light = 1818847080,
  SoundLooping = 1819504228,
  DeviceMachine = 1835098984,
  Globals = 1835103335,
  Meter = 1835365490,
  LightVolume = 1835496242,
  Gbxmodel = 1836016690,
  Model = 1836016741,
  MultiplayerScenarioDescription = 1836084345,
  PreferencesNetworkGame = 1852272754,
  Object = 1868720741,
  Particle = 1885434484,
  ParticleSystem = 1885566060,
  Physics = 1885895027,
  Placeholder = 1886151011,
  PointPhysics = 1886414969,
  Projectile = 1886547818,
  WeatherParticleSystem = 1918986606,
  ScenarioStructureBsp = 1935831920,
  Scenery = 1935893870,
  ShaderTransparentChicagoExtended = 1935893880,
  ShaderTransparentChicago = 1935894633,
  Scenario = 1935896178,
  ShaderEnvironment = 1936027254,
  ShaderTransparentGlass = 1936157793,
  Shader = 1936221298,
  Sky = 1936423200,
  ShaderTransparentMeter = 1936549236,
  Sound = 1936614433,
  SoundEnvironment = 1936614501,
  ShaderModel = 1936683887,
  ShaderTransparentGeneric = 1936684146,
  UiWidgetCollection = 1399813484,
  ShaderTransparentPlasma = 1936747617,
  SoundScenery = 1936941925,
  StringList = 1937011235,
  ShaderTransparentWater = 1937203572,
  TagCollection = 1952540515,
  CameraTrack = 1953653099,
  Dialogue = 1969515623,
  UnitHudInterface = 1970169961,
  Unit = 1970170228,
  UnicodeStringList = 1970500722,
  VirtualKeyboard = 1986227065,
  Vehicle = 1986357353,
  Weapon = 2003132784,
  Wind = 2003398244,
  WeaponHudInterface = 2003855465,
}
export enum HaloBitmapEncodingFormat {
  Dxt1 = 0,
  Dxt3 = 1,
  Dxt5 = 2,
  Bit16 = 3,
  Bit32 = 4,
  Monochrome = 5,
}
export enum HaloBitmapSpriteUsage {
  BlendAddSubtractMax = 0,
  MultiplyMin = 1,
  DoubleMultiply = 2,
}
export enum HaloBitmapType {
  Tex2D = 0,
  Tex3D = 1,
  CubeMaps = 2,
  Sprites = 3,
  InterfaceBitmaps = 4,
}
export enum HaloBitmapUsage {
  AlphaBlend = 0,
  Default = 1,
  Heightmap = 2,
  Detailmap = 3,
  Lightmap = 4,
  Vectormap = 5,
}
export enum HaloTagClass {
  Actor = 1633907826,
  ActorVariant = 1633907830,
  Antenna = 1634628641,
  ModelAnimations = 1634628722,
  Biped = 1651077220,
  Bitmap = 1651078253,
  Spheroid = 1651470189,
  ContinuousDamageEffect = 1667525991,
  ModelCollisionGeometry = 1668246636,
  ColorTable = 1668246639,
  Contrail = 1668247156,
  DeviceControl = 1668575852,
  Decal = 1684366177,
  UIWidgetDefinition = 1147489377,
  InputDeviceDefaults = 1684371043,
  Device = 1684371049,
  DetailObjectCollection = 1685021283,
  Effect = 1701209701,
  Equipment = 1701931376,
  Flag = 1718378855,
  Fog = 1718576928,
  Font = 1718578804,
  MaterialEffects = 1718579060,
  Garbage = 1734439522,
  Glow = 1735161633,
  GrenadeHudInterface = 1735551081,
  HudMessageText = 1752003616,
  HudNumber = 1752523811,
  HudGlobals = 1752523879,
  Item = 1769235821,
  ItemCollection = 1769237859,
  DamageEffect = 1785754657,
  LensFlare = 1818586739,
  Lightning = 1701602659,
  DeviceLightFixture = 1818846825,
  Light = 1818847080,
  SoundLooping = 1819504228,
  DeviceMachine = 1835098984,
  Globals = 1835103335,
  Meter = 1835365490,
  LightVolume = 1835496242,
  GbxModel = 1836016690,
  Model = 1836016741,
  MultiplayerScenarioDescription = 1836084345,
  PreferencesNetworkGame = 1852272754,
  Null = 0,
  Object = 1868720741,
  Particle = 1885434484,
  ParticleSystem = 1885566060,
  Physics = 1885895027,
  Placeholder = 1886151011,
  PointPhysics = 1886414969,
  Projectile = 1886547818,
  WeatherParticleSystem = 1918986606,
  ScenarioStructureBsp = 1935831920,
  Scenery = 1935893870,
  ShaderTransparentChicagoExtended = 1935893880,
  ShaderTransparentChicago = 1935894633,
  Scenario = 1935896178,
  ShaderEnvironment = 1936027254,
  ShaderTransparentGlass = 1936157793,
  Shader = 1936221298,
  Sky = 1936423200,
  ShaderTransparentMeter = 1936549236,
  Sound = 1936614433,
  SoundEnvironment = 1936614501,
  ShaderModel = 1936683887,
  ShaderTransparentGeneric = 1936684146,
  UIWidgetCollection = 1399813484,
  ShaderTransparentPlasma = 1936747617,
  SoundScenery = 1936941925,
  StringList = 1937011235,
  ShaderTransparentWater = 1937203572,
  TagCollection = 1952540515,
  CameraTrack = 1953653099,
  Dialogue = 1969515623,
  UnitHudInterface = 1970169961,
  Unit = 1970170228,
  UnicodeStringList = 1970500722,
  VirtualKeyboard = 1986227065,
  Vehicle = 1986357353,
  Weapon = 2003132784,
  Wind = 2003398244,
  WeaponHudInterface = 2003855465,
}
export enum IntersectionState {
  Inside = 0,
  Outside = 1,
  Intersection = 2,
}
export enum PMTOKCompressedTextureFormat {
  BC1 = 0,
  BC3 = 1,
  BC4 = 2,
  BC5 = 3,
  BC6H = 4,
  BC6S = 5,
  BC7 = 6,
  ASTC8x5 = 7,
  ASTC8x6 = 8,
  ASTC8x8 = 9,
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
export enum RadiosityDetailLevel {
  High = 0,
  Medium = 1,
  Low = 2,
  Turd = 3,
}
export enum RenderedVerticesType {
  StructureBSPUncompressedRenderedVertices = 0,
  StructureBSPCompressedRenderedVertices = 1,
  StructureBSPUncompressedLightmapVertices = 2,
  StructureBSPCompressedLightmapVertices = 3,
  ModelUncompressed = 4,
  ModelCompressed = 5,
}
export enum ShaderAlphaInput {
  Zero = 0,
  One = 1,
  OneHalf = 2,
  NegativeOne = 3,
  NegativeOneHalf = 4,
  Texture0Alpha = 5,
  Texture1Alpha = 6,
  Texture2Alpha = 7,
  Texture3Alpha = 8,
  VertexColor0Alpha = 9,
  VertexColor1Alpha = 10,
  Scratch0Alpha = 11,
  Scratch1Alpha = 12,
  Constant0Alpha = 13,
  Constant1Alpha = 14,
  Texture0Blue = 15,
  Texture1Blue = 16,
  Texture2Blue = 17,
  Texture3Blue = 18,
  VertexColor0Blue = 19,
  VertexColor1Blue = 20,
  Scratch0Blue = 21,
  Scratch1Blue = 22,
  Constant0Blue = 23,
  Constant1Blue = 24,
}
export enum ShaderEnvironmentReflectionType {
  BumpedCubeMap = 0,
  FlatCubeMap = 1,
  BumpedRadiosity = 2,
}
export enum ShaderEnvironmentType {
  Normal = 0,
  Blended = 1,
  BlendedBaseSpecular = 2,
}
export enum ShaderInput {
  Zero = 0,
  One = 1,
  OneHalf = 2,
  NegativeOne = 3,
  NegativeOneHalf = 4,
  Texture0Color = 5,
  Texture1Color = 6,
  Texture2Color = 7,
  Texture3Color = 8,
  VertexColor0Color = 9,
  VertexColor1Color = 10,
  Scratch0Color = 11,
  Scratch1Color = 12,
  Constant0Color = 13,
  Constant1Color = 14,
  Texture0Alpha = 15,
  Texture1Alpha = 16,
  Texture2Alpha = 17,
  Texture3Alpha = 18,
  VertexColor0Alpha = 19,
  VertexColor1Alpha = 20,
  Scratch0Alpha = 21,
  Scratch1Alpha = 22,
  Constant0Alpha = 23,
  Constant1Alpha = 24,
}
export enum ShaderMapping {
  UnsignedIdentity = 0,
  UnsignedInvert = 1,
  ExpandNormal = 2,
  ExpandNegate = 3,
  HalfbiasNormal = 4,
  HalfbiasNegate = 5,
  SignedIdentity = 6,
  SignedNegate = 7,
}
export enum ShaderOutput {
  Discard = 0,
  Scratch0 = 1,
  Scratch1 = 2,
  VertexColor0 = 3,
  VertexColor1 = 4,
  Texture0 = 5,
  Texture1 = 6,
  Texture2 = 7,
  Texture3 = 8,
}
export enum ShaderOutputFunction {
  Multiply = 0,
  DotProduct = 1,
}
export enum ShaderOutputMapping {
  Identity = 0,
  ScaleByHalf = 1,
  ScaleByTwo = 2,
  ScaleByFour = 3,
  BiasByHalf = 4,
  ExpandNormal = 5,
}
export enum ShaderTransparentChicagoColorFunction {
  Current = 0,
  NextMap = 1,
  Multiply = 2,
  DoubleMultiply = 3,
  Add = 4,
  AddSignedCurrent = 5,
  AddSignedNextMap = 6,
  SubtractCurrent = 7,
  SubtractNextMap = 8,
  BlendCurrentAlpha = 9,
  BlendCurrentAlphaInverse = 10,
  BlendNextMapAlpha = 11,
  BlendNextMapAlphaInverse = 12,
}
export enum ShaderTransparentGenericMapType {
  Map2D = 0,
  ReflectionCubeMap = 1,
  ObjectCenteredCubeMap = 2,
  ViewerCenteredCubeMap = 3,
}
export enum UnityClassID {
  UnknownType = 0,
  Object = 1,
  GameObject = 2,
  Component = 3,
  LevelGameManager = 4,
  Transform = 5,
  TimeManager = 6,
  GlobalGameManager = 7,
  BehaviorManager = 8,
  Behavior = 9,
  GameManager = 10,
  AudioManager = 11,
  ParticleAnimator = 12,
  InputManager = 13,
  EllipsoidParticleEmitter = 14,
  Filter = 15,
  Pipeline = 16,
  EditorExtension = 17,
  Physics2DSettings = 18,
  Camera = 19,
  Material = 20,
  MeshRenderer = 21,
  Renderer = 22,
  ParticleRenderer = 23,
  Texture = 24,
  Texture2D = 25,
  Scene = 26,
  OcclusionCullingSettings = 27,
  RenderManager = 28,
  GraphicsSettings = 29,
  PipelineManager = 30,
  MeshFilter = 31,
  BaseBehaviorManager = 32,
  LateBehaviorManager = 33,
  OcclusionPortal = 34,
  Mesh = 35,
  Skybox = 36,
  FixedBehaviorManager = 37,
  QualitySettings = 38,
  Shader = 39,
  Script = 40,
  TextAsset = 41,
  Rigidbody2D = 42,
  Physics2DManager = 43,
  NotificationManager = 44,
  Collider2D = 45,
  Rigidbody = 46,
  PhysicsManager = 47,
  Collider = 48,
  Joint = 49,
  CircleCollider2D = 50,
  HingeJoint = 51,
  PolygonCollider2D = 52,
  BoxCollider2D = 53,
  PhysicsMaterial2D = 54,
  UpdateManager = 55,
  MeshCollider = 56,
  BoxCollider = 57,
  SpriteCollider2D = 58,
  CompositeCollider2D = 59,
  RenderLayer = 60,
  EdgeCollider2D = 61,
  CapsuleCollider2D = 62,
  AnimationManager = 63,
  ComputeShader = 64,
  AnimationClip = 65,
  ConstantForce = 66,
  WorldParticleCollider = 67,
  TagManager = 68,
  AudioListener = 69,
  AudioSource = 70,
  AudioClip = 71,
  RenderTexture = 72,
  CustomRenderTexture = 73,
  MeshParticleEmitter = 74,
  ParticleEmitter = 75,
  Cubemap = 76,
  Avatar = 77,
  AnimatorController = 78,
  GUILayer = 79,
  RuntimeAnimatorController = 80,
  ScriptMapper = 81,
  Animator = 82,
  TrailRenderer = 83,
  DelayedCallManager = 84,
  TextMesh = 85,
  RenderSettings = 86,
  Light = 87,
  CGProgram = 88,
  BaseAnimationTrack = 89,
  Animation = 90,
  MonoBehavior = 91,
  MonoScript = 92,
  MonoManager = 93,
  Texture3D = 94,
  NewAnimationTrack = 95,
  Projector = 96,
  LineRenderer = 97,
  Flare = 98,
  Halo = 99,
  LensFlare = 100,
  FlareLayer = 101,
  HaloLayer = 102,
  NavMeshLayers = 103,
  NavMeshProjectSettings = 104,
  HaloManager = 105,
  Font = 106,
  PlayerSettings = 107,
  NamedObject = 108,
  GUITexture = 109,
  GUIText = 110,
  GUIElement = 111,
  PhysicMaterial = 112,
  SphereCollider = 113,
  CapsuleCollider = 114,
  SkinnedMeshFilter = 115,
  SkinnedMeshRenderer = 116,
  FixedJoint = 117,
  RaycastCollider = 118,
  BuildSettings = 119,
  AssetBundle = 120,
  CharacterController = 121,
  CharacterJoint = 122,
  SpringJoint = 123,
  WheelCollider = 124,
  ResourceManager = 125,
  NetworkView = 126,
  NetworkManager = 127,
  PreloadData = 128,
  MovieTexture = 129,
  ConfigurableJoint = 130,
  TerrainCollider = 131,
  MasterServerInterface = 132,
  TerrainData = 133,
  LightmapSettings = 134,
  WebCamTexture = 135,
  EditorSettings = 136,
  InteractiveCloth = 137,
  ClothRenderer = 138,
  EditorUserSettings = 139,
  SkinnedCloth = 140,
  AudioReverbFilter = 141,
  AudioHighPassFilter = 142,
  AudioChorusFilter = 143,
  AudioReverbZone = 144,
  AudioEchoFilter = 145,
  AudioLowPassFilter = 146,
  AudioDistortionFilter = 147,
  SparseTexture = 148,
  AudioBehavior = 149,
  AudioFilter = 150,
  WindZone = 151,
  Cloth = 152,
  SubstanceArchive = 153,
  ProceduralMaterial = 154,
  ProceduralTexture = 155,
  Texture2DArray = 156,
  CubemapArray = 157,
  OffMeshLink = 158,
  OcclusionArea = 159,
  Tree = 160,
  NavMesh = 161,
  NavMeshObsolete = 162,
  NavMeshAgent = 163,
  NavMeshSettings = 164,
  LightProbesLegacy = 165,
  ParticleSystem = 166,
  ParticleSystemRenderer = 167,
  ShaderVariantCollection = 168,
  LODGroup = 169,
  BlendTree = 170,
  Motion = 171,
  NavMeshObstacle = 172,
  SortingGroup = 173,
  SpriteRenderer = 174,
  Sprite = 175,
  CachedSpriteAtlas = 176,
  ReflectionProbe = 177,
  ReflectionProbes = 178,
  Terrain = 179,
  LightProbeGroup = 180,
  AnimatorOverrideController = 181,
  CanvasRenderer = 182,
  Canvas = 183,
  RectTransform = 184,
  CanvasGroup = 185,
  BillboardAsset = 186,
  BillboardRenderer = 187,
  SpeedTreeWindAsset = 188,
  AnchoredJoint2D = 189,
  Joint2D = 190,
  SpringJoint2D = 191,
  DistanceJoint2D = 192,
  HingeJoint2D = 193,
  SliderJoint2D = 194,
  WheelJoint2D = 195,
  ClusterInputManager = 196,
  BaseVideoTexture = 197,
  NavMeshData = 198,
  AudioMixer = 199,
  AudioMixerController = 200,
  AudioMixerGroupController = 201,
  AudioMixerEffectController = 202,
  AudioMixerSnapshotController = 203,
  PhysicsUpdateBehavior2D = 204,
  ConstantForce2D = 205,
  Effector2D = 206,
  AreaEffector2D = 207,
  PointEffector2D = 208,
  PlatformEffector2D = 209,
  SurfaceEffector2D = 210,
  BuoyancyEffector2D = 211,
  RelativeJoint2D = 212,
  FixedJoint2D = 213,
  FrictionJoint2D = 214,
  TargetJoint2D = 215,
  LightProbes = 216,
  LightProbeProxyVolume = 217,
  SampleClip = 218,
  AudioMixerSnapshot = 219,
  AudioMixerGroup = 220,
  NScreenBridge = 221,
  AssetBundleManifest = 222,
  UnityAdsManager = 223,
  RuntimeInitializeOnLoadManager = 224,
  CloudWebServicesManager = 225,
  UnityAnalyticsManager = 226,
  CrashReportManager = 227,
  PerformanceReportingManager = 228,
  UnityConnectSettings = 229,
  AvatarMask = 230,
  PlayableDirector = 231,
  VideoClipOld = 232,
  VideoPlayer = 233,
  VideoClip = 234,
  ParticleSystemForceField = 235,
  SpriteMask = 236,
  WorldAnchor = 237,
  OcclusionCullingData = 238,
  DataTemplate = 239,
  PrefabInstance = 240,
  EditorExtensionImpl = 241,
  AssetImporter = 242,
  AssetDatabase = 243,
  Mesh3DSImporter = 244,
  TextureImporter = 245,
  ShaderImporter = 246,
  ComputeShaderImporter = 247,
  AvatarMaskOld = 248,
  AudioImporter = 249,
  HierarchyState = 250,
  GUIDSerializer = 251,
  AssetMetaData = 252,
  DefaultAsset = 253,
  DefaultImporter = 254,
  TextScriptImporter = 255,
  SceneAsset = 256,
  NativeFormatImporter = 257,
  MonoImporter = 258,
  AssetServerCache = 259,
  LibraryAssetImporter = 260,
  ModelImporter = 261,
  FBXImporter = 262,
  TrueTypeFontImporter = 263,
  MovieImporter = 264,
  EditorBuildSettings = 265,
  DDSImporter = 266,
  InspectorExpandedState = 267,
  AnnotationManager = 268,
  MonoAssemblyImporter = 269,
  PluginImporter = 270,
  EditorUserBuildSettings = 271,
  PVRImporter = 272,
  ASTCImporter = 273,
  KTXImporter = 274,
  IHVImageFormatImporter = 275,
  AnimatorStateTransition = 276,
  AnimatorState = 277,
  HumanTemplate = 278,
  AnimatorStateMachine = 279,
  PreviewAssetType = 280,
  AnimatorTransition = 281,
  SpeedTreeImporter = 282,
  AnimatorTransitionBase = 283,
  SubstanceImporter = 284,
  EnlightenSystemBuildParameters = 285,
  LightmapParameters = 286,
  LightmapSnapshot = 287,
  LightingDataAsset = 288,
  GISRaster = 289,
  GISRasterImporter = 290,
  CadImporter = 291,
  SketchUpImporter = 292,
  BuildReport = 293,
  PackedAssets = 294,
  VideoClipImporter = 295,
  /**
   * <summary>
   * ???
   * </summary>
   */
  ActivationLogComponent = 296,
  Int = 297,
  Bool = 298,
  Float = 299,
  MonoObject = 300,
  Collision = 301,
  Vector3f = 302,
  RootMotionData = 303,
  Collision2D = 304,
  AudioMixerLiveUpdateFloat = 305,
  AudioMixerLiveUpdateBool = 306,
  Polygon2D = 307,
  Void = 308,
  TilemapCollider2D = 309,
  AssetImporterLog = 310,
  VFXRenderer = 311,
  SerializableManagedRefTestClass = 312,
  Grid = 313,
  Preset = 314,
  EmptyObject = 315,
  IConstraint = 316,
  TestObjectWithSpecialLayoutOne = 317,
  AssemblyDefinitionReferenceImporter = 318,
  SiblingDerived = 319,
  TestObjectWithSerializedMapStringNonAlignedStruct = 320,
  SubDerived = 321,
  AssetImportInProgressProxy = 322,
  EditorProjectAccess = 323,
  PrefabImporter = 324,
  TestObjectWithSerializedArray = 325,
  TestObjectWithSerializedAnimationCurve = 326,
  TilemapRenderer = 327,
  SpriteAtlasDatabase = 328,
  CachedSpriteAtlasRuntimeData = 329,
  RendererFake = 330,
  AssemblyDefinitionReferenceAsset = 331,
  BuiltAssetBundleInfoSet = 332,
  SpriteAtlas = 333,
  LightingSettings = 334,
  PlatformModuleSetup = 335,
  AimConstraint = 336,
  VFXManager = 337,
  VisualEffectSubgraph = 338,
  VisualEffectSubgraphOperator = 339,
  VisualEffectSubgraphBlock = 340,
  Prefab = 341,
  LocalizationImporter = 342,
  Derived = 343,
  PropertyModificationsTargetTestObject = 344,
  ReferencesArtifactGenerator = 345,
  AssemblyDefinitionAsset = 346,
  SceneVisibilityState = 347,
  LookAtConstraint = 348,
  MultiArtifactTestImporter = 349,
  GameObjectRecorder = 350,
  LightingDataAssetParent = 351,
  PresetManager = 352,
  TestObjectWithSpecialLayoutTwo = 353,
  StreamingManager = 354,
  LowerResBlitTexture = 355,
  StreamingController = 356,
  TestObjectVectorPairStringBool = 357,
  GridLayout = 358,
  AssemblyDefinitionImporter = 359,
  ParentConstraint = 360,
  FakeComponent = 361,
  PositionConstraint = 362,
  RotationConstraint = 363,
  ScaleConstraint = 364,
  Tilemap = 365,
  PackageManifest = 366,
  PackageManifestImporter = 367,
  TerrainLayer = 368,
  SpriteShapeRenderer = 369,
  NativeObjectType = 370,
  TestObjectWithSerializedMapStringBool = 371,
  SerializableManagedHost = 372,
  VisualEffectAsset = 373,
  VisualEffectImporter = 374,
  VisualEffectResource = 375,
  VisualEffectObject = 376,
  VisualEffect = 377,
  LocalizationAsset = 378,
  ScriptedImporter = 379,
}
export enum UnityIndexFormat {
  UInt16 = 0,
  UInt32 = 1,
}
export enum UnityMeshCompression {
  Off = 0,
  Low = 1,
  Medium = 2,
  High = 3,
}
export enum UnityTextureColorSpace {
  Linear = 0,
  SRGB = 1,
}
export enum UnityTextureFilterMode {
  Nearest = 0,
  Bilinear = 1,
  Trilinear = 2,
}
export enum UnityTextureFormat {
  Alpha8 = 1,
  ARGB16 = 2,
  RGB24 = 3,
  RGBA32 = 4,
  ARGB32 = 5,
  RGB16 = 7,
  R16 = 9,
  DXT1 = 10,
  DXT5 = 12,
  RGBA16 = 13,
  RHalf = 15,
  RGHalf = 16,
  RGBAHalf = 17,
  RFloat = 18,
  RGFloat = 19,
  RGBAFloat = 20,
  RGB9E5 = 22,
  BC4 = 26,
  BC5 = 27,
  BC6H = 24,
  BC7 = 25,
  DXT1Crunched = 28,
  DXT5Crunched = 29,
  EtcRGB4 = 34,
  EacR = 41,
  EacRSigned = 42,
  EacRG = 43,
  EacRGSigned = 44,
  Etc2RGB4 = 45,
  Etc2RGB4PunchthroughAlpha = 46,
  Etc2RGBA8 = 47,
  Astc4x4 = 48,
  Astc5x5 = 49,
  Astc6x6 = 50,
  Astc8x8 = 51,
  Astc10x10 = 52,
  Astc12x12 = 53,
  RG16 = 62,
  R8 = 63,
  EtcRGB4Crunched = 64,
  Etc2RGBA8Crunched = 65,
  AstcHdr4x4 = 66,
  AstcHdr5x5 = 67,
  AstcHdr6x6 = 68,
  AstcHdr8x8 = 69,
  AstcHdr10x10 = 70,
  AstcHdr12x12 = 71,
  RG32 = 72,
  RGB48 = 73,
  RGBA64 = 74,
  R8Signed = 75,
  RG16Signed = 76,
  RGB24Signed = 77,
  RGBA32Signed = 78,
  R16Signed = 79,
  RG32Signed = 80,
  RGB48Signed = 81,
  RGBA64Signed = 82,
}
export enum UnityTextureWrapMode {
  Repeat = 0,
  Clamp = 1,
  Mirror = 2,
  MirrorOnce = 3,
}
export enum UnityVersion {
  V2019_4_39f1 = 0,
  V2020_3_16f1 = 1,
  V2021_3_27f1 = 2,
}
export enum UnityVertexFormat {
  Float = 0,
  Float16 = 1,
  UNorm8 = 2,
  SNorm8 = 3,
  UNorm16 = 4,
  SNorm16 = 5,
  UInt8 = 6,
  SInt8 = 7,
  UInt16 = 8,
  SInt16 = 9,
  UInt32 = 10,
  SInt32 = 11,
}
export enum WowColorEncoding {
  Uncompressed = 0,
  Dxtc = 1,
  A8R8G8B8 = 2,
}
export enum WowM2BlendingMode {
  Opaque = 0,
  AlphaKey = 1,
  Alpha = 2,
  NoAlphaAdd = 3,
  Add = 4,
  Mod = 5,
  Mod2x = 6,
  BlendAdd = 7,
}
export enum WowM2ParticleShaderType {
  Mod = 0,
  TwoColorTexThreeAlphaTex = 1,
  ThreeColorTexThreeAlphaTex = 2,
  ThreeColorTexThreeAlphaTexUV = 3,
  Refraction = 4,
}
export enum WowPixelFormat {
  Dxt1 = 0,
  Dxt3 = 1,
  Argb8888 = 2,
  Argb1555 = 3,
  Argb4444 = 4,
  Rgb565 = 5,
  A8 = 6,
  Dxt5 = 7,
  Unspecified = 8,
  Argb2565 = 9,
  Pc511 = 10,
}
export enum WowPixelShader {
  CombinersOpaque = 0,
  CombinersMod = 1,
  CombinersOpaqueMod = 2,
  CombinersOpaqueMod2x = 3,
  CombinersOpaqueMod2xNA = 4,
  CombinersOpaqueOpaque = 5,
  CombinersModMod = 6,
  CombinersModMod2x = 7,
  CombinersModAdd = 8,
  CombinersModMod2xNA = 9,
  CombinersModAddNA = 10,
  CombinersModOpaque = 11,
  CombinersOpaqueMod2xNAAlpha = 12,
  CombinersOpaqueAddAlpha = 13,
  CombinersOpaqueAddAlphaAlpha = 14,
  CombinersOpaqueMod2xNAAlphaAdd = 15,
  CombinersModAddAlpha = 16,
  CombinersModAddAlphaAlpha = 17,
  CombinersOpaqueAlphaAlpha = 18,
  CombinersOpaqueMod2xNAAlpha3s = 19,
  CombinersOpaqueAddAlphaWgt = 20,
  CombinersOpaqueModNAAlpha = 22,
  CombinersModAddAlphaWgt = 23,
  CombinersOpaqueModAddWgt = 24,
  CombinersOpaqueMod2xNAAlphaUnshAlpha = 25,
  CombinersModDualCrossfade = 26,
  CombinersOpaqueMod2xNAAlphaAlpha = 27,
  CombinersModMaskedDualCrossfade = 28,
  CombinersOpaqueAlpha = 29,
  Guild = 30,
  GuildNoBorder = 31,
  GuildOpaque = 32,
  CombinersModDepth = 33,
  Illum = 34,
  CombinersModModModConst = 35,
  NewUnkCombiner = 36,
}
export enum WowVertexShader {
  DiffuseT1 = 0,
  DiffuseEnv = 1,
  DiffuseT1T2 = 2,
  DiffuseT1Env = 3,
  DiffuseEnvT1 = 4,
  DiffuseEnvEnv = 5,
  DiffuseT1EnvT1 = 6,
  DiffuseT1T1 = 7,
  DiffuseT1T1T1 = 8,
  DiffuseEdgeFadeT1 = 9,
  DiffuseT2 = 10,
  DiffuseT1EnvT2 = 11,
  DiffuseEdgeFadeT1T2 = 12,
  DiffuseEdgeFadeEnv = 13,
  DiffuseT1T2T1 = 14,
  DiffuseT1T2T3 = 15,
  ColorT1T2T3 = 16,
  BWDiffuseT1 = 17,
  BWDiffuseT1T2 = 18,
}
export enum WowWmoMaterialPixelShader {
  Diffuse = 0,
  Specular = 1,
  Metal = 2,
  Env = 3,
  Opaque = 4,
  EnvMetal = 5,
  TwoLayerDiffuse = 6,
  TwoLayerEnvMetal = 7,
  TwoLayerTerrain = 8,
  DiffuseEmissive = 9,
  MaskedEnvMetal = 10,
  EnvMetalEmissive = 11,
  TwoLayerDiffuseOpaque = 12,
  TwoLayerDiffuseEmissive = 13,
  AdditiveMaskedEnvMetal = 14,
  TwoLayerDiffuseMod2x = 15,
  TwoLayerDiffuseMod2xNA = 16,
  TwoLayerDiffuseAlpha = 17,
  Lod = 18,
  Parallax = 19,
  UnkShader = 20,
  None = 21,
}
export enum WowWmoMaterialVertexShader {
  DiffuseT1 = 0,
  DiffuseT1Refl = 1,
  DiffuseT1EnvT2 = 2,
  SpecularT1 = 3,
  DiffuseComp = 4,
  DiffuseCompRefl = 5,
  DiffuseCompTerrain = 6,
  DiffuseCompAlpha = 7,
  Parallax = 8,
  None = 9,
}
export class BlpHeader {
  private constructor();
  free(): void;
  color_encoding: WowColorEncoding;
  alpha_bit_depth: number;
  preferred_format: WowPixelFormat;
  has_mips: number;
  width: number;
  height: number;
}
export class CTFileLoc {
  private constructor();
  free(): void;
  file_id: number;
  offset: number;
  length: number;
}
export class CTFileStore {
  private constructor();
  free(): void;
  append_file(name: string, data: Uint8Array): void;
  get_texture(name: string): CTTexture | undefined;
  list_shapes(): string[];
  list_textures(): string[];
  append_archive(name: string, data: Uint8Array): void;
  static new(): CTFileStore;
  get_shape(name: string): CTShape | undefined;
}
export class CTShape {
  private constructor();
  free(): void;
  header_loc(): CTFileLoc;
  draw_list_loc(): CTFileLoc | undefined;
  num_unk_draws(): number;
  pos_and_scale(): Float32Array;
  bounding_radius(): number;
  parse_draw_data(data: Uint8Array): CTShapeDrawInfo[];
  display_list_loc(): CTFileLoc | undefined;
  num_opaque_draws(): number;
  display_list_offs(): number;
  default_material_id(): number;
  num_transparent_draws(): number;
  clr_loc(n: number): CTFileLoc | undefined;
  nrm_loc(): CTFileLoc | undefined;
  pos_loc(): CTFileLoc;
  tex_loc(n: number): CTFileLoc | undefined;
  dbg_offs(): Uint32Array;
  file_id: number;
  offset: number;
  length: number;
  textures: string[];
}
export class CTShapeDrawInfo {
  private constructor();
  free(): void;
  display_list_addr: number;
  display_list_size: number;
  texture_index: number;
  unk_0x0c: number;
  unk_0x10: number;
  unk_0x14: number;
  material_id: number;
  unk_0x1c: number;
  unk_r: number;
  unk_g: number;
  unk_b: number;
  unk_a: number;
  draw_type: CTShapeDrawType;
}
export class CTTexture {
  private constructor();
  free(): void;
  header_loc(): CTFileLoc;
  width(): number;
  format(): number;
  height(): number;
  data_loc(): CTFileLoc;
  dbg_unks(): Uint32Array;
  num_mips(): number;
  file_id: number;
  offset: number;
  length: number;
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
export class CrunchTexture {
  private constructor();
  free(): void;
  decode_level(data: Uint8Array, level_index: number): Uint8Array;
  get_num_levels(): number;
  static new(data: Uint8Array): CrunchTexture;
}
export class HaloBSP {
  private constructor();
  free(): void;
  lightmaps_bitmap: HaloTagDependency;
  default_ambient_color: HaloColorRGB;
  default_distant_light0_color: HaloColorRGB;
  default_distant_light0_direction: HaloVector3D;
  default_distant_light1_color: HaloColorRGB;
  default_distant_light1_direction: HaloVector3D;
  default_reflection_tint: HaloColorARGB;
  default_shadow_vector: HaloVector3D;
  default_shadow_color: HaloColorRGB;
}
export class HaloBitmap {
  private constructor();
  free(): void;
  get_tag_id(): number;
  get_metadata_for_index(index: number): HaloBitmapMetadata;
  bitmap_type: HaloBitmapType;
  encoding_format: HaloBitmapEncodingFormat;
  usage: HaloBitmapUsage;
  flags: number;
  _detail_fade_factor: number;
  _sharpen_amount: number;
  _bump_height: number;
  _color_plate_width: number;
  _color_plate_height: number;
  _blur_filter_size: number;
  _alpha_bias: number;
  mipmap_count: number;
  sprite_usage: HaloBitmapSpriteUsage;
  sprite_spacing: number;
}
export class HaloBitmapMetadata {
  private constructor();
  free(): void;
  is_external(): boolean;
  bitmap_class: HaloBitmapClass;
  width: number;
  height: number;
  depth: number;
  bitmap_type: BitmapDataType;
  format: BitmapFormat;
  flags: number;
  registration_point: HaloPoint2DInt;
  mipmap_count: number;
  pixel_data_offset: number;
  pixel_data_size: number;
  bitmap_tag_id: number;
  pointer: number;
}
export class HaloBitmapReader {
  private constructor();
  free(): void;
  get_and_convert_bitmap_data(bitmap: HaloBitmap, submap: number): Uint8Array;
  static new(data: Uint8Array): HaloBitmapReader;
  destroy(): void;
}
export class HaloColorARGB {
  private constructor();
  free(): void;
  a: number;
  r: number;
  g: number;
  b: number;
}
export class HaloColorRGB {
  private constructor();
  free(): void;
  r: number;
  g: number;
  b: number;
}
export class HaloEuler3D {
  private constructor();
  free(): void;
  yaw: number;
  pitch: number;
  roll: number;
}
export class HaloLightmap {
  private constructor();
  free(): void;
  bitmap_index: number;
}
export class HaloMaterial {
  private constructor();
  free(): void;
  get_num_indices(): number;
  get_index_offset(): number;
  shader_permutation: number;
  flags: number;
  surfaces: number;
  surface_count: number;
  centroid: HaloPoint3D;
  ambient_color: HaloColorRGB;
  distant_light_count: number;
  distant_light0_color: HaloColorRGB;
  distant_light0_direction: HaloVector3D;
  distant_light1_color: HaloColorRGB;
  distant_light1_direction: HaloVector3D;
  reflection_tint: HaloColorARGB;
  shadow_vector: HaloVector3D;
  shadow_color: HaloColorRGB;
  plane: HaloPlane3D;
  rendered_vertices_type: RenderedVerticesType;
}
export class HaloModel {
  private constructor();
  free(): void;
  base_bitmap_u_scale: number;
  base_bitmap_v_scale: number;
}
export class HaloModelPart {
  private constructor();
  free(): void;
  tri_count(): number;
  shader_index: number;
  centroid: HaloPoint3D;
  off_by_two_tri_count: number;
  tri_offset: number;
  vert_count: number;
  vert_offset: number;
}
export class HaloPlane3D {
  private constructor();
  free(): void;
  norm: HaloVector3D;
  w: number;
}
export class HaloPoint2D {
  private constructor();
  free(): void;
  x: number;
  y: number;
}
export class HaloPoint2DInt {
  private constructor();
  free(): void;
  x: number;
  y: number;
}
export class HaloPoint3D {
  private constructor();
  free(): void;
  x: number;
  y: number;
  z: number;
}
export class HaloSceneManager {
  private constructor();
  free(): void;
  get_bsp_indices(bsp: HaloBSP): Uint16Array;
  get_model_parts(model: HaloModel): HaloModelPart[];
  get_bsp_lightmaps(bsp: HaloBSP): HaloLightmap[];
  get_model_shaders(model: HaloModel): Array<any>;
  get_scenery_model(scenery: HaloScenery): HaloModel | undefined;
  get_material_shader(material: HaloMaterial): any;
  get_scenery_palette(): HaloScenery[];
  get_scenery_instances(): HaloSceneryInstance[];
  get_lightmap_materials(lightmap: HaloLightmap): HaloMaterial[];
  get_model_part_indices(part: HaloModelPart): Uint16Array;
  get_model_part_vertices(part: HaloModelPart): Uint8Array;
  get_material_vertex_data(material: HaloMaterial, bsp: HaloBSP): Uint8Array;
  resolve_model_dependency(dependency: HaloTagDependency): HaloModel | undefined;
  resolve_bitmap_dependency(dependency: HaloTagDependency): HaloBitmap | undefined;
  get_material_lightmap_data(material: HaloMaterial, bsp: HaloBSP): Uint8Array;
  get_and_convert_bitmap_data(bitmap: HaloBitmap, submap: number): Uint8Array;
  static new(map_data: Uint8Array): HaloSceneManager;
  get_bsps(): HaloBSP[];
  get_skies(): HaloSky[];
}
export class HaloScenery {
  private constructor();
  free(): void;
  flags: number;
  bounding_radius: number;
  bounding_offset: HaloPoint3D;
  origin_offset: HaloPoint3D;
  modifier_shader: HaloTagDependency;
}
export class HaloSceneryInstance {
  private constructor();
  free(): void;
  scenery_type: number;
  name_index: number;
  not_placed: number;
  position: HaloPoint3D;
  rotation: HaloEuler3D;
  _appearance_player_index: number;
}
export class HaloShaderEnvironment {
  private constructor();
  free(): void;
  radiosity_flags: number;
  radiosity_detail_level: RadiosityDetailLevel;
  radiosity_light_power: number;
  radiosity_light_color: HaloColorRGB;
  radiosity_tint_color: HaloColorRGB;
  flags: number;
  shader_environment_type: ShaderEnvironmentType;
  lens_flare_spacing: number;
  lens_flare: HaloTagDependency;
  diffuse_flags: number;
  base_bitmap: HaloTagDependency;
  detail_bitmap_function: DetailBitmapFunction;
  primary_detail_bitmap_scale: number;
  primary_detail_bitmap: HaloTagDependency;
  secondary_detail_bitmap_scale: number;
  secondary_detail_bitmap: HaloTagDependency;
  micro_detail_bitmap_function: DetailBitmapFunction;
  micro_detail_bitmap_scale: number;
  micro_detail_bitmap: HaloTagDependency;
  material_color: HaloColorRGB;
  bump_map_scale: number;
  bump_map: HaloTagDependency;
  specular_flags: number;
  brightness: number;
  perpendicular_color: HaloColorRGB;
  parallel_color: HaloColorRGB;
  reflection_flags: number;
  reflection_type: ShaderEnvironmentReflectionType;
  lightmap_brightness_scale: number;
  perpendicular_brightness: number;
  parallel_brightness: number;
  reflection_cube_map: HaloTagDependency;
}
export class HaloShaderModel {
  private constructor();
  free(): void;
  radiosity_flags: number;
  radiosity_detail_level: RadiosityDetailLevel;
  radiosity_light_power: number;
  radiosity_light_color: HaloColorRGB;
  radiosity_tint_color: HaloColorRGB;
  flags: number;
  translucency: number;
  animation_function: AnimationFunction;
  animation_period: number;
  animation_color_lower_bound: HaloColorRGB;
  animation_color_upper_bound: HaloColorRGB;
  map_u_scale: number;
  map_v_scale: number;
  base_map: HaloTagDependency;
  multipurpose_map: HaloTagDependency;
  detail_function: DetailBitmapFunction;
  detail_mask: DetailBitmapMask;
  detail_map_scale: number;
  detail_map: HaloTagDependency;
  detail_map_v_scale: number;
  u_animation_source: FunctionSource;
  u_animation_function: AnimationFunction;
  u_animation_period: number;
  u_animation_phase: number;
  u_animation_scale: number;
  v_animation_source: FunctionSource;
  v_animation_function: AnimationFunction;
  v_animation_period: number;
  v_animation_phase: number;
  v_animation_scale: number;
  rotation_animation_source: FunctionSource;
  rotation_animation_function: AnimationFunction;
  rotation_animation_period: number;
  rotation_animation_phase: number;
  rotation_animation_scale: number;
  rotation_animation_center: HaloPoint2D;
  reflection_falloff_distance: number;
  reflection_cutoff_distance: number;
  perpendicular_brightness: number;
  perpendicular_tint_color: HaloColorRGB;
  parallel_brightness: number;
  parallel_tint_color: HaloColorRGB;
  reflection_cube_map: HaloTagDependency;
}
export class HaloShaderTransparencyChicago {
  private constructor();
  free(): void;
  get_bitmaps(): HaloShaderTransparentChicagoBitmap[];
  radiosity_flags: number;
  radiosity_detail_level: RadiosityDetailLevel;
  radiosity_light_power: number;
  radiosity_light_color: HaloColorRGB;
  radiosity_tint_color: HaloColorRGB;
  numeric_counter_limit: number;
  flags: number;
  first_map_type: ShaderTransparentGenericMapType;
  framebuffer_blend_function: FramebufferBlendFunction;
  framebuffer_fade_mode: FramebufferFadeMode;
  framebuffer_fade_source: FunctionSource;
  lens_flare_spacing: number;
  lens_flare: HaloTagDependency;
}
export class HaloShaderTransparencyGeneric {
  private constructor();
  free(): void;
  get_stages(): HaloShaderTransparentGenericStage[];
  get_bitmaps(): HaloShaderTransparentGenericMap[];
  radiosity_flags: number;
  radiosity_detail_level: RadiosityDetailLevel;
  radiosity_light_power: number;
  radiosity_light_color: HaloColorRGB;
  radiosity_tint_color: HaloColorRGB;
  numeric_counter_limit: number;
  flags: number;
  first_map_type: ShaderTransparentGenericMapType;
  framebuffer_blend_function: FramebufferBlendFunction;
  framebuffer_fade_mode: FramebufferFadeMode;
  framebuffer_fade_source: FunctionSource;
  lens_flare_spacing: number;
  lens_flare: HaloTagDependency;
}
export class HaloShaderTransparentChicagoBitmap {
  private constructor();
  free(): void;
  flags: number;
  color_function: ShaderTransparentChicagoColorFunction;
  alpha_function: ShaderTransparentChicagoColorFunction;
  map_u_scale: number;
  map_v_scale: number;
  map_u_offset: number;
  map_v_offset: number;
  map_rotation: number;
  mipmap_bias: number;
  bitmap: HaloTagDependency;
  u_animation_source: FunctionSource;
  u_animation_function: AnimationFunction;
  u_animation_period: number;
  u_animation_phase: number;
  u_animation_scale: number;
  v_animation_source: FunctionSource;
  v_animation_function: AnimationFunction;
  v_animation_period: number;
  v_animation_phase: number;
  v_animation_scale: number;
  rotation_animation_source: FunctionSource;
  rotation_animation_function: AnimationFunction;
  rotation_animation_period: number;
  rotation_animation_phase: number;
  rotation_animation_scale: number;
  rotation_animation_center: HaloPoint2D;
}
export class HaloShaderTransparentGenericMap {
  private constructor();
  free(): void;
  flags: number;
  map_u_scale: number;
  map_v_scale: number;
  map_u_offset: number;
  map_v_offset: number;
  map_rotation: number;
  mipmap_bias: number;
  bitmap: HaloTagDependency;
  u_animation_source: FunctionSource;
  u_animation_function: AnimationFunction;
  u_animation_period: number;
  u_animation_phase: number;
  u_animation_scale: number;
  v_animation_source: FunctionSource;
  v_animation_function: AnimationFunction;
  v_animation_period: number;
  v_animation_phase: number;
  v_animation_scale: number;
  rotation_animation_source: FunctionSource;
  rotation_animation_function: AnimationFunction;
  rotation_animation_period: number;
  rotation_animation_phase: number;
  rotation_animation_scale: number;
  rotation_animation_center: HaloPoint2D;
}
export class HaloShaderTransparentGenericStage {
  private constructor();
  free(): void;
  flags: number;
  color0_source: FunctionSource;
  color0_animation_function: AnimationFunction;
  color0_animation_period: number;
  color0_animation_lower_bound: HaloColorARGB;
  color0_animation_upper_bound: HaloColorARGB;
  color1: HaloColorARGB;
  input_a: ShaderInput;
  input_a_mapping: ShaderMapping;
  input_b: ShaderInput;
  input_b_mapping: ShaderMapping;
  input_c: ShaderInput;
  input_c_mapping: ShaderMapping;
  input_d: ShaderInput;
  input_d_mapping: ShaderMapping;
  output_ab: ShaderOutput;
  output_ab_function: ShaderOutputFunction;
  output_cd: ShaderOutput;
  output_cd_function: ShaderOutputFunction;
  output_ab_cd_mux_sum: ShaderOutput;
  output_mapping_color: ShaderOutputMapping;
  input_a_alpha: ShaderAlphaInput;
  input_a_mapping_alpha: ShaderMapping;
  input_b_alpha: ShaderAlphaInput;
  input_b_mapping_alpha: ShaderMapping;
  input_c_alpha: ShaderAlphaInput;
  input_c_mapping_alpha: ShaderMapping;
  input_d_alpha: ShaderAlphaInput;
  input_d_mapping_alpha: ShaderMapping;
  output_ab_alpha: ShaderOutput;
  output_cd_alpha: ShaderOutput;
  output_ab_cd_mux_sum_alpha: ShaderOutput;
  output_mapping_alpha: ShaderOutputMapping;
}
export class HaloShaderTransparentWater {
  private constructor();
  free(): void;
  get_ripples(): HaloShaderTransparentWaterRipple[];
  radiosity_flags: number;
  radiosity_detail_level: RadiosityDetailLevel;
  radiosity_light_power: number;
  radiosity_light_color: HaloColorRGB;
  radiosity_tint_color: HaloColorRGB;
  flags: number;
  base_bitmap: HaloTagDependency;
  view_perpendicular_brightness: number;
  view_perpendicular_tint_color: HaloColorRGB;
  view_parallel_brightness: number;
  view_parallel_tint_color: HaloColorRGB;
  reflection_bitmap: HaloTagDependency;
  ripple_animation_angle: number;
  ripple_animation_velocity: number;
  ripple_scale: number;
  ripple_bitmap: HaloTagDependency;
  ripple_mipmap_levels: number;
  ripple_mipmap_fade_factor: number;
  ripple_mipmap_detail_bias: number;
}
export class HaloShaderTransparentWaterRipple {
  private constructor();
  free(): void;
  contribution_factor: number;
  animation_angle: number;
  animation_velocity: number;
  map_u_offset: number;
  map_v_offset: number;
  map_repeats: number;
  map_index: number;
}
export class HaloSky {
  private constructor();
  free(): void;
  model: HaloTagDependency;
  animation_graph: HaloTagDependency;
  indoor_ambient_radiosity_color: HaloColorRGB;
  indoor_ambient_radiosity_power: number;
  outdoor_ambient_radiosity_color: HaloColorRGB;
  outdoor_ambient_radiosity_power: number;
  outdoor_fog_color: HaloColorRGB;
  outdoor_fog_max_density: number;
  outdoor_fog_start_distance: number;
  outdoor_fog_opaque_distance: number;
  indoor_fog_color: HaloColorRGB;
  indoor_fog_max_density: number;
  indoor_fog_start_distance: number;
  indoor_fog_opaque_distance: number;
}
export class HaloTagDependency {
  private constructor();
  free(): void;
  tag_class: HaloTagClass;
  path_pointer: number;
  global_id: number;
  tag_id: number;
}
export class HaloVector3D {
  private constructor();
  free(): void;
  i: number;
  j: number;
  k: number;
}
export class UnityAABB {
  private constructor();
  free(): void;
  center: UnityVec3;
  extent: UnityVec3;
}
export class UnityAssetFile {
  private constructor();
  free(): void;
  get_objects(): UnityAssetFileObject[];
  get_data_offset(): bigint;
  get_external_path(pptr: UnityPPtr): string | undefined;
  get_version_string(): string;
  append_metadata_chunk(data: Uint8Array): void;
  static initialize_with_header_chunk(data: Uint8Array): UnityAssetFile;
}
export class UnityAssetFileObject {
  private constructor();
  free(): void;
  file_id: bigint;
  byte_start: bigint;
  byte_size: number;
  class_id: UnityClassID;
}
export class UnityChannelInfo {
  private constructor();
  free(): void;
  stream: number;
  offset: number;
  format: UnityVertexFormat;
  dimension: number;
}
export class UnityColorRGBA {
  private constructor();
  free(): void;
  r: number;
  g: number;
  b: number;
  a: number;
}
export class UnityComponent {
  private constructor();
  free(): void;
  game_object: UnityPPtr;
}
export class UnityCompressedMesh {
  private constructor();
  free(): void;
  vertices: Float32Array;
  uv: Float32Array;
  normals: Float32Array;
  tangents: Float32Array;
  weights: Int32Array;
  normal_signs: Int32Array;
  tangent_signs: Int32Array;
  float_colors: Float32Array;
  bone_indices: Int32Array;
  triangles: Int32Array;
  uv_info: number;
}
export class UnityGLTextureSettings {
  private constructor();
  free(): void;
  filter_mode: UnityTextureFilterMode;
  aniso: number;
  mip_bias: number;
  wrap_u: UnityTextureWrapMode;
  wrap_v: UnityTextureWrapMode;
  wrap_w: UnityTextureWrapMode;
}
export class UnityGameObject {
  private constructor();
  free(): void;
  static create(version: UnityVersion, data: Uint8Array): UnityGameObject;
  components: UnityPPtr[];
  layer: number;
  name: string;
  tag: number;
  is_active: number;
}
export class UnityMat4 {
  private constructor();
  free(): void;
  e0: UnityVec4;
  e1: UnityVec4;
  e2: UnityVec4;
  e3: UnityVec4;
}
export class UnityMaterial {
  private constructor();
  free(): void;
  get_color_keys(): string[];
  get_float_keys(): string[];
  get_color_by_key(key: string): UnityColorRGBA | undefined;
  get_float_by_key(key: string): number | undefined;
  get_tex_env_keys(): string[];
  get_tex_env_by_key(key: string): UnityTexEnv | undefined;
  static create(version: UnityVersion, data: Uint8Array): UnityMaterial;
  name: string;
  shader: UnityPPtr;
  get shader_keywords(): string | undefined;
  set shader_keywords(value: string | null | undefined);
  get valid_keywords(): string[] | undefined;
  set valid_keywords(value: string[] | null | undefined);
  get invalid_keywords(): string[] | undefined;
  set invalid_keywords(value: string[] | null | undefined);
  lightmap_flags: number;
  enable_instancing_variants: number;
  double_sided_gi: number;
  custom_render_queue: number;
  disabled_shader_passes: string[];
}
export class UnityMesh {
  private constructor();
  free(): void;
  get_streams(): VertexStreamInfo[];
  get_channels(): UnityChannelInfo[];
  get_index_data(): Uint8Array;
  unpack_indices(): Int32Array | undefined;
  unpack_normals(): Float32Array | undefined;
  get_vertex_data(): Uint8Array;
  set_vertex_data(data: Uint8Array): void;
  unpack_vertices(): Float32Array | undefined;
  get_channel_count(): number;
  static create(version: UnityVersion, data: Uint8Array): UnityMesh;
  name: string;
  submeshes: UnitySubMesh[];
  bind_pose: UnityMat4[];
  bone_name_hashes: Uint32Array;
  root_bone_name_hash: number;
  bones_aabb: UnityAABB[];
  variable_bone_count_weights: Uint32Array;
  mesh_compression: UnityMeshCompression;
  is_readable: number;
  keep_vertices: number;
  keep_indices: number;
  index_format: UnityIndexFormat;
  index_buffer: Uint8Array;
  vertex_data: UnityVertexData;
  compressed_mesh: UnityCompressedMesh;
  local_aabb: UnityAABB;
  mesh_usage_flags: number;
  baked_convex_collision_mesh: Uint8Array;
  baked_triangle_collision_mesh: Uint8Array;
  streaming_info: UnityStreamingInfo;
}
export class UnityMeshFilter {
  private constructor();
  free(): void;
  static create(version: UnityVersion, data: Uint8Array): UnityMeshFilter;
  game_object: UnityPPtr;
  mesh: UnityPPtr;
}
export class UnityMeshRenderer {
  private constructor();
  free(): void;
  static create(version: UnityVersion, data: Uint8Array): UnityMeshRenderer;
  game_object: UnityPPtr;
  enabled: number;
  cast_shadows: number;
  receive_shadows: number;
  dynamic_occludee: number;
  motion_vectors: number;
  light_probe_usage: number;
  reflection_probe_usage: number;
  ray_tracing_mode: number;
  rendering_layer_mask: number;
  renderer_priority: number;
  lightmap_index: number;
  lightmap_index_dynamic: number;
  lightmap_tiling_offset: UnityVec4;
  lightmap_tiling_offset_dynamic: UnityVec4;
  materials: UnityPPtr[];
  static_batch_info: UnityStaticBatchInfo;
  static_batch_root: UnityPPtr;
  probe_anchor: UnityPPtr;
  light_probe_volume_override: UnityPPtr;
  sorting_layer_id: number;
  sorting_layer: number;
  sorting_order: number;
  additional_vertex_streams: UnityPPtr;
}
export class UnityPPtr {
  private constructor();
  free(): void;
  file_index: number;
  path_id: bigint;
}
export class UnityQuaternion {
  private constructor();
  free(): void;
  x: number;
  y: number;
  z: number;
  w: number;
}
export class UnityScriptMapper {
  private constructor();
  free(): void;
  get_shader_names(): string[];
  get_shader_pointers(): UnityPPtr[];
  static create(version: UnityVersion, data: Uint8Array): UnityScriptMapper;
}
export class UnityShader {
  private constructor();
  free(): void;
  static create(_version: UnityVersion, data: Uint8Array): UnityShader;
  name: string;
}
export class UnityStaticBatchInfo {
  private constructor();
  free(): void;
  first_submesh: number;
  submesh_count: number;
}
export class UnityStreamingInfo {
  private constructor();
  free(): void;
  offset: bigint;
  size: number;
  path: string;
}
export class UnitySubMesh {
  private constructor();
  free(): void;
  first_byte: number;
  index_count: number;
  topology: number;
  base_vertex: number;
  first_vertex: number;
  vertex_count: number;
  local_aabb: UnityAABB;
}
export class UnityTexEnv {
  private constructor();
  free(): void;
  texture: UnityPPtr;
  scale: UnityVec2;
  offset: UnityVec2;
}
export class UnityTexture2D {
  private constructor();
  free(): void;
  static create(version: UnityVersion, data: Uint8Array): UnityTexture2D;
  name: string;
  forced_fallback_format: number;
  downscale_fallback: number;
  width: number;
  height: number;
  complete_image_size: number;
  texture_format: UnityTextureFormat;
  mip_count: number;
  is_readable: number;
  ignore_master_texture_limit: number;
  is_preprocessed: number;
  streaming_mipmaps: number;
  streaming_mipmaps_priority: number;
  image_count: number;
  texture_dimension: number;
  texture_settings: UnityGLTextureSettings;
  lightmap_format: number;
  color_space: UnityTextureColorSpace;
  data: Uint8Array;
  streaming_info: UnityStreamingInfo;
}
export class UnityTransform {
  private constructor();
  free(): void;
  static create(version: UnityVersion, data: Uint8Array): UnityTransform;
  game_object: UnityPPtr;
  local_rotation: UnityQuaternion;
  local_position: UnityVec3;
  local_scale: UnityVec3;
  children: UnityPPtr[];
  parent: UnityPPtr;
}
export class UnityVec2 {
  private constructor();
  free(): void;
  x: number;
  y: number;
}
export class UnityVec3 {
  private constructor();
  free(): void;
  x: number;
  y: number;
  z: number;
}
export class UnityVec4 {
  private constructor();
  free(): void;
  x: number;
  y: number;
  z: number;
  w: number;
}
export class UnityVertexData {
  private constructor();
  free(): void;
  static create(version: UnityVersion, data: Uint8Array): UnityVertexData;
  vertex_count: number;
  channels: UnityChannelInfo[];
  data: Uint8Array;
}
export class VertexStreamInfo {
  private constructor();
  free(): void;
  channel_mask: number;
  offset: number;
  stride: number;
  divider_op: number;
  frequency: number;
}
export class WowAABBox {
  private constructor();
  free(): void;
  min: WowVec3;
  max: WowVec3;
}
export class WowAdt {
  private constructor();
  free(): void;
  get_doodads(lod_level: number): WowDoodad[];
  static get_vbo_info(): WowAdtVBOInfo;
  get_wmo_defs(lod_level: number): WowAdtWmoDefinition[];
  append_obj_adt(data: Uint8Array): void;
  append_tex_adt(data: Uint8Array): void;
  get_render_result(adt_has_big_alpha: boolean, adt_has_height_texturing: boolean): WowAdtRenderResult;
  append_lod_obj_adt(data: Uint8Array): void;
  get_model_file_ids(lod_level: number): Uint32Array;
  get_texture_file_ids(): Uint32Array;
  take_chunk_liquid_data(chunk_index: number): WowAdtLiquidLayer[] | undefined;
  static new(data: Uint8Array): WowAdt;
}
export class WowAdtChunkDescriptor {
  private constructor();
  free(): void;
  texture_layers: Uint32Array;
  get alpha_texture(): Uint8Array | undefined;
  set alpha_texture(value: Uint8Array | null | undefined);
  get shadow_texture(): Uint8Array | undefined;
  set shadow_texture(value: Uint8Array | null | undefined);
  index_offset: number;
  index_count: number;
}
export class WowAdtChunkTextureLayer {
  private constructor();
  free(): void;
  get_settings(): WowAdtChunkTextureLayerSettings;
  texture_index: number;
  settings: number;
  offset_in_mcal: number;
  effect_id: number;
}
export class WowAdtChunkTextureLayerSettings {
  private constructor();
  free(): void;
  use_cube_map_reflection: boolean;
  alpha_map_compressed: boolean;
  use_alpha_map: boolean;
  overbright: boolean;
  animation_enabled: boolean;
  animation_speed: number;
  animation_rotation: number;
}
export class WowAdtLiquidLayer {
  private constructor();
  free(): void;
  take_indices(): Uint16Array;
  take_vertices(): Float32Array;
  get_liquid_type(): number;
  get_liquid_object_id(): number;
  extents: WowAABBox;
}
export class WowAdtRenderResult {
  private constructor();
  free(): void;
  take_index_buffer(): Uint16Array;
  take_vertex_buffer(): Float32Array;
  get vertex_buffer(): Float32Array | undefined;
  set vertex_buffer(value: Float32Array | null | undefined);
  get index_buffer(): Uint16Array | undefined;
  set index_buffer(value: Uint16Array | null | undefined);
  chunks: WowAdtChunkDescriptor[];
  extents: WowAABBox;
}
export class WowAdtVBOInfo {
  private constructor();
  free(): void;
  stride: number;
  vertex_offset: number;
  normal_offset: number;
  color_offset: number;
  lighting_offset: number;
}
export class WowAdtWmoDefinition {
  private constructor();
  free(): void;
  name_id: number;
  unique_id: number;
  position: WowVec3;
  rotation: WowVec3;
  extents: WowAABBox;
  flags: number;
  doodad_set: number;
  name_set: number;
  scale: number;
}
export class WowAreaInfo {
  private constructor();
  free(): void;
  is_all_water(): boolean;
  is_loaded(): boolean;
  flags: number;
  async_id: number;
}
export class WowBgra {
  private constructor();
  free(): void;
  b: number;
  g: number;
  r: number;
  a: number;
}
export class WowBlp {
  private constructor();
  free(): void;
  get_mip_data(mip_level: number): Uint8Array;
  get_num_mips(): number;
  get_texture_data(start: number, size: number): Uint8Array;
  static new(data: Uint8Array): WowBlp;
  header: BlpHeader;
}
export class WowBlpMipMetadata {
  private constructor();
  free(): void;
  offset: number;
  size: number;
}
export class WowDatabase {
  private constructor();
  free(): void;
  get_liquid_type(liquid_type: number): WowLiquidResult | undefined;
  get_all_skyboxes(map_id: number): WowSkyboxMetadata[];
  get_lighting_data(map_id: number, x: number, y: number, z: number, time: number): WowLightResult;
  static new(lights_db: Uint8Array, light_data_db: Uint8Array, light_params_db: Uint8Array, liquid_types_db: Uint8Array, light_skybox_db: Uint8Array, zone_lights_db: Uint8Array, zone_light_points_db: Uint8Array): WowDatabase;
}
export class WowDoodad {
  private constructor();
  free(): void;
  name_id: number;
  unique_id: number;
  position: WowVec3;
  rotation: WowVec3;
  scale: number;
  flags: number;
}
export class WowDoodadDef {
  private constructor();
  free(): void;
  name_index: number;
  flags: number;
  position: WowVec3;
  orientation: WowQuat;
  scale: number;
  color: WowBgra;
}
export class WowGlobalWmoDefinition {
  private constructor();
  free(): void;
  name_id: number;
  unique_id: number;
  position: WowVec3;
  rotation: WowVec3;
  extents: WowAABBox;
  flags: number;
  doodad_set: number;
  name_set: number;
}
export class WowLightParamsRecord {
  private constructor();
  free(): void;
  id: number;
  highlight_sky: boolean;
  skybox_id: number;
  glow: number;
  water_shallow_alpha: number;
  water_deep_alpha: number;
  ocean_shallow_alpha: number;
  ocean_deep_alpha: number;
  flags: number;
  unk: number;
}
export class WowLightRecord {
  private constructor();
  free(): void;
  coords: WowVec3;
  falloff_start: number;
  falloff_end: number;
  map_id: number;
}
export class WowLightResult {
  private constructor();
  free(): void;
  get_skyboxes(): WowSkyboxMetadata[];
  glow: number;
  water_shallow_alpha: number;
  water_deep_alpha: number;
  ocean_shallow_alpha: number;
  ocean_deep_alpha: number;
  highlight_sky: boolean;
  direct_color: WowVec3;
  ambient_color: WowVec3;
  sky_top_color: WowVec3;
  sky_middle_color: WowVec3;
  sky_band1_color: WowVec3;
  sky_band2_color: WowVec3;
  sky_smog_color: WowVec3;
  sky_fog_color: WowVec3;
  sun_color: WowVec3;
  cloud_sun_color: WowVec3;
  cloud_emissive_color: WowVec3;
  cloud_layer1_ambient_color: WowVec3;
  cloud_layer2_ambient_color: WowVec3;
  ocean_close_color: WowVec3;
  ocean_far_color: WowVec3;
  river_close_color: WowVec3;
  river_far_color: WowVec3;
  shadow_opacity: WowVec3;
  fog_end: number;
  fog_scaler: number;
}
export class WowLiquidResult {
  private constructor();
  free(): void;
  flags: number;
  name: string;
  tex0: string;
  tex1: string;
  tex2: string;
  tex3: string;
  tex4: string;
  tex5: string;
}
export class WowM2 {
  private constructor();
  free(): void;
  get_txac_value(index: number): number | undefined;
  get_bounding_box(): WowAABBox;
  take_bone_lookup(): Uint16Array;
  take_vertex_data(): Uint8Array;
  static get_vertex_stride(): number;
  get_bounding_radius(): number;
  take_texture_lookup(): Uint16Array;
  take_legacy_textures(): WowM2LegacyTexture[];
  take_animation_manager(): WowM2AnimationManager;
  take_particle_emitters(): WowM2ParticleEmitter[];
  take_texture_transform_lookup(): Uint16Array;
  take_texture_transparency_lookup(): Uint16Array;
  static new(data: Uint8Array): WowM2;
  texture_ids: Uint32Array;
  flags: number;
  skin_ids: Uint32Array;
  name: string;
  materials: WowM2Material[];
}
export class WowM2AnimationManager {
  private constructor();
  free(): void;
  update_bones(bone_translations: Float32Array, bone_rotations: Float32Array, bone_scalings: Float32Array): void;
  get_num_bones(): number;
  update_lights(ambient_light_colors: Float32Array, diffuse_light_colors: Float32Array, light_attenuation_starts: Float32Array, light_attenuation_ends: Float32Array, light_visibilities: Uint8Array): void;
  get_bone_flags(): WowM2BoneFlags[];
  get_num_colors(): number;
  get_num_lights(): number;
  get_bone_pivots(): WowVec3[];
  get_light_bones(): Int16Array;
  set_sequence_id(id: number): void;
  update_textures(transparencies: Float32Array, texture_translations: Float32Array, texture_rotations: Float32Array, texture_scalings: Float32Array): void;
  get_bone_parents(): Int16Array;
  get_sequence_ids(): Uint16Array;
  get_light_positions(): Float32Array;
  update_vertex_colors(colors: Float32Array): void;
  get_num_texture_weights(): number;
  get_num_transformations(): number;
  update(delta_time: number): void;
}
export class WowM2BoneFlags {
  private constructor();
  free(): void;
  static new(x: number): WowM2BoneFlags;
  ignore_parent_translate: boolean;
  ignore_parent_scale: boolean;
  ignore_parent_rotation: boolean;
  spherical_billboard: boolean;
  cylindrical_billboard_lock_x: boolean;
  cylindrical_billboard_lock_y: boolean;
  cylindrical_billboard_lock_z: boolean;
}
export class WowM2LegacyTexture {
  private constructor();
  free(): void;
  filename: string;
  flags: number;
}
export class WowM2Material {
  private constructor();
  free(): void;
  flags: number;
  blending_mode: WowM2BlendingMode;
}
export class WowM2MaterialFlags {
  private constructor();
  free(): void;
  static new(x: number): WowM2MaterialFlags;
  unlit: boolean;
  unfogged: boolean;
  two_sided: boolean;
  depth_tested: boolean;
  depth_write: boolean;
}
export class WowM2ParticleEmitter {
  private constructor();
  free(): void;
  fill_texture(texture: Float32Array): void;
  num_particles(): number;
  get_texture_ids(): Uint16Array;
  static get_texels_per_particle(): number;
  update(dt_ms: number, animation_manager: WowM2AnimationManager, bone_transform_slice: Float32Array, bone_post_billboard_transform_slice: Float32Array): void;
  max_particles: number;
  params: WowM2ParticleEmitterParams;
  tex_scale_x: number;
  tex_scale_y: number;
  alpha_test: number;
  blend_mode: WowM2BlendingMode;
  frag_shader_type: WowM2ParticleShaderType;
  bone: number;
}
export class WowM2ParticleEmitterParams {
  private constructor();
  free(): void;
  enabled: boolean;
  emission_speed: number;
  speed_variation: number;
  vertical_range: number;
  horizontal_range: number;
  lifespan: number;
  emission_rate: number;
  emission_area_length: number;
  emission_area_width: number;
  z_source: number;
}
export class WowMapFileDataIDs {
  private constructor();
  free(): void;
  root_adt: number;
  obj0_adt: number;
  obj1_adt: number;
  tex0_adt: number;
  lod_adt: number;
  map_texture: number;
  map_texture_n: number;
  minimap_texture: number;
}
export class WowModelBatch {
  private constructor();
  free(): void;
  get_pixel_shader(): WowPixelShader;
  get_vertex_shader(): WowVertexShader;
  flags: number;
  priority_plane: number;
  shader_id: number;
  skin_submesh_index: number;
  geoset_index: number;
  color_index: number;
  material_index: number;
  material_layer: number;
  texture_count: number;
  texture_combo_index: number;
  texture_coord_combo_index: number;
  texture_weight_combo_index: number;
  texture_transform_combo_index: number;
}
export class WowMphd {
  private constructor();
  free(): void;
  flags: number;
  lgt_file_data_id: number;
  occ_file_data_id: number;
  fogs_file_data_id: number;
  mpv_file_data_id: number;
  tex_file_data_id: number;
  wdl_file_data_id: number;
  pd4_file_data_id: number;
}
export class WowPlane {
  private constructor();
  free(): void;
  normal: WowVec3;
  distance: number;
}
export class WowQuat {
  private constructor();
  free(): void;
  x: number;
  y: number;
  z: number;
  w: number;
}
export class WowQuat16 {
  private constructor();
  free(): void;
  x: number;
  y: number;
  z: number;
  w: number;
}
export class WowRgba {
  private constructor();
  free(): void;
  r: number;
  g: number;
  b: number;
  a: number;
}
/**
 *
 * * For more information about sheepfiles, check out `src/WorldOfWarcraft/util.ts`
 * * and https://github.com/wgreenberg/polymorph.
 *
 */
export class WowSheepfileEntry {
  private constructor();
  free(): void;
  file_id: number;
  datafile_name: string;
  start_bytes: number;
  size_bytes: number;
}
export class WowSheepfileManager {
  private constructor();
  free(): void;
  get_file_id(file_id: number): WowSheepfileEntry | undefined;
  get_file_name(file_name: string): WowSheepfileEntry | undefined;
  static new(data: Uint8Array): WowSheepfileManager;
}
export class WowSkin {
  private constructor();
  free(): void;
  take_indices(): Uint16Array;
  static new(data: Uint8Array): WowSkin;
  submeshes: WowSkinSubmesh[];
  batches: WowModelBatch[];
}
export class WowSkinSubmesh {
  private constructor();
  free(): void;
  get_index_start(): number;
  skin_submesh_id: number;
  level: number;
  vertex_start: number;
  vertex_count: number;
  index_start: number;
  index_count: number;
  bone_count: number;
  bone_combo_index: number;
  bone_influences: number;
  center_bone_index: number;
  center_position: WowVec3;
  sort_center_position: WowVec3;
  sort_radius: number;
}
export class WowSkyboxMetadata {
  private constructor();
  free(): void;
  name: string;
  flags: number;
  weight: number;
}
export class WowVec2 {
  private constructor();
  free(): void;
  x: number;
  y: number;
}
export class WowVec3 {
  private constructor();
  free(): void;
  x: number;
  y: number;
  z: number;
}
export class WowVec4 {
  private constructor();
  free(): void;
  x: number;
  y: number;
  z: number;
  w: number;
}
export class WowWdt {
  private constructor();
  free(): void;
  adt_has_mccv(): boolean;
  get_all_map_data(): WowMapFileDataIDs[];
  adt_has_big_alpha(): boolean;
  get_loaded_map_data(): WowMapFileDataIDs[];
  wdt_uses_global_map_obj(): boolean;
  adt_has_height_texturing(): boolean;
  static new(data: Uint8Array): WowWdt;
  header: WowMphd;
  get global_wmo(): WowGlobalWmoDefinition | undefined;
  set global_wmo(value: WowGlobalWmoDefinition | null | undefined);
}
export class WowWmo {
  private constructor();
  free(): void;
  append_group(file_id: number, data: Uint8Array): void;
  take_indices(): Uint16Array;
  get_group_text(index: number): string | undefined;
  get_doodad_defs(): WowDoodadDef[];
  get_doodad_refs(group_id: number): Uint16Array;
  take_liquid_data(group_id: number): WowWmoLiquidResult[];
  take_vertex_data(): Uint8Array;
  get_ambient_color(doodad_set_id: number): Float32Array;
  get_group_batches(group_id: number): WowWmoMaterialBatch[];
  find_visible_groups(group_id: number, point_slice: Float32Array, frustum: ConvexHull, exterior_frustums_js: Array<any>): Uint32Array;
  get_doodad_set_refs(doodad_set_id: number): Uint32Array;
  dbg_get_portal_verts(group_id: number): Float32Array;
  get_group_descriptor(group_id: number): WowWmoGroupDescriptor;
  get_group_ambient_color(group_id: number, doodad_set_id: number): Float32Array;
  group_in_modelspace_frustum(group_id: number, frustum: ConvexHull): boolean;
  find_group_for_modelspace_point(point_slice: Float32Array): number | undefined;
  get_vertex_color_for_modelspace_point(group_id: number, point_slice: Float32Array): Float32Array | undefined;
  static new(data: Uint8Array): WowWmo;
  header: WowWmoHeader;
  textures: WowWmoMaterial[];
  group_infos: WowWmoGroupInfo[];
  group_file_ids: Uint32Array;
  doodad_defs: WowDoodadDef[];
  doodad_file_ids: Uint32Array;
  fogs: WowWmoFog[];
  get skybox_file_id(): number | undefined;
  set skybox_file_id(value: number | null | undefined);
  get skybox_name(): string | undefined;
  set skybox_name(value: string | null | undefined);
}
export class WowWmoFog {
  private constructor();
  free(): void;
  flags: number;
  position: WowVec3;
  smaller_radius: number;
  larger_radius: number;
  fog_end: number;
  fog_start_scalar: number;
  fog_color: WowRgba;
  uw_fog_end: number;
  uw_fog_start_scalar: number;
  uw_fog_color: WowBgra;
}
export class WowWmoGroupDescriptor {
  private constructor();
  free(): void;
  group_id: number;
  interior: boolean;
  exterior: boolean;
  antiportal: boolean;
  always_draw: boolean;
  exterior_lit: boolean;
  show_skybox: boolean;
  get vertex_buffer_offset(): number | undefined;
  set vertex_buffer_offset(value: number | null | undefined);
  get index_buffer_offset(): number | undefined;
  set index_buffer_offset(value: number | null | undefined);
  num_vertices: number;
  num_uv_bufs: number;
  num_color_bufs: number;
}
export class WowWmoGroupFlags {
  private constructor();
  free(): void;
  has_bsp_tree: boolean;
  has_light_map: boolean;
  has_vertex_colors: boolean;
  exterior: boolean;
  exterior_lit: boolean;
  show_exterior_sky: boolean;
  has_lights: boolean;
  has_doodads: boolean;
  has_water: boolean;
  interior: boolean;
  water_is_ocean: boolean;
  antiportal: boolean;
  show_skybox: boolean;
  always_draw: boolean;
  unreachable: boolean;
  unk_skip_membership_check: boolean;
}
export class WowWmoGroupInfo {
  private constructor();
  free(): void;
  flags: number;
  bounding_box: WowAABBox;
  name_offset: number;
}
export class WowWmoHeader {
  private constructor();
  free(): void;
  get_flags(): WowWmoHeaderFlags;
  num_textures: number;
  num_groups: number;
  num_portals: number;
  num_lights: number;
  num_doodad_names: number;
  num_doodad_defs: number;
  num_doodad_sets: number;
  ambient_color: WowBgra;
  wmo_id: number;
  bounding_box: WowAABBox;
  flags: number;
  num_lod: number;
}
export class WowWmoHeaderFlags {
  private constructor();
  free(): void;
  attenuate_vertices_based_on_distance_to_portal: boolean;
  skip_base_color: boolean;
  use_liquid_type_dbc_id: boolean;
  lighten_interiors: boolean;
  lod: boolean;
  default_max_lod: boolean;
}
export class WowWmoLiquidResult {
  private constructor();
  free(): void;
  take_indices(): Uint16Array;
  take_vertices(): Float32Array;
  material_id: number;
  extents: WowAABBox;
  liquid_type: number;
}
export class WowWmoMaterial {
  private constructor();
  free(): void;
  get_pixel_shader(): WowWmoMaterialPixelShader;
  get_vertex_shader(): WowWmoMaterialVertexShader;
  flags: number;
  shader_index: number;
  blend_mode: number;
  texture_1: number;
  sidn_color: WowBgra;
  frame_sidn_color: WowBgra;
  texture_2: number;
  diff_color: WowBgra;
  ground_type: number;
  texture_3: number;
  color_2: WowRgba;
  flags_2: number;
}
export class WowWmoMaterialBatch {
  private constructor();
  free(): void;
  material_id_large: number;
  start_index: number;
  index_count: number;
  first_vertex: number;
  last_vertex: number;
  use_material_id_large: number;
  material_id: number;
}
export class WowWmoMaterialFlags {
  private constructor();
  free(): void;
  static new(x: number): WowWmoMaterialFlags;
  unlit: boolean;
  unfogged: boolean;
  unculled: boolean;
  exterior_light: boolean;
  sidn: boolean;
  window: boolean;
  clamp_s: boolean;
  clamp_t: boolean;
}

export type InitInput = RequestInfo | URL | Response | BufferSource | WebAssembly.Module;

export interface InitOutput {
  readonly memory: WebAssembly.Memory;
  readonly __wbg_get_wowaabbox_max: (a: number) => number;
  readonly __wbg_get_wowaabbox_min: (a: number) => number;
  readonly __wbg_get_wowbgra_a: (a: number) => number;
  readonly __wbg_get_wowbgra_b: (a: number) => number;
  readonly __wbg_get_wowbgra_g: (a: number) => number;
  readonly __wbg_get_wowbgra_r: (a: number) => number;
  readonly __wbg_get_wowplane_distance: (a: number) => number;
  readonly __wbg_get_wowquat16_w: (a: number) => number;
  readonly __wbg_get_wowquat16_x: (a: number) => number;
  readonly __wbg_get_wowquat16_y: (a: number) => number;
  readonly __wbg_get_wowquat16_z: (a: number) => number;
  readonly __wbg_get_wowquat_x: (a: number) => number;
  readonly __wbg_get_wowquat_y: (a: number) => number;
  readonly __wbg_get_wowquat_z: (a: number) => number;
  readonly __wbg_set_wowaabbox_max: (a: number, b: number) => void;
  readonly __wbg_set_wowaabbox_min: (a: number, b: number) => void;
  readonly __wbg_set_wowbgra_a: (a: number, b: number) => void;
  readonly __wbg_set_wowbgra_b: (a: number, b: number) => void;
  readonly __wbg_set_wowbgra_g: (a: number, b: number) => void;
  readonly __wbg_set_wowbgra_r: (a: number, b: number) => void;
  readonly __wbg_set_wowplane_distance: (a: number, b: number) => void;
  readonly __wbg_set_wowquat16_w: (a: number, b: number) => void;
  readonly __wbg_set_wowquat16_x: (a: number, b: number) => void;
  readonly __wbg_set_wowquat16_y: (a: number, b: number) => void;
  readonly __wbg_set_wowquat16_z: (a: number, b: number) => void;
  readonly __wbg_set_wowquat_x: (a: number, b: number) => void;
  readonly __wbg_set_wowquat_y: (a: number, b: number) => void;
  readonly __wbg_set_wowquat_z: (a: number, b: number) => void;
  readonly __wbg_wowaabbox_free: (a: number, b: number) => void;
  readonly __wbg_wowbgra_free: (a: number, b: number) => void;
  readonly __wbg_wowplane_free: (a: number, b: number) => void;
  readonly __wbg_wowquat16_free: (a: number, b: number) => void;
  readonly __wbg_wowquat_free: (a: number, b: number) => void;
  readonly __wbg_wowrgba_free: (a: number, b: number) => void;
  readonly __wbg_wowvec2_free: (a: number, b: number) => void;
  readonly __wbg_wowvec3_free: (a: number, b: number) => void;
  readonly __wbg_wowvec4_free: (a: number, b: number) => void;
  readonly __wbg_get_wowrgba_a: (a: number) => number;
  readonly __wbg_get_wowrgba_b: (a: number) => number;
  readonly __wbg_get_wowrgba_g: (a: number) => number;
  readonly __wbg_get_wowrgba_r: (a: number) => number;
  readonly __wbg_set_wowquat_w: (a: number, b: number) => void;
  readonly __wbg_set_wowvec2_x: (a: number, b: number) => void;
  readonly __wbg_set_wowvec2_y: (a: number, b: number) => void;
  readonly __wbg_set_wowvec3_x: (a: number, b: number) => void;
  readonly __wbg_set_wowvec3_y: (a: number, b: number) => void;
  readonly __wbg_set_wowvec3_z: (a: number, b: number) => void;
  readonly __wbg_set_wowvec4_w: (a: number, b: number) => void;
  readonly __wbg_set_wowvec4_x: (a: number, b: number) => void;
  readonly __wbg_set_wowvec4_y: (a: number, b: number) => void;
  readonly __wbg_set_wowvec4_z: (a: number, b: number) => void;
  readonly __wbg_set_wowplane_normal: (a: number, b: number) => void;
  readonly __wbg_get_wowplane_normal: (a: number) => number;
  readonly __wbg_get_wowquat_w: (a: number) => number;
  readonly __wbg_get_wowvec2_x: (a: number) => number;
  readonly __wbg_get_wowvec2_y: (a: number) => number;
  readonly __wbg_get_wowvec3_x: (a: number) => number;
  readonly __wbg_get_wowvec3_y: (a: number) => number;
  readonly __wbg_get_wowvec3_z: (a: number) => number;
  readonly __wbg_get_wowvec4_w: (a: number) => number;
  readonly __wbg_get_wowvec4_x: (a: number) => number;
  readonly __wbg_get_wowvec4_y: (a: number) => number;
  readonly __wbg_get_wowvec4_z: (a: number) => number;
  readonly __wbg_set_wowrgba_a: (a: number, b: number) => void;
  readonly __wbg_set_wowrgba_b: (a: number, b: number) => void;
  readonly __wbg_set_wowrgba_g: (a: number, b: number) => void;
  readonly __wbg_set_wowrgba_r: (a: number, b: number) => void;
  readonly __wbg_get_unityaabb_center: (a: number) => number;
  readonly __wbg_get_unityaabb_extent: (a: number) => number;
  readonly __wbg_get_unityassetfileobject_byte_size: (a: number) => number;
  readonly __wbg_get_unityassetfileobject_byte_start: (a: number) => bigint;
  readonly __wbg_get_unityassetfileobject_class_id: (a: number) => number;
  readonly __wbg_get_unityassetfileobject_file_id: (a: number) => bigint;
  readonly __wbg_get_unitycolorrgba_a: (a: number) => number;
  readonly __wbg_get_unitycolorrgba_b: (a: number) => number;
  readonly __wbg_get_unitycolorrgba_g: (a: number) => number;
  readonly __wbg_get_unitycolorrgba_r: (a: number) => number;
  readonly __wbg_get_unitymat4_e0: (a: number) => number;
  readonly __wbg_get_unitymat4_e1: (a: number) => number;
  readonly __wbg_get_unitymat4_e2: (a: number) => number;
  readonly __wbg_get_unitymat4_e3: (a: number) => number;
  readonly __wbg_set_unityaabb_center: (a: number, b: number) => void;
  readonly __wbg_set_unityaabb_extent: (a: number, b: number) => void;
  readonly __wbg_set_unityassetfileobject_byte_size: (a: number, b: number) => void;
  readonly __wbg_set_unityassetfileobject_byte_start: (a: number, b: bigint) => void;
  readonly __wbg_set_unityassetfileobject_class_id: (a: number, b: number) => void;
  readonly __wbg_set_unityassetfileobject_file_id: (a: number, b: bigint) => void;
  readonly __wbg_set_unitycolorrgba_a: (a: number, b: number) => void;
  readonly __wbg_set_unitycolorrgba_b: (a: number, b: number) => void;
  readonly __wbg_set_unitycolorrgba_g: (a: number, b: number) => void;
  readonly __wbg_set_unitycolorrgba_r: (a: number, b: number) => void;
  readonly __wbg_set_unitymat4_e0: (a: number, b: number) => void;
  readonly __wbg_set_unitymat4_e1: (a: number, b: number) => void;
  readonly __wbg_set_unitymat4_e2: (a: number, b: number) => void;
  readonly __wbg_set_unitymat4_e3: (a: number, b: number) => void;
  readonly __wbg_unityaabb_free: (a: number, b: number) => void;
  readonly __wbg_unityassetfile_free: (a: number, b: number) => void;
  readonly __wbg_unityassetfileobject_free: (a: number, b: number) => void;
  readonly __wbg_unitycolorrgba_free: (a: number, b: number) => void;
  readonly __wbg_unitymat4_free: (a: number, b: number) => void;
  readonly __wbg_unityquaternion_free: (a: number, b: number) => void;
  readonly __wbg_unityvec2_free: (a: number, b: number) => void;
  readonly __wbg_unityvec3_free: (a: number, b: number) => void;
  readonly __wbg_unityvec4_free: (a: number, b: number) => void;
  readonly pmtok_decode_texture: (a: number, b: number, c: number, d: number, e: number) => [number, number];
  readonly unityassetfile_append_metadata_chunk: (a: number, b: number, c: number) => [number, number];
  readonly unityassetfile_get_data_offset: (a: number) => bigint;
  readonly unityassetfile_get_external_path: (a: number, b: number) => [number, number];
  readonly unityassetfile_get_objects: (a: number) => [number, number];
  readonly unityassetfile_get_version_string: (a: number) => [number, number];
  readonly unityassetfile_initialize_with_header_chunk: (a: number, b: number) => [number, number, number];
  readonly __wbg_set_unityquaternion_w: (a: number, b: number) => void;
  readonly __wbg_set_unityquaternion_x: (a: number, b: number) => void;
  readonly __wbg_set_unityquaternion_y: (a: number, b: number) => void;
  readonly __wbg_set_unityquaternion_z: (a: number, b: number) => void;
  readonly __wbg_set_unityvec2_x: (a: number, b: number) => void;
  readonly __wbg_set_unityvec2_y: (a: number, b: number) => void;
  readonly __wbg_set_unityvec3_x: (a: number, b: number) => void;
  readonly __wbg_set_unityvec3_y: (a: number, b: number) => void;
  readonly __wbg_set_unityvec3_z: (a: number, b: number) => void;
  readonly __wbg_set_unityvec4_w: (a: number, b: number) => void;
  readonly __wbg_set_unityvec4_x: (a: number, b: number) => void;
  readonly __wbg_set_unityvec4_y: (a: number, b: number) => void;
  readonly __wbg_set_unityvec4_z: (a: number, b: number) => void;
  readonly __wbg_get_unityquaternion_w: (a: number) => number;
  readonly __wbg_get_unityquaternion_x: (a: number) => number;
  readonly __wbg_get_unityquaternion_y: (a: number) => number;
  readonly __wbg_get_unityquaternion_z: (a: number) => number;
  readonly __wbg_get_unityvec2_x: (a: number) => number;
  readonly __wbg_get_unityvec2_y: (a: number) => number;
  readonly __wbg_get_unityvec3_x: (a: number) => number;
  readonly __wbg_get_unityvec3_y: (a: number) => number;
  readonly __wbg_get_unityvec3_z: (a: number) => number;
  readonly __wbg_get_unityvec4_w: (a: number) => number;
  readonly __wbg_get_unityvec4_x: (a: number) => number;
  readonly __wbg_get_unityvec4_y: (a: number) => number;
  readonly __wbg_get_unityvec4_z: (a: number) => number;
  readonly __wbg_get_halobitmap__alpha_bias: (a: number) => number;
  readonly __wbg_get_halobitmap__blur_filter_size: (a: number) => number;
  readonly __wbg_get_halobitmap__bump_height: (a: number) => number;
  readonly __wbg_get_halobitmap__color_plate_height: (a: number) => number;
  readonly __wbg_get_halobitmap__color_plate_width: (a: number) => number;
  readonly __wbg_get_halobitmap__detail_fade_factor: (a: number) => number;
  readonly __wbg_get_halobitmap__sharpen_amount: (a: number) => number;
  readonly __wbg_get_halobitmap_bitmap_type: (a: number) => number;
  readonly __wbg_get_halobitmap_encoding_format: (a: number) => number;
  readonly __wbg_get_halobitmap_flags: (a: number) => number;
  readonly __wbg_get_halobitmap_mipmap_count: (a: number) => number;
  readonly __wbg_get_halobitmap_sprite_spacing: (a: number) => number;
  readonly __wbg_get_halobitmap_sprite_usage: (a: number) => number;
  readonly __wbg_get_halobitmap_usage: (a: number) => number;
  readonly __wbg_get_halobitmapmetadata_bitmap_class: (a: number) => number;
  readonly __wbg_get_halobitmapmetadata_bitmap_tag_id: (a: number) => number;
  readonly __wbg_get_halobitmapmetadata_bitmap_type: (a: number) => number;
  readonly __wbg_get_halobitmapmetadata_depth: (a: number) => number;
  readonly __wbg_get_halobitmapmetadata_flags: (a: number) => number;
  readonly __wbg_get_halobitmapmetadata_format: (a: number) => number;
  readonly __wbg_get_halobitmapmetadata_height: (a: number) => number;
  readonly __wbg_get_halobitmapmetadata_mipmap_count: (a: number) => number;
  readonly __wbg_get_halobitmapmetadata_pixel_data_offset: (a: number) => number;
  readonly __wbg_get_halobitmapmetadata_pixel_data_size: (a: number) => number;
  readonly __wbg_get_halobitmapmetadata_pointer: (a: number) => number;
  readonly __wbg_get_halobitmapmetadata_registration_point: (a: number) => number;
  readonly __wbg_get_halobitmapmetadata_width: (a: number) => number;
  readonly __wbg_get_halobsp_default_ambient_color: (a: number) => number;
  readonly __wbg_get_halobsp_default_distant_light0_color: (a: number) => number;
  readonly __wbg_get_halobsp_default_distant_light0_direction: (a: number) => number;
  readonly __wbg_get_halobsp_default_distant_light1_color: (a: number) => number;
  readonly __wbg_get_halobsp_default_distant_light1_direction: (a: number) => number;
  readonly __wbg_get_halobsp_default_reflection_tint: (a: number) => number;
  readonly __wbg_get_halobsp_default_shadow_color: (a: number) => number;
  readonly __wbg_get_halobsp_default_shadow_vector: (a: number) => number;
  readonly __wbg_get_halobsp_lightmaps_bitmap: (a: number) => number;
  readonly __wbg_get_halolightmap_bitmap_index: (a: number) => number;
  readonly __wbg_get_halomaterial_ambient_color: (a: number) => number;
  readonly __wbg_get_halomaterial_centroid: (a: number) => number;
  readonly __wbg_get_halomaterial_distant_light0_color: (a: number) => number;
  readonly __wbg_get_halomaterial_distant_light0_direction: (a: number) => number;
  readonly __wbg_get_halomaterial_distant_light1_color: (a: number) => number;
  readonly __wbg_get_halomaterial_distant_light1_direction: (a: number) => number;
  readonly __wbg_get_halomaterial_distant_light_count: (a: number) => number;
  readonly __wbg_get_halomaterial_flags: (a: number) => number;
  readonly __wbg_get_halomaterial_plane: (a: number) => number;
  readonly __wbg_get_halomaterial_reflection_tint: (a: number) => number;
  readonly __wbg_get_halomaterial_rendered_vertices_type: (a: number) => number;
  readonly __wbg_get_halomaterial_shader_permutation: (a: number) => number;
  readonly __wbg_get_halomaterial_shadow_color: (a: number) => number;
  readonly __wbg_get_halomaterial_shadow_vector: (a: number) => number;
  readonly __wbg_get_halomaterial_surface_count: (a: number) => number;
  readonly __wbg_get_halomaterial_surfaces: (a: number) => number;
  readonly __wbg_get_halomodelpart_centroid: (a: number) => number;
  readonly __wbg_get_halomodelpart_vert_offset: (a: number) => number;
  readonly __wbg_get_haloscenery_bounding_offset: (a: number) => number;
  readonly __wbg_get_haloscenery_bounding_radius: (a: number) => number;
  readonly __wbg_get_haloscenery_flags: (a: number) => number;
  readonly __wbg_get_haloscenery_modifier_shader: (a: number) => number;
  readonly __wbg_get_haloscenery_origin_offset: (a: number) => number;
  readonly __wbg_get_halosceneryinstance_not_placed: (a: number) => number;
  readonly __wbg_get_halosceneryinstance_position: (a: number) => number;
  readonly __wbg_get_halosceneryinstance_rotation: (a: number) => number;
  readonly __wbg_get_haloshaderenvironment_brightness: (a: number) => number;
  readonly __wbg_get_haloshaderenvironment_bump_map: (a: number) => number;
  readonly __wbg_get_haloshaderenvironment_bump_map_scale: (a: number) => number;
  readonly __wbg_get_haloshaderenvironment_detail_bitmap_function: (a: number) => number;
  readonly __wbg_get_haloshaderenvironment_diffuse_flags: (a: number) => number;
  readonly __wbg_get_haloshaderenvironment_flags: (a: number) => number;
  readonly __wbg_get_haloshaderenvironment_lens_flare_spacing: (a: number) => number;
  readonly __wbg_get_haloshaderenvironment_lightmap_brightness_scale: (a: number) => number;
  readonly __wbg_get_haloshaderenvironment_material_color: (a: number) => number;
  readonly __wbg_get_haloshaderenvironment_micro_detail_bitmap: (a: number) => number;
  readonly __wbg_get_haloshaderenvironment_micro_detail_bitmap_function: (a: number) => number;
  readonly __wbg_get_haloshaderenvironment_micro_detail_bitmap_scale: (a: number) => number;
  readonly __wbg_get_haloshaderenvironment_parallel_brightness: (a: number) => number;
  readonly __wbg_get_haloshaderenvironment_parallel_color: (a: number) => number;
  readonly __wbg_get_haloshaderenvironment_perpendicular_brightness: (a: number) => number;
  readonly __wbg_get_haloshaderenvironment_perpendicular_color: (a: number) => number;
  readonly __wbg_get_haloshaderenvironment_primary_detail_bitmap: (a: number) => number;
  readonly __wbg_get_haloshaderenvironment_primary_detail_bitmap_scale: (a: number) => number;
  readonly __wbg_get_haloshaderenvironment_radiosity_detail_level: (a: number) => number;
  readonly __wbg_get_haloshaderenvironment_radiosity_light_color: (a: number) => number;
  readonly __wbg_get_haloshaderenvironment_radiosity_light_power: (a: number) => number;
  readonly __wbg_get_haloshaderenvironment_radiosity_tint_color: (a: number) => number;
  readonly __wbg_get_haloshaderenvironment_reflection_cube_map: (a: number) => number;
  readonly __wbg_get_haloshaderenvironment_reflection_flags: (a: number) => number;
  readonly __wbg_get_haloshaderenvironment_reflection_type: (a: number) => number;
  readonly __wbg_get_haloshaderenvironment_secondary_detail_bitmap: (a: number) => number;
  readonly __wbg_get_haloshaderenvironment_secondary_detail_bitmap_scale: (a: number) => number;
  readonly __wbg_get_haloshaderenvironment_shader_environment_type: (a: number) => number;
  readonly __wbg_get_haloshaderenvironment_specular_flags: (a: number) => number;
  readonly __wbg_get_haloshadermodel_animation_color_lower_bound: (a: number) => number;
  readonly __wbg_get_haloshadermodel_animation_function: (a: number) => number;
  readonly __wbg_get_haloshadermodel_animation_period: (a: number) => number;
  readonly __wbg_get_haloshadermodel_detail_function: (a: number) => number;
  readonly __wbg_get_haloshadermodel_detail_map_scale: (a: number) => number;
  readonly __wbg_get_haloshadermodel_detail_map_v_scale: (a: number) => number;
  readonly __wbg_get_haloshadermodel_detail_mask: (a: number) => number;
  readonly __wbg_get_haloshadermodel_flags: (a: number) => number;
  readonly __wbg_get_haloshadermodel_map_u_scale: (a: number) => number;
  readonly __wbg_get_haloshadermodel_map_v_scale: (a: number) => number;
  readonly __wbg_get_haloshadermodel_parallel_tint_color: (a: number) => number;
  readonly __wbg_get_haloshadermodel_perpendicular_brightness: (a: number) => number;
  readonly __wbg_get_haloshadermodel_perpendicular_tint_color: (a: number) => number;
  readonly __wbg_get_haloshadermodel_radiosity_detail_level: (a: number) => number;
  readonly __wbg_get_haloshadermodel_radiosity_flags: (a: number) => number;
  readonly __wbg_get_haloshadermodel_radiosity_light_color: (a: number) => number;
  readonly __wbg_get_haloshadermodel_radiosity_tint_color: (a: number) => number;
  readonly __wbg_get_haloshadermodel_reflection_cutoff_distance: (a: number) => number;
  readonly __wbg_get_haloshadermodel_reflection_falloff_distance: (a: number) => number;
  readonly __wbg_get_haloshadermodel_rotation_animation_center: (a: number) => number;
  readonly __wbg_get_haloshadermodel_rotation_animation_function: (a: number) => number;
  readonly __wbg_get_haloshadermodel_rotation_animation_period: (a: number) => number;
  readonly __wbg_get_haloshadermodel_rotation_animation_source: (a: number) => number;
  readonly __wbg_get_haloshadermodel_translucency: (a: number) => number;
  readonly __wbg_get_haloshadermodel_u_animation_function: (a: number) => number;
  readonly __wbg_get_haloshadermodel_u_animation_source: (a: number) => number;
  readonly __wbg_get_haloshadermodel_v_animation_function: (a: number) => number;
  readonly __wbg_get_haloshadermodel_v_animation_phase: (a: number) => number;
  readonly __wbg_get_haloshadermodel_v_animation_scale: (a: number) => number;
  readonly __wbg_get_haloshadermodel_v_animation_source: (a: number) => number;
  readonly __wbg_get_haloshadertransparencychicago_first_map_type: (a: number) => number;
  readonly __wbg_get_haloshadertransparencychicago_flags: (a: number) => number;
  readonly __wbg_get_haloshadertransparencychicago_framebuffer_blend_function: (a: number) => number;
  readonly __wbg_get_haloshadertransparencychicago_framebuffer_fade_mode: (a: number) => number;
  readonly __wbg_get_haloshadertransparencychicago_framebuffer_fade_source: (a: number) => number;
  readonly __wbg_get_haloshadertransparencychicago_lens_flare_spacing: (a: number) => number;
  readonly __wbg_get_haloshadertransparencychicago_numeric_counter_limit: (a: number) => number;
  readonly __wbg_get_haloshadertransparencychicago_radiosity_detail_level: (a: number) => number;
  readonly __wbg_get_haloshadertransparencychicago_radiosity_flags: (a: number) => number;
  readonly __wbg_get_haloshadertransparencychicago_radiosity_light_color: (a: number) => number;
  readonly __wbg_get_haloshadertransparencychicago_radiosity_light_power: (a: number) => number;
  readonly __wbg_get_haloshadertransparencygeneric_first_map_type: (a: number) => number;
  readonly __wbg_get_haloshadertransparencygeneric_flags: (a: number) => number;
  readonly __wbg_get_haloshadertransparencygeneric_framebuffer_blend_function: (a: number) => number;
  readonly __wbg_get_haloshadertransparencygeneric_framebuffer_fade_mode: (a: number) => number;
  readonly __wbg_get_haloshadertransparencygeneric_framebuffer_fade_source: (a: number) => number;
  readonly __wbg_get_haloshadertransparencygeneric_lens_flare_spacing: (a: number) => number;
  readonly __wbg_get_haloshadertransparencygeneric_numeric_counter_limit: (a: number) => number;
  readonly __wbg_get_haloshadertransparencygeneric_radiosity_detail_level: (a: number) => number;
  readonly __wbg_get_haloshadertransparencygeneric_radiosity_flags: (a: number) => number;
  readonly __wbg_get_haloshadertransparencygeneric_radiosity_light_power: (a: number) => number;
  readonly __wbg_get_haloshadertransparencygeneric_radiosity_tint_color: (a: number) => number;
  readonly __wbg_get_haloshadertransparentchicagobitmap_alpha_function: (a: number) => number;
  readonly __wbg_get_haloshadertransparentchicagobitmap_color_function: (a: number) => number;
  readonly __wbg_get_haloshadertransparentchicagobitmap_flags: (a: number) => number;
  readonly __wbg_get_haloshadertransparentchicagobitmap_map_u_offset: (a: number) => number;
  readonly __wbg_get_haloshadertransparentchicagobitmap_map_u_scale: (a: number) => number;
  readonly __wbg_get_haloshadertransparentchicagobitmap_map_v_offset: (a: number) => number;
  readonly __wbg_get_haloshadertransparentchicagobitmap_map_v_scale: (a: number) => number;
  readonly __wbg_get_haloshadertransparentchicagobitmap_mipmap_bias: (a: number) => number;
  readonly __wbg_get_haloshadertransparentchicagobitmap_rotation_animation_center: (a: number) => number;
  readonly __wbg_get_haloshadertransparentchicagobitmap_rotation_animation_function: (a: number) => number;
  readonly __wbg_get_haloshadertransparentchicagobitmap_rotation_animation_phase: (a: number) => number;
  readonly __wbg_get_haloshadertransparentchicagobitmap_rotation_animation_scale: (a: number) => number;
  readonly __wbg_get_haloshadertransparentchicagobitmap_rotation_animation_source: (a: number) => number;
  readonly __wbg_get_haloshadertransparentchicagobitmap_u_animation_function: (a: number) => number;
  readonly __wbg_get_haloshadertransparentchicagobitmap_u_animation_source: (a: number) => number;
  readonly __wbg_get_haloshadertransparentchicagobitmap_v_animation_function: (a: number) => number;
  readonly __wbg_get_haloshadertransparentchicagobitmap_v_animation_period: (a: number) => number;
  readonly __wbg_get_haloshadertransparentchicagobitmap_v_animation_source: (a: number) => number;
  readonly __wbg_get_haloshadertransparentgenericmap_flags: (a: number) => number;
  readonly __wbg_get_haloshadertransparentgenericstage_color0_animation_function: (a: number) => number;
  readonly __wbg_get_haloshadertransparentgenericstage_color0_animation_lower_bound: (a: number) => number;
  readonly __wbg_get_haloshadertransparentgenericstage_color0_animation_upper_bound: (a: number) => number;
  readonly __wbg_get_haloshadertransparentgenericstage_color0_source: (a: number) => number;
  readonly __wbg_get_haloshadertransparentgenericstage_color1: (a: number) => number;
  readonly __wbg_get_haloshadertransparentgenericstage_flags: (a: number) => number;
  readonly __wbg_get_haloshadertransparentgenericstage_input_a: (a: number) => number;
  readonly __wbg_get_haloshadertransparentgenericstage_input_a_alpha: (a: number) => number;
  readonly __wbg_get_haloshadertransparentgenericstage_input_a_mapping: (a: number) => number;
  readonly __wbg_get_haloshadertransparentgenericstage_input_a_mapping_alpha: (a: number) => number;
  readonly __wbg_get_haloshadertransparentgenericstage_input_b: (a: number) => number;
  readonly __wbg_get_haloshadertransparentgenericstage_input_b_alpha: (a: number) => number;
  readonly __wbg_get_haloshadertransparentgenericstage_input_b_mapping: (a: number) => number;
  readonly __wbg_get_haloshadertransparentgenericstage_input_b_mapping_alpha: (a: number) => number;
  readonly __wbg_get_haloshadertransparentgenericstage_input_c: (a: number) => number;
  readonly __wbg_get_haloshadertransparentgenericstage_input_c_alpha: (a: number) => number;
  readonly __wbg_get_haloshadertransparentgenericstage_input_c_mapping: (a: number) => number;
  readonly __wbg_get_haloshadertransparentgenericstage_input_d: (a: number) => number;
  readonly __wbg_get_haloshadertransparentgenericstage_input_d_alpha: (a: number) => number;
  readonly __wbg_get_haloshadertransparentgenericstage_input_d_mapping: (a: number) => number;
  readonly __wbg_get_haloshadertransparentgenericstage_input_d_mapping_alpha: (a: number) => number;
  readonly __wbg_get_haloshadertransparentgenericstage_output_ab: (a: number) => number;
  readonly __wbg_get_haloshadertransparentgenericstage_output_ab_alpha: (a: number) => number;
  readonly __wbg_get_haloshadertransparentgenericstage_output_ab_cd_mux_sum: (a: number) => number;
  readonly __wbg_get_haloshadertransparentgenericstage_output_ab_cd_mux_sum_alpha: (a: number) => number;
  readonly __wbg_get_haloshadertransparentgenericstage_output_ab_function: (a: number) => number;
  readonly __wbg_get_haloshadertransparentgenericstage_output_cd: (a: number) => number;
  readonly __wbg_get_haloshadertransparentgenericstage_output_cd_alpha: (a: number) => number;
  readonly __wbg_get_haloshadertransparentgenericstage_output_cd_function: (a: number) => number;
  readonly __wbg_get_haloshadertransparentgenericstage_output_mapping_alpha: (a: number) => number;
  readonly __wbg_get_haloshadertransparentgenericstage_output_mapping_color: (a: number) => number;
  readonly __wbg_get_haloshadertransparentwater_flags: (a: number) => number;
  readonly __wbg_get_haloshadertransparentwater_radiosity_detail_level: (a: number) => number;
  readonly __wbg_get_haloshadertransparentwater_radiosity_flags: (a: number) => number;
  readonly __wbg_get_haloshadertransparentwater_ripple_mipmap_levels: (a: number) => number;
  readonly __wbg_get_haloshadertransparentwaterripple_animation_angle: (a: number) => number;
  readonly __wbg_get_haloshadertransparentwaterripple_animation_velocity: (a: number) => number;
  readonly __wbg_get_haloshadertransparentwaterripple_contribution_factor: (a: number) => number;
  readonly __wbg_get_haloshadertransparentwaterripple_map_index: (a: number) => number;
  readonly __wbg_get_haloshadertransparentwaterripple_map_u_offset: (a: number) => number;
  readonly __wbg_get_halosky_indoor_ambient_radiosity_color: (a: number) => number;
  readonly __wbg_get_halosky_indoor_fog_max_density: (a: number) => number;
  readonly __wbg_get_halosky_indoor_fog_opaque_distance: (a: number) => number;
  readonly __wbg_get_halosky_outdoor_ambient_radiosity_color: (a: number) => number;
  readonly __wbg_get_halosky_outdoor_fog_color: (a: number) => number;
  readonly __wbg_get_halosky_outdoor_fog_start_distance: (a: number) => number;
  readonly __wbg_get_halotagdependency_path_pointer: (a: number) => number;
  readonly __wbg_get_halotagdependency_tag_class: (a: number) => number;
  readonly __wbg_halobitmap_free: (a: number, b: number) => void;
  readonly __wbg_halobitmapmetadata_free: (a: number, b: number) => void;
  readonly __wbg_halobsp_free: (a: number, b: number) => void;
  readonly __wbg_halolightmap_free: (a: number, b: number) => void;
  readonly __wbg_halomaterial_free: (a: number, b: number) => void;
  readonly __wbg_halomodel_free: (a: number, b: number) => void;
  readonly __wbg_halomodelpart_free: (a: number, b: number) => void;
  readonly __wbg_haloscenemanager_free: (a: number, b: number) => void;
  readonly __wbg_haloscenery_free: (a: number, b: number) => void;
  readonly __wbg_halosceneryinstance_free: (a: number, b: number) => void;
  readonly __wbg_haloshaderenvironment_free: (a: number, b: number) => void;
  readonly __wbg_haloshadermodel_free: (a: number, b: number) => void;
  readonly __wbg_haloshadertransparencychicago_free: (a: number, b: number) => void;
  readonly __wbg_haloshadertransparencygeneric_free: (a: number, b: number) => void;
  readonly __wbg_haloshadertransparentchicagobitmap_free: (a: number, b: number) => void;
  readonly __wbg_haloshadertransparentgenericmap_free: (a: number, b: number) => void;
  readonly __wbg_haloshadertransparentgenericstage_free: (a: number, b: number) => void;
  readonly __wbg_haloshadertransparentwater_free: (a: number, b: number) => void;
  readonly __wbg_haloshadertransparentwaterripple_free: (a: number, b: number) => void;
  readonly __wbg_halosky_free: (a: number, b: number) => void;
  readonly __wbg_halotagdependency_free: (a: number, b: number) => void;
  readonly __wbg_set_halobitmap__alpha_bias: (a: number, b: number) => void;
  readonly __wbg_set_halobitmap__blur_filter_size: (a: number, b: number) => void;
  readonly __wbg_set_halobitmap__bump_height: (a: number, b: number) => void;
  readonly __wbg_set_halobitmap__color_plate_height: (a: number, b: number) => void;
  readonly __wbg_set_halobitmap__color_plate_width: (a: number, b: number) => void;
  readonly __wbg_set_halobitmap__detail_fade_factor: (a: number, b: number) => void;
  readonly __wbg_set_halobitmap__sharpen_amount: (a: number, b: number) => void;
  readonly __wbg_set_halobitmap_bitmap_type: (a: number, b: number) => void;
  readonly __wbg_set_halobitmap_encoding_format: (a: number, b: number) => void;
  readonly __wbg_set_halobitmap_flags: (a: number, b: number) => void;
  readonly __wbg_set_halobitmap_mipmap_count: (a: number, b: number) => void;
  readonly __wbg_set_halobitmap_sprite_spacing: (a: number, b: number) => void;
  readonly __wbg_set_halobitmap_sprite_usage: (a: number, b: number) => void;
  readonly __wbg_set_halobitmap_usage: (a: number, b: number) => void;
  readonly __wbg_set_halobitmapmetadata_bitmap_class: (a: number, b: number) => void;
  readonly __wbg_set_halobitmapmetadata_bitmap_tag_id: (a: number, b: number) => void;
  readonly __wbg_set_halobitmapmetadata_bitmap_type: (a: number, b: number) => void;
  readonly __wbg_set_halobitmapmetadata_depth: (a: number, b: number) => void;
  readonly __wbg_set_halobitmapmetadata_flags: (a: number, b: number) => void;
  readonly __wbg_set_halobitmapmetadata_format: (a: number, b: number) => void;
  readonly __wbg_set_halobitmapmetadata_height: (a: number, b: number) => void;
  readonly __wbg_set_halobitmapmetadata_mipmap_count: (a: number, b: number) => void;
  readonly __wbg_set_halobitmapmetadata_pixel_data_offset: (a: number, b: number) => void;
  readonly __wbg_set_halobitmapmetadata_pixel_data_size: (a: number, b: number) => void;
  readonly __wbg_set_halobitmapmetadata_pointer: (a: number, b: number) => void;
  readonly __wbg_set_halobitmapmetadata_registration_point: (a: number, b: number) => void;
  readonly __wbg_set_halobitmapmetadata_width: (a: number, b: number) => void;
  readonly __wbg_set_halobsp_default_ambient_color: (a: number, b: number) => void;
  readonly __wbg_set_halobsp_default_distant_light0_color: (a: number, b: number) => void;
  readonly __wbg_set_halobsp_default_distant_light0_direction: (a: number, b: number) => void;
  readonly __wbg_set_halobsp_default_distant_light1_color: (a: number, b: number) => void;
  readonly __wbg_set_halobsp_default_distant_light1_direction: (a: number, b: number) => void;
  readonly __wbg_set_halobsp_default_reflection_tint: (a: number, b: number) => void;
  readonly __wbg_set_halobsp_default_shadow_color: (a: number, b: number) => void;
  readonly __wbg_set_halobsp_default_shadow_vector: (a: number, b: number) => void;
  readonly __wbg_set_halobsp_lightmaps_bitmap: (a: number, b: number) => void;
  readonly __wbg_set_halolightmap_bitmap_index: (a: number, b: number) => void;
  readonly __wbg_set_halomaterial_ambient_color: (a: number, b: number) => void;
  readonly __wbg_set_halomaterial_centroid: (a: number, b: number) => void;
  readonly __wbg_set_halomaterial_distant_light0_color: (a: number, b: number) => void;
  readonly __wbg_set_halomaterial_distant_light0_direction: (a: number, b: number) => void;
  readonly __wbg_set_halomaterial_distant_light1_color: (a: number, b: number) => void;
  readonly __wbg_set_halomaterial_distant_light1_direction: (a: number, b: number) => void;
  readonly __wbg_set_halomaterial_distant_light_count: (a: number, b: number) => void;
  readonly __wbg_set_halomaterial_flags: (a: number, b: number) => void;
  readonly __wbg_set_halomaterial_plane: (a: number, b: number) => void;
  readonly __wbg_set_halomaterial_reflection_tint: (a: number, b: number) => void;
  readonly __wbg_set_halomaterial_rendered_vertices_type: (a: number, b: number) => void;
  readonly __wbg_set_halomaterial_shader_permutation: (a: number, b: number) => void;
  readonly __wbg_set_halomaterial_shadow_color: (a: number, b: number) => void;
  readonly __wbg_set_halomaterial_shadow_vector: (a: number, b: number) => void;
  readonly __wbg_set_halomaterial_surface_count: (a: number, b: number) => void;
  readonly __wbg_set_halomaterial_surfaces: (a: number, b: number) => void;
  readonly __wbg_set_halomodelpart_centroid: (a: number, b: number) => void;
  readonly __wbg_set_halomodelpart_vert_offset: (a: number, b: number) => void;
  readonly __wbg_set_haloscenery_bounding_offset: (a: number, b: number) => void;
  readonly __wbg_set_haloscenery_bounding_radius: (a: number, b: number) => void;
  readonly __wbg_set_haloscenery_flags: (a: number, b: number) => void;
  readonly __wbg_set_haloscenery_modifier_shader: (a: number, b: number) => void;
  readonly __wbg_set_haloscenery_origin_offset: (a: number, b: number) => void;
  readonly __wbg_set_halosceneryinstance_not_placed: (a: number, b: number) => void;
  readonly __wbg_set_halosceneryinstance_position: (a: number, b: number) => void;
  readonly __wbg_set_halosceneryinstance_rotation: (a: number, b: number) => void;
  readonly __wbg_set_haloshaderenvironment_brightness: (a: number, b: number) => void;
  readonly __wbg_set_haloshaderenvironment_bump_map: (a: number, b: number) => void;
  readonly __wbg_set_haloshaderenvironment_bump_map_scale: (a: number, b: number) => void;
  readonly __wbg_set_haloshaderenvironment_detail_bitmap_function: (a: number, b: number) => void;
  readonly __wbg_set_haloshaderenvironment_diffuse_flags: (a: number, b: number) => void;
  readonly __wbg_set_haloshaderenvironment_flags: (a: number, b: number) => void;
  readonly __wbg_set_haloshaderenvironment_lens_flare_spacing: (a: number, b: number) => void;
  readonly __wbg_set_haloshaderenvironment_lightmap_brightness_scale: (a: number, b: number) => void;
  readonly __wbg_set_haloshaderenvironment_material_color: (a: number, b: number) => void;
  readonly __wbg_set_haloshaderenvironment_micro_detail_bitmap: (a: number, b: number) => void;
  readonly __wbg_set_haloshaderenvironment_micro_detail_bitmap_function: (a: number, b: number) => void;
  readonly __wbg_set_haloshaderenvironment_micro_detail_bitmap_scale: (a: number, b: number) => void;
  readonly __wbg_set_haloshaderenvironment_parallel_brightness: (a: number, b: number) => void;
  readonly __wbg_set_haloshaderenvironment_parallel_color: (a: number, b: number) => void;
  readonly __wbg_set_haloshaderenvironment_perpendicular_brightness: (a: number, b: number) => void;
  readonly __wbg_set_haloshaderenvironment_perpendicular_color: (a: number, b: number) => void;
  readonly __wbg_set_haloshaderenvironment_primary_detail_bitmap: (a: number, b: number) => void;
  readonly __wbg_set_haloshaderenvironment_primary_detail_bitmap_scale: (a: number, b: number) => void;
  readonly __wbg_set_haloshaderenvironment_radiosity_detail_level: (a: number, b: number) => void;
  readonly __wbg_set_haloshaderenvironment_radiosity_light_color: (a: number, b: number) => void;
  readonly __wbg_set_haloshaderenvironment_radiosity_light_power: (a: number, b: number) => void;
  readonly __wbg_set_haloshaderenvironment_radiosity_tint_color: (a: number, b: number) => void;
  readonly __wbg_set_haloshaderenvironment_reflection_cube_map: (a: number, b: number) => void;
  readonly __wbg_set_haloshaderenvironment_reflection_flags: (a: number, b: number) => void;
  readonly __wbg_set_haloshaderenvironment_reflection_type: (a: number, b: number) => void;
  readonly __wbg_set_haloshaderenvironment_secondary_detail_bitmap: (a: number, b: number) => void;
  readonly __wbg_set_haloshaderenvironment_secondary_detail_bitmap_scale: (a: number, b: number) => void;
  readonly __wbg_set_haloshaderenvironment_shader_environment_type: (a: number, b: number) => void;
  readonly __wbg_set_haloshaderenvironment_specular_flags: (a: number, b: number) => void;
  readonly __wbg_set_haloshadermodel_animation_color_lower_bound: (a: number, b: number) => void;
  readonly __wbg_set_haloshadermodel_animation_function: (a: number, b: number) => void;
  readonly __wbg_set_haloshadermodel_animation_period: (a: number, b: number) => void;
  readonly __wbg_set_haloshadermodel_detail_function: (a: number, b: number) => void;
  readonly __wbg_set_haloshadermodel_detail_map_scale: (a: number, b: number) => void;
  readonly __wbg_set_haloshadermodel_detail_map_v_scale: (a: number, b: number) => void;
  readonly __wbg_set_haloshadermodel_detail_mask: (a: number, b: number) => void;
  readonly __wbg_set_haloshadermodel_flags: (a: number, b: number) => void;
  readonly __wbg_set_haloshadermodel_map_u_scale: (a: number, b: number) => void;
  readonly __wbg_set_haloshadermodel_map_v_scale: (a: number, b: number) => void;
  readonly __wbg_set_haloshadermodel_parallel_tint_color: (a: number, b: number) => void;
  readonly __wbg_set_haloshadermodel_perpendicular_brightness: (a: number, b: number) => void;
  readonly __wbg_set_haloshadermodel_perpendicular_tint_color: (a: number, b: number) => void;
  readonly __wbg_set_haloshadermodel_radiosity_detail_level: (a: number, b: number) => void;
  readonly __wbg_set_haloshadermodel_radiosity_flags: (a: number, b: number) => void;
  readonly __wbg_set_haloshadermodel_radiosity_light_color: (a: number, b: number) => void;
  readonly __wbg_set_haloshadermodel_radiosity_tint_color: (a: number, b: number) => void;
  readonly __wbg_set_haloshadermodel_reflection_cutoff_distance: (a: number, b: number) => void;
  readonly __wbg_set_haloshadermodel_reflection_falloff_distance: (a: number, b: number) => void;
  readonly __wbg_set_haloshadermodel_rotation_animation_center: (a: number, b: number) => void;
  readonly __wbg_set_haloshadermodel_rotation_animation_function: (a: number, b: number) => void;
  readonly __wbg_set_haloshadermodel_rotation_animation_period: (a: number, b: number) => void;
  readonly __wbg_set_haloshadermodel_rotation_animation_source: (a: number, b: number) => void;
  readonly __wbg_set_haloshadermodel_translucency: (a: number, b: number) => void;
  readonly __wbg_set_haloshadermodel_u_animation_function: (a: number, b: number) => void;
  readonly __wbg_set_haloshadermodel_u_animation_source: (a: number, b: number) => void;
  readonly __wbg_set_haloshadermodel_v_animation_function: (a: number, b: number) => void;
  readonly __wbg_set_haloshadermodel_v_animation_phase: (a: number, b: number) => void;
  readonly __wbg_set_haloshadermodel_v_animation_scale: (a: number, b: number) => void;
  readonly __wbg_set_haloshadermodel_v_animation_source: (a: number, b: number) => void;
  readonly __wbg_set_haloshadertransparencychicago_first_map_type: (a: number, b: number) => void;
  readonly __wbg_set_haloshadertransparencychicago_flags: (a: number, b: number) => void;
  readonly __wbg_set_haloshadertransparencychicago_framebuffer_blend_function: (a: number, b: number) => void;
  readonly __wbg_set_haloshadertransparencychicago_framebuffer_fade_mode: (a: number, b: number) => void;
  readonly __wbg_set_haloshadertransparencychicago_framebuffer_fade_source: (a: number, b: number) => void;
  readonly __wbg_set_haloshadertransparencychicago_lens_flare_spacing: (a: number, b: number) => void;
  readonly __wbg_set_haloshadertransparencychicago_numeric_counter_limit: (a: number, b: number) => void;
  readonly __wbg_set_haloshadertransparencychicago_radiosity_detail_level: (a: number, b: number) => void;
  readonly __wbg_set_haloshadertransparencychicago_radiosity_flags: (a: number, b: number) => void;
  readonly __wbg_set_haloshadertransparencychicago_radiosity_light_color: (a: number, b: number) => void;
  readonly __wbg_set_haloshadertransparencychicago_radiosity_light_power: (a: number, b: number) => void;
  readonly __wbg_set_haloshadertransparencygeneric_first_map_type: (a: number, b: number) => void;
  readonly __wbg_set_haloshadertransparencygeneric_flags: (a: number, b: number) => void;
  readonly __wbg_set_haloshadertransparencygeneric_framebuffer_blend_function: (a: number, b: number) => void;
  readonly __wbg_set_haloshadertransparencygeneric_framebuffer_fade_mode: (a: number, b: number) => void;
  readonly __wbg_set_haloshadertransparencygeneric_framebuffer_fade_source: (a: number, b: number) => void;
  readonly __wbg_set_haloshadertransparencygeneric_lens_flare_spacing: (a: number, b: number) => void;
  readonly __wbg_set_haloshadertransparencygeneric_numeric_counter_limit: (a: number, b: number) => void;
  readonly __wbg_set_haloshadertransparencygeneric_radiosity_detail_level: (a: number, b: number) => void;
  readonly __wbg_set_haloshadertransparencygeneric_radiosity_flags: (a: number, b: number) => void;
  readonly __wbg_set_haloshadertransparencygeneric_radiosity_light_power: (a: number, b: number) => void;
  readonly __wbg_set_haloshadertransparencygeneric_radiosity_tint_color: (a: number, b: number) => void;
  readonly __wbg_set_haloshadertransparentchicagobitmap_alpha_function: (a: number, b: number) => void;
  readonly __wbg_set_haloshadertransparentchicagobitmap_color_function: (a: number, b: number) => void;
  readonly __wbg_set_haloshadertransparentchicagobitmap_flags: (a: number, b: number) => void;
  readonly __wbg_set_haloshadertransparentchicagobitmap_map_u_offset: (a: number, b: number) => void;
  readonly __wbg_set_haloshadertransparentchicagobitmap_map_u_scale: (a: number, b: number) => void;
  readonly __wbg_set_haloshadertransparentchicagobitmap_map_v_offset: (a: number, b: number) => void;
  readonly __wbg_set_haloshadertransparentchicagobitmap_map_v_scale: (a: number, b: number) => void;
  readonly __wbg_set_haloshadertransparentchicagobitmap_mipmap_bias: (a: number, b: number) => void;
  readonly __wbg_set_haloshadertransparentchicagobitmap_rotation_animation_center: (a: number, b: number) => void;
  readonly __wbg_set_haloshadertransparentchicagobitmap_rotation_animation_function: (a: number, b: number) => void;
  readonly __wbg_set_haloshadertransparentchicagobitmap_rotation_animation_phase: (a: number, b: number) => void;
  readonly __wbg_set_haloshadertransparentchicagobitmap_rotation_animation_scale: (a: number, b: number) => void;
  readonly __wbg_set_haloshadertransparentchicagobitmap_rotation_animation_source: (a: number, b: number) => void;
  readonly __wbg_set_haloshadertransparentchicagobitmap_u_animation_function: (a: number, b: number) => void;
  readonly __wbg_set_haloshadertransparentchicagobitmap_u_animation_source: (a: number, b: number) => void;
  readonly __wbg_set_haloshadertransparentchicagobitmap_v_animation_function: (a: number, b: number) => void;
  readonly __wbg_set_haloshadertransparentchicagobitmap_v_animation_period: (a: number, b: number) => void;
  readonly __wbg_set_haloshadertransparentchicagobitmap_v_animation_source: (a: number, b: number) => void;
  readonly __wbg_set_haloshadertransparentgenericmap_flags: (a: number, b: number) => void;
  readonly __wbg_set_haloshadertransparentgenericstage_color0_animation_function: (a: number, b: number) => void;
  readonly __wbg_set_haloshadertransparentgenericstage_color0_animation_lower_bound: (a: number, b: number) => void;
  readonly __wbg_set_haloshadertransparentgenericstage_color0_animation_upper_bound: (a: number, b: number) => void;
  readonly __wbg_set_haloshadertransparentgenericstage_color0_source: (a: number, b: number) => void;
  readonly __wbg_set_haloshadertransparentgenericstage_color1: (a: number, b: number) => void;
  readonly __wbg_set_haloshadertransparentgenericstage_flags: (a: number, b: number) => void;
  readonly __wbg_set_haloshadertransparentgenericstage_input_a: (a: number, b: number) => void;
  readonly __wbg_set_haloshadertransparentgenericstage_input_a_alpha: (a: number, b: number) => void;
  readonly __wbg_set_haloshadertransparentgenericstage_input_a_mapping: (a: number, b: number) => void;
  readonly __wbg_set_haloshadertransparentgenericstage_input_a_mapping_alpha: (a: number, b: number) => void;
  readonly __wbg_set_haloshadertransparentgenericstage_input_b: (a: number, b: number) => void;
  readonly __wbg_set_haloshadertransparentgenericstage_input_b_alpha: (a: number, b: number) => void;
  readonly __wbg_set_haloshadertransparentgenericstage_input_b_mapping: (a: number, b: number) => void;
  readonly __wbg_set_haloshadertransparentgenericstage_input_b_mapping_alpha: (a: number, b: number) => void;
  readonly __wbg_set_haloshadertransparentgenericstage_input_c: (a: number, b: number) => void;
  readonly __wbg_set_haloshadertransparentgenericstage_input_c_alpha: (a: number, b: number) => void;
  readonly __wbg_set_haloshadertransparentgenericstage_input_c_mapping: (a: number, b: number) => void;
  readonly __wbg_set_haloshadertransparentgenericstage_input_d: (a: number, b: number) => void;
  readonly __wbg_set_haloshadertransparentgenericstage_input_d_alpha: (a: number, b: number) => void;
  readonly __wbg_set_haloshadertransparentgenericstage_input_d_mapping: (a: number, b: number) => void;
  readonly __wbg_set_haloshadertransparentgenericstage_input_d_mapping_alpha: (a: number, b: number) => void;
  readonly __wbg_set_haloshadertransparentgenericstage_output_ab: (a: number, b: number) => void;
  readonly __wbg_set_haloshadertransparentgenericstage_output_ab_alpha: (a: number, b: number) => void;
  readonly __wbg_set_haloshadertransparentgenericstage_output_ab_cd_mux_sum: (a: number, b: number) => void;
  readonly __wbg_set_haloshadertransparentgenericstage_output_ab_cd_mux_sum_alpha: (a: number, b: number) => void;
  readonly __wbg_set_haloshadertransparentgenericstage_output_ab_function: (a: number, b: number) => void;
  readonly __wbg_set_haloshadertransparentgenericstage_output_cd: (a: number, b: number) => void;
  readonly __wbg_set_haloshadertransparentgenericstage_output_cd_alpha: (a: number, b: number) => void;
  readonly __wbg_set_haloshadertransparentgenericstage_output_cd_function: (a: number, b: number) => void;
  readonly __wbg_set_haloshadertransparentgenericstage_output_mapping_alpha: (a: number, b: number) => void;
  readonly __wbg_set_haloshadertransparentgenericstage_output_mapping_color: (a: number, b: number) => void;
  readonly __wbg_set_haloshadertransparentwater_flags: (a: number, b: number) => void;
  readonly __wbg_set_haloshadertransparentwater_radiosity_detail_level: (a: number, b: number) => void;
  readonly __wbg_set_haloshadertransparentwater_radiosity_flags: (a: number, b: number) => void;
  readonly __wbg_set_haloshadertransparentwater_ripple_mipmap_levels: (a: number, b: number) => void;
  readonly __wbg_set_haloshadertransparentwaterripple_animation_angle: (a: number, b: number) => void;
  readonly __wbg_set_haloshadertransparentwaterripple_animation_velocity: (a: number, b: number) => void;
  readonly __wbg_set_haloshadertransparentwaterripple_contribution_factor: (a: number, b: number) => void;
  readonly __wbg_set_haloshadertransparentwaterripple_map_index: (a: number, b: number) => void;
  readonly __wbg_set_haloshadertransparentwaterripple_map_u_offset: (a: number, b: number) => void;
  readonly __wbg_set_halosky_indoor_ambient_radiosity_color: (a: number, b: number) => void;
  readonly __wbg_set_halosky_indoor_fog_max_density: (a: number, b: number) => void;
  readonly __wbg_set_halosky_indoor_fog_opaque_distance: (a: number, b: number) => void;
  readonly __wbg_set_halosky_outdoor_ambient_radiosity_color: (a: number, b: number) => void;
  readonly __wbg_set_halosky_outdoor_fog_color: (a: number, b: number) => void;
  readonly __wbg_set_halosky_outdoor_fog_start_distance: (a: number, b: number) => void;
  readonly __wbg_set_halotagdependency_path_pointer: (a: number, b: number) => void;
  readonly __wbg_set_halotagdependency_tag_class: (a: number, b: number) => void;
  readonly halobitmap_get_metadata_for_index: (a: number, b: number) => number;
  readonly halobitmap_get_tag_id: (a: number) => number;
  readonly halobitmapmetadata_is_external: (a: number) => number;
  readonly halomaterial_get_index_offset: (a: number) => number;
  readonly halomaterial_get_num_indices: (a: number) => number;
  readonly halomodelpart_tri_count: (a: number) => number;
  readonly haloscenemanager_get_and_convert_bitmap_data: (a: number, b: number, c: number) => [number, number];
  readonly haloscenemanager_get_bsp_indices: (a: number, b: number) => [number, number];
  readonly haloscenemanager_get_bsp_lightmaps: (a: number, b: number) => [number, number];
  readonly haloscenemanager_get_bsps: (a: number) => [number, number];
  readonly haloscenemanager_get_lightmap_materials: (a: number, b: number) => [number, number];
  readonly haloscenemanager_get_material_lightmap_data: (a: number, b: number, c: number) => [number, number];
  readonly haloscenemanager_get_material_shader: (a: number, b: number) => any;
  readonly haloscenemanager_get_material_vertex_data: (a: number, b: number, c: number) => [number, number];
  readonly haloscenemanager_get_model_part_indices: (a: number, b: number) => [number, number];
  readonly haloscenemanager_get_model_part_vertices: (a: number, b: number) => [number, number];
  readonly haloscenemanager_get_model_parts: (a: number, b: number) => [number, number];
  readonly haloscenemanager_get_model_shaders: (a: number, b: number) => any;
  readonly haloscenemanager_get_scenery_instances: (a: number) => [number, number];
  readonly haloscenemanager_get_scenery_model: (a: number, b: number) => number;
  readonly haloscenemanager_get_scenery_palette: (a: number) => [number, number];
  readonly haloscenemanager_get_skies: (a: number) => [number, number];
  readonly haloscenemanager_new: (a: number, b: number) => number;
  readonly haloscenemanager_resolve_bitmap_dependency: (a: number, b: number) => number;
  readonly haloscenemanager_resolve_model_dependency: (a: number, b: number) => number;
  readonly haloshadertransparencychicago_get_bitmaps: (a: number) => [number, number];
  readonly haloshadertransparencygeneric_get_bitmaps: (a: number) => [number, number];
  readonly haloshadertransparencygeneric_get_stages: (a: number) => [number, number];
  readonly haloshadertransparentwater_get_ripples: (a: number) => [number, number];
  readonly __wbg_set_haloshadertransparentgenericmap_rotation_animation_function: (a: number, b: number) => void;
  readonly __wbg_set_haloshadertransparentgenericmap_rotation_animation_source: (a: number, b: number) => void;
  readonly __wbg_set_haloshadertransparentgenericmap_u_animation_function: (a: number, b: number) => void;
  readonly __wbg_set_haloshadertransparentgenericmap_u_animation_source: (a: number, b: number) => void;
  readonly __wbg_set_haloshadertransparentgenericmap_v_animation_function: (a: number, b: number) => void;
  readonly __wbg_set_haloshadertransparentgenericmap_v_animation_source: (a: number, b: number) => void;
  readonly __wbg_set_haloshadertransparentgenericstage_input_c_mapping_alpha: (a: number, b: number) => void;
  readonly __wbg_set_haloshadertransparentgenericmap_rotation_animation_center: (a: number, b: number) => void;
  readonly __wbg_get_halomodelpart_shader_index: (a: number) => number;
  readonly __wbg_get_halosceneryinstance__appearance_player_index: (a: number) => number;
  readonly __wbg_get_halosceneryinstance_name_index: (a: number) => number;
  readonly __wbg_get_halosceneryinstance_scenery_type: (a: number) => number;
  readonly __wbg_get_haloshaderenvironment_radiosity_flags: (a: number) => number;
  readonly __wbg_get_haloshadertransparentgenericmap_rotation_animation_function: (a: number) => number;
  readonly __wbg_get_haloshadertransparentgenericmap_rotation_animation_source: (a: number) => number;
  readonly __wbg_get_haloshadertransparentgenericmap_u_animation_function: (a: number) => number;
  readonly __wbg_get_haloshadertransparentgenericmap_u_animation_source: (a: number) => number;
  readonly __wbg_get_haloshadertransparentgenericmap_v_animation_function: (a: number) => number;
  readonly __wbg_get_haloshadertransparentgenericmap_v_animation_source: (a: number) => number;
  readonly __wbg_get_haloshadertransparentgenericstage_input_c_mapping_alpha: (a: number) => number;
  readonly __wbg_get_haloshadertransparentwaterripple_map_repeats: (a: number) => number;
  readonly __wbg_set_halomodel_base_bitmap_u_scale: (a: number, b: number) => void;
  readonly __wbg_set_halomodel_base_bitmap_v_scale: (a: number, b: number) => void;
  readonly __wbg_set_halomodelpart_off_by_two_tri_count: (a: number, b: number) => void;
  readonly __wbg_set_halomodelpart_tri_offset: (a: number, b: number) => void;
  readonly __wbg_set_halomodelpart_vert_count: (a: number, b: number) => void;
  readonly __wbg_set_haloshadermodel_parallel_brightness: (a: number, b: number) => void;
  readonly __wbg_set_haloshadermodel_radiosity_light_power: (a: number, b: number) => void;
  readonly __wbg_set_haloshadermodel_rotation_animation_phase: (a: number, b: number) => void;
  readonly __wbg_set_haloshadermodel_rotation_animation_scale: (a: number, b: number) => void;
  readonly __wbg_set_haloshadermodel_u_animation_period: (a: number, b: number) => void;
  readonly __wbg_set_haloshadermodel_u_animation_phase: (a: number, b: number) => void;
  readonly __wbg_set_haloshadermodel_u_animation_scale: (a: number, b: number) => void;
  readonly __wbg_set_haloshadermodel_v_animation_period: (a: number, b: number) => void;
  readonly __wbg_set_haloshadertransparentchicagobitmap_map_rotation: (a: number, b: number) => void;
  readonly __wbg_set_haloshadertransparentchicagobitmap_rotation_animation_period: (a: number, b: number) => void;
  readonly __wbg_set_haloshadertransparentchicagobitmap_u_animation_period: (a: number, b: number) => void;
  readonly __wbg_set_haloshadertransparentchicagobitmap_u_animation_phase: (a: number, b: number) => void;
  readonly __wbg_set_haloshadertransparentchicagobitmap_u_animation_scale: (a: number, b: number) => void;
  readonly __wbg_set_haloshadertransparentchicagobitmap_v_animation_phase: (a: number, b: number) => void;
  readonly __wbg_set_haloshadertransparentchicagobitmap_v_animation_scale: (a: number, b: number) => void;
  readonly __wbg_set_haloshadertransparentgenericmap_map_rotation: (a: number, b: number) => void;
  readonly __wbg_set_haloshadertransparentgenericmap_map_u_offset: (a: number, b: number) => void;
  readonly __wbg_set_haloshadertransparentgenericmap_map_u_scale: (a: number, b: number) => void;
  readonly __wbg_set_haloshadertransparentgenericmap_map_v_offset: (a: number, b: number) => void;
  readonly __wbg_set_haloshadertransparentgenericmap_map_v_scale: (a: number, b: number) => void;
  readonly __wbg_set_haloshadertransparentgenericmap_mipmap_bias: (a: number, b: number) => void;
  readonly __wbg_set_haloshadertransparentgenericmap_rotation_animation_period: (a: number, b: number) => void;
  readonly __wbg_set_haloshadertransparentgenericmap_rotation_animation_phase: (a: number, b: number) => void;
  readonly __wbg_set_haloshadertransparentgenericmap_rotation_animation_scale: (a: number, b: number) => void;
  readonly __wbg_set_haloshadertransparentgenericmap_u_animation_period: (a: number, b: number) => void;
  readonly __wbg_set_haloshadertransparentgenericmap_u_animation_phase: (a: number, b: number) => void;
  readonly __wbg_set_haloshadertransparentgenericmap_u_animation_scale: (a: number, b: number) => void;
  readonly __wbg_set_haloshadertransparentgenericmap_v_animation_period: (a: number, b: number) => void;
  readonly __wbg_set_haloshadertransparentgenericmap_v_animation_phase: (a: number, b: number) => void;
  readonly __wbg_set_haloshadertransparentgenericmap_v_animation_scale: (a: number, b: number) => void;
  readonly __wbg_set_haloshadertransparentgenericstage_color0_animation_period: (a: number, b: number) => void;
  readonly __wbg_set_haloshadertransparentwater_radiosity_light_power: (a: number, b: number) => void;
  readonly __wbg_set_haloshadertransparentwater_ripple_animation_angle: (a: number, b: number) => void;
  readonly __wbg_set_haloshadertransparentwater_ripple_animation_velocity: (a: number, b: number) => void;
  readonly __wbg_set_haloshadertransparentwater_ripple_mipmap_detail_bias: (a: number, b: number) => void;
  readonly __wbg_set_haloshadertransparentwater_ripple_mipmap_fade_factor: (a: number, b: number) => void;
  readonly __wbg_set_haloshadertransparentwater_ripple_scale: (a: number, b: number) => void;
  readonly __wbg_set_haloshadertransparentwater_view_parallel_brightness: (a: number, b: number) => void;
  readonly __wbg_set_haloshadertransparentwater_view_perpendicular_brightness: (a: number, b: number) => void;
  readonly __wbg_set_haloshadertransparentwaterripple_map_v_offset: (a: number, b: number) => void;
  readonly __wbg_set_halosky_indoor_ambient_radiosity_power: (a: number, b: number) => void;
  readonly __wbg_set_halosky_indoor_fog_start_distance: (a: number, b: number) => void;
  readonly __wbg_set_halosky_outdoor_ambient_radiosity_power: (a: number, b: number) => void;
  readonly __wbg_set_halosky_outdoor_fog_max_density: (a: number, b: number) => void;
  readonly __wbg_set_halosky_outdoor_fog_opaque_distance: (a: number, b: number) => void;
  readonly __wbg_set_halotagdependency_global_id: (a: number, b: number) => void;
  readonly __wbg_set_halotagdependency_tag_id: (a: number, b: number) => void;
  readonly __wbg_get_haloshadertransparentgenericmap_rotation_animation_center: (a: number) => number;
  readonly __wbg_get_halomodelpart_off_by_two_tri_count: (a: number) => number;
  readonly __wbg_get_halomodelpart_tri_offset: (a: number) => number;
  readonly __wbg_get_halomodelpart_vert_count: (a: number) => number;
  readonly __wbg_get_halotagdependency_global_id: (a: number) => number;
  readonly __wbg_get_halotagdependency_tag_id: (a: number) => number;
  readonly __wbg_set_haloshaderenvironment_base_bitmap: (a: number, b: number) => void;
  readonly __wbg_set_haloshaderenvironment_lens_flare: (a: number, b: number) => void;
  readonly __wbg_set_haloshadermodel_animation_color_upper_bound: (a: number, b: number) => void;
  readonly __wbg_set_haloshadermodel_base_map: (a: number, b: number) => void;
  readonly __wbg_set_haloshadermodel_detail_map: (a: number, b: number) => void;
  readonly __wbg_set_haloshadermodel_multipurpose_map: (a: number, b: number) => void;
  readonly __wbg_set_haloshadermodel_reflection_cube_map: (a: number, b: number) => void;
  readonly __wbg_set_haloshadertransparencychicago_lens_flare: (a: number, b: number) => void;
  readonly __wbg_set_haloshadertransparencychicago_radiosity_tint_color: (a: number, b: number) => void;
  readonly __wbg_set_haloshadertransparencygeneric_lens_flare: (a: number, b: number) => void;
  readonly __wbg_set_haloshadertransparencygeneric_radiosity_light_color: (a: number, b: number) => void;
  readonly __wbg_set_haloshadertransparentchicagobitmap_bitmap: (a: number, b: number) => void;
  readonly __wbg_set_haloshadertransparentgenericmap_bitmap: (a: number, b: number) => void;
  readonly __wbg_set_haloshadertransparentwater_base_bitmap: (a: number, b: number) => void;
  readonly __wbg_set_haloshadertransparentwater_radiosity_light_color: (a: number, b: number) => void;
  readonly __wbg_set_haloshadertransparentwater_radiosity_tint_color: (a: number, b: number) => void;
  readonly __wbg_set_haloshadertransparentwater_reflection_bitmap: (a: number, b: number) => void;
  readonly __wbg_set_haloshadertransparentwater_ripple_bitmap: (a: number, b: number) => void;
  readonly __wbg_set_haloshadertransparentwater_view_parallel_tint_color: (a: number, b: number) => void;
  readonly __wbg_set_haloshadertransparentwater_view_perpendicular_tint_color: (a: number, b: number) => void;
  readonly __wbg_set_halosky_animation_graph: (a: number, b: number) => void;
  readonly __wbg_set_halosky_indoor_fog_color: (a: number, b: number) => void;
  readonly __wbg_set_halosky_model: (a: number, b: number) => void;
  readonly __wbg_get_haloshaderenvironment_base_bitmap: (a: number) => number;
  readonly __wbg_get_haloshaderenvironment_lens_flare: (a: number) => number;
  readonly __wbg_get_haloshadermodel_animation_color_upper_bound: (a: number) => number;
  readonly __wbg_get_haloshadermodel_base_map: (a: number) => number;
  readonly __wbg_get_haloshadermodel_detail_map: (a: number) => number;
  readonly __wbg_get_haloshadermodel_multipurpose_map: (a: number) => number;
  readonly __wbg_get_haloshadermodel_reflection_cube_map: (a: number) => number;
  readonly __wbg_get_haloshadertransparencychicago_lens_flare: (a: number) => number;
  readonly __wbg_get_haloshadertransparencychicago_radiosity_tint_color: (a: number) => number;
  readonly __wbg_get_haloshadertransparencygeneric_lens_flare: (a: number) => number;
  readonly __wbg_get_haloshadertransparencygeneric_radiosity_light_color: (a: number) => number;
  readonly __wbg_get_haloshadertransparentchicagobitmap_bitmap: (a: number) => number;
  readonly __wbg_get_haloshadertransparentgenericmap_bitmap: (a: number) => number;
  readonly __wbg_get_haloshadertransparentwater_base_bitmap: (a: number) => number;
  readonly __wbg_get_haloshadertransparentwater_radiosity_light_color: (a: number) => number;
  readonly __wbg_get_haloshadertransparentwater_radiosity_tint_color: (a: number) => number;
  readonly __wbg_get_haloshadertransparentwater_reflection_bitmap: (a: number) => number;
  readonly __wbg_get_haloshadertransparentwater_ripple_bitmap: (a: number) => number;
  readonly __wbg_get_haloshadertransparentwater_view_parallel_tint_color: (a: number) => number;
  readonly __wbg_get_haloshadertransparentwater_view_perpendicular_tint_color: (a: number) => number;
  readonly __wbg_get_halosky_animation_graph: (a: number) => number;
  readonly __wbg_get_halosky_indoor_fog_color: (a: number) => number;
  readonly __wbg_get_halosky_model: (a: number) => number;
  readonly __wbg_get_halomodel_base_bitmap_u_scale: (a: number) => number;
  readonly __wbg_get_halomodel_base_bitmap_v_scale: (a: number) => number;
  readonly __wbg_get_haloshadermodel_parallel_brightness: (a: number) => number;
  readonly __wbg_get_haloshadermodel_radiosity_light_power: (a: number) => number;
  readonly __wbg_get_haloshadermodel_rotation_animation_phase: (a: number) => number;
  readonly __wbg_get_haloshadermodel_rotation_animation_scale: (a: number) => number;
  readonly __wbg_get_haloshadermodel_u_animation_period: (a: number) => number;
  readonly __wbg_get_haloshadermodel_u_animation_phase: (a: number) => number;
  readonly __wbg_get_haloshadermodel_u_animation_scale: (a: number) => number;
  readonly __wbg_get_haloshadermodel_v_animation_period: (a: number) => number;
  readonly __wbg_get_haloshadertransparentchicagobitmap_map_rotation: (a: number) => number;
  readonly __wbg_get_haloshadertransparentchicagobitmap_rotation_animation_period: (a: number) => number;
  readonly __wbg_get_haloshadertransparentchicagobitmap_u_animation_period: (a: number) => number;
  readonly __wbg_get_haloshadertransparentchicagobitmap_u_animation_phase: (a: number) => number;
  readonly __wbg_get_haloshadertransparentchicagobitmap_u_animation_scale: (a: number) => number;
  readonly __wbg_get_haloshadertransparentchicagobitmap_v_animation_phase: (a: number) => number;
  readonly __wbg_get_haloshadertransparentchicagobitmap_v_animation_scale: (a: number) => number;
  readonly __wbg_get_haloshadertransparentgenericmap_map_rotation: (a: number) => number;
  readonly __wbg_get_haloshadertransparentgenericmap_map_u_offset: (a: number) => number;
  readonly __wbg_get_haloshadertransparentgenericmap_map_u_scale: (a: number) => number;
  readonly __wbg_get_haloshadertransparentgenericmap_map_v_offset: (a: number) => number;
  readonly __wbg_get_haloshadertransparentgenericmap_map_v_scale: (a: number) => number;
  readonly __wbg_get_haloshadertransparentgenericmap_mipmap_bias: (a: number) => number;
  readonly __wbg_get_haloshadertransparentgenericmap_rotation_animation_period: (a: number) => number;
  readonly __wbg_get_haloshadertransparentgenericmap_rotation_animation_phase: (a: number) => number;
  readonly __wbg_get_haloshadertransparentgenericmap_rotation_animation_scale: (a: number) => number;
  readonly __wbg_get_haloshadertransparentgenericmap_u_animation_period: (a: number) => number;
  readonly __wbg_get_haloshadertransparentgenericmap_u_animation_phase: (a: number) => number;
  readonly __wbg_get_haloshadertransparentgenericmap_u_animation_scale: (a: number) => number;
  readonly __wbg_get_haloshadertransparentgenericmap_v_animation_period: (a: number) => number;
  readonly __wbg_get_haloshadertransparentgenericmap_v_animation_phase: (a: number) => number;
  readonly __wbg_get_haloshadertransparentgenericmap_v_animation_scale: (a: number) => number;
  readonly __wbg_get_haloshadertransparentgenericstage_color0_animation_period: (a: number) => number;
  readonly __wbg_get_haloshadertransparentwater_radiosity_light_power: (a: number) => number;
  readonly __wbg_get_haloshadertransparentwater_ripple_animation_angle: (a: number) => number;
  readonly __wbg_get_haloshadertransparentwater_ripple_animation_velocity: (a: number) => number;
  readonly __wbg_get_haloshadertransparentwater_ripple_mipmap_detail_bias: (a: number) => number;
  readonly __wbg_get_haloshadertransparentwater_ripple_mipmap_fade_factor: (a: number) => number;
  readonly __wbg_get_haloshadertransparentwater_ripple_scale: (a: number) => number;
  readonly __wbg_get_haloshadertransparentwater_view_parallel_brightness: (a: number) => number;
  readonly __wbg_get_haloshadertransparentwater_view_perpendicular_brightness: (a: number) => number;
  readonly __wbg_get_haloshadertransparentwaterripple_map_v_offset: (a: number) => number;
  readonly __wbg_get_halosky_indoor_ambient_radiosity_power: (a: number) => number;
  readonly __wbg_get_halosky_indoor_fog_start_distance: (a: number) => number;
  readonly __wbg_get_halosky_outdoor_ambient_radiosity_power: (a: number) => number;
  readonly __wbg_get_halosky_outdoor_fog_max_density: (a: number) => number;
  readonly __wbg_get_halosky_outdoor_fog_opaque_distance: (a: number) => number;
  readonly __wbg_set_halomodelpart_shader_index: (a: number, b: number) => void;
  readonly __wbg_set_halosceneryinstance__appearance_player_index: (a: number, b: number) => void;
  readonly __wbg_set_halosceneryinstance_name_index: (a: number, b: number) => void;
  readonly __wbg_set_halosceneryinstance_scenery_type: (a: number, b: number) => void;
  readonly __wbg_set_haloshaderenvironment_radiosity_flags: (a: number, b: number) => void;
  readonly __wbg_set_haloshadertransparentwaterripple_map_repeats: (a: number, b: number) => void;
  readonly __wbg_cttexture_free: (a: number, b: number) => void;
  readonly __wbg_get_cttexture_file_id: (a: number) => number;
  readonly __wbg_get_cttexture_length: (a: number) => number;
  readonly __wbg_get_cttexture_offset: (a: number) => number;
  readonly __wbg_get_halocolorargb_a: (a: number) => number;
  readonly __wbg_get_halocolorargb_b: (a: number) => number;
  readonly __wbg_get_halocolorargb_g: (a: number) => number;
  readonly __wbg_get_halocolorargb_r: (a: number) => number;
  readonly __wbg_get_haloplane3d_norm: (a: number) => number;
  readonly __wbg_get_halopoint2dint_x: (a: number) => number;
  readonly __wbg_get_halopoint2dint_y: (a: number) => number;
  readonly __wbg_halocolorargb_free: (a: number, b: number) => void;
  readonly __wbg_halocolorrgb_free: (a: number, b: number) => void;
  readonly __wbg_haloeuler3d_free: (a: number, b: number) => void;
  readonly __wbg_haloplane3d_free: (a: number, b: number) => void;
  readonly __wbg_halopoint2d_free: (a: number, b: number) => void;
  readonly __wbg_halopoint2dint_free: (a: number, b: number) => void;
  readonly __wbg_halopoint3d_free: (a: number, b: number) => void;
  readonly __wbg_halovector3d_free: (a: number, b: number) => void;
  readonly __wbg_set_cttexture_file_id: (a: number, b: number) => void;
  readonly __wbg_set_cttexture_length: (a: number, b: number) => void;
  readonly __wbg_set_cttexture_offset: (a: number, b: number) => void;
  readonly __wbg_set_halocolorargb_a: (a: number, b: number) => void;
  readonly __wbg_set_halocolorargb_b: (a: number, b: number) => void;
  readonly __wbg_set_halocolorargb_g: (a: number, b: number) => void;
  readonly __wbg_set_halocolorargb_r: (a: number, b: number) => void;
  readonly __wbg_set_haloplane3d_norm: (a: number, b: number) => void;
  readonly __wbg_set_halopoint2dint_x: (a: number, b: number) => void;
  readonly __wbg_set_halopoint2dint_y: (a: number, b: number) => void;
  readonly cttexture_data_loc: (a: number) => number;
  readonly cttexture_dbg_unks: (a: number) => [number, number];
  readonly cttexture_format: (a: number) => number;
  readonly cttexture_header_loc: (a: number) => number;
  readonly cttexture_height: (a: number) => number;
  readonly cttexture_num_mips: (a: number) => number;
  readonly cttexture_width: (a: number) => number;
  readonly __wbg_set_halocolorrgb_b: (a: number, b: number) => void;
  readonly __wbg_set_halocolorrgb_g: (a: number, b: number) => void;
  readonly __wbg_set_halocolorrgb_r: (a: number, b: number) => void;
  readonly __wbg_set_haloeuler3d_pitch: (a: number, b: number) => void;
  readonly __wbg_set_haloeuler3d_roll: (a: number, b: number) => void;
  readonly __wbg_set_haloeuler3d_yaw: (a: number, b: number) => void;
  readonly __wbg_set_haloplane3d_w: (a: number, b: number) => void;
  readonly __wbg_set_halopoint2d_x: (a: number, b: number) => void;
  readonly __wbg_set_halopoint2d_y: (a: number, b: number) => void;
  readonly __wbg_set_halopoint3d_x: (a: number, b: number) => void;
  readonly __wbg_set_halopoint3d_y: (a: number, b: number) => void;
  readonly __wbg_set_halopoint3d_z: (a: number, b: number) => void;
  readonly __wbg_set_halovector3d_i: (a: number, b: number) => void;
  readonly __wbg_set_halovector3d_j: (a: number, b: number) => void;
  readonly __wbg_set_halovector3d_k: (a: number, b: number) => void;
  readonly __wbg_get_halocolorrgb_b: (a: number) => number;
  readonly __wbg_get_halocolorrgb_g: (a: number) => number;
  readonly __wbg_get_halocolorrgb_r: (a: number) => number;
  readonly __wbg_get_haloeuler3d_pitch: (a: number) => number;
  readonly __wbg_get_haloeuler3d_roll: (a: number) => number;
  readonly __wbg_get_haloeuler3d_yaw: (a: number) => number;
  readonly __wbg_get_haloplane3d_w: (a: number) => number;
  readonly __wbg_get_halopoint2d_x: (a: number) => number;
  readonly __wbg_get_halopoint2d_y: (a: number) => number;
  readonly __wbg_get_halopoint3d_x: (a: number) => number;
  readonly __wbg_get_halopoint3d_y: (a: number) => number;
  readonly __wbg_get_halopoint3d_z: (a: number) => number;
  readonly __wbg_get_halovector3d_i: (a: number) => number;
  readonly __wbg_get_halovector3d_j: (a: number) => number;
  readonly __wbg_get_halovector3d_k: (a: number) => number;
  readonly __wbg_get_unitychannelinfo_dimension: (a: number) => number;
  readonly __wbg_get_unitychannelinfo_format: (a: number) => number;
  readonly __wbg_get_unitychannelinfo_offset: (a: number) => number;
  readonly __wbg_get_unitychannelinfo_stream: (a: number) => number;
  readonly __wbg_get_unitycomponent_game_object: (a: number) => number;
  readonly __wbg_get_unitycompressedmesh_bone_indices: (a: number) => [number, number];
  readonly __wbg_get_unitycompressedmesh_float_colors: (a: number) => [number, number];
  readonly __wbg_get_unitycompressedmesh_normal_signs: (a: number) => [number, number];
  readonly __wbg_get_unitycompressedmesh_normals: (a: number) => [number, number];
  readonly __wbg_get_unitycompressedmesh_tangent_signs: (a: number) => [number, number];
  readonly __wbg_get_unitycompressedmesh_tangents: (a: number) => [number, number];
  readonly __wbg_get_unitycompressedmesh_triangles: (a: number) => [number, number];
  readonly __wbg_get_unitycompressedmesh_uv: (a: number) => [number, number];
  readonly __wbg_get_unitycompressedmesh_uv_info: (a: number) => number;
  readonly __wbg_get_unitycompressedmesh_vertices: (a: number) => [number, number];
  readonly __wbg_get_unitycompressedmesh_weights: (a: number) => [number, number];
  readonly __wbg_get_unitygameobject_components: (a: number) => [number, number];
  readonly __wbg_get_unitygameobject_is_active: (a: number) => number;
  readonly __wbg_get_unitygameobject_layer: (a: number) => number;
  readonly __wbg_get_unitygameobject_name: (a: number) => [number, number];
  readonly __wbg_get_unitygameobject_tag: (a: number) => number;
  readonly __wbg_get_unitygltexturesettings_aniso: (a: number) => number;
  readonly __wbg_get_unitygltexturesettings_filter_mode: (a: number) => number;
  readonly __wbg_get_unitygltexturesettings_mip_bias: (a: number) => number;
  readonly __wbg_get_unitygltexturesettings_wrap_u: (a: number) => number;
  readonly __wbg_get_unitygltexturesettings_wrap_v: (a: number) => number;
  readonly __wbg_get_unitygltexturesettings_wrap_w: (a: number) => number;
  readonly __wbg_get_unitymaterial_custom_render_queue: (a: number) => number;
  readonly __wbg_get_unitymaterial_disabled_shader_passes: (a: number) => [number, number];
  readonly __wbg_get_unitymaterial_double_sided_gi: (a: number) => number;
  readonly __wbg_get_unitymaterial_enable_instancing_variants: (a: number) => number;
  readonly __wbg_get_unitymaterial_invalid_keywords: (a: number) => [number, number];
  readonly __wbg_get_unitymaterial_lightmap_flags: (a: number) => number;
  readonly __wbg_get_unitymaterial_name: (a: number) => [number, number];
  readonly __wbg_get_unitymaterial_shader: (a: number) => number;
  readonly __wbg_get_unitymaterial_shader_keywords: (a: number) => [number, number];
  readonly __wbg_get_unitymaterial_valid_keywords: (a: number) => [number, number];
  readonly __wbg_get_unitymesh_baked_convex_collision_mesh: (a: number) => [number, number];
  readonly __wbg_get_unitymesh_baked_triangle_collision_mesh: (a: number) => [number, number];
  readonly __wbg_get_unitymesh_bind_pose: (a: number) => [number, number];
  readonly __wbg_get_unitymesh_bone_name_hashes: (a: number) => [number, number];
  readonly __wbg_get_unitymesh_bones_aabb: (a: number) => [number, number];
  readonly __wbg_get_unitymesh_compressed_mesh: (a: number) => number;
  readonly __wbg_get_unitymesh_index_buffer: (a: number) => [number, number];
  readonly __wbg_get_unitymesh_index_format: (a: number) => number;
  readonly __wbg_get_unitymesh_is_readable: (a: number) => number;
  readonly __wbg_get_unitymesh_keep_indices: (a: number) => number;
  readonly __wbg_get_unitymesh_keep_vertices: (a: number) => number;
  readonly __wbg_get_unitymesh_local_aabb: (a: number) => number;
  readonly __wbg_get_unitymesh_mesh_compression: (a: number) => number;
  readonly __wbg_get_unitymesh_mesh_usage_flags: (a: number) => number;
  readonly __wbg_get_unitymesh_name: (a: number) => [number, number];
  readonly __wbg_get_unitymesh_root_bone_name_hash: (a: number) => number;
  readonly __wbg_get_unitymesh_streaming_info: (a: number) => number;
  readonly __wbg_get_unitymesh_submeshes: (a: number) => [number, number];
  readonly __wbg_get_unitymesh_variable_bone_count_weights: (a: number) => [number, number];
  readonly __wbg_get_unitymesh_vertex_data: (a: number) => number;
  readonly __wbg_get_unitymeshfilter_game_object: (a: number) => number;
  readonly __wbg_get_unitymeshfilter_mesh: (a: number) => number;
  readonly __wbg_get_unitymeshrenderer_additional_vertex_streams: (a: number) => number;
  readonly __wbg_get_unitymeshrenderer_cast_shadows: (a: number) => number;
  readonly __wbg_get_unitymeshrenderer_dynamic_occludee: (a: number) => number;
  readonly __wbg_get_unitymeshrenderer_enabled: (a: number) => number;
  readonly __wbg_get_unitymeshrenderer_light_probe_usage: (a: number) => number;
  readonly __wbg_get_unitymeshrenderer_light_probe_volume_override: (a: number) => number;
  readonly __wbg_get_unitymeshrenderer_lightmap_index: (a: number) => number;
  readonly __wbg_get_unitymeshrenderer_lightmap_index_dynamic: (a: number) => number;
  readonly __wbg_get_unitymeshrenderer_lightmap_tiling_offset: (a: number) => number;
  readonly __wbg_get_unitymeshrenderer_lightmap_tiling_offset_dynamic: (a: number) => number;
  readonly __wbg_get_unitymeshrenderer_materials: (a: number) => [number, number];
  readonly __wbg_get_unitymeshrenderer_motion_vectors: (a: number) => number;
  readonly __wbg_get_unitymeshrenderer_probe_anchor: (a: number) => number;
  readonly __wbg_get_unitymeshrenderer_ray_tracing_mode: (a: number) => number;
  readonly __wbg_get_unitymeshrenderer_receive_shadows: (a: number) => number;
  readonly __wbg_get_unitymeshrenderer_reflection_probe_usage: (a: number) => number;
  readonly __wbg_get_unitymeshrenderer_renderer_priority: (a: number) => number;
  readonly __wbg_get_unitymeshrenderer_rendering_layer_mask: (a: number) => number;
  readonly __wbg_get_unitymeshrenderer_sorting_layer: (a: number) => number;
  readonly __wbg_get_unitymeshrenderer_sorting_layer_id: (a: number) => number;
  readonly __wbg_get_unitymeshrenderer_sorting_order: (a: number) => number;
  readonly __wbg_get_unitymeshrenderer_static_batch_info: (a: number) => number;
  readonly __wbg_get_unitymeshrenderer_static_batch_root: (a: number) => number;
  readonly __wbg_get_unitypptr_file_index: (a: number) => number;
  readonly __wbg_get_unitypptr_path_id: (a: number) => bigint;
  readonly __wbg_get_unityshader_name: (a: number) => [number, number];
  readonly __wbg_get_unitystaticbatchinfo_first_submesh: (a: number) => number;
  readonly __wbg_get_unitystaticbatchinfo_submesh_count: (a: number) => number;
  readonly __wbg_get_unitysubmesh_base_vertex: (a: number) => number;
  readonly __wbg_get_unitysubmesh_first_vertex: (a: number) => number;
  readonly __wbg_get_unitysubmesh_index_count: (a: number) => number;
  readonly __wbg_get_unitysubmesh_local_aabb: (a: number) => number;
  readonly __wbg_get_unitysubmesh_topology: (a: number) => number;
  readonly __wbg_get_unitysubmesh_vertex_count: (a: number) => number;
  readonly __wbg_get_unitytexenv_offset: (a: number) => number;
  readonly __wbg_get_unitytexenv_scale: (a: number) => number;
  readonly __wbg_get_unitytexture2d_color_space: (a: number) => number;
  readonly __wbg_get_unitytexture2d_complete_image_size: (a: number) => number;
  readonly __wbg_get_unitytexture2d_data: (a: number) => [number, number];
  readonly __wbg_get_unitytexture2d_downscale_fallback: (a: number) => number;
  readonly __wbg_get_unitytexture2d_forced_fallback_format: (a: number) => number;
  readonly __wbg_get_unitytexture2d_height: (a: number) => number;
  readonly __wbg_get_unitytexture2d_ignore_master_texture_limit: (a: number) => number;
  readonly __wbg_get_unitytexture2d_image_count: (a: number) => number;
  readonly __wbg_get_unitytexture2d_is_preprocessed: (a: number) => number;
  readonly __wbg_get_unitytexture2d_is_readable: (a: number) => number;
  readonly __wbg_get_unitytexture2d_lightmap_format: (a: number) => number;
  readonly __wbg_get_unitytexture2d_mip_count: (a: number) => number;
  readonly __wbg_get_unitytexture2d_name: (a: number) => [number, number];
  readonly __wbg_get_unitytexture2d_streaming_mipmaps: (a: number) => number;
  readonly __wbg_get_unitytexture2d_streaming_mipmaps_priority: (a: number) => number;
  readonly __wbg_get_unitytexture2d_texture_dimension: (a: number) => number;
  readonly __wbg_get_unitytexture2d_texture_format: (a: number) => number;
  readonly __wbg_get_unitytexture2d_texture_settings: (a: number) => number;
  readonly __wbg_get_unitytexture2d_width: (a: number) => number;
  readonly __wbg_get_unitytransform_children: (a: number) => [number, number];
  readonly __wbg_get_unitytransform_local_position: (a: number) => number;
  readonly __wbg_get_unitytransform_local_rotation: (a: number) => number;
  readonly __wbg_get_unitytransform_local_scale: (a: number) => number;
  readonly __wbg_get_unitytransform_parent: (a: number) => number;
  readonly __wbg_get_unityvertexdata_channels: (a: number) => [number, number];
  readonly __wbg_get_unityvertexdata_data: (a: number) => [number, number];
  readonly __wbg_get_vertexstreaminfo_channel_mask: (a: number) => number;
  readonly __wbg_get_vertexstreaminfo_divider_op: (a: number) => number;
  readonly __wbg_get_vertexstreaminfo_frequency: (a: number) => number;
  readonly __wbg_get_vertexstreaminfo_offset: (a: number) => number;
  readonly __wbg_get_vertexstreaminfo_stride: (a: number) => number;
  readonly __wbg_set_unitychannelinfo_dimension: (a: number, b: number) => void;
  readonly __wbg_set_unitychannelinfo_format: (a: number, b: number) => void;
  readonly __wbg_set_unitychannelinfo_offset: (a: number, b: number) => void;
  readonly __wbg_set_unitychannelinfo_stream: (a: number, b: number) => void;
  readonly __wbg_set_unitycomponent_game_object: (a: number, b: number) => void;
  readonly __wbg_set_unitycompressedmesh_bone_indices: (a: number, b: number, c: number) => void;
  readonly __wbg_set_unitycompressedmesh_float_colors: (a: number, b: number, c: number) => void;
  readonly __wbg_set_unitycompressedmesh_normal_signs: (a: number, b: number, c: number) => void;
  readonly __wbg_set_unitycompressedmesh_normals: (a: number, b: number, c: number) => void;
  readonly __wbg_set_unitycompressedmesh_tangent_signs: (a: number, b: number, c: number) => void;
  readonly __wbg_set_unitycompressedmesh_tangents: (a: number, b: number, c: number) => void;
  readonly __wbg_set_unitycompressedmesh_triangles: (a: number, b: number, c: number) => void;
  readonly __wbg_set_unitycompressedmesh_uv: (a: number, b: number, c: number) => void;
  readonly __wbg_set_unitycompressedmesh_uv_info: (a: number, b: number) => void;
  readonly __wbg_set_unitycompressedmesh_vertices: (a: number, b: number, c: number) => void;
  readonly __wbg_set_unitycompressedmesh_weights: (a: number, b: number, c: number) => void;
  readonly __wbg_set_unitygameobject_components: (a: number, b: number, c: number) => void;
  readonly __wbg_set_unitygameobject_is_active: (a: number, b: number) => void;
  readonly __wbg_set_unitygameobject_layer: (a: number, b: number) => void;
  readonly __wbg_set_unitygameobject_name: (a: number, b: number, c: number) => void;
  readonly __wbg_set_unitygameobject_tag: (a: number, b: number) => void;
  readonly __wbg_set_unitygltexturesettings_aniso: (a: number, b: number) => void;
  readonly __wbg_set_unitygltexturesettings_filter_mode: (a: number, b: number) => void;
  readonly __wbg_set_unitygltexturesettings_mip_bias: (a: number, b: number) => void;
  readonly __wbg_set_unitygltexturesettings_wrap_u: (a: number, b: number) => void;
  readonly __wbg_set_unitygltexturesettings_wrap_v: (a: number, b: number) => void;
  readonly __wbg_set_unitygltexturesettings_wrap_w: (a: number, b: number) => void;
  readonly __wbg_set_unitymaterial_custom_render_queue: (a: number, b: number) => void;
  readonly __wbg_set_unitymaterial_disabled_shader_passes: (a: number, b: number, c: number) => void;
  readonly __wbg_set_unitymaterial_double_sided_gi: (a: number, b: number) => void;
  readonly __wbg_set_unitymaterial_enable_instancing_variants: (a: number, b: number) => void;
  readonly __wbg_set_unitymaterial_invalid_keywords: (a: number, b: number, c: number) => void;
  readonly __wbg_set_unitymaterial_lightmap_flags: (a: number, b: number) => void;
  readonly __wbg_set_unitymaterial_name: (a: number, b: number, c: number) => void;
  readonly __wbg_set_unitymaterial_shader: (a: number, b: number) => void;
  readonly __wbg_set_unitymaterial_shader_keywords: (a: number, b: number, c: number) => void;
  readonly __wbg_set_unitymaterial_valid_keywords: (a: number, b: number, c: number) => void;
  readonly __wbg_set_unitymesh_baked_convex_collision_mesh: (a: number, b: number, c: number) => void;
  readonly __wbg_set_unitymesh_baked_triangle_collision_mesh: (a: number, b: number, c: number) => void;
  readonly __wbg_set_unitymesh_bind_pose: (a: number, b: number, c: number) => void;
  readonly __wbg_set_unitymesh_bone_name_hashes: (a: number, b: number, c: number) => void;
  readonly __wbg_set_unitymesh_bones_aabb: (a: number, b: number, c: number) => void;
  readonly __wbg_set_unitymesh_compressed_mesh: (a: number, b: number) => void;
  readonly __wbg_set_unitymesh_index_buffer: (a: number, b: number, c: number) => void;
  readonly __wbg_set_unitymesh_index_format: (a: number, b: number) => void;
  readonly __wbg_set_unitymesh_is_readable: (a: number, b: number) => void;
  readonly __wbg_set_unitymesh_keep_indices: (a: number, b: number) => void;
  readonly __wbg_set_unitymesh_keep_vertices: (a: number, b: number) => void;
  readonly __wbg_set_unitymesh_local_aabb: (a: number, b: number) => void;
  readonly __wbg_set_unitymesh_mesh_compression: (a: number, b: number) => void;
  readonly __wbg_set_unitymesh_mesh_usage_flags: (a: number, b: number) => void;
  readonly __wbg_set_unitymesh_name: (a: number, b: number, c: number) => void;
  readonly __wbg_set_unitymesh_root_bone_name_hash: (a: number, b: number) => void;
  readonly __wbg_set_unitymesh_streaming_info: (a: number, b: number) => void;
  readonly __wbg_set_unitymesh_submeshes: (a: number, b: number, c: number) => void;
  readonly __wbg_set_unitymesh_variable_bone_count_weights: (a: number, b: number, c: number) => void;
  readonly __wbg_set_unitymesh_vertex_data: (a: number, b: number) => void;
  readonly __wbg_set_unitymeshfilter_mesh: (a: number, b: number) => void;
  readonly __wbg_set_unitymeshrenderer_additional_vertex_streams: (a: number, b: number) => void;
  readonly __wbg_set_unitymeshrenderer_cast_shadows: (a: number, b: number) => void;
  readonly __wbg_set_unitymeshrenderer_dynamic_occludee: (a: number, b: number) => void;
  readonly __wbg_set_unitymeshrenderer_enabled: (a: number, b: number) => void;
  readonly __wbg_set_unitymeshrenderer_light_probe_usage: (a: number, b: number) => void;
  readonly __wbg_set_unitymeshrenderer_light_probe_volume_override: (a: number, b: number) => void;
  readonly __wbg_set_unitymeshrenderer_lightmap_index: (a: number, b: number) => void;
  readonly __wbg_set_unitymeshrenderer_lightmap_index_dynamic: (a: number, b: number) => void;
  readonly __wbg_set_unitymeshrenderer_lightmap_tiling_offset: (a: number, b: number) => void;
  readonly __wbg_set_unitymeshrenderer_lightmap_tiling_offset_dynamic: (a: number, b: number) => void;
  readonly __wbg_set_unitymeshrenderer_materials: (a: number, b: number, c: number) => void;
  readonly __wbg_set_unitymeshrenderer_motion_vectors: (a: number, b: number) => void;
  readonly __wbg_set_unitymeshrenderer_probe_anchor: (a: number, b: number) => void;
  readonly __wbg_set_unitymeshrenderer_ray_tracing_mode: (a: number, b: number) => void;
  readonly __wbg_set_unitymeshrenderer_receive_shadows: (a: number, b: number) => void;
  readonly __wbg_set_unitymeshrenderer_reflection_probe_usage: (a: number, b: number) => void;
  readonly __wbg_set_unitymeshrenderer_rendering_layer_mask: (a: number, b: number) => void;
  readonly __wbg_set_unitymeshrenderer_sorting_layer: (a: number, b: number) => void;
  readonly __wbg_set_unitymeshrenderer_sorting_layer_id: (a: number, b: number) => void;
  readonly __wbg_set_unitymeshrenderer_sorting_order: (a: number, b: number) => void;
  readonly __wbg_set_unitymeshrenderer_static_batch_info: (a: number, b: number) => void;
  readonly __wbg_set_unitymeshrenderer_static_batch_root: (a: number, b: number) => void;
  readonly __wbg_set_unitypptr_file_index: (a: number, b: number) => void;
  readonly __wbg_set_unitypptr_path_id: (a: number, b: bigint) => void;
  readonly __wbg_set_unityshader_name: (a: number, b: number, c: number) => void;
  readonly __wbg_set_unitystaticbatchinfo_first_submesh: (a: number, b: number) => void;
  readonly __wbg_set_unitystaticbatchinfo_submesh_count: (a: number, b: number) => void;
  readonly __wbg_set_unitystreaminginfo_path: (a: number, b: number, c: number) => void;
  readonly __wbg_set_unitysubmesh_base_vertex: (a: number, b: number) => void;
  readonly __wbg_set_unitysubmesh_first_vertex: (a: number, b: number) => void;
  readonly __wbg_set_unitysubmesh_index_count: (a: number, b: number) => void;
  readonly __wbg_set_unitysubmesh_local_aabb: (a: number, b: number) => void;
  readonly __wbg_set_unitysubmesh_topology: (a: number, b: number) => void;
  readonly __wbg_set_unitysubmesh_vertex_count: (a: number, b: number) => void;
  readonly __wbg_set_unitytexenv_offset: (a: number, b: number) => void;
  readonly __wbg_set_unitytexenv_scale: (a: number, b: number) => void;
  readonly __wbg_set_unitytexture2d_color_space: (a: number, b: number) => void;
  readonly __wbg_set_unitytexture2d_complete_image_size: (a: number, b: number) => void;
  readonly __wbg_set_unitytexture2d_data: (a: number, b: number, c: number) => void;
  readonly __wbg_set_unitytexture2d_downscale_fallback: (a: number, b: number) => void;
  readonly __wbg_set_unitytexture2d_forced_fallback_format: (a: number, b: number) => void;
  readonly __wbg_set_unitytexture2d_height: (a: number, b: number) => void;
  readonly __wbg_set_unitytexture2d_ignore_master_texture_limit: (a: number, b: number) => void;
  readonly __wbg_set_unitytexture2d_image_count: (a: number, b: number) => void;
  readonly __wbg_set_unitytexture2d_is_preprocessed: (a: number, b: number) => void;
  readonly __wbg_set_unitytexture2d_is_readable: (a: number, b: number) => void;
  readonly __wbg_set_unitytexture2d_lightmap_format: (a: number, b: number) => void;
  readonly __wbg_set_unitytexture2d_mip_count: (a: number, b: number) => void;
  readonly __wbg_set_unitytexture2d_name: (a: number, b: number, c: number) => void;
  readonly __wbg_set_unitytexture2d_streaming_mipmaps: (a: number, b: number) => void;
  readonly __wbg_set_unitytexture2d_streaming_mipmaps_priority: (a: number, b: number) => void;
  readonly __wbg_set_unitytexture2d_texture_dimension: (a: number, b: number) => void;
  readonly __wbg_set_unitytexture2d_texture_format: (a: number, b: number) => void;
  readonly __wbg_set_unitytexture2d_texture_settings: (a: number, b: number) => void;
  readonly __wbg_set_unitytexture2d_width: (a: number, b: number) => void;
  readonly __wbg_set_unitytransform_children: (a: number, b: number, c: number) => void;
  readonly __wbg_set_unitytransform_local_position: (a: number, b: number) => void;
  readonly __wbg_set_unitytransform_local_rotation: (a: number, b: number) => void;
  readonly __wbg_set_unitytransform_local_scale: (a: number, b: number) => void;
  readonly __wbg_set_unitytransform_parent: (a: number, b: number) => void;
  readonly __wbg_set_unityvertexdata_channels: (a: number, b: number, c: number) => void;
  readonly __wbg_set_vertexstreaminfo_divider_op: (a: number, b: number) => void;
  readonly __wbg_set_vertexstreaminfo_frequency: (a: number, b: number) => void;
  readonly __wbg_set_vertexstreaminfo_offset: (a: number, b: number) => void;
  readonly __wbg_set_vertexstreaminfo_stride: (a: number, b: number) => void;
  readonly __wbg_unitychannelinfo_free: (a: number, b: number) => void;
  readonly __wbg_unitycomponent_free: (a: number, b: number) => void;
  readonly __wbg_unitycompressedmesh_free: (a: number, b: number) => void;
  readonly __wbg_unitygameobject_free: (a: number, b: number) => void;
  readonly __wbg_unitygltexturesettings_free: (a: number, b: number) => void;
  readonly __wbg_unitymaterial_free: (a: number, b: number) => void;
  readonly __wbg_unitymesh_free: (a: number, b: number) => void;
  readonly __wbg_unitymeshfilter_free: (a: number, b: number) => void;
  readonly __wbg_unitymeshrenderer_free: (a: number, b: number) => void;
  readonly __wbg_unitypptr_free: (a: number, b: number) => void;
  readonly __wbg_unityscriptmapper_free: (a: number, b: number) => void;
  readonly __wbg_unityshader_free: (a: number, b: number) => void;
  readonly __wbg_unitystaticbatchinfo_free: (a: number, b: number) => void;
  readonly __wbg_unitystreaminginfo_free: (a: number, b: number) => void;
  readonly __wbg_unitysubmesh_free: (a: number, b: number) => void;
  readonly __wbg_unitytexenv_free: (a: number, b: number) => void;
  readonly __wbg_unitytexture2d_free: (a: number, b: number) => void;
  readonly __wbg_unitytransform_free: (a: number, b: number) => void;
  readonly __wbg_unityvertexdata_free: (a: number, b: number) => void;
  readonly __wbg_vertexstreaminfo_free: (a: number, b: number) => void;
  readonly unitygameobject_create: (a: number, b: number, c: number) => [number, number, number];
  readonly unitymaterial_create: (a: number, b: number, c: number) => [number, number, number];
  readonly unitymaterial_get_color_by_key: (a: number, b: number, c: number) => number;
  readonly unitymaterial_get_color_keys: (a: number) => [number, number];
  readonly unitymaterial_get_float_by_key: (a: number, b: number, c: number) => number;
  readonly unitymaterial_get_float_keys: (a: number) => [number, number];
  readonly unitymaterial_get_tex_env_by_key: (a: number, b: number, c: number) => number;
  readonly unitymaterial_get_tex_env_keys: (a: number) => [number, number];
  readonly unitymesh_create: (a: number, b: number, c: number) => [number, number, number];
  readonly unitymesh_get_channel_count: (a: number) => number;
  readonly unitymesh_get_channels: (a: number) => [number, number];
  readonly unitymesh_get_index_data: (a: number) => [number, number];
  readonly unitymesh_get_streams: (a: number) => [number, number];
  readonly unitymesh_get_vertex_data: (a: number) => [number, number];
  readonly unitymesh_set_vertex_data: (a: number, b: number, c: number) => void;
  readonly unitymesh_unpack_indices: (a: number) => [number, number];
  readonly unitymesh_unpack_normals: (a: number) => [number, number];
  readonly unitymesh_unpack_vertices: (a: number) => [number, number];
  readonly unitymeshfilter_create: (a: number, b: number, c: number) => [number, number, number];
  readonly unitymeshrenderer_create: (a: number, b: number, c: number) => [number, number, number];
  readonly unityscriptmapper_create: (a: number, b: number, c: number) => [number, number, number];
  readonly unityscriptmapper_get_shader_names: (a: number) => [number, number];
  readonly unityscriptmapper_get_shader_pointers: (a: number) => [number, number];
  readonly unityshader_create: (a: number, b: number, c: number) => [number, number, number];
  readonly unitytexture2d_create: (a: number, b: number, c: number) => [number, number, number];
  readonly unitytransform_create: (a: number, b: number, c: number) => [number, number, number];
  readonly unityvertexdata_create: (a: number, b: number, c: number) => [number, number, number];
  readonly __wbg_set_unityvertexdata_data: (a: number, b: number, c: number) => void;
  readonly __wbg_set_unitymeshrenderer_renderer_priority: (a: number, b: number) => void;
  readonly __wbg_set_unitystreaminginfo_offset: (a: number, b: bigint) => void;
  readonly __wbg_set_unitystreaminginfo_size: (a: number, b: number) => void;
  readonly __wbg_set_unitysubmesh_first_byte: (a: number, b: number) => void;
  readonly __wbg_set_unityvertexdata_vertex_count: (a: number, b: number) => void;
  readonly __wbg_set_vertexstreaminfo_channel_mask: (a: number, b: number) => void;
  readonly __wbg_get_unitymeshrenderer_game_object: (a: number) => number;
  readonly __wbg_get_unitytexenv_texture: (a: number) => number;
  readonly __wbg_get_unitytransform_game_object: (a: number) => number;
  readonly __wbg_get_unitytexture2d_streaming_info: (a: number) => number;
  readonly __wbg_set_unitytexture2d_streaming_info: (a: number, b: number) => void;
  readonly __wbg_get_unitystreaminginfo_size: (a: number) => number;
  readonly __wbg_get_unitysubmesh_first_byte: (a: number) => number;
  readonly __wbg_get_unityvertexdata_vertex_count: (a: number) => number;
  readonly __wbg_set_unitymeshfilter_game_object: (a: number, b: number) => void;
  readonly __wbg_set_unitymeshrenderer_game_object: (a: number, b: number) => void;
  readonly __wbg_set_unitytexenv_texture: (a: number, b: number) => void;
  readonly __wbg_set_unitytransform_game_object: (a: number, b: number) => void;
  readonly __wbg_get_unitystreaminginfo_offset: (a: number) => bigint;
  readonly __wbg_get_unitystreaminginfo_path: (a: number) => [number, number];
  readonly __wbg_halobitmapreader_free: (a: number, b: number) => void;
  readonly halobitmapreader_destroy: (a: number) => void;
  readonly halobitmapreader_get_and_convert_bitmap_data: (a: number, b: number, c: number) => [number, number];
  readonly halobitmapreader_new: (a: number, b: number) => number;
  readonly init_panic_hook: () => void;
  readonly __wbg_crunchtexture_free: (a: number, b: number) => void;
  readonly __wbg_ctshape_free: (a: number, b: number) => void;
  readonly __wbg_ctshapedrawinfo_free: (a: number, b: number) => void;
  readonly __wbg_get_ctshape_file_id: (a: number) => number;
  readonly __wbg_get_ctshape_length: (a: number) => number;
  readonly __wbg_get_ctshape_offset: (a: number) => number;
  readonly __wbg_get_ctshape_textures: (a: number) => [number, number];
  readonly __wbg_get_ctshapedrawinfo_display_list_addr: (a: number) => number;
  readonly __wbg_get_ctshapedrawinfo_display_list_size: (a: number) => number;
  readonly __wbg_get_ctshapedrawinfo_draw_type: (a: number) => number;
  readonly __wbg_get_ctshapedrawinfo_material_id: (a: number) => number;
  readonly __wbg_get_ctshapedrawinfo_texture_index: (a: number) => number;
  readonly __wbg_get_ctshapedrawinfo_unk_0x0c: (a: number) => number;
  readonly __wbg_get_ctshapedrawinfo_unk_0x10: (a: number) => number;
  readonly __wbg_get_ctshapedrawinfo_unk_0x14: (a: number) => number;
  readonly __wbg_get_ctshapedrawinfo_unk_0x1c: (a: number) => number;
  readonly __wbg_get_ctshapedrawinfo_unk_a: (a: number) => number;
  readonly __wbg_get_ctshapedrawinfo_unk_b: (a: number) => number;
  readonly __wbg_get_ctshapedrawinfo_unk_g: (a: number) => number;
  readonly __wbg_get_ctshapedrawinfo_unk_r: (a: number) => number;
  readonly __wbg_get_wowadtchunkdescriptor_alpha_texture: (a: number) => [number, number];
  readonly __wbg_get_wowadtchunkdescriptor_index_count: (a: number) => number;
  readonly __wbg_get_wowadtchunkdescriptor_index_offset: (a: number) => number;
  readonly __wbg_get_wowadtchunkdescriptor_shadow_texture: (a: number) => [number, number];
  readonly __wbg_get_wowadtchunkdescriptor_texture_layers: (a: number) => [number, number];
  readonly __wbg_get_wowadtchunktexturelayersettings_alpha_map_compressed: (a: number) => number;
  readonly __wbg_get_wowadtchunktexturelayersettings_animation_enabled: (a: number) => number;
  readonly __wbg_get_wowadtchunktexturelayersettings_overbright: (a: number) => number;
  readonly __wbg_get_wowadtchunktexturelayersettings_use_alpha_map: (a: number) => number;
  readonly __wbg_get_wowadtchunktexturelayersettings_use_cube_map_reflection: (a: number) => number;
  readonly __wbg_get_wowadtliquidlayer_extents: (a: number) => number;
  readonly __wbg_get_wowadtrenderresult_chunks: (a: number) => [number, number];
  readonly __wbg_get_wowadtrenderresult_extents: (a: number) => number;
  readonly __wbg_get_wowadtrenderresult_index_buffer: (a: number) => [number, number];
  readonly __wbg_get_wowadtrenderresult_vertex_buffer: (a: number) => [number, number];
  readonly __wbg_get_wowadtwmodefinition_doodad_set: (a: number) => number;
  readonly __wbg_get_wowadtwmodefinition_extents: (a: number) => number;
  readonly __wbg_get_wowadtwmodefinition_flags: (a: number) => number;
  readonly __wbg_get_wowadtwmodefinition_name_set: (a: number) => number;
  readonly __wbg_get_wowadtwmodefinition_position: (a: number) => number;
  readonly __wbg_get_wowadtwmodefinition_rotation: (a: number) => number;
  readonly __wbg_get_wowadtwmodefinition_scale: (a: number) => number;
  readonly __wbg_get_wowdoodad_flags: (a: number) => number;
  readonly __wbg_get_wowdoodad_position: (a: number) => number;
  readonly __wbg_get_wowdoodad_rotation: (a: number) => number;
  readonly __wbg_get_wowdoodad_scale: (a: number) => number;
  readonly __wbg_set_ctshape_file_id: (a: number, b: number) => void;
  readonly __wbg_set_ctshape_length: (a: number, b: number) => void;
  readonly __wbg_set_ctshape_offset: (a: number, b: number) => void;
  readonly __wbg_set_ctshape_textures: (a: number, b: number, c: number) => void;
  readonly __wbg_set_ctshapedrawinfo_display_list_addr: (a: number, b: number) => void;
  readonly __wbg_set_ctshapedrawinfo_display_list_size: (a: number, b: number) => void;
  readonly __wbg_set_ctshapedrawinfo_draw_type: (a: number, b: number) => void;
  readonly __wbg_set_ctshapedrawinfo_material_id: (a: number, b: number) => void;
  readonly __wbg_set_ctshapedrawinfo_texture_index: (a: number, b: number) => void;
  readonly __wbg_set_ctshapedrawinfo_unk_0x0c: (a: number, b: number) => void;
  readonly __wbg_set_ctshapedrawinfo_unk_0x10: (a: number, b: number) => void;
  readonly __wbg_set_ctshapedrawinfo_unk_0x14: (a: number, b: number) => void;
  readonly __wbg_set_ctshapedrawinfo_unk_0x1c: (a: number, b: number) => void;
  readonly __wbg_set_ctshapedrawinfo_unk_a: (a: number, b: number) => void;
  readonly __wbg_set_ctshapedrawinfo_unk_b: (a: number, b: number) => void;
  readonly __wbg_set_ctshapedrawinfo_unk_g: (a: number, b: number) => void;
  readonly __wbg_set_ctshapedrawinfo_unk_r: (a: number, b: number) => void;
  readonly __wbg_set_wowadtchunkdescriptor_alpha_texture: (a: number, b: number, c: number) => void;
  readonly __wbg_set_wowadtchunkdescriptor_index_count: (a: number, b: number) => void;
  readonly __wbg_set_wowadtchunkdescriptor_index_offset: (a: number, b: number) => void;
  readonly __wbg_set_wowadtchunkdescriptor_shadow_texture: (a: number, b: number, c: number) => void;
  readonly __wbg_set_wowadtchunkdescriptor_texture_layers: (a: number, b: number, c: number) => void;
  readonly __wbg_set_wowadtchunktexturelayersettings_alpha_map_compressed: (a: number, b: number) => void;
  readonly __wbg_set_wowadtchunktexturelayersettings_animation_enabled: (a: number, b: number) => void;
  readonly __wbg_set_wowadtchunktexturelayersettings_overbright: (a: number, b: number) => void;
  readonly __wbg_set_wowadtchunktexturelayersettings_use_alpha_map: (a: number, b: number) => void;
  readonly __wbg_set_wowadtchunktexturelayersettings_use_cube_map_reflection: (a: number, b: number) => void;
  readonly __wbg_set_wowadtliquidlayer_extents: (a: number, b: number) => void;
  readonly __wbg_set_wowadtrenderresult_chunks: (a: number, b: number, c: number) => void;
  readonly __wbg_set_wowadtrenderresult_extents: (a: number, b: number) => void;
  readonly __wbg_set_wowadtrenderresult_index_buffer: (a: number, b: number, c: number) => void;
  readonly __wbg_set_wowadtrenderresult_vertex_buffer: (a: number, b: number, c: number) => void;
  readonly __wbg_set_wowadtwmodefinition_doodad_set: (a: number, b: number) => void;
  readonly __wbg_set_wowadtwmodefinition_extents: (a: number, b: number) => void;
  readonly __wbg_set_wowadtwmodefinition_flags: (a: number, b: number) => void;
  readonly __wbg_set_wowadtwmodefinition_name_set: (a: number, b: number) => void;
  readonly __wbg_set_wowadtwmodefinition_position: (a: number, b: number) => void;
  readonly __wbg_set_wowadtwmodefinition_rotation: (a: number, b: number) => void;
  readonly __wbg_set_wowadtwmodefinition_scale: (a: number, b: number) => void;
  readonly __wbg_set_wowdoodad_flags: (a: number, b: number) => void;
  readonly __wbg_set_wowdoodad_position: (a: number, b: number) => void;
  readonly __wbg_set_wowdoodad_rotation: (a: number, b: number) => void;
  readonly __wbg_set_wowdoodad_scale: (a: number, b: number) => void;
  readonly __wbg_wowadt_free: (a: number, b: number) => void;
  readonly __wbg_wowadtchunkdescriptor_free: (a: number, b: number) => void;
  readonly __wbg_wowadtchunktexturelayer_free: (a: number, b: number) => void;
  readonly __wbg_wowadtchunktexturelayersettings_free: (a: number, b: number) => void;
  readonly __wbg_wowadtliquidlayer_free: (a: number, b: number) => void;
  readonly __wbg_wowadtrenderresult_free: (a: number, b: number) => void;
  readonly __wbg_wowadtvboinfo_free: (a: number, b: number) => void;
  readonly __wbg_wowadtwmodefinition_free: (a: number, b: number) => void;
  readonly __wbg_wowdoodad_free: (a: number, b: number) => void;
  readonly crunchtexture_decode_level: (a: number, b: number, c: number, d: number) => [number, number, number, number];
  readonly crunchtexture_get_num_levels: (a: number) => number;
  readonly crunchtexture_new: (a: number, b: number) => [number, number, number];
  readonly ctshape_bounding_radius: (a: number) => number;
  readonly ctshape_clr_loc: (a: number, b: number) => number;
  readonly ctshape_dbg_offs: (a: number) => [number, number];
  readonly ctshape_default_material_id: (a: number) => number;
  readonly ctshape_display_list_loc: (a: number) => number;
  readonly ctshape_display_list_offs: (a: number) => number;
  readonly ctshape_draw_list_loc: (a: number) => number;
  readonly ctshape_header_loc: (a: number) => number;
  readonly ctshape_nrm_loc: (a: number) => number;
  readonly ctshape_num_opaque_draws: (a: number) => number;
  readonly ctshape_num_transparent_draws: (a: number) => number;
  readonly ctshape_num_unk_draws: (a: number) => number;
  readonly ctshape_parse_draw_data: (a: number, b: number, c: number) => [number, number, number, number];
  readonly ctshape_pos_and_scale: (a: number) => [number, number];
  readonly ctshape_pos_loc: (a: number) => number;
  readonly ctshape_tex_loc: (a: number, b: number) => number;
  readonly deflate_decompress: (a: number, b: number) => [number, number];
  readonly deflate_raw_decompress: (a: number, b: number) => [number, number];
  readonly lz4_decompress: (a: number, b: number, c: number) => [number, number];
  readonly lzma_decompress: (a: number, b: number, c: number, d: number, e: number, f: number, g: bigint) => [number, number];
  readonly wowadt_append_lod_obj_adt: (a: number, b: number, c: number) => [number, number];
  readonly wowadt_append_obj_adt: (a: number, b: number, c: number) => [number, number];
  readonly wowadt_append_tex_adt: (a: number, b: number, c: number) => [number, number];
  readonly wowadt_get_doodads: (a: number, b: number) => [number, number];
  readonly wowadt_get_model_file_ids: (a: number, b: number) => [number, number];
  readonly wowadt_get_render_result: (a: number, b: number, c: number) => number;
  readonly wowadt_get_texture_file_ids: (a: number) => [number, number];
  readonly wowadt_get_vbo_info: () => number;
  readonly wowadt_get_wmo_defs: (a: number, b: number) => [number, number];
  readonly wowadt_new: (a: number, b: number) => [number, number, number];
  readonly wowadt_take_chunk_liquid_data: (a: number, b: number) => [number, number];
  readonly wowadtchunktexturelayer_get_settings: (a: number) => number;
  readonly wowadtliquidlayer_get_liquid_object_id: (a: number) => number;
  readonly wowadtliquidlayer_get_liquid_type: (a: number) => number;
  readonly wowadtliquidlayer_take_indices: (a: number) => [number, number];
  readonly wowadtliquidlayer_take_vertices: (a: number) => [number, number];
  readonly wowadtrenderresult_take_index_buffer: (a: number) => [number, number];
  readonly wowadtrenderresult_take_vertex_buffer: (a: number) => [number, number];
  readonly __wbg_set_wowadtchunktexturelayer_effect_id: (a: number, b: number) => void;
  readonly __wbg_set_wowadtchunktexturelayer_offset_in_mcal: (a: number, b: number) => void;
  readonly __wbg_set_wowadtchunktexturelayer_settings: (a: number, b: number) => void;
  readonly __wbg_set_wowadtchunktexturelayer_texture_index: (a: number, b: number) => void;
  readonly __wbg_set_wowadtchunktexturelayersettings_animation_rotation: (a: number, b: number) => void;
  readonly __wbg_set_wowadtchunktexturelayersettings_animation_speed: (a: number, b: number) => void;
  readonly __wbg_set_wowadtvboinfo_color_offset: (a: number, b: number) => void;
  readonly __wbg_set_wowadtvboinfo_lighting_offset: (a: number, b: number) => void;
  readonly __wbg_set_wowadtvboinfo_normal_offset: (a: number, b: number) => void;
  readonly __wbg_set_wowadtvboinfo_stride: (a: number, b: number) => void;
  readonly __wbg_set_wowadtvboinfo_vertex_offset: (a: number, b: number) => void;
  readonly __wbg_set_wowadtwmodefinition_name_id: (a: number, b: number) => void;
  readonly __wbg_set_wowadtwmodefinition_unique_id: (a: number, b: number) => void;
  readonly __wbg_set_wowdoodad_name_id: (a: number, b: number) => void;
  readonly __wbg_set_wowdoodad_unique_id: (a: number, b: number) => void;
  readonly __wbg_get_wowadtchunktexturelayer_effect_id: (a: number) => number;
  readonly __wbg_get_wowadtchunktexturelayer_offset_in_mcal: (a: number) => number;
  readonly __wbg_get_wowadtchunktexturelayer_settings: (a: number) => number;
  readonly __wbg_get_wowadtchunktexturelayer_texture_index: (a: number) => number;
  readonly __wbg_get_wowadtchunktexturelayersettings_animation_rotation: (a: number) => number;
  readonly __wbg_get_wowadtchunktexturelayersettings_animation_speed: (a: number) => number;
  readonly __wbg_get_wowadtvboinfo_color_offset: (a: number) => number;
  readonly __wbg_get_wowadtvboinfo_lighting_offset: (a: number) => number;
  readonly __wbg_get_wowadtvboinfo_normal_offset: (a: number) => number;
  readonly __wbg_get_wowadtvboinfo_stride: (a: number) => number;
  readonly __wbg_get_wowadtvboinfo_vertex_offset: (a: number) => number;
  readonly __wbg_get_wowadtwmodefinition_name_id: (a: number) => number;
  readonly __wbg_get_wowadtwmodefinition_unique_id: (a: number) => number;
  readonly __wbg_get_wowdoodad_name_id: (a: number) => number;
  readonly __wbg_get_wowdoodad_unique_id: (a: number) => number;
  readonly __wbg_blpheader_free: (a: number, b: number) => void;
  readonly __wbg_ctfileloc_free: (a: number, b: number) => void;
  readonly __wbg_ctfilestore_free: (a: number, b: number) => void;
  readonly __wbg_get_blpheader_alpha_bit_depth: (a: number) => number;
  readonly __wbg_get_blpheader_color_encoding: (a: number) => number;
  readonly __wbg_get_blpheader_has_mips: (a: number) => number;
  readonly __wbg_get_blpheader_height: (a: number) => number;
  readonly __wbg_get_blpheader_preferred_format: (a: number) => number;
  readonly __wbg_get_blpheader_width: (a: number) => number;
  readonly __wbg_get_ctfileloc_file_id: (a: number) => number;
  readonly __wbg_get_ctfileloc_length: (a: number) => number;
  readonly __wbg_get_ctfileloc_offset: (a: number) => number;
  readonly __wbg_get_wowblp_header: (a: number) => number;
  readonly __wbg_get_wowm2_flags: (a: number) => number;
  readonly __wbg_get_wowm2_materials: (a: number) => [number, number];
  readonly __wbg_get_wowm2_name: (a: number) => [number, number];
  readonly __wbg_get_wowm2_skin_ids: (a: number) => [number, number];
  readonly __wbg_get_wowm2_texture_ids: (a: number) => [number, number];
  readonly __wbg_get_wowm2boneflags_cylindrical_billboard_lock_x: (a: number) => number;
  readonly __wbg_get_wowm2boneflags_cylindrical_billboard_lock_y: (a: number) => number;
  readonly __wbg_get_wowm2boneflags_cylindrical_billboard_lock_z: (a: number) => number;
  readonly __wbg_get_wowm2boneflags_ignore_parent_rotation: (a: number) => number;
  readonly __wbg_get_wowm2boneflags_ignore_parent_scale: (a: number) => number;
  readonly __wbg_get_wowm2boneflags_ignore_parent_translate: (a: number) => number;
  readonly __wbg_get_wowm2boneflags_spherical_billboard: (a: number) => number;
  readonly __wbg_get_wowm2legacytexture_filename: (a: number) => [number, number];
  readonly __wbg_get_wowm2legacytexture_flags: (a: number) => number;
  readonly __wbg_get_wowm2material_blending_mode: (a: number) => number;
  readonly __wbg_get_wowm2material_flags: (a: number) => number;
  readonly __wbg_get_wowmodelbatch_color_index: (a: number) => number;
  readonly __wbg_get_wowmodelbatch_flags: (a: number) => number;
  readonly __wbg_get_wowmodelbatch_geoset_index: (a: number) => number;
  readonly __wbg_get_wowmodelbatch_material_index: (a: number) => number;
  readonly __wbg_get_wowmodelbatch_material_layer: (a: number) => number;
  readonly __wbg_get_wowmodelbatch_priority_plane: (a: number) => number;
  readonly __wbg_get_wowmodelbatch_shader_id: (a: number) => number;
  readonly __wbg_get_wowmodelbatch_texture_combo_index: (a: number) => number;
  readonly __wbg_get_wowmodelbatch_texture_coord_combo_index: (a: number) => number;
  readonly __wbg_get_wowmodelbatch_texture_count: (a: number) => number;
  readonly __wbg_get_wowmodelbatch_texture_transform_combo_index: (a: number) => number;
  readonly __wbg_get_wowmodelbatch_texture_weight_combo_index: (a: number) => number;
  readonly __wbg_get_wowsheepfileentry_size_bytes: (a: number) => number;
  readonly __wbg_get_wowsheepfileentry_start_bytes: (a: number) => number;
  readonly __wbg_get_wowskin_batches: (a: number) => [number, number];
  readonly __wbg_get_wowskin_submeshes: (a: number) => [number, number];
  readonly __wbg_get_wowskinsubmesh_bone_combo_index: (a: number) => number;
  readonly __wbg_get_wowskinsubmesh_bone_count: (a: number) => number;
  readonly __wbg_get_wowskinsubmesh_bone_influences: (a: number) => number;
  readonly __wbg_get_wowskinsubmesh_center_bone_index: (a: number) => number;
  readonly __wbg_get_wowskinsubmesh_center_position: (a: number) => number;
  readonly __wbg_get_wowskinsubmesh_index_count: (a: number) => number;
  readonly __wbg_get_wowskinsubmesh_index_start: (a: number) => number;
  readonly __wbg_get_wowskinsubmesh_level: (a: number) => number;
  readonly __wbg_get_wowskinsubmesh_skin_submesh_id: (a: number) => number;
  readonly __wbg_get_wowskinsubmesh_sort_center_position: (a: number) => number;
  readonly __wbg_get_wowskinsubmesh_sort_radius: (a: number) => number;
  readonly __wbg_get_wowskinsubmesh_vertex_count: (a: number) => number;
  readonly __wbg_get_wowskinsubmesh_vertex_start: (a: number) => number;
  readonly __wbg_set_blpheader_alpha_bit_depth: (a: number, b: number) => void;
  readonly __wbg_set_blpheader_color_encoding: (a: number, b: number) => void;
  readonly __wbg_set_blpheader_has_mips: (a: number, b: number) => void;
  readonly __wbg_set_blpheader_height: (a: number, b: number) => void;
  readonly __wbg_set_blpheader_preferred_format: (a: number, b: number) => void;
  readonly __wbg_set_blpheader_width: (a: number, b: number) => void;
  readonly __wbg_set_ctfileloc_file_id: (a: number, b: number) => void;
  readonly __wbg_set_ctfileloc_length: (a: number, b: number) => void;
  readonly __wbg_set_ctfileloc_offset: (a: number, b: number) => void;
  readonly __wbg_set_wowblp_header: (a: number, b: number) => void;
  readonly __wbg_set_wowm2_flags: (a: number, b: number) => void;
  readonly __wbg_set_wowm2_materials: (a: number, b: number, c: number) => void;
  readonly __wbg_set_wowm2_name: (a: number, b: number, c: number) => void;
  readonly __wbg_set_wowm2_skin_ids: (a: number, b: number, c: number) => void;
  readonly __wbg_set_wowm2_texture_ids: (a: number, b: number, c: number) => void;
  readonly __wbg_set_wowm2boneflags_cylindrical_billboard_lock_x: (a: number, b: number) => void;
  readonly __wbg_set_wowm2boneflags_cylindrical_billboard_lock_y: (a: number, b: number) => void;
  readonly __wbg_set_wowm2boneflags_cylindrical_billboard_lock_z: (a: number, b: number) => void;
  readonly __wbg_set_wowm2boneflags_ignore_parent_rotation: (a: number, b: number) => void;
  readonly __wbg_set_wowm2boneflags_ignore_parent_scale: (a: number, b: number) => void;
  readonly __wbg_set_wowm2boneflags_ignore_parent_translate: (a: number, b: number) => void;
  readonly __wbg_set_wowm2boneflags_spherical_billboard: (a: number, b: number) => void;
  readonly __wbg_set_wowm2legacytexture_filename: (a: number, b: number, c: number) => void;
  readonly __wbg_set_wowm2legacytexture_flags: (a: number, b: number) => void;
  readonly __wbg_set_wowm2material_blending_mode: (a: number, b: number) => void;
  readonly __wbg_set_wowm2material_flags: (a: number, b: number) => void;
  readonly __wbg_set_wowmodelbatch_color_index: (a: number, b: number) => void;
  readonly __wbg_set_wowmodelbatch_flags: (a: number, b: number) => void;
  readonly __wbg_set_wowmodelbatch_geoset_index: (a: number, b: number) => void;
  readonly __wbg_set_wowmodelbatch_material_index: (a: number, b: number) => void;
  readonly __wbg_set_wowmodelbatch_material_layer: (a: number, b: number) => void;
  readonly __wbg_set_wowmodelbatch_priority_plane: (a: number, b: number) => void;
  readonly __wbg_set_wowmodelbatch_shader_id: (a: number, b: number) => void;
  readonly __wbg_set_wowmodelbatch_texture_combo_index: (a: number, b: number) => void;
  readonly __wbg_set_wowmodelbatch_texture_coord_combo_index: (a: number, b: number) => void;
  readonly __wbg_set_wowmodelbatch_texture_count: (a: number, b: number) => void;
  readonly __wbg_set_wowmodelbatch_texture_transform_combo_index: (a: number, b: number) => void;
  readonly __wbg_set_wowmodelbatch_texture_weight_combo_index: (a: number, b: number) => void;
  readonly __wbg_set_wowsheepfileentry_size_bytes: (a: number, b: number) => void;
  readonly __wbg_set_wowsheepfileentry_start_bytes: (a: number, b: number) => void;
  readonly __wbg_set_wowskin_batches: (a: number, b: number, c: number) => void;
  readonly __wbg_set_wowskin_submeshes: (a: number, b: number, c: number) => void;
  readonly __wbg_set_wowskinsubmesh_bone_combo_index: (a: number, b: number) => void;
  readonly __wbg_set_wowskinsubmesh_bone_count: (a: number, b: number) => void;
  readonly __wbg_set_wowskinsubmesh_bone_influences: (a: number, b: number) => void;
  readonly __wbg_set_wowskinsubmesh_center_bone_index: (a: number, b: number) => void;
  readonly __wbg_set_wowskinsubmesh_center_position: (a: number, b: number) => void;
  readonly __wbg_set_wowskinsubmesh_index_count: (a: number, b: number) => void;
  readonly __wbg_set_wowskinsubmesh_index_start: (a: number, b: number) => void;
  readonly __wbg_set_wowskinsubmesh_level: (a: number, b: number) => void;
  readonly __wbg_set_wowskinsubmesh_skin_submesh_id: (a: number, b: number) => void;
  readonly __wbg_set_wowskinsubmesh_sort_center_position: (a: number, b: number) => void;
  readonly __wbg_set_wowskinsubmesh_sort_radius: (a: number, b: number) => void;
  readonly __wbg_set_wowskinsubmesh_vertex_count: (a: number, b: number) => void;
  readonly __wbg_set_wowskinsubmesh_vertex_start: (a: number, b: number) => void;
  readonly __wbg_wowblp_free: (a: number, b: number) => void;
  readonly __wbg_wowblpmipmetadata_free: (a: number, b: number) => void;
  readonly __wbg_wowm2_free: (a: number, b: number) => void;
  readonly __wbg_wowm2animationmanager_free: (a: number, b: number) => void;
  readonly __wbg_wowm2boneflags_free: (a: number, b: number) => void;
  readonly __wbg_wowm2legacytexture_free: (a: number, b: number) => void;
  readonly __wbg_wowm2material_free: (a: number, b: number) => void;
  readonly __wbg_wowm2materialflags_free: (a: number, b: number) => void;
  readonly __wbg_wowmodelbatch_free: (a: number, b: number) => void;
  readonly __wbg_wowsheepfileentry_free: (a: number, b: number) => void;
  readonly __wbg_wowsheepfilemanager_free: (a: number, b: number) => void;
  readonly __wbg_wowskin_free: (a: number, b: number) => void;
  readonly __wbg_wowskinsubmesh_free: (a: number, b: number) => void;
  readonly ctfilestore_append_archive: (a: number, b: number, c: number, d: number, e: number) => [number, number];
  readonly ctfilestore_append_file: (a: number, b: number, c: number, d: number, e: number) => [number, number];
  readonly ctfilestore_get_shape: (a: number, b: number, c: number) => number;
  readonly ctfilestore_get_texture: (a: number, b: number, c: number) => number;
  readonly ctfilestore_list_shapes: (a: number) => [number, number];
  readonly ctfilestore_list_textures: (a: number) => [number, number];
  readonly ctfilestore_new: () => number;
  readonly wowblp_get_mip_data: (a: number, b: number) => [number, number, number, number];
  readonly wowblp_get_num_mips: (a: number) => number;
  readonly wowblp_get_texture_data: (a: number, b: number, c: number) => [number, number, number, number];
  readonly wowblp_new: (a: number, b: number) => [number, number, number];
  readonly wowm2_get_bounding_box: (a: number) => number;
  readonly wowm2_get_bounding_radius: (a: number) => number;
  readonly wowm2_get_txac_value: (a: number, b: number) => number;
  readonly wowm2_get_vertex_stride: () => number;
  readonly wowm2_new: (a: number, b: number) => [number, number, number];
  readonly wowm2_take_animation_manager: (a: number) => number;
  readonly wowm2_take_bone_lookup: (a: number) => [number, number];
  readonly wowm2_take_legacy_textures: (a: number) => [number, number];
  readonly wowm2_take_particle_emitters: (a: number) => [number, number];
  readonly wowm2_take_texture_lookup: (a: number) => [number, number];
  readonly wowm2_take_texture_transform_lookup: (a: number) => [number, number];
  readonly wowm2_take_texture_transparency_lookup: (a: number) => [number, number];
  readonly wowm2_take_vertex_data: (a: number) => [number, number];
  readonly wowm2animationmanager_get_bone_flags: (a: number) => [number, number];
  readonly wowm2animationmanager_get_bone_parents: (a: number) => [number, number];
  readonly wowm2animationmanager_get_bone_pivots: (a: number) => [number, number];
  readonly wowm2animationmanager_get_light_bones: (a: number) => [number, number];
  readonly wowm2animationmanager_get_light_positions: (a: number) => [number, number];
  readonly wowm2animationmanager_get_num_bones: (a: number) => number;
  readonly wowm2animationmanager_get_num_colors: (a: number) => number;
  readonly wowm2animationmanager_get_num_lights: (a: number) => number;
  readonly wowm2animationmanager_get_num_texture_weights: (a: number) => number;
  readonly wowm2animationmanager_get_num_transformations: (a: number) => number;
  readonly wowm2animationmanager_get_sequence_ids: (a: number) => [number, number];
  readonly wowm2animationmanager_set_sequence_id: (a: number, b: number) => void;
  readonly wowm2animationmanager_update: (a: number, b: number) => void;
  readonly wowm2animationmanager_update_bones: (a: number, b: any, c: any, d: any) => void;
  readonly wowm2animationmanager_update_lights: (a: number, b: any, c: any, d: any, e: any, f: any) => void;
  readonly wowm2animationmanager_update_textures: (a: number, b: any, c: any, d: any, e: any) => void;
  readonly wowm2animationmanager_update_vertex_colors: (a: number, b: any) => void;
  readonly wowm2boneflags_new: (a: number) => number;
  readonly wowm2materialflags_new: (a: number) => number;
  readonly wowmodelbatch_get_pixel_shader: (a: number) => number;
  readonly wowmodelbatch_get_vertex_shader: (a: number) => number;
  readonly wowsheepfilemanager_get_file_id: (a: number, b: number) => number;
  readonly wowsheepfilemanager_get_file_name: (a: number, b: number, c: number) => number;
  readonly wowsheepfilemanager_new: (a: number, b: number) => [number, number, number];
  readonly wowskin_new: (a: number, b: number) => [number, number, number];
  readonly wowskin_take_indices: (a: number) => [number, number];
  readonly wowskinsubmesh_get_index_start: (a: number) => number;
  readonly __wbg_set_wowsheepfileentry_datafile_name: (a: number, b: number, c: number) => void;
  readonly __wbg_get_wowm2materialflags_depth_tested: (a: number) => number;
  readonly __wbg_get_wowm2materialflags_depth_write: (a: number) => number;
  readonly __wbg_get_wowm2materialflags_two_sided: (a: number) => number;
  readonly __wbg_get_wowm2materialflags_unfogged: (a: number) => number;
  readonly __wbg_get_wowm2materialflags_unlit: (a: number) => number;
  readonly __wbg_get_wowmodelbatch_skin_submesh_index: (a: number) => number;
  readonly __wbg_set_wowm2materialflags_depth_tested: (a: number, b: number) => void;
  readonly __wbg_set_wowm2materialflags_depth_write: (a: number, b: number) => void;
  readonly __wbg_set_wowm2materialflags_two_sided: (a: number, b: number) => void;
  readonly __wbg_set_wowm2materialflags_unfogged: (a: number, b: number) => void;
  readonly __wbg_set_wowm2materialflags_unlit: (a: number, b: number) => void;
  readonly __wbg_set_wowblpmipmetadata_offset: (a: number, b: number) => void;
  readonly __wbg_set_wowblpmipmetadata_size: (a: number, b: number) => void;
  readonly __wbg_set_wowsheepfileentry_file_id: (a: number, b: number) => void;
  readonly __wbg_get_wowblpmipmetadata_offset: (a: number) => number;
  readonly __wbg_get_wowblpmipmetadata_size: (a: number) => number;
  readonly __wbg_get_wowsheepfileentry_file_id: (a: number) => number;
  readonly __wbg_get_wowsheepfileentry_datafile_name: (a: number) => [number, number];
  readonly __wbg_set_wowmodelbatch_skin_submesh_index: (a: number, b: number) => void;
  readonly __wbg_get_wowareainfo_async_id: (a: number) => number;
  readonly __wbg_get_wowareainfo_flags: (a: number) => number;
  readonly __wbg_get_wowglobalwmodefinition_doodad_set: (a: number) => number;
  readonly __wbg_get_wowglobalwmodefinition_extents: (a: number) => number;
  readonly __wbg_get_wowglobalwmodefinition_flags: (a: number) => number;
  readonly __wbg_get_wowglobalwmodefinition_name_id: (a: number) => number;
  readonly __wbg_get_wowglobalwmodefinition_name_set: (a: number) => number;
  readonly __wbg_get_wowglobalwmodefinition_position: (a: number) => number;
  readonly __wbg_get_wowglobalwmodefinition_rotation: (a: number) => number;
  readonly __wbg_get_wowglobalwmodefinition_unique_id: (a: number) => number;
  readonly __wbg_get_wowmapfiledataids_lod_adt: (a: number) => number;
  readonly __wbg_get_wowmapfiledataids_map_texture: (a: number) => number;
  readonly __wbg_get_wowmapfiledataids_obj1_adt: (a: number) => number;
  readonly __wbg_get_wowmapfiledataids_tex0_adt: (a: number) => number;
  readonly __wbg_get_wowwdt_global_wmo: (a: number) => number;
  readonly __wbg_get_wowwdt_header: (a: number) => number;
  readonly __wbg_set_wowareainfo_async_id: (a: number, b: number) => void;
  readonly __wbg_set_wowareainfo_flags: (a: number, b: number) => void;
  readonly __wbg_set_wowglobalwmodefinition_doodad_set: (a: number, b: number) => void;
  readonly __wbg_set_wowglobalwmodefinition_extents: (a: number, b: number) => void;
  readonly __wbg_set_wowglobalwmodefinition_flags: (a: number, b: number) => void;
  readonly __wbg_set_wowglobalwmodefinition_name_id: (a: number, b: number) => void;
  readonly __wbg_set_wowglobalwmodefinition_name_set: (a: number, b: number) => void;
  readonly __wbg_set_wowglobalwmodefinition_position: (a: number, b: number) => void;
  readonly __wbg_set_wowglobalwmodefinition_rotation: (a: number, b: number) => void;
  readonly __wbg_set_wowglobalwmodefinition_unique_id: (a: number, b: number) => void;
  readonly __wbg_set_wowmapfiledataids_lod_adt: (a: number, b: number) => void;
  readonly __wbg_set_wowmapfiledataids_map_texture: (a: number, b: number) => void;
  readonly __wbg_set_wowmapfiledataids_obj1_adt: (a: number, b: number) => void;
  readonly __wbg_set_wowmapfiledataids_tex0_adt: (a: number, b: number) => void;
  readonly __wbg_set_wowwdt_global_wmo: (a: number, b: number) => void;
  readonly __wbg_set_wowwdt_header: (a: number, b: number) => void;
  readonly __wbg_wowareainfo_free: (a: number, b: number) => void;
  readonly __wbg_wowglobalwmodefinition_free: (a: number, b: number) => void;
  readonly __wbg_wowmapfiledataids_free: (a: number, b: number) => void;
  readonly __wbg_wowmphd_free: (a: number, b: number) => void;
  readonly __wbg_wowwdt_free: (a: number, b: number) => void;
  readonly tegra_deswizzle: (a: number, b: number, c: number, d: number, e: number, f: number, g: number, h: number, i: number, j: number, k: number) => [number, number];
  readonly tegra_deswizzled_size: (a: number, b: number, c: number, d: number, e: number, f: number, g: number, h: number, i: number) => number;
  readonly wowareainfo_is_all_water: (a: number) => number;
  readonly wowareainfo_is_loaded: (a: number) => number;
  readonly wowwdt_adt_has_big_alpha: (a: number) => number;
  readonly wowwdt_adt_has_height_texturing: (a: number) => number;
  readonly wowwdt_adt_has_mccv: (a: number) => number;
  readonly wowwdt_get_all_map_data: (a: number) => [number, number];
  readonly wowwdt_get_loaded_map_data: (a: number) => [number, number];
  readonly wowwdt_new: (a: number, b: number) => [number, number, number];
  readonly wowwdt_wdt_uses_global_map_obj: (a: number) => number;
  readonly yaz0dec: (a: number, b: number) => [number, number];
  readonly __wbg_set_wowmapfiledataids_map_texture_n: (a: number, b: number) => void;
  readonly __wbg_set_wowmapfiledataids_minimap_texture: (a: number, b: number) => void;
  readonly __wbg_set_wowmapfiledataids_obj0_adt: (a: number, b: number) => void;
  readonly __wbg_set_wowmapfiledataids_root_adt: (a: number, b: number) => void;
  readonly __wbg_set_wowmphd_flags: (a: number, b: number) => void;
  readonly __wbg_set_wowmphd_fogs_file_data_id: (a: number, b: number) => void;
  readonly __wbg_set_wowmphd_lgt_file_data_id: (a: number, b: number) => void;
  readonly __wbg_set_wowmphd_mpv_file_data_id: (a: number, b: number) => void;
  readonly __wbg_set_wowmphd_occ_file_data_id: (a: number, b: number) => void;
  readonly __wbg_set_wowmphd_pd4_file_data_id: (a: number, b: number) => void;
  readonly __wbg_set_wowmphd_tex_file_data_id: (a: number, b: number) => void;
  readonly __wbg_set_wowmphd_wdl_file_data_id: (a: number, b: number) => void;
  readonly __wbg_get_wowmapfiledataids_map_texture_n: (a: number) => number;
  readonly __wbg_get_wowmapfiledataids_minimap_texture: (a: number) => number;
  readonly __wbg_get_wowmapfiledataids_obj0_adt: (a: number) => number;
  readonly __wbg_get_wowmapfiledataids_root_adt: (a: number) => number;
  readonly __wbg_get_wowmphd_flags: (a: number) => number;
  readonly __wbg_get_wowmphd_fogs_file_data_id: (a: number) => number;
  readonly __wbg_get_wowmphd_lgt_file_data_id: (a: number) => number;
  readonly __wbg_get_wowmphd_mpv_file_data_id: (a: number) => number;
  readonly __wbg_get_wowmphd_occ_file_data_id: (a: number) => number;
  readonly __wbg_get_wowmphd_pd4_file_data_id: (a: number) => number;
  readonly __wbg_get_wowmphd_tex_file_data_id: (a: number) => number;
  readonly __wbg_get_wowmphd_wdl_file_data_id: (a: number) => number;
  readonly __wbg_get_wowm2particleemitter_alpha_test: (a: number) => number;
  readonly __wbg_get_wowm2particleemitter_blend_mode: (a: number) => number;
  readonly __wbg_get_wowm2particleemitter_bone: (a: number) => number;
  readonly __wbg_get_wowm2particleemitter_frag_shader_type: (a: number) => number;
  readonly __wbg_get_wowm2particleemitter_max_particles: (a: number) => number;
  readonly __wbg_get_wowm2particleemitter_params: (a: number) => number;
  readonly __wbg_get_wowm2particleemitter_tex_scale_x: (a: number) => number;
  readonly __wbg_get_wowm2particleemitter_tex_scale_y: (a: number) => number;
  readonly __wbg_get_wowm2particleemitterparams_emission_area_length: (a: number) => number;
  readonly __wbg_get_wowm2particleemitterparams_emission_area_width: (a: number) => number;
  readonly __wbg_get_wowm2particleemitterparams_emission_rate: (a: number) => number;
  readonly __wbg_get_wowm2particleemitterparams_emission_speed: (a: number) => number;
  readonly __wbg_get_wowm2particleemitterparams_enabled: (a: number) => number;
  readonly __wbg_get_wowm2particleemitterparams_horizontal_range: (a: number) => number;
  readonly __wbg_get_wowm2particleemitterparams_lifespan: (a: number) => number;
  readonly __wbg_get_wowm2particleemitterparams_speed_variation: (a: number) => number;
  readonly __wbg_get_wowm2particleemitterparams_vertical_range: (a: number) => number;
  readonly __wbg_get_wowm2particleemitterparams_z_source: (a: number) => number;
  readonly __wbg_set_wowm2particleemitter_alpha_test: (a: number, b: number) => void;
  readonly __wbg_set_wowm2particleemitter_blend_mode: (a: number, b: number) => void;
  readonly __wbg_set_wowm2particleemitter_bone: (a: number, b: number) => void;
  readonly __wbg_set_wowm2particleemitter_frag_shader_type: (a: number, b: number) => void;
  readonly __wbg_set_wowm2particleemitter_max_particles: (a: number, b: number) => void;
  readonly __wbg_set_wowm2particleemitter_params: (a: number, b: number) => void;
  readonly __wbg_set_wowm2particleemitter_tex_scale_x: (a: number, b: number) => void;
  readonly __wbg_set_wowm2particleemitter_tex_scale_y: (a: number, b: number) => void;
  readonly __wbg_set_wowm2particleemitterparams_emission_area_length: (a: number, b: number) => void;
  readonly __wbg_set_wowm2particleemitterparams_emission_area_width: (a: number, b: number) => void;
  readonly __wbg_set_wowm2particleemitterparams_emission_rate: (a: number, b: number) => void;
  readonly __wbg_set_wowm2particleemitterparams_emission_speed: (a: number, b: number) => void;
  readonly __wbg_set_wowm2particleemitterparams_enabled: (a: number, b: number) => void;
  readonly __wbg_set_wowm2particleemitterparams_horizontal_range: (a: number, b: number) => void;
  readonly __wbg_set_wowm2particleemitterparams_lifespan: (a: number, b: number) => void;
  readonly __wbg_set_wowm2particleemitterparams_speed_variation: (a: number, b: number) => void;
  readonly __wbg_set_wowm2particleemitterparams_vertical_range: (a: number, b: number) => void;
  readonly __wbg_set_wowm2particleemitterparams_z_source: (a: number, b: number) => void;
  readonly __wbg_wowm2particleemitter_free: (a: number, b: number) => void;
  readonly __wbg_wowm2particleemitterparams_free: (a: number, b: number) => void;
  readonly wowm2particleemitter_fill_texture: (a: number, b: any) => void;
  readonly wowm2particleemitter_get_texels_per_particle: () => number;
  readonly wowm2particleemitter_get_texture_ids: (a: number) => [number, number];
  readonly wowm2particleemitter_num_particles: (a: number) => number;
  readonly wowm2particleemitter_update: (a: number, b: number, c: number, d: number, e: number, f: number, g: number) => void;
  readonly __wbg_get_wowlightparamsrecord_flags: (a: number) => number;
  readonly __wbg_get_wowlightparamsrecord_glow: (a: number) => number;
  readonly __wbg_get_wowlightparamsrecord_highlight_sky: (a: number) => number;
  readonly __wbg_get_wowlightparamsrecord_id: (a: number) => number;
  readonly __wbg_get_wowlightparamsrecord_ocean_deep_alpha: (a: number) => number;
  readonly __wbg_get_wowlightparamsrecord_ocean_shallow_alpha: (a: number) => number;
  readonly __wbg_get_wowlightparamsrecord_skybox_id: (a: number) => number;
  readonly __wbg_get_wowlightparamsrecord_unk: (a: number) => number;
  readonly __wbg_get_wowlightparamsrecord_water_deep_alpha: (a: number) => number;
  readonly __wbg_get_wowlightparamsrecord_water_shallow_alpha: (a: number) => number;
  readonly __wbg_get_wowlightrecord_coords: (a: number) => number;
  readonly __wbg_get_wowlightrecord_map_id: (a: number) => number;
  readonly __wbg_get_wowlightresult_ambient_color: (a: number) => number;
  readonly __wbg_get_wowlightresult_cloud_emissive_color: (a: number) => number;
  readonly __wbg_get_wowlightresult_cloud_layer1_ambient_color: (a: number) => number;
  readonly __wbg_get_wowlightresult_cloud_layer2_ambient_color: (a: number) => number;
  readonly __wbg_get_wowlightresult_cloud_sun_color: (a: number) => number;
  readonly __wbg_get_wowlightresult_direct_color: (a: number) => number;
  readonly __wbg_get_wowlightresult_fog_end: (a: number) => number;
  readonly __wbg_get_wowlightresult_fog_scaler: (a: number) => number;
  readonly __wbg_get_wowlightresult_glow: (a: number) => number;
  readonly __wbg_get_wowlightresult_highlight_sky: (a: number) => number;
  readonly __wbg_get_wowlightresult_ocean_close_color: (a: number) => number;
  readonly __wbg_get_wowlightresult_ocean_deep_alpha: (a: number) => number;
  readonly __wbg_get_wowlightresult_ocean_far_color: (a: number) => number;
  readonly __wbg_get_wowlightresult_ocean_shallow_alpha: (a: number) => number;
  readonly __wbg_get_wowlightresult_river_close_color: (a: number) => number;
  readonly __wbg_get_wowlightresult_river_far_color: (a: number) => number;
  readonly __wbg_get_wowlightresult_shadow_opacity: (a: number) => number;
  readonly __wbg_get_wowlightresult_sky_band1_color: (a: number) => number;
  readonly __wbg_get_wowlightresult_sky_band2_color: (a: number) => number;
  readonly __wbg_get_wowlightresult_sky_fog_color: (a: number) => number;
  readonly __wbg_get_wowlightresult_sky_middle_color: (a: number) => number;
  readonly __wbg_get_wowlightresult_sky_smog_color: (a: number) => number;
  readonly __wbg_get_wowlightresult_sky_top_color: (a: number) => number;
  readonly __wbg_get_wowlightresult_sun_color: (a: number) => number;
  readonly __wbg_get_wowlightresult_water_deep_alpha: (a: number) => number;
  readonly __wbg_get_wowliquidresult_flags: (a: number) => number;
  readonly __wbg_get_wowliquidresult_name: (a: number) => [number, number];
  readonly __wbg_get_wowliquidresult_tex0: (a: number) => [number, number];
  readonly __wbg_get_wowliquidresult_tex1: (a: number) => [number, number];
  readonly __wbg_get_wowliquidresult_tex2: (a: number) => [number, number];
  readonly __wbg_get_wowliquidresult_tex3: (a: number) => [number, number];
  readonly __wbg_get_wowliquidresult_tex4: (a: number) => [number, number];
  readonly __wbg_get_wowliquidresult_tex5: (a: number) => [number, number];
  readonly __wbg_get_wowskyboxmetadata_flags: (a: number) => number;
  readonly __wbg_get_wowskyboxmetadata_weight: (a: number) => number;
  readonly __wbg_set_wowlightparamsrecord_flags: (a: number, b: number) => void;
  readonly __wbg_set_wowlightparamsrecord_glow: (a: number, b: number) => void;
  readonly __wbg_set_wowlightparamsrecord_highlight_sky: (a: number, b: number) => void;
  readonly __wbg_set_wowlightparamsrecord_id: (a: number, b: number) => void;
  readonly __wbg_set_wowlightparamsrecord_ocean_deep_alpha: (a: number, b: number) => void;
  readonly __wbg_set_wowlightparamsrecord_ocean_shallow_alpha: (a: number, b: number) => void;
  readonly __wbg_set_wowlightparamsrecord_skybox_id: (a: number, b: number) => void;
  readonly __wbg_set_wowlightparamsrecord_unk: (a: number, b: number) => void;
  readonly __wbg_set_wowlightparamsrecord_water_deep_alpha: (a: number, b: number) => void;
  readonly __wbg_set_wowlightparamsrecord_water_shallow_alpha: (a: number, b: number) => void;
  readonly __wbg_set_wowlightrecord_coords: (a: number, b: number) => void;
  readonly __wbg_set_wowlightrecord_map_id: (a: number, b: number) => void;
  readonly __wbg_set_wowlightresult_ambient_color: (a: number, b: number) => void;
  readonly __wbg_set_wowlightresult_cloud_emissive_color: (a: number, b: number) => void;
  readonly __wbg_set_wowlightresult_cloud_layer1_ambient_color: (a: number, b: number) => void;
  readonly __wbg_set_wowlightresult_cloud_layer2_ambient_color: (a: number, b: number) => void;
  readonly __wbg_set_wowlightresult_cloud_sun_color: (a: number, b: number) => void;
  readonly __wbg_set_wowlightresult_direct_color: (a: number, b: number) => void;
  readonly __wbg_set_wowlightresult_fog_end: (a: number, b: number) => void;
  readonly __wbg_set_wowlightresult_fog_scaler: (a: number, b: number) => void;
  readonly __wbg_set_wowlightresult_glow: (a: number, b: number) => void;
  readonly __wbg_set_wowlightresult_highlight_sky: (a: number, b: number) => void;
  readonly __wbg_set_wowlightresult_ocean_close_color: (a: number, b: number) => void;
  readonly __wbg_set_wowlightresult_ocean_deep_alpha: (a: number, b: number) => void;
  readonly __wbg_set_wowlightresult_ocean_far_color: (a: number, b: number) => void;
  readonly __wbg_set_wowlightresult_ocean_shallow_alpha: (a: number, b: number) => void;
  readonly __wbg_set_wowlightresult_river_close_color: (a: number, b: number) => void;
  readonly __wbg_set_wowlightresult_river_far_color: (a: number, b: number) => void;
  readonly __wbg_set_wowlightresult_shadow_opacity: (a: number, b: number) => void;
  readonly __wbg_set_wowlightresult_sky_band1_color: (a: number, b: number) => void;
  readonly __wbg_set_wowlightresult_sky_band2_color: (a: number, b: number) => void;
  readonly __wbg_set_wowlightresult_sky_fog_color: (a: number, b: number) => void;
  readonly __wbg_set_wowlightresult_sky_middle_color: (a: number, b: number) => void;
  readonly __wbg_set_wowlightresult_sky_smog_color: (a: number, b: number) => void;
  readonly __wbg_set_wowlightresult_sky_top_color: (a: number, b: number) => void;
  readonly __wbg_set_wowlightresult_sun_color: (a: number, b: number) => void;
  readonly __wbg_set_wowlightresult_water_deep_alpha: (a: number, b: number) => void;
  readonly __wbg_set_wowliquidresult_flags: (a: number, b: number) => void;
  readonly __wbg_set_wowliquidresult_name: (a: number, b: number, c: number) => void;
  readonly __wbg_set_wowliquidresult_tex0: (a: number, b: number, c: number) => void;
  readonly __wbg_set_wowliquidresult_tex1: (a: number, b: number, c: number) => void;
  readonly __wbg_set_wowliquidresult_tex2: (a: number, b: number, c: number) => void;
  readonly __wbg_set_wowliquidresult_tex3: (a: number, b: number, c: number) => void;
  readonly __wbg_set_wowliquidresult_tex4: (a: number, b: number, c: number) => void;
  readonly __wbg_set_wowliquidresult_tex5: (a: number, b: number, c: number) => void;
  readonly __wbg_set_wowskyboxmetadata_flags: (a: number, b: number) => void;
  readonly __wbg_set_wowskyboxmetadata_weight: (a: number, b: number) => void;
  readonly __wbg_wowdatabase_free: (a: number, b: number) => void;
  readonly __wbg_wowlightparamsrecord_free: (a: number, b: number) => void;
  readonly __wbg_wowlightrecord_free: (a: number, b: number) => void;
  readonly __wbg_wowlightresult_free: (a: number, b: number) => void;
  readonly __wbg_wowliquidresult_free: (a: number, b: number) => void;
  readonly __wbg_wowskyboxmetadata_free: (a: number, b: number) => void;
  readonly decode_texture: (a: number, b: number, c: number, d: number, e: number, f: number, g: number, h: number) => [number, number];
  readonly glsl_compile: (a: number, b: number, c: number, d: number, e: number) => [number, number];
  readonly wowdatabase_get_all_skyboxes: (a: number, b: number) => [number, number];
  readonly wowdatabase_get_lighting_data: (a: number, b: number, c: number, d: number, e: number, f: number) => number;
  readonly wowdatabase_get_liquid_type: (a: number, b: number) => number;
  readonly wowdatabase_new: (a: number, b: number, c: number, d: number, e: number, f: number, g: number, h: number, i: number, j: number, k: number, l: number, m: number, n: number) => [number, number, number];
  readonly wowlightresult_get_skyboxes: (a: number) => [number, number];
  readonly __wbg_set_wowskyboxmetadata_name: (a: number, b: number, c: number) => void;
  readonly __wbg_set_wowlightrecord_falloff_end: (a: number, b: number) => void;
  readonly __wbg_set_wowlightrecord_falloff_start: (a: number, b: number) => void;
  readonly __wbg_set_wowlightresult_water_shallow_alpha: (a: number, b: number) => void;
  readonly __wbg_get_wowlightrecord_falloff_end: (a: number) => number;
  readonly __wbg_get_wowlightrecord_falloff_start: (a: number) => number;
  readonly __wbg_get_wowlightresult_water_shallow_alpha: (a: number) => number;
  readonly __wbg_get_wowskyboxmetadata_name: (a: number) => [number, number];
  readonly __wbg_convexhull_free: (a: number, b: number) => void;
  readonly __wbg_get_wowdoodaddef_color: (a: number) => number;
  readonly __wbg_get_wowdoodaddef_flags: (a: number) => number;
  readonly __wbg_get_wowdoodaddef_name_index: (a: number) => number;
  readonly __wbg_get_wowdoodaddef_orientation: (a: number) => number;
  readonly __wbg_get_wowdoodaddef_position: (a: number) => number;
  readonly __wbg_get_wowdoodaddef_scale: (a: number) => number;
  readonly __wbg_get_wowwmo_doodad_defs: (a: number) => [number, number];
  readonly __wbg_get_wowwmo_doodad_file_ids: (a: number) => [number, number];
  readonly __wbg_get_wowwmo_fogs: (a: number) => [number, number];
  readonly __wbg_get_wowwmo_group_file_ids: (a: number) => [number, number];
  readonly __wbg_get_wowwmo_group_infos: (a: number) => [number, number];
  readonly __wbg_get_wowwmo_header: (a: number) => number;
  readonly __wbg_get_wowwmo_skybox_file_id: (a: number) => number;
  readonly __wbg_get_wowwmo_skybox_name: (a: number) => [number, number];
  readonly __wbg_get_wowwmo_textures: (a: number) => [number, number];
  readonly __wbg_get_wowwmofog_flags: (a: number) => number;
  readonly __wbg_get_wowwmofog_fog_color: (a: number) => number;
  readonly __wbg_get_wowwmofog_fog_end: (a: number) => number;
  readonly __wbg_get_wowwmofog_larger_radius: (a: number) => number;
  readonly __wbg_get_wowwmofog_position: (a: number) => number;
  readonly __wbg_get_wowwmofog_smaller_radius: (a: number) => number;
  readonly __wbg_get_wowwmofog_uw_fog_color: (a: number) => number;
  readonly __wbg_get_wowwmofog_uw_fog_end: (a: number) => number;
  readonly __wbg_get_wowwmofog_uw_fog_start_scalar: (a: number) => number;
  readonly __wbg_get_wowwmogroupdescriptor_always_draw: (a: number) => number;
  readonly __wbg_get_wowwmogroupdescriptor_antiportal: (a: number) => number;
  readonly __wbg_get_wowwmogroupdescriptor_exterior: (a: number) => number;
  readonly __wbg_get_wowwmogroupdescriptor_exterior_lit: (a: number) => number;
  readonly __wbg_get_wowwmogroupdescriptor_group_id: (a: number) => number;
  readonly __wbg_get_wowwmogroupdescriptor_index_buffer_offset: (a: number) => number;
  readonly __wbg_get_wowwmogroupdescriptor_interior: (a: number) => number;
  readonly __wbg_get_wowwmogroupdescriptor_num_color_bufs: (a: number) => number;
  readonly __wbg_get_wowwmogroupdescriptor_num_uv_bufs: (a: number) => number;
  readonly __wbg_get_wowwmogroupdescriptor_num_vertices: (a: number) => number;
  readonly __wbg_get_wowwmogroupdescriptor_show_skybox: (a: number) => number;
  readonly __wbg_get_wowwmogroupdescriptor_vertex_buffer_offset: (a: number) => number;
  readonly __wbg_get_wowwmogroupflags_always_draw: (a: number) => number;
  readonly __wbg_get_wowwmogroupflags_antiportal: (a: number) => number;
  readonly __wbg_get_wowwmogroupflags_exterior: (a: number) => number;
  readonly __wbg_get_wowwmogroupflags_exterior_lit: (a: number) => number;
  readonly __wbg_get_wowwmogroupflags_has_bsp_tree: (a: number) => number;
  readonly __wbg_get_wowwmogroupflags_has_doodads: (a: number) => number;
  readonly __wbg_get_wowwmogroupflags_has_light_map: (a: number) => number;
  readonly __wbg_get_wowwmogroupflags_has_lights: (a: number) => number;
  readonly __wbg_get_wowwmogroupflags_has_vertex_colors: (a: number) => number;
  readonly __wbg_get_wowwmogroupflags_has_water: (a: number) => number;
  readonly __wbg_get_wowwmogroupflags_interior: (a: number) => number;
  readonly __wbg_get_wowwmogroupflags_show_exterior_sky: (a: number) => number;
  readonly __wbg_get_wowwmogroupflags_show_skybox: (a: number) => number;
  readonly __wbg_get_wowwmogroupflags_unk_skip_membership_check: (a: number) => number;
  readonly __wbg_get_wowwmogroupflags_unreachable: (a: number) => number;
  readonly __wbg_get_wowwmogroupflags_water_is_ocean: (a: number) => number;
  readonly __wbg_get_wowwmogroupinfo_bounding_box: (a: number) => number;
  readonly __wbg_get_wowwmogroupinfo_name_offset: (a: number) => number;
  readonly __wbg_get_wowwmoheader_ambient_color: (a: number) => number;
  readonly __wbg_get_wowwmoheader_flags: (a: number) => number;
  readonly __wbg_get_wowwmoheader_num_doodad_defs: (a: number) => number;
  readonly __wbg_get_wowwmoheader_num_doodad_names: (a: number) => number;
  readonly __wbg_get_wowwmoheader_num_doodad_sets: (a: number) => number;
  readonly __wbg_get_wowwmoheader_num_lights: (a: number) => number;
  readonly __wbg_get_wowwmoheader_num_lod: (a: number) => number;
  readonly __wbg_get_wowwmoheader_num_portals: (a: number) => number;
  readonly __wbg_get_wowwmoheader_wmo_id: (a: number) => number;
  readonly __wbg_get_wowwmoliquidresult_extents: (a: number) => number;
  readonly __wbg_get_wowwmoliquidresult_material_id: (a: number) => number;
  readonly __wbg_get_wowwmomaterial_color_2: (a: number) => number;
  readonly __wbg_get_wowwmomaterial_flags_2: (a: number) => number;
  readonly __wbg_get_wowwmomaterial_frame_sidn_color: (a: number) => number;
  readonly __wbg_get_wowwmomaterial_texture_3: (a: number) => number;
  readonly __wbg_get_wowwmomaterialbatch_first_vertex: (a: number) => number;
  readonly __wbg_get_wowwmomaterialbatch_index_count: (a: number) => number;
  readonly __wbg_get_wowwmomaterialbatch_last_vertex: (a: number) => number;
  readonly __wbg_get_wowwmomaterialbatch_material_id: (a: number) => number;
  readonly __wbg_get_wowwmomaterialbatch_material_id_large: (a: number) => number;
  readonly __wbg_get_wowwmomaterialbatch_use_material_id_large: (a: number) => number;
  readonly __wbg_set_wowdoodaddef_color: (a: number, b: number) => void;
  readonly __wbg_set_wowdoodaddef_flags: (a: number, b: number) => void;
  readonly __wbg_set_wowdoodaddef_name_index: (a: number, b: number) => void;
  readonly __wbg_set_wowdoodaddef_orientation: (a: number, b: number) => void;
  readonly __wbg_set_wowdoodaddef_position: (a: number, b: number) => void;
  readonly __wbg_set_wowdoodaddef_scale: (a: number, b: number) => void;
  readonly __wbg_set_wowwmo_doodad_defs: (a: number, b: number, c: number) => void;
  readonly __wbg_set_wowwmo_doodad_file_ids: (a: number, b: number, c: number) => void;
  readonly __wbg_set_wowwmo_fogs: (a: number, b: number, c: number) => void;
  readonly __wbg_set_wowwmo_group_file_ids: (a: number, b: number, c: number) => void;
  readonly __wbg_set_wowwmo_group_infos: (a: number, b: number, c: number) => void;
  readonly __wbg_set_wowwmo_header: (a: number, b: number) => void;
  readonly __wbg_set_wowwmo_skybox_file_id: (a: number, b: number) => void;
  readonly __wbg_set_wowwmo_skybox_name: (a: number, b: number, c: number) => void;
  readonly __wbg_set_wowwmo_textures: (a: number, b: number, c: number) => void;
  readonly __wbg_set_wowwmofog_flags: (a: number, b: number) => void;
  readonly __wbg_set_wowwmofog_fog_color: (a: number, b: number) => void;
  readonly __wbg_set_wowwmofog_fog_end: (a: number, b: number) => void;
  readonly __wbg_set_wowwmofog_larger_radius: (a: number, b: number) => void;
  readonly __wbg_set_wowwmofog_position: (a: number, b: number) => void;
  readonly __wbg_set_wowwmofog_smaller_radius: (a: number, b: number) => void;
  readonly __wbg_set_wowwmofog_uw_fog_color: (a: number, b: number) => void;
  readonly __wbg_set_wowwmofog_uw_fog_end: (a: number, b: number) => void;
  readonly __wbg_set_wowwmofog_uw_fog_start_scalar: (a: number, b: number) => void;
  readonly __wbg_set_wowwmogroupdescriptor_always_draw: (a: number, b: number) => void;
  readonly __wbg_set_wowwmogroupdescriptor_antiportal: (a: number, b: number) => void;
  readonly __wbg_set_wowwmogroupdescriptor_exterior: (a: number, b: number) => void;
  readonly __wbg_set_wowwmogroupdescriptor_exterior_lit: (a: number, b: number) => void;
  readonly __wbg_set_wowwmogroupdescriptor_group_id: (a: number, b: number) => void;
  readonly __wbg_set_wowwmogroupdescriptor_index_buffer_offset: (a: number, b: number) => void;
  readonly __wbg_set_wowwmogroupdescriptor_interior: (a: number, b: number) => void;
  readonly __wbg_set_wowwmogroupdescriptor_num_color_bufs: (a: number, b: number) => void;
  readonly __wbg_set_wowwmogroupdescriptor_num_uv_bufs: (a: number, b: number) => void;
  readonly __wbg_set_wowwmogroupdescriptor_num_vertices: (a: number, b: number) => void;
  readonly __wbg_set_wowwmogroupdescriptor_show_skybox: (a: number, b: number) => void;
  readonly __wbg_set_wowwmogroupdescriptor_vertex_buffer_offset: (a: number, b: number) => void;
  readonly __wbg_set_wowwmogroupflags_always_draw: (a: number, b: number) => void;
  readonly __wbg_set_wowwmogroupflags_antiportal: (a: number, b: number) => void;
  readonly __wbg_set_wowwmogroupflags_exterior: (a: number, b: number) => void;
  readonly __wbg_set_wowwmogroupflags_exterior_lit: (a: number, b: number) => void;
  readonly __wbg_set_wowwmogroupflags_has_bsp_tree: (a: number, b: number) => void;
  readonly __wbg_set_wowwmogroupflags_has_doodads: (a: number, b: number) => void;
  readonly __wbg_set_wowwmogroupflags_has_light_map: (a: number, b: number) => void;
  readonly __wbg_set_wowwmogroupflags_has_lights: (a: number, b: number) => void;
  readonly __wbg_set_wowwmogroupflags_has_vertex_colors: (a: number, b: number) => void;
  readonly __wbg_set_wowwmogroupflags_has_water: (a: number, b: number) => void;
  readonly __wbg_set_wowwmogroupflags_interior: (a: number, b: number) => void;
  readonly __wbg_set_wowwmogroupflags_show_exterior_sky: (a: number, b: number) => void;
  readonly __wbg_set_wowwmogroupflags_show_skybox: (a: number, b: number) => void;
  readonly __wbg_set_wowwmogroupflags_unk_skip_membership_check: (a: number, b: number) => void;
  readonly __wbg_set_wowwmogroupflags_unreachable: (a: number, b: number) => void;
  readonly __wbg_set_wowwmogroupflags_water_is_ocean: (a: number, b: number) => void;
  readonly __wbg_set_wowwmogroupinfo_bounding_box: (a: number, b: number) => void;
  readonly __wbg_set_wowwmoheader_ambient_color: (a: number, b: number) => void;
  readonly __wbg_set_wowwmoheader_flags: (a: number, b: number) => void;
  readonly __wbg_set_wowwmoheader_num_doodad_defs: (a: number, b: number) => void;
  readonly __wbg_set_wowwmoheader_num_doodad_names: (a: number, b: number) => void;
  readonly __wbg_set_wowwmoheader_num_doodad_sets: (a: number, b: number) => void;
  readonly __wbg_set_wowwmoheader_num_lights: (a: number, b: number) => void;
  readonly __wbg_set_wowwmoheader_num_lod: (a: number, b: number) => void;
  readonly __wbg_set_wowwmoheader_num_portals: (a: number, b: number) => void;
  readonly __wbg_set_wowwmoheader_wmo_id: (a: number, b: number) => void;
  readonly __wbg_set_wowwmoliquidresult_extents: (a: number, b: number) => void;
  readonly __wbg_set_wowwmoliquidresult_material_id: (a: number, b: number) => void;
  readonly __wbg_set_wowwmomaterial_color_2: (a: number, b: number) => void;
  readonly __wbg_set_wowwmomaterial_flags_2: (a: number, b: number) => void;
  readonly __wbg_set_wowwmomaterial_frame_sidn_color: (a: number, b: number) => void;
  readonly __wbg_set_wowwmomaterial_texture_3: (a: number, b: number) => void;
  readonly __wbg_set_wowwmomaterialbatch_first_vertex: (a: number, b: number) => void;
  readonly __wbg_set_wowwmomaterialbatch_index_count: (a: number, b: number) => void;
  readonly __wbg_set_wowwmomaterialbatch_last_vertex: (a: number, b: number) => void;
  readonly __wbg_set_wowwmomaterialbatch_material_id: (a: number, b: number) => void;
  readonly __wbg_set_wowwmomaterialbatch_material_id_large: (a: number, b: number) => void;
  readonly __wbg_set_wowwmomaterialbatch_use_material_id_large: (a: number, b: number) => void;
  readonly __wbg_wowdoodaddef_free: (a: number, b: number) => void;
  readonly __wbg_wowwmo_free: (a: number, b: number) => void;
  readonly __wbg_wowwmofog_free: (a: number, b: number) => void;
  readonly __wbg_wowwmogroupdescriptor_free: (a: number, b: number) => void;
  readonly __wbg_wowwmogroupflags_free: (a: number, b: number) => void;
  readonly __wbg_wowwmogroupinfo_free: (a: number, b: number) => void;
  readonly __wbg_wowwmoheader_free: (a: number, b: number) => void;
  readonly __wbg_wowwmoheaderflags_free: (a: number, b: number) => void;
  readonly __wbg_wowwmoliquidresult_free: (a: number, b: number) => void;
  readonly __wbg_wowwmomaterial_free: (a: number, b: number) => void;
  readonly __wbg_wowwmomaterialbatch_free: (a: number, b: number) => void;
  readonly __wbg_wowwmomaterialflags_free: (a: number, b: number) => void;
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
  readonly wowwmo_append_group: (a: number, b: number, c: number, d: number) => [number, number];
  readonly wowwmo_dbg_get_portal_verts: (a: number, b: number) => [number, number];
  readonly wowwmo_find_group_for_modelspace_point: (a: number, b: number, c: number) => number;
  readonly wowwmo_find_visible_groups: (a: number, b: number, c: number, d: number, e: number, f: any) => [number, number];
  readonly wowwmo_get_ambient_color: (a: number, b: number) => [number, number];
  readonly wowwmo_get_doodad_defs: (a: number) => [number, number];
  readonly wowwmo_get_doodad_refs: (a: number, b: number) => [number, number];
  readonly wowwmo_get_doodad_set_refs: (a: number, b: number) => [number, number];
  readonly wowwmo_get_group_ambient_color: (a: number, b: number, c: number) => [number, number];
  readonly wowwmo_get_group_batches: (a: number, b: number) => [number, number];
  readonly wowwmo_get_group_descriptor: (a: number, b: number) => number;
  readonly wowwmo_get_group_text: (a: number, b: number) => [number, number];
  readonly wowwmo_get_vertex_color_for_modelspace_point: (a: number, b: number, c: number, d: number) => [number, number];
  readonly wowwmo_group_in_modelspace_frustum: (a: number, b: number, c: number) => number;
  readonly wowwmo_new: (a: number, b: number) => [number, number, number];
  readonly wowwmo_take_indices: (a: number) => [number, number];
  readonly wowwmo_take_liquid_data: (a: number, b: number) => [number, number];
  readonly wowwmo_take_vertex_data: (a: number) => [number, number];
  readonly wowwmoheader_get_flags: (a: number) => number;
  readonly wowwmoliquidresult_take_indices: (a: number) => [number, number];
  readonly wowwmoliquidresult_take_vertices: (a: number) => [number, number];
  readonly wowwmomaterial_get_pixel_shader: (a: number) => number;
  readonly wowwmomaterial_get_vertex_shader: (a: number) => number;
  readonly wowwmomaterialflags_new: (a: number) => number;
  readonly __wbg_get_wowwmomaterial_diff_color: (a: number) => number;
  readonly __wbg_get_wowwmomaterial_sidn_color: (a: number) => number;
  readonly __wbg_get_wowwmoheaderflags_attenuate_vertices_based_on_distance_to_portal: (a: number) => number;
  readonly __wbg_get_wowwmoheaderflags_default_max_lod: (a: number) => number;
  readonly __wbg_get_wowwmoheaderflags_lighten_interiors: (a: number) => number;
  readonly __wbg_get_wowwmoheaderflags_lod: (a: number) => number;
  readonly __wbg_get_wowwmoheaderflags_skip_base_color: (a: number) => number;
  readonly __wbg_get_wowwmoheaderflags_use_liquid_type_dbc_id: (a: number) => number;
  readonly __wbg_get_wowwmomaterialflags_clamp_s: (a: number) => number;
  readonly __wbg_get_wowwmomaterialflags_clamp_t: (a: number) => number;
  readonly __wbg_get_wowwmomaterialflags_exterior_light: (a: number) => number;
  readonly __wbg_get_wowwmomaterialflags_sidn: (a: number) => number;
  readonly __wbg_get_wowwmomaterialflags_unculled: (a: number) => number;
  readonly __wbg_get_wowwmomaterialflags_unfogged: (a: number) => number;
  readonly __wbg_get_wowwmomaterialflags_unlit: (a: number) => number;
  readonly __wbg_get_wowwmomaterialflags_window: (a: number) => number;
  readonly __wbg_set_wowwmoheaderflags_attenuate_vertices_based_on_distance_to_portal: (a: number, b: number) => void;
  readonly __wbg_set_wowwmoheaderflags_default_max_lod: (a: number, b: number) => void;
  readonly __wbg_set_wowwmoheaderflags_lighten_interiors: (a: number, b: number) => void;
  readonly __wbg_set_wowwmoheaderflags_lod: (a: number, b: number) => void;
  readonly __wbg_set_wowwmoheaderflags_skip_base_color: (a: number, b: number) => void;
  readonly __wbg_set_wowwmoheaderflags_use_liquid_type_dbc_id: (a: number, b: number) => void;
  readonly __wbg_set_wowwmomaterialflags_clamp_s: (a: number, b: number) => void;
  readonly __wbg_set_wowwmomaterialflags_clamp_t: (a: number, b: number) => void;
  readonly __wbg_set_wowwmomaterialflags_exterior_light: (a: number, b: number) => void;
  readonly __wbg_set_wowwmomaterialflags_sidn: (a: number, b: number) => void;
  readonly __wbg_set_wowwmomaterialflags_unculled: (a: number, b: number) => void;
  readonly __wbg_set_wowwmomaterialflags_unfogged: (a: number, b: number) => void;
  readonly __wbg_set_wowwmomaterialflags_unlit: (a: number, b: number) => void;
  readonly __wbg_set_wowwmomaterialflags_window: (a: number, b: number) => void;
  readonly __wbg_set_wowwmofog_fog_start_scalar: (a: number, b: number) => void;
  readonly __wbg_set_wowwmogroupinfo_flags: (a: number, b: number) => void;
  readonly __wbg_set_wowwmogroupinfo_name_offset: (a: number, b: number) => void;
  readonly __wbg_set_wowwmoheader_num_groups: (a: number, b: number) => void;
  readonly __wbg_set_wowwmoheader_num_textures: (a: number, b: number) => void;
  readonly __wbg_set_wowwmoliquidresult_liquid_type: (a: number, b: number) => void;
  readonly __wbg_set_wowwmomaterial_blend_mode: (a: number, b: number) => void;
  readonly __wbg_set_wowwmomaterial_flags: (a: number, b: number) => void;
  readonly __wbg_set_wowwmomaterial_ground_type: (a: number, b: number) => void;
  readonly __wbg_set_wowwmomaterial_shader_index: (a: number, b: number) => void;
  readonly __wbg_set_wowwmomaterial_texture_1: (a: number, b: number) => void;
  readonly __wbg_set_wowwmomaterial_texture_2: (a: number, b: number) => void;
  readonly __wbg_set_wowwmomaterialbatch_start_index: (a: number, b: number) => void;
  readonly __wbg_set_wowwmomaterial_diff_color: (a: number, b: number) => void;
  readonly __wbg_set_wowwmomaterial_sidn_color: (a: number, b: number) => void;
  readonly __wbg_get_wowwmogroupinfo_flags: (a: number) => number;
  readonly __wbg_get_wowwmoheader_num_groups: (a: number) => number;
  readonly __wbg_get_wowwmoheader_num_textures: (a: number) => number;
  readonly __wbg_get_wowwmoliquidresult_liquid_type: (a: number) => number;
  readonly __wbg_get_wowwmomaterial_blend_mode: (a: number) => number;
  readonly __wbg_get_wowwmomaterial_flags: (a: number) => number;
  readonly __wbg_get_wowwmomaterial_ground_type: (a: number) => number;
  readonly __wbg_get_wowwmomaterial_shader_index: (a: number) => number;
  readonly __wbg_get_wowwmomaterial_texture_1: (a: number) => number;
  readonly __wbg_get_wowwmomaterial_texture_2: (a: number) => number;
  readonly __wbg_get_wowwmomaterialbatch_start_index: (a: number) => number;
  readonly __wbg_set_wowwmoheader_bounding_box: (a: number, b: number) => void;
  readonly __wbg_get_wowwmoheader_bounding_box: (a: number) => number;
  readonly __wbg_get_wowwmofog_fog_start_scalar: (a: number) => number;
  readonly __wbindgen_exn_store: (a: number) => void;
  readonly __externref_table_alloc: () => number;
  readonly __wbindgen_export_2: WebAssembly.Table;
  readonly __wbindgen_free: (a: number, b: number, c: number) => void;
  readonly __wbindgen_malloc: (a: number, b: number) => number;
  readonly __wbindgen_realloc: (a: number, b: number, c: number, d: number) => number;
  readonly __externref_drop_slice: (a: number, b: number) => void;
  readonly __externref_table_dealloc: (a: number) => void;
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
