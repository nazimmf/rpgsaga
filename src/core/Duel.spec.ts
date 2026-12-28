import { Duel } from './Duel';
import { Knight } from '../heroes/Knight';
import { Wizard } from '../heroes/Wizard';
import { Logger } from './Logger';

describe('Duel', () => {
  it('дуэль заканчивается одним победителем', () => {
    const first = new Knight('Артур', 50, 10);
    const second = new Wizard('Мерлин', 50, 10);
    const logger = new Logger('logs/test.log');
    const duel = new Duel(first, second, logger);

    const winner = duel.run();

    expect(winner.isAlive()).toBe(true);
  });
});