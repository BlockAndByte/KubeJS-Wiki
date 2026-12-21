---
title: "Prevent an explosion from breaking blocks"
topic_id: core.server.explosion-clear-blocks
kind: guide
folders:
  - server_scripts
examples:
  - core.server.explosion-clear-blocks.example1
---

Save this in `kubejs/server_scripts/explosion-clear-blocks.js`. Start the server.

## Syntax

`event.removeAllAffectedBlocks()`

Clear the affected blocks inside `LevelEvents.afterExplosion`. This applies to every explosion while the script is active.

## Example

```javascript
// Handle the explosion after its affected blocks are known.
LevelEvents.afterExplosion(event=>{
		// Remove every block from the destruction list.
		event.removeAllAffectedBlocks()
})
```

## What it does

Both wool blocks survived when the affected block list was cleared.
