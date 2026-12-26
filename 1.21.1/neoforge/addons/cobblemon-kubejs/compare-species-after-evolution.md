---
title: "Compare species after evolution"
topic_id: addon.cobblemon-kubejs.compare-species-after-evolution
kind: guide
addon_id: cobblemon-kubejs
section: Addons
folders:
  - server_scripts
examples:
  - addon.cobblemon-kubejs.compare-species-after-evolution.example1
---

Requires [Cobblemon KubeJS 1.0.2](overview.md).

Save this in `kubejs/server_scripts/cobblemon-kubejs_compare-species-after-evolution.js`. Restart Minecraft.

## Syntax

`event.sourceSpecies` identifies the original species. `event.species` is the resulting species.

## Example

```javascript
// Report both species after a completed evolution.
CobblemonEvents.evolutionComplete(event => {
	console.info('Evolved ' + event.sourceSpecies + ' into ' + event.species)
})
```

## What it does

The test forced a party Caterpie to evolve. The listener ran once and reported Metapod. The party also contained Metapod after the change.
