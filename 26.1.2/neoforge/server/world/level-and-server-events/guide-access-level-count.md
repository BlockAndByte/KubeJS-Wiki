---
title: Check the loaded level’s registry stream
topic_id: core.server.guide-access-level-count
kind: guide
folders:
  - server_scripts
examples:
  - core.server.guide-access-level-count.example
section: Server scripts
related:
  - core.server.guide-access-level-dimension
  - core.server.guide-access-level-registries
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Read the server log when the Overworld loads. A world can load more than once.

## Syntax

`LevelEvents.loaded(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:overworld'` | Dimension whose events should reach this listener. |
| `callback` | `event => { … }` | Runs when `LevelEvents.loaded` fires. |

`event.registries.registries().count()`

## Example

```javascript
// Run this example after the server loads.
// Dimension, event handler.
LevelEvents.loaded('minecraft:overworld', event => {
	console.info(
		'Check the loaded levels registry stream = ' +
			(event.registries.registries().count() > 0)
	)
})
```

## What it does

The registry stream has at least one entry when the Overworld loads.
