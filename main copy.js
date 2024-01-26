// Set up scene, camera, renderer
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer();
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);


// Set up orthographic camera
var orthoCamera = new THREE.OrthographicCamera(
  -150, 150, 
  100, -100,
1, 500 
);

orthoCamera.position.set(0, 0,150);
orthoCamera.name="orthomode"

var perspCamera = new THREE.PerspectiveCamera(75,window.innerWidth / window.innerHeight,0.1, 1000);
perspCamera.position.set(0, 0, 100);
perspCamera.name="prespective camera"

var currentCamera = perspCamera;

var orthoCameraButton = document.getElementById("orthoCameraButton");
orthoCameraButton.addEventListener("click", function () {
  currentCamera = orthoCamera;
});

var perspCameraButton = document.getElementById("perspCameraButton");
perspCameraButton.addEventListener("click", function () {
  currentCamera = perspCamera;
});
var controls = new THREE.OrbitControls( perspCamera, renderer.domElement );

controls.enableRotate=true;
var orthocontrols=new THREE.OrbitControls( orthoCamera, renderer.domElement );
orthocontrols.enableRotate=false;
orthoCamera.enablePan=true;
orthocontrols.enablescreenSpacePanning=true;


// Set up plane
const planeGeometry = new THREE.PlaneGeometry(5, 5, 10, 10);

// Create a mesh from the plane geometry
const planeMesh = new THREE.Mesh(planeGeometry, new THREE.MeshBasicMaterial({ color: 0xffffff }));

// Extrude the plane geometry into a cube

scene.add(planeMesh);


// Set the cube mesh to be invisible by default
var animate = function () {
  requestAnimationFrame( animate );
  controls.update();
  renderer.render( scene, orthoCamera);
  };
  animate();

