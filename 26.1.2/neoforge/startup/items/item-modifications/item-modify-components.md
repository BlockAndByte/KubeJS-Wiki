---
title: Set a component directly
topic_id: core.startup.item-modify-components
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.item-modify-components.example
section: Startup scripts
related:
  - core.startup.item-modify-remove
  - core.startup.item-modify-item-name
  - core.startup.item-modify-base
  - core.startup.item-modify-lock
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`ItemEvents.modification(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ItemEvents.modification` fires. |

`item.set(key, value)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `key` | `'minecraft:enchantment_glint_override'` | Key to look up or store. |
| `value` | `true` | Replacement value to store. |

`item.set('minecraft:enchantment_glint_override', true)` Component, value.

## Example

```javascript
// Change item defaults during startup.
ItemEvents.modification(event => {
	// Select minecraft:rabbit_foot and apply the changes in the callback.
	event.modify('minecraft:rabbit_foot', item => {
		// Component, value.
		item.set('minecraft:enchantment_glint_override', true)
	})
})
```

To combine settings for `minecraft:rabbit_foot`, add this line at the start of the `item => { … }` callback.

- `item.rarity = 'epic'`

## What it does

New rabbit foot stacks report a glint.
