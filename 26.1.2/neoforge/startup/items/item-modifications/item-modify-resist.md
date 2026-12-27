---
title: Set damage resistance
topic_id: core.startup.item-modify-resist
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.item-modify-resist.example
section: Startup scripts
related:
  - core.startup.item-modify-styled-lore
  - core.startup.item-modify-bucket
  - core.startup.item-modify-state
  - core.startup.item-modify-data
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.modify(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:raw_iron'` | Selects the entries to modify. |
| `callback` | `item => { … }` | Receives the selected entry so its properties can be changed. |

Set `item.damageResistance` to `'#minecraft:is_fire'` inside the modification callback to change the default for new stacks.

## Example

```javascript
// Change item defaults during startup.
ItemEvents.modification(event => {
	// Select minecraft:raw_iron and apply the changes in the callback.
	event.modify('minecraft:raw_iron', item => {
		item.damageResistance = '#minecraft:is_fire'
	})
})
```

To combine settings for `minecraft:raw_iron`, add these lines at the start of the `item => { … }` callback.

- `item.maxStackSize = 8`
- `item.rarity = 'rare'`

## What it does

Raw iron has a damage resistance component referencing `minecraft:is_fire`.
