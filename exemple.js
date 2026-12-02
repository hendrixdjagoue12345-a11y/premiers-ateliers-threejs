import * as THREE from 'three';
import { prepareScene } from './scene.js';

const { scene, camera, renderer } = prepareScene();

// Activation des ombres
renderer.shadowMap.enabled = true;

// Configuration de la caméra
camera.position.set(3, 3, 5);
camera.lookAt(0, 0, 0);

// Création de la sphère
const sphereGeometry = new THREE.SphereGeometry(1, 32, 16);

const sphereMaterial = new THREE.MeshStandardMaterial({
    color: '#44c1e8'
});

const sphere = new THREE.Mesh(
    sphereGeometry,
    sphereMaterial
);

sphere.position.y = 0;
sphere.castShadow = true;

scene.add(sphere);

// Création du sol
const floorGeometry = new THREE.PlaneGeometry(10, 10);

const floorMaterial = new THREE.MeshStandardMaterial({
    color: '#777777'
});

const floor = new THREE.Mesh(
    floorGeometry,
    floorMaterial
);

floor.rotation.x = -Math.PI / 2;
floor.position.y = -1.2;
floor.receiveShadow = true;

scene.add(floor);

// Lumière directionnelle
const light = new THREE.DirectionalLight(0xffffff, 3);

light.position.set(3, 5, 4);
light.castShadow = true;
light.shadow.mapSize.width = 1024;
light.shadow.mapSize.height = 1024;

scene.add(light);

// Lumière ambiante
const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);

scene.add(ambientLight);

renderer.render(scene, camera);