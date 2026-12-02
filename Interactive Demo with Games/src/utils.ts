export function showError(errorText : string) {
  console.error(errorText);

  const errorBoxDiv = document.getElementById('error-box');
  if (errorBoxDiv === null){
    return;
  }
  const errorSpan = document.createElement('p');
  errorSpan.innerText = errorText;
  errorBoxDiv.appendChild(errorSpan);
}

 /* Creating a buffer for a single polygon */ 
export function createStaticVertexBuffer(gl: WebGL2RenderingContext, data: BufferSource){
  const buffer = gl.createBuffer();                     /* Container for vertex data  */
  if (!buffer){
    showError('Failed to allocate buffer');
    return null;
  }
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);               /* Array buffer assigned to our container */
  gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW); /* Allocate memory & store in GPU */
  gl.bindBuffer(gl.ARRAY_BUFFER, null);                 /* Unbind buffer */
  return buffer;                                        /* Return GPU memory buffer */
}

/* Creates random int within range */
export function getRandomIntRange(min:number,max:number){
  return Math.random() * (max - min) + min;
}

/* Creates Shader program */
export function createProgram(
    gl: WebGL2RenderingContext,
    vertexShaderSource: string,
    fragmentShaderSource: string)
  {
  const vertexShader = gl.createShader(gl.VERTEX_SHADER);
  const fragmentShader = gl.createShader(gl.FRAGMENT_SHADER);
  const program = gl.createProgram();

  if (!vertexShader || !fragmentShader || !program) {
    showError(`Failed to allocate GL objects (`
      + `vs=${!!vertexShader}, `
      + `fs=${!!fragmentShader}, `
      + `program=${!!program})`);
    return null;
  }
    /* Compile vertex shaders */
    gl.shaderSource(vertexShader, vertexShaderSource);
    gl.compileShader(vertexShader);
  
    if (!gl.getShaderParameter(vertexShader, gl.COMPILE_STATUS)){
      const compileError = gl.getShaderInfoLog(vertexShader);
      showError(`Failed to COMPILE vertex shader - ${compileError}`);
      return null;
    }

    /* Compile fragment shaders */
    gl.shaderSource(fragmentShader, fragmentShaderSource);
    gl.compileShader(fragmentShader);
    if (!gl.getShaderParameter(fragmentShader, gl.COMPILE_STATUS)){
      const compileError = gl.getShaderInfoLog(fragmentShader);
      showError(`Failed to COMPILE vertex shader - ${compileError}`);
      return null;
    }

    gl.attachShader(program, vertexShader);                 // Attatch vertex shader
    gl.attachShader(program, fragmentShader);               // Attach fragment shader
    gl.linkProgram(program);                                // Link both shaders
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)){
      const linkError = gl.getProgramInfoLog(program);
      showError(`Failed to LINK shaders - $(linkError)`);
      return null;
    }
    return program;
}

/* VAOs */
export function createOneBufferVao(gl: WebGL2RenderingContext, texcoordBuffer: WebGLBuffer, texcoordAttribLocation: number){
  const vao = gl.createVertexArray();
  gl.bindVertexArray(vao);
  gl.enableVertexAttribArray(texcoordAttribLocation);

  // Texcoord
  gl.bindBuffer(gl.ARRAY_BUFFER, texcoordBuffer);
  gl.vertexAttribPointer(texcoordAttribLocation, 2, gl.FLOAT, false, 0, 0);

  gl.bindVertexArray(null);
  return vao;

}

export function createTwoBufferVao(gl: WebGL2RenderingContext, 
  positionBuffer: WebGLBuffer, colorBuffer: WebGLBuffer,
  positionAttribLocation: number, colorAttribLocation: number,
  ) {
  const vao = gl.createVertexArray();
  if (!vao){
    showError("Failed to create VAO from two buffers");
    return null;
  }

  gl.bindVertexArray(vao);

  gl.enableVertexAttribArray(positionAttribLocation);
  gl.enableVertexAttribArray(colorAttribLocation);

  gl.bindBuffer(gl.ARRAY_BUFFER, positionBuffer);
  gl.vertexAttribPointer(positionAttribLocation, 2, gl.FLOAT, false, 0, 0);
  gl.bindBuffer(gl.ARRAY_BUFFER, colorBuffer);
  gl.vertexAttribPointer(colorAttribLocation, 3, gl.UNSIGNED_BYTE, true, 0, 0);
  gl.bindBuffer(gl.ARRAY_BUFFER, null);



  gl.bindVertexArray(null);
  return vao;
}

export function createImageVao(gl: WebGL2RenderingContext, 
  positionBuffer: WebGLBuffer, textureBuffer: WebGLBuffer,
  positionAttribLocation: number, textureAttribLocation: number,
  ) {
  const vao = gl.createVertexArray();
  if (!vao){
    showError("Failed to create VAO from two buffers");
    return null;
  }

  gl.bindVertexArray(vao);

  gl.enableVertexAttribArray(positionAttribLocation);
  gl.enableVertexAttribArray(textureAttribLocation);

  gl.bindBuffer(gl.ARRAY_BUFFER, positionBuffer);
  gl.vertexAttribPointer(positionAttribLocation, 2, gl.FLOAT, false, 0, 0);
  gl.bindBuffer(gl.ARRAY_BUFFER, textureBuffer);
  gl.vertexAttribPointer(textureAttribLocation, 2, gl.FLOAT, false, 0, 0);
  gl.bindBuffer(gl.ARRAY_BUFFER, null);



  gl.bindVertexArray(null);
  return vao;
}

export function getContext(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext('webgl2');
  if (!gl) {
    const isWebGl1Supported = !!(document.createElement('canvas')).getContext('webgl');
    if (isWebGl1Supported) {
      throw new Error('WebGL 1 is supported, but not v2 - try using a different device or browser');
    } else {
      throw new Error('WebGL is not supported on this device - try using a different device or browser');
    }
  }

  return gl;
}

export function createTexture(gl: WebGL2RenderingContext,textureLocation:string){
  var texture = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, texture);

 // Fill the texture with a 1x1 blue pixel.
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE,
                new Uint8Array([0, 0, 255, 255]));
                
  // Asynchronously load an image
  var image = new Image();
  image.src = textureLocation;

  image.addEventListener('load', function() {
  // Now that the image has loaded make copy it to the texture.
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);

  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA,gl.UNSIGNED_BYTE, image);
  gl.generateMipmap(gl.TEXTURE_2D);
});
const aspect = image.width/image.height;
return texture;
}

export function bindRadioGroup(
  name: string,
  onChange: (value: string) => void
) {
  const radios = document.querySelectorAll<HTMLInputElement>(
    `input[name="${name}"]`
  );

  radios.forEach((r) => {
    r.addEventListener("change", () => {
      if (r.checked) onChange(r.value);
    });
  });
}
