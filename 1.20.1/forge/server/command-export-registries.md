---
title: "Export registry and mod data"
topic_id: core.server.command-export-registries
kind: guide
folders:
  - client_scripts
examples:
  - core.server.command-export-registries.example1
---

> Use an isolated test world. The test runs commands with the permissions of the command source.

Load this client script before joining the test world.

`kubejs/client_scripts/command-export-registries.js`

The timed example needs a connected player when the command runs. You can also run the command directly from in-game chat.

## Syntax

`ClientEvents.tick(callback)`

Runs on each client tick.

`Client.player.connection.sendCommand('kjs export')`

## Example

```javascript
// Export registry and mod data.
let ticks = 0
// Send the scheduled command from the connected client.
ClientEvents.tick(event => {
	if (++ticks === 30) Client.player.connection.sendCommand('kjs export')
})
```

## What it does

`/kjs export` reloaded the server data and wrote files under `local/kubejs/export`. The index included `mods.json` and `registries/item.json`. The first listed Minecraft and KubeJS, and the second mapped `minecraft:diamond_hoe` to `net.minecraft.world.item.HoeItem`. The export uses the same output directory each time.
