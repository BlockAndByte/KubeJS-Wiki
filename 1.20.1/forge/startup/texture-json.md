---
title: "Set item textures with JSON"
topic_id: core.startup.texture-json
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.texture-json.example1
---

Save this in `kubejs/startup_scripts/texture-json.js`. Restart the server.

## Syntax

`event.create(id).textureJson(textures).color(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'gem'` | Registry name for the new entry. |
| `textures` | `{layer0:'minecraft:item/diamond'}` | Mapping of texture names to resources in the model. |
| `callback` | `(stack,index) => { … }` | Returns the tint to apply to the rendered layer. |

`.textureJson(textures)` maps layer names to texture IDs. The color callback takes the stack and tint index.

## Example

```javascript
// Select the item registry and supply its callback.
StartupEvents.registry('item', event => {
	// Use the vanilla diamond texture for the gem.
	event.create('gem').textureJson({layer0:'minecraft:item/diamond'})
		// Receive the item stack and layer index and return green.
		.color((stack,index) => Color.of(0x00ff00))
})
```

### Example with optional settings

Replace `event.create('gem')` with the following expression. Keep the rest of the chain in place.

`event.create('gem').rarity('rare').fireResistant().glow(true).maxStackSize(8)`

- `.rarity('rare')` Uses the rare item name color.
- `.fireResistant()` Protects the dropped item from fire.
- `.glow(true)` Adds an enchantment glint.
- `.maxStackSize(8)` Limits a stack to eight items.

## What it does

The registered item model used the diamond texture on layer zero. Its tint callback returned green.
