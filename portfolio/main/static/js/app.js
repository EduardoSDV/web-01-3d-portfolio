import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.153.0/build/three.module.js';

const container = document.getElementById('desk-scene');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

// --- Building blocks -------------------------------------------------------

function box(width, height, depth, color, x, y, z) {
    const mesh = new THREE.Mesh(
        new THREE.BoxGeometry(width, height, depth),
        new THREE.MeshStandardMaterial({ color, roughness: 0.7 }),
    );
    mesh.position.set(x, y, z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    return mesh;
}

// Draws lines that look like code, to use as the picture on the monitor.
function createScreenTexture() {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 288;
    const context = canvas.getContext('2d');
    context.fillStyle = '#0f1822';
    context.fillRect(0, 0, canvas.width, canvas.height);

    const colors = ['#f2b872', '#7fc4d6', '#eef2f6', '#9ccf9a'];
    const indents = [0, 1, 1, 2, 2, 1, 0, 1, 2];
    indents.forEach((indent, row) => {
        let x = 32 + indent * 36;
        for (let word = 0; word < 3; word += 1) {
            const width = 40 + ((row * 37 + word * 53) % 80);
            context.fillStyle = colors[(row + word) % colors.length];
            context.fillRect(x, 28 + row * 27, width, 11);
            x += width + 14;
        }
    });

    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    return texture;
}

// --- Objects. The top of the desk is at y = 0 ------------------------------

function createDesk() {
    const desk = new THREE.Group();
    desk.add(box(4.4, 0.14, 1.9, 0x9a6238, 0, -0.07, 0));
    for (const x of [-2, 2]) {
        for (const z of [-0.75, 0.75]) {
            desk.add(box(0.14, 1.6, 0.14, 0x6f4526, x, -0.94, z));
        }
    }
    desk.add(box(1.1, 0.05, 0.36, 0x2b3642, 0, 0.025, 0.5)); // keyboard
    return desk;
}

function createMonitor() {
    const monitor = new THREE.Group();
    monitor.add(box(0.7, 0.05, 0.4, 0x2b3642, 0, 0.025, 0));
    monitor.add(box(0.1, 0.4, 0.08, 0x2b3642, 0, 0.22, -0.04));
    monitor.add(box(1.9, 1.12, 0.08, 0x2b3642, 0, 0.95, 0));
    const screen = new THREE.Mesh(
        new THREE.PlaneGeometry(1.78, 1),
        new THREE.MeshBasicMaterial({ map: createScreenTexture() }),
    );
    screen.position.set(0, 0.95, 0.045);
    monitor.add(screen);
    monitor.position.set(0, 0, -0.45);
    return monitor;
}

function createBooks() {
    const books = new THREE.Group();
    books.add(box(0.85, 0.15, 0.6, 0xb5483a, 0, 0.075, 0));
    const middle = box(0.78, 0.13, 0.56, 0x3f7f8f, 0.02, 0.215, 0);
    middle.rotation.y = 0.16;
    books.add(middle);
    const top = box(0.7, 0.12, 0.5, 0xd9a441, -0.02, 0.34, 0);
    top.rotation.y = -0.12;
    books.add(top);
    books.position.set(-1.55, 0, 0.1);
    return books;
}

function createPhone() {
    const phone = new THREE.Group();
    // Leaning back on a small stand so that its screen faces the viewer.
    const handset = new THREE.Group();
    handset.add(box(0.36, 0.7, 0.05, 0x3a4756, 0, 0.35, 0));
    const screen = new THREE.Mesh(
        new THREE.PlaneGeometry(0.31, 0.6),
        new THREE.MeshBasicMaterial({ color: 0x7fc4d6 }),
    );
    screen.position.set(0, 0.35, 0.027);
    handset.add(screen);
    handset.position.set(0, 0.04, 0.05);
    handset.rotation.x = -0.3;
    phone.add(handset);
    phone.add(box(0.42, 0.06, 0.34, 0x2b3642, 0, 0.03, 0));
    phone.position.set(1.55, 0, 0.15);
    phone.rotation.y = -0.2;
    return phone;
}

// --- Scene -----------------------------------------------------------------

function startScene() {
    // Throws if the browser cannot use WebGL. The plain links then stay visible.
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.domElement.setAttribute('aria-hidden', 'true');
    container.prepend(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);

    scene.add(new THREE.HemisphereLight(0xdfe9f5, 0x3a2a1c, 1.1));
    const lamp = new THREE.DirectionalLight(0xffe2bd, 2);
    lamp.position.set(-3, 5, 4);
    lamp.castShadow = true;
    lamp.shadow.mapSize.set(1024, 1024);
    lamp.shadow.bias = -0.0005;
    lamp.shadow.normalBias = 0.02;
    scene.add(lamp);
    scene.add(createDesk());

    // Each clickable object is paired with the link that names it.
    const objects = {
        monitor: { model: createMonitor(), labelHeight: 1.72 },
        books: { model: createBooks(), labelHeight: 0.68 },
        phone: { model: createPhone(), labelHeight: 1 },
    };
    const items = Object.entries(objects).map(([name, { model, labelHeight }]) => {
        const label = container.querySelector(`[data-object="${name}"]`);
        const anchor = model.position.clone().setY(labelHeight);
        scene.add(model);
        const item = { model, label, anchor };
        model.traverse((part) => { part.userData.item = item; });
        return item;
    });

    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    const sway = new THREE.Vector2();
    const size = { width: 1, height: 1 };
    let distance = 7;
    let active = null;

    // Finds the object under the mouse by casting a ray from the camera.
    function itemAt(event) {
        const bounds = renderer.domElement.getBoundingClientRect();
        pointer.set(
            ((event.clientX - bounds.left) / bounds.width) * 2 - 1,
            -((event.clientY - bounds.top) / bounds.height) * 2 + 1,
        );
        raycaster.setFromCamera(pointer, camera);
        const [hit] = raycaster.intersectObjects(items.map((item) => item.model));
        return hit ? hit.object.userData.item : null;
    }

    function setActive(item) {
        active = item;
        renderer.domElement.style.cursor = item ? 'pointer' : '';
        items.forEach(({ label }) => label.classList.toggle('is-active', label === item?.label));
    }

    renderer.domElement.addEventListener('pointermove', (event) => {
        setActive(itemAt(event));
        sway.copy(pointer);
    });
    renderer.domElement.addEventListener('pointerleave', () => {
        setActive(null);
        sway.set(0, 0);
    });
    renderer.domElement.addEventListener('click', (event) => {
        itemAt(event)?.label.click();
    });
    for (const item of items) {
        item.label.addEventListener('pointerenter', () => setActive(item));
        item.label.addEventListener('pointerleave', () => setActive(null));
        item.label.addEventListener('focus', () => setActive(item));
        item.label.addEventListener('blur', () => setActive(null));
    }

    function resize() {
        size.width = container.clientWidth;
        size.height = container.clientHeight;
        renderer.setSize(size.width, size.height);
        camera.aspect = size.width / size.height;
        camera.updateProjectionMatrix();
        // Move back on narrow screens so that the whole desk still fits.
        const halfView = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
        distance = Math.max(5.4, 2.6 / (halfView * camera.aspect) + 0.9);
    }

    function placeLabels() {
        for (const { label, anchor } of items) {
            const point = anchor.clone().project(camera);
            const half = label.offsetWidth / 2 + 4;
            const x = THREE.MathUtils.clamp((point.x + 1) / 2 * size.width, half, size.width - half);
            const y = (1 - point.y) / 2 * size.height;
            label.style.transform = `translate(${x}px, ${y}px) translate(-50%, -100%)`;
        }
    }

    function render() {
        const strength = reduceMotion.matches ? 0 : 0.35;
        camera.position.x += (sway.x * strength - camera.position.x) * 0.06;
        camera.position.y = distance * 0.3;
        camera.position.z = distance;
        camera.lookAt(0, 0.35, 0);
        camera.updateMatrixWorld();

        for (const item of items) {
            const lift = item === active ? 0.08 : 0;
            const speed = reduceMotion.matches ? 1 : 0.15;
            item.model.position.y += (lift - item.model.position.y) * speed;
        }
        placeLabels();
        renderer.render(scene, camera);
    }

    new ResizeObserver(resize).observe(container);
    resize();
    container.classList.add('is-ready');
    renderer.setAnimationLoop(render);
}

try {
    startScene();
} catch (error) {
    console.warn('The 3D scene could not start, so the plain links are shown instead.', error);
}
