"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.attachArtifact = attachArtifact;
function attachArtifact(response, artifact) {
    return `${response}\n\nArtifact: [${artifact.name}](${artifact.url}) (${artifact.type})`;
}
