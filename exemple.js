import * as THREE from 'three';
import { prepareScene } from './scene.js';

const { scene, camera, renderer } = prepareScene();

// Création d'un groupe
const group = new THREE.Group();

// Géométrie commune
const geometry = new THREE.BoxGeometry(0.7, 0.7, 0.7);

// Premier cube
const material1 = new THREE.MeshBasicMaterial({
    color: '#fdb228'
});

const cube1 = new THREE.Mesh(geometry, material1);
cube1.position.x = -1;

// Deuxième cube
const material2 = new THREE.MeshBasicMaterial({
    color: '#44c1e8'
});

const cube2 = new THREE.Mesh(geometry, material2);
cube2.position.x = 1;

// Ajout des cubes dans le groupe
group.add(cube1, cube2);

// Rotation du groupe
group.rotation.y = Math.PI / 4;

scene.add(group);

renderer.render(scene, camera);