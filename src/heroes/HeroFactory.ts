import { Hero } from './Hero';
import { Knight } from './Knight';
import { Archer } from './Archer';
import { Wizard } from './Wizard';

export function createHero(type: string, name: string, health: number, strength: number): Hero {
  if (type === 'knight') {
    return new Knight(name, health, strength);
  }
  if (type === 'archer') {
    return new Archer(name, health, strength);
  }
  if (type === 'wizard') {
    return new Wizard(name, health, strength);
  }
  throw new Error('Неизвестный тип: ' + type);
}