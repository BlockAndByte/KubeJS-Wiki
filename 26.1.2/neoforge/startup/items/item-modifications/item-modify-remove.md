---
title: Remove a default component
topic_id: core.startup.item-modify-remove
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.item-modify-remove.example
section: Startup scripts
related:
  - core.startup.item-modify-unbreakable
  - core.startup.item-modify-read
  - core.startup.item-modify-item-name
  - core.startup.item-modify-components
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`ItemEvents.modification(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ItemEvents.modification` fires. |

`item.removeComponent(removeComponent)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `removeComponent` | `'minecraft:repairable'` | Identifier of the component to remove. |

## Example

```javascript
// Change item defaults during startup.
ItemEvents.modification(event => {
	// Select minecraft:golden_shovel and apply the changes in the callback.
	event.modify('minecraft:golden_shovel', item => {
		item.removeComponent('minecraft:repairable')
	})
})
```

To combine settings for `minecraft:golden_shovel`, add these lines at the start of the `item => { … }` callback.

- `item.maxDamage = 505`
- `item.repairCost = 5`

## What it does

A new golden shovel has no repairable component.
