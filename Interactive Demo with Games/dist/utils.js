"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.showError = showError;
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
//# sourceMappingURL=utils.js.map