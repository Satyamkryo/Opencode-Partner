import { createReadStream } from 'node:fs';
import { createInterface } from 'node:readline';

// Summarize a completed OpenCode JSONL stream without loading tool logs into chat.
async function summarize(path) {
  let report = '';
  let session = '';
  let error = '';
  let malformed = 0;
  const input = createReadStream(path, { encoding: 'utf8' });
  const lines = createInterface({ input, crlfDelay: Infinity });
  for await (const line of lines) {
    if (!line.trim()) continue;
    let event;
    try {
      event = JSON.parse(line.replace(/^\uFEFF/, ''));
    } catch {
      malformed++;
      continue;
    }
    if (event?.sessionID) session = event.sessionID;
    if (event?.type === 'text' && event.part?.text?.trim()) {
      report = event.part.text.trim();
    }
    if (event?.type === 'error') {
      error = String(event.error?.data?.message || event.error?.message || 'OpenCode reported an error');
    }
  }
  console.log(JSON.stringify({ session, report: report.slice(-4000), error: error.slice(0,600), malformed }));
  process.exitCode = error || malformed || !report ? 1 : 0;
}

try {
  await summarize(process.argv[2]);
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
