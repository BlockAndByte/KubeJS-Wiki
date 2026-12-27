---
title: Change a block light level
topic_id: core.startup.block-modify-light
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-modify-light.example
section: Startup scripts
related:
  - core.startup.block-modify-jump
  - core.startup.block-modify-speed
  - core.startup.block-modify-name
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.modify(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:gray_glazed_terracotta'` | Selects the entries to modify. |
| `callback` | `block => { … }` | Receives the selected entry so its properties can be changed. |

Inside the modification callback, set `block.lightEmission` to `11`.

## Example

```javascript
// Modify the registered content configured below.
BlockEvents.modification(event => {
	// Modify the matching content using the callback below.
	// Select minecraft:gray_glazed_terracotta and apply the changes in the callback.
	event.modify('minecraft:gray_glazed_terracotta', block => {
		block.lightEmission = 11
	})
})
```

To combine settings for `minecraft:gray_glazed_terracotta`, add these lines at the start of the `block => { … }` callback.

- `block.destroySpeed = 4`
- `block.explosionResistance = 18`
- `block.soundType = 'wood'`

## What it does

The default gray glazed terracotta state emits light level 11.
