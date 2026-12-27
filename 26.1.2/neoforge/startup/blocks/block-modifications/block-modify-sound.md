---
title: Change block sounds
topic_id: core.startup.block-modify-sound
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-modify-sound.example
section: Startup scripts
related:
  - core.startup.block-modify-hardness
  - core.startup.change-block-properties
  - core.startup.block-modify-friction
  - core.startup.block-modify-tool
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.modify(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:black_glazed_terracotta'` | Selects the entries to modify. |
| `callback` | `block => { … }` | Receives the selected entry so its properties can be changed. |

Inside the modification callback, set `block.soundType` to `'wood'`.

## Example

```javascript
// Modify the registered content configured below.
BlockEvents.modification(event => {
	// Modify the matching content using the callback below.
	// Select minecraft:black_glazed_terracotta and apply the changes in the callback.
	event.modify('minecraft:black_glazed_terracotta', block => {
		block.soundType = 'wood'
	})
})
```

To combine settings for `minecraft:black_glazed_terracotta`, add these lines at the start of the `block => { … }` callback.

- `block.destroySpeed = 4`
- `block.explosionResistance = 18`

## What it does

Black glazed terracotta returns `minecraft:block.wood.break` for its break sound.

For a new block, [choose a sound group during registration](../block-sounds/block-sound.md).
