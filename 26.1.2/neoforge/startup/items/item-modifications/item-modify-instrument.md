---
title: Set a goat horn instrument
topic_id: core.startup.item-modify-instrument
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.item-modify-instrument.example
section: Startup scripts
related:
  - core.startup.item-modify-map-color
  - core.startup.item-modify-repair-cost
  - core.startup.item-modify-note
  - core.startup.item-modify-block-data
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.modify(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:goat_horn'` | Selects the entries to modify. |
| `callback` | `item => { … }` | Receives the selected entry so its properties can be changed. |

Set `item.instrument` to `'minecraft:ponder_goat_horn'` inside the modification callback to change the default for new stacks.

## Example

```javascript
// Change item defaults during startup.
ItemEvents.modification(event => {
	// Select minecraft:goat_horn and apply the changes in the callback.
	event.modify('minecraft:goat_horn', item => {
		item.instrument = 'minecraft:ponder_goat_horn'
	})
})
```

To combine settings for `minecraft:goat_horn`, add these lines at the start of the `item => { … }` callback.

- `item.glintOverride = true`
- `item.rarity = 'epic'`

## What it does

The goat horn’s instrument component references `minecraft:ponder_goat_horn`.
