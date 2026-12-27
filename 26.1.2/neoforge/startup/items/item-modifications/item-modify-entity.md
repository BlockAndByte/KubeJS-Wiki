---
title: Set spawn egg data
topic_id: core.startup.item-modify-entity
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.item-modify-entity.example
section: Startup scripts
related:
  - core.startup.item-modify-food-object
  - core.startup.item-modify-damage
  - core.startup.item-modify-potion-id
  - core.startup.item-modify-unbreakable-tooltip
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.modify(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:cow_spawn_egg'` | Selects the entries to modify. |
| `callback` | `item => { … }` | Receives the selected entry so its properties can be changed. |

Set `item.entityData` to `{ id: 'minecraft:cow', Age: -100 }` inside the modification callback to change the default for new stacks.

## Example

```javascript
// Change item defaults during startup.
ItemEvents.modification(event => {
	// Select minecraft:cow_spawn_egg and apply the changes in the callback.
	event.modify('minecraft:cow_spawn_egg', item => {
		item.entityData = { id: 'minecraft:cow', Age: -100 }
	})
})
```

To combine settings for `minecraft:cow_spawn_egg`, add these lines at the start of the `item => { … }` callback.

- `item.glintOverride = true`
- `item.rarity = 'epic'`

## What it does

The cow spawn egg stores `Age` as −100 in its entity data. Inspecting the component does not require spawning a cow.
