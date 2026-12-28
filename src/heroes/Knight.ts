import { Hero } from './Hero';

export class Knight extends Hero {
  constructor(name: string, health: number, strength: number) {
    super(name, health, strength, 'Рыцарь');
  }

  useAbility(target: Hero, logger: any): void {
    const damage = Math.round(this.strength * 1.3);
    const real = target.takeDamage(damage);
    logger.info(
      '(' + this.type + ') ' + this.name +
      ' использует (Удар возмездия) и наносит урон ' + real +
      ' противнику (' + target.type + ') ' + target.name
    );
  }
}