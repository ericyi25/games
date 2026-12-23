# Daily Space Games

Two daily browser games, hosted on GitHub Pages:

- **Over the Moon** (`over-the-moon/`): a 60-second word game with a mystery planet each day.
- **Supernova** (`supernova/`): name things that are each bigger, heavier, faster or older than the last.

Each game is a single HTML file with no build step. Player progress is saved in the browser's local storage.

## Analytics

Google Analytics is set up in `analytics.js`. Change the Measurement ID there and every page picks it up. Both games send these events:

| Event | When | Parameters |
|---|---|---|
| `game_start` | The countdown ends | `game`, `mode`, plus `planet` (Over the Moon) or `measure` and `theme` (Supernova) |
| `game_end` | A round finishes | `game`, `mode`, plus `stardust`, `moons`, `rank` (Over the Moon) or `steps`, `target`, `result`, `supernova`, `timed_out` (Supernova) |
| `share` | The share button is pressed | `game`, `mode` |
