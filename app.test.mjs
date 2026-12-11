import test from 'node:test';
import assert from 'node:assert/strict';
import { fitText, packLabels, readLabels } from './app.mjs';

test('A4 layout respects margins, gaps, and page limits', () => {
  const labels = Array.from({ length: 17 }, (_, index) => ['Label ' + (index + 1)]);
  const report = packLabels('a4', { width: 86, height: 36, margin: 12, gap: 5 }, labels);
  assert.deepEqual([report.columns, report.rows, report.capacity], [2, 6, 12]);
  assert.deepEqual(report.pages.map(page => page.length), [12, 5]);
  assert.deepEqual(report.pages[0][1], { x: 103, y: 12, lines: ['Label 2'] });
  assert.deepEqual(report.pages[1][0], { x: 12, y: 12, lines: ['Label 13'] });
});

test('exact dimensions fit and a label wider than the safe area is rejected', () => {
  assert.equal(packLabels('a4', { width: 186, height: 25, margin: 12, gap: 0 }, []).columns, 1);
  assert.throws(() => packLabels('a4', { width: 187, height: 25, margin: 12, gap: 0 }, []), /does not fit/);
});

test('line parser preserves headings and rejects inputs that cannot fit the format', () => {
  assert.deepEqual(readLabels('Clamp | C02\r\n\n Drills | D12 '), [['Clamp', 'C02'], ['Drills', 'D12']]);
  assert.throws(() => readLabels('| secondary only'), /4 lines/);
  assert.equal(fitText('A long title that cannot fit', 8, 4).clipped, true);
  assert.equal(fitText('SHORT', 60, 4).text, 'SHORT');
});

test('skips positions only on the first sheet', () => {
  const geometry = {width:86,height:36,margin:12,gap:5,skip:11};
  const pages = packLabels('a4', geometry, [['A'],['B']]).pages;
  assert.deepEqual(pages, [[{lines:['A'],x:103,y:217}],[{lines:['B'],x:12,y:12}]]);
  assert.throws(() => packLabels('constructor', geometry, []), RangeError);
  assert.throws(() => packLabels('a4', {...geometry,skip:12}, []), RangeError);
});
