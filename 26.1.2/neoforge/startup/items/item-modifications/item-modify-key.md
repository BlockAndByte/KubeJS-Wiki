---
title: Change an item translation key
topic_id: core.startup.item-modify-key
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.item-modify-key.example
section: Startup scripts
related:
  - core.startup.item-modify-lore
  - core.startup.change-item-stack-size
  - core.startup.item-modify-rocket
  - core.startup.item-modify-rarity
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.modify(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:amethyst_shard'` | Selects the entries to modify. |
| `callback` | `item => { … }` | Receives the selected entry so its properties can be changed. |

Set `item.nameKey` to a translation key. The registry name stays the same.

## Example

```javascript
// Change item defaults during startup.
ItemEvents.modification(event => {
	// Select minecraft:amethyst_shard and apply the changes in the callback.
	event.modify('minecraft:amethyst_shard', item => {
		item.nameKey = 'item.minecraft.diamond'
	})
})
```

To combine settings for `minecraft:amethyst_shard`, add these lines at the start of the `item => { … }` callback.

- `item.itemName = Text.of('Garden tool')`
- `item.lore = [Text.of('Garden')]`

## What it does

The amethyst shard uses the diamond translation key. Its item ID stays the same.
