import * as B from '../src/brain.js';
import { run } from './run.js';
export const sit = (name, args, seed, level, secs) => run(B[name](...args), seed, level, secs);
