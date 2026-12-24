import * as T from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'

// Pixel coordinates in the local Web Mercator mosaic (level 8, tiles 160..179, 90..106).
export function point(lon, lat) {
  return [
    ((lon + 180) / 360) * 65536 - 40960 - 2647,
    32768 * (1 - Math.asinh(Math.tan((lat * Math.PI) / 180)) / Math.PI) -
      23040 -
      1990,
  ]
}
export function dispose(scene) {
  const resources = new Set()
  scene.traverse((o) => {
    if (o.geometry) resources.add(o.geometry)
    if (o.material) {
      resources.add(o.material)
      if (o.material.map) resources.add(o.material.map)
    }
  })
  resources.forEach((r) => r.dispose())
}
function factory(type) {
  const pieces = []
  function part(shape, x, y, z, color) {
    const g = shape.index ? shape.toNonIndexed() : shape
    g.translate(x, y, z)
    const c = new T.Color(color)
    const colors = new Float32Array(g.attributes.position.count * 3)
    for (let i = 0; i < colors.length; i += 3) c.toArray(colors, i)
    g.setAttribute('color', new T.BufferAttribute(colors, 3))
    pieces.push(g)
  }
  const steel = 0x5d6570,
    gold = 0xff9920,
    light = 0xffdf98,
    stone = 0xd6c6ab
  const box = (x, y, z, w, h, d, c) =>
    part(new T.BoxGeometry(w, h, d), x, y, z, c)
  const tank = (x, y, z, r, h, c, r2 = r) =>
    part(new T.CylinderGeometry(r2, r, h, 16), x, y, z, c)
  function stack(x, z, h) {
    tank(x, h / 2, z, 1.9, h, stone, 1.45)
    for (let i = 1; i < 4; i++) tank(x, h - i * 3, z, 1.7, 1.65, 0xd95121)
    tank(x, h, z, 1.55, 0.65, steel)
  }
  function hall(x, z, w, h) {
    box(x, h / 2, z, w, h, 7, steel)
    box(x, h, z, w + 0.6, 0.75, 8, stone)
    for (let i = -w / 2 + 1.6; i < w / 2; i += 3)
      box(x + i, h * 0.56, z + 3.55, 1.7, 2.4, 0.4, light)
    box(x, h - 1.3, z + 3.6, w, 1, 0.6, gold)
  }
  tank(0, 0.1, 0, 16, 1, steel)
  tank(0, 0.9, 0, 15, 0.65, gold)
  if (type === 3) {
    for (const x of [-7, 6]) {
      const path = [
        [6, 1],
        [5, 4],
        [3.6, 13],
        [4.3, 20],
        [4.8, 22],
        [4, 22],
        [3, 15],
      ].map(([r, y]) => new T.Vector2(r, y))
      part(new T.LatheGeometry(path, 20), x, 0, -3, stone)
      tank(x, 20, -3, 4.6, 1.8, 0xda5222)
    }
    hall(0, 7, 16, 7)
  } else if (type === 1 || type === 2) {
    stack(-7, -5, 29)
    stack(0, -7, 22)
    for (const [x, z, h] of [
      [-8, 4, 10],
      [7, -2, 16],
      [3, 7, 9],
    ]) {
      tank(x, h / 2, z, 4.1, h, stone)
      tank(x, h, z, 4.45, 1.1, gold)
      tank(x, h + 1, z, 4, 1.1, light, 2)
      tank(x, 3, z, 4.2, 1.5, steel)
    }
    box(-2, 9, 2, 12, 1.6, 1.6, gold)
    if (type === 1) stack(5, -6, 32)
  } else if (type === 6 || type === 5) {
    for (const x of [-8, -1, 6]) {
      tank(x, 10, -4, 3.35, 18, stone)
      tank(x, 20, -4, 3.5, 3, gold, 0.3)
    }
    hall(0, 6, 18, 9)
  } else {
    stack(-8, -6, 23)
    stack(-2, -6, 29)
    hall(3, -3, 16, 14)
    hall(0, 6, 21, 9)
  }
  const geo = mergeGeometries(pieces)
  const mesh = new T.Mesh(
    geo,
    new T.MeshLambertMaterial({ vertexColors: true }),
  )
  mesh.rotation.order = 'YXZ'
  mesh.rotation.y = -0.55
  mesh.rotation.x = 0.02
  const group = new T.Group()
  group.add(mesh)
  group.rotation.x = 0.48
  return group
}

export function createScene(canvas, redraw) {
  const context = canvas.getContext('webgl2', { alpha: true, antialias: true })
  if (!context) return null
  const renderer = new T.WebGLRenderer({
    canvas,
    context,
    alpha: true,
    antialias: true,
  })
  const scene = new T.Scene(),
    camera = new T.OrthographicCamera(-1, 1, 1, -1, 0.1, 5000)
  camera.position.z = 2000
  const loader = new T.TextureLoader()
  let texturePath
  let destroyed = false
  function loadTerrain(path) {
    texturePath = path
    loader.load(path, (texture) => {
      if (destroyed || texturePath !== path) {
        texture.dispose()
        return
      }
      texture.colorSpace = T.SRGBColorSpace
      terrain.material.map?.dispose()
      terrain.material.map = texture
      terrain.material.needsUpdate = true
      terrain.visible = true
      redraw()
    })
  }
  const height = loader.load('./height.png', redraw)
  const terrain = new T.Mesh(
    new T.PlaneGeometry(5120, 4352, 320, 272),
    new T.MeshBasicMaterial(),
  )
  terrain.visible = false
  // Relief is already shaded in the satellite texture.
  terrain.material.onBeforeCompile = (shader) => {
    shader.uniforms.elevation = { value: height }
    shader.vertexShader =
      'uniform sampler2D elevation;\n' +
      shader.vertexShader.replace(
        '#include <begin_vertex>',
        'vec3 transformed = position; transformed.z += texture2D(elevation, uv).r * 42.0;',
      )
  }
  const world = new T.Group()
  terrain.position.set(-87, -186, 0)
  world.add(terrain)
  const sun = new T.DirectionalLight(0xffedd7, 3)
  sun.position.set(-4, 8, 6)
  scene.add(world, sun, new T.HemisphereLight(0xfffaff, 0x897566, 1.8))
  const models = new Map()
  let width, heightPx
  return {
    paint(w, h, view, markers, path) {
      if (path !== texturePath) loadTerrain(path)
      if (w !== width || h !== heightPx) {
        width = w
        heightPx = h
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
        renderer.setSize(w, h, false)
        Object.assign(camera, {
          left: -w / 2,
          right: w / 2,
          top: h / 2,
          bottom: -h / 2,
        })
        camera.updateProjectionMatrix()
      }
      world.scale.setScalar(view.scale)
      world.position.set(view.x - w / 2, h / 2 - view.y, 0)
      world.rotation.x = -Math.acos(view.pitch)
      models.forEach((m) => (m.visible = false))
      for (const { x, y, id, type, size } of markers) {
        if (!models.has(id)) {
          const m = factory(type)
          scene.add(m)
          models.set(id, m)
        }
        const model = models.get(id)
        model.visible = true
        model.position.set(x - w / 2, h / 2 - y, 400)
        model.scale.setScalar(size)
      }
      renderer.render(scene, camera)
    },
    destroy() {
      destroyed = true
      dispose(scene)
      height.dispose()
      renderer.dispose()
    },
  }
}

export function globe(canvas) {
  const context = canvas.getContext('webgl2', { alpha: true })
  if (!context) return
  const renderer = new T.WebGLRenderer({ canvas, context, alpha: true })
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(42, 1, 0.1, 20)
  const map = new T.TextureLoader().load('./earth.jpg')
  map.colorSpace = T.SRGBColorSpace
  const sphere = new T.Mesh(
    new T.SphereGeometry(1, 80, 48),
    new T.MeshPhongMaterial({ map, shininess: 3 }),
  )
  sphere.rotation.order = 'XYZ'
  const sun = new T.DirectionalLight(0xfff6e5, 2.4)
  sun.position.set(-3, 4, 3)
  scene.add(sphere, sun, new T.AmbientLight(0x9acaef, 0.6))
  renderer.setSize(innerWidth, innerHeight, false)
  camera.aspect = innerWidth / innerHeight
  camera.updateProjectionMatrix()
  const start = performance.now()
  let frame
  function tick(now) {
    const t = Math.min((now - start) / 2300, 1)
    camera.position.z = 1.07 + (2.6 / Math.min(1, camera.aspect)) * (1 - t * t)
    sphere.rotation.set(0.69 * t, -1.89 - 0.72 * t, 0)
    renderer.render(scene, camera)
    if (t < 1) frame = requestAnimationFrame(tick)
  }
  tick(start)
  return () => {
    cancelAnimationFrame(frame)
    dispose(scene)
    renderer.dispose()
  }
}
