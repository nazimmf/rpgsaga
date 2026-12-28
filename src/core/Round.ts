import { Hero } from '../heroes/Hero';
import { Duel } from './Duel';
import { Logger } from './Logger';

export class Round {
  private heroes: Hero[];
  private logger: Logger;

  constructor(heroes: Hero[], logger: Logger) {
    this.heroes = heroes;
    this.logger = logger;
  }

  run(roundNumber: number): Hero[] {
    this.logger.info('Кон ' + roundNumber + '.');

    const shuffled = this.heroes.slice();

    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const temp = shuffled[i];
      shuffled[i] = shuffled[j];
      shuffled[j] = temp;
    }

    const winners: Hero[] = [];

    for (let i = 0; i < shuffled.length; i += 2) {
      const a = shuffled[i];
      const b = shuffled[i + 1];

      if (!a || !b) {
        continue;
      }

      const duel = new Duel(a, b, this.logger);
      const winner = duel.run();
      winners.push(winner);
    }

    return winners;
  }
}