---
title: "Mark a namespace's serializers as special"
topic_id: core.server.flag-special-mod
kind: guide
folders:
  - server_scripts
examples:
  - core.server.flag-special-mod.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/flag-special-mod.js`

## Syntax

`event.addSpecialMod(addSpecialMod)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `addSpecialMod` | `'minecraft'` | Mod namespace whose recipes should be treated as special. |

Pass a namespace to classify its recipes as special. This affects the whole namespace.

## Example

```javascript
// Mark a namespace's serializers as special.
ServerEvents.specialRecipeSerializers(event => {
	// Mark recipes from the Minecraft namespace as special.
	event.addSpecialMod('minecraft')
})
```

## What it does

The serializer manager classified diamond hoe crafting, armor dyeing and iron smelting as special.
