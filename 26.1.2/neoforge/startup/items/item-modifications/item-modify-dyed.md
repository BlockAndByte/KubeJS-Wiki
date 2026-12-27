---
title: Set a default leather dye
topic_id: core.startup.item-modify-dyed
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.item-modify-dyed.example
section: Startup scripts
related:
  - core.startup.item-modify-lock
  - core.startup.item-modify-loot
  - core.startup.item-modify-seed
  - core.startup.item-modify-map-color
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.modify(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:leather_leggings'` | Selects the entries to modify. |
| `callback` | `item => { … }` | Receives the selected entry so its properties can be changed. |

Assign a hexadecimal RGB number to `item.dyedColor` to set the default dye.

## Example

```javascript
// Change item defaults during startup.
ItemEvents.modification(event => {
	// Select minecraft:leather_leggings and apply the changes in the callback.
	event.modify('minecraft:leather_leggings', item => {
		item.dyedColor = 0x12ab34
	})
})
```

To combine settings for `minecraft:leather_leggings`, add these lines at the start of the `item => { … }` callback.

- `item.glintOverride = true`
- `item.rarity = 'epic'`

## What it does

New leather leggings store dye color `#12AB34`.
