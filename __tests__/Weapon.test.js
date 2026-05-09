import Weapon from '../src/js/Weapon';

describe('Weapon class', () => {
  test('should create weapon with correct properties', () => {
    const weapon = new Weapon('Тестовый меч', 20, 100, 2);
    expect(weapon.name).toBe('Тестовый меч');
    expect(weapon.attack).toBe(20);
    expect(weapon.durability).toBe(100);
    expect(weapon.initDurability).toBe(100);
   expect(weapon.range).toBe(2);
  });

  test('takeDamage should reduce durability', () => {
    const weapon = new Weapon('Тестовый меч', 20, 100, 2);
    weapon.takeDamage(30);
    expect(weapon.durability).toBe(70);
  });

  test('takeDamage should not go below 0', () => {
    const weapon = new Weapon('Тестовый меч', 20, 100, 2);
    weapon.takeDamage(150);
    expect(weapon.durability).toBe(0);
  });

  test('getDamage should return full attack when durability >= 30%', () => {
    const weapon = new Weapon('Тестовый меч', 20, 100, 2);
    weapon.takeDamage(60);
    expect(weapon.durability).toBe(40);
    expect(weapon.getDamage()).toBe(20);
  });

  test('getDamage should return half attack when durability < 30%', () => {
    const weapon = new Weapon('Тестовый меч', 20, 100, 2);
    weapon.takeDamage(75);
    expect(weapon.durability).toBe(25);
    expect(weapon.getDamage()).toBe(10);
  });

  test('getDamage should return 0 when durability is 0', () => {
    const weapon = new Weapon('Тестовый меч', 20, 100, 2);
    weapon.takeDamage(100);
    expect(weapon.durability).toBe(0);
    expect(weapon.getDamage()).toBe(0);
  });

  test('isBroken should return true when durability is 0', () => {
    const weapon = new Weapon('Тестовый меч', 20, 100, 2);
    weapon.takeDamage(100);
    expect(weapon.isBroken()).toBe(true);
  });

  test('isBroken should return false when durability > 0', () => {
    const weapon = new Weapon('Тестовый меч', 20, 100, 2);
    expect(weapon.isBroken()).toBe(false);
  });
});