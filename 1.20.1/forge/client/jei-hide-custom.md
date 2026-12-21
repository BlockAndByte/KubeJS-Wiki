---
title: "Filter JEI entries by unique ID"
topic_id: core.client.jei-hide-custom
kind: guide
folders:
  - client_scripts
examples:
  - core.client.jei-hide-custom.example1
---

Requires Just Enough Items 15.75.0.244 and MezzConfig 0.7.5. Disable REI for this setup.

Save this in `kubejs/client_scripts/jei-hide-custom.js`. Restart Minecraft.

## Syntax

`event.get(type)` selects JEI’s ingredient type before filtering by a regular expression.

## Example

```javascript
// Select an ingredient type before filtering its IDs.
JEIEvents.hideCustom(event => {
	// Load the JEI constants that include the item stack type.
	var types = Java.loadClass('mezz.jei.api.constants.VanillaTypes')
	// Select JEI item stacks and hide matching apple entries.
	event.get(types.ITEM_STACK).hide(/minecraft:apple$/)
})
```

## What it does

The selected ingredient type is JEI’s item stack type. The regular expression matches a unique ID ending in `minecraft:apple`. The apple disappeared while the diamond remained. Other mods can provide different ingredient types. Only the item stack type was checked here.
