---
title: Change block properties
topic_id: core.startup.change-block-properties
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.change-block-properties.example
section: Startup scripts
related:
  - core.startup.block-modify-resistance
  - core.startup.block-modify-hardness
  - core.startup.block-modify-sound
  - core.startup.block-modify-friction
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.modify(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:dirt'` | Selects the entries to modify. |
| `callback` | `block => { … }` | Receives the selected entry so its properties can be changed. |

Inside the modification callback, set `block.destroySpeed` to `2` and `block.explosionResistance` to `3`.

## Example

```javascript
// Modify the registered content configured below.
BlockEvents.modification(event => {
	// Modify the matching content using the callback below.
	// Select minecraft:dirt and apply the changes in the callback.
	event.modify('minecraft:dirt', block => {
		block.destroySpeed = 2
		block.explosionResistance = 3
	})
})
```

To combine settings for `minecraft:dirt`, add this line at the start of the `block => { … }` callback.

- `block.soundType = 'wood'`

## What it does

Sets dirt destruction speed to 2 and explosion resistance to 3.

For a new block, [set hardness during registration](../block-registration/block-hardness.md).
