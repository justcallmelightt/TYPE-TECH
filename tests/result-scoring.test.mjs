import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { runInNewContext } from 'node:vm';

const script = readFileSync(new URL('../script.js', import.meta.url), 'utf8');
const scoringSource = script.split('const app = document.querySelector')[0];
const { TYPES, QUESTIONS, SCORE_PROFILES, calculateResult } = runInNewContext(
  `${scoringSource}\n({ TYPES, QUESTIONS, SCORE_PROFILES, calculateResult })`,
);

test('all answers point to two distinct, existing types', () => {
  assert.equal(QUESTIONS.length, 8);
  for (const question of QUESTIONS) {
    assert.equal(question.answers.length, 5);
    for (const [, primary, related] of question.answers) {
      assert.ok(TYPES[primary]);
      assert.ok(TYPES[related]);
      assert.notEqual(primary, related);
    }
  }
});

test('all possible answer sets yield a supported result with a balanced spread', () => {
  const ids = Object.keys(TYPES);
  const counts = Object.fromEntries(ids.map(id => [id, 0]));
  let ties = 0;
  const total = QUESTIONS.reduce((total, question) => total * question.answers.length, 1);

  for (let combination = 0; combination < total; combination += 1) {
    let value = combination;
    const answers = QUESTIONS.map(question => {
      const answer = value % question.answers.length;
      value = Math.floor(value / question.answers.length);
      return answer;
    });
    const result = calculateResult(answers);
    counts[result] += 1;
    assert.ok(answers.some((answer, index) => QUESTIONS[index].answers[answer][1] === result));

    const fits = ids.map(id => {
      const score = answers.reduce((sum, answer, index) => {
        const [, primary, related] = QUESTIONS[index].answers[answer];
        return sum + QUESTIONS[index].weight * (3 * Number(primary === id) + Number(related === id));
      }, 0);
      return (score - SCORE_PROFILES[id].expected) / SCORE_PROFILES[id].spread;
    }).sort((a, b) => b - a);
    if (Math.abs(fits[0] - fits[1]) < 1e-9) ties += 1;
  }

  assert.ok(ties / total < 0.01, `Too many tied combinations: ${ties}`);
  for (const [id, count] of Object.entries(counts)) {
    assert.ok(Math.abs(count / total - 1 / ids.length) <= 0.01, `${id}: ${count} / ${total}`);
  }
});
