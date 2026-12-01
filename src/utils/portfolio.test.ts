import test from 'node:test';
import assert from 'node:assert/strict';
import { PROJECTS, SKILLS } from '../data/resumeData';
import {
  buildMailtoHref,
  filterProjects,
  filterSkills,
  validateContactForm,
} from './portfolio';

test('filterSkills returns all skills for "all" category and empty query', () => {
  const result = filterSkills(SKILLS, 'all', '');
  assert.equal(result.length, SKILLS.length);
});

test('filterSkills filters strictly by category', () => {
  const databases = filterSkills(SKILLS, 'databases', '');
  assert.deepEqual(
    databases.map((item) => item.name),
    ['MongoDB', 'SQL']
  );

  const languages = filterSkills(SKILLS, 'languages', '');
  assert.deepEqual(
    languages.map((item) => item.name),
    ['JavaScript', 'Python']
  );
});

test('filterSkills supports case-insensitive search across name and usage', () => {
  const byProject = filterSkills(SKILLS, 'all', 'drivesphere');
  assert.equal(byProject.length, 5);

  const byCombined = filterSkills(SKILLS, 'frameworks', 'express');
  assert.deepEqual(
    byCombined.map((item) => item.name),
    ['Express.js']
  );
});

test('filterProjects filters by project capability', () => {
  assert.equal(filterProjects(PROJECTS, 'all').length, 2);

  const restOnly = filterProjects(PROJECTS, 'rest-api');
  assert.deepEqual(
    restOnly.map((item) => item.id),
    ['drivesphere']
  );

  const realtimeOnly = filterProjects(PROJECTS, 'realtime');
  assert.deepEqual(
    realtimeOnly.map((item) => item.id),
    ['chat-space']
  );
});

test('validateContactForm rejects empty or invalid inputs with explicit errors', () => {
  const emptyResult = validateContactForm({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  assert.equal(emptyResult.isValid, false);
  assert.ok(emptyResult.errors.name);
  assert.ok(emptyResult.errors.email);
  assert.ok(emptyResult.errors.subject);
  assert.ok(emptyResult.errors.message);

  const invalidEmailResult = validateContactForm({
    name: 'Aarav',
    email: 'not-an-email',
    subject: 'Internship',
    message: 'Short',
  });
  assert.equal(invalidEmailResult.isValid, false);
  assert.equal(invalidEmailResult.errors.name, undefined);
  assert.ok(invalidEmailResult.errors.email);
  assert.ok(invalidEmailResult.errors.message);
});

test('validateContactForm accepts valid contact details and builds mailto link', () => {
  const payload = {
    name: 'Priya Shah',
    email: 'priya@example.com',
    subject: 'Full-Stack Internship Opportunity',
    message: 'Hi Manan, we reviewed DriveSphere and would love to connect.',
  };

  const validation = validateContactForm(payload);
  assert.equal(validation.isValid, true);
  assert.deepEqual(validation.errors, {});

  const href = buildMailtoHref('mananmendapara13@gmail.com', payload);
  assert.ok(href.startsWith('mailto:mananmendapara13@gmail.com?subject='));
  assert.ok(href.includes('Full-Stack%20Internship%20Opportunity'));
  assert.ok(href.includes('Priya%20Shah'));
});
