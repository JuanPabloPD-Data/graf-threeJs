import * as THREE from 'https://unpkg.com/three@0.154.0/build/three.module.js';

let scene, camera, renderer;
let dice = [];

//  INIT
initScene();
createLights();
createDice();
animate();

//  ESCENA
function initScene() {
    scene = new THREE.Scene();
    scene.background = new THREE.Color(0x1a1a1a);

    camera = new THREE.PerspectiveCamera(
        75,
        window.innerWidth / window.innerHeight,
        0.1,
        1000
    );
    camera.position.set(0, 3, 10);

    renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    document.body.appendChild(renderer.domElement);
}

//  LUCES
function createLights() {
    const dirLight = new THREE.DirectionalLight(0xffffff, 1.5);
    dirLight.position.set(5, 10, 5);
    scene.add(dirLight);

    const ambient = new THREE.AmbientLight(0xffffff, 0.3);
    scene.add(ambient);
}

//  MATERIAL
function createMaterial(color) {
    return new THREE.MeshStandardMaterial({
        color: color,
        metalness: 0.3,
        roughness: 0.4
    });
}

//  CREAR TODOS LOS DADOS
function createDice() {

    const material = createMaterial(0xff6600);

    // d4
    const d4 = new THREE.Mesh(new THREE.TetrahedronGeometry(1), material);
    d4.position.x = -6;
    scene.add(d4);
    dice.push(d4);

    // d6
    const d6 = new THREE.Mesh(new THREE.BoxGeometry(1.5, 1.5, 1.5), material);
    d6.position.x = -3.5;
    scene.add(d6);
    dice.push(d6);

    // d8
    const d8 = new THREE.Mesh(new THREE.OctahedronGeometry(1), material);
    d8.position.x = -1.5;
    scene.add(d8);
    dice.push(d8);

    // d10 REAL
    const d10 = new THREE.Mesh(createD10(), material);
    d10.position.x = 1.5;
    scene.add(d10);
    dice.push(d10);

    // d12
    const d12 = new THREE.Mesh(new THREE.DodecahedronGeometry(1), material);
    d12.position.x = 3.5;
    scene.add(d12);
    dice.push(d12);

    // d20
    const d20 = new THREE.Mesh(new THREE.IcosahedronGeometry(1), material);
    d20.position.x = 6;
    scene.add(d20);
    dice.push(d20);
}

// D10 REAL (TRAPEZOEDRO)
function createD10(radius = 1, height = 1.2) {
    const geometry = new THREE.BufferGeometry();
    const vertices = [];
    const indices = [];

    // vértices zig-zag
    for (let i = 0; i < 10; i++) {
        const angle = (i * Math.PI * 2) / 10;
        const y = (i % 2 === 0) ? 0.4 : -0.4;

        vertices.push(
            Math.cos(angle) * radius,
            y,
            Math.sin(angle) * radius
        );
    }

    // top y bottom
    const topIndex = vertices.length / 3;
    vertices.push(0, height, 0);

    const bottomIndex = vertices.length / 3;
    vertices.push(0, -height, 0);

    // caras
    for (let i = 0; i < 10; i++) {
        const next = (i + 1) % 10;

        indices.push(i, next, topIndex);
        indices.push(next, i, bottomIndex);
    }

    geometry.setAttribute(
        'position',
        new THREE.Float32BufferAttribute(vertices, 3)
    );

    geometry.setIndex(indices);
    geometry.computeVertexNormals();

    return geometry;
}

// ANIMACIÓN
function animate() {
    dice.forEach(die => {
        die.rotation.x += 0.01;
        die.rotation.y += 0.01;
    });

    renderer.render(scene, camera);
    requestAnimationFrame(animate);
}

// RESPONSIVE
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});