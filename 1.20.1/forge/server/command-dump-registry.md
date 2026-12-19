---
title: "List registered IDs"
topic_id: core.server.command-dump-registry
kind: guide
folders:
  - client_scripts
examples:
  - core.server.command-dump-registry.example1
---

> Use an isolated test world. The test runs commands with the permissions of the command source.

Load this client script before joining the test world.

`kubejs/client_scripts/command-dump-registry.js`

```javascript
// List registered IDs.
let ticks = 0
ClientEvents.tick(event => {
	ticks++
	var cmd = s => Client.player.connection.sendCommand('kjs ' + s)

	if (ticks === 71) cmd('dump_registry fluid')
})
```

## What it does

`/kjs dump_registry fluid` reported seven entries in this installation, including `minecraft:milk`, `minecraft:flowing_milk` and `minecraft:empty`. The list depends on the loaded mods.
