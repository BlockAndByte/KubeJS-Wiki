---
title: Set the default potion ID
topic_id: core.startup.item-modify-potion-id
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.item-modify-potion-id.example
section: Startup scripts
related:
  - core.startup.item-modify-damage
  - core.startup.item-modify-entity
  - core.startup.item-modify-unbreakable-tooltip
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.modify(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:lingering_potion'` | Selects the entries to modify. |
| `callback` | `item => { … }` | Receives the selected entry so its properties can be changed. |

Set `item.potionId` to `'minecraft:swiftness'` inside the modification callback to change the default for new stacks.

## Example

```javascript
// Change item defaults during startup.
ItemEvents.modification(event => {
	// Select minecraft:lingering_potion and apply the changes in the callback.
	event.modify('minecraft:lingering_potion', item => {
		item.potionId = 'minecraft:swiftness'
	})
})
```

To combine settings for `minecraft:lingering_potion`, add these lines at the start of the `item => { … }` callback.

- `item.glintOverride = true`
- `item.rarity = 'epic'`

## What it does

The default lingering potion holds Swiftness.
