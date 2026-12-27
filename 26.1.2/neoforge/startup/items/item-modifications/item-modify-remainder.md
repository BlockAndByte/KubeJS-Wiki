---
title: Change the crafting remainder
topic_id: core.startup.item-modify-remainder
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.item-modify-remainder.example
section: Startup scripts
related:
  - core.startup.item-modify-rarity
  - core.startup.item-modify-food
  - core.startup.item-modify-durability
  - core.startup.item-modify-stack
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.modify(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:honey_bottle'` | Selects the entries to modify. |
| `callback` | `item => { … }` | Receives the selected entry so its properties can be changed. |

Use `item.craftingRemainder` to change the item left by crafting. This example does not check what remains after drinking honey.

## Example

```javascript
// Change item defaults during startup.
ItemEvents.modification(event => {
	// Select minecraft:honey_bottle and apply the changes in the callback.
	event.modify('minecraft:honey_bottle', item => {
		item.craftingRemainder = 'minecraft:bowl'
	})
})
```

To combine settings for `minecraft:honey_bottle`, add these lines at the start of the `item => { … }` callback.

- `item.glintOverride = true`
- `item.rarity = 'epic'`

## What it does

A honey bottle reports a bowl as its crafting remainder.
