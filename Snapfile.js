var objects = [];
objects.push(cube);
objects.push(cubes);
objects.push(rectangle);



// Selecting the cube and making the custom gizmo visible
var selectedObject;
var cubed = false;
var circle = false;
var sphereGizmo;
var cylinderGizmo;

// Create the sphere for translation
sphereGizmo = new THREE.Mesh(new THREE.SphereGeometry(20), new THREE.MeshBasicMaterial({ color: 0xff0000 }));
sphereGizmo.position.set(40, 0, 0 );
sphereGizmo.name = "sphere";

// Create the cylinder for rotation
cylinderGizmo = new THREE.Mesh(new THREE.CylinderGeometry(5, 5, 50, 32), new THREE.MeshBasicMaterial({ color: 0x00ff00 }));
cylinderGizmo.name = "cylinder";
cylinderGizmo.position.y = 20;
cylinderGizmo.rotation.x = Math.PI / 2;

// Add the gizmo to a group for easier manipulation
 
//#region  mouse events for custom gizmo and snap
// Add a mouse down event to select objects
//document.addEventListener("dblclick", onDocumentMouseDown, false);

function onDocumentMouseDown(event) {
event.preventDefault();
var raycaster = new THREE.Raycaster();
var mouse = new THREE.Vector2();
mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;
raycaster.setFromCamera(mouse, currentCamera);
var intersects = raycaster.intersectObjects(objects, true);
if (intersects.length > 0) {
  selectedObject = intersects[0].object;
  gizmo.position.copy(selectedObject.position);
  scene.add(gizmo);
  snapEnabled=true;
}
}
var threshold = 1;

// Add a mouse down event to select gizmo elements
//document.addEventListener("mousedown",gizmoselect,true);

function gizmoselect(event) {
event.preventDefault();
//onedgeselect(event);
var gray = new THREE.Raycaster();
var mouseS = new THREE.Vector2();
mouseS.x = (event.clientX / window.innerWidth) * 2 - 1;
mouseS.y = -(event.clientY / window.innerHeight) * 2 + 1;
gray.setFromCamera(mouseS, currentCamera);
var gizintersect = gray.intersectObjects(gizmo.children, true);

if (gizintersect.length > 0) {
  var selectedgizmo = gizintersect[0].object;

  if (selectedgizmo.name == "sphere") {
    cubed = true;

    console.log ("cubed is selected:",cubed);
  }

  if (selectedgizmo.name == "cylinder") {
    circle = true;
  }
}
}
const snapDistance =10;

// Add mouse move event to translate and rotate with snap options
//document.addEventListener("mousemove",onDocumentMouseMove, false);

function onDocumentMouseMove(event) {
  event.preventDefault();
  if (cubed) {
    if (selectedObject) {
      const x = (event.clientX / window.innerWidth) * 2 - 1;
      const y = - (event.clientY / window.innerHeight) * 2 + 1;
      selectedObject.position.x = x * 250;
      gizmo.position.x = x * 250;
      gizmo.position.y = y * 250;
      selectedObject.position.y = y *250;

      // Loop through all objects to find the closest face or vertex to snap to
      let closestDistancevertex = Number.MAX_VALUE;
      let closestNormal;
      let closestPosition = new THREE.Vector3();
      let closestObject;


      const sgeometry = selectedObject.geometry;
      for (let i = 0; i < sgeometry.vertices.length; i++) {
      const svertex = sgeometry.vertices[i].clone().applyMatrix4(selectedObject.matrixWorld);

      for (let j = 0; j < objects.length; j++) {
        
        const object = objects[j];
    
        // Skip the selected object itself
        if (object === selectedObject) {
          continue;
        }
        

       
      
      
       
        const objectGeometry = object.geometry;
        for (let k = 0; k < objectGeometry.vertices.length; k++) {
          const othervertex = objectGeometry.vertices[k].clone().applyMatrix4(object.matrixWorld);

          // Calculate the distance from the selected object's position to the vertex
          const distancevetex = svertex.distanceTo(othervertex);

          //console.log("distance vertexis",distancevetex);


          // Check if this vertex is closer than the previous closest one
          if (distancevetex < closestDistancevertex) {
            closestDistancevertex = distancevetex;
            closestNormal = null;
            closestvetexPosition = othervertex;
            closestObject = object;

            console.log("closestdistance",closestDistancevertex,"closestvertex:",closestvetexPosition,"severtex",svertex);

          }
        }
      }
       if(closestDistancevertex < snapDistance){

            const svertexIndex = sgeometry.vertices.indexOf(svertex);
            const offset = new THREE.Vector3().copy(closestvetexPosition).sub(svertex);
          
            offset.setZ(0);
            
            selectedObject.position.add(offset);
            break;
          


          //console.log("selected object pos:",selectedObject.position,"offest distance",offset);
        }}}}
  



  else 
  
  if (circle) {
    var x = ( event.clientX / renderer.domElement.clientWidth ) * 2 - 1;
    var y = - ( event.clientY / renderer.domElement.clientHeight ) * 2 + 1;
    var angle = Math.atan2( y, x );
    selectedObject.rotation.z = angle;
    }
  }

      
  function onDocumentMouseUp(event) {
    event.preventDefault();
    console.log("mouseup")

    controls.enableRotate=true
    edgeoriginalposition = null;

   
    // if (selectedObject) {
    //   scene.remove(gizmo);
    //   selectedObject = null;
    //   cubed=false;  
    //   circle=false;
    //   snapEnabled=false;
    //   selectedSphere=null
      
    
      // console.log("mouseupped");
    // }
  }
//this is for  the vertices upadte
  function onMouseMove(event) {
    event.preventDefault();
    if (selectedSphere) {
      const mouse = new THREE.Vector2();
      const raycaster = new THREE.Raycaster();
      mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
      mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;
      raycaster.setFromCamera(mouse, currentCamera);
      const intersection = raycaster.intersectObject(extrudeMesh)[0].point;
      selectedSphere.position.copy(intersection.sub(offset));
      const index = spheres.indexOf(selectedSphere);
      vertices[index].set(selectedSphere.position.x, selectedSphere.position.y);
      shape.setFromPoints(vertices);
  
       shape.setFromPoints(vertices);
      shape.autoClose = true;
      shape.getPoints();
      geometry.dispose();
      geometry.vertices = shape.extractPoints().shape;
      geometry.verticesNeedUpdate = true;
      geometry.elementsNeedUpdate = true;
      geometry.computeBoundingSphere();
      geometry.computeBoundingBox();
    //  / extrudeGeometry.verticesNeedUpdate = true;
    const extrudeVertices = extrudeMesh.geometry.vertices;
   for (let i = 0; i < extrudeVertices.length; i++) {
  if (i < vertices.length) {
    extrudeVertices[i].set(vertices[i].x, vertices[i].y, -50);
  } else {
    extrudeVertices[i].set(vertices[i - vertices.length].x, vertices[i - vertices.length].y, 50);
  }
}
extrudeMesh.geometry.verticesNeedUpdate = true;
  }
  function updateExtrudeMesh() {
    const extrudeVertices = extrudeMesh.geometry.vertices;
    for (let i = 0; i < vertices.length; i++) {
      extrudeVertices[i * 2].set(vertices[i].x, vertices[i].y, 100);
      extrudeVertices[i * 2 + 1].set(vertices[i].x, vertices[i].y, -100);
    }
  
    extrudeMesh.position.set(0,0,0)
  
    console.log("extruder posirtion",extrudeMesh.position);
    extrudeMesh.geometry.verticesNeedUpdate = true;
    extrudeMesh.geometry.elementsNeedUpdate = true;
    extrudeMesh.geometry.computeBoundingBox();
    extrudeMesh.geometry.computeBoundingSphere();
    extrudeMesh.geometry.computeFaceNormals();
    extrudeMesh.geometry.computeVertexNormals();
    const geometrys = extrudeMesh.geometry;
  const faces = geometrys.faces; 
  
    console.log("updated extrude mesh", extrudeVertices);
  }}
  function updateExtrudeMesh() {
    const extrudeVertices = extrudeMesh.geometry.vertices;
    for (let i = 0; i < vertices.length; i++) {
      extrudeVertices[i * 2].set(vertices[i].x, vertices[i].y, 100);
      extrudeVertices[i * 2 + 1].set(vertices[i].x, vertices[i].y, -100);
    }
  
    extrudeMesh.position.set(0,0,0)
  
    console.log("extruder posirtion",extrudeMesh.position);
    extrudeMesh.geometry.verticesNeedUpdate = true;
    extrudeMesh.geometry.elementsNeedUpdate = true;
    extrudeMesh.geometry.computeBoundingBox();
    extrudeMesh.geometry.computeBoundingSphere();
    extrudeMesh.geometry.computeFaceNormals();
    extrudeMesh.geometry.computeVertexNormals();
    const geometrys = extrudeMesh.geometry;
  const faces = geometrys.faces; 
  
    console.log("updated extrude mesh", extrudeVertices);
  }
  
    