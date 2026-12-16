#!/usr/bin/env node
/**
 * Pre-compute embeddings for all knowledge base chunks.
 * 
 * Usage:
 *   OPENROUTER_API_KEY=sk-... node scripts/embed.mjs
 * 
 * This generates src/embeddings.json which is bundled into the worker.
 * The embeddings are computed using a small, fast model via OpenRouter.
 */

import { readFileSync, writeFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import { EMBED_MODELS, PASSAGE_PREFIX, EMBED_FORMAT } from '../src/embed-model.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const API_KEY = process.env.OPENROUTER_API_KEY;
if (!API_KEY) {
    console.error('ERROR: Set OPENROUTER_API_KEY environment variable');
    process.exit(1);
}

// Dynamically import the knowledge base
// We need to extract the array from the JS module
const kbPath = join(__dirname, '..', 'src', 'knowledge-base.js');
const kbContent = readFileSync(kbPath, 'utf-8');

// Parse chunks from the JS file using a simple regex approach
// Extract the content fields
const chunkRegex = /\{\s*id:\s*"([^"]+)"[\s\S]*?content:\s*`([^`]+)`\s*\}/g;
const chunks = [];
let match;
while ((match = chunkRegex.exec(kbContent)) !== null) {
    chunks.push({ id: match[1], content: match[2].trim() });
}

console.log(`Found ${chunks.length} chunks to embed`);

// Embedding models (free first, paid fallback): see src/embed-model.js.
const EMBED_URL = 'https://openrouter.ai/api/v1/embeddings';

// The free endpoint sometimes hangs, so each batch gets a short timeout and a few retries.
const BATCH_TIMEOUT_MS = 20000;
// Attempts per model; after the free model's attempts, the paid fallback gets its own.
const BATCH_ATTEMPTS = 3;

// Returns { model, vectors }. Tries each model in order, a few times each.
async function getEmbeddings(texts) {
    let lastError;
    for (const model of EMBED_MODELS) {
        for (let attempt = 1; attempt <= BATCH_ATTEMPTS; attempt++) {
            try {
                return { model, vectors: await getEmbeddingsOnce(texts, model) };
            } catch (err) {
                lastError = err;
                console.warn(`  ${model} attempt ${attempt}/${BATCH_ATTEMPTS} failed: ${err.message}`);
                // A missing model won't come back on retry; move to the fallback.
                if (/ 404:/.test(err.message)) break;
                await new Promise(r => setTimeout(r, 2000 * attempt));
            }
        }
    }
    throw lastError;
}

async function getEmbeddingsOnce(texts, model) {
    const response = await fetch(EMBED_URL, {
        method: 'POST',
        signal: AbortSignal.timeout(BATCH_TIMEOUT_MS),
        headers: {
            'Authorization': `Bearer ${API_KEY}`,
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            model,
            input: texts,
        }),
    });

    if (!response.ok) {
        const err = await response.text();
        throw new Error(`Embedding API error ${response.status}: ${err}`);
    }

    const data = await response.json();
    if (!Array.isArray(data.data) || data.data.length !== texts.length) {
        throw new Error(`Embedding API returned ${data.data?.length ?? 0} vectors for ${texts.length} inputs`);
    }
    return data.data.map(d => d.embedding);
}

async function main() {
    console.log(`Models, in order: ${EMBED_MODELS.join(', ')}`);

    // Embed in batches of 10
    const batchSize = 10;
    const allEmbeddings = [];

    for (let i = 0; i < chunks.length; i += batchSize) {
        const batch = chunks.slice(i, i + batchSize);
        const texts = batch.map(c => PASSAGE_PREFIX + c.content);
        console.log(`Embedding batch ${Math.floor(i / batchSize) + 1}/${Math.ceil(chunks.length / batchSize)}...`);

        const { model, vectors: embeddings } = await getEmbeddings(texts);

        for (let j = 0; j < batch.length; j++) {
            allEmbeddings.push({
                id: batch[j].id,
                content: batch[j].content,
                model,
                format: EMBED_FORMAT,
                embedding: embeddings[j],
            });
        }
    }

    const outputPath = join(__dirname, '..', 'src', 'embeddings.json');
    writeFileSync(outputPath, JSON.stringify(allEmbeddings, null, 2));
    console.log(`\nWrote ${allEmbeddings.length} embeddings to ${outputPath}`);
    console.log(`Embedding dimensions: ${allEmbeddings[0].embedding.length}`);
}

main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});
