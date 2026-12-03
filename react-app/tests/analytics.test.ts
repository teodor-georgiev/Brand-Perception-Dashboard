import test from 'node:test';import assert from 'node:assert/strict';import {pearson,returns,change,csvText} from '../src/lib/analytics.ts';
test('pairwise missingness and perfect correlation',()=>{const p=pearson([1,null,3,4],[2,9,6,8]);assert.equal(p.n,3);assert.equal(p.r,1)});
test('negative and constant correlations',()=>{assert.equal(pearson([1,2,3],[3,2,1]).r,-1);assert.equal(pearson([1,1],[2,3]).r,null)});
test('returns do not interpolate',()=>{assert.deepEqual(returns([100,110,null,120]).map(v=>v===null?null:Math.round(v)),[null,10,null,null]);assert.equal(Math.round(change([100,null,120])!),20);assert.equal(change([100]),null)});
test('CSV missing and quoted fields',()=>assert.equal(csvText([['a"b',null]]),'"a""b",""'));
