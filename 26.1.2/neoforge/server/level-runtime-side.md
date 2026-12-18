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
  - core.server.level-particles
  - core.server.level-force-particles
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	console.info('level-runtime-side ' + event.server.overworld().side.name())
})
```

## What it does

The Overworld reports the `SERVER` script side in this callback.
