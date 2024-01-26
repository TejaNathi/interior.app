//import * as PIXI from 'pixi.js'
import *as PIXI from "./node_modules/pixi.js/dist/pixi.mjs"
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
  
    removeEdge(edgeId) {
      delete this.edges[edgeId];
    }
    splitEdge(edgeId, newNodeId) {
      const edge = this.edges[edgeId];
    
      if (edge) {
        // Get the source and target nodes of the existing edge
        const sourceNodeId = edge.source;
        const targetNodeId = edge.target;
    
        // Generate unique IDs for the new edges
        const newEdge1Id = Date.now().toString(); // Unique ID for the first edge
        const newEdge2Id = (Date.now() + 1).toString(); // Unique ID for the second edge
    
        // Add the new edges
        this.addEdge(newEdge1Id, sourceNodeId, newNodeId);
        this.addEdge(newEdge2Id, newNodeId, targetNodeId);
    
        // Remove the original edge
        this.removeEdge(edgeId);
    
        console.log("New Edge 1 ID:", newEdge1Id);
        console.log("New Edge 2 ID:", newEdge2Id);
        console.log(this.getAllEdges());
      }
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
                  line.lineStyle(15, 0x0000FF); // Line color and width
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
      
      
    
  }


  const canvasWidth = window.innerWidth;
  const canvasHeight = window.innerHeight;
  
  // Create a PixiJS application with the shared canvas size
  const app = new PIXI.Application({ width: canvasWidth, height: canvasHeight, antialias: true, resolution: 1 });
  app.stage.position.set(0, 0);
  document.body.appendChild(app.view);

// Create an instance of your modified ShapeGraph
const shapeGraph = new ShapeGraph();

// Add nodes and edges to the shape graph as needed
shapeGraph.addNode("node1", { x: 500, y: 500});
shapeGraph.addNode("node2", { x: 500, y: 1000 });
shapeGraph.addNode("node3", { x: 1000, y: 1000 });
shapeGraph.addNode("node4",{x:1000,y:500});

shapeGraph.addEdge("edge1", "node1", "node2");
shapeGraph.addEdge("edge2", "node2", "node3");
shapeGraph.addEdge("edge3", "node3", "node4");

// Create a PIXI.js shape based on the graph
let pixiShape = shapeGraph.createPIXIShape();
pixiShape.name = "shape";

// Add the PIXI.js shape to the PIXI stage
app.stage.addChild(pixiShape);