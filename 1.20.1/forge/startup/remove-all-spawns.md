---
title: "Clear biome spawn lists"
topic_id: core.startup.remove-all-spawns
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.remove-all-spawns.example1
---

Save the following script before starting Minecraft. Restart after changing startup scripts.

`kubejs/startup_scripts/remove-all-spawns.js`

```javascript
// Clear biome spawn lists.
WorldgenEvents.remove(event => {
	event.removeAllSpawns()
})
```

## What it does

The test called `event.removeAllSpawns()` before adding its own spawn entries. Only the new entries appeared in the forest and plains creature lists. This changes spawn settings and does not remove existing mobs.
