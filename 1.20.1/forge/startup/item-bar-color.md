---
title: "Set the durability bar color"
topic_id: core.startup.item-bar-color
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.item-bar-color.example1
---

Save this in `kubejs/startup_scripts/item-bar-color.js`. Restart the server.

## Syntax

`event.create(id).maxDamage(durability).glow(enabled).fireResistant(enabled).barColor(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'charge'` | Registry name for the new entry. |
| `durability` | `12` | Maximum damage the item can take before it breaks. |
| `glow.enabled` | `true` | Controls whether the item displays a glint. |
| `fireResistant.enabled` | `false` | Controls whether the item resists fire damage. |
| `callback` | `stack => { … }` | Returns the colour of the durability bar. |

`.barColor(callback)` receives the stack and returns a color for its durability bar.

## Example

```javascript
// Choose the item registry and provide its callback.
StartupEvents.registry('item', event => {
	// Make a glowing item with twelve durability.
	event.create('charge').maxDamage(12).glow(true).fireResistant(false)
		.barColor(stack => Color.of(0xff0000))
})
```

### Example with optional settings

Replace `event.create('charge')` with the following expression. Keep the rest of the chain in place.

`event.create('charge').rarity('rare')`

- `.rarity('rare')` Uses the rare item name color.

## What it does

The damaged item reported a visible bar with RGB value `0xff0000`.

## Issues

> Returning a bare number from the color callback caused a type error. Return a color object with `Color.of`.
