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