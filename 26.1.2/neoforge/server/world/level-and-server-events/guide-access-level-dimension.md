---
title: Confirm the loaded level is the Overworld
topic_id: core.server.guide-access-level-dimension
kind: guide
folders:
  - server_scripts
examples:
  - core.server.guide-access-level-dimension.example
section: Server scripts
related:
  - core.server.guide-access-level-count
  - core.server.guide-access-level-registries
  - core.server.guide-access-level-server
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Read the server log when the Overworld loads. A world can load more than once.

## Syntax

`LevelEvents.loaded(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:overworld'` | Dimension whose events should reach this listener. |
| `callback` | `event => { … }` | Runs when `LevelEvents.loaded` fires. |

`event.server.overworld()`

`event.server.overworld()` Returns the server’s Overworld.

## Example

```javascript
// Run this example after the server loads.
// Dimension, event handler.
LevelEvents.loaded('minecraft:overworld', event => {
	console.info(
		'Confirm the loaded level is the Overworld = ' +
			(event.level == event.server.overworld())
	)
})
```

## What it does

Compares the callback’s level with the server’s Overworld instance. They matched.
