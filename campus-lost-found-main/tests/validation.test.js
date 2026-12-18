import { describe, it, expect } from 'vitest';
import { validateReportInput } from '../lib/validation.js';

const validData = {
  item_name: 'Black Hydroflask',
  description: 'Left near the library second floor study table.',
  category: 'Accessories',
  location: 'Main Library',
  date_lost_or_found: '2026-12-18',
  report_type: 'Lost',
};

describe('validateReportInput', () => {
  it('accepts valid report input and trims whitespace', () => {
    const result = validateReportInput({
      ...validData,
      item_name: '  Black Hydroflask  ',
      location: '  Main Library  ',
    });

    expect(result.valid).toBe(true);
    expect(result.errors).toEqual([]);
    expect(result.cleaned.item_name).toBe('Black Hydroflask');
    expect(result.cleaned.location).toBe('Main Library');
  });

  it('rejects empty/missing required fields', () => {
    const result = validateReportInput({});

    expect(result.valid).toBe(false);
    expect(result.errors.length).toBeGreaterThan(0);
  });

  it('handles a missing body (no arguments) without throwing', () => {
    const result = validateReportInput();

    expect(result.valid).toBe(false);
    expect(result.errors.length).toBeGreaterThan(0);
  });

  it.each([
    ['empty string (below minimum)', '', false],
    ['spaces only (below minimum)', '     ', false],
    ['1 character (exact minimum)', 'a', true],
    ['150 characters (exact maximum)', 'a'.repeat(150), true],
    ['151 characters (above maximum)', 'a'.repeat(151), false],
  ])('item_name boundary: %s -> valid: %s', (_label, itemName, expected) => {
    const result = validateReportInput({
      ...validData,
      item_name: itemName,
    });

    expect(result.valid).toBe(expected);
  });

  it('rejects location longer than 150 characters', () => {
    const result = validateReportInput({
      ...validData,
      location: 'b'.repeat(151),
    });

    expect(result.valid).toBe(false);
    expect(result.errors).toContain('Location must not exceed 150 characters.');
  });

  it('accepts location at exact maximum of 150 characters', () => {
    const result = validateReportInput({
      ...validData,
      location: 'b'.repeat(150),
    });

    expect(result.valid).toBe(true);
  });

  it('rejects invalid category', () => {
    const result = validateReportInput({
      ...validData,
      category: 'Food',
    });

    expect(result.valid).toBe(false);
    expect(result.errors).toContain('Please select a valid category.');
  });

  it('rejects invalid report_type', () => {
    const result = validateReportInput({
      ...validData,
      report_type: 'Stolen',
    });

    expect(result.valid).toBe(false);
    expect(result.errors).toContain('Please select a valid report type (Lost or Found).');
  });

  it('rejects invalid date format', () => {
    const result = validateReportInput({
      ...validData,
      date_lost_or_found: '12-18-2026',
    });

    expect(result.valid).toBe(false);
    expect(result.errors).toContain('Please provide a valid date.');
  });
});