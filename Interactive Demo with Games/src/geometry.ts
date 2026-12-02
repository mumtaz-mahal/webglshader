import {showError} from "./utils"; 

export const trianglePositions = new Float32Array([0, 1,-1, -1,1, -1]);
export const rgbTriangleColors = new Uint8Array([
  255, 0, 0,
  0, 255, 0,
  0, 0, 255
 ]);

export const fireyTriangleColors = new Uint8Array([ 
  229, 47, 15,
  246, 206, 29,
  233, 154, 26
]);

export const texcoords = new Float32Array([
  0, 0,
  1, 0,
  0, 1, 

  0, 1,
  1 , 0,
  1, 1
]);

export const rectangle = new Float32Array([
  // Triangle 1
  -0.5, -0.5,   // bottom left
   0.5, -0.5,   // bottom right
  -0.5,  0.5,   // top left

  // Triangle 2
  -0.5,  0.5,   // top left
   0.5, -0.5,   // bottom right
   0.5,  0.5    // top right
]);