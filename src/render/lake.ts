import * as T from 'three'

// Repeat a stretch of shoreline around the boat to keep coordinates small.
const length = 180

export function lake(scene: T.Scene) {
  scene.fog = new T.Fog(0xffbf9c, 12, 82)
  const distance = { value: 0 }
  const sky = new T.Mesh(new T.SphereGeometry(150, 32, 16), new T.ShaderMaterial({
    side: T.BackSide,
    uniforms: { distanceTravelled: distance },
    vertexShader: `
      varying vec3 point;
      void main() {
        point = (modelMatrix * vec4(position, 1.)).xyz;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
      }`,
    fragmentShader: `
      varying vec3 point;
      uniform float distanceTravelled;
      void main() {
        vec3 ray = normalize(point - cameraPosition);
        float sun = length(ray - normalize(vec3(.08,.135,-1.)));
        vec3 gold = vec3(1.,.78,.59);
        vec3 color = mix(gold,vec3(.24,.38,.61),smoothstep(0.,.6,ray.y));
        color += vec3(.23,.18,.06) * exp(-sun*6.);
        color = mix(vec3(1.,1.,.86), color, smoothstep(.063,.066,sun));
        if (ray.y < 0.) {
          vec2 p = cameraPosition.xz - ray.xz * cameraPosition.y / ray.y;
          p.y -= distanceTravelled;
          float ripple = sin(29.*p.y+sin(4.*p.x)) + sin(13.*p.y+2.*p.x);
          float stripe = abs(ray.x-.08+.033*ripple);
          float glow = (1.-smoothstep(.02,.2,stripe))*step(ray.z,0.);
          color = mix(vec3(.065,.22,.31),gold,smoothstep(-.4,.01,ray.y)*.83);
          color += .025*ripple + glow*vec3(.58,.41,.18)*(.62+.35*ripple);
        }
        gl_FragColor = vec4(color,1.);
      }`,
  }))
  scene.add(sky)
  const water = new T.Mesh(new T.PlaneGeometry(280, 280), sky.material)
  water.rotation.x = Math.PI / 2 // BackSide faces up
  scene.add(water)
  scene.add(new T.HemisphereLight(0xfff3e2, 0xb3abd8, 1.6))
  const light = new T.DirectionalLight(0xffc694, 2)
  light.position.set(6, 3, -4)
  scene.add(light)

  const banks = new T.Group()
  scene.add(banks)
  const matrix = new T.Matrix4()
  function scatter(shape: T.BufferGeometry, count: number, color: number,
                   place: (index: number) => number[]) {
    const mesh = new T.InstancedMesh(shape, new T.MeshLambertMaterial({ color, flatShading: true }), count)
    for (let i = 0; i < count; i++) {
      const [x,y,z,w,h,d] = place(i)
      mesh.setMatrixAt(i, matrix.makeScale(w,h,d).setPosition(x,y,z))
    }
    banks.add(mesh)
  }
  const side = (i: number) => i % 2 ? 1 : -1
  scatter(new T.DodecahedronGeometry(), 36, 0x31435c, i =>
    [side(i)*28, -2, Math.floor(i/2)*10-90, 16, 7+6*Math.sin(i*17), 17])
  scatter(new T.DodecahedronGeometry(), 90, 0x163746, i =>
    [side(i)*14, -.6, Math.floor(i/2)*4-90, 6+Math.sin(i), 1.7, 6])
  scatter(new T.ConeGeometry(1,1,6), 360, 0x123944, i => {
    const height = 2.5+1.8*Math.sin(i*31.7)
    return [side(i)*(11+1.6*Math.cos(i*23)), height/2+.35, Math.floor(i/2)-90, .85,height,.85]
  })

  const repeat = banks.clone()
  scene.add(repeat)
  const bow = new T.Mesh(new T.ConeGeometry(.36, 3, 8), new T.MeshLambertMaterial({ color: 0xff7037 }))
  bow.rotation.x = -Math.PI/2
  bow.position.set(0,.1,-1.5)
  scene.add(bow)
  return (metres: number) => {
    distance.value = metres
    banks.position.z = metres % length
    repeat.position.z = banks.position.z - length
  }
}
