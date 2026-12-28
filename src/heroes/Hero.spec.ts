import { Knight } from './Knight';

describe('Hero', () => {
  it('получает урон и уменьшает здоровье', () => {
    const hero = new Knight('Артур', 100, 10);
    const dealt = hero.takeDamage(30);
    expect(dealt).toBe(30);
    expect(hero.health).toBe(70);
  });

  it('не получает отрицательный урон', () => {
    const hero = new Knight('Артур', 100, 10);
    hero.takeDamage(-5);
    expect(hero.health).toBe(100);
  });

  it('умирает при нуле здоровья', () => {
    const hero = new Knight('Артур', 10, 10);
    hero.takeDamage(100);
    expect(hero.isAlive()).toBe(false);
  });
});