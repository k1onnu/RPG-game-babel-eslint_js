import Arm from '../src/js/Arm';

describe('Arm class', () => {
  test('should create arm with correct properties', () => {
    const arm = new Arm();
    expect(arm.name).toBe('Рука');
    expect(arm.attack).toBe(1);
    expect(arm.durability).toBe(Infinity);
    expect(arm.initDurability).toBe(Infinity);
    expect(arm.range).toBe(1);
  });

  test('takeDamage should not affect durability (Infinity)', () => {
    const arm = new Arm();
    arm.takeDamage(100);
    expect(arm.durability).toBe(Infinity);
  });

  test('getDamage should always return full attack', () => {
    const arm = new Arm();
    expect(arm.getDamage()).toBe(1);
  });

  test('isBroken should always return false', () => {
    const arm = new Arm();
    expect(arm.isBroken()).toBe(false);
  });
});