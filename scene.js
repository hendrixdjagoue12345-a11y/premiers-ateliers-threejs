
import * as THREE from 'three';

export function prepareScene() {
    const scene = new THREE.Scene();

    scene.background = new THREE.Color('#17243a');

    const camera = new THREE.PerspectiveCamera(
        45,
        600 / 400,
        0.1,
        100
    );

    camera.position.set(3, 2, 5);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({
        antialias: true
    });

    renderer.setSize(600, 400);

    renderer.domElement.style.maxWidth = '100%';
    renderer.domElement.style.height = 'auto';

    document.body.append(renderer.domElement);

    return {
        scene,
        camera,
        renderer
    };
}
