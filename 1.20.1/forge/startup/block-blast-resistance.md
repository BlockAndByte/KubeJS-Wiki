---
title: "Change a block\u2019s blast resistance"
topic_id: core.startup.block-blast-resistance
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-blast-resistance.example1
---

Save this in `kubejs/startup_scripts/block-blast-resistance.js`. Restart the server.

## Syntax

`block.explosionResistance` changes the existing stone block. Run only one resistance example at a time because both set the same field.

## Example

```javascript
// Change how much explosion damage stone resists.
BlockEvents.modification(event => {
	// Select vanilla stone and set its blast resistance to 15.
	event.modify('minecraft:stone', block => {
		block.explosionResistance = 15
	})
})
```

To combine settings for `minecraft:stone`, add these lines at the start of the `block => { … }` callback.

- `block.destroySpeed = 4`
- `block.soundType = 'wood'`

## What it does

Stone reported blast resistance 15 after startup. Granite kept its original value of six. This property controls resistance to explosions. Mining hardness is a separate setting.
