---
title: "Report levels gained"
topic_id: addon.cobblemon-kubejs.report-levels-gained
kind: guide
addon_id: cobblemon-kubejs
section: Addons
folders:
  - server_scripts
examples:
  - addon.cobblemon-kubejs.report-levels-gained.example1
---

Requires [Cobblemon KubeJS 1.0.2](overview.md).

Save this in `kubejs/server_scripts/cobblemon-kubejs_report-levels-gained.js`. Restart Minecraft.

## Syntax

`levelsGained` gives the difference between the old and new level.

## Example

```javascript
// Report how many levels were gained in a level-up event.
CobblemonEvents.levelUp(event => {
	console.info('Levels gained: ' + event.levelsGained)
})
```

## What it does

The level-up handler printed one when a level 20 Pikachu advanced to level 21.
