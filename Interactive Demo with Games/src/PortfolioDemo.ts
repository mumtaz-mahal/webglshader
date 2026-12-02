import {trianglePositions, rgbTriangleColors, fireyTriangleColors, texcoords, rectangle} from "./geometry";
import {showError, createStaticVertexBuffer,createTexture, getRandomIntRange, createImageVao, createProgram, createOneBufferVao, createTwoBufferVao, getContext, bindRadioGroup} from "./utils";

/*****************************************
 *            DEMO CONSTANTS             *
 *****************************************/
const SPAWN_RATE = 0.08;
const MAX_SHAPE_TIME = 0.25;
const MIN_SHAPE_TIME = 6;
const MIN_SHAPE_SPEED = 125;
const MAX_SHAPE_SPEED = 350;
const MIN_SHAPE_SIZE = 15;
const MAX_SHAPE_SIZE = 50;
const MIN_SHAPE_COUNT = 50;
const MAX_SHAPE_COUNT = 250;



/*****************************************
 * VERTEX SHADER - location in clip space 
 * can add more animations, geometry distortion... etc *
 *************************************              ****/
const vertexShaderSourceCode = `#version 300 es
  precision mediump float;
  
  in vec2 vertexPosition;
  in vec3 vertexColor;
  in vec2 vertexTexcoord;

  out vec3 fragmentColor;
  out vec2 v_texcoord;

  uniform vec2 canvasSize;
  uniform vec2 shapeLocation;

  uniform vec2 rippleCenter;
  
  uniform float amplitude;
  uniform float frequency;
  uniform float time;
  uniform float speed;
  uniform float shapeSize;
  

  void main(){

    fragmentColor = vertexColor;
    v_texcoord = vertexTexcoord;

    vec2 finalVertexPosition = vertexPosition * shapeSize + shapeLocation;
    vec2 clipPosition = (finalVertexPosition / canvasSize) * 2.0 - 1.0;
    gl_Position = vec4(clipPosition , 0.0 , 1.0);

  }`;



/******************************************
 * FRAGMENT SHADER - colors of the pixels *
 ******************************************/
const fragmentShaderSourceCode = `#version 300 es
precision mediump float;
  in vec3 fragmentColor;
  in vec2 v_texcoord;

  uniform float u_enableScroll;
  uniform float u_enableInterOsc;


  uniform sampler2D u_texture0;
  uniform sampler2D u_texture1;
  uniform float u_time;

  uniform float u_amplitude_x;
  uniform float u_frequency_x;
  uniform float u_speed_x;

  uniform float u_amplitude_y;
  uniform float u_frequency_y;
  uniform float u_speed_y;

  uniform vec2 u_scrollDir;
  uniform float u_scrollSpeed;

  uniform float u_alpha;

  out vec4 outputColor;

  void main(){

    vec2 uv = v_texcoord;

    // Background Scrolling
    if (u_enableScroll > 0.5){
      uv += u_scrollDir * u_time * u_scrollSpeed;
    }
    

    // Interleaved Oscillation
    float waveX = sin(uv.y * u_frequency_x + u_time * u_speed_x);
    float offsetX = waveX * u_amplitude_x;

    float waveY = sin(uv.x * u_frequency_y + u_time * u_speed_y);
    float offsetY = waveY * u_amplitude_y;

    vec2 newCoords = vec2(uv.x + offsetX, uv.y + offsetY);

    // Wrapped for background scrolling
    vec2 wrapped = fract(newCoords);

    // Sample Textures
    vec4 texture0 = texture(u_texture0,wrapped);
    vec4 texture1 = texture(u_texture1,wrapped);

    outputColor = mix(texture0, texture1, u_alpha);
}`;


/* Class to create objects of moving shape */
class MovingShape{
  constructor(
    public position: [number, number],
    public velocity: [number,number],
    public size: number,
    public timeRemaining: number, 
    public vao: WebGLVertexArrayObject) {}

  isAlive() {
    return this.timeRemaining > 0;
  }

  update(dt:number){
    this.position[0] += this.velocity[0] * dt;
    this.position[1] += this.velocity[1] * dt;
    this.timeRemaining -= dt;
  }
}

function movementAndColor(){
  /* Get HTML canvas */
  const canvas = document.getElementById('demo-canvas');
  if (!canvas || !(canvas instanceof HTMLCanvasElement)) throw new Error('Failed to get demo canvas reference');

  const gl = getContext(canvas);

  
  /* Send polygon info to GPU */
  const triangleGeoBuffer = createStaticVertexBuffer(gl, trianglePositions);
  const rgbTriangleColorBuffer = createStaticVertexBuffer(gl, rgbTriangleColors);
  const fireyTriangleColorBuffer = createStaticVertexBuffer(gl, fireyTriangleColors);
  const texcoordsBuffer = createStaticVertexBuffer(gl,texcoords);
  const rectangle1GeoBuffer = createStaticVertexBuffer(gl,rectangle);


  if(!triangleGeoBuffer || !rgbTriangleColorBuffer || !fireyTriangleColorBuffer || !texcoordsBuffer || !rectangle1GeoBuffer) {
     showError(`Failed to create vertex buffers (triangle pos=${!!triangleGeoBuffer},`
      + `, rgb tri color=${!!rgbTriangleColorBuffer},`
      + `, firey tri color=${!!fireyTriangleColorBuffer})`);
      return null;
  }

  /* Create Program */
  const PortfolioProgram = createProgram(gl, vertexShaderSourceCode,fragmentShaderSourceCode);
    if (!PortfolioProgram) {
    showError('Failed to create Movement and Color WebGL program');
    return;
  }

  /* Find attribute locations in shader program */
  const vertexPositionAttributeLocation = gl.getAttribLocation(PortfolioProgram, `vertexPosition`); 
  const vertexColorAttributeLocation = gl.getAttribLocation(PortfolioProgram, 'vertexColor');
  const vertexTexcoordAttributeLocation = gl.getAttribLocation(PortfolioProgram, 'vertexTexcoord');

  if (vertexPositionAttributeLocation < 0 || vertexColorAttributeLocation < 0 || vertexTexcoordAttributeLocation < 0) {
    showError(`Failed to get attrib loications : (pos=${vertexPositionAttributeLocation})`
      + ` color=${vertexColorAttributeLocation}`
      + ` texcoord=${vertexTexcoordAttributeLocation}`);
    return;
  }

  /* Find uniform locations in vertex shader program */
  const ampXLocationUniform = gl.getUniformLocation(PortfolioProgram,"u_amplitude_x");
  const ampYLocationUniform = gl.getUniformLocation(PortfolioProgram,"u_amplitude_y");

  const freqXLocationUniform = gl.getUniformLocation(PortfolioProgram,"u_frequency_x");
  const freqYLocationUniform = gl.getUniformLocation(PortfolioProgram,"u_frequency_y");

  const speedXUniform = gl.getUniformLocation(PortfolioProgram,"u_speed_x");
  const speedYUniform = gl.getUniformLocation(PortfolioProgram,"u_speed_y");
  const u_texture0LocationUniform = gl.getUniformLocation(PortfolioProgram,"u_texture0");
  const u_texture1LocationUniform = gl.getUniformLocation(PortfolioProgram,"u_texture1");
  const u_alphaLocationUniform = gl.getUniformLocation(PortfolioProgram,"u_alpha");

  const u_scrollDirLocationUniform = gl.getUniformLocation(PortfolioProgram,"u_scrollDir");
  const u_scrollSpeedLocationUniform =  gl.getUniformLocation(PortfolioProgram,"u_scrollSpeed");

  const shapeLocationUniform = gl.getUniformLocation(PortfolioProgram,"shapeLocation");
  const shapeSizeUniform = gl.getUniformLocation(PortfolioProgram,"shapeSize");
  const canvasSizeUniform = gl.getUniformLocation(PortfolioProgram,"canvasSize");

  const rippleCenterUniform = gl.getUniformLocation(PortfolioProgram,"rippleCenter");
  const speedUniform = gl.getUniformLocation(PortfolioProgram,"speed");
  const u_clickPosUniform = gl.getUniformLocation(PortfolioProgram,"u_clickPos");
  const u_timeUniform = gl.getUniformLocation(PortfolioProgram,"u_time");

  const u_enableScroll = gl.getUniformLocation(PortfolioProgram, "u_enableScroll");
  if (shapeLocationUniform === null || shapeSizeUniform === null || canvasSizeUniform == null || rippleCenterUniform == null || speedUniform == null || u_clickPosUniform == null || u_timeUniform == null){
    showError(`Failed to get uniform locations (shapeLocation=${!!shapeLocationUniform}`
      + `, shapeSize=${!!shapeSizeUniform}`
      + `, canvasSize=${!!canvasSizeUniform}`

      + ` ripple=${rippleCenterUniform}`
      + ` speed=${speedUniform}`
      + ` u_clickPos=${u_clickPosUniform}`
      + ` u_timeUnioform=${u_timeUniform}`
      );
  }

  /* Create VAOs */
  const rgbTriangleVao = createTwoBufferVao(gl, triangleGeoBuffer, rgbTriangleColorBuffer,
    vertexPositionAttributeLocation, vertexColorAttributeLocation);
  const fireyTriangleVao = createTwoBufferVao(gl, triangleGeoBuffer, fireyTriangleColorBuffer, 
    vertexPositionAttributeLocation, vertexColorAttributeLocation);
  const texcoordsVao = createImageVao(gl,rectangle1GeoBuffer, texcoordsBuffer,vertexPositionAttributeLocation, vertexTexcoordAttributeLocation);
  if (!rgbTriangleVao || !fireyTriangleVao || !texcoordsVao) {
    showError(`Failed to create VAOs: (`
      + `rgbTriangle=${!!rgbTriangleVao}, `
      + `fireyTriangle=${!!fireyTriangleVao})`);
      return;
  }

  /* Logical Objects */
  let shapes: MovingShape[] = [];
  let timeToNextSpawn = 0.015;
  let lastFrameTime = performance.now();
  let globalTime = performance.now() * 0.001;

  let clickUV = [0, 0];

  canvas.addEventListener("click", (e) => {

  const rect = canvas.getBoundingClientRect();

  const x = (e.clientX - rect.left) / canvas.width;
  const y = (e.clientY - rect.top) / canvas.height;

  // flip Y because WebGL UV origin is bottom-left
  clickUV = [x, 1 - y];
  });

  // retrieve user input
  const scrollToggle = document.getElementById("scrollToggle") as HTMLInputElement;
  scrollToggle.addEventListener("change", () => {
  const enabled = scrollToggle.checked ? 1 : 0;
    gl.uniform1f(u_enableScroll,enabled);
  });

  const amplitudeSlider = document.getElementById("amplitudeXSlider") as HTMLInputElement;
  amplitudeSlider.addEventListener("input", () => {
  const value = parseFloat(amplitudeSlider.value);
  // update your state or material
  gl.uniform1f(ampXLocationUniform,value);
  });

    const textures: Record<string, WebGLTexture> = {
    1: createTexture(gl, "resources/1.png"),
    2: createTexture(gl, "resources/2.png"),
    3: createTexture(gl, "resources/3.png"),
    4: createTexture(gl, "resources/4.png"),
    5: createTexture(gl, "resources/5.png"),
    6: createTexture(gl, "resources/6.png"),
    7: createTexture(gl, "resources/7.png"),
    8: createTexture(gl, "resources/8.png"),
    9: createTexture(gl, "resources/9.png"),
    10: createTexture(gl, "resources/10.png"),
    11: createTexture(gl, "resources/11.png"),
    12: createTexture(gl, "resources/12.png"),
    13: createTexture(gl, "resources/13.png"),
    14: createTexture(gl, "resources/14.png"),
    15: createTexture(gl, "resources/15.png"),
};
  // var texture0 = createTexture(gl,'resources/test1.png');
  // var texture1 = createTexture(gl,'resources/test3.png');
  var texture0 = textures[1];
  var texture1 = createTexture(gl,'resources/test3.png');

  bindRadioGroup("texture0", (value) => {
    texture0 = textures[value];
  });

  bindRadioGroup("texture1", (value) => {
    texture1 = textures[value];
  });

  /******************
   * RENDER A FRAME *
   *******************/
  const frame = function() {
    const thisFrameTime = performance.now();
    const dt = (thisFrameTime - lastFrameTime) / 1000;
    lastFrameTime = thisFrameTime;
    canvas.width = canvas.clientWidth;
    canvas.height = canvas.clientHeight;



    gl.clearColor(0.08,0.08,0.08, 1.0);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.viewport(0,0,canvas.width,canvas.height);
    
    gl.useProgram(PortfolioProgram);

    gl.uniform2f(canvasSizeUniform, canvas.width, canvas.height);
    gl.uniform1f(shapeSizeUniform,3072);
    gl.uniform2f(shapeLocationUniform,canvas.width/2,canvas.height/2);

    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, texture0);

    gl.activeTexture(gl.TEXTURE1);
    gl.bindTexture(gl.TEXTURE_2D, texture1);

    gl.uniform1i(u_texture0LocationUniform,0);
    gl.uniform1i(u_texture1LocationUniform,1);

    gl.uniform1f(u_alphaLocationUniform,0);

    gl.uniform1f(u_timeUniform, performance.now() * 0.009);

    gl.uniform2f(u_scrollDirLocationUniform, -1,1);
    gl.uniform1f(u_scrollSpeedLocationUniform,0.01);


    
    gl.uniform1f(freqXLocationUniform,25);
    gl.uniform1f(speedXUniform,0.1);

    gl.uniform1f(ampYLocationUniform,0.05);
    gl.uniform1f(freqYLocationUniform,25);
    gl.uniform1f(speedYUniform,0.1);

    gl.bindVertexArray(texcoordsVao);
    gl.drawArrays(gl.TRIANGLES,0,6);

    



 
    requestAnimationFrame(frame);
    };
  requestAnimationFrame(frame);
}

try {
  
  movementAndColor();
} catch (e) {
  showError(`Uncaught JavaScript exception: ${e}`);
}
//python -m http.server 8000