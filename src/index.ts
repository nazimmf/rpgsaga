import { Game } from './core/Game';
import { Logger } from './core/Logger';
import { generateHeroes } from './heroes/HeroGenerator';
import { HeroStorage } from './storage/HeroStorage';
import { parseArgs } from './cli/args';
import * as path from 'path';

function main(): void {
  const argv = process.argv.slice(2);

  let args: any;
  try {
    args = parseArgs(argv);
  } catch (e) {
    console.error('Ошибка: ' + (e as Error).message);
    return;
  }

  if (args.help) {
    console.log('RPG Saga');
    console.log('Флаги:');
    console.log('  -k N        количество героев (чётное, от 2)');
    console.log('  -i каталог  загрузить героев');
    console.log('  -s каталог  сохранить героев');
    console.log('  --help      справка');
    return;
  }

  const logPath = path.join(args.outputDir || 'logs', 'game.log');
  const logger = new Logger(logPath);

  let heroes;

  try {
    if (args.inputDir) {
      const storage = new HeroStorage(path.join(args.inputDir, 'heroes.json'));
      heroes = storage.load();
    } else {
      const count = args.heroesCount || 10;
      if (count < 2 || count % 2 !== 0) {
        throw new Error('Количество героев должно быть чётным и не меньше 2');
      }
      heroes = generateHeroes(count);
    }

    if (args.outputDir) {
      const storage = new HeroStorage(path.join(args.outputDir, 'heroes.json'));
      storage.save(heroes);
      console.log('Сохранено героев: ' + heroes.length);
    }
  } catch (e) {
    console.error('Ошибка: ' + (e as Error).message);
    return;
  }

  const game = new Game(heroes, logger);

  try {
    game.run();
  } catch (e) {
    logger.error((e as Error).message);
  }

  logger.save();
}

main();