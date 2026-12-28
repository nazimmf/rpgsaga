import { Hero } from './Hero';

export class Peasant extends Hero {
  constructor(name: string, health: number, strength: number) {
    super(name, health, strength, 'Крестьянин');
  }

  canUseAbility(): boolean {
    return false;
  }

  normalAttack(target: Hero, logger: any): void {
    throw new Error('Крестьянин ' + this.name + ' не умеет сражаться');
  }

  useAbility(target: Hero, logger: any): void {
    throw new Error('Крестьянин ' + this.name + ' не умеет сражаться');
  }
}