---
title: Tint an item texture
topic_id: core.startup.tint-an-item-texture
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.tint-an-item-texture.example
section: Startup scripts
related:
  - core.startup.model-properties
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.create(id).texture(texture).color(color)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'blue_paper'` | Registry name for the new entry. |
| `texture` | `'minecraft:item/paper'` | Resource location of the texture. |
| `color` | `0x477bff` | Colour used for rendering. |

## Example

```javascript
// Target the item registry and use the callback to register entries.
StartupEvents.registry('item', event => {
	// Register blue_paper with the settings below.
	event.create('blue_paper').texture('minecraft:item/paper').color(0x477bff)
})
```

### Example with optional settings

Replace `event.create('blue_paper')` with the following expression. Keep the rest of the chain in place.

`event.create('blue_paper').rarity('rare').fireResistant(true).glow(true).maxStackSize(8)`

- `.rarity('rare')` Uses the rare item name color.
- `.fireResistant(true)` Protects the dropped item from fire.
- `.glow(true)` Adds an enchantment glint.
- `.maxStackSize(8)` Limits a stack to eight items.

## What it does

Registers `kubejs:blue_paper` using the vanilla paper texture with a blue tint. The tint appears in the hotbar and when the item is held. Restart Minecraft, then run `/give @s kubejs:blue_paper` to see it.
