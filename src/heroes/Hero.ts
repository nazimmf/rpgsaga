export class Hero {
  name: string;
  health: number;
  strength: number;
  type: string;

  stunned: boolean = false;
  burning: boolean = false;
  iceTurns: number = 0;
  iceDamage: number = 0;

  fireUsed: boolean = false;
  iceUsedCount: number = 0;
  maxIceUses: number = 1;

  constructor(name: string, health: number, strength: number, type: string) {
    this.name = name;
    this.health = health;
    this.strength = strength;
    this.type = type;
  }

  isAlive(): boolean {
    return this.health > 0;
  }

  takeDamage(amount: number): number {
    if (amount <= 0) {
      return 0;
    }
    if (amount > this.health) {
      amount = this.health;
    }
    this.health = this.health - amount;
    return amount;
  }

  resetForBattle(): void {
    this.stunned = false;
    this.burning = false;
    this.iceTurns = 0;
    this.iceDamage = 0;
    this.fireUsed = false;
    this.iceUsedCount = 0;
  }

  startTurn(): number {
    let total = 0;
    if (this.burning) {
      total += this.takeDamage(2);
    }
    if (this.iceTurns > 0) {
      total += this.takeDamage(this.iceDamage);
      this.iceTurns = this.iceTurns - 1;
      if (this.iceTurns === 0) {
        this.iceDamage = 0;
      }
    }
    return total;
  }

  normalAttack(target: Hero, logger: any): void {
    const damage = this.strength;
    const real = target.takeDamage(damage);
    logger.info(
      '(' + this.type + ') ' + this.name +
      ' наносит урон ' + real + ' противнику (' +
      target.type + ') ' + target.name
    );
  }

  useAbility(target: Hero, logger: any): void {
    // по умолчанию — обычная атака
    this.normalAttack(target, logger);
  }

  canUseAbility(): boolean {
    return true;
  }
}