// Pump.fun replay bot: selective launch entries with fast exits.
// The strategy lives in strategy.ts; this file only wires it to the replay
// protocol through the vendored SDK shim.

import { runBot } from './vendor/makefun-bot.ts';
import { createStrategy } from './strategy.ts';

const strategy = createStrategy();

await runBot({
  onBatch: (state, batch) => strategy.onBatch(state, batch),
});
