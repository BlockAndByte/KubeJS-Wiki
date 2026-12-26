---
title: "Match loot by item tag"
topic_id: addon.lootjs.match-loot-by-item-tag
kind: guide
addon_id: lootjs
section: Addons
folders:
  - server_scripts
examples:
  - addon.lootjs.match-loot-by-item-tag.example1
---

Requires [LootJS 1.21.1-3.7.0+neoforge](overview.md).

Save this in `kubejs/server_scripts/lootjs_match-loot-by-item-tag.js`. Restart Minecraft.

## Syntax

`ItemFilter.tag(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'minecraft:hoes'` | Identifier of the tag to check. |

`hoes.test(stack)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `stack` | `Item.of('minecraft:diamond_hoe')` | Item stack to use. |

`ItemFilter.tag(id)` takes the tag ID without a leading `#`. Call `test(stack)` to check one stack.

## Example

```javascript
// Check a loot filter once the server is ready.
ServerEvents.loaded(event => {
	// Match items in the vanilla hoes tag.
	const hoes = ItemFilter.tag('minecraft:hoes')
	console.info('Matches hoes: ' + hoes.test(Item.of('minecraft:diamond_hoe')))
})
```

## What it does

The filter matched a diamond hoe and rejected a stick. `negate()` reversed both results.
