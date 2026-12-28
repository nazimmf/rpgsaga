import { Hero } from '../heroes/Hero';
import { Round } from './Round';
import { Logger } from './Logger';

export class Game {
  private heroes: Hero[];
  private logger: Logger;

  constructor(heroes: Hero[], logger: Logger) {
    this.heroes = heroes;
    this.logger = logger;
  }

  run(): Hero {
    if (this.heroes.length < 2) {
      throw new Error('Нужно хотя бы 2 героя');
    }

    if (this.heroes.length % 2 !== 0) {
      throw new Error('Количество героев должно быть чётным');
    }

    this.logger.info('Игра началась');
    this.logger.info('Всего героев: ' + this.heroes.length);

    let roundNumber = 1;

    while (this.heroes.length > 1) {
      const round = new Round(this.heroes, this.logger);
      this.heroes = round.run(roundNumber);
      roundNumber = roundNumber + 1;
    }

    const winner = this.heroes[0];
    this.logger.info('Игра окончена. Победитель: ' + winner.name);
    return winner;
  }
}