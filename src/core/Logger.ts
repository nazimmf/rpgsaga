import * as fs from 'fs';
import * as path from 'path';

export class Logger {
  private fileName: string;
  private lines: string[] = [];

  constructor(fileName?: string) {
    this.fileName = fileName || 'logs/game.log';
  }

  info(text: string): void {
    console.log(text);
    this.lines.push(text);
  }

  error(text: string): void {
    console.log('ОШИБКА: ' + text);
    this.lines.push('ОШИБКА: ' + text);
  }

  save(): void {
    const dir = path.dirname(this.fileName);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(this.fileName, this.lines.join('\n'), 'utf-8');
  }
}