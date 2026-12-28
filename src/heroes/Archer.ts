import { Hero } from './Hero';

export class Archer extends Hero {
  constructor(name: string, health: number, strength: number) {
    super(name, health, strength, 'Лучник');
    this.maxIceUses = 2;
  }

  useAbility(target: Hero, logger: any): void {
    if (!this.fireUsed) {
      this.fireUsed = true;
      target.burning = true;
      logger.info(
        '(' + this.type + ') ' + this.name +
        ' использует (Огненные стрелы) на (' +
        target.type + ') ' + target.name
      );
    } else if (this.iceUsedCount < this.maxIceUses) {
      this.iceUsedCount = this.iceUsedCount + 1;
      target.iceTurns = 3;
      target.iceDamage = target.iceDamage + 3;
      logger.info(
        '(' + this.type + ') ' + this.name +
        ' использует (Ледяные стрелы) на (' +
        target.type + ') ' + target.name
      );
    } else {
      this.normalAttack(target, logger);
    }
  }
}