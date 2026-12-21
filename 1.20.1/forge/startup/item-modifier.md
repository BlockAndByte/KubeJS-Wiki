---
title: "Give a held item a luck bonus"
topic_id: core.startup.item-modifier
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.item-modifier.example1
---

Save this in `kubejs/startup_scripts/item-modifier.js`. Restart the server.

## Syntax

`.modifyAttribute(attribute, modifierId, amount, operation)` identifies the modifier with a resource ID. The amount here adds three luck.

## Example

```javascript
// Choose the item registry and provide its callback.
StartupEvents.registry('item', event => {
	// Register the charm item.
	event.create('charm')
		// Supply the luck attribute ID, modifier ID, amount and additive operation.
		.modifyAttribute('minecraft:generic.luck','kubejs:charm_luck',3,'addition')
})
```

## What it does

The charm provided three luck in the main hand and zero in the off hand. Separate checks found the helmet bonus in the head slot and the pickaxe bonus in the main hand.
