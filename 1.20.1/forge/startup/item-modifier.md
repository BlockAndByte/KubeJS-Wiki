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

`event.create(id).modifyAttribute(attribute, modifierId, amount, operation)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'charm'` | Registry name for the new entry. |
| `attribute` | `'minecraft:generic.luck'` | Attribute to modify. |
| `modifierId` | `'kubejs:charm_luck'` | Identifier used to distinguish and remove the modifier. |
| `amount` | `3` | Modifier magnitude interpreted according to the operation. |
| `operation` | `'addition'` | How the modifier changes the attribute. |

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
