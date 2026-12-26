---
title: "Rename a biome"
topic_id: core.client.rename-biome
kind: guide
folders:
  - client_scripts
examples:
  - core.client.rename-biome.example1
---

Save this in `kubejs/client_scripts/rename-biome.js`. Restart Minecraft.

## Syntax

`event.renameBiome(id, name)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'minecraft:plains'` | Registered entry whose display name will be replaced. |
| `name` | `'Grasslands'` | Replacement display name. |

`event.renameBiome(id, name)` replaces the displayed biome name for the selected language. The biome ID stays the same.

## Example

```javascript
// Use the English locale and its language event.
ClientEvents.lang('en_us',event=>{
	// Pass the biome ID and its new display name.
	event.renameBiome('minecraft:plains','Grasslands')
})
```

## What it does

The client resolved the plains biome's name to Grasslands.
