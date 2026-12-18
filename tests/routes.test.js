import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import request from 'supertest';
import app from '../app.js';
import db from '../config/db.js';
import { loginAs, csrfFrom } from './helpers/session.js';

afterAll(() => {
  if (db && typeof db.end === 'function') {
    db.end();
  }
});

describe('public routes', () => {
  it('GET /health returns 200 and { status: "ok" }', async () => {
    const res = await request(app).get('/health');
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ status: 'ok' });
  });

  it('GET /nonexistent-page returns 404', async () => {
    const res = await request(app).get('/nonexistent-page');
    expect(res.status).toBe(404);
  });
});

describe('anonymous access', () => {
  it('redirects an anonymous user away from /items to /login', async () => {
    const res = await request(app).get('/items');
    expect([302, 303]).toContain(res.status);
    expect(res.headers.location).toBe('/login');
  });
});

describe('POST /report as user s1', () => {
  let s1;

  beforeAll(async () => {
    s1 = await loginAs('s1@my.cspc.edu.ph');
  });

  it('rejects a POST without a CSRF token with 403', async () => {
    const res = await s1.post('/report').type('form').send({
      item_name: 'No CSRF Item',
      description: 'Should be rejected.',
      category: 'Electronics',
      location: 'Room 101',
      date_lost_or_found: '2026-12-18',
      report_type: 'Lost',
    });

    expect(res.status).toBe(403);
  });

  it('rejects an invalid report with 400 and shows an error message', async () => {
    const _csrf = await csrfFrom(s1, '/report');
    const res = await s1.post('/report').type('form').send({
      _csrf,
      item_name: '',
      description: '',
      category: 'InvalidCategory',
      location: '',
      date_lost_or_found: 'not-a-date',
      report_type: 'Stolen',
    });

    expect(res.status).toBe(400);
    expect(res.text).toContain('Please complete all fields with valid information.');
  });

  it('redirects to /items after a valid report submission', async () => {
    const _csrf = await csrfFrom(s1, '/report');
    const res = await s1.post('/report').type('form').send({
      _csrf,
      item_name: 'Casio Calculator',
      description: 'Silver scientific calculator left in room 302.',
      category: 'Electronics',
      location: 'Room 302',
      date_lost_or_found: '2026-12-18',
      report_type: 'Lost',
    });

    expect([302, 303]).toContain(res.status);
    expect(res.headers.location).toBe('/items');
  });
});

describe('ownership and roles', () => {
  it('user s2 cannot edit item 7, which belongs to s1', async () => {
    const s2 = await loginAs('s2@my.cspc.edu.ph');
    const res = await s2.get('/items/7/edit');
    expect(res.status).toBe(404);
    expect(res.text).not.toContain('Black Hydroflask');
  });

  it('user s1 can open edit page for their own pending item 7', async () => {
    const s1 = await loginAs('s1@my.cspc.edu.ph');
    const res = await s1.get('/items/7/edit');
    expect(res.status).toBe(200);
    expect(res.text).toContain('Black Hydroflask');
  });

  it('a regular user is refused the admin page with 403', async () => {
    const s1 = await loginAs('s1@my.cspc.edu.ph');
    const res = await s1.get('/admin');
    expect(res.status).toBe(403);
    expect(res.text).toContain('Access denied. Admins only.');
  });

  it('an admin can open the admin page', async () => {
    const admin = await loginAs('admin@cspc.edu.ph');
    const res = await admin.get('/admin');
    expect(res.status).toBe(200);
  });
});