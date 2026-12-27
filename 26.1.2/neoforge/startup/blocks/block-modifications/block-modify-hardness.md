---
title: Change block hardness
topic_id: core.startup.block-modify-hardness
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-modify-hardness.example
section: Startup scripts
related:
  - core.startup.block-modify-name
  - core.startup.block-modify-resistance
  - core.startup.change-block-properties
  - core.startup.block-modify-sound
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.modify(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:green_glazed_terracotta'` | Selects the entries to modify. |
| `callback` | `block => { … }` | Receives the selected entry so its properties can be changed. |

Inside the modification callback, set `block.destroySpeed` to `4`.

## Example

```javascript
// Modify the registered content configured below.
BlockEvents.modification(event => {
	// Modify the matching content using the callback below.
	// Select minecraft:green_glazed_terracotta and apply the changes in the callback.
	event.modify('minecraft:green_glazed_terracotta', block => {
		block.destroySpeed = 4
	})
})
```

To combine settings for `minecraft:green_glazed_terracotta`, add these lines at the start of the `block => { … }` callback.

- `block.explosionResistance = 18`
- `block.soundType = 'wood'`

## What it does

Green glazed terracotta reports a destroy speed of 4.
