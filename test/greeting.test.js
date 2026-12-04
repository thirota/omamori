import assert from 'node:assert/strict';
import test from 'node:test';
import { createGreeting } from '../public/greeting.js';

test('名前から挨拶文を作成する', () => {
  assert.equal(createGreeting('Omamori'), 'Hello Omamori');
});
