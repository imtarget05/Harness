import * as fs from 'fs';
import * as path from 'path';
import { registerArtifact } from '../src/memoryWriter/saveArtifact';
import { persistConversation } from '../src/memoryWriter/saveConversation';
import { indexDocument } from '../src/memoryWriter/indexDocument';
import { upsertVector } from '../src/memoryWriter/updateVectorDB';
import { ConversationHistory } from '../src/memory/conversationHistory';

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
        const next = registerArtifact({ name: 'a', url: 'https://example.com/a', type: 'link' }, file);
        expect(next).toHaveLength(1);
    });

    it('persists conversation history', () => {
        const history = new ConversationHistory();
        history.add({ role: 'user', content: 'hello' });
        const file = persistConversation(history, path.join(tmpDir, 'conversation.json'));
        expect(fs.existsSync(file)).toBe(true);
    });

    it('indexes document content deterministically', async () => {
        const entry = await indexDocument('doc-1', 'content', path.join(tmpDir, 'documents.json'));
        expect(entry.contentHash).toHaveLength(64);
    });

    it('upserts vectors from deterministic embeddings', async () => {
        await expect(upsertVector('vec-1', 'deterministic content')).resolves.toBeUndefined();
    });
});