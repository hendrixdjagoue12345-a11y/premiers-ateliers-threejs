import * as THREE from 'three';
import { prepareScene } from './scene.js';

const { scene, camera, renderer } = prepareScene();

const geometry = new THREE.BoxGeometry(1, 1, 1);

const material = new THREE.MeshNormalMaterial();

const nearCube = new THREE.Mesh(geometry, material);
nearCube.position.set(-1.5, 0, 0);

const farCube = new THREE.Mesh(geometry, material);
farCube.position.set(1.5, 0, -3);

scene.add(nearCube, farCube);

// Configuration de la caméra
camera.position.set(0, 1, 6);
camera.lookAt(0, 0, 0);

camera.fov = 40;
camera.updateProjectionMatrix();

renderer.render(scene, camera);