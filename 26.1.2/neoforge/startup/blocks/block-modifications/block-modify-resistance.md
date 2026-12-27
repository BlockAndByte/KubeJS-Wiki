---
title: Change blast resistance
topic_id: core.startup.block-modify-resistance
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-modify-resistance.example
section: Startup scripts
related:
  - core.startup.block-modify-speed
  - core.startup.block-modify-name
  - core.startup.block-modify-hardness
  - core.startup.change-block-properties
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.modify(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:red_glazed_terracotta'` | Selects the entries to modify. |
| `callback` | `block => { … }` | Receives the selected entry so its properties can be changed. |

Inside the modification callback, set `block.explosionResistance` to `18`.

## Example

```javascript
// Modify the registered content configured below.
BlockEvents.modification(event => {
	// Modify the matching content using the callback below.
	// Select minecraft:red_glazed_terracotta and apply the changes in the callback.
	event.modify('minecraft:red_glazed_terracotta', block => {
		block.explosionResistance = 18
	})
})
```

To combine settings for `minecraft:red_glazed_terracotta`, add these lines at the start of the `block => { … }` callback.

- `block.destroySpeed = 4`
- `block.soundType = 'wood'`

## What it does

Red glazed terracotta reports blast resistance 18.
