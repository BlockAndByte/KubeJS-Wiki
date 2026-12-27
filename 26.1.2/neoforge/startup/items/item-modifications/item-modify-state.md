---
title: Set default block properties
topic_id: core.startup.item-modify-state
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.item-modify-state.example
section: Startup scripts
related:
  - core.startup.item-modify-bucket
  - core.startup.item-modify-resist
  - core.startup.item-modify-data
  - core.startup.item-modify-model
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.modify(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:spruce_stairs'` | Selects the entries to modify. |
| `callback` | `item => { … }` | Receives the selected entry so its properties can be changed. |

Set `item.blockStateProperties` to `{ facing: 'west' }` inside the modification callback to change the default for new stacks.

## Example

```javascript
// Change item defaults during startup.
ItemEvents.modification(event => {
	// Select minecraft:spruce_stairs and apply the changes in the callback.
	event.modify('minecraft:spruce_stairs', item => {
		item.blockStateProperties = { facing: 'west' }
	})
})
```

To combine settings for `minecraft:spruce_stairs`, add these lines at the start of the `item => { … }` callback.

- `item.glintOverride = true`
- `item.rarity = 'epic'`

## What it does

The spruce stairs item stores `west` for the facing property.
