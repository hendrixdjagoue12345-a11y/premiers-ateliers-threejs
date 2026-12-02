import * as THREE from 'three';
import { prepareScene } from './scene.js';

const { scene, camera, renderer } = prepareScene();

// Création d'un canvas pour dessiner la texture
const canvas = document.createElement('canvas');

canvas.width = 128;
canvas.height = 128;

const context = canvas.getContext('2d');

// Fond bleu
context.fillStyle = '#44c1e8';
context.fillRect(0, 0, 128, 128);

// Carrés orange
context.fillStyle = '#fdb228';

context.fillRect(10, 10, 30, 30);
context.fillRect(88, 10, 30, 30);
context.fillRect(10, 88, 30, 30);
context.fillRect(88, 88, 30, 30);

// Création de la texture
const texture = new THREE.CanvasTexture(canvas);

texture.colorSpace = THREE.SRGBColorSpace;

// Création du plan
const geometry = new THREE.PlaneGeometry(3, 3);

const material = new THREE.MeshBasicMaterial({
    map: texture,
    side: THREE.DoubleSide
});

const plane = new THREE.Mesh(geometry, material);

scene.add(plane);

renderer.render(scene, camera);