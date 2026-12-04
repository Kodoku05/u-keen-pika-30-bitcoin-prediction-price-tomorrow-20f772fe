import { mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const forecast = [
  "BTC closes Dec 6 at $55,235.",
  "Dec 3's $59,615->$50,855 flush (-14.7%) was quantum-headline fear, not a protocol break; no coins lost.",
  "Half $8,760 drop is $4,380: $50,855+$4,380=$55,235 as thin Sunday books and shut US ETFs let shorts cover.",
  "Wrong below $50,855; +/-$1,100 room.",
].join(' ');

const MAX_FORECAST_CHARS = 280;

async function main(): Promise<void> {
  const chars = [...forecast].length;
  if (chars < 1 || chars > MAX_FORECAST_CHARS) {
    throw new Error(`Forecast must contain 1-${MAX_FORECAST_CHARS} characters; got ${chars}.`);
  }
  if (forecast !== forecast.trim()) {
    throw new Error('Forecast must not have leading or trailing whitespace.');
  }
  if (!/^[\x20-\x7E]*$/.test(forecast)) {
    throw new Error('Forecast must contain printable ASCII characters only.');
  }

  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
  await mkdir(outputDir, { recursive: true });
  await writeFile(join(outputDir, 'entry.txt'), forecast, { encoding: 'utf8' });
}

main().catch((error: unknown) => {
  const message = error instanceof Error ? error.message : String(error);
  console.error(`Failed to write forecast: ${message}`);
  process.exitCode = 1;
});
