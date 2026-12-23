import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { GameReviewsDatabase, VISITOR_LIMIT } from '../lib/game-reviews-database.ts';

const review = (id, visitorHash = 'a') => ({ id, visitorHash, game: 'SAYA', rating: 4, message: 'Bohat achi game', name: '' });

test('Game reviews survive a restart, ignore repeats and can be deleted', () => {
  const directory = mkdtempSync(join(tmpdir(), 'tierop-reviews-'));
  const filename = join(directory, 'private', 'reviews.sqlite');
  let database = new GameReviewsDatabase(filename);
  try {
    assert.equal(database.add(review('1'), 1000), 'saved');
    assert.equal(database.add(review('1'), 1000), 'duplicate');
    assert.equal(database.wroteBy('1', 'a'), true);
    assert.equal(database.wroteBy('1', 'b'), false);
    database.setEmailResult('1', 'needs activation');
    assert.equal(database.get('1').emailNote, 'needs activation');
    database.setEmailResult('1', '');
    database.close();
    database = new GameReviewsDatabase(filename);
    assert.deepEqual(database.list(), [{ id: '1', game: 'SAYA', rating: 4, message: 'Bohat achi game', name: '', createdAt: 1000, emailed: true, emailNote: '' }]);
    assert.equal(database.remove('1'), true);
    assert.equal(database.list().length, 0);
  } finally { database.close(); rmSync(directory, { recursive: true, force: true }); }
});

test('One visitor cannot flood the game reviews', () => {
  const database = new GameReviewsDatabase(':memory:');
  for (let i = 0; i < VISITOR_LIMIT; i++) assert.equal(database.add(review(String(i)), 1000), 'saved');
  assert.equal(database.add(review('extra'), 1000), 'limited');
  assert.equal(database.add(review('other', 'b'), 1000), 'saved');
  assert.equal(database.add(review('later'), 5000), 'saved');
  database.close();
});
