import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.153.0/build/three.module.js';


// Scene setup
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
const container = document.getElementById('threejs-container');
container.appendChild(renderer.domElement);

// Lighting
const light = new THREE.PointLight(0xffffff, 1, 100);
light.position.set(10, 10, 10);
scene.add(light);

// Create a simple desk (using a cube)
const deskGeometry = new THREE.BoxGeometry(2, 0.5, 1);
const deskMaterial = new THREE.MeshBasicMaterial({ color: 0x8b4513 }); // Brown color
const desk = new THREE.Mesh(deskGeometry, deskMaterial);
desk.position.set(0, -1, -3); // Position it in the scene
scene.add(desk);

// Create a monitor (another cube)
const monitorGeometry = new THREE.BoxGeometry(0.8, 0.5, 0.1);
const monitorMaterial = new THREE.MeshBasicMaterial({ color: 0x000000 }); // Black color
const monitor = new THREE.Mesh(monitorGeometry, monitorMaterial);
monitor.position.set(0, 0, -3.5);
scene.add(monitor);

// Create books (smaller cubes)
const booksGeometry = new THREE.BoxGeometry(0.5, 0.3, 0.1);
const booksMaterial = new THREE.MeshBasicMaterial({ color: 0xff0000 }); // Red color
const books = new THREE.Mesh(booksGeometry, booksMaterial);
books.position.set(-0.5, -0.7, -2.5);
scene.add(books);

// Create a phone (small rectangle)
const phoneGeometry = new THREE.BoxGeometry(0.3, 0.6, 0.1);
const phoneMaterial = new THREE.MeshBasicMaterial({ color: 0x0000ff }); // Blue color
const phone = new THREE.Mesh(phoneGeometry, phoneMaterial);
phone.position.set(0.8, -0.7, -3);
scene.add(phone);

// Raycaster for interactions
const raycaster = new THREE.Raycaster();
const mouse = new THREE.Vector2();
const interactableObjects = [monitor, books, phone];

// Handle mouse clicks
window.addEventListener('click', (event) => {
    // Convert mouse position to normalized device coordinates
    mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
    mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;

    // Raycast from camera to mouse position
    raycaster.setFromCamera(mouse, camera);
    const intersects = raycaster.intersectObjects(interactableObjects);

    if (intersects.length > 0) {
        const clickedObject = intersects[0].object;

        // Navigate to pages based on the clicked object
        if (clickedObject === monitor) {
            window.location.href = '/projects/';
        } else if (clickedObject === books) {
            window.location.href = '/about/';
        } else if (clickedObject === phone) {
            window.location.href = '/contact/';
        }
    }
});

// Camera position
camera.position.set(0, 1, 5); // Move camera higher for a top-down view


const ambientLight = new THREE.AmbientLight(0xffffff, 0.5); // Soft light
scene.add(ambientLight);

const spotLight = new THREE.SpotLight(0xffffff, 1);
spotLight.position.set(5, 10, 10);
scene.add(spotLight);

const loader = new THREE.TextureLoader();
const woodTexture = loader.load('/static/textures/wood.jpg');
deskMaterial.map = woodTexture;
deskMaterial.needsUpdate = true;


// Animation loop
function animate() {
    requestAnimationFrame(animate);
    renderer.render(scene, camera);
}
animate();

