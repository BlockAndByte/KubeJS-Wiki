---
title: "Recreate the mirror focusing recipe"
topic_id: addon.opticaljs.focus
kind: guide
addon_id: opticaljs
section: Addons
folders:
  - server_scripts
examples:
  - addon.opticaljs.focus.example1
---

Requires [OpticalJS 1.1.1](https://www.curseforge.com/minecraft/mc-mods/opticaljs/files/6145406).

`kubejs/server_scripts/opticaljs_focus.js`

## What it does

The live recipe manager returned a mirror for the generated ID `create_optical:focusing_mirror`. Leave the ID to OpticalJS. The original recipe uses a different path, `create_optical:focusing/focusing_mirror`.

```javascript
// Recreate the focusing recipe for a mirror.
ServerEvents.recipes(event => {
	// Remove the bundled mirror recipe.
	event.remove({ id: 'create_optical:focusing/focusing_mirror' })
	// Set the mirror output, glass pane ingredient and processing time of 50 ticks.
	event.recipes.create_optical.focusing(['create_optical:mirror'], ['#forge:glass_panes'], 50)
})
```
