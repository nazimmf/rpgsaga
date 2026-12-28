import { Hero } from '../heroes/Hero';
import { Logger } from './Logger';

export class Duel {
  private first: Hero;
  private second: Hero;
  private logger: Logger;

  constructor(first: Hero, second: Hero, logger: Logger) {
    this.first = first;
    this.second = second;
    this.logger = logger;
  }

  run(): Hero {
    this.first.resetForBattle();
    this.second.resetForBattle();

    this.logger.info(
      '(' + this.first.type + ') ' + this.first.name +
      ' vs (' + this.second.type + ') ' + this.second.name
    );

    const firstTurnFirst = Math.random() < 0.5;
    let turn = 0;

    while (this.first.isAlive() && this.second.isAlive()) {
      let attacker: Hero;
      let defender: Hero;

      if (firstTurnFirst) {
        if (turn % 2 === 0) {
          attacker = this.first;
          defender = this.second;
        } else {
          attacker = this.second;
          defender = this.first;
        }
      } else {
        if (turn % 2 === 0) {
          attacker = this.second;
          defender = this.first;
        } else {
          attacker = this.first;
          defender = this.second;
        }
      }

      const effectDamage = attacker.startTurn();
      if (effectDamage > 0) {
        this.logger.info(
          '(' + attacker.type + ') ' + attacker.name +
          ' получает урон от эффекта ' + effectDamage
        );
      }

      if (attacker.stunned) {
        this.logger.info(
          '(' + attacker.type + ') ' + attacker.name +
          ' пропускает ход (Заворожение)'
        );
        attacker.stunned = false;
        turn++;
        continue;
      }

      try {
        const useAbility = Math.random() < 0.5 && attacker.canUseAbility();
        if (useAbility) {
          attacker.useAbility(defender, this.logger);
        } else {
          attacker.normalAttack(defender, this.logger);
        }
      } catch (e) {
        this.logger.error((e as Error).message);
        break;
      }

      if (!defender.isAlive()) {
        this.logger.info(
          '(' + defender.type + ') ' + defender.name + ' погибает'
        );
        break;
      }

      turn++;
    }

    const winner = this.first.isAlive() ? this.first : this.second;
    this.logger.info(
      'Победитель дуэли: (' + winner.type + ') ' + winner.name
    );
    this.logger.info('***************************');
    return winner;
  }
}