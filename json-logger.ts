import type { Reporter, FullConfig, Suite, TestCase, TestResult, FullResult } from '@playwright/test/reporter';
import fs from 'fs';

const runId = process.env.GITHUB_RUN_ID ?? `local-${Date.now()}`;
const shard = process.env.SHARD ?? '1/1';
const file = `logs/run-${runId}-shard-${shard.replace('/', 'of')}.jsonl`;

function log(event: string, data: object = {}) {
  fs.appendFileSync(file, JSON.stringify({ ts: new Date().toISOString(), run_id: runId, shard, event, ...data }) + '\n');
}

export default class JsonLogger implements Reporter {
  onBegin(_c: FullConfig, suite: Suite) {
    fs.mkdirSync('logs', { recursive: true });
    log('run_start', { commit: process.env.GITHUB_SHA ?? 'local', actor: process.env.GITHUB_ACTOR ?? 'me', total: suite.allTests().length });
  }
  onTestEnd(test: TestCase, r: TestResult) {
    log('test_end', { title: test.title, file: test.location.file, status: r.status, duration_ms: r.duration, retry: r.retry, error: r.error?.message?.slice(0, 200) });
  }
  onEnd(r: FullResult) { log('run_end', { status: r.status }); }
}