---
title: Set a default base color
topic_id: core.startup.item-modify-base
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.item-modify-base.example
section: Startup scripts
related:
  - core.startup.item-modify-item-name
  - core.startup.item-modify-components
  - core.startup.item-modify-lock
  - core.startup.item-modify-loot
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.modify(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:shield'` | Selects the entries to modify. |
| `callback` | `item => { … }` | Receives the selected entry so its properties can be changed. |

Set `item.baseColor` to `'red'` inside the modification callback to change the default for new stacks.

## Example

```javascript
// Change item defaults during startup.
ItemEvents.modification(event => {
	// Select minecraft:shield and apply the changes in the callback.
	event.modify('minecraft:shield', item => {
		item.baseColor = 'red'
	})
})
```

To combine settings for `minecraft:shield`, add these lines at the start of the `item => { … }` callback.

- `item.glintOverride = true`
- `item.rarity = 'epic'`

## What it does

The shield’s base color is red.
