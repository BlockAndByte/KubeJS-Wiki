---
title: Set a default map color
topic_id: core.startup.item-modify-map-color
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.item-modify-map-color.example
section: Startup scripts
related:
  - core.startup.item-modify-dyed
  - core.startup.item-modify-seed
  - core.startup.item-modify-repair-cost
  - core.startup.item-modify-instrument
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.modify(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:filled_map'` | Selects the entries to modify. |
| `callback` | `item => { … }` | Receives the selected entry so its properties can be changed. |

Set `item.mapItemColor` to `0x12ab34` inside the modification callback to change the default for new stacks.

## Example

```javascript
// Change item defaults during startup.
ItemEvents.modification(event => {
	// Select minecraft:filled_map and apply the changes in the callback.
	event.modify('minecraft:filled_map', item => {
		item.mapItemColor = 0x12ab34
	})
})
```

To combine settings for `minecraft:filled_map`, add these lines at the start of the `item => { … }` callback.

- `item.glintOverride = true`
- `item.rarity = 'epic'`

## What it does

The filled map’s color component stores `#12AB34` as `1223476`.
