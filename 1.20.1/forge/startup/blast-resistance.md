---
title: "Change blast resistance"
topic_id: core.startup.blast-resistance
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.blast-resistance.example1
---

Save this in `kubejs/startup_scripts/blast-resistance.js`. Restart the server.

## Syntax

`block.explosionResistance` changes the existing stone block. Run only one resistance example at a time because both set the same field.

## Example

```javascript
// Change an existing block.
BlockEvents.modification(event => {
	// Choose stone and supply the change callback.
	event.modify('minecraft:stone', block => {
		block.explosionResistance = 12
	})
})
```

To combine settings for `minecraft:stone`, add these lines at the start of the `block => { … }` callback.

- `block.destroySpeed = 4`
- `block.soundType = 'wood'`

## What it does

Stone reports an explosion resistance of 12. Cobblestone remains at 6.
