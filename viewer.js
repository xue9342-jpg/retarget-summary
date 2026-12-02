import * as THREE from 'three';
import { GLTFLoader } from './jsm/loaders/GLTFLoader.js';
import { OrbitControls } from './jsm/controls/OrbitControls.js';

const statusEl = document.querySelector('#status');
const setStatus = (t) => { if (statusEl) statusEl.textContent = t; };

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x0b0e14);
scene.fog = new THREE.Fog(0x0b0e14, 8, 18);

const camera = new THREE.PerspectiveCamera(42, innerWidth / innerHeight, 0.1, 100);
camera.position.set(0, 1.9, 4.4);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.setSize(innerWidth, innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
document.body.appendChild(renderer.domElement);

const controls = new OrbitControls(camera, renderer.domElement);
controls.target.set(0, 0.95, 0);
controls.enableDamping = true;
controls.minDistance = 2.2;
controls.maxDistance = 9;

scene.add(new THREE.HemisphereLight(0xbfd4ff, 0x1a2233, 1.1));
const key = new THREE.DirectionalLight(0xffffff, 2.2);
key.position.set(4, 7, 5);
key.castShadow = true;
key.shadow.mapSize.set(1024, 1024);
key.shadow.camera.left = -5;
key.shadow.camera.right = 5;
key.shadow.camera.top = 5;
key.shadow.camera.bottom = -5;
scene.add(key);

const ground = new THREE.Mesh(
  new THREE.CircleGeometry(6, 64),
  new THREE.MeshStandardMaterial({ color: 0x0f1522, roughness: 1, metalness: 0 })
);
ground.rotation.x = -Math.PI / 2;
ground.receiveShadow = true;
scene.add(ground);

const grid = new THREE.GridHelper(10, 20, 0x243255, 0x161d2e);
grid.position.y = 0.001;
scene.add(grid);

let mixer = null;
const actions = {};
let clips = [];

new GLTFLoader().load('./demo.glb', (gltf) => {
  const root = gltf.scene;
  root.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  scene.add(root);
  mixer = new THREE.AnimationMixer(root);
  clips = gltf.animations;
  for (const clip of clips) actions[clip.name] = mixer.clipAction(clip);
  setStatus(`loaded ${clips.length} clips: ` + clips.map(c => `${c.name} (${c.tracks.length} tracks)`).join(' - '));
  play(['Gesture']);
}, undefined, (err) => setStatus('could not load demo.glb: ' + err));

function stopAll() {
  for (const a of Object.values(actions)) a.stop();
}

function play(names) {
  stopAll();
  for (const n of names) {
    const a = actions[n];
    if (!a) continue;
    a.reset().play();
  }
  setStatus('playing: ' + names.join(' + '));
}

document.querySelector('#waveA').onclick = () => play(['Gesture']);
document.querySelector('#waveB').onclick = () => play(['Gesture_B']);
document.querySelector('#both').onclick = () => play(['Gesture', 'Gesture_B']);
document.querySelector('#reset').onclick = () => {
  stopAll();
  if (mixer) mixer.setTime(0);
  setStatus('reset');
};

const clock = new THREE.Clock();
function animate() {
  requestAnimationFrame(animate);
  const dt = clock.getDelta();
  if (mixer) mixer.update(dt);
  controls.update();
  renderer.render(scene, camera);
}
animate();

addEventListener('resize', () => {
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight);
});
