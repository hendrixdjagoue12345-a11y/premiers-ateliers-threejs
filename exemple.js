import * as THREE from 'three';
import { prepareScene } from './scene.js';

const { scene, camera, renderer } = prepareScene();

const geometry = new THREE.BoxGeometry(1, 1, 1);

const material = new THREE.MeshNormalMaterial();

const nearCube = new THREE.Mesh(geometry, material);
nearCube.position.set(-1.3, 0, 0);

const farCube = new THREE.Mesh(geometry, material);
farCube.position.set(1.3, 0, -3);

scene.add(nearCube, farCube);

// Caméra perspective
const perspectiveCamera = new THREE.PerspectiveCamera(
    45,
    600 / 400,
    0.1,
    100
);

perspectiveCamera.position.set(0, 0, 6);
perspectiveCamera.lookAt(0, 0, 0);

// Caméra orthographique
const orthographicCamera = new THREE.OrthographicCamera(
    -3,
    3,
    2,
    -2,
    0.1,
    100
);

orthographicCamera.position.copy(perspectiveCamera.position);
orthographicCamera.lookAt(0, 0, 0);

// Affichage côte à côte
renderer.setScissorTest(true);

// Vue perspective à gauche
renderer.setViewport(0, 0, 300, 400);
renderer.setScissor(0, 0, 300, 400);
renderer.render(scene, perspectiveCamera);

// Vue orthographique à droite
renderer.setViewport(300, 0, 300, 400);
renderer.setScissor(300, 0, 300, 400);
renderer.render(scene, orthographicCamera);

renderer.setScissorTest(false);