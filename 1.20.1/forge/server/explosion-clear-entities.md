---
title: "Clear the entities affected by an explosion"
topic_id: core.server.explosion-clear-entities
kind: guide
folders:
  - server_scripts
examples:
  - core.server.explosion-clear-entities.example1
---

Save this in `kubejs/server_scripts/explosion-clear-entities.js`. Start the server.

## Syntax

`event.removeAllAffectedEntities()`

Clear the affected entities inside `LevelEvents.afterExplosion`. This applies to every explosion while the script is active.

## Example

```javascript
// Handle the explosion once its targets are known.
LevelEvents.afterExplosion(event=>{
		// Clear the list of affected entities.
		event.removeAllAffectedEntities()
})
```

## What it does

The pig retained all 10 health points and was absent from the affected list after the call.
