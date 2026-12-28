import * as fs from 'fs';
import * as path from 'path';
import { Hero } from '../heroes/Hero';
import { createHero } from '../heroes/HeroFactory';

export class HeroStorage {
  private fileName: string;

  constructor(fileName: string) {
    this.fileName = fileName;
  }

  save(heroes: Hero[]): void {
    const data = [];

    for (let i = 0; i < heroes.length; i++) {
      const hero = heroes[i];
      let type = 'knight';
      if (hero.type === 'Лучник') {
        type = 'archer';
      } else if (hero.type === 'Маг') {
        type = 'wizard';
      }
      data.push({
        type: type,
        name: hero.name,
        health: hero.health,
        strength: hero.strength
      });
    }

    const dir = path.dirname(this.fileName);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }

    fs.writeFileSync(this.fileName, JSON.stringify(data, null, 2), 'utf-8');
  }

  load(): Hero[] {
    if (!fs.existsSync(this.fileName)) {
      throw new Error('Файл не найден: ' + this.fileName);
    }

    const text = fs.readFileSync(this.fileName, 'utf-8');
    const data = JSON.parse(text);

    const heroes: Hero[] = [];

    for (let i = 0; i < data.length; i++) {
      const item = data[i];
      heroes.push(createHero(item.type, item.name, item.health, item.strength));
    }

    return heroes;
  }
}