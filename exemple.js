import * as THREE from 'three';
import { prepareScene } from './scene.js';

const { scene, camera, renderer } = prepareScene();

const geometry = new THREE.BoxGeometry(1, 1, 1);

const material = new THREE.MeshBasicMaterial({
    color: '#fdb228'
});

const cube = new THREE.Mesh(geometry, material);

scene.add(cube);

// Boucle d'animation
function animate(time) {
    const seconds = time / 1000;

    // Rotation du cube
    cube.rotation.y = seconds * Math.PI / 2;

    // Mouvement vertical
    cube.position.y = Math.sin(seconds * 2) * 0.35;

    renderer.render(scene, camera);

    requestAnimationFrame(animate);
}

requestAnimationFrame(animate);