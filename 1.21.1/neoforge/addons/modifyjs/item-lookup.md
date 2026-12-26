---
title: "Look up an item by registry ID"
topic_id: addon.modifyjs.item-lookup
kind: guide
addon_id: modifyjs
section: Addons
folders:
  - server_scripts
examples:
  - addon.modifyjs.item-lookup.example1
---

Requires [ModifyJS 1.1.0.3-neoforge](overview.md).

Save this in `kubejs/server_scripts/modifyjs_item-lookup.js`. Restart Minecraft.

## Syntax

`MJSUtils.getItemById(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'minecraft:diamond_hoe'` | Item identifier to resolve. |

`MJSUtils.getItemId(item)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `item` | `hoe` | Item or stack to use. |

`MJSUtils.getItemById(id)` returns an item. `MJSUtils.getItemId(item)` reads its registry ID. Use `getItemIdByItemStack(stack)` for stacks.

## Example

```javascript
// Resolve an item from its registry ID when the server starts.
ServerEvents.loaded(event => {
	// Look up the diamond hoe as an item.
	const hoe = MJSUtils.getItemById('minecraft:diamond_hoe')
	// Read its namespaced registry ID back from the item.
	const id = MJSUtils.getItemId(hoe)
	console.info('Registry item: ' + id)
})
```

## What it does

The diamond hoe lookup returned `minecraft:diamond_hoe`. The stack lookup returned `minecraft:stick`.
