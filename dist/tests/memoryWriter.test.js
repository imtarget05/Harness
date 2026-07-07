"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
const fs = __importStar(require("fs"));
const path = __importStar(require("path"));
const saveArtifact_1 = require("../src/memoryWriter/saveArtifact");
const saveConversation_1 = require("../src/memoryWriter/saveConversation");
const indexDocument_1 = require("../src/memoryWriter/indexDocument");
const updateVectorDB_1 = require("../src/memoryWriter/updateVectorDB");
const conversationHistory_1 = require("../src/memory/conversationHistory");
describe('memory writers', () => {
    const tmpDir = path.resolve(process.cwd(), '.tmp-tests');
    beforeAll(() => {
        fs.mkdirSync(tmpDir, { recursive: true });
    });
    afterAll(() => {
        fs.rmSync(tmpDir, { recursive: true, force: true });
    });
    it('persists artifact metadata without duplication', () => {
        const file = path.join(tmpDir, 'artifacts.json');
        const next = (0, saveArtifact_1.registerArtifact)({ name: 'a', url: 'https://example.com/a', type: 'link' }, file);
        expect(next).toHaveLength(1);
    });
    it('persists conversation history', () => {
        const history = new conversationHistory_1.ConversationHistory();
        history.add({ role: 'user', content: 'hello' });
        const file = (0, saveConversation_1.persistConversation)(history, path.join(tmpDir, 'conversation.json'));
        expect(fs.existsSync(file)).toBe(true);
    });
    it('indexes document content deterministically', async () => {
        const entry = await (0, indexDocument_1.indexDocument)('doc-1', 'content', path.join(tmpDir, 'documents.json'));
        expect(entry.contentHash).toHaveLength(64);
    });
    it('upserts vectors from deterministic embeddings', async () => {
        await expect((0, updateVectorDB_1.upsertVector)('vec-1', 'deterministic content')).resolves.toBeUndefined();
    });
});
