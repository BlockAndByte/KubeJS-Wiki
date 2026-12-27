---
title: "Set item texture layers"
topic_id: core.startup.layered-model
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.layered-model.example1
---

Save this in `kubejs/startup_scripts/layered-model.js`. Restart the server.

## Syntax

`event.create(id).parentModel(parentModel).texture(texture).texture(layer, id).color(index, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `create.id` | `'garden'` | Registry name for the new entry. |
| `parentModel` | `'minecraft:item/handheld'` | Existing model whose settings are inherited. |
| `texture` | `'minecraft:item/diamond_hoe'` | Resource location of the texture. |
| `layer` | `'layer1'` | Model layer that receives this texture. |
| `texture.id` | `'minecraft:item/stick'` | Resource identifier of the texture to use. |
| `index` | `1` | Tint layer to which this colour applies. |
| `callback` | `(stack,index) => { … }` | Returns the tint to apply to the rendered layer. |

`.texture(layer, id)` assigns another texture above the base layer.

## Example

```javascript
// Select the item registry and supply its callback.
StartupEvents.registry('item', event => {
	// Register a handheld item.
	event.create('garden').parentModel('minecraft:item/handheld')
		.texture('minecraft:item/diamond_hoe')
		// Set the second texture layer to the stick resource.
		.texture('layer1','minecraft:item/stick')
		// Tint layer one red using the stack and layer index.
		.color(1,(stack,index) => Color.of(0xff0000))
})
```

### Example with optional settings

Replace `event.create('garden')` with the following expression. Keep the rest of the chain in place.

`event.create('garden').rarity('rare').fireResistant().glow(true).maxStackSize(8)`

- `.rarity('rare')` Uses the rare item name color.
- `.fireResistant()` Protects the dropped item from fire.
- `.glow(true)` Adds an enchantment glint.
- `.maxStackSize(8)` Limits a stack to eight items.

## What it does

The client loaded the handheld parent, a diamond hoe on layer zero and a stick on layer one. The tint callback for layer one returned red.
