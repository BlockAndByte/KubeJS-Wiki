---
title: Read the loaded level
topic_id: core.server.guide-access-level-level
kind: guide
folders:
  - server_scripts
examples:
  - core.server.guide-access-level-level.example
section: Server scripts
related:
  - core.server.guide-access-level-registries
  - core.server.guide-access-level-server
  - core.server.after-explosion
  - core.server.guide-access-level-dimension
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Read the server log when the Overworld loads. A world can load more than once.

## Syntax

`LevelEvents.loaded(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:overworld'` | Dimension whose events should reach this listener. |
| `callback` | `event => { … }` | Runs when `LevelEvents.loaded` fires. |

The example reads `event.level` from the callback parameter.

## Example

```javascript
// Run this example after the server loads.
// Dimension, event handler.
LevelEvents.loaded('minecraft:overworld', event => {
	console.info('Read the loaded level = ' + (event.level != null))
})
```

## What it does

The Overworld callback supplies a level object. The log reports `true`.
