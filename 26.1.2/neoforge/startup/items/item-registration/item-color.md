---
title: Choose a durability bar color
topic_id: core.startup.item-color
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.item-color.example
section: Startup scripts
related:
  - core.startup.item-snow-check
  - core.startup.item-remainder
  - core.startup.item-jukebox
  - core.startup.item-rarity
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.create(id).maxDamage(durability).barColor(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:item_color'` | Registry name for the new entry. |
| `durability` | `60` | Maximum damage the item can take before it breaks. |
| `callback` | `stack => { … }` | Returns the colour of the durability bar. |

`Color.rgba(red, green, blue, alpha)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `red` | `0` | Intensity of the red channel. |
| `green` | `255` | Intensity of the green channel. |
| `blue` | `0` | Intensity of the blue channel. |
| `alpha` | `255` | Opacity of the colour. |

`.barColor(callback)` takes a function that receives the stack and returns a KubeJS color. Here `Color.rgba(red, green, blue, alpha)` supplies opaque green.

## Example

```javascript
// Target the item registry and use the callback to register entries.
StartupEvents.registry('item', event => {
	// Register kubejs:item_color with the settings below.
	event
		.create('kubejs:item_color')
		.maxDamage(60)
		// Red, green, blue, alpha.
		.barColor(stack => Color.rgba(0, 255, 0, 255))
})
```

### Example with optional settings

Replace `event.create('kubejs:item_color')` with the following expression. Keep the rest of the chain in place.

`event.create('kubejs:item_color').rarity('rare').fireResistant(true).glow(true)`

- `.rarity('rare')` Uses the rare item name color.
- `.fireResistant(true)` Protects the dropped item from fire.
- `.glow(true)` Adds an enchantment glint.

## What it does

The color callback returns green (`65280` or `#00FF00`). Return a KubeJS color such as `Color.rgba(0, 255, 0, 255)`.

## Issues

> Returning the number `0x00FF00` from the callback raised a `ClassCastException` when the bar color was queried.
