---
title: Set durability bar width
topic_id: core.startup.item-width
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.item-width.example
section: Startup scripts
related:
  - core.startup.item-component
  - core.startup.item-lifespan
  - core.startup.item-gaze
  - core.startup.item-piglin
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.create(id).maxDamage(durability).barWidth(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:item_width'` | Registry name for the new entry. |
| `durability` | `60` | Maximum damage the item can take before it breaks. |
| `callback` | `stack => { … }` | Returns the displayed width of the durability bar. |

`.maxDamage(60)` gives the item durability. `.barWidth(callback)` receives the stack and returns the bar width.

## Example

```javascript
// Target the item registry and use the callback to register entries.
StartupEvents.registry('item', event => {
	// Register kubejs:item_width with the settings below.
	event
		.create('kubejs:item_width')
		.maxDamage(60)
		.barWidth(stack => 8)
})
```

### Example with optional settings

Replace `event.create('kubejs:item_width')` with the following expression. Keep the rest of the chain in place.

`event.create('kubejs:item_width').rarity('rare').fireResistant(true).glow(true)`

- `.rarity('rare')` Uses the rare item name color.
- `.fireResistant(true)` Protects the dropped item from fire.
- `.glow(true)` Adds an enchantment glint.

## What it does

The bar width callback returns 8 for the registered item.
