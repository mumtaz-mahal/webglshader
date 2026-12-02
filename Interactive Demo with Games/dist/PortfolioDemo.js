/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./src/geometry.ts"
/*!*************************!*\
  !*** ./src/geometry.ts ***!
  \*************************/
(__unused_webpack_module, exports) {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.rectangle = exports.texcoords = exports.fireyTriangleColors = exports.rgbTriangleColors = exports.trianglePositions = void 0;
exports.trianglePositions = new Float32Array([0, 1, -1, -1, 1, -1]);
exports.rgbTriangleColors = new Uint8Array([
    255, 0, 0,
    0, 255, 0,
    0, 0, 255
]);
exports.fireyTriangleColors = new Uint8Array([
    229, 47, 15,
    246, 206, 29,
    233, 154, 26
]);
exports.texcoords = new Float32Array([
    0, 0,
    1, 0,
    0, 1,
    0, 1,
    1, 0,
    1, 1
]);
exports.rectangle = new Float32Array([
    // Triangle 1
    -0.5, -0.5, // bottom left
    0.5, -0.5, // bottom right
    -0.5, 0.5, // top left
    // Triangle 2
    -0.5, 0.5, // top left
    0.5, -0.5, // bottom right
    0.5, 0.5 // top right
]);


/***/ },

/***/ "./src/utils.ts"
/*!**********************!*\
  !*** ./src/utils.ts ***!
  \**********************/
(__unused_webpack_module, exports) {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.showError = showError;
exports.createStaticVertexBuffer = createStaticVertexBuffer;
exports.getRandomIntRange = getRandomIntRange;
exports.createProgram = createProgram;
exports.createOneBufferVao = createOneBufferVao;
exports.createTwoBufferVao = createTwoBufferVao;
exports.createImageVao = createImageVao;
exports.getContext = getContext;
exports.createTexture = createTexture;
exports.bindRadioGroup = bindRadioGroup;
function showError(errorText) {
    console.error(errorText);
    const errorBoxDiv = document.getElementById('error-box');
    if (errorBoxDiv === null) {
        return;
    }
    const errorSpan = document.createElement('p');
    errorSpan.innerText = errorText;
    errorBoxDiv.appendChild(errorSpan);
}
/* Creating a buffer for a single polygon */
function createStaticVertexBuffer(gl, data) {
    const buffer = gl.createBuffer(); /* Container for vertex data  */
    if (!buffer) {
        showError('Failed to allocate buffer');
        return null;
    }
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer); /* Array buffer assigned to our container */
    gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW); /* Allocate memory & store in GPU */
    gl.bindBuffer(gl.ARRAY_BUFFER, null); /* Unbind buffer */
    return buffer; /* Return GPU memory buffer */
}
/* Creates random int within range */
function getRandomIntRange(min, max) {
    return Math.random() * (max - min) + min;
}
/* Creates Shader program */
function createProgram(gl, vertexShaderSource, fragmentShaderSource) {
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
    if (!gl.getShaderParameter(vertexShader, gl.COMPILE_STATUS)) {
        const compileError = gl.getShaderInfoLog(vertexShader);
        showError(`Failed to COMPILE vertex shader - ${compileError}`);
        return null;
    }
    /* Compile fragment shaders */
    gl.shaderSource(fragmentShader, fragmentShaderSource);
    gl.compileShader(fragmentShader);
    if (!gl.getShaderParameter(fragmentShader, gl.COMPILE_STATUS)) {
        const compileError = gl.getShaderInfoLog(fragmentShader);
        showError(`Failed to COMPILE vertex shader - ${compileError}`);
        return null;
    }
    gl.attachShader(program, vertexShader); // Attatch vertex shader
    gl.attachShader(program, fragmentShader); // Attach fragment shader
    gl.linkProgram(program); // Link both shaders
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
        const linkError = gl.getProgramInfoLog(program);
        showError(`Failed to LINK shaders - $(linkError)`);
        return null;
    }
    return program;
}
/* VAOs */
function createOneBufferVao(gl, texcoordBuffer, texcoordAttribLocation) {
    const vao = gl.createVertexArray();
    gl.bindVertexArray(vao);
    gl.enableVertexAttribArray(texcoordAttribLocation);
    // Texcoord
    gl.bindBuffer(gl.ARRAY_BUFFER, texcoordBuffer);
    gl.vertexAttribPointer(texcoordAttribLocation, 2, gl.FLOAT, false, 0, 0);
    gl.bindVertexArray(null);
    return vao;
}
function createTwoBufferVao(gl, positionBuffer, colorBuffer, positionAttribLocation, colorAttribLocation) {
    const vao = gl.createVertexArray();
    if (!vao) {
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
function createImageVao(gl, positionBuffer, textureBuffer, positionAttribLocation, textureAttribLocation) {
    const vao = gl.createVertexArray();
    if (!vao) {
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
function getContext(canvas) {
    const gl = canvas.getContext('webgl2');
    if (!gl) {
        const isWebGl1Supported = !!(document.createElement('canvas')).getContext('webgl');
        if (isWebGl1Supported) {
            throw new Error('WebGL 1 is supported, but not v2 - try using a different device or browser');
        }
        else {
            throw new Error('WebGL is not supported on this device - try using a different device or browser');
        }
    }
    return gl;
}
function createTexture(gl, textureLocation) {
    var texture = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, texture);
    // Fill the texture with a 1x1 blue pixel.
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([0, 0, 255, 255]));
    // Asynchronously load an image
    var image = new Image();
    image.src = textureLocation;
    image.addEventListener('load', function () {
        // Now that the image has loaded make copy it to the texture.
        gl.bindTexture(gl.TEXTURE_2D, texture);
        gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
        gl.generateMipmap(gl.TEXTURE_2D);
    });
    const aspect = image.width / image.height;
    return texture;
}
function bindRadioGroup(name, onChange) {
    const radios = document.querySelectorAll(`input[name="${name}"]`);
    radios.forEach((r) => {
        r.addEventListener("change", () => {
            if (r.checked)
                onChange(r.value);
        });
    });
}


/***/ }

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		if (!(moduleId in __webpack_modules__)) {
/******/ 			delete __webpack_module_cache__[moduleId];
/******/ 			var e = new Error("Cannot find module '" + moduleId + "'");
/******/ 			e.code = 'MODULE_NOT_FOUND';
/******/ 			throw e;
/******/ 		}
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
var __webpack_exports__ = {};
// This entry needs to be wrapped in an IIFE because it needs to be isolated against other modules in the chunk.
(() => {
var exports = __webpack_exports__;
/*!******************************!*\
  !*** ./src/PortfolioDemo.ts ***!
  \******************************/

Object.defineProperty(exports, "__esModule", ({ value: true }));
const geometry_1 = __webpack_require__(/*! ./geometry */ "./src/geometry.ts");
const utils_1 = __webpack_require__(/*! ./utils */ "./src/utils.ts");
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
class MovingShape {
    constructor(position, velocity, size, timeRemaining, vao) {
        this.position = position;
        this.velocity = velocity;
        this.size = size;
        this.timeRemaining = timeRemaining;
        this.vao = vao;
    }
    isAlive() {
        return this.timeRemaining > 0;
    }
    update(dt) {
        this.position[0] += this.velocity[0] * dt;
        this.position[1] += this.velocity[1] * dt;
        this.timeRemaining -= dt;
    }
}
function movementAndColor() {
    /* Get HTML canvas */
    const canvas = document.getElementById('demo-canvas');
    if (!canvas || !(canvas instanceof HTMLCanvasElement))
        throw new Error('Failed to get demo canvas reference');
    const gl = (0, utils_1.getContext)(canvas);
    /* Send polygon info to GPU */
    const triangleGeoBuffer = (0, utils_1.createStaticVertexBuffer)(gl, geometry_1.trianglePositions);
    const rgbTriangleColorBuffer = (0, utils_1.createStaticVertexBuffer)(gl, geometry_1.rgbTriangleColors);
    const fireyTriangleColorBuffer = (0, utils_1.createStaticVertexBuffer)(gl, geometry_1.fireyTriangleColors);
    const texcoordsBuffer = (0, utils_1.createStaticVertexBuffer)(gl, geometry_1.texcoords);
    const rectangle1GeoBuffer = (0, utils_1.createStaticVertexBuffer)(gl, geometry_1.rectangle);
    if (!triangleGeoBuffer || !rgbTriangleColorBuffer || !fireyTriangleColorBuffer || !texcoordsBuffer || !rectangle1GeoBuffer) {
        (0, utils_1.showError)(`Failed to create vertex buffers (triangle pos=${!!triangleGeoBuffer},`
            + `, rgb tri color=${!!rgbTriangleColorBuffer},`
            + `, firey tri color=${!!fireyTriangleColorBuffer})`);
        return null;
    }
    /* Create Program */
    const PortfolioProgram = (0, utils_1.createProgram)(gl, vertexShaderSourceCode, fragmentShaderSourceCode);
    if (!PortfolioProgram) {
        (0, utils_1.showError)('Failed to create Movement and Color WebGL program');
        return;
    }
    /* Find attribute locations in shader program */
    const vertexPositionAttributeLocation = gl.getAttribLocation(PortfolioProgram, `vertexPosition`);
    const vertexColorAttributeLocation = gl.getAttribLocation(PortfolioProgram, 'vertexColor');
    const vertexTexcoordAttributeLocation = gl.getAttribLocation(PortfolioProgram, 'vertexTexcoord');
    if (vertexPositionAttributeLocation < 0 || vertexColorAttributeLocation < 0 || vertexTexcoordAttributeLocation < 0) {
        (0, utils_1.showError)(`Failed to get attrib loications : (pos=${vertexPositionAttributeLocation})`
            + ` color=${vertexColorAttributeLocation}`
            + ` texcoord=${vertexTexcoordAttributeLocation}`);
        return;
    }
    /* Find uniform locations in vertex shader program */
    const ampXLocationUniform = gl.getUniformLocation(PortfolioProgram, "u_amplitude_x");
    const ampYLocationUniform = gl.getUniformLocation(PortfolioProgram, "u_amplitude_y");
    const freqXLocationUniform = gl.getUniformLocation(PortfolioProgram, "u_frequency_x");
    const freqYLocationUniform = gl.getUniformLocation(PortfolioProgram, "u_frequency_y");
    const speedXUniform = gl.getUniformLocation(PortfolioProgram, "u_speed_x");
    const speedYUniform = gl.getUniformLocation(PortfolioProgram, "u_speed_y");
    const u_texture0LocationUniform = gl.getUniformLocation(PortfolioProgram, "u_texture0");
    const u_texture1LocationUniform = gl.getUniformLocation(PortfolioProgram, "u_texture1");
    const u_alphaLocationUniform = gl.getUniformLocation(PortfolioProgram, "u_alpha");
    const u_scrollDirLocationUniform = gl.getUniformLocation(PortfolioProgram, "u_scrollDir");
    const u_scrollSpeedLocationUniform = gl.getUniformLocation(PortfolioProgram, "u_scrollSpeed");
    const shapeLocationUniform = gl.getUniformLocation(PortfolioProgram, "shapeLocation");
    const shapeSizeUniform = gl.getUniformLocation(PortfolioProgram, "shapeSize");
    const canvasSizeUniform = gl.getUniformLocation(PortfolioProgram, "canvasSize");
    const rippleCenterUniform = gl.getUniformLocation(PortfolioProgram, "rippleCenter");
    const speedUniform = gl.getUniformLocation(PortfolioProgram, "speed");
    const u_clickPosUniform = gl.getUniformLocation(PortfolioProgram, "u_clickPos");
    const u_timeUniform = gl.getUniformLocation(PortfolioProgram, "u_time");
    const u_enableScroll = gl.getUniformLocation(PortfolioProgram, "u_enableScroll");
    if (shapeLocationUniform === null || shapeSizeUniform === null || canvasSizeUniform == null || rippleCenterUniform == null || speedUniform == null || u_clickPosUniform == null || u_timeUniform == null) {
        (0, utils_1.showError)(`Failed to get uniform locations (shapeLocation=${!!shapeLocationUniform}`
            + `, shapeSize=${!!shapeSizeUniform}`
            + `, canvasSize=${!!canvasSizeUniform}`
            + ` ripple=${rippleCenterUniform}`
            + ` speed=${speedUniform}`
            + ` u_clickPos=${u_clickPosUniform}`
            + ` u_timeUnioform=${u_timeUniform}`);
    }
    /* Create VAOs */
    const rgbTriangleVao = (0, utils_1.createTwoBufferVao)(gl, triangleGeoBuffer, rgbTriangleColorBuffer, vertexPositionAttributeLocation, vertexColorAttributeLocation);
    const fireyTriangleVao = (0, utils_1.createTwoBufferVao)(gl, triangleGeoBuffer, fireyTriangleColorBuffer, vertexPositionAttributeLocation, vertexColorAttributeLocation);
    const texcoordsVao = (0, utils_1.createImageVao)(gl, rectangle1GeoBuffer, texcoordsBuffer, vertexPositionAttributeLocation, vertexTexcoordAttributeLocation);
    if (!rgbTriangleVao || !fireyTriangleVao || !texcoordsVao) {
        (0, utils_1.showError)(`Failed to create VAOs: (`
            + `rgbTriangle=${!!rgbTriangleVao}, `
            + `fireyTriangle=${!!fireyTriangleVao})`);
        return;
    }
    /* Logical Objects */
    let shapes = [];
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
    const scrollToggle = document.getElementById("scrollToggle");
    scrollToggle.addEventListener("change", () => {
        const enabled = scrollToggle.checked ? 1 : 0;
        gl.uniform1f(u_enableScroll, enabled);
    });
    const amplitudeSlider = document.getElementById("amplitudeXSlider");
    amplitudeSlider.addEventListener("input", () => {
        const value = parseFloat(amplitudeSlider.value);
        // update your state or material
        gl.uniform1f(ampXLocationUniform, value);
    });
    const textures = {
        1: (0, utils_1.createTexture)(gl, "resources/1.png"),
        2: (0, utils_1.createTexture)(gl, "resources/2.png"),
        3: (0, utils_1.createTexture)(gl, "resources/3.png"),
        4: (0, utils_1.createTexture)(gl, "resources/4.png"),
        5: (0, utils_1.createTexture)(gl, "resources/5.png"),
        6: (0, utils_1.createTexture)(gl, "resources/6.png"),
        7: (0, utils_1.createTexture)(gl, "resources/7.png"),
        8: (0, utils_1.createTexture)(gl, "resources/8.png"),
        9: (0, utils_1.createTexture)(gl, "resources/9.png"),
        10: (0, utils_1.createTexture)(gl, "resources/10.png"),
        11: (0, utils_1.createTexture)(gl, "resources/11.png"),
        12: (0, utils_1.createTexture)(gl, "resources/12.png"),
        13: (0, utils_1.createTexture)(gl, "resources/13.png"),
        14: (0, utils_1.createTexture)(gl, "resources/14.png"),
        15: (0, utils_1.createTexture)(gl, "resources/15.png"),
    };
    // var texture0 = createTexture(gl,'resources/test1.png');
    // var texture1 = createTexture(gl,'resources/test3.png');
    var texture0 = textures[1];
    var texture1 = (0, utils_1.createTexture)(gl, 'resources/test3.png');
    (0, utils_1.bindRadioGroup)("texture0", (value) => {
        texture0 = textures[value];
    });
    (0, utils_1.bindRadioGroup)("texture1", (value) => {
        texture1 = textures[value];
    });
    /******************
     * RENDER A FRAME *
     *******************/
    const frame = function () {
        const thisFrameTime = performance.now();
        const dt = (thisFrameTime - lastFrameTime) / 1000;
        lastFrameTime = thisFrameTime;
        canvas.width = canvas.clientWidth;
        canvas.height = canvas.clientHeight;
        gl.clearColor(0.08, 0.08, 0.08, 1.0);
        gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
        gl.viewport(0, 0, canvas.width, canvas.height);
        gl.useProgram(PortfolioProgram);
        gl.uniform2f(canvasSizeUniform, canvas.width, canvas.height);
        gl.uniform1f(shapeSizeUniform, 3072);
        gl.uniform2f(shapeLocationUniform, canvas.width / 2, canvas.height / 2);
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, texture0);
        gl.activeTexture(gl.TEXTURE1);
        gl.bindTexture(gl.TEXTURE_2D, texture1);
        gl.uniform1i(u_texture0LocationUniform, 0);
        gl.uniform1i(u_texture1LocationUniform, 1);
        gl.uniform1f(u_alphaLocationUniform, 0);
        gl.uniform1f(u_timeUniform, performance.now() * 0.009);
        gl.uniform2f(u_scrollDirLocationUniform, -1, 1);
        gl.uniform1f(u_scrollSpeedLocationUniform, 0.01);
        gl.uniform1f(freqXLocationUniform, 25);
        gl.uniform1f(speedXUniform, 0.1);
        gl.uniform1f(ampYLocationUniform, 0.05);
        gl.uniform1f(freqYLocationUniform, 25);
        gl.uniform1f(speedYUniform, 0.1);
        gl.bindVertexArray(texcoordsVao);
        gl.drawArrays(gl.TRIANGLES, 0, 6);
        requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
}
try {
    movementAndColor();
}
catch (e) {
    (0, utils_1.showError)(`Uncaught JavaScript exception: ${e}`);
}

})();

/******/ })()
;
//# sourceMappingURL=data:application/json;charset=utf-8;base64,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QyxFQUFFLENBQUMsU0FBUyxDQUFDLG9CQUFvQixFQUFDLEVBQUUsQ0FBQyxDQUFDO1FBQ3RDLEVBQUUsQ0FBQyxTQUFTLENBQUMsYUFBYSxFQUFDLEdBQUcsQ0FBQyxDQUFDO1FBRWhDLEVBQUUsQ0FBQyxlQUFlLENBQUMsWUFBWSxDQUFDLENBQUM7UUFDakMsRUFBRSxDQUFDLFVBQVUsQ0FBQyxFQUFFLENBQUMsU0FBUyxFQUFDLENBQUMsRUFBQyxDQUFDLENBQUMsQ0FBQztRQU9oQyxxQkFBcUIsQ0FBQyxLQUFLLENBQUMsQ0FBQztJQUM3QixDQUFDLENBQUM7SUFDSixxQkFBcUIsQ0FBQyxLQUFLLENBQUMsQ0FBQztBQUMvQixDQUFDO0FBRUQsSUFBSSxDQUFDO0lBRUgsZ0JBQWdCLEVBQUUsQ0FBQztBQUNyQixDQUFDO0FBQUMsT0FBTyxDQUFDLEVBQUUsQ0FBQztJQUNYLHFCQUFTLEVBQUMsa0NBQWtDLENBQUMsRUFBRSxDQUFDLENBQUM7QUFDbkQsQ0FBQyIsInNvdXJjZXMiOlsid2VicGFjazovL2ZpcnN0YnVpbGQvLi9zcmMvZ2VvbWV0cnkudHMiLCJ3ZWJwYWNrOi8vZmlyc3RidWlsZC8uL3NyYy91dGlscy50cyIsIndlYnBhY2s6Ly9maXJzdGJ1aWxkL3dlYnBhY2svYm9vdHN0cmFwIiwid2VicGFjazovL2ZpcnN0YnVpbGQvLi9zcmMvUG9ydGZvbGlvRGVtby50cyJdLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQge3Nob3dFcnJvcn0gZnJvbSBcIi4vdXRpbHNcIjsgXHJcblxyXG5leHBvcnQgY29uc3QgdHJpYW5nbGVQb3NpdGlvbnMgPSBuZXcgRmxvYXQzMkFycmF5KFswLCAxLC0xLCAtMSwxLCAtMV0pO1xyXG5leHBvcnQgY29uc3QgcmdiVHJpYW5nbGVDb2xvcnMgPSBuZXcgVWludDhBcnJheShbXHJcbiAgMjU1LCAwLCAwLFxyXG4gIDAsIDI1NSwgMCxcclxuICAwLCAwLCAyNTVcclxuIF0pO1xyXG5cclxuZXhwb3J0IGNvbnN0IGZpcmV5VHJpYW5nbGVDb2xvcnMgPSBuZXcgVWludDhBcnJheShbIFxyXG4gIDIyOSwgNDcsIDE1LFxyXG4gIDI0NiwgMjA2LCAyOSxcclxuICAyMzMsIDE1NCwgMjZcclxuXSk7XHJcblxyXG5leHBvcnQgY29uc3QgdGV4Y29vcmRzID0gbmV3IEZsb2F0MzJBcnJheShbXHJcbiAgMCwgMCxcclxuICAxLCAwLFxyXG4gIDAsIDEsIFxyXG5cclxuICAwLCAxLFxyXG4gIDEgLCAwLFxyXG4gIDEsIDFcclxuXSk7XHJcblxyXG5leHBvcnQgY29uc3QgcmVjdGFuZ2xlID0gbmV3IEZsb2F0MzJBcnJheShbXHJcbiAgLy8gVHJpYW5nbGUgMVxyXG4gIC0wLjUsIC0wLjUsICAgLy8gYm90dG9tIGxlZnRcclxuICAgMC41LCAtMC41LCAgIC8vIGJvdHRvbSByaWdodFxyXG4gIC0wLjUsICAwLjUsICAgLy8gdG9wIGxlZnRcclxuXHJcbiAgLy8gVHJpYW5nbGUgMlxyXG4gIC0wLjUsICAwLjUsICAgLy8gdG9wIGxlZnRcclxuICAgMC41LCAtMC41LCAgIC8vIGJvdHRvbSByaWdodFxyXG4gICAwLjUsICAwLjUgICAgLy8gdG9wIHJpZ2h0XHJcbl0pOyIsImV4cG9ydCBmdW5jdGlvbiBzaG93RXJyb3IoZXJyb3JUZXh0IDogc3RyaW5nKSB7XHJcbiAgY29uc29sZS5lcnJvcihlcnJvclRleHQpO1xyXG5cclxuICBjb25zdCBlcnJvckJveERpdiA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdlcnJvci1ib3gnKTtcclxuICBpZiAoZXJyb3JCb3hEaXYgPT09IG51bGwpe1xyXG4gICAgcmV0dXJuO1xyXG4gIH1cclxuICBjb25zdCBlcnJvclNwYW4gPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdwJyk7XHJcbiAgZXJyb3JTcGFuLmlubmVyVGV4dCA9IGVycm9yVGV4dDtcclxuICBlcnJvckJveERpdi5hcHBlbmRDaGlsZChlcnJvclNwYW4pO1xyXG59XHJcblxyXG4gLyogQ3JlYXRpbmcgYSBidWZmZXIgZm9yIGEgc2luZ2xlIHBvbHlnb24gKi8gXHJcbmV4cG9ydCBmdW5jdGlvbiBjcmVhdGVTdGF0aWNWZXJ0ZXhCdWZmZXIoZ2w6IFdlYkdMMlJlbmRlcmluZ0NvbnRleHQsIGRhdGE6IEJ1ZmZlclNvdXJjZSl7XHJcbiAgY29uc3QgYnVmZmVyID0gZ2wuY3JlYXRlQnVmZmVyKCk7ICAgICAgICAgICAgICAgICAgICAgLyogQ29udGFpbmVyIGZvciB2ZXJ0ZXggZGF0YSAgKi9cclxuICBpZiAoIWJ1ZmZlcil7XHJcbiAgICBzaG93RXJyb3IoJ0ZhaWxlZCB0byBhbGxvY2F0ZSBidWZmZXInKTtcclxuICAgIHJldHVybiBudWxsO1xyXG4gIH1cclxuICBnbC5iaW5kQnVmZmVyKGdsLkFSUkFZX0JVRkZFUiwgYnVmZmVyKTsgICAgICAgICAgICAgICAvKiBBcnJheSBidWZmZXIgYXNzaWduZWQgdG8gb3VyIGNvbnRhaW5lciAqL1xyXG4gIGdsLmJ1ZmZlckRhdGEoZ2wuQVJSQVlfQlVGRkVSLCBkYXRhLCBnbC5TVEFUSUNfRFJBVyk7IC8qIEFsbG9jYXRlIG1lbW9yeSAmIHN0b3JlIGluIEdQVSAqL1xyXG4gIGdsLmJpbmRCdWZmZXIoZ2wuQVJSQVlfQlVGRkVSLCBudWxsKTsgICAgICAgICAgICAgICAgIC8qIFVuYmluZCBidWZmZXIgKi9cclxuICByZXR1cm4gYnVmZmVyOyAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAvKiBSZXR1cm4gR1BVIG1lbW9yeSBidWZmZXIgKi9cclxufVxyXG5cclxuLyogQ3JlYXRlcyByYW5kb20gaW50IHdpdGhpbiByYW5nZSAqL1xyXG5leHBvcnQgZnVuY3Rpb24gZ2V0UmFuZG9tSW50UmFuZ2UobWluOm51bWJlcixtYXg6bnVtYmVyKXtcclxuICByZXR1cm4gTWF0aC5yYW5kb20oKSAqIChtYXggLSBtaW4pICsgbWluO1xyXG59XHJcblxyXG4vKiBDcmVhdGVzIFNoYWRlciBwcm9ncmFtICovXHJcbmV4cG9ydCBmdW5jdGlvbiBjcmVhdGVQcm9ncmFtKFxyXG4gICAgZ2w6IFdlYkdMMlJlbmRlcmluZ0NvbnRleHQsXHJcbiAgICB2ZXJ0ZXhTaGFkZXJTb3VyY2U6IHN0cmluZyxcclxuICAgIGZyYWdtZW50U2hhZGVyU291cmNlOiBzdHJpbmcpXHJcbiAge1xyXG4gIGNvbnN0IHZlcnRleFNoYWRlciA9IGdsLmNyZWF0ZVNoYWRlcihnbC5WRVJURVhfU0hBREVSKTtcclxuICBjb25zdCBmcmFnbWVudFNoYWRlciA9IGdsLmNyZWF0ZVNoYWRlcihnbC5GUkFHTUVOVF9TSEFERVIpO1xyXG4gIGNvbnN0IHByb2dyYW0gPSBnbC5jcmVhdGVQcm9ncmFtKCk7XHJcblxyXG4gIGlmICghdmVydGV4U2hhZGVyIHx8ICFmcmFnbWVudFNoYWRlciB8fCAhcHJvZ3JhbSkge1xyXG4gICAgc2hvd0Vycm9yKGBGYWlsZWQgdG8gYWxsb2NhdGUgR0wgb2JqZWN0cyAoYFxyXG4gICAgICArIGB2cz0keyEhdmVydGV4U2hhZGVyfSwgYFxyXG4gICAgICArIGBmcz0keyEhZnJhZ21lbnRTaGFkZXJ9LCBgXHJcbiAgICAgICsgYHByb2dyYW09JHshIXByb2dyYW19KWApO1xyXG4gICAgcmV0dXJuIG51bGw7XHJcbiAgfVxyXG4gICAgLyogQ29tcGlsZSB2ZXJ0ZXggc2hhZGVycyAqL1xyXG4gICAgZ2wuc2hhZGVyU291cmNlKHZlcnRleFNoYWRlciwgdmVydGV4U2hhZGVyU291cmNlKTtcclxuICAgIGdsLmNvbXBpbGVTaGFkZXIodmVydGV4U2hhZGVyKTtcclxuICBcclxuICAgIGlmICghZ2wuZ2V0U2hhZGVyUGFyYW1ldGVyKHZlcnRleFNoYWRlciwgZ2wuQ09NUElMRV9TVEFUVVMpKXtcclxuICAgICAgY29uc3QgY29tcGlsZUVycm9yID0gZ2wuZ2V0U2hhZGVySW5mb0xvZyh2ZXJ0ZXhTaGFkZXIpO1xyXG4gICAgICBzaG93RXJyb3IoYEZhaWxlZCB0byBDT01QSUxFIHZlcnRleCBzaGFkZXIgLSAke2NvbXBpbGVFcnJvcn1gKTtcclxuICAgICAgcmV0dXJuIG51bGw7XHJcbiAgICB9XHJcblxyXG4gICAgLyogQ29tcGlsZSBmcmFnbWVudCBzaGFkZXJzICovXHJcbiAgICBnbC5zaGFkZXJTb3VyY2UoZnJhZ21lbnRTaGFkZXIsIGZyYWdtZW50U2hhZGVyU291cmNlKTtcclxuICAgIGdsLmNvbXBpbGVTaGFkZXIoZnJhZ21lbnRTaGFkZXIpO1xyXG4gICAgaWYgKCFnbC5nZXRTaGFkZXJQYXJhbWV0ZXIoZnJhZ21lbnRTaGFkZXIsIGdsLkNPTVBJTEVfU1RBVFVTKSl7XHJcbiAgICAgIGNvbnN0IGNvbXBpbGVFcnJvciA9IGdsLmdldFNoYWRlckluZm9Mb2coZnJhZ21lbnRTaGFkZXIpO1xyXG4gICAgICBzaG93RXJyb3IoYEZhaWxlZCB0byBDT01QSUxFIHZlcnRleCBzaGFkZXIgLSAke2NvbXBpbGVFcnJvcn1gKTtcclxuICAgICAgcmV0dXJuIG51bGw7XHJcbiAgICB9XHJcblxyXG4gICAgZ2wuYXR0YWNoU2hhZGVyKHByb2dyYW0sIHZlcnRleFNoYWRlcik7ICAgICAgICAgICAgICAgICAvLyBBdHRhdGNoIHZlcnRleCBzaGFkZXJcclxuICAgIGdsLmF0dGFjaFNoYWRlcihwcm9ncmFtLCBmcmFnbWVudFNoYWRlcik7ICAgICAgICAgICAgICAgLy8gQXR0YWNoIGZyYWdtZW50IHNoYWRlclxyXG4gICAgZ2wubGlua1Byb2dyYW0ocHJvZ3JhbSk7ICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAvLyBMaW5rIGJvdGggc2hhZGVyc1xyXG4gICAgaWYgKCFnbC5nZXRQcm9ncmFtUGFyYW1ldGVyKHByb2dyYW0sIGdsLkxJTktfU1RBVFVTKSl7XHJcbiAgICAgIGNvbnN0IGxpbmtFcnJvciA9IGdsLmdldFByb2dyYW1JbmZvTG9nKHByb2dyYW0pO1xyXG4gICAgICBzaG93RXJyb3IoYEZhaWxlZCB0byBMSU5LIHNoYWRlcnMgLSAkKGxpbmtFcnJvcilgKTtcclxuICAgICAgcmV0dXJuIG51bGw7XHJcbiAgICB9XHJcbiAgICByZXR1cm4gcHJvZ3JhbTtcclxufVxyXG5cclxuLyogVkFPcyAqL1xyXG5leHBvcnQgZnVuY3Rpb24gY3JlYXRlT25lQnVmZmVyVmFvKGdsOiBXZWJHTDJSZW5kZXJpbmdDb250ZXh0LCB0ZXhjb29yZEJ1ZmZlcjogV2ViR0xCdWZmZXIsIHRleGNvb3JkQXR0cmliTG9jYXRpb246IG51bWJlcil7XHJcbiAgY29uc3QgdmFvID0gZ2wuY3JlYXRlVmVydGV4QXJyYXkoKTtcclxuICBnbC5iaW5kVmVydGV4QXJyYXkodmFvKTtcclxuICBnbC5lbmFibGVWZXJ0ZXhBdHRyaWJBcnJheSh0ZXhjb29yZEF0dHJpYkxvY2F0aW9uKTtcclxuXHJcbiAgLy8gVGV4Y29vcmRcclxuICBnbC5iaW5kQnVmZmVyKGdsLkFSUkFZX0JVRkZFUiwgdGV4Y29vcmRCdWZmZXIpO1xyXG4gIGdsLnZlcnRleEF0dHJpYlBvaW50ZXIodGV4Y29vcmRBdHRyaWJMb2NhdGlvbiwgMiwgZ2wuRkxPQVQsIGZhbHNlLCAwLCAwKTtcclxuXHJcbiAgZ2wuYmluZFZlcnRleEFycmF5KG51bGwpO1xyXG4gIHJldHVybiB2YW87XHJcblxyXG59XHJcblxyXG5leHBvcnQgZnVuY3Rpb24gY3JlYXRlVHdvQnVmZmVyVmFvKGdsOiBXZWJHTDJSZW5kZXJpbmdDb250ZXh0LCBcclxuICBwb3NpdGlvbkJ1ZmZlcjogV2ViR0xCdWZmZXIsIGNvbG9yQnVmZmVyOiBXZWJHTEJ1ZmZlcixcclxuICBwb3NpdGlvbkF0dHJpYkxvY2F0aW9uOiBudW1iZXIsIGNvbG9yQXR0cmliTG9jYXRpb246IG51bWJlcixcclxuICApIHtcclxuICBjb25zdCB2YW8gPSBnbC5jcmVhdGVWZXJ0ZXhBcnJheSgpO1xyXG4gIGlmICghdmFvKXtcclxuICAgIHNob3dFcnJvcihcIkZhaWxlZCB0byBjcmVhdGUgVkFPIGZyb20gdHdvIGJ1ZmZlcnNcIik7XHJcbiAgICByZXR1cm4gbnVsbDtcclxuICB9XHJcblxyXG4gIGdsLmJpbmRWZXJ0ZXhBcnJheSh2YW8pO1xyXG5cclxuICBnbC5lbmFibGVWZXJ0ZXhBdHRyaWJBcnJheShwb3NpdGlvbkF0dHJpYkxvY2F0aW9uKTtcclxuICBnbC5lbmFibGVWZXJ0ZXhBdHRyaWJBcnJheShjb2xvckF0dHJpYkxvY2F0aW9uKTtcclxuXHJcbiAgZ2wuYmluZEJ1ZmZlcihnbC5BUlJBWV9CVUZGRVIsIHBvc2l0aW9uQnVmZmVyKTtcclxuICBnbC52ZXJ0ZXhBdHRyaWJQb2ludGVyKHBvc2l0aW9uQXR0cmliTG9jYXRpb24sIDIsIGdsLkZMT0FULCBmYWxzZSwgMCwgMCk7XHJcbiAgZ2wuYmluZEJ1ZmZlcihnbC5BUlJBWV9CVUZGRVIsIGNvbG9yQnVmZmVyKTtcclxuICBnbC52ZXJ0ZXhBdHRyaWJQb2ludGVyKGNvbG9yQXR0cmliTG9jYXRpb24sIDMsIGdsLlVOU0lHTkVEX0JZVEUsIHRydWUsIDAsIDApO1xyXG4gIGdsLmJpbmRCdWZmZXIoZ2wuQVJSQVlfQlVGRkVSLCBudWxsKTtcclxuXHJcblxyXG5cclxuICBnbC5iaW5kVmVydGV4QXJyYXkobnVsbCk7XHJcbiAgcmV0dXJuIHZhbztcclxufVxyXG5cclxuZXhwb3J0IGZ1bmN0aW9uIGNyZWF0ZUltYWdlVmFvKGdsOiBXZWJHTDJSZW5kZXJpbmdDb250ZXh0LCBcclxuICBwb3NpdGlvbkJ1ZmZlcjogV2ViR0xCdWZmZXIsIHRleHR1cmVCdWZmZXI6IFdlYkdMQnVmZmVyLFxyXG4gIHBvc2l0aW9uQXR0cmliTG9jYXRpb246IG51bWJlciwgdGV4dHVyZUF0dHJpYkxvY2F0aW9uOiBudW1iZXIsXHJcbiAgKSB7XHJcbiAgY29uc3QgdmFvID0gZ2wuY3JlYXRlVmVydGV4QXJyYXkoKTtcclxuICBpZiAoIXZhbyl7XHJcbiAgICBzaG93RXJyb3IoXCJGYWlsZWQgdG8gY3JlYXRlIFZBTyBmcm9tIHR3byBidWZmZXJzXCIpO1xyXG4gICAgcmV0dXJuIG51bGw7XHJcbiAgfVxyXG5cclxuICBnbC5iaW5kVmVydGV4QXJyYXkodmFvKTtcclxuXHJcbiAgZ2wuZW5hYmxlVmVydGV4QXR0cmliQXJyYXkocG9zaXRpb25BdHRyaWJMb2NhdGlvbik7XHJcbiAgZ2wuZW5hYmxlVmVydGV4QXR0cmliQXJyYXkodGV4dHVyZUF0dHJpYkxvY2F0aW9uKTtcclxuXHJcbiAgZ2wuYmluZEJ1ZmZlcihnbC5BUlJBWV9CVUZGRVIsIHBvc2l0aW9uQnVmZmVyKTtcclxuICBnbC52ZXJ0ZXhBdHRyaWJQb2ludGVyKHBvc2l0aW9uQXR0cmliTG9jYXRpb24sIDIsIGdsLkZMT0FULCBmYWxzZSwgMCwgMCk7XHJcbiAgZ2wuYmluZEJ1ZmZlcihnbC5BUlJBWV9CVUZGRVIsIHRleHR1cmVCdWZmZXIpO1xyXG4gIGdsLnZlcnRleEF0dHJpYlBvaW50ZXIodGV4dHVyZUF0dHJpYkxvY2F0aW9uLCAyLCBnbC5GTE9BVCwgZmFsc2UsIDAsIDApO1xyXG4gIGdsLmJpbmRCdWZmZXIoZ2wuQVJSQVlfQlVGRkVSLCBudWxsKTtcclxuXHJcblxyXG5cclxuICBnbC5iaW5kVmVydGV4QXJyYXkobnVsbCk7XHJcbiAgcmV0dXJuIHZhbztcclxufVxyXG5cclxuZXhwb3J0IGZ1bmN0aW9uIGdldENvbnRleHQoY2FudmFzOiBIVE1MQ2FudmFzRWxlbWVudCkge1xyXG4gIGNvbnN0IGdsID0gY2FudmFzLmdldENvbnRleHQoJ3dlYmdsMicpO1xyXG4gIGlmICghZ2wpIHtcclxuICAgIGNvbnN0IGlzV2ViR2wxU3VwcG9ydGVkID0gISEoZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnY2FudmFzJykpLmdldENvbnRleHQoJ3dlYmdsJyk7XHJcbiAgICBpZiAoaXNXZWJHbDFTdXBwb3J0ZWQpIHtcclxuICAgICAgdGhyb3cgbmV3IEVycm9yKCdXZWJHTCAxIGlzIHN1cHBvcnRlZCwgYnV0IG5vdCB2MiAtIHRyeSB1c2luZyBhIGRpZmZlcmVudCBkZXZpY2Ugb3IgYnJvd3NlcicpO1xyXG4gICAgfSBlbHNlIHtcclxuICAgICAgdGhyb3cgbmV3IEVycm9yKCdXZWJHTCBpcyBub3Qgc3VwcG9ydGVkIG9uIHRoaXMgZGV2aWNlIC0gdHJ5IHVzaW5nIGEgZGlmZmVyZW50IGRldmljZSBvciBicm93c2VyJyk7XHJcbiAgICB9XHJcbiAgfVxyXG5cclxuICByZXR1cm4gZ2w7XHJcbn1cclxuXHJcbmV4cG9ydCBmdW5jdGlvbiBjcmVhdGVUZXh0dXJlKGdsOiBXZWJHTDJSZW5kZXJpbmdDb250ZXh0LHRleHR1cmVMb2NhdGlvbjpzdHJpbmcpe1xyXG4gIHZhciB0ZXh0dXJlID0gZ2wuY3JlYXRlVGV4dHVyZSgpO1xyXG4gIGdsLmJpbmRUZXh0dXJlKGdsLlRFWFRVUkVfMkQsIHRleHR1cmUpO1xyXG5cclxuIC8vIEZpbGwgdGhlIHRleHR1cmUgd2l0aCBhIDF4MSBibHVlIHBpeGVsLlxyXG4gIGdsLnRleEltYWdlMkQoZ2wuVEVYVFVSRV8yRCwgMCwgZ2wuUkdCQSwgMSwgMSwgMCwgZ2wuUkdCQSwgZ2wuVU5TSUdORURfQllURSxcclxuICAgICAgICAgICAgICAgIG5ldyBVaW50OEFycmF5KFswLCAwLCAyNTUsIDI1NV0pKTtcclxuICAgICAgICAgICAgICAgIFxyXG4gIC8vIEFzeW5jaHJvbm91c2x5IGxvYWQgYW4gaW1hZ2VcclxuICB2YXIgaW1hZ2UgPSBuZXcgSW1hZ2UoKTtcclxuICBpbWFnZS5zcmMgPSB0ZXh0dXJlTG9jYXRpb247XHJcblxyXG4gIGltYWdlLmFkZEV2ZW50TGlzdGVuZXIoJ2xvYWQnLCBmdW5jdGlvbigpIHtcclxuICAvLyBOb3cgdGhhdCB0aGUgaW1hZ2UgaGFzIGxvYWRlZCBtYWtlIGNvcHkgaXQgdG8gdGhlIHRleHR1cmUuXHJcbiAgZ2wuYmluZFRleHR1cmUoZ2wuVEVYVFVSRV8yRCwgdGV4dHVyZSk7XHJcbiAgZ2wucGl4ZWxTdG9yZWkoZ2wuVU5QQUNLX0ZMSVBfWV9XRUJHTCwgdHJ1ZSk7XHJcblxyXG4gIGdsLnRleFBhcmFtZXRlcmkoZ2wuVEVYVFVSRV8yRCwgZ2wuVEVYVFVSRV9NQUdfRklMVEVSLCBnbC5ORUFSRVNUKTtcclxuICBnbC50ZXhQYXJhbWV0ZXJpKGdsLlRFWFRVUkVfMkQsIGdsLlRFWFRVUkVfTUlOX0ZJTFRFUiwgZ2wuTkVBUkVTVCk7XHJcbiAgZ2wudGV4UGFyYW1ldGVyaShnbC5URVhUVVJFXzJELCBnbC5URVhUVVJFX1dSQVBfUywgZ2wuQ0xBTVBfVE9fRURHRSk7XHJcbiAgZ2wudGV4UGFyYW1ldGVyaShnbC5URVhUVVJFXzJELCBnbC5URVhUVVJFX1dSQVBfVCwgZ2wuQ0xBTVBfVE9fRURHRSk7XHJcblxyXG4gIGdsLnRleEltYWdlMkQoZ2wuVEVYVFVSRV8yRCwgMCwgZ2wuUkdCQSwgZ2wuUkdCQSxnbC5VTlNJR05FRF9CWVRFLCBpbWFnZSk7XHJcbiAgZ2wuZ2VuZXJhdGVNaXBtYXAoZ2wuVEVYVFVSRV8yRCk7XHJcbn0pO1xyXG5jb25zdCBhc3BlY3QgPSBpbWFnZS53aWR0aC9pbWFnZS5oZWlnaHQ7XHJcbnJldHVybiB0ZXh0dXJlO1xyXG59XHJcblxyXG5leHBvcnQgZnVuY3Rpb24gYmluZFJhZGlvR3JvdXAoXHJcbiAgbmFtZTogc3RyaW5nLFxyXG4gIG9uQ2hhbmdlOiAodmFsdWU6IHN0cmluZykgPT4gdm9pZFxyXG4pIHtcclxuICBjb25zdCByYWRpb3MgPSBkb2N1bWVudC5xdWVyeVNlbGVjdG9yQWxsPEhUTUxJbnB1dEVsZW1lbnQ+KFxyXG4gICAgYGlucHV0W25hbWU9XCIke25hbWV9XCJdYFxyXG4gICk7XHJcblxyXG4gIHJhZGlvcy5mb3JFYWNoKChyKSA9PiB7XHJcbiAgICByLmFkZEV2ZW50TGlzdGVuZXIoXCJjaGFuZ2VcIiwgKCkgPT4ge1xyXG4gICAgICBpZiAoci5jaGVja2VkKSBvbkNoYW5nZShyLnZhbHVlKTtcclxuICAgIH0pO1xyXG4gIH0pO1xyXG59XHJcbiIsIi8vIFRoZSBtb2R1bGUgY2FjaGVcbnZhciBfX3dlYnBhY2tfbW9kdWxlX2NhY2hlX18gPSB7fTtcblxuLy8gVGhlIHJlcXVpcmUgZnVuY3Rpb25cbmZ1bmN0aW9uIF9fd2VicGFja19yZXF1aXJlX18obW9kdWxlSWQpIHtcblx0Ly8gQ2hlY2sgaWYgbW9kdWxlIGlzIGluIGNhY2hlXG5cdHZhciBjYWNoZWRNb2R1bGUgPSBfX3dlYnBhY2tfbW9kdWxlX2NhY2hlX19bbW9kdWxlSWRdO1xuXHRpZiAoY2FjaGVkTW9kdWxlICE9PSB1bmRlZmluZWQpIHtcblx0XHRyZXR1cm4gY2FjaGVkTW9kdWxlLmV4cG9ydHM7XG5cdH1cblx0Ly8gQ3JlYXRlIGEgbmV3IG1vZHVsZSAoYW5kIHB1dCBpdCBpbnRvIHRoZSBjYWNoZSlcblx0dmFyIG1vZHVsZSA9IF9fd2VicGFja19tb2R1bGVfY2FjaGVfX1ttb2R1bGVJZF0gPSB7XG5cdFx0Ly8gbm8gbW9kdWxlLmlkIG5lZWRlZFxuXHRcdC8vIG5vIG1vZHVsZS5sb2FkZWQgbmVlZGVkXG5cdFx0ZXhwb3J0czoge31cblx0fTtcblxuXHQvLyBFeGVjdXRlIHRoZSBtb2R1bGUgZnVuY3Rpb25cblx0aWYgKCEobW9kdWxlSWQgaW4gX193ZWJwYWNrX21vZHVsZXNfXykpIHtcblx0XHRkZWxldGUgX193ZWJwYWNrX21vZHVsZV9jYWNoZV9fW21vZHVsZUlkXTtcblx0XHR2YXIgZSA9IG5ldyBFcnJvcihcIkNhbm5vdCBmaW5kIG1vZHVsZSAnXCIgKyBtb2R1bGVJZCArIFwiJ1wiKTtcblx0XHRlLmNvZGUgPSAnTU9EVUxFX05PVF9GT1VORCc7XG5cdFx0dGhyb3cgZTtcblx0fVxuXHRfX3dlYnBhY2tfbW9kdWxlc19fW21vZHVsZUlkXShtb2R1bGUsIG1vZHVsZS5leHBvcnRzLCBfX3dlYnBhY2tfcmVxdWlyZV9fKTtcblxuXHQvLyBSZXR1cm4gdGhlIGV4cG9ydHMgb2YgdGhlIG1vZHVsZVxuXHRyZXR1cm4gbW9kdWxlLmV4cG9ydHM7XG59XG5cbiIsImltcG9ydCB7dHJpYW5nbGVQb3NpdGlvbnMsIHJnYlRyaWFuZ2xlQ29sb3JzLCBmaXJleVRyaWFuZ2xlQ29sb3JzLCB0ZXhjb29yZHMsIHJlY3RhbmdsZX0gZnJvbSBcIi4vZ2VvbWV0cnlcIjtcclxuaW1wb3J0IHtzaG93RXJyb3IsIGNyZWF0ZVN0YXRpY1ZlcnRleEJ1ZmZlcixjcmVhdGVUZXh0dXJlLCBnZXRSYW5kb21JbnRSYW5nZSwgY3JlYXRlSW1hZ2VWYW8sIGNyZWF0ZVByb2dyYW0sIGNyZWF0ZU9uZUJ1ZmZlclZhbywgY3JlYXRlVHdvQnVmZmVyVmFvLCBnZXRDb250ZXh0LCBiaW5kUmFkaW9Hcm91cH0gZnJvbSBcIi4vdXRpbHNcIjtcclxuXHJcbi8qKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKlxyXG4gKiAgICAgICAgICAgIERFTU8gQ09OU1RBTlRTICAgICAgICAgICAgICpcclxuICoqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqL1xyXG5jb25zdCBTUEFXTl9SQVRFID0gMC4wODtcclxuY29uc3QgTUFYX1NIQVBFX1RJTUUgPSAwLjI1O1xyXG5jb25zdCBNSU5fU0hBUEVfVElNRSA9IDY7XHJcbmNvbnN0IE1JTl9TSEFQRV9TUEVFRCA9IDEyNTtcclxuY29uc3QgTUFYX1NIQVBFX1NQRUVEID0gMzUwO1xyXG5jb25zdCBNSU5fU0hBUEVfU0laRSA9IDE1O1xyXG5jb25zdCBNQVhfU0hBUEVfU0laRSA9IDUwO1xyXG5jb25zdCBNSU5fU0hBUEVfQ09VTlQgPSA1MDtcclxuY29uc3QgTUFYX1NIQVBFX0NPVU5UID0gMjUwO1xyXG5cclxuXHJcblxyXG4vKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKipcclxuICogVkVSVEVYIFNIQURFUiAtIGxvY2F0aW9uIGluIGNsaXAgc3BhY2UgXHJcbiAqIGNhbiBhZGQgbW9yZSBhbmltYXRpb25zLCBnZW9tZXRyeSBkaXN0b3J0aW9uLi4uIGV0YyAqXHJcbiAqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqICAgICAgICAgICAgICAqKioqL1xyXG5jb25zdCB2ZXJ0ZXhTaGFkZXJTb3VyY2VDb2RlID0gYCN2ZXJzaW9uIDMwMCBlc1xyXG4gIHByZWNpc2lvbiBtZWRpdW1wIGZsb2F0O1xyXG4gIFxyXG4gIGluIHZlYzIgdmVydGV4UG9zaXRpb247XHJcbiAgaW4gdmVjMyB2ZXJ0ZXhDb2xvcjtcclxuICBpbiB2ZWMyIHZlcnRleFRleGNvb3JkO1xyXG5cclxuICBvdXQgdmVjMyBmcmFnbWVudENvbG9yO1xyXG4gIG91dCB2ZWMyIHZfdGV4Y29vcmQ7XHJcblxyXG4gIHVuaWZvcm0gdmVjMiBjYW52YXNTaXplO1xyXG4gIHVuaWZvcm0gdmVjMiBzaGFwZUxvY2F0aW9uO1xyXG5cclxuICB1bmlmb3JtIHZlYzIgcmlwcGxlQ2VudGVyO1xyXG4gIFxyXG4gIHVuaWZvcm0gZmxvYXQgYW1wbGl0dWRlO1xyXG4gIHVuaWZvcm0gZmxvYXQgZnJlcXVlbmN5O1xyXG4gIHVuaWZvcm0gZmxvYXQgdGltZTtcclxuICB1bmlmb3JtIGZsb2F0IHNwZWVkO1xyXG4gIHVuaWZvcm0gZmxvYXQgc2hhcGVTaXplO1xyXG4gIFxyXG5cclxuICB2b2lkIG1haW4oKXtcclxuXHJcbiAgICBmcmFnbWVudENvbG9yID0gdmVydGV4Q29sb3I7XHJcbiAgICB2X3RleGNvb3JkID0gdmVydGV4VGV4Y29vcmQ7XHJcblxyXG4gICAgdmVjMiBmaW5hbFZlcnRleFBvc2l0aW9uID0gdmVydGV4UG9zaXRpb24gKiBzaGFwZVNpemUgKyBzaGFwZUxvY2F0aW9uO1xyXG4gICAgdmVjMiBjbGlwUG9zaXRpb24gPSAoZmluYWxWZXJ0ZXhQb3NpdGlvbiAvIGNhbnZhc1NpemUpICogMi4wIC0gMS4wO1xyXG4gICAgZ2xfUG9zaXRpb24gPSB2ZWM0KGNsaXBQb3NpdGlvbiAsIDAuMCAsIDEuMCk7XHJcblxyXG4gIH1gO1xyXG5cclxuXHJcblxyXG4vKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqXHJcbiAqIEZSQUdNRU5UIFNIQURFUiAtIGNvbG9ycyBvZiB0aGUgcGl4ZWxzICpcclxuICoqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKi9cclxuY29uc3QgZnJhZ21lbnRTaGFkZXJTb3VyY2VDb2RlID0gYCN2ZXJzaW9uIDMwMCBlc1xyXG5wcmVjaXNpb24gbWVkaXVtcCBmbG9hdDtcclxuICBpbiB2ZWMzIGZyYWdtZW50Q29sb3I7XHJcbiAgaW4gdmVjMiB2X3RleGNvb3JkO1xyXG5cclxuICB1bmlmb3JtIGZsb2F0IHVfZW5hYmxlU2Nyb2xsO1xyXG4gIHVuaWZvcm0gZmxvYXQgdV9lbmFibGVJbnRlck9zYztcclxuXHJcblxyXG4gIHVuaWZvcm0gc2FtcGxlcjJEIHVfdGV4dHVyZTA7XHJcbiAgdW5pZm9ybSBzYW1wbGVyMkQgdV90ZXh0dXJlMTtcclxuICB1bmlmb3JtIGZsb2F0IHVfdGltZTtcclxuXHJcbiAgdW5pZm9ybSBmbG9hdCB1X2FtcGxpdHVkZV94O1xyXG4gIHVuaWZvcm0gZmxvYXQgdV9mcmVxdWVuY3lfeDtcclxuICB1bmlmb3JtIGZsb2F0IHVfc3BlZWRfeDtcclxuXHJcbiAgdW5pZm9ybSBmbG9hdCB1X2FtcGxpdHVkZV95O1xyXG4gIHVuaWZvcm0gZmxvYXQgdV9mcmVxdWVuY3lfeTtcclxuICB1bmlmb3JtIGZsb2F0IHVfc3BlZWRfeTtcclxuXHJcbiAgdW5pZm9ybSB2ZWMyIHVfc2Nyb2xsRGlyO1xyXG4gIHVuaWZvcm0gZmxvYXQgdV9zY3JvbGxTcGVlZDtcclxuXHJcbiAgdW5pZm9ybSBmbG9hdCB1X2FscGhhO1xyXG5cclxuICBvdXQgdmVjNCBvdXRwdXRDb2xvcjtcclxuXHJcbiAgdm9pZCBtYWluKCl7XHJcblxyXG4gICAgdmVjMiB1diA9IHZfdGV4Y29vcmQ7XHJcblxyXG4gICAgLy8gQmFja2dyb3VuZCBTY3JvbGxpbmdcclxuICAgIGlmICh1X2VuYWJsZVNjcm9sbCA+IDAuNSl7XHJcbiAgICAgIHV2ICs9IHVfc2Nyb2xsRGlyICogdV90aW1lICogdV9zY3JvbGxTcGVlZDtcclxuICAgIH1cclxuICAgIFxyXG5cclxuICAgIC8vIEludGVybGVhdmVkIE9zY2lsbGF0aW9uXHJcbiAgICBmbG9hdCB3YXZlWCA9IHNpbih1di55ICogdV9mcmVxdWVuY3lfeCArIHVfdGltZSAqIHVfc3BlZWRfeCk7XHJcbiAgICBmbG9hdCBvZmZzZXRYID0gd2F2ZVggKiB1X2FtcGxpdHVkZV94O1xyXG5cclxuICAgIGZsb2F0IHdhdmVZID0gc2luKHV2LnggKiB1X2ZyZXF1ZW5jeV95ICsgdV90aW1lICogdV9zcGVlZF95KTtcclxuICAgIGZsb2F0IG9mZnNldFkgPSB3YXZlWSAqIHVfYW1wbGl0dWRlX3k7XHJcblxyXG4gICAgdmVjMiBuZXdDb29yZHMgPSB2ZWMyKHV2LnggKyBvZmZzZXRYLCB1di55ICsgb2Zmc2V0WSk7XHJcblxyXG4gICAgLy8gV3JhcHBlZCBmb3IgYmFja2dyb3VuZCBzY3JvbGxpbmdcclxuICAgIHZlYzIgd3JhcHBlZCA9IGZyYWN0KG5ld0Nvb3Jkcyk7XHJcblxyXG4gICAgLy8gU2FtcGxlIFRleHR1cmVzXHJcbiAgICB2ZWM0IHRleHR1cmUwID0gdGV4dHVyZSh1X3RleHR1cmUwLHdyYXBwZWQpO1xyXG4gICAgdmVjNCB0ZXh0dXJlMSA9IHRleHR1cmUodV90ZXh0dXJlMSx3cmFwcGVkKTtcclxuXHJcbiAgICBvdXRwdXRDb2xvciA9IG1peCh0ZXh0dXJlMCwgdGV4dHVyZTEsIHVfYWxwaGEpO1xyXG59YDtcclxuXHJcblxyXG4vKiBDbGFzcyB0byBjcmVhdGUgb2JqZWN0cyBvZiBtb3Zpbmcgc2hhcGUgKi9cclxuY2xhc3MgTW92aW5nU2hhcGV7XHJcbiAgY29uc3RydWN0b3IoXHJcbiAgICBwdWJsaWMgcG9zaXRpb246IFtudW1iZXIsIG51bWJlcl0sXHJcbiAgICBwdWJsaWMgdmVsb2NpdHk6IFtudW1iZXIsbnVtYmVyXSxcclxuICAgIHB1YmxpYyBzaXplOiBudW1iZXIsXHJcbiAgICBwdWJsaWMgdGltZVJlbWFpbmluZzogbnVtYmVyLCBcclxuICAgIHB1YmxpYyB2YW86IFdlYkdMVmVydGV4QXJyYXlPYmplY3QpIHt9XHJcblxyXG4gIGlzQWxpdmUoKSB7XHJcbiAgICByZXR1cm4gdGhpcy50aW1lUmVtYWluaW5nID4gMDtcclxuICB9XHJcblxyXG4gIHVwZGF0ZShkdDpudW1iZXIpe1xyXG4gICAgdGhpcy5wb3NpdGlvblswXSArPSB0aGlzLnZlbG9jaXR5WzBdICogZHQ7XHJcbiAgICB0aGlzLnBvc2l0aW9uWzFdICs9IHRoaXMudmVsb2NpdHlbMV0gKiBkdDtcclxuICAgIHRoaXMudGltZVJlbWFpbmluZyAtPSBkdDtcclxuICB9XHJcbn1cclxuXHJcbmZ1bmN0aW9uIG1vdmVtZW50QW5kQ29sb3IoKXtcclxuICAvKiBHZXQgSFRNTCBjYW52YXMgKi9cclxuICBjb25zdCBjYW52YXMgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZGVtby1jYW52YXMnKTtcclxuICBpZiAoIWNhbnZhcyB8fCAhKGNhbnZhcyBpbnN0YW5jZW9mIEhUTUxDYW52YXNFbGVtZW50KSkgdGhyb3cgbmV3IEVycm9yKCdGYWlsZWQgdG8gZ2V0IGRlbW8gY2FudmFzIHJlZmVyZW5jZScpO1xyXG5cclxuICBjb25zdCBnbCA9IGdldENvbnRleHQoY2FudmFzKTtcclxuXHJcbiAgXHJcbiAgLyogU2VuZCBwb2x5Z29uIGluZm8gdG8gR1BVICovXHJcbiAgY29uc3QgdHJpYW5nbGVHZW9CdWZmZXIgPSBjcmVhdGVTdGF0aWNWZXJ0ZXhCdWZmZXIoZ2wsIHRyaWFuZ2xlUG9zaXRpb25zKTtcclxuICBjb25zdCByZ2JUcmlhbmdsZUNvbG9yQnVmZmVyID0gY3JlYXRlU3RhdGljVmVydGV4QnVmZmVyKGdsLCByZ2JUcmlhbmdsZUNvbG9ycyk7XHJcbiAgY29uc3QgZmlyZXlUcmlhbmdsZUNvbG9yQnVmZmVyID0gY3JlYXRlU3RhdGljVmVydGV4QnVmZmVyKGdsLCBmaXJleVRyaWFuZ2xlQ29sb3JzKTtcclxuICBjb25zdCB0ZXhjb29yZHNCdWZmZXIgPSBjcmVhdGVTdGF0aWNWZXJ0ZXhCdWZmZXIoZ2wsdGV4Y29vcmRzKTtcclxuICBjb25zdCByZWN0YW5nbGUxR2VvQnVmZmVyID0gY3JlYXRlU3RhdGljVmVydGV4QnVmZmVyKGdsLHJlY3RhbmdsZSk7XHJcblxyXG5cclxuICBpZighdHJpYW5nbGVHZW9CdWZmZXIgfHwgIXJnYlRyaWFuZ2xlQ29sb3JCdWZmZXIgfHwgIWZpcmV5VHJpYW5nbGVDb2xvckJ1ZmZlciB8fCAhdGV4Y29vcmRzQnVmZmVyIHx8ICFyZWN0YW5nbGUxR2VvQnVmZmVyKSB7XHJcbiAgICAgc2hvd0Vycm9yKGBGYWlsZWQgdG8gY3JlYXRlIHZlcnRleCBidWZmZXJzICh0cmlhbmdsZSBwb3M9JHshIXRyaWFuZ2xlR2VvQnVmZmVyfSxgXHJcbiAgICAgICsgYCwgcmdiIHRyaSBjb2xvcj0keyEhcmdiVHJpYW5nbGVDb2xvckJ1ZmZlcn0sYFxyXG4gICAgICArIGAsIGZpcmV5IHRyaSBjb2xvcj0keyEhZmlyZXlUcmlhbmdsZUNvbG9yQnVmZmVyfSlgKTtcclxuICAgICAgcmV0dXJuIG51bGw7XHJcbiAgfVxyXG5cclxuICAvKiBDcmVhdGUgUHJvZ3JhbSAqL1xyXG4gIGNvbnN0IFBvcnRmb2xpb1Byb2dyYW0gPSBjcmVhdGVQcm9ncmFtKGdsLCB2ZXJ0ZXhTaGFkZXJTb3VyY2VDb2RlLGZyYWdtZW50U2hhZGVyU291cmNlQ29kZSk7XHJcbiAgICBpZiAoIVBvcnRmb2xpb1Byb2dyYW0pIHtcclxuICAgIHNob3dFcnJvcignRmFpbGVkIHRvIGNyZWF0ZSBNb3ZlbWVudCBhbmQgQ29sb3IgV2ViR0wgcHJvZ3JhbScpO1xyXG4gICAgcmV0dXJuO1xyXG4gIH1cclxuXHJcbiAgLyogRmluZCBhdHRyaWJ1dGUgbG9jYXRpb25zIGluIHNoYWRlciBwcm9ncmFtICovXHJcbiAgY29uc3QgdmVydGV4UG9zaXRpb25BdHRyaWJ1dGVMb2NhdGlvbiA9IGdsLmdldEF0dHJpYkxvY2F0aW9uKFBvcnRmb2xpb1Byb2dyYW0sIGB2ZXJ0ZXhQb3NpdGlvbmApOyBcclxuICBjb25zdCB2ZXJ0ZXhDb2xvckF0dHJpYnV0ZUxvY2F0aW9uID0gZ2wuZ2V0QXR0cmliTG9jYXRpb24oUG9ydGZvbGlvUHJvZ3JhbSwgJ3ZlcnRleENvbG9yJyk7XHJcbiAgY29uc3QgdmVydGV4VGV4Y29vcmRBdHRyaWJ1dGVMb2NhdGlvbiA9IGdsLmdldEF0dHJpYkxvY2F0aW9uKFBvcnRmb2xpb1Byb2dyYW0sICd2ZXJ0ZXhUZXhjb29yZCcpO1xyXG5cclxuICBpZiAodmVydGV4UG9zaXRpb25BdHRyaWJ1dGVMb2NhdGlvbiA8IDAgfHwgdmVydGV4Q29sb3JBdHRyaWJ1dGVMb2NhdGlvbiA8IDAgfHwgdmVydGV4VGV4Y29vcmRBdHRyaWJ1dGVMb2NhdGlvbiA8IDApIHtcclxuICAgIHNob3dFcnJvcihgRmFpbGVkIHRvIGdldCBhdHRyaWIgbG9pY2F0aW9ucyA6IChwb3M9JHt2ZXJ0ZXhQb3NpdGlvbkF0dHJpYnV0ZUxvY2F0aW9ufSlgXHJcbiAgICAgICsgYCBjb2xvcj0ke3ZlcnRleENvbG9yQXR0cmlidXRlTG9jYXRpb259YFxyXG4gICAgICArIGAgdGV4Y29vcmQ9JHt2ZXJ0ZXhUZXhjb29yZEF0dHJpYnV0ZUxvY2F0aW9ufWApO1xyXG4gICAgcmV0dXJuO1xyXG4gIH1cclxuXHJcbiAgLyogRmluZCB1bmlmb3JtIGxvY2F0aW9ucyBpbiB2ZXJ0ZXggc2hhZGVyIHByb2dyYW0gKi9cclxuICBjb25zdCBhbXBYTG9jYXRpb25Vbmlmb3JtID0gZ2wuZ2V0VW5pZm9ybUxvY2F0aW9uKFBvcnRmb2xpb1Byb2dyYW0sXCJ1X2FtcGxpdHVkZV94XCIpO1xyXG4gIGNvbnN0IGFtcFlMb2NhdGlvblVuaWZvcm0gPSBnbC5nZXRVbmlmb3JtTG9jYXRpb24oUG9ydGZvbGlvUHJvZ3JhbSxcInVfYW1wbGl0dWRlX3lcIik7XHJcblxyXG4gIGNvbnN0IGZyZXFYTG9jYXRpb25Vbmlmb3JtID0gZ2wuZ2V0VW5pZm9ybUxvY2F0aW9uKFBvcnRmb2xpb1Byb2dyYW0sXCJ1X2ZyZXF1ZW5jeV94XCIpO1xyXG4gIGNvbnN0IGZyZXFZTG9jYXRpb25Vbmlmb3JtID0gZ2wuZ2V0VW5pZm9ybUxvY2F0aW9uKFBvcnRmb2xpb1Byb2dyYW0sXCJ1X2ZyZXF1ZW5jeV95XCIpO1xyXG5cclxuICBjb25zdCBzcGVlZFhVbmlmb3JtID0gZ2wuZ2V0VW5pZm9ybUxvY2F0aW9uKFBvcnRmb2xpb1Byb2dyYW0sXCJ1X3NwZWVkX3hcIik7XHJcbiAgY29uc3Qgc3BlZWRZVW5pZm9ybSA9IGdsLmdldFVuaWZvcm1Mb2NhdGlvbihQb3J0Zm9saW9Qcm9ncmFtLFwidV9zcGVlZF95XCIpO1xyXG4gIGNvbnN0IHVfdGV4dHVyZTBMb2NhdGlvblVuaWZvcm0gPSBnbC5nZXRVbmlmb3JtTG9jYXRpb24oUG9ydGZvbGlvUHJvZ3JhbSxcInVfdGV4dHVyZTBcIik7XHJcbiAgY29uc3QgdV90ZXh0dXJlMUxvY2F0aW9uVW5pZm9ybSA9IGdsLmdldFVuaWZvcm1Mb2NhdGlvbihQb3J0Zm9saW9Qcm9ncmFtLFwidV90ZXh0dXJlMVwiKTtcclxuICBjb25zdCB1X2FscGhhTG9jYXRpb25Vbmlmb3JtID0gZ2wuZ2V0VW5pZm9ybUxvY2F0aW9uKFBvcnRmb2xpb1Byb2dyYW0sXCJ1X2FscGhhXCIpO1xyXG5cclxuICBjb25zdCB1X3Njcm9sbERpckxvY2F0aW9uVW5pZm9ybSA9IGdsLmdldFVuaWZvcm1Mb2NhdGlvbihQb3J0Zm9saW9Qcm9ncmFtLFwidV9zY3JvbGxEaXJcIik7XHJcbiAgY29uc3QgdV9zY3JvbGxTcGVlZExvY2F0aW9uVW5pZm9ybSA9ICBnbC5nZXRVbmlmb3JtTG9jYXRpb24oUG9ydGZvbGlvUHJvZ3JhbSxcInVfc2Nyb2xsU3BlZWRcIik7XHJcblxyXG4gIGNvbnN0IHNoYXBlTG9jYXRpb25Vbmlmb3JtID0gZ2wuZ2V0VW5pZm9ybUxvY2F0aW9uKFBvcnRmb2xpb1Byb2dyYW0sXCJzaGFwZUxvY2F0aW9uXCIpO1xyXG4gIGNvbnN0IHNoYXBlU2l6ZVVuaWZvcm0gPSBnbC5nZXRVbmlmb3JtTG9jYXRpb24oUG9ydGZvbGlvUHJvZ3JhbSxcInNoYXBlU2l6ZVwiKTtcclxuICBjb25zdCBjYW52YXNTaXplVW5pZm9ybSA9IGdsLmdldFVuaWZvcm1Mb2NhdGlvbihQb3J0Zm9saW9Qcm9ncmFtLFwiY2FudmFzU2l6ZVwiKTtcclxuXHJcbiAgY29uc3QgcmlwcGxlQ2VudGVyVW5pZm9ybSA9IGdsLmdldFVuaWZvcm1Mb2NhdGlvbihQb3J0Zm9saW9Qcm9ncmFtLFwicmlwcGxlQ2VudGVyXCIpO1xyXG4gIGNvbnN0IHNwZWVkVW5pZm9ybSA9IGdsLmdldFVuaWZvcm1Mb2NhdGlvbihQb3J0Zm9saW9Qcm9ncmFtLFwic3BlZWRcIik7XHJcbiAgY29uc3QgdV9jbGlja1Bvc1VuaWZvcm0gPSBnbC5nZXRVbmlmb3JtTG9jYXRpb24oUG9ydGZvbGlvUHJvZ3JhbSxcInVfY2xpY2tQb3NcIik7XHJcbiAgY29uc3QgdV90aW1lVW5pZm9ybSA9IGdsLmdldFVuaWZvcm1Mb2NhdGlvbihQb3J0Zm9saW9Qcm9ncmFtLFwidV90aW1lXCIpO1xyXG5cclxuICBjb25zdCB1X2VuYWJsZVNjcm9sbCA9IGdsLmdldFVuaWZvcm1Mb2NhdGlvbihQb3J0Zm9saW9Qcm9ncmFtLCBcInVfZW5hYmxlU2Nyb2xsXCIpO1xyXG4gIGlmIChzaGFwZUxvY2F0aW9uVW5pZm9ybSA9PT0gbnVsbCB8fCBzaGFwZVNpemVVbmlmb3JtID09PSBudWxsIHx8IGNhbnZhc1NpemVVbmlmb3JtID09IG51bGwgfHwgcmlwcGxlQ2VudGVyVW5pZm9ybSA9PSBudWxsIHx8IHNwZWVkVW5pZm9ybSA9PSBudWxsIHx8IHVfY2xpY2tQb3NVbmlmb3JtID09IG51bGwgfHwgdV90aW1lVW5pZm9ybSA9PSBudWxsKXtcclxuICAgIHNob3dFcnJvcihgRmFpbGVkIHRvIGdldCB1bmlmb3JtIGxvY2F0aW9ucyAoc2hhcGVMb2NhdGlvbj0keyEhc2hhcGVMb2NhdGlvblVuaWZvcm19YFxyXG4gICAgICArIGAsIHNoYXBlU2l6ZT0keyEhc2hhcGVTaXplVW5pZm9ybX1gXHJcbiAgICAgICsgYCwgY2FudmFzU2l6ZT0keyEhY2FudmFzU2l6ZVVuaWZvcm19YFxyXG5cclxuICAgICAgKyBgIHJpcHBsZT0ke3JpcHBsZUNlbnRlclVuaWZvcm19YFxyXG4gICAgICArIGAgc3BlZWQ9JHtzcGVlZFVuaWZvcm19YFxyXG4gICAgICArIGAgdV9jbGlja1Bvcz0ke3VfY2xpY2tQb3NVbmlmb3JtfWBcclxuICAgICAgKyBgIHVfdGltZVVuaW9mb3JtPSR7dV90aW1lVW5pZm9ybX1gXHJcbiAgICAgICk7XHJcbiAgfVxyXG5cclxuICAvKiBDcmVhdGUgVkFPcyAqL1xyXG4gIGNvbnN0IHJnYlRyaWFuZ2xlVmFvID0gY3JlYXRlVHdvQnVmZmVyVmFvKGdsLCB0cmlhbmdsZUdlb0J1ZmZlciwgcmdiVHJpYW5nbGVDb2xvckJ1ZmZlcixcclxuICAgIHZlcnRleFBvc2l0aW9uQXR0cmlidXRlTG9jYXRpb24sIHZlcnRleENvbG9yQXR0cmlidXRlTG9jYXRpb24pO1xyXG4gIGNvbnN0IGZpcmV5VHJpYW5nbGVWYW8gPSBjcmVhdGVUd29CdWZmZXJWYW8oZ2wsIHRyaWFuZ2xlR2VvQnVmZmVyLCBmaXJleVRyaWFuZ2xlQ29sb3JCdWZmZXIsIFxyXG4gICAgdmVydGV4UG9zaXRpb25BdHRyaWJ1dGVMb2NhdGlvbiwgdmVydGV4Q29sb3JBdHRyaWJ1dGVMb2NhdGlvbik7XHJcbiAgY29uc3QgdGV4Y29vcmRzVmFvID0gY3JlYXRlSW1hZ2VWYW8oZ2wscmVjdGFuZ2xlMUdlb0J1ZmZlciwgdGV4Y29vcmRzQnVmZmVyLHZlcnRleFBvc2l0aW9uQXR0cmlidXRlTG9jYXRpb24sIHZlcnRleFRleGNvb3JkQXR0cmlidXRlTG9jYXRpb24pO1xyXG4gIGlmICghcmdiVHJpYW5nbGVWYW8gfHwgIWZpcmV5VHJpYW5nbGVWYW8gfHwgIXRleGNvb3Jkc1Zhbykge1xyXG4gICAgc2hvd0Vycm9yKGBGYWlsZWQgdG8gY3JlYXRlIFZBT3M6IChgXHJcbiAgICAgICsgYHJnYlRyaWFuZ2xlPSR7ISFyZ2JUcmlhbmdsZVZhb30sIGBcclxuICAgICAgKyBgZmlyZXlUcmlhbmdsZT0keyEhZmlyZXlUcmlhbmdsZVZhb30pYCk7XHJcbiAgICAgIHJldHVybjtcclxuICB9XHJcblxyXG4gIC8qIExvZ2ljYWwgT2JqZWN0cyAqL1xyXG4gIGxldCBzaGFwZXM6IE1vdmluZ1NoYXBlW10gPSBbXTtcclxuICBsZXQgdGltZVRvTmV4dFNwYXduID0gMC4wMTU7XHJcbiAgbGV0IGxhc3RGcmFtZVRpbWUgPSBwZXJmb3JtYW5jZS5ub3coKTtcclxuICBsZXQgZ2xvYmFsVGltZSA9IHBlcmZvcm1hbmNlLm5vdygpICogMC4wMDE7XHJcblxyXG4gIGxldCBjbGlja1VWID0gWzAsIDBdO1xyXG5cclxuICBjYW52YXMuYWRkRXZlbnRMaXN0ZW5lcihcImNsaWNrXCIsIChlKSA9PiB7XHJcblxyXG4gIGNvbnN0IHJlY3QgPSBjYW52YXMuZ2V0Qm91bmRpbmdDbGllbnRSZWN0KCk7XHJcblxyXG4gIGNvbnN0IHggPSAoZS5jbGllbnRYIC0gcmVjdC5sZWZ0KSAvIGNhbnZhcy53aWR0aDtcclxuICBjb25zdCB5ID0gKGUuY2xpZW50WSAtIHJlY3QudG9wKSAvIGNhbnZhcy5oZWlnaHQ7XHJcblxyXG4gIC8vIGZsaXAgWSBiZWNhdXNlIFdlYkdMIFVWIG9yaWdpbiBpcyBib3R0b20tbGVmdFxyXG4gIGNsaWNrVVYgPSBbeCwgMSAtIHldO1xyXG4gIH0pO1xyXG5cclxuICAvLyByZXRyaWV2ZSB1c2VyIGlucHV0XHJcbiAgY29uc3Qgc2Nyb2xsVG9nZ2xlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoXCJzY3JvbGxUb2dnbGVcIikgYXMgSFRNTElucHV0RWxlbWVudDtcclxuICBzY3JvbGxUb2dnbGUuYWRkRXZlbnRMaXN0ZW5lcihcImNoYW5nZVwiLCAoKSA9PiB7XHJcbiAgY29uc3QgZW5hYmxlZCA9IHNjcm9sbFRvZ2dsZS5jaGVja2VkID8gMSA6IDA7XHJcbiAgICBnbC51bmlmb3JtMWYodV9lbmFibGVTY3JvbGwsZW5hYmxlZCk7XHJcbiAgfSk7XHJcblxyXG4gIGNvbnN0IGFtcGxpdHVkZVNsaWRlciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKFwiYW1wbGl0dWRlWFNsaWRlclwiKSBhcyBIVE1MSW5wdXRFbGVtZW50O1xyXG4gIGFtcGxpdHVkZVNsaWRlci5hZGRFdmVudExpc3RlbmVyKFwiaW5wdXRcIiwgKCkgPT4ge1xyXG4gIGNvbnN0IHZhbHVlID0gcGFyc2VGbG9hdChhbXBsaXR1ZGVTbGlkZXIudmFsdWUpO1xyXG4gIC8vIHVwZGF0ZSB5b3VyIHN0YXRlIG9yIG1hdGVyaWFsXHJcbiAgZ2wudW5pZm9ybTFmKGFtcFhMb2NhdGlvblVuaWZvcm0sdmFsdWUpO1xyXG4gIH0pO1xyXG5cclxuICAgIGNvbnN0IHRleHR1cmVzOiBSZWNvcmQ8c3RyaW5nLCBXZWJHTFRleHR1cmU+ID0ge1xyXG4gICAgMTogY3JlYXRlVGV4dHVyZShnbCwgXCJyZXNvdXJjZXMvMS5wbmdcIiksXHJcbiAgICAyOiBjcmVhdGVUZXh0dXJlKGdsLCBcInJlc291cmNlcy8yLnBuZ1wiKSxcclxuICAgIDM6IGNyZWF0ZVRleHR1cmUoZ2wsIFwicmVzb3VyY2VzLzMucG5nXCIpLFxyXG4gICAgNDogY3JlYXRlVGV4dHVyZShnbCwgXCJyZXNvdXJjZXMvNC5wbmdcIiksXHJcbiAgICA1OiBjcmVhdGVUZXh0dXJlKGdsLCBcInJlc291cmNlcy81LnBuZ1wiKSxcclxuICAgIDY6IGNyZWF0ZVRleHR1cmUoZ2wsIFwicmVzb3VyY2VzLzYucG5nXCIpLFxyXG4gICAgNzogY3JlYXRlVGV4dHVyZShnbCwgXCJyZXNvdXJjZXMvNy5wbmdcIiksXHJcbiAgICA4OiBjcmVhdGVUZXh0dXJlKGdsLCBcInJlc291cmNlcy84LnBuZ1wiKSxcclxuICAgIDk6IGNyZWF0ZVRleHR1cmUoZ2wsIFwicmVzb3VyY2VzLzkucG5nXCIpLFxyXG4gICAgMTA6IGNyZWF0ZVRleHR1cmUoZ2wsIFwicmVzb3VyY2VzLzEwLnBuZ1wiKSxcclxuICAgIDExOiBjcmVhdGVUZXh0dXJlKGdsLCBcInJlc291cmNlcy8xMS5wbmdcIiksXHJcbiAgICAxMjogY3JlYXRlVGV4dHVyZShnbCwgXCJyZXNvdXJjZXMvMTIucG5nXCIpLFxyXG4gICAgMTM6IGNyZWF0ZVRleHR1cmUoZ2wsIFwicmVzb3VyY2VzLzEzLnBuZ1wiKSxcclxuICAgIDE0OiBjcmVhdGVUZXh0dXJlKGdsLCBcInJlc291cmNlcy8xNC5wbmdcIiksXHJcbiAgICAxNTogY3JlYXRlVGV4dHVyZShnbCwgXCJyZXNvdXJjZXMvMTUucG5nXCIpLFxyXG59O1xyXG4gIC8vIHZhciB0ZXh0dXJlMCA9IGNyZWF0ZVRleHR1cmUoZ2wsJ3Jlc291cmNlcy90ZXN0MS5wbmcnKTtcclxuICAvLyB2YXIgdGV4dHVyZTEgPSBjcmVhdGVUZXh0dXJlKGdsLCdyZXNvdXJjZXMvdGVzdDMucG5nJyk7XHJcbiAgdmFyIHRleHR1cmUwID0gdGV4dHVyZXNbMV07XHJcbiAgdmFyIHRleHR1cmUxID0gY3JlYXRlVGV4dHVyZShnbCwncmVzb3VyY2VzL3Rlc3QzLnBuZycpO1xyXG5cclxuICBiaW5kUmFkaW9Hcm91cChcInRleHR1cmUwXCIsICh2YWx1ZSkgPT4ge1xyXG4gICAgdGV4dHVyZTAgPSB0ZXh0dXJlc1t2YWx1ZV07XHJcbiAgfSk7XHJcblxyXG4gIGJpbmRSYWRpb0dyb3VwKFwidGV4dHVyZTFcIiwgKHZhbHVlKSA9PiB7XHJcbiAgICB0ZXh0dXJlMSA9IHRleHR1cmVzW3ZhbHVlXTtcclxuICB9KTtcclxuXHJcbiAgLyoqKioqKioqKioqKioqKioqKlxyXG4gICAqIFJFTkRFUiBBIEZSQU1FICpcclxuICAgKioqKioqKioqKioqKioqKioqKi9cclxuICBjb25zdCBmcmFtZSA9IGZ1bmN0aW9uKCkge1xyXG4gICAgY29uc3QgdGhpc0ZyYW1lVGltZSA9IHBlcmZvcm1hbmNlLm5vdygpO1xyXG4gICAgY29uc3QgZHQgPSAodGhpc0ZyYW1lVGltZSAtIGxhc3RGcmFtZVRpbWUpIC8gMTAwMDtcclxuICAgIGxhc3RGcmFtZVRpbWUgPSB0aGlzRnJhbWVUaW1lO1xyXG4gICAgY2FudmFzLndpZHRoID0gY2FudmFzLmNsaWVudFdpZHRoO1xyXG4gICAgY2FudmFzLmhlaWdodCA9IGNhbnZhcy5jbGllbnRIZWlnaHQ7XHJcblxyXG5cclxuXHJcbiAgICBnbC5jbGVhckNvbG9yKDAuMDgsMC4wOCwwLjA4LCAxLjApO1xyXG4gICAgZ2wuY2xlYXIoZ2wuQ09MT1JfQlVGRkVSX0JJVCB8IGdsLkRFUFRIX0JVRkZFUl9CSVQpO1xyXG4gICAgZ2wudmlld3BvcnQoMCwwLGNhbnZhcy53aWR0aCxjYW52YXMuaGVpZ2h0KTtcclxuICAgIFxyXG4gICAgZ2wudXNlUHJvZ3JhbShQb3J0Zm9saW9Qcm9ncmFtKTtcclxuXHJcbiAgICBnbC51bmlmb3JtMmYoY2FudmFzU2l6ZVVuaWZvcm0sIGNhbnZhcy53aWR0aCwgY2FudmFzLmhlaWdodCk7XHJcbiAgICBnbC51bmlmb3JtMWYoc2hhcGVTaXplVW5pZm9ybSwzMDcyKTtcclxuICAgIGdsLnVuaWZvcm0yZihzaGFwZUxvY2F0aW9uVW5pZm9ybSxjYW52YXMud2lkdGgvMixjYW52YXMuaGVpZ2h0LzIpO1xyXG5cclxuICAgIGdsLmFjdGl2ZVRleHR1cmUoZ2wuVEVYVFVSRTApO1xyXG4gICAgZ2wuYmluZFRleHR1cmUoZ2wuVEVYVFVSRV8yRCwgdGV4dHVyZTApO1xyXG5cclxuICAgIGdsLmFjdGl2ZVRleHR1cmUoZ2wuVEVYVFVSRTEpO1xyXG4gICAgZ2wuYmluZFRleHR1cmUoZ2wuVEVYVFVSRV8yRCwgdGV4dHVyZTEpO1xyXG5cclxuICAgIGdsLnVuaWZvcm0xaSh1X3RleHR1cmUwTG9jYXRpb25Vbmlmb3JtLDApO1xyXG4gICAgZ2wudW5pZm9ybTFpKHVfdGV4dHVyZTFMb2NhdGlvblVuaWZvcm0sMSk7XHJcblxyXG4gICAgZ2wudW5pZm9ybTFmKHVfYWxwaGFMb2NhdGlvblVuaWZvcm0sMCk7XHJcblxyXG4gICAgZ2wudW5pZm9ybTFmKHVfdGltZVVuaWZvcm0sIHBlcmZvcm1hbmNlLm5vdygpICogMC4wMDkpO1xyXG5cclxuICAgIGdsLnVuaWZvcm0yZih1X3Njcm9sbERpckxvY2F0aW9uVW5pZm9ybSwgLTEsMSk7XHJcbiAgICBnbC51bmlmb3JtMWYodV9zY3JvbGxTcGVlZExvY2F0aW9uVW5pZm9ybSwwLjAxKTtcclxuXHJcblxyXG4gICAgXHJcbiAgICBnbC51bmlmb3JtMWYoZnJlcVhMb2NhdGlvblVuaWZvcm0sMjUpO1xyXG4gICAgZ2wudW5pZm9ybTFmKHNwZWVkWFVuaWZvcm0sMC4xKTtcclxuXHJcbiAgICBnbC51bmlmb3JtMWYoYW1wWUxvY2F0aW9uVW5pZm9ybSwwLjA1KTtcclxuICAgIGdsLnVuaWZvcm0xZihmcmVxWUxvY2F0aW9uVW5pZm9ybSwyNSk7XHJcbiAgICBnbC51bmlmb3JtMWYoc3BlZWRZVW5pZm9ybSwwLjEpO1xyXG5cclxuICAgIGdsLmJpbmRWZXJ0ZXhBcnJheSh0ZXhjb29yZHNWYW8pO1xyXG4gICAgZ2wuZHJhd0FycmF5cyhnbC5UUklBTkdMRVMsMCw2KTtcclxuXHJcbiAgICBcclxuXHJcblxyXG5cclxuIFxyXG4gICAgcmVxdWVzdEFuaW1hdGlvbkZyYW1lKGZyYW1lKTtcclxuICAgIH07XHJcbiAgcmVxdWVzdEFuaW1hdGlvbkZyYW1lKGZyYW1lKTtcclxufVxyXG5cclxudHJ5IHtcclxuICBcclxuICBtb3ZlbWVudEFuZENvbG9yKCk7XHJcbn0gY2F0Y2ggKGUpIHtcclxuICBzaG93RXJyb3IoYFVuY2F1Z2h0IEphdmFTY3JpcHQgZXhjZXB0aW9uOiAke2V9YCk7XHJcbn0iXSwibmFtZXMiOltdLCJzb3VyY2VSb290IjoiIn0=