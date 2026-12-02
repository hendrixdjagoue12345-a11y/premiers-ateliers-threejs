
import * as THREE from 'three';
import { prepareScene } from './scene.js';

const { scene, camera, renderer } = prepareScene();

// Création de la géométrie du cube
const geometry = new THREE.BoxGeometry(1, 1, 1);

// Création du matériau
const material = new THREE.MeshBasicMaterial({
    color: '#fdb228'
});

// Création du cube
const cube = new THREE.Mesh(geometry, material);

// Ajout du cube dans la scène
scene.add(cube);

// Affichage de la scène
renderer.render(scene, camera);
