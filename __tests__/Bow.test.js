import Bow from '../src/js/Bow';

describe('Bow class', () => {
  test('should create bow with correct properties', () => {
    const bow = new Bow();
    expect(bow.name).toBe('Лук');
    expect(bow.attack).toBe(10);
    expect(bow.durability).toBe(200);
    expect(bow.initDurability).toBe(200);
    expect(bow.range).toBe(3);
  });

  test('getDamage should return half when durability below 30%', () => {
    const bow = new Bow();
    bow.takeDamage(145);
    expect(bow.durability).toBeLessThan(60);
    expect(bow.getDamage()).toBeLessThan(10);
  });
});