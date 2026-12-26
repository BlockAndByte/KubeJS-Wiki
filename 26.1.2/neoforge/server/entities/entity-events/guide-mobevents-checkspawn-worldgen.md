---
title: Read the spawner’s world generation flag
topic_id: core.server.guide-mobevents-checkspawn-worldgen
kind: guide
folders:
  - server_scripts
examples:
  - core.server.guide-mobevents-checkspawn-worldgen.example
section: Server scripts
related:
  - core.server.guide-mobevents-drops-entity
  - core.server.guide-mobevents-death-entity
  - core.server.guide-mobevents-checkspawn-reason
  - core.server.spawn-check
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Save this script before starting the world. Check the server log when a chicken spawns.

## Syntax

`EntityEvents.checkSpawn(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:chicken'` | Entity type that the listener accepts. |
| `callback` | `event => { … }` | Runs when `EntityEvents.checkSpawn` fires. |

The `event.spawner.worldgen` flag alone cannot distinguish world generation from a command spawn here.

The example reads `event.spawner` from the callback parameter.

## Example

```javascript
// Handle EntityEvents.checkSpawn with the callback below.
// Filter, event handler.
EntityEvents.checkSpawn('minecraft:chicken', event => {
	console.info('Read the spawners world generation flag = ' + event.spawner.worldgen)
})
```

## What it does

The wrapper returned `true` even for a command spawn. Read the [spawn reason](guide-mobevents-checkspawn-reason.md) to distinguish the cause.
