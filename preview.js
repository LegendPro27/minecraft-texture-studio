const scene = new THREE.Scene()

const camera = new THREE.PerspectiveCamera(
75,
1,
0.1,
1000
)

const renderer = new THREE.WebGLRenderer()
renderer.setSize(300,300)

document
.getElementById("blockPreview")
.appendChild(renderer.domElement)

const geometry = new THREE.BoxGeometry()

const loader = new THREE.TextureLoader()

const texture = loader.load("textures/block/stone.png")

const material = new THREE.MeshBasicMaterial({
map:texture
})

const cube = new THREE.Mesh(geometry, material)

scene.add(cube)

camera.position.z = 2

function animate(){

requestAnimationFrame(animate)

cube.rotation.y += 0.01

renderer.render(scene,camera)

}

animate()