// The chatbot Worker offline: OpenRouter is a stub, so this checks which notes reach
// the model, not what it answers. The embedding call fails on purpose, which leaves the
// keyword ranking (the half of the retrieval that can be checked without a key).
import test from 'node:test';
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import { registerHooks } from 'node:module';

// Wrangler bundles the plain JSON import; Node only takes one with an attribute.
// The notes come from knowledge-base.js: their vectors are only rebuilt after a merge.
const { KNOWLEDGE_CHUNKS } = await import('../api/src/knowledge-base.js');
registerHooks({
  load: (url, ctx, next) =>
    url.endsWith('.json')
      ? { format: 'module', source: 'export default ' + (url.endsWith('/embeddings.json') ? JSON.stringify(KNOWLEDGE_CHUNKS) : readFileSync(new URL(url), 'utf8')), shortCircuit: true }
      : next(url, ctx),
});
const { default: worker } = await import('../api/src/worker.js');

async function ask(question, history = [], origin = 'https://amteodoro.github.io') {
  let sent;
  const real = globalThis.fetch;
  globalThis.fetch = async (url, init) => {
    if (String(url).endsWith('/embeddings')) return new Response('{}', { status: 503 });
    sent = JSON.parse(init.body);
    return Response.json({ choices: [{ message: { content: 'ok' } }], model: 'stub' });
  };
  const error = console.error;
  console.error = () => {};
  try {
    const res = await worker.fetch(
      new Request('https://api.test/api/chat', { method: 'POST', headers: { Origin: origin }, body: JSON.stringify({ question, history }) }),
      { OPENROUTER_API_KEY: 'test' }, {});
    return { status: res.status, headers: res.headers, sent, ids: ((await res.json()).sources || []).map((s) => s.id) };
  } finally {
    globalThis.fetch = real;
    console.error = error;
  }
}
const turn = (q, a = 'An answer.') => [{ role: 'user', content: q }, { role: 'assistant', content: a }];

test('a follow-up is searched together with what it points back to', async () => {
  assert.ok((await ask('What stack does it use?', turn('Tell me about Nomly'))).ids.includes('project-nomly'));
  assert.ok((await ask('Tell me more about that', turn('What is Shinkachi?'))).ids.includes('project-shinkachi'));
  // two steps back
  const chain = [...turn('What is Shinkachi?'), ...turn('What stack does it use?')];
  assert.ok((await ask('And how was it tested?', chain)).ids.includes('project-shinkachi'));
});

test('a new question is searched on its own', async () => {
  const alone = await ask('What are his hobbies?');
  assert.deepEqual((await ask('What are his hobbies?', turn('Tell me about Nomly'))).ids, alone.ids);
});

test('the model still gets the question as it was asked', async () => {
  const { sent } = await ask('What stack does it use?', turn('Tell me about Nomly'));
  assert.equal(sent.messages.at(-1).content, 'What stack does it use?');
  assert.equal(sent.messages.length, 4);
});

test('the prompt never calls the notes "context", because the model repeats it to visitors', async () => {
  const [system] = (await ask('What is Shinkachi?')).sent.messages;
  const rules = system.content.split("\nAFONSO'S NOTES:\n")[0];
  assert.notEqual(rules, system.content, 'the notes follow the rules');
  assert.doesNotMatch(rules, /context/i);
});

test('short and accented words find their notes', async () => {
  assert.equal((await ask('Where is the CV?')).ids[0], 'cv-pointer');
  assert.deepEqual((await ask('Instituto Superior Tecnico')).ids, (await ask('Instituto Superior Técnico')).ids);
});

test('only this site and localhost may read answers from a browser', async () => {
  const allowed = async (o) => (await ask('PhD?', [], o)).headers.get('Access-Control-Allow-Origin') === o;
  assert.ok(await allowed('https://amteodoro.github.io'));
  assert.ok(await allowed('http://localhost:5173'));
  assert.ok(!(await allowed('http://localhost.example.com')));
});

test('everyday words find the notes that use other words', async () => {
  const find = {
    'edu-phd': ['Where did he study?', 'What is his education?', 'Onde estudou?'],
    'identity-languages': ['Does he speak English?', 'What is his nationality?', 'Does he need a visa?', 'Does he need a work permit?', 'Is he an EU citizen?', 'Que línguas fala?'],
    'skills-languages': ['Which programming languages does he use?'],
    'edu-msc': ["Does he have a master's?"],
    'award-ibm': ['Any awards?', 'What prizes has he won?'],
    'hobbies-coding': ['Any hobby?'],
    'pub-overview': ['publications'],
    availability: ['Is he available?', 'When can he start?', 'Would he relocate?', 'What salary does he want?'],
    'engagement-logistics': ['What is his rate?', 'How much does he charge?'],
    'cv-pointer': ['Can I see his resume?'],
    'leadership-and-scope': ['Has he managed people?', 'Has he led teams?'],
    'consulting-engagements': ['freelance'],
    'employment-stance': ['Is he interested in a full-time job?'],
    'cofounder-stance': ['Would he join a startup?'],
    'project-shinkachi': ['What has he built?'],
    'project-fire': ['wildfires'],
    'exp-inesc': ['internships'],
    'exp-nimble': ['current job'],
  };
  for (const [id, questions] of Object.entries(find)) {
    for (const q of questions) assert.ok((await ask(q)).ids.includes(id), `${q} should find ${id}`);
  }
});
