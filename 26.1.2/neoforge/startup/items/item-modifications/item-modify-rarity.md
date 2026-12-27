---
title: Change default rarity
topic_id: core.startup.item-modify-rarity
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.item-modify-rarity.example
section: Startup scripts
related:
  - core.startup.item-modify-key
  - core.startup.item-modify-rocket
  - core.startup.item-modify-food
  - core.startup.item-modify-remainder
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.modify(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:prismarine_shard'` | Selects the entries to modify. |
| `callback` | `item => { … }` | Receives the selected entry so its properties can be changed. |

Set `item.rarity` to `'epic'` inside the modification callback to change the default for new stacks.

## Example

```javascript
// Change item defaults during startup.
ItemEvents.modification(event => {
	// Select minecraft:prismarine_shard and apply the changes in the callback.
	event.modify('minecraft:prismarine_shard', item => {
		item.rarity = 'epic'
	})
})
```

To combine settings for `minecraft:prismarine_shard`, add this line at the start of the `item => { … }` callback.

- `item.glintOverride = true`

## What it does

Prismarine shards report `EPIC` rarity.
