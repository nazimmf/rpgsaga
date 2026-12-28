import { Hero } from './Hero';

export class Wizard extends Hero {
  constructor(name: string, health: number, strength: number) {
    super(name, health, strength, 'Маг');
  }

  useAbility(target: Hero, logger: any): void {
    target.stunned = true;
    logger.info(
      '(' + this.type + ') ' + this.name +
      ' использует (Заворожение) на (' +
      target.type + ') ' + target.name
    );
  }
}