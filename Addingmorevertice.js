

  var scene = new THREE.Scene();
  
  //#region  camera
  var orthoCamera = new THREE.OrthographicCamera(
    -150, 150, 
    100, -100,
  1, 500 
  );
  const app = new PIXI.Application({
    width: 800,
    height: 600,
    backgroundColor: 0xAAAAAA,
});

  
  orthoCamera.position.set(0, 0,100);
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
  
    extrudeMesh.material=extrudesolid;
    currentCamera = perspCamera;
  });

  
  //#endregion
  
  //#region Area 
//const Graph = require('graph-data-structure');
class ShapeGraph {
  constructor() {
    this.nodes = {};
    this.edges = {};
  }

  addNode(nodeId, node) {
    this.nodes[nodeId] = node;
  }
 
  removeNode(nodeId) {
    delete this.nodes[nodeId];
    // Remove any edges connected to the removed node
    for (const edgeId in this.edges) {
      if (this.edges.hasOwnProperty(edgeId)) {
        const edge = this.edges[edgeId];
        if (edge.source === nodeId || edge.target === nodeId) {
          delete this.edges[edgeId];
        }
      }
    }
  }

  addEdge(edgeId, sourceNodeId, targetNodeId) {
    this.edges[edgeId] = { source: sourceNodeId, target: targetNodeId };
  }

  removeEdge(edgeId) {
    delete this.edges[edgeId];
  }

  getEdgePoints() {
    const edgePoints = [];
    for (const nodeId of Object.keys(this.nodes)) {
      edgePoints.push(this.nodes[nodeId]);
    }
    console.log("edgepoints",edgePoints);
    return edgePoints;
  }
  getNeighbors(nodeId) {
    const neighbors = [];

    for (const edgeId in this.edges) {
      if (this.edges.hasOwnProperty(edgeId)) {
        const edge = this.edges[edgeId];
        if (edge.source === nodeId) {
          neighbors.push(edge.target);
        } else if (edge.target === nodeId) {
          neighbors.push(edge.source);
        }
      }
    }

    return neighbors;
  }
  createShape() {
    const edgePoints = this.getEdgePoints();
    const shape = new THREE.Shape();
    const visitedEdges = new Set();
  
    for (const edgeId in this.edges) {
      if (this.edges.hasOwnProperty(edgeId)) {
        const edge = this.edges[edgeId];
        const sourceNodeId = edge.source;
        const targetNodeId = edge.target;
  
        if (
          this.nodes.hasOwnProperty(sourceNodeId) &&
          this.nodes.hasOwnProperty(targetNodeId)
        ) {
          const sourceNode = this.nodes[sourceNodeId];
          const targetNode = this.nodes[targetNodeId];
  
          const sourceIndex = edgePoints.findIndex(
            node => node.x === sourceNode.x && node.y === sourceNode.y
          );
          const targetIndex = edgePoints.findIndex(
            node => node.x === targetNode.x && node.y === targetNode.y
          );
          console.log("sourcein",sourceIndex,"targetin",targetIndex);
  
          if (sourceIndex !== -1 && targetIndex !== -1 && sourceIndex !== targetIndex) {
            const source = edgePoints[sourceIndex];
            const target = edgePoints[targetIndex];
  
            const edgeKey = `${sourceIndex}-${targetIndex}`;
  
            if (!visitedEdges.has(edgeKey)) {
              shape.moveTo(source.x, source.y); // Move to the source point before each line
              shape.lineTo(target.x, target.y);
              visitedEdges.add(edgeKey);
            }
            
          }
        }
      }
    }
  
    return shape; 
  }
  
}  
  

const shapeGraph = new ShapeGraph();

// Add initial nodes
shapeGraph.addNode("node1", { x: 0, y: 0 });
shapeGraph.addNode("node2", { x: -200, y: 0 });
shapeGraph.addNode("node3", { x: -200, y: 200 });
shapeGraph.addNode("node4", { x: 0, y: 200 });
shapeGraph.addNode("node5", { x: -300, y: 200 });
shapeGraph.addNode("node6", { x: -300, y: 0 });
shapeGraph.addNode("node7", { x: -200, y: 0});
shapeGraph.addNode("node8", { x: -300, y: -200 });
shapeGraph.addNode("node12",{x:500,y:300});



// Add initial edges
shapeGraph.addEdge("edge1", "node1", "node2");
shapeGraph.addEdge("edge2", "node2", "node3");
shapeGraph.addEdge("edge3", "node3", "node4");
shapeGraph.addEdge("edge4", "node4", "node1");
shapeGraph.addEdge("edge5", "node3", "node5");
shapeGraph.addEdge("edge6", "node5", "node6");
shapeGraph.addEdge("edge7", "node6", "node7");
shapeGraph.addEdge("edge8", "node6", "node8");




const intialshapes=shapeGraph.createShape();



function findShortestClosedLoop(graph, startNode) {
  const queue = [];
  const visited = new Set();
  const parentMap = new Map();
  let shortestLoop = [];

  queue.push({ node: startNode, parent: null });

  while (queue.length > 0) {
    const { node, parent } = queue.shift();
    visited.add(node);
    parentMap.set(node, parent);

    for (const neighbor of graph[node]) {
      if (neighbor === startNode && parent !== null) {
        // Found a closed loop
        const currentLoop = constructLoop(startNode, node, parentMap);
        if (!shortestLoop.length || currentLoop.length < shortestLoop.length) {
          shortestLoop = currentLoop;
        }
      } else if (!visited.has(neighbor)) {
        queue.push({ node: neighbor, parent: node });
      }
    }
  }
  console.log("shortesht",shortestLoop);

  return shortestLoop;
}

function constructLoop(startNode, endNode, parentMap) {
  const loop = [];
  let currentNode = endNode;

  while (currentNode !== startNode) {
    loop.unshift(currentNode);
    currentNode = parentMap.get(currentNode);
  }

  loop.unshift(startNode);
  return loop;
}




class CustomExtrudeGeometry extends THREE.BufferGeometry {
  constructor(intialshapes, extrudeSettings) {
    super();

    const vertices = [];
    const faces = [];

    const depth = extrudeSettings.depth || 100; // Set default extrusion depth if not provided

    const numPoints = intialshapes.curves.length;

    // Extrude each curve segment
    for (let i = 0; i < numPoints; i++) {
      const curve = intialshapes.curves[i];

      const extrudedPoints = curve.getSpacedPoints(1); // Get extruded points for each curve segment

      const startIndex = vertices.length / 3; // Starting index for the current curve segment

      // Add the extruded points as vertices
      for (let j = 0; j < extrudedPoints.length; j++) {
        const point = extrudedPoints[j];
        vertices.push(point.x, point.y, 0); // Add bottom face vertex
        vertices.push(point.x, point.y, depth); // Add top face vertex
      }

      // Add the faces connecting the vertices
      const numVertices = extrudedPoints.length;
      if (numVertices >= 2) {
        for (let k = 0; k < numVertices - 1; k++) {
          const v1 = startIndex + k * 2;
          const v2 = startIndex + k * 2 + 1;
          const v3 = startIndex + (k + 1) * 2;
          const v4 = startIndex + (k + 1) * 2 + 1;
          

          faces.push(v1, v2, v3, v3, v2, v4);
        }
      }
    }

    //Check if the shape is closed
    const closedLoops = findClosedLoops(shapeGraph);

    // Form top and bottom faces for closed loops
    for (const loop of closedLoops) {
      const numVertices = loop.length;
      console.log("loop",loop);

      // Create top face
      for (let i = 0; i < numVertices; i++) {
        const v1 = loop[i] * 2 + 1; // Use top face vertices
        const v2 = loop[(i + 1) % numVertices] * 2 + 1;
        const v3 = loop[i] * 2; // Use bottom face vertices
        faces.push(v1, v2, v3);
      }

      // Create bottom face
      for (let i = 0; i < numVertices; i++) {
        const v1 = loop[(i + 1) % numVertices] * 2; // Use bottom face vertices
        const v2 = loop[i] * 2 + 1; // Use top face vertices
        const v3 = loop[i] * 2; // Use bottom face vertices
        faces.push(v1, v2, v3);
      }
    }

    // Set the vertices and faces of the geometry
    this.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
    this.setIndex(faces);
  }
}
function findClosedLoops(shapeGraph) {
  const closedLoops = [];

  // Perform BFS starting from each node
  for (const nodeId in shapeGraph.nodes) {
    if (shapeGraph.nodes.hasOwnProperty(nodeId)) {
      const startNode = shapeGraph.nodes[nodeId];
      const visited = new Set();
      const parentMap = new Map();
      const queue = [startNode];
      let foundLoop = false;

      while (queue.length > 0) {
        const currentNode = queue.shift();
        visited.add(currentNode);

        // Explore the neighbors of the current node
        for (const neighborId of shapeGraph.getNeighbors(currentNode.id)) {
          if (neighborId === startNode.id) {
            // Found a closed loop
            parentMap.set(neighborId, currentNode.id);
            foundLoop = true;
            break;
          }

          if (!visited.has(neighborId)) {
            queue.push(shapeGraph.nodes[neighborId]);
            parentMap.set(neighborId, currentNode.id);
          }
        }

        if (foundLoop) {
          break;
        }
      }

      if (foundLoop) {
        const loop = [];
        let currentNode = startNode;

        // Reconstruct the closed loop using the parent map
        while (currentNode !== null) {
          loop.unshift(currentNode.id);
          currentNode = shapeGraph.nodes[parentMap.get(currentNode.id)];
        }

        closedLoops.push(loop);
      }
    }
  }

  return closedLoops;
}



const extrudeSettings = {
  steps: 100,
  depth: 200,
  bevelEnabled: true
};

const customExtrudeGeometry = new CustomExtrudeGeometry(intialshapes, extrudeSettings);
const material = new THREE.MeshBasicMaterial({ color: 0xff0000 ,wireframe:true});
const mesh = new THREE.Mesh(customExtrudeGeometry, material);
mesh.position.set(0, 0, -100);

scene.add(mesh);
console.log("meshed",mesh);

let sourceNode = null;
let targetNode = null;







  
    // Create sphere gizmo
    let sphereGeometry = new THREE.SphereGeometry(10,4,4);
    let sphereMaterial = new THREE.MeshBasicMaterial({ color: 0x00ff00 });
    let spheres = [];
    function addSpheresForNewNodes() {
      for (const nodeId in shapeGraph.nodes) {
        if (shapeGraph.nodes.hasOwnProperty(nodeId)) {
          const node = shapeGraph.nodes[nodeId];
          
          const existingSphere = spheres.find((sphere) => sphere.userData.node === node);
          if (!existingSphere) {
            
            const sphere = new THREE.Mesh(sphereGeometry, sphereMaterial);
            sphere.position.set(node.x, node.y, 0);
            sphere.userData.node = node;
            scene.add(sphere);
            spheres.push(sphere);
            console.log("Sphere added for new node");
          }
        }
      }
    }
    addSpheresForNewNodes();

  
    
//Initialize variables
let selectedSphere = null;
let newSphere = null;
let newVertexIndex = null;

// Listen for mouse down events
// document.addEventListener('mousedown', onMouseDown);

// function onMouseDown(event) {
//   // Check if a sphere was clicked
//   const raycaster = new THREE.Raycaster();
//   const mouse = new THREE.Vector2();
//   mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
//   mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;
//   raycaster.setFromCamera(mouse, orthoCamera);
  
//   }


 let sourceNodes=[]
  function handleNodeSelection(event) {
    console.log("clicking")
    // Create a raycaster based on the mouse click event
    const mouses = new THREE.Vector2();
    mouses.x = (event.clientX / window.innerWidth) * 2 - 1;
    mouses.y = -(event.clientY / window.innerHeight) * 2 + 1; 
    console.log("mouse position ", mouse);
    const raycasterS = new THREE.Raycaster();
    raycasterS.setFromCamera(mouses,orthoCamera  );
    const intersects = raycasterS.intersectObjects(spheres);
    console.log(intersects);
    if(intersects.length==0){
      const generate=mouse;
      newnodecreation(generate);

    }
    
  
   
    
    if (intersects.length > 0) {

      const selectedNode = intersects[0].object; {
        if (selectedNode !== null) {
         if (sourceNodes.length < 2) {
          
              sourceNodes.push(selectedNode);
             console.log("Source Node:", selectedNode.userData.node);
             }
  
        if (sourceNodes.length === 2) {
          const sourceNode1 = sourceNodes[0].userData.node;
          const sourceNode2 = sourceNodes[1].userData.node;
          console.log(sourceNode1,sourceNode2); 
          shapeGraph.addEdge(10,sourceNode1,sourceNode2);
          console.log("node",sourceNode1);
          sourceNodes = [];
          
   }
   }
   }
   }
   }
      
  
  

  
  document.addEventListener("click",handleNodeSelection);

 
 
  function newnodecreation(currsorposition){
    
   
  
    const newNode={x:currsorposition.x, y:currsorposition.y};

    // Add the new node to the ShapeGraph
    const nodeId = "node" + Object.keys(shapeGraph.nodes).length + 1; // Generate a unique node ID
    shapeGraph.addNode(nodeId, newNode);
    console.log(shapeGraph.nodes);

    addSpheresForNewNodes()
  }
document.addEventListener("mousemove",nearestnode);

let mouse = new THREE.Vector2();
  
function nearestnode(event) {
  const canvas = document.getElementById('three-container'); // Replace 'three-container' with your canvas ID
  const canvasRect = canvas.getBoundingClientRect();

  const mouse = new THREE.Vector2();
  mouse.x = ((event.clientX - canvasRect.left) / canvasRect.width) * 2 - 1;
  mouse.y = -((event.clientY - canvasRect.top) / canvasRect.height) * 2 + 1;
 // mouse.unproject(currentCamera);
  




 console.log("mouseis moving",mouse) ;
   nearposint(mouse);

   //console.log("nearpoint",nearposint(mouse));
  }
   
function nearposint (cursorPosition){
  let nearestNode = null  

   
  let minDistance = Number.MAX_VALUE;
 for (const nodeId in shapeGraph.nodes)
 if (shapeGraph.nodes.hasOwnProperty(nodeId)) {
  const node = shapeGraph.nodes[nodeId];
 //console.log("node",node);
  const distance = calculateDistance(node, cursorPosition);
  if (distance <minDistance ) {
    minDistance = distance;
 //  console.log("distance",minDistance);
    nearestNode= node;
   //console.log("nearestnode",nearestNode);
   calculateAngle(nearestNode, cursorPosition);
  // const anglesdegreees=calculateAngle.angleDegrees;
  // createLine(nearestNode, anglesdegreees);
  drawAxisLines(nearestNode, cursorPosition );

  }
}

//
return  nearestNode;}


function calculateDistance(point1, point2) {
  const dx = point2.x - point1.x;
  const dy = (point2.y - point1.y);
 // console.log("dx",dx,"dy",dy);
  return Math.sqrt(dx * dx + dy * dy);
}



function calculateAngle(nearestNode, cursorPosition) {
  // Subtract the nearest node position from the cursor position
  const relativePosition = new THREE.Vector3(
    cursorPosition.x - nearestNode.x,
    cursorPosition.y - nearestNode.y,
    0 // Assuming the z-coordinate is 0
  );

  // Convert the relative position to the local coordinate system of the nearest node
  const localPosition = relativePosition.clone();

  // Calculate the angle in radians using the local position
  const angleRadians = Math.atan2 (localPosition.y, localPosition.x);
//console.log("angleradians",angleRadians);

const angleDegrees = (angleRadians *180) / Math.PI;// we  have to redo the code for the 360 degrees
  
  //console.log("angele",angleDegrees);
 

  return angleDegrees;

}

//track of the currently drawn axis lines
let xAxisLine = null;
let yAxisLine = null;

function drawAxisLines(nearestNode, cursorPosition, scene) {
  // Calculate the angle between the nearest node and cursor position
  const angle = calculateAngle(nearestNode, cursorPosition);

  // Define the angle ranges (in degrees) for snapping to axes
  const snapRanges = [
    { min: -10, max: 10, axis: 'x' },    // Snap to x-axis within ±10 degrees
    { min: 80, max: 100, axis: 'y' },   // Snap to y-axis within ±10 degrees
    { min: 170, max: 190, axis: 'x' },  // Snap to x-axis within ±10 degrees
    { min: 260, max: 280, axis: 'y' }   // Snap to y-axis within ±10 degrees
  ];

  // Check if the angle falls within any of the snap ranges
  for (const snapRange of snapRanges) {
    if (angle >= snapRange.min && angle <= snapRange.max) {
      // Clear the previously drawn lines
      if (xAxisLine) {
        scene.remove(xAxisLine);
        xAxisLine = null;
      }
      if (yAxisLine) {
        scene.remove(yAxisLine);
        yAxisLine = null;
      }

      // Create lines for the specified axis
      if (snapRange.axis === 'x') {
        const xAxisGeometry = new THREE.Geometry();
        cursorPosition.y=nearestNode.y;
       // cursorPosition.y!=nearestNode.y
       //console.log("cursor position",cursorPosition,"nodeposition",nearestNode);


       // Define points for the x-axis
        const xAxisStart = new THREE.Vector3(nearestNode.x - 1000, nearestNode.y, 0);
        const xAxisEnd = new THREE.Vector3(nearestNode.x + 1000, nearestNode.y, 0);
        xAxisGeometry.vertices.push(xAxisStart, xAxisEnd);
        xAxisLine = new THREE.Line(xAxisGeometry, new THREE.LineBasicMaterial({ color: 0xff0000 }));
        scene.add(xAxisLine);
      //  console.log("X-axis line added");
      } else if (snapRange.axis === 'y') {
        const yAxisGeometry = new THREE.Geometry();
        cursorPosition.x=nearestNode.x;
       // cursorPosition.x!=nearestNode.x
      // console.log("cursor position",cursorPosition,"nodeposition",nearestNode);


        // Define points for the y-axis
        const yAxisStart = new THREE.Vector3(nearestNode.x, nearestNode.y - 1000, 0);
        const yAxisEnd = new THREE.Vector3(nearestNode.x, nearestNode.y + 1000, 0);
        yAxisGeometry.vertices.push(yAxisStart, yAxisEnd);
        yAxisLine = new THREE.Line(yAxisGeometry, new THREE.LineBasicMaterial({ color: 0xff0000 }));
        scene.add(yAxisLine);
      //  console.log("Y-axis line added");
      }
      
      return; // Exit the loop once the lines  are added
    }
  }
  

  // Clear the lines when the cursor angle is not within any range
  if (xAxisLine) {
    scene.remove(xAxisLine);
    xAxisLine = null;
  }
  if (yAxisLine) {
    scene.remove(yAxisLine);
    yAxisLine = null;
    
  }
 

 
}

const canvas = document.getElementById('three-container'); // or 'pixi-container'
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
renderer.setSize(2000, 2000); // Set the desired size

document.body.appendChild( renderer.domElement );
   
  
//   //CAMERA CONTROLS
  var controls = new THREE.OrbitControls( perspCamera, renderer.domElement );
  
  controls.enableRotate=true;
  var orthocontrols=new THREE.OrbitControls( orthoCamera, renderer.domElement );
  orthocontrols.enableRotate=false;
  orthoCamera.enablePan=true;
  orthocontrols.enablescreenSpacePanning=true;
  
  
  // Render loop
  var animate = function () {
  requestAnimationFrame( animate );
  controls.update();
  renderer.render( scene, currentCamera );
  };
  animate();
  
// // Create a PixiJS stage and renderer
// const pixiContainer = document.getElementById("pixi-container");
// const pixiApp = new PIXI.Application({ width: 2000, height: 2000, backgroundColor: 0xAAAAAA });
// pixiContainer.appendChild(pixiApp.view);
// // Initialize your PIXI.js stage, sprites, and graphics here.
