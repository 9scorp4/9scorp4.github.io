import { readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { journalMovedTo, METALOGUE } from './moved';

const JOURNAL = fileURLToPath(new URL('../content/journal/', import.meta.url));

describe('the handover to metalogue', () => {
  it('sends a journal entry to the same slug without its number', () => {
    expect(journalMovedTo('01_lo-que-corrige-el-mapa')).toBe(`${METALOGUE}/cuaderno/lo-que-corrige-el-mapa/`);
    expect(journalMovedTo('lo-que-corrige-el-mapa')).toBe(`${METALOGUE}/cuaderno/lo-que-corrige-el-mapa/`);
  });

  it('gives every entry of the journal a new address of that shape, and no two the same', () => {
    const moved = readdirSync(JOURNAL).map(journalMovedTo);
    for (const address of moved) expect(address).toMatch(/^https:\/\/metalogue\.org\/cuaderno\/[a-z0-9-]+\/$/);
    expect(new Set(moved).size).toBe(moved.length);
  });
});
