import * as THREE from 'three';
import { prepareScene } from './scene.js';

const { scene, camera, renderer } = prepareScene();

// Création d'une sphère
const geometry = new THREE.SphereGeometry(1, 32, 16);

const material = new THREE.MeshStandardMaterial({
    color: '#44c1e8'
});

const sphere = new THREE.Mesh(geometry, material);

scene.add(sphere);

// Lumière directionnelle
const directionalLight = new THREE.DirectionalLight(
    0xffffff,
    3
);

directionalLight.position.set(3, 4, 5);

scene.add(directionalLight);

// Lumière ambiante
const ambientLight = new THREE.AmbientLight(
    0xffffff,
    0.5
);

scene.add(ambientLight);

renderer.render(scene, camera);