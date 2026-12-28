import { Hero } from './Hero';
import { createHero } from './HeroFactory';

const NAMES = [
  'Эльдар', 'Артур', 'Гэндальф', 'Вильям', 'Робин',
  'Мерлин', 'Тор', 'Локи', 'Фродо', 'Арья',
  'Джон', 'Сэм', 'Бильбо', 'Рагнар', 'Бьорн'
];

const TYPES = ['knight', 'archer', 'wizard'];

export function generateHeroes(count: number): Hero[] {
  const heroes: Hero[] = [];
  for (let i = 0; i < count; i++) {
    const type = TYPES[Math.floor(Math.random() * TYPES.length)];
    const name = NAMES[Math.floor(Math.random() * NAMES.length)];
    const health = 60 + Math.floor(Math.random() * 61);
    const strength = 8 + Math.floor(Math.random() * 13);
    heroes.push(createHero(type, name, health, strength));
  }
  return heroes;
}