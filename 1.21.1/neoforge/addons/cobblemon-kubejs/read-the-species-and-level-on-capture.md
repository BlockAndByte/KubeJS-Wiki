---
title: "Read the species and level on capture"
topic_id: addon.cobblemon-kubejs.read-the-species-and-level-on-capture
kind: guide
addon_id: cobblemon-kubejs
section: Addons
folders:
  - server_scripts
examples:
  - addon.cobblemon-kubejs.read-the-species-and-level-on-capture.example1
---

Requires [Cobblemon KubeJS 1.0.2](overview.md).

Save this in `kubejs/server_scripts/cobblemon-kubejs_read-the-species-and-level-on-capture.js`. Restart Minecraft.

## Syntax

`event.species` is the species ID. `event.level` is the level supplied by the capture event.

## Example

```javascript
// Report the species and level received by a capture listener.
CobblemonEvents.pokemonCaptured(event => {
	console.info('Captured ' + event.species + ' at level ' + event.level)
})
```

## What it does

A directly dispatched capture event reported a level 11 Eevee. This checks the event data without throwing a ball or measuring capture success.
