"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildContext = buildContext;
const detection_1 = require("./detection");
const entityExtraction_1 = require("./entityExtraction");
const languageDetection_1 = require("./languageDetection");
function buildContext(input) {
    const intent = (0, detection_1.detectIntent)(input);
    const entities = (0, entityExtraction_1.extractEntities)(input);
    const language = (0, languageDetection_1.detectLanguage)(input);
    return {
        intent,
        // extend with additional fields as needed
        // e.g., entities, language could be added to TaskContext definition
    };
}
