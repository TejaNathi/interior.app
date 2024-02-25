//import * as PIXI from 'pixi.js'

import * as PIXI from 'pixi.js';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls';
import { Viewport } from 'pixi-viewport'

const uuid = require('uuid');



//import Viewport from  './node_modules/pixi-viewport/dist/pixi_viewport.';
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
    // addEdge(edgeId, sourceNodeId, targetNodeId) {
    //   this.edges[edgeId] = { source: sourceNodeId, target: targetNodeId };
    
    //   // Get the newly added edge
    //   const newEdge = this.edges[edgeId];
    //   const edgeKeys = Object.keys(this.edges); // Get the keys of this.edges
    
    //   // Iterate through all other edges
    //   for (const otherEdgeId of edgeKeys) {
    //     if (otherEdgeId !== edgeId) {
    //       const otherEdge = this.edges[otherEdgeId];
    //       // Detect intersection between the new edge and otherEdge
    //       const intersectionPoint = this.detectEdgeIntersection(newEdge, otherEdge);
    //       console.log("Intersection:", intersectionPoint);
    //       if (intersectionPoint && this.onSegment(intersectionPoint, newEdge) && this.onSegment(intersectionPoint, otherEdge)) {
    //         // Generate a unique nodeId for the new node
    //         const newNodeId = uuid.v4();// Unique ID for the new node
    //         // Create a new node at the intersection point
    //         const newNode = { x: intersectionPoint.x, y: intersectionPoint.y };
    //         // Add the new node to the graph
    //         shapeGraph.addNode(newNodeId, newNode);
    //         console.log("allnode",this.getAllNodes());
         

    //       }
    //     }
    //   }
    // }

    // onSegment(point, edge) {
    //   const [p1, p2] = [this.nodes[edge.source], this.nodes[edge.target]];
    //   return (
    //     (point.x <= Math.max(p1.x, p2.x) && point.x >= Math.min(p1.x, p2.x)) &&
    //     (point.y <= Math.max(p1.y, p2.y) && point.y >= Math.min(p1.y, p2.y))
    //   );
    // }
    
    
    // detectEdgeIntersection(newEdge, otherEdge) {
    //   console.log("till here it is working ");
    //   const currentSourceNode = this.nodes[newEdge.source];
    //   const currentTargetNode = this.nodes[newEdge.target];
    
    //   const otherSourceNode = this.nodes[otherEdge.source];
    //   const otherTargetNode = this.nodes[otherEdge.target];
    
    
    //   return this.isIntersecting(
    //     currentSourceNode,
    //     currentTargetNode,
    //     otherSourceNode,
    //     otherTargetNode
    //   );
    // }
    
    // isIntersecting(currentSourceNode, currentTargetNode, otherSourceNode, otherTargetNode) {
    //   const currentSlope = this.slope(currentSourceNode, currentTargetNode);
    //   const otherSlope = this.slope(otherSourceNode, otherTargetNode);
    
    //   // Check if the slopes are parallel
    //   if (currentSlope === otherSlope) {
    //     return false;
    //   }
    
    //   // Calculate the intersection point
    //   const intersect = {};
    //   if (currentSlope === false) {
    //     intersect.x = currentSourceNode.x;
    //     intersect.y = otherSlope * intersect.x + this.yint(otherSourceNode, otherTargetNode);
    //   } else if (otherSlope === false) {
    //     intersect.x = otherSourceNode.x;
    //     intersect.y = currentSlope * intersect.x + this.yint(currentSourceNode, currentTargetNode);
    //   } else {
    //     intersect.x =
    //       (this.yint(otherSourceNode, otherTargetNode) - this.yint(currentSourceNode, currentTargetNode)) /
    //       (currentSlope - otherSlope);
    //     intersect.y = currentSlope * intersect.x + this.yint(currentSourceNode, currentTargetNode);
    //   }
    
    //   return intersect;
    // }
    
    // yint(sourceNode, targetNode) {
    //   if (sourceNode.x === targetNode.x) {
    //     return sourceNode.x === 0 ? 0 : false;
    //   }
    //   if (sourceNode.y === targetNode.y) {
    //     return sourceNode.y;
    //   }
    //   return sourceNode.y - this.slope(sourceNode, targetNode) * sourceNode.x;
    // }
    
    // slope(sourceNode, targetNode) {
    //   let slope;
    //   if (sourceNode.x !== targetNode.x) {
    //     slope = (targetNode.y - sourceNode.y) / (targetNode.x - sourceNode.x);
    //   } else {
    //     slope = false;
    //   }
    //   return slope;
    // }
    
   
    
  
    removeEdge(edgeId) {
      delete this.edges[edgeId];
    }
    splitedges(edgeId, nodesArray) {
      const edge = this.edges[edgeId];
      const sourceNode = this.nodes[edge.source];
    
      // Calculate distances of each node from the source node
      const distances = nodesArray.map(node => this.calculateDistance(node, sourceNode));
    
      // Create an array of indices sorted based on distances
      const sortedIndices = distances.map((_, index) => index).sort((a, b) => distances[a] - distances[b]);
    
      // Reorder nodesArray based on sorted indices
      const sortedNodesArray = sortedIndices.map(index => nodesArray[index]);
    
      // Create new edges based on the sorted nodes array
      let prevNodeId = edge.source;
      for (let i = 0; i < sortedNodesArray.length; i++) {
        const newNodeId = uuid.v4(); // Unique ID for the new node
        const newNode = sortedNodesArray[i];
        this.addNode(newNodeId, newNode);
    
        // Add new edge from previous node to current node
        const newEdgeId = uuid.v4(); // Unique ID for the new edge
        this.addEdge(newEdgeId, prevNodeId, newNodeId);
        console.log("New edge from", prevNodeId, "to", newNodeId, "created.");
    
        prevNodeId = newNodeId; // Update previous node ID for next iteration
      }
    
      // Add edge from last node to target node
      const lastNodeId = prevNodeId;
      const targetNodeId = edge.target;
      const lastEdgeId = uuid.v4(); // Unique ID for the new edge
      this.addEdge(lastEdgeId, lastNodeId, targetNodeId);
      console.log("New edge from", lastNodeId, "to target node", targetNodeId, "created.");
    }
    
    calculateDistance(node1, node2) {
      const dx = node1.x - node2.x;
      const dy = node1.y - node2.y;
      return Math.sqrt(dx * dx + dy * dy);
    }
    
    
 splitEdges(edgeId, nodesArray) {
      const edge = this.edges[edgeId];
      const sourceNodeId = edge.source;
    
      // Calculate distances of each node from the source node
      const distances = {};
      nodesArray.forEach(nodeId => {
          const node = this.nodes[nodeId];
          const distance = Math.sqrt(Math.pow(node.x - this.nodes[sourceNodeId].x, 2) + Math.pow(node.y - this.nodes[sourceNodeId].y, 2));
          distances[nodeId] = distance;
      });
    
      // Sort the nodes based on their distances from the source node
      nodesArray.sort((a, b) => distances[a] - distances[b]);
    
      // Iterate over the sorted nodes and add edges accordingly
      let prevNodeId = sourceNodeId;
      nodesArray.forEach(nodeId => {
          // Add a new edge between the source node and the current node
          const newEdgeId = uuid.v4(); // Generate unique ID for the new edge
          this.addEdge(newEdgeId, prevNodeId, nodeId);
    
          // Prepare for the next iteration
          prevNodeId = nodeId;
      });
    
      // Add the final edge between the last node and the target node of the original edge
      const newEdgeId = uuid.v4(); // Generate unique ID for the new edge
      this.addEdge(newEdgeId, prevNodeId, edge.target);
    
      // Remove the original edge
      this.removeEdge(edgeId);
  }
  
  
  
    splitEdge(edgeId, newNodeId) {
      const edge = this.edges[edgeId];
    
      if (edge) {
        // Get the source and target nodes of the existing edge
        const sourceNodeId = edge.source;
        const targetNodeId = edge.target;
    
        // Generate unique IDs for the new edges
        const newEdge1Id = uuid.v4(); // Unique ID for the first edge
        const newEdge2Id =  uuid.v4(); // Unique ID for the second edge
    
        // Add the new edges
        this.addEdge(newEdge1Id, sourceNodeId, newNodeId);
        this.addEdge(newEdge2Id, newNodeId, targetNodeId);
    
        // Remove the original edge
        this.removeEdge(edgeId);
    
      //  // console.log("New Edge 1 ID:", newEdge1Id);
      //  // console.log("New Edge 2 ID:", newEdge2Id);
      //   console.log("edgessssssss",this.getAllEdges());
      }
    }
    
    getsnapnode(nodeid, nearbynode) {
      for (const edgeId in this.edges) {
        if (this.edges.hasOwnProperty(edgeId)) {
          const edge = this.edges[edgeId];
    
          if (edge.source === nodeid) {
            edge.source = nearbynode; // Use = for assignment
           // console.log("Updated source for edge", edgeId, "to", nearbynode);
          } else if (edge.target === nodeid) {
            edge.target = nearbynode; // Use = for assignment
           // console.log("Updated target for edge", edgeId, "to", nearbynode);
          }
        }
      }
    
      // After updating edges, you might want to keep the original node's position for other updates.
       this.removeNode(nodeid);
    }
    
    getEdgePoints() {
      const edgePoints = [];
      for (const nodeId of Object.keys(this.nodes)) {
        edgePoints.push(this.nodes[nodeId]);
      }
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
    findClosedShapes() {
      const visitedNodes = {};
      const shapes = [];
  
      for (const nodeId in this.nodes) {
        if (!visitedNodes[nodeId]) {
          const shape = this.dfs(nodeId, {}, [], null, nodeId);
         
          if (shape.length > 2) {
            shapes.push(shape);
            shape.forEach((node) => (visitedNodes[node] = true));
           // console.log("shapes",shapes);
          }
        }
      }
     
  
      return shapes;
    }
  
    // Updated DFS function
    dfs(nodeId, visited, path, parent, startNode) {
      visited[nodeId] = true;
      path.push(nodeId);
    
      for (const edgeId in this.edges) {
        if (this.edges.hasOwnProperty(edgeId)) {
          const edge = this.edges[edgeId];
          if (edge.source === nodeId || edge.target === nodeId) {
            const neighbor = edge.source === nodeId ? edge.target : edge.source;
            
            if (neighbor !== parent) {
              console.log("parent",startNode,path.length);
              if (neighbor === startNode && path.length > 2) {
                path.push(startNode);
            
                return path;
                
              }
              if (!visited[neighbor]) {
                const cycle = this.dfs(neighbor, visited, path, nodeId, startNode);
                if (cycle.length > 0) {
                  return cycle;
                }
              }
            }
          }
        }
      }
    
      path.pop();
      visited[nodeId] = false; // Reset visited status for backtracking
      return [];
    }
    
  
    
    createShapesFromCycles() {
      const closedShapes = this.findClosedShapes();
      const shapeGraphicsArray = [];
    
      for (const shape of closedShapes) {
        const graphics = this.createShapeFromCycle(shape);
        shapeGraphicsArray.push(graphics);
      }
    
      return shapeGraphicsArray;
    }
    
    // Function to create a face or shape based on a cycle
    createShapeFromCycle(cycle) {
      const graphics = new PIXI.Graphics();
      graphics.beginFill(0xFF0000);
    
      const nodes = cycle.map(nodeId => this.nodes[nodeId]);
     // console.log("nodess",nodes);
    
      // Extract x and y coordinates from nodes
      const points = nodes.map(node => new PIXI.Point(node.x , node.y));
    //  console.log("pointsss",points);
    
      // Draw filled polygon
      graphics.drawPolygon(points);
    //  console.log("graphics",graphics.drawPolygon);
    
      graphics.endFill();
      app.stage.addChild(graphics);
      return graphics;
    }

    
    getAllNodes() {
      return this.nodes;
    }
  
    getAllEdges() {
      return this.edges;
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
          //    console.log("sourcein",sourceIndex,"targetin",targetIndex);
      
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
      
      createPIXIShape() {
        const edgePoints = this.getEdgePoints();
        const visitedEdges = new Set();
        const graphics = new PIXI.Graphics();
        const edgeIdToGraphics = {}; // Create a mapping from edgeId to graphics object
      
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
      
              if (sourceIndex !== -1 && targetIndex !== -1 && sourceIndex !== targetIndex) {
                const source = edgePoints[sourceIndex];
                const target = edgePoints[targetIndex];
      
                const edgeKey = `${sourceIndex}-${targetIndex}`;
      
                if (!visitedEdges.has(edgeKey)) {
                  const line = new PIXI.Graphics();
                  line.lineStyle({
                    width: 15,       // Line width
                    color: 0xC0C0C0, // Line color
                    alignment: 0.5,  // 0.5 for outside stroke
                  }); // Line color and width
                  line.moveTo(source.x, source.y);
                  line.lineTo(target.x, target.y);
                  line.edgeId = edgeId; // Store the edgeId on the line
                  graphics.addChild(line); // Add the line to the graphics container
                  visitedEdges.add(edgeKey);

                //  console.log("lines",line);
                }
              }
            }
          }
        }
      
        // Make sure you have access to edgeIdToGraphics when you need to interact with the lines
       // this.edgeIdToGraphics = edgeIdToGraphics;
      
        return graphics;
      }
      handleEdgeCreation() {
        if (selectedEdgeIds !== null) {
          const edge = shapeGraph.edges[selectedEdgeIds];
          const sourceNodeId = edge.source;
          const targetNodeId = edge.target;
      
          const sourceNodeEdges = this.getConnectedEdges(sourceNodeId);
          const targetNodeEdges = this.getConnectedEdges(targetNodeId);
      
          if (sourceNodeEdges.length > 1) {
            const newSourceNodeId = `${sourceNodeId}_duplicate`;
            this.duplicateNode(sourceNodeId, newSourceNodeId);
            this.addNewEdge(newSourceNodeId, sourceNodeId);
            this.replaceSourceNode(selectedEdgeIds, newSourceNodeId);
          } else if (targetNodeEdges.length > 1) {
            const newTargetNodeId = `${targetNodeId}_duplicate`;
            this.duplicateNode(targetNodeId, newTargetNodeId);
            this.addNewEdge(targetNodeId, newTargetNodeId);
            this.replaceTargetNode(selectedEdgeIds, newTargetNodeId);
          }
        }
      }
      
      getConnectedEdges(nodeId) {
        const connectedEdges = [];
        for (const edgeId in this.edges) {
          const edge = this.edges[edgeId];
          if (edge.source === nodeId || edge.target === nodeId) {
            connectedEdges.push(edgeId);
          }
        }
        return connectedEdges;
      }
      
      duplicateNode(nodeId, newNodeId) {
        const newNode = { x: this.nodes[nodeId].x, y: this.nodes[nodeId].y };
        this.addNode(newNodeId, newNode);
      }
      
      addNewEdge(sourceNodeId, targetNodeId) {
        const edgeId = Date.now().toString();
        this.addEdge(edgeId, sourceNodeId, targetNodeId);
      }
      
      replaceSourceNode(edgeId, newSourceNodeId) {
        const edge = this.edges[edgeId];
        edge.source = newSourceNodeId;
      }
      
      replaceTargetNode(edgeId, newTargetNodeId) {
        const edge = this.edges[edgeId];
        edge.target = newTargetNodeId;
      }
      
      
      
    
  }
  

// create viewport


function splitingnodes(edgeId) {
  

  // Get the newly added edge
  const newEdge = shapeGraph.edges[edgeId];
  const edgeKeys = Object.keys(shapeGraph.edges); // Get the keys of this.edges
let nodeidss=[];
  // Iterate through all other edges
  for (const otherEdgeId of edgeKeys) {
    if (otherEdgeId !== edgeId) {
      const otherEdge = shapeGraph.edges[otherEdgeId];
      // Detect intersection between the new edge and otherEdge
      const intersectionPoint = detectEdgeIntersection(newEdge, otherEdge);
      
      if (intersectionPoint && onSegment(intersectionPoint, newEdge) && onSegment(intersectionPoint, otherEdge)) {
        console.log("onsegment");
        const newNodeId = uuid.v4();// Unique ID for the new node
        // Create a new node at the intersection point
        const newNode = { x: intersectionPoint.x, y: intersectionPoint.y };
        nodeidss.push(newNodeId);
        // Add the new node to the graph
        shapeGraph.addNode(newNodeId, newNode);
      // shapeGraph.splitEdge(edgeId, newNodeId);
        // Split the other edge at the intersection point
        shapeGraph.splitEdge(otherEdgeId, newNodeId);
     
      console.log("allnode",newNodeId);


      }
    }
  }
 shapeGraph.splitEdges(edgeId, nodeidss);

 updatePolygons();
 updateCircles();
 removeExistingShapeAndCreateNewShape();  
}

function onSegment(point, edge) {
  const [p1, p2] = [shapeGraph.nodes[edge.source], shapeGraph.nodes[edge.target]];
  return (
    (point.x <= Math.max(p1.x-0.01, p2.x-0.01) && point.x >= Math.min(p1.x-0.01, p2.x-0.01)) &&
    (point.y <= Math.max(p1.y-0.01, p2.y-0.01) && point.y >= Math.min(p1.y-0.01, p2.y-0.01))
  );
}


function detectEdgeIntersection(newEdge, otherEdge) {
  console.log("till here it is working ");
  const currentSourceNode = shapeGraph.nodes[newEdge.source];
  const currentTargetNode = shapeGraph.nodes[newEdge.target];

  const otherSourceNode = shapeGraph.nodes[otherEdge.source];
  const otherTargetNode = shapeGraph.nodes[otherEdge.target];


  return isIntersecting(
    currentSourceNode,
    currentTargetNode,
    otherSourceNode,
    otherTargetNode
  );
}

function isIntersecting(currentSourceNode, currentTargetNode, otherSourceNode, otherTargetNode) {
  const currentSlope = findslope(currentSourceNode, currentTargetNode);
  const otherSlope = findslope(otherSourceNode, otherTargetNode);

  // Check if the slopes are parallel
  if (currentSlope === otherSlope) {
    return false;
  }

  // Calculate the intersection point
  const intersect = {};
  if (currentSlope === false) {
    intersect.x = currentSourceNode.x;
    intersect.y = otherSlope * intersect.x + yint(otherSourceNode, otherTargetNode);
  } else if (otherSlope === false) {
    intersect.x = otherSourceNode.x;
    intersect.y = currentSlope * intersect.x + yint(currentSourceNode, currentTargetNode);
  } else {
    intersect.x =
      (yint(otherSourceNode, otherTargetNode) - yint(currentSourceNode, currentTargetNode)) /
      (currentSlope - otherSlope);
    intersect.y = currentSlope * intersect.x + yint(currentSourceNode, currentTargetNode);
  
  }

  return intersect;
}

function yint(sourceNode, targetNode) {
  if (sourceNode.x === targetNode.x) {
    return sourceNode.x === 0 ? 0 : false;
  }
  if (sourceNode.y === targetNode.y) {
    return sourceNode.y;
  }
  return sourceNode.y - findslope(sourceNode, targetNode) * sourceNode.x;
}

function findslope(sourceNode, targetNode) {
  let slopess;
  if (sourceNode.x !== targetNode.x) {
    slopess = (targetNode.y - sourceNode.y) / (targetNode.x - sourceNode.x);
  } else {
    slopess = false;
  }
  return slopess;
}



  const canvasWidth = window.innerWidth;
  const canvasHeight = window.innerHeight;
  
  // Create a PixiJS application with the shared canvas size
  const app = new PIXI.Application({
    width: canvasWidth,
    height: canvasHeight,
    
  })
document.body.appendChild(app.view)
// Create an instance of your modified ShapeGraph
const shapeGraph = new ShapeGraph();

// Create an instance of the Viewport class
const viewport = new Viewport({
    screenWidth: window.innerWidth,
    screenHeight: window.innerHeight,
    worldWidth: canvasWidth,
    worldHeight: canvasHeight,
    divWheel: app.view,
    

    events: app.renderer.events// the interaction module is important for wheel to work properly when renderer.view is placed or scaled
})

// add the viewport to the stage
app.stage.addChild(viewport)

// activate plugins
viewport .drag() .pinch().decelerate().wheel()
app.renderer.backgroundColor = 0xf0f0f0; // Light gray color in hexadecimal format

// Or, if you prefer setting it through the Viewport:
viewport.backgroundColor = 0xf0f0f0; 
// add a red box
const sprite = viewport.addChild(new PIXI.Sprite(PIXI.Texture.WHITE))
sprite.tint = 0xff0000
sprite.width = sprite.height = 100
sprite.position.set(100, 100)

//Add nodes and edges to the shape graph as needed
// shapeGraph.addNode("node1", { x: 500, y: 500});
// shapeGraph.addNode("node2", { x: 500, y: 1000 });
// shapeGraph.addNode("node3", { x: 1000, y: 1000 });
// shapeGraph.addNode("node4", { x: 1000, y: 500});
// shapeGraph.addNode("node5",{x:1500,y:500});
// // shapeGraph.addNode("node6",{x:800,y:400});
// // shapeGraph.addNode("node7",{x:800,y:800});
// // shapeGraph.addNode("node8",{x:1200,y:400});




// shapeGraph.addEdge("edge1", "node1", "node2");
// shapeGraph.addEdge("edge2", "node2", "node3");
// shapeGraph.addEdge("edge3", "node3", "node4");
// shapeGraph.addEdge("edge4", "node4", "node1");
// shapeGraph.addEdge("edge5", "node4", "node5");
// shapeGraph.addEdge("edge6", "node3", "node5");
// shapeGraph.addEdge("edge7", "node7", "node6");
// shapeGraph.addEdge("edge8", "node7", "node8");
// shapeGraph.addEdge("edge9", "node8", "node6");


const pixiShapepolygons = shapeGraph.createShapesFromCycles();
pixiShapepolygons.forEach((polygon, index) => {
  polygon.name = `polygon_${index}`;
 viewport.addChild(polygon);
});

function updatePolygons() {
  // Remove existing polygons
  viewport.children.forEach(child => {
    if (child.name && child.name.startsWith('polygon_')) {
      viewport.removeChild(child);
    }
  });

  // Create and add new polygons
  const pixiShapepolygons = shapeGraph.createShapesFromCycles();
  pixiShapepolygons.forEach((polygon, index) => {
    polygon.name = `polygon_${index}`;
    viewport.addChild(polygon);
  });
}



// Create a PIXI.js shape based on the graph
let pixiShape = shapeGraph.createPIXIShape();
pixiShape.name = "shape";

// Add the PIXI.js shape to the PIXI stage
viewport.addChild(pixiShape);


//console.log("edgeIdToGraphics",pixiShape.children);
let selectedCircle = null;
let isDragging = false;
let clickedCircle = null;
let clickecirid=null;
let neighbors= null;
    
 let selectedNode = null;
 const allnode=shapeGraph.getAllNodes();
// console.log("nodes",allnode);

 let isrectselected= false;

 let isclicked=false;
 const instatiatebutton=document.getElementById("instatiate")
 document.getElementById('instatiate').addEventListener('click', () => {
  isclicked=true;
 
});



  
  // Center the viewport on the sprite


const  circles = [];


// Function to add circles for new nodes
function addCirclesForNewNodes() {
  for (const nodeId in shapeGraph.nodes) {
    if (shapeGraph.nodes.hasOwnProperty(nodeId)) {
      const node = shapeGraph.nodes[nodeId];

      const existingCircle = circles.find((circleData) => circleData.node === node);
      if (!existingCircle) {
        const circle = new PIXI.Graphics();
        circle.beginFill(0x00ff00);
        circle.drawCircle(0, 0, 15);
        circle.endFill();
        circle.x = node.x;
        circle.y = node.y;    
        circle.interactive = true; // Ensure interaction is enabled
        circle.data = { node, nodeId};
        const container = new PIXI.Container();
        viewport.addChild(circle);
                
        circles.push({ circle, node, nodeId });
      }
    }
  }
}
const onResize = () => {
  app.renderer.resize(window.innerWidth, window.innerHeight);
  viewport.resize(window.innerWidth, window.innerHeight);
};


let slope=null;
let orientation=null;
window.addEventListener("resize", onResize);

 pixiShape.interactive = true; // Enable interaction
 pixiShape.buttonMode = true; // Set cursor to pointer
 let selectedEdgeId = null;
 let angleSSS=null ;
viewport.on("pointerdown", (event) => {

  const globalPosition = event.data.global;
  circles.forEach((circleData) => {
    const circle = circleData.circle;

    // Check if the click happened inside the circle
    if (circle.containsPoint(new PIXI.Point(globalPosition .x, globalPosition .y))) {
      // This circle was clicked
      clickedCircle = circleData.node;
      shapeGraph.getNeighbors(clickedCircle);
      clickecirid = circleData.nodeId;
      neighbors = shapeGraph.getNeighbors(clickecirid);
      selectedNode = shapeGraph.nodes[clickecirid];
      selectedCircle = circle;
      isDragging = true;
      viewport.pause=true;
      return;
    }
  });
  selectedEdgeId=checkPointerOverLine(pixiShape, globalPosition) ;
  console.log("selectededge",selectedEdgeId);
  if (selectedEdgeId){
    viewport.pause=true;
    const connectedEdges =getConnectedEdges(selectedEdgeId);

console.log("connectededge source",connectedEdges);




let  edgeOrientation;
let sourceOrientation; 
const selectedEdge = shapeGraph.edges[selectedEdgeId];
const sourceNode = shapeGraph.nodes[selectedEdge.source];
const targetNode = shapeGraph.nodes[selectedEdge.target];
   const deltaXs = targetNode.x - sourceNode.x;
const deltaYs =  targetNode.y - sourceNode.y;

if (deltaXs === 0) {
slope = Infinity; // Vertical line, slope is undefined
} else {
// Calculate the slope of the line
slope = deltaYs / deltaXs;
}

console.log("Slope of edge",":",   slope);
if (Math.abs(slope) > 1) {
orientation = "y"; // More inclined towards the y-axis
} else {
orientation = "X"; // More inclined towards the x-axis
}
console.log("Orientation of edge:", orientation);

const connectedEdgesTarget = getConnectedEdgesnode(selectedEdge.source,selectedEdgeId);
console.log("connectedtarge",connectedEdgesTarget);
for (const edgeId of connectedEdgesTarget) {
  const edge = shapeGraph.edges[edgeId];
  const edgeSourceNode = shapeGraph.nodes[edge.source];
  const edgeTargetNode = shapeGraph.nodes[edge.target];
  

  // Determine the orientation of the connected edge

  if (edgeSourceNode.x === edgeTargetNode.x) {
    edgeOrientation = 'vertical';
    angleSSS=calculateAngles(selectedEdgeId,edgeId);
    console.log("anglesss",angleSSS);
  } else if (edgeSourceNode.y === edgeTargetNode.y) {
    edgeOrientation= 'horizontal';
    angleSSS=calculateAngles(selectedEdgeId,edgeId);
    console.log("anglessshorizontaltarget",angleSSS);
  }



    break; // Break out of the loop once orientation is found
  
}
  }

});


function handleCircleInteraction(circleData, globalPosition) {
  const circle = circleData.circle;
  const pointerPosition = new PIXI.Point(globalPosition.x, globalPosition.y);

  if (circle.containsPoint(pointerPosition)) {
    // Increase circle size when pointer is over it
    circle.scale.set(1.2);
    mouseovercircle = circleData.nodeId;
    mouseoncirle = true;
    console.log("mouseovercircle", mouseoncirle);
  } else {
    // Restore original size when pointer is outside the circle
    circle.scale.set(1);
    
  }
}
function checkPointerOverLine(pixiShape, globalPosition) {
  let selectedEdgeIds = null;
  pixiShape.children.forEach((line) => {
    const bounds = line.getBounds();
    if (
      globalPosition.x >= bounds.x && globalPosition.x <= bounds.x + bounds.width &&
      globalPosition.y >= bounds.y && globalPosition.y <= bounds.y + bounds.height
    ) {
      // Cursor is over this line
      selectedEdgeIds = line.edgeId;
      return; 
    }
  });
  return selectedEdgeIds;
}
function calculateAngles(edgeId1, edgeId2) {
  // Get the edges from the ShapeGraph class
  const edge1 = shapeGraph.edges[edgeId1];
  const edge2 = shapeGraph.edges[edgeId2];

  // Get the vectors representing the edges
  const vector1 = { x: shapeGraph.nodes[edge1.target].x - shapeGraph.nodes[edge1.source].x, y: shapeGraph.nodes[edge1.target].y - shapeGraph.nodes[edge1.source].y };
  console.log("vector1",vector1);
  const vector2 = { x: shapeGraph.nodes[edge2.target].x - shapeGraph.nodes[edge2.source].x, y: shapeGraph.nodes[edge2.target].y - shapeGraph.nodes[edge2.source].y };

  // Calculate the dot product
  const dotProduct = vector1.x * vector2.x + vector1.y * vector2.y;

  // Calculate the magnitudes
  const magnitude1 = Math.sqrt(vector1.x**2 + vector1.y**2);
  const magnitude2 = Math.sqrt(vector2.x**2 + vector2.y**2);

  // Calculate the cosine of the angle
  const cosineAngle = dotProduct / (magnitude1 * magnitude2);

  // Check if the angle is acute or obtuse
  if (cosineAngle > 0) {
    // The angle is acute, so use the cosine to calculate the angle
    const angleRadians = Math.acos(cosineAngle);
    const angleDegrees = (angleRadians * 180) / Math.PI;
    return angleDegrees;
  } else {
    // The angle   is obtuse, so subtract the cosine from 1 to get the sine and calculate the angle
    const sineAngle = Math.sqrt(1 - cosineAngle**2);
    const angleRadians = Math.asin(sineAngle);
    const angleDegrees = (angleRadians * 180) / Math.PI;
    return angleDegrees;
  }
}


function moveEdge(selectedEdgeId, mouseX, mouseY) {
  const selectedEdge = shapeGraph.edges[selectedEdgeId];
  const sourceNode = shapeGraph.nodes[selectedEdge.source];
  const targetNode = shapeGraph.nodes[selectedEdge.target];
  
  // Calculate the delta between the mouse position and the source node position
const mousedirectionx=Math.sign(mouseX)
const mousedirectiony=Math.sign(mouseY)
let deltaXs;
let deltaYs;
let deltaXts;
let deltaYts;
let center_x = (sourceNode.x + targetNode.x) / 2
let center_y = (sourceNode.y + targetNode.y) / 2


let delta_x =   mouseX- center_x 
let delta_y = center_y - mouseY







let slopes;
let slopestarget;

let anglesdirection;
  // Get the orientations of connected edges
  let sourceOrientation = '';
  let targetOrientation = '';
  let edgeOrientations;
  let edgeOrientation;
  // Get the connected edges of the source node
  const connectedEdgesSource =getConnectedEdgesnode(selectedEdge.source,selectedEdgeId);
  console.log("nectedsource",connectedEdgesSource);
  for (const edgeId of connectedEdgesSource) {
    const edge = shapeGraph.edges[edgeId];
    const edgeSourceNode = shapeGraph.nodes[edge.source];
    const edgeTargetNode = shapeGraph.nodes[edge.target];
   
     deltaXs = edgeTargetNode.x - edgeSourceNode.x;
     deltaYs = edgeTargetNode.y - edgeSourceNode.y;

    if (deltaXs === 0) {
slopes = Infinity; // Vertical line, slope is undefined
} else {
// Calculate the slope of the line
slopes = deltaYs / deltaXs;
}
console.log("notworkinggggggg",delta_x,sourceNode.x,sourceNode.y,deltaXs);

console.log("Slope of edge",":",   slopes);
if (Math.abs(slopes) > 1) {
  sourceOrientation = "y"; // More inclined towards the y-axis
} else {
sourceOrientation = "X"; // More inclined towards the x-axis
}
console.log("Orientation of edge:", orientation);

    if (edgeSourceNode.x === edgeTargetNode.x) {
      //edgeOrientation = 'vertical';

  
    } else if (edgeSourceNode.y === edgeTargetNode.y) {
    //  edgeOrientation = 'horizontal';
    
    }

    // Store the orientation based on the source node of the selected edge
   
    //  sourceOrientation = edgeOrientation;
   // Break out of the loop once orientation is found
    
  }
  

 // Get the connected edges of the target node
const connectedEdgesTarget = getConnectedEdgesnode(selectedEdge.target,selectedEdgeId);
console.log("connectedtarge",connectedEdgesTarget);
for (const edgeId of connectedEdgesTarget) {
  const edge = shapeGraph.edges[edgeId];
  const edgeSourceNode = shapeGraph.nodes[edge.source];
  const edgeTargetNode = shapeGraph.nodes[edge.target];
   deltaXts = edgeTargetNode.x - edgeSourceNode.x;
   deltaYts = edgeTargetNode.y - edgeSourceNode.y;

  if (deltaXts === 0) {
    slopes = Infinity; // Vertical line, slope is undefined
    } else {
    // Calculate the slope of the line
    slopestarget = deltaYts / deltaXts;
    }
    
    console.log("Slope of edge",":",   slopestarget);
    if (Math.abs(slopestarget) > 1) {
      targetOrientation = "y"; // More inclined towards the y-axis
    } else {
    targetOrientation = "X"; // More inclined towards the x-axis
    }
    console.log("Orientation of edge:");
    

  // Check if the change in x is 0 (vertical line)

   
  if (edgeSourceNode.x === edgeTargetNode.x) {
   // edgeOrientations = 'vertical';
   } else if (edgeSourceNode.y === edgeTargetNode.y) {
  //  edgeOrientations = 'horizontal';
  }

  // Store the orientation based on both the source and target nodes of the selected edge
  
  //  targetOrientation = edgeOrientations;
    break; // Break out of the loop once orientation is found
  
}

if(sourceOrientation=="X"||targetOrientation=="y"||sourceOrientation=="y"||targetOrientation=="X"){
sourceNode.x+=((deltaXs/10)*delta_x);
sourceNode.y+=((deltaYs/10)*delta_x);

// targetNode.x=targetNode.x+(deltaXts*delta_x);
// targetNode.y=targetNode.x+(deltaYts*delta_x);
console.log("notworking",delta_x,sourceNode.x,sourceNode.y,deltaXs);
}

  

  // Update visual elements
  removeExistingShapeAndCreateNewShape();
 // updatePolygons();
  updateCircles();
}


  function getConnectedEdgesnode(nodeId, selectedEdgeId) {
    const connectedEdges = [];
    for (const edgeId in shapeGraph.edges) {
      if (edgeId !== selectedEdgeId) {
        const edge = shapeGraph.edges[edgeId];
        if (edge.source === nodeId || edge.target === nodeId) {
          connectedEdges.push(edgeId);
        }
      }
    }
    return connectedEdges;
  }
  


  
  function moveEdges(selectedEdgeId, mouseX, mouseY) {
    const selectedEdge = shapeGraph.edges[selectedEdgeId];
    const sourceNode = shapeGraph.nodes[selectedEdge.source];
    const targetNode = shapeGraph.nodes[selectedEdge.target];
    
  
    // Calculate the delta between the mouse position and the source node position
    const deltaX = mouseX - sourceNode.x;
    const deltaY = mouseY - sourceNode.y;
    const deltaYt = mouseY - targetNode.y;
    const deltaXt = mouseX - targetNode.x;
let slopsource;
let slopetarget
    let priousposition=sourceNode.x;
    console.log("previouspostion",priousposition,deltaX)
    // Get the orientations of connected edges
    let sourceOrientation = '';
    let targetOrientation = '';
    let edgeOrientation;
  let angle ;
    // Get the connected edges of the source node
    const connectedEdgesSource = getConnectedEdgesnode(selectedEdge.source, selectedEdgeId);
    for (const edgeId of connectedEdgesSource) {
      const edge = shapeGraph.edges[edgeId];
      const edgeSourceNode = shapeGraph.nodes[edge.source];
      const edgeTargetNode = shapeGraph.nodes[edge.target];
  
    const deltaXs = edgeTargetNode.x - edgeSourceNode.x;
  const deltaYs = edgeTargetNode.y - edgeSourceNode.y;

  


  if (deltaXs === 0) {
      slopsource = Infinity; 
  } else {
     
      slopsource = deltaYs / deltaXs;
  }

  console.log("Slope of edge", edgeId, ":",   slopsource);

      break;
    }
  
    // Get the connected edges of the target node
    const connectedEdgesTarget = getConnectedEdgesnode(selectedEdge.target, selectedEdgeId);
    for (const edgeId of connectedEdgesTarget) {
      const edge = shapeGraph.edges[edgeId];
      const edgeSourceNode = shapeGraph.nodes[edge.source];
      const edgeTargetNode = shapeGraph.nodes[edge.target];
      const deltaXs = edgeTargetNode.x - edgeSourceNode.x;
      const deltaYs = edgeTargetNode.y - edgeSourceNode.y;
    
   
    
      // Check if the change in x is 0 (vertical line)
      if (deltaXs === 0) {
          slopetarget = Infinity; // Vertical line, slope is undefined
      } else {
          // Calculate the slope of the line
          slopetarget = deltaYs / deltaXs;
      }
    
      console.log("Slope of edge", edgeId, ":",  slopetarget);
     

      break;
    }
  

 if(orientation==="y"){
      sourceNode.y +=(slopsource* deltaX);
      sourceNode.x+=deltaX;

      targetNode.x+=deltaX;
      targetNode.y +=(slopetarget* deltaX);
      


 }
      
else if(orientation==="X"){
  
  sourceNode.x +=(deltaY/slopsource);
      sourceNode.y+=deltaY;

      targetNode.y+=deltaY;
      targetNode.x +=( deltaY/slopetarget);
      console.log("working");
}
  
   

  
    // Update visual elements
    removeExistingShapeAndCreateNewShape();
  //  updatePolygons();
    updateCircles();
  }

  


function updateLinePosition(edgeId) {
  const edge = shapeGraph.edges[edgeId];
  const line = pixiShape.children.find((child) => child.edgeId === edgeId);

  if (line) {
    line.clear()
    const sourceNode = shapeGraph.nodes[edge.source];
    const targetNode = shapeGraph.nodes[edge.target];

    line.lineStyle({
      width: 5,
      color: 0x0000FF,
      alignment: 0.5,
    });

    line.moveTo(sourceNode.x, sourceNode.y);
    line.lineTo(targetNode.x, targetNode.y);
  }
}



let nearsnapnodess=null;

viewport.on('pointermove', (event) => {
  const globalPosition = event.data.global;
  
  // circles.forEach((circleData) => {
  //   handleCircleInteraction(circleData, globalPosition) ;

  // });

  if ( selectedCircle) {
    const pointerPosition =   viewport.toLocal(globalPosition);
    //console.log("pointerpositon",pointerPosition,viewport);
    let snappedCursorX = pointerPosition.x;
    let snappedCursorY = pointerPosition.y;

    // Update the position of the selected circle to follow the mouse
    selectedCircle.x = snappedCursorX;
    selectedCircle.y = snappedCursorY;
    clickedCircle.x = selectedCircle.x;
    clickedCircle.y = selectedCircle.y;

    nearsnapnodess = nearestsnapnodes(clickedCircle, clickecirid);

    for (const neighborId of neighbors) {
      const neighborNode = shapeGraph.nodes[neighborId];

      // Calculate the angle in radians
      const angleRadians = Math.atan2(
        neighborNode.y - selectedNode.y,
        neighborNode.x - selectedNode.x
      );

      // Convert radians to degrees
      const angleDegrees = (angleRadians * 180) / Math.PI;

      const snappedCursor = snapCursorPosition(neighborNode, snappedCursorX, snappedCursorY, angleDegrees);
      snappedCursorX = snappedCursor.x;
      snappedCursorY = snappedCursor.y;

      selectedCircle.x = snappedCursorX;
      selectedCircle.y = snappedCursorY;
      clickedCircle.x = selectedCircle.x;
      clickedCircle.y = selectedCircle.y;
    }
 //updatePolygons();
    removeExistingShapeAndCreateNewShape();
   
  }
  else if (selectedEdgeId) {
    const pointerPositions =   viewport.toLocal(globalPosition);
    //console.log("pointerpositon",pointerPositions,viewport);
    let snappedCursorXs = pointerPositions.x;
    let snappedCursorYs =pointerPositions.y;
    moveEdges(selectedEdgeId, snappedCursorXs, snappedCursorYs);

  }

  

  // if (isrectselected) {
  //   pixiObject.x = pointerPosition.x;
  //   pixiObject.y = pointerPosition.y;
  //   updateThreeObjectPosition();
    
  // }
});


function getConnectedEdges(selectedEdgeId) {
  const connectedEdges = [];
  for (const edgeId in shapeGraph.edges) {
      if (edgeId !== selectedEdgeId) {
          const edge = shapeGraph.edges[edgeId];
          if (edge.source === shapeGraph.edges[selectedEdgeId].source ||
              edge.target === shapeGraph.edges[selectedEdgeId].source ||
              edge.source === shapeGraph.edges[selectedEdgeId].target ||
              edge.target === shapeGraph.edges[selectedEdgeId].target) {
              connectedEdges.push(edgeId);
          }
      }
  }
  return connectedEdges;
}



  let snapnode=null;

  function nearestsnapnodes(node,circleids){

  let minDistance = 10;

  for (const circleData of circles) {
    const circle = circleData.circle;
    
    const nodeId = circleData.nodeId;
    const nearnodesnap=circleData.node;
    // Skip the current node in the comparison
    if (nodeId === circleids) {
      continue;
    }

    const dx = node.x - circle.x;
    const dy = node.y - circle.y;
    const distance = Math.sqrt(dx * dx + dy * dy);


    if (distance < minDistance) {
      minDistance = distance;
    snapnode = nodeId;
   // console.log("snapnodesss",snapnode);
    node.x=nearnodesnap.x;
    node.y=nearnodesnap.y;
    
}
  }
  removeExistingShapeAndCreateNewShape();

  return snapnode;
}
viewport.on('pointerup', () => {
  viewport.pause=false;
 //console.log("pointerup");
  isDragging = false;
  selectedCircle = null;
  clickedCircle = null;
  isrectselected = false;
  selectedEdgeId=null;
angleSSS=null;
  if (nearsnapnodess !== null) {
    shapeGraph.getsnapnode(clickecirid, nearsnapnodess);
    nearsnapnodess = null;
  }
  snapnode = null;
slope=null;
orientation=null;
  clickecirid = null;
  neighbors = null;
  selectedNode = null;

 // console.log("edges", shapeGraph.getAllEdges());
});

function snapCursorPosition(nearestNode, pointx, pointy,angles) {
  

  const snapRanges = [
    { min: -2, max: 2, axis: 'x' }, // Snap to x-axis within ±10 degrees
    { min: 88, max: 92, axis: 'y' }, // Snap to y-axis within ±10 degrees
    { min: 178, max: 182, axis: 'x' }, // Snap to x-axis within ±10 degrees
    { min: -90, max: -80, axis: 'y' } // Snap to y-axis within ±10 degrees
  ];

  for (const snapRange of snapRanges) {
    if (angles >= snapRange.min && angles <= snapRange.max) {
      if (snapRange.axis === 'x') {
        // Snap to the x-axis
        pointy = nearestNode.y;
       
      } else if (snapRange.axis === 'y') {
        // Snap to the y-axis
        pointx = nearestNode.x;
      //  console.log("pointy",pointy);
      }
    }
  }

  return { x: pointx, y: pointy };
}

// Create an array to store references to the circles and associated node
let eventsActive = false;


document.getElementById('addWallButton').addEventListener('click', () => {
  eventsActive = true;
});

document.getElementById('cancelButton').addEventListener('click', () => {
  eventsActive = false;
  // Clear any existing lines or state here if needed.
});


addCirclesForNewNodes();
function updateCircles() {
  // Remove all existing circles
  circles.forEach((circleData) => {
    const circle = circleData.circle;
    circle.destroy();
  });
  circles.length = 0;

  // Add new circles
  addCirclesForNewNodes();

  //console.log("circles", circles);
}
function removeExistingShapeAndCreateNewShape() {
  // Remove the existing PixiJS shape from the stage
  const existingPixiShape = viewport.getChildByName("shape");
  if (existingPixiShape) {
    viewport.removeChild(existingPixiShape);
  }

  // Create and add the new PixiJS shape to the viewport
  pixiShape = shapeGraph.createPIXIShape();
  pixiShape.name = "shape";
  viewport.addChild(pixiShape);
  pixiShape.interactive = true; // Enable interaction
  pixiShape.buttonMode = true;
 

  // Remove the existing Three.js shape from the scene
  if (scene.getObjectByName("shape")) {
    const existingThreeShape = scene.getObjectByName("shape");
    scene.remove(existingThreeShape);
  }

  // Create and add the new Three.js shape to the scene
  const newThreeShape = new THREE.Mesh(
    new CustomExtrudeGeometry(shapeGraph.createShape(), extrudeSettings),
    material
  );
  newThreeShape.position.set(0, 0, -100);
  newThreeShape.name = "shape";
  scene.add(newThreeShape);
  //console.log("edges",shapeGraph.getAllEdges())

}

//#region 
//let nodenumber=null

let addedges = [];
let selectedEdgeIds = null;
let clickedCircles = null; 
viewport.on("pointerdown", (event) => {
  if (!eventsActive) {
    return; 
  }
  
  const globalPosition = event.data.global;
  const pointerPosition = viewport.toLocal(globalPosition);

  if (mouseoncirle) {
    handleCircleClick();
    handleEdgeCreation();
    console.log("Working on handling circle click");
  } else {
    pixiShape.children.forEach((line) => {
      const bounds = line.getBounds();
      if (
        globalPosition.x >= bounds.x && globalPosition.x <= bounds.x + bounds.width &&
        globalPosition.y >= bounds.y && globalPosition.y <= bounds.y + bounds.height
      ) {
        // Cursor is over this line
        selectedEdgeIds = line.edgeId;
        return; // No need to continue checking other lines
      }
    });

    if (selectedEdgeIds !== null) {
      const nodeId = Date.now().toString();
      const node = { x: pointerPosition.x, y: pointerPosition.y };
      shapeGraph.addNode(nodeId, node);
      shapeGraph.splitEdge(selectedEdgeIds, nodeId);
      addedges.length = 0;
      removeExistingShapeAndCreateNewShape();
      updateCircles();
     // updatePolygons();
     // console.log("Working on handling edge selection");
      return;
    } else {
      handleNodeCreation(pointerPosition);
    //  console.log("Working on handling node creation");
    }
  }
});

let mouseovercircle=null;
let mouseoncirle=false;


viewport.on("pointermove", (event) =>{

  if (!eventsActive) {
    return; // Do nothing if events are not active.
  }

  const globalPosition = event.data.global;

  // Iterate through circles to check if pointer is over any circle
  circles.forEach((circleData) => {
    const circle = circleData.circle;

    if (circle.containsPoint(new PIXI.Point(globalPosition.x, globalPosition.y))) {
      // Increase circle size when pointer is over it
      circle.scale.set(1.2); // Example: Increase size by 20%
      mouseovercircle=circleData.nodeId;
      mouseoncirle=true;
      console.log("mouseovecircle",mouseoncirle);
     
    } else {
      // Restore original size when pointer is outside the circle
      circle.scale.set(1);
      
    // Example: Restore to original size
    }
  });
});
viewport.on("pointerout",(event) =>{


  if (!eventsActive) {
    return; // Do nothing if events are not active.
  }
  // Restore original size of all circles when pointer moves out of viewport
  circles.forEach((circleData) => {
    const circle = circleData.circle;
    circle.scale.set(1); // Example: Restore to original size
  });
  mouseoncirle=false;
  console.log("mouseovecircle",mouseoncirle);
});
function handleCircleClick() {
  
  clickedCircles = mouseovercircle;
  addedges.push(clickedCircles);
  updateCircles();
  console.log("circleclicked", clickedCircles);
  removeExistingShapeAndCreateNewShape();

}
function handleEdgeCreation() {
  if (addedges.length === 2) {
   
  
  const edgeId = Date.now().toString();
  shapeGraph.addEdge(edgeId, addedges[0], addedges[1]);
  splitingnodes(edgeId);
  addedges.length = 0;
  removeExistingShapeAndCreateNewShape();
  updateCircles();
  // updatePolygons();
}
}

// Then call this function when addedges.length === 2

function handleNodeCreation(pointerPosition) {
  
  if (addedges.length === 0) {
    const nodeId = Date.now().toString();
    const node = { x: pointerPosition.x, y: pointerPosition.y };
    addedges.push(nodeId);
    shapeGraph.addNode(nodeId, node);
    removeExistingShapeAndCreateNewShape();
    updateCircles();
  } else if (addedges.length === 1) {
    const nodeId = Date.now().toString();
    const node = { x: pointerPosition.x, y: pointerPosition.y };
    addedges.push(nodeId);
    shapeGraph.addNode(nodeId, node);
    handleEdgeCreation();
    updateCircles();
    //updatePolygons();
   
  }}






  function snapping(event) {
    if (!eventsActive) {
      return; // Do nothing if events are not active.
    }
   
   const cursorX = event.clientX - app.view.getBoundingClientRect().left;
  const cursorY = event.clientY - app.view.getBoundingClientRect().top;
 nearestnodes(cursorX,cursorY);}

 
 app.view.addEventListener("mousemove", snapping);

 function nearestnodes(pointx,pointy){

  let nearestNode=null
  var minDistance = 300;
for (const circleData of circles) {
    const circle = circleData.circle;
    const node = circleData.node;
    const dx = pointx - circle.x;
    const dy = pointy- circle.y;
    const distance = Math.sqrt(dx * dx + dy * dy);
    //console.log("minDistance",distance);

    if (distance < minDistance) {
      minDistance = distance;
    
      nearestNode = node;
   //   console.log("nearestnode",nearestNode);
      // calculateAngle(nearestNode, pointx,pointy);
      // drawAxisLines(nearestNode, pointx,pointy);


    }
    if (nearestNode) {
     // console.log("Nearest node:", nearestNode);
      calculateAngle(nearestNode, pointx, pointy);
      drawAxisLines(nearestNode, pointx, pointy);
   
  }}

  

 }
 

 function calculateAngle(nearestNode, pointx,pointy) {
  // Subtract the nearest node position from the cursor position
  const relativePosition = new THREE.Vector3(
    pointx- nearestNode.x,
    pointy - nearestNode.y,
    0 // Assuming the z-coordinate is 0
  );
const localPosition = relativePosition.clone();
const angleRadians = Math.atan2 (localPosition.y, localPosition.x);
const angleDegrees = (angleRadians *180) / Math.PI;
  return angleDegrees;

}

let atcursorposition=null

let xAxisLine = null;
let yAxisLine = null;

function drawAxisLines(nearestNode, pointx,pointy) {
  // Calculate the angle between the cursor and the nearest node
  const dx = pointx- nearestNode.x;
  const dy = pointy- nearestNode.y;
  const angleRadians = Math.atan2(dy, dx);
  const angleDegrees = (angleRadians * 180) / Math.PI;
 // console.log("angel",angleDegrees);

  const snapRanges = [
    { min: -10, max: 10, axis: 'x' }, // Snap to x-axis within ±10 degrees
    { min: 80, max: 100, axis: 'y' }, // Snap to y-axis within ±10 degrees
    { min: 170, max: 190, axis: 'x' }, // Snap to x-axis within ±10 degrees
    { min: -100, max: -80, axis: 'y' } // Snap to y-axis within ±10 degrees
  ];

 
   // Check if the angle falls within any of the snap ranges
   for (const snapRange of snapRanges) {
     if (angleDegrees >= snapRange.min && angleDegrees <= snapRange.max) {
      //console.log('snaprange',snapRange.axis);
       // Clear the lines if they already exist
       clearAxisLines();

 
       // Draw lines for the specified axis
       if (snapRange.axis === 'x') {
       // console.log("done",snapRange.axis);
         // Draw x-axis line
         const xLine = new PIXI.Graphics();
         xLine.lineStyle(1, 0x0000FF,8); // Line thickness, color, alpha
         //console.log("xlibe",xLine);
         xLine.moveTo(nearestNode.x - 1000, nearestNode.y); 
         
         xLine.lineTo(nearestNode.x + 1000, nearestNode.y); 
         //console.log("xposition",xLine._bounds);// Ending point
         app.stage.addChild(xLine);
         xAxisLine = xLine; // Store the line for later removal
        

       
       } else if (snapRange.axis === 'y') {
         // Draw y-axis line
         const yLine = new PIXI.Graphics();
         yLine.lineStyle(2, 0x0000FF, 8); // Line thickness, color, alpha
         yLine.x = nearestNode.x; // Set X coordinate of the line
         yLine.y = nearestNode.y - 1000; // Set Y coordinate of the line
         yLine.moveTo(0, 0); // Start from the relative origin (0, 0)
         yLine.lineTo(0, 2000); // Ending point
         app.stage.addChild(yLine);
         yAxisLine = yLine; // Store the line for later removal
        const xDistance = Math.abs(yAxisLine.x- pointx);
        //console.log("X Distance to yAxisLine:", xDistance,"yaxisline",yAxisLine.position);
        if(xDistance<20){
          pointx=yAxisLine.x;
          atcursorposition=pointx;
         // console.log('postion of cursor',pointx);


        }
        //console.log("pointx",pointx,pointy)

         
       }
 
       return; // Exit the loop once the lines are added
     }
   }
 
   // Clear the lines when the cursor angle is not within any range
   clearAxisLines();
 }
 
 // Function to clear the existing axis lines
 function clearAxisLines() {
   if (xAxisLine) {
    app.stage.removeChild(xAxisLine);
     xAxisLine = null;
   }
   if (yAxisLine) {
    app.stage.removeChild(yAxisLine);
     yAxisLine = null;
   }
 }
 function calculateDistance(x1, y1, x2, y2) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  return Math.sqrt(dx * dx + dy * dy);
}
//#endregion


//#region 

var scene = new THREE.Scene();


const intialshapes=shapeGraph.createShape();

console.log("intial shape",intialshapes);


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
  depth: 700,
  bevelEnabled: true
};

const customExtrudeGeometry = new CustomExtrudeGeometry(intialshapes, extrudeSettings);
const material = new THREE.MeshBasicMaterial({ color: 0xff0000 ,wireframe:true});
const mesh = new THREE.Mesh(customExtrudeGeometry, material);
mesh.name="shape";
mesh.position.set(0, 0, -100);

scene.add(mesh);
//console.log("meshed",mesh);



var perspCamera =new THREE.PerspectiveCamera(
  75,
  canvasWidth / canvasHeight,
  0.1,
 10000
);
perspCamera.position.set(0, 0, 100);


perspCamera.lookAt(0,0,0);
perspCamera.name="prespective camera"
const canvas = document.getElementById('three-container'); // or 'pixi-container'
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);

document.body.appendChild( renderer.domElement );
var controls = new OrbitControls( perspCamera, renderer.domElement );
controls.enableRotate=true;
const translate = new THREE.Matrix4();
translate.makeTranslation(-canvasWidth / 2, -canvasHeight / 2, 0);

  const cubeGeometry = new THREE.BoxGeometry(200, 200, 200); // Specify the size of the cube
const cubeMaterial = new THREE.MeshBasicMaterial({ color: 0x00ff00 }); // Specify the material
const cube = new THREE.Mesh(cubeGeometry, cubeMaterial);
cube.applyMatrix4(translate);

// Set the position of the cube at the top-left corner (0,0)
cube.position.set(0, 0, 0);

// Add the cube to the Three.js scene
scene.add(cube);
 // Render loop
  var animate = function () {
  requestAnimationFrame( animate );
  controls.update();
  renderer.render( scene, perspCamera );
  };
  animate();

let currentScene = 'pixi'; // Initial scene is Pixi.js
// Function to toggle the scene between Pixi.js and Three.js
function toggleScene() {
  if (currentScene === 'pixi') {
    // Switch to Three.js scene
    app.view.style.display = 'none';
    document.getElementById('three-container').style.display = 'block';
    currentScene = 'three';
  } else {
    // Switch to Pixi.js scene
    document.getElementById('three-container').style.display = 'none';
    app.view.style.display = 'block';
    currentScene = 'pixi';
  }
}
document.getElementById('orthoButton').addEventListener('click', toggleScene);
document.getElementById('perpButton').addEventListener('click', toggleScene);
toggleScene();
// Function to convert Pixi.js coordinates to Three.js coordinates
function pixiToThree(pixiX, pixiY) {
  // Apply any necessary transformations
  const threeX = pixiX;  // Adjust as needed
  const threeY = pixiY;  // Adjust as needed
  return { x: threeX, y: threeY };
}
// Function to convert Three.js coordinates to Pixi.js coordinates
function threeToPixi(threeX, threeY) {
  // Apply any necessary transformations
  const pixiX = threeX;  // Adjust as needed
  const pixiY = threeY;  // Adjust as needed
  return { x: pixiX, y: pixiY };
}
const pixiObject = new PIXI.Graphics();
pixiObject.beginFill(0xFF0000);
pixiObject.drawRect(0, 0, 100, 100);
pixiObject.endFill();
const boxGeometry = new THREE.BoxGeometry(100, 100, 100);
const materials = new THREE.MeshBasicMaterial({ color: 0x00FF00 });
const threeObject = new THREE.Mesh(boxGeometry, materials);
// Function to update the Three.js object's position
function updateThreeObjectPosition() {
  // Convert Pixi.js coordinates to Three.js coordinates
  const threeCoords = pixiToThree(pixiObject.x, pixiObject.y);
 // console.log("threecords",threeCoords);

  // Update the position of the Three.js object
  threeObject.position.set(threeCoords.x, threeCoords.y, threeObject.position.z);
}
pixiObject.interactive = true;
pixiObject.buttonMode = true;
function instantiate(pixix, pixiy) {
  // Create a new PixiJS object
  
  pixiObject.x = pixix; // Set the initial Pixi.js position
  pixiObject.y = pixiy; // Set the initial Pixi.js position
  app.stage.addChild(pixiObject);

  // Convert PixiJS coordinates to Three.js coordinates
  const threeCoords = pixiToThree(pixiObject.x, pixiObject.y);
 // console.log("threeCoords", threeCoords);

  // Create a new Three.js object (You should define and initialize this object elsewhere)

  threeObject.position.set(threeCoords.x, threeCoords.y, 0);
  scene.add(threeObject);
 // console.log("threeobject",threeObject.position);
}

