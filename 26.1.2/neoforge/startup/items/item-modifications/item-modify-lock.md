---
title: Set a default container lock
topic_id: core.startup.item-modify-lock
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.item-modify-lock.example
section: Startup scripts
related:
  - core.startup.item-modify-components
  - core.startup.item-modify-base
  - core.startup.item-modify-loot
  - core.startup.item-modify-dyed
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.modify(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:white_shulker_box'` | Selects the entries to modify. |
| `callback` | `item => { … }` | Receives the selected entry so its properties can be changed. |

Set `item.lockCode` to an item predicate. The example checks the stored predicate without opening a container.

## Example

```javascript
// Change item defaults during startup.
ItemEvents.modification(event => {
	// Select minecraft:white_shulker_box and apply the changes in the callback.
	event.modify('minecraft:white_shulker_box', item => {
		item.lockCode = { items: 'minecraft:diamond_hoe' }
	})
})
```

To combine settings for `minecraft:white_shulker_box`, add these lines at the start of the `item => { … }` callback.

- `item.glintOverride = true`
- `item.rarity = 'epic'`

## What it does

The white shulker box’s lock predicate references `minecraft:diamond_hoe`. This check only reads the stored lock.
