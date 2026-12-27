---
title: "Change a block\u2019s translation key"
topic_id: core.startup.block-name-key
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-name-key.example1
---

Save this in `kubejs/startup_scripts/block-name-key.js`. Restart the server.

## Syntax

`event.modify(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:stone'` | Selects the entries to modify. |
| `callback` | `block => { … }` | Receives the selected entry so its properties can be changed. |

## Example

```javascript
// Change an existing block during startup.
BlockEvents.modification(event => {
	// Select stone and supply the property changes.
	event.modify('minecraft:stone', block => {
		// Use the translation key for granite.
		block.nameKey = 'block.minecraft.granite'
	})
})
```

To combine settings for `minecraft:stone`, add these lines at the start of the `block => { … }` callback.

- `block.destroySpeed = 4`
- `block.explosionResistance = 18`
- `block.soundType = 'wood'`

## What it does

The stone block reported the granite translation key. The selected block was still stone.
