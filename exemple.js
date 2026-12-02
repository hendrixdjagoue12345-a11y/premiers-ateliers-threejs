import * as THREE from 'three';
import { prepareScene } from './scene.js';

const { scene, camera, renderer } = prepareScene();

// Création du cube
const geometry = new THREE.BoxGeometry(1, 1, 1);

const material = new THREE.MeshBasicMaterial({
    color: '#fdb228'
});

const cube = new THREE.Mesh(geometry, material);

scene.add(cube);

// Création du Raycaster
const raycaster = new THREE.Raycaster();

// Position de la souris
const pointer = new THREE.Vector2();

// Interaction au clic
renderer.domElement.addEventListener('click', (event) => {
    const bounds = renderer.domElement.getBoundingClientRect();

    // Coordonnées normalisées de la souris
    pointer.x = ((event.clientX - bounds.left) / bounds.width) * 2 - 1;
    pointer.y = -((event.clientY - bounds.top) / bounds.height) * 2 + 1;

    // Lancer le rayon depuis la caméra
    raycaster.setFromCamera(pointer, camera);

    // Détecter les intersections
    const intersections = raycaster.intersectObject(cube);

    if (intersections.length > 0) {
        cube.material.color.set('#44c1e8');

        renderer.render(scene, camera);
    }
});

renderer.render(scene, camera);