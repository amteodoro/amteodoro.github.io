// The one place the embedding models are named. The worker (query vectors), the
// embed script (knowledge-base vectors) and the CI check all read this, so the
// two sets of vectors always come from the same model.
//
// Both entries are the same NVIDIA model: the free endpoint first, then the paid
// one ($0.015 per million tokens) as a fallback when the free one is down or
// withdrawn. Their vectors are interchangeable. Swapping in a different model
// makes the check fail until embeddings.json is rebuilt, which CI does on deploy.
export const EMBED_MODELS = [
    'nvidia/nemotron-3.5-embed-1b:free',
    'nvidia/nemotron-3.5-embed-1b',
];
