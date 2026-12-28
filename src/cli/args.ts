export function parseArgs(args: string[]): any {
  const result: any = {
    help: false,
    inputDir: undefined,
    outputDir: undefined,
    heroesCount: undefined
  };

  let i = 0;
  while (i < args.length) {
    const arg = args[i];

    if (arg === '--help' || arg === '-h') {
      result.help = true;
    } else if (arg === '-i') {
      i = i + 1;
      if (i >= args.length) {
        throw new Error('После -i нужен путь');
      }
      result.inputDir = args[i];
    } else if (arg === '-s') {
      i = i + 1;
      if (i >= args.length) {
        throw new Error('После -s нужен путь');
      }
      result.outputDir = args[i];
    } else if (arg === '-k') {
      i = i + 1;
      if (i >= args.length) {
        throw new Error('После -k нужно число');
      }
      const num = Number(args[i]);
      if (isNaN(num)) {
        throw new Error('Не число: ' + args[i]);
      }
      result.heroesCount = num;
    } else {
      throw new Error('Неизвестный флаг: ' + arg);
    }

    i = i + 1;
  }

  return result;
}