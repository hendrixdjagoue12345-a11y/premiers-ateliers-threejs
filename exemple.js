import * as THREE from 'three';
import { prepareScene } from './scene.js';

const { scene, camera, renderer } = prepareScene();

// Création d'une géométrie personnalisée
const geometry = new THREE.BufferGeometry();

// Coordonnées des trois sommets
const vertices = new Float32Array([
    -1, -1, 0,
     1, -1, 0,
     0,  1, 0
]);

// Ajout des positions
geometry.setAttribute(
    'position',
    new THREE.BufferAttribute(vertices, 3)
);

// Calcul des normales
geometry.computeVertexNormals();

// Création du matériau
const material = new THREE.MeshNormalMaterial({
    side: THREE.DoubleSide
});

// Création du triangle
const triangle = new THREE.Mesh(geometry, material);

scene.add(triangle);

renderer.render(scene, camera);