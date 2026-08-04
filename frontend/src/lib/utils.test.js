import { cn } from './utils';

describe('cn', () => {
  it('joins plain class names', () => {
    expect(cn('a', 'b')).toBe('a b');
  });

  it('ignores falsy values', () => {
    expect(cn('a', false, null, undefined, '', 'b')).toBe('a b');
  });

  it('supports conditional objects and arrays', () => {
    expect(cn(['a', { b: true, c: false }], 'd')).toBe('a b d');
  });

  it('lets the last conflicting tailwind utility win', () => {
    expect(cn('px-2', 'px-4')).toBe('px-4');
    expect(cn('text-white', 'text-black')).toBe('text-black');
  });

  it('keeps utilities from different groups', () => {
    expect(cn('px-2 py-1', 'text-sm')).toBe('px-2 py-1 text-sm');
  });

  it('returns an empty string with no input', () => {
    expect(cn()).toBe('');
  });
});
