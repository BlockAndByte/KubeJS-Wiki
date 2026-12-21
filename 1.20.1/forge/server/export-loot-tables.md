---
title: "Find exported loot tables"
topic_id: core.server.export-loot-tables
kind: guide
folders:
  - client_scripts
examples:
  - core.server.export-loot-tables.example1
---

> Use an isolated test world. The test runs commands with the permissions of the command source.

Load this client script before joining the test world.

`kubejs/client_scripts/export-loot-tables.js`

## Syntax

`ClientEvents.tick(callback)`

Runs on each client tick.

`Client.player.connection.sendCommand('kjs export')`

## Example

```javascript
// Find exported loot tables.
let ticks = 0
// Send the export command on the thirtieth client tick.
ClientEvents.tick(event => {
	if (++ticks === 30) Client.player.connection.sendCommand('kjs export')
})
```

## What it does

Run `/kjs export` and open `local/kubejs/export/loot_tables/`. The stone table was listed in `index.json` as `loot_tables/minecraft/blocks/stone.json` and contained stone and cobblestone alternatives. The export index matched all 1,092 loot table JSON files in this instance. Your count depends on the loaded data.
