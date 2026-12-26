---
title: "Rename an item"
topic_id: core.client.rename-item
kind: guide
folders:
  - client_scripts
examples:
  - core.client.rename-item.example1
---

Save this in `kubejs/client_scripts/rename-item.js`. Restart Minecraft.

## Syntax

`event.renameItem(id, name)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'minecraft:diamond_hoe'` | Registered entry whose display name will be replaced. |
| `name` | `'Garden Hoe'` | Replacement display name. |

`event.renameItem(id, name)` changes the translated item name without setting custom NBT on each stack.

## Example

```javascript
// Use the English locale and its language event.
ClientEvents.lang('en_us',event=>{
	// Pass the item ID and its new display name.
	event.renameItem('minecraft:diamond_hoe','Garden Hoe')
})
```

## What it does

The diamond hoe's hover name became Garden Hoe for the English client.
