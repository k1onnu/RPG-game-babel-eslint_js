import LongBow from '../src/js/LongBow';

describe('LongBow class', () => {
  test('should create long bow with correct properties', () => {
    const longBow = new LongBow();
    expect(longBow.name).toBe('Длинный лук');
    expect(longBow.attack).toBe(15);
    expect(longBow.durability).toBe(200);
    expect(longBow.initDurability).toBe(200);
    expect(longBow.range).toBe(4);
  });

  test('should inherit from Bow', () => {
    const longBow = new LongBow();
    expect(longBow instanceof LongBow).toBe(true);
  });
});