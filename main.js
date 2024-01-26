// function createRoom(width, length, height) {
    
//   var roomGeometry = new THREE.BoxGeometry(width, length, height);
//   var roomMaterial = new THREE.MeshBasicMaterial( { color: 0xffffff,side: THREE.BackSide  } );
//   var room = new THREE.Mesh( roomGeometry, roomMaterial );
//   room.position.x = 0;
//   room.position.y = 0;
//   room.position.z = 0;
//   return room;
// }

// function createCube(size,height) {
  
//   var cubeGeometry = new THREE.BoxGeometry(size, size, height);
//   var cubeMaterial = new THREE.MeshBasicMaterial( { color: 0x0fff10 } );
//   var cube = new THREE.Mesh( cubeGeometry, cubeMaterial );
//   cube.name="cubed";
 
//   cube.position.x = 30;
//   cube.position.y = 30;
//   cube.position.z = 30;
  
//   return cube;
// }
// function createCubes(size,height) {
  
//   var cubeGeometry = new THREE.BoxGeometry(size, size, height);
//   var cubeMaterial = new THREE.MeshBasicMaterial( { color: 0xffffff } );
//   var cube = new THREE.Mesh( cubeGeometry, cubeMaterial );
//   cube.name="cubes"
  
//   cube.position.x = 60;
//   cube.position.y = 60;
//   cube.position.z = 30;
//   return cube;
// }

// function createrectangle(size,height) {
  
//   var cubeGeometry = new THREE.BoxGeometry(size, size, height);
//   var cubeMaterial = new THREE.MeshBasicMaterial( { color: 0x00ff00 } );
//   var rectangle = new THREE.Mesh( cubeGeometry, cubeMaterial );
//   rectangle.name="rectangle";
 
//   rectangle.position.x = 80;
//   rectangle.position.y = 30;
//   rectangle.position.z = 30;
//   return rectangle;
// }
// var scene = new THREE.Scene();

// //#region  camera
// var orthoCamera = new THREE.OrthographicCamera(
//   -150, 150, 
//   100, -100,
// 1, 500 
// );


// orthoCamera.position.set(0, 0,100);
// orthoCamera.name="orthomode"


// var perspCamera = new THREE.PerspectiveCamera(75,window.innerWidth / window.innerHeight,0.1, 1000);
// perspCamera.position.set(0, 0, 100);
// perspCamera.name="prespective camera"

// var currentCamera = perspCamera;

// var orthoCameraButton = document.getElementById("orthoCameraButton");
// orthoCameraButton.addEventListener("click", function () {

//   extrudeMesh.material=extrudeMaterial;
//   currentCamera = orthoCamera;
// });

// var perspCameraButton = document.getElementById("perspCameraButton");
// perspCameraButton.addEventListener("click", function () {

//   extrudeMesh.material=extrudesolid;
//   currentCamera = perspCamera;
// });
// //#endregion

// //#region Area 


// const length = 300; // user input length
// const width = 300; // user input width
// const halfLength = length / 2;
// const halfWidth = width / 2;

// // Calculate vertex positions
// const vertices = [
//   new THREE.Vector2(-halfLength, -halfWidth),
//   new THREE.Vector2(halfLength, -halfWidth),
//   new THREE.Vector2(halfLength, halfWidth),
//    new THREE.Vector2(-halfLength, halfWidth),

 
  
// ];
// const subgraph =[];
// let selectedvetex=null;




// const shape = new THREE.Shape();
// let vertice2=[];
// vertice2.push(vertices[3]);
// const vertex2 = new THREE.Vector2(-400, 200);
// vertice2.push(vertex2);






// // Create shape
// shape.moveTo(vertices[0].x, vertices[0].y);
// for (let i = 1; i < vertices.length; i++) {
//   shape.lineTo(vertices[i].x, vertices[i].y);
// }

// shape.lineTo(vertices[0].x, vertices[0].y);

// const shape2=new THREE.Shape(vertice2);
 



// // Create geometry and mesh

//   const extrudesolid = new THREE.MeshBasicMaterial( { color:0xff0000,side: THREE.BackSide  } );
//   const extrudeGeometry = new THREE.ExtrudeGeometry(shape, { depth: 200, bevelEnabled: false });
//   const extrudeMaterial = new THREE.MeshBasicMaterial({ color: 0xff0000, wireframe: true});
//   const extrudeMesh = new THREE.Mesh(extrudeGeometry,extrudesolid);
//   extrudeMesh.position.set(0, 0, -100);
//   scene.add(extrudeMesh);
//   const extrudesolid2 = new THREE.MeshBasicMaterial( { color:0xff0000,side: THREE.BackSide  } );
//   const extrudeGeometry2 = new THREE.ExtrudeGeometry(shape2, { depth: 200, bevelEnabled: false });
//   const extrudeMaterial2 = new THREE.MeshBasicMaterial({ color: 0xff0000, wireframe: true});
//   const extrudeMesh2 = new THREE.Mesh(extrudeGeometry2,extrudesolid2);
//   extrudeMesh2.position.set(0, 0, -100);
//   scene.add(extrudeMesh2);



//   // Create sphere gizmo
//   const sphereGeometry = new THREE.SphereGeometry(20, 16, 16);
//   const sphereMaterial = new THREE.MeshBasicMaterial({ color: 0x00ff00 });
//   const spheres = [];
  
//   for (let i = 0; i < vertices.length; i++) {
//     const sphere = new THREE.Mesh(sphereGeometry, sphereMaterial);
//     sphere.position.set(vertices[i].x, vertices[i].y, 0);
//     scene.add(sphere);
//     spheres.push(sphere);
//     console.log("spheresadded")
//   }
// //This is for updating the exisiting extude mesh
// function createExtrudeGeometry(vertices) {
//   const shape = new THREE.Shape();
  
//   shape.moveTo(vertices[0].x, vertices[0].y);
//   for (let i = 1; i < vertices.length; i++) {
//     shape.lineTo(vertices[i].x, vertices[i].y);
//   }
//   shape.lineTo(vertices[0].x, vertices[0].y);
  

//   const extrudeSettings = {
//     depth: 200,
//     bevelEnabled: false,
//   };
//   return new THREE.ExtrudeGeometry(shape, extrudeSettings);
// }

// function createExtrudeGeometry2(vertices2) {
//   const shape2 = new THREE.Shape(vertices2);
//    const extrudeSettings = {
//     depth: 200,
//     bevelEnabled: false,
//   };
//   return new THREE.ExtrudeGeometry(shape2, extrudeSettings);
// }

// function updateExtrudeMeshs() {
//   const extrudeGeometry = createExtrudeGeometry(vertices);
//   extrudeMesh.geometry = extrudeGeometry;
//   extrudeMesh.position.set(0, 0, -100);
  
//   const edgesMesh = scene.getObjectByName("edgesMesh");
//   if (edgesMesh !== undefined) {
//     scene.remove(edgesMesh);
//   }

//   const edgesGeometry = new THREE.EdgesGeometry(extrudeMesh.geometry);
//   const edgesMaterial = new THREE.LineBasicMaterial({ color: 0x000000 });
//   const newEdgesMesh = new THREE.LineSegments(edgesGeometry, edgesMaterial);
//   newEdgesMesh.position.set(0,0,-100);
//   newEdgesMesh.name = "edgesMesh";
//   scene.add(newEdgesMesh);
// }

// function updateExtrudeMeshs2() {
//   const extrudeGeometry2 = createExtrudeGeometry2(vertice2);
//   extrudeMesh2.geometry = extrudeGeometry2;
//   extrudeMesh2.position.set(0, 0, -100);
// }

  

// document.addEventListener("mousedown", onMouseDown, false);
// document.addEventListener("mouseup",onDocumentMouseUp,true);
// document.addEventListener("mousemove", onMouseMove, false);


// let selectedSphere = null;
// let offset = new THREE.Vector3();
// console.log("extrudemesh vertices" ,extrudeMesh.geometry.vertices);

// function onMouseDown(event) {
//   event.preventDefault();
//   const mouse = new THREE.Vector2();
//   const raycaster = new THREE.Raycaster();
//   mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
//   mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;
//   raycaster.setFromCamera(mouse, orthoCamera);
//   const intersects = raycaster.intersectObjects(spheres);
//   console.log("mousedown");
//   if (intersects.length > 0) {
//     selectedSphere = intersects[0].object;
//     const intersection = intersects[0].point;
//     offset.copy(intersection).sub(selectedSphere.position);
//     offset.z=0
//     // console.log("intersection",intersection);
//     // console.log("offest",offset);
//     // console.log("extrudemesh vertices" ,extrudeMesh.geometry.vertices);
    
//   }
// }
// function onMouseMove(event) {
//   event.preventDefault();
//   if (selectedSphere) {
//     const mouse = new THREE.Vector2();
//     const raycaster = new THREE.Raycaster();
//     mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
//     mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;
//     raycaster.setFromCamera(mouse,orthoCamera);
//     const intersects = raycaster.intersectObject(extrudeMesh);
// if (intersects.length > 0) {
//   const intersection = intersects[0].point;
//   intersection.z = 0;
//   selectedSphere.position.copy(intersection.sub(offset));
//     const index = spheres.indexOf(selectedSphere);
//     vertices[index].set(selectedSphere.position.x, selectedSphere.position.y);
//     console.log("vertics at lenth",vertices)   
//    // updateExtrudeMesh() ;
//    updateExtrudeMeshs();
//    updateExtrudeMeshs2();
// }
//   }
// }

// function onDocumentMouseUp(event) {
//   event.preventDefault();
//   console.log("mouseup")

//   selectedSphere=null;

//   controls.enableRotate=true
//   edgeoriginalposition = null;

//   console.log(vertices);
//   console.log(shape.getPoints());
// }
// function createthehsape(event){
  
//   const mouse=new THREE.vector2();
  
 
// }


// //#endregion

// var renderer = new THREE.WebGLRenderer();
// renderer.setSize( window.innerWidth, window.innerHeight );
// document.body.appendChild( renderer.domElement );

// var room = createRoom(100, 100, 50);
// var cube = createCube(300,300);
// var cubes = createCubes(30,30);
// var rectangle=createrectangle(40,30);

// var cubed=false;
// var circle=false;

// scene.add(room);
// scene.add(rectangle);

// //CAMERA CONTROLS
// var controls = new THREE.OrbitControls( perspCamera, renderer.domElement );

// controls.enableRotate=true;
// var orthocontrols=new THREE.OrbitControls( orthoCamera, renderer.domElement );
// orthocontrols.enableRotate=false;
// orthoCamera.enablePan=true;
// orthocontrols.enablescreenSpacePanning=true;


// // Render loop
// var animate = function () {
// requestAnimationFrame( animate );
// controls.update();
// renderer.render( scene, currentCamera );
// };
// animate();

// //#endregion