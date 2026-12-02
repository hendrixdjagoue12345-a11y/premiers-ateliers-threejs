import * as THREE from 'three';
import { prepareScene } from './scene.js';

const { scene, camera, renderer } = prepareScene();

const geometry = new THREE.BoxGeometry(1, 1, 1);

const material = new THREE.MeshBasicMaterial({
    color: '#fdb228'
});

const cube = new THREE.Mesh(geometry, material);

// Déplacement du cube
cube.position.set(1, 0, 0);

// Rotation du cube
cube.rotation.x = Math.PI / 6;
cube.rotation.y = Math.PI / 4;

// Agrandissement du cube
cube.scale.set(1.5, 1.5, 1.5);

scene.add(cube);

renderer.render(scene, camera);