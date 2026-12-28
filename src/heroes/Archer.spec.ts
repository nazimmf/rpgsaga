import { Archer } from './Archer';
import { Wizard } from './Wizard';

describe('Archer', () => {
  it('огненные стрелы поджигают врага', () => {
    const archer = new Archer('Эльдар', 100, 10);
    const wizard = new Wizard('Гэндальф', 100, 10);
    const logger = { info: () => {}, error: () => {} };

    archer.useAbility(wizard, logger);

    expect(wizard.burning).toBe(true);
  });

  it('ледяные стрелы накладывают эффект', () => {
    const archer = new Archer('Эльдар', 100, 10);
    const wizard = new Wizard('Гэндальф', 100, 10);
    const logger = { info: () => {}, error: () => {} };

    archer.useAbility(wizard, logger);
    archer.useAbility(wizard, logger);

    expect(wizard.iceTurns).toBe(3);
    expect(wizard.iceDamage).toBe(3);
  });
});