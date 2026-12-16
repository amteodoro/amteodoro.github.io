// The one place the embedding model is named. The worker (query vectors), the
// embed script (knowledge-base vectors) and the CI check all read it, so the
// two sets of vectors always come from the same model. Changing it makes the
// check fail until embeddings.json is rebuilt, which CI does on the next deploy.
export const EMBED_MODEL = 'nvidia/nemotron-3.5-embed-1b:free';
