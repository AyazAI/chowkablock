// A few worker threads that run jobs: { fn, args } against a module's exports.
import { Worker, isMainThread, parentPort, workerData } from 'node:worker_threads';
import os from 'node:os';
export class Pool {
  constructor(url, n = os.cpus().length) {
    this.w = [...Array(n)].map(() => new Worker(new URL(import.meta.url), { workerData: String(url) }));
    this.idle = [...this.w]; this.q = []; this.id = 0;
  }
  go(fn, ...args) { return new Promise(ok => { this.q.push({ fn, args, ok }); this.pump(); }); }
  pump() {
    while (this.idle.length && this.q.length) {
      const w = this.idle.pop(), job = this.q.shift();
      w.once('message', r => { this.idle.push(w); job.ok(r); this.pump(); });
      w.postMessage([job.fn, job.args]);
    }
  }
  close() { for (const w of this.w) w.terminate(); }
}
if (!isMainThread && workerData) {
  const m = await import(workerData);
  parentPort.on('message', async ([fn, args]) => parentPort.postMessage(await m[fn](...args)));
}
