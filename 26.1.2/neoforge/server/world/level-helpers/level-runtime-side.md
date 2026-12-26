---
title: Read the level script side
topic_id: core.server.level-runtime-side
kind: guide
folders:
  - server_scripts
examples:
  - core.server.level-runtime-side.example
section: Server scripts
related:
  - core.server.read-level-game-rules
  - core.server.level-game-counter
  - core.server.level-players
  - core.server.level-time-check
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`side.name()`

Identifies which side runs the callback in the Overworld.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	console.info('level-runtime-side ' + event.server.overworld().side.name())
})
```

## What it does

The Overworld reports the `SERVER` script side in this callback.
