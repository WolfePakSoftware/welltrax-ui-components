import { readFileSync } from 'fs';
import { join } from 'path';

const ROLES_FILE = join(__dirname, '../roles.ts');

function extractRoleValue(rolesContent: string, roleName: string): string | null {
  const regex = new RegExp(`--${roleName}:\\s*([^;]+);`, 'i');
  const match = rolesContent.match(regex);
  return match ? match[1].trim() : null;
}

describe('UI Roles exact values', () => {
  let rolesContent: string;

  beforeAll(() => {
    rolesContent = readFileSync(ROLES_FILE, 'utf-8');
  });

  describe('Page size picker, as rc-select drew it', () => {
    it.each([
      ['ui-page-size-text', '#666666'],
      ['ui-page-size-border', '#878d93'],
      ['ui-page-size-list-border', '#d9d9d9']
    ])('should have --%s with exact value %s', (role, hex) => {
      expect(extractRoleValue(rolesContent, role)).toBe(hex);
    });
  });

  describe('DnDList background', () => {
    it('should have --ui-dnd-background with exact beta value #eae8e8', () => {
      const value = extractRoleValue(rolesContent, 'ui-dnd-background');
      expect(value).toBe('#eae8e8');
    });
  });

  describe('SearchSelect gradient near-white colors', () => {
    it('should have --ui-gradient-near-white-1 with exact beta value #fbfbfb', () => {
      const value = extractRoleValue(rolesContent, 'ui-gradient-near-white-1');
      expect(value).toBe('#fbfbfb');
    });

    it('should have --ui-gradient-near-white-2 with exact beta value #fefefe', () => {
      const value = extractRoleValue(rolesContent, 'ui-gradient-near-white-2');
      expect(value).toBe('#fefefe');
    });
  });

  describe('Alpha values exact to beta (not rounded)', () => {
    it('should have --ui-overlay-backdrop with alpha 4d (0.3, not 4c)', () => {
      const value = extractRoleValue(rolesContent, 'ui-overlay-backdrop');
      expect(value).toBe('#0000004d');
    });

    it('should have --ui-hover with alpha 4d (0.3, not 4c)', () => {
      const value = extractRoleValue(rolesContent, 'ui-hover');
      expect(value).toBe('#a7b6c24d');
    });

    it('should have --ui-focus-glow with alpha 4d (0.3, not 4c)', () => {
      const value = extractRoleValue(rolesContent, 'ui-focus-glow');
      expect(value).toBe('#137cbd4d');
    });

    it('should have --ui-border with alpha 5c (0.36, not 5b)', () => {
      const value = extractRoleValue(rolesContent, 'ui-border');
      expect(value).toBe('#8e8e8e5c');
    });

    it('should have --ui-skeleton with alpha 1a (0.1, not 19)', () => {
      const value = extractRoleValue(rolesContent, 'ui-skeleton');
      expect(value).toBe('#10161a1a');
    });

    it('should have --ui-text-subtle-transparent with alpha 45 (0.27, not 44)', () => {
      const value = extractRoleValue(rolesContent, 'ui-text-subtle-transparent');
      expect(value).toBe('#313b4345');
    });
  });

  describe('Pagination active role follows theme header', () => {
    it('should have --ui-pagination-active use var(--wt-header, #396faa)', () => {
      const value = extractRoleValue(rolesContent, 'ui-pagination-active');
      expect(value).toBe('var(--wt-header, #396faa)');
    });
  });
});
