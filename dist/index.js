"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
const Game_1 = require("./core/Game");
const Logger_1 = require("./core/Logger");
const HeroGenerator_1 = require("./heroes/HeroGenerator");
const HeroStorage_1 = require("./storage/HeroStorage");
const args_1 = require("./cli/args");
const path = __importStar(require("path"));
function main() {
    const argv = process.argv.slice(2);
    let args;
    try {
        args = (0, args_1.parseArgs)(argv);
    }
    catch (e) {
        console.error('Ошибка: ' + e.message);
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
    const logger = new Logger_1.Logger(logPath);
    let heroes;
    try {
        if (args.inputDir) {
            const storage = new HeroStorage_1.HeroStorage(path.join(args.inputDir, 'heroes.json'));
            heroes = storage.load();
        }
        else {
            const count = args.heroesCount || 10;
            if (count < 2 || count % 2 !== 0) {
                throw new Error('Количество героев должно быть чётным и не меньше 2');
            }
            heroes = (0, HeroGenerator_1.generateHeroes)(count);
        }
        if (args.outputDir) {
            const storage = new HeroStorage_1.HeroStorage(path.join(args.outputDir, 'heroes.json'));
            storage.save(heroes);
            console.log('Сохранено героев: ' + heroes.length);
        }
    }
    catch (e) {
        console.error('Ошибка: ' + e.message);
        return;
    }
    const game = new Game_1.Game(heroes, logger);
    try {
        game.run();
    }
    catch (e) {
        logger.error(e.message);
    }
    logger.save();
}
main();
