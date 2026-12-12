import test from 'node:test';
import assert from 'node:assert/strict';
import { servicePages, aiAccessPackages } from '../lib/service-pages.ts';
import { homepageServiceRoutes } from '../lib/service-routes.ts';
import { team } from '../lib/team.ts';
import { serviceNames } from '../lib/service-names.ts';

test('service navigation and related pages resolve to published service slugs', () => {
  const slugs = new Set(servicePages.map(service => service.slug));
  assert.equal(slugs.size, servicePages.length, 'duplicate service route');
  for (const slug of Object.values(homepageServiceRoutes)) assert.ok(slugs.has(slug), slug);
  for (const service of servicePages) for (const slug of service.related) assert.ok(slugs.has(slug) && slug !== service.slug, slug);
});
test('access packages retain the current rupee prices and billing durations', () => {
  assert.deepEqual(aiAccessPackages.map(({name,price,months,duration})=>({name,price,months,duration})), [
    {name:'ChatGPT',price:1000,months:1,duration:'1 month'},
    {name:'Gemini',price:1000,months:3,duration:'3 months'},
  ]);
});
test('all service page contact links can be recognized by the inquiry form', () => {
  assert.deepEqual([...serviceNames].sort(), servicePages.map(service=>service.title).sort());
});
test('team mail links belong to the correct leaders', () => {
  assert.deepEqual(team.map(({name,email})=>[name,email]), [['M Qasim Hassan','qasim@tieropdigital.com'],['M Daniyal Ameen','daniyal@tieropdigital.com'],['Mehar Mudassir Riaz','mudassir@tieropdigital.com']]);
});
