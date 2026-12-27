---
title: "Set the durability bar width"
topic_id: core.startup.item-bar-width
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.item-bar-width.example1
---

Save this in `kubejs/startup_scripts/item-bar-width.js`. Restart the server.

## Syntax

`event.create(id).maxDamage(durability).glow(enabled).fireResistant(enabled).barWidth(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'charge'` | Registry name for the new entry. |
| `durability` | `12` | Maximum damage the item can take before it breaks. |
| `glow.enabled` | `true` | Controls whether the item displays a glint. |
| `fireResistant.enabled` | `false` | Controls whether the item resists fire damage. |
| `callback` | `stack => { … }` | Returns the displayed width of the durability bar. |

`.barWidth(callback)` returns the requested bar width for the stack.

## Example

```javascript
// Choose the item registry and provide its callback.
StartupEvents.registry('item', event => {
	// Make a glowing item with twelve durability.
	event.create('charge').maxDamage(12).glow(true).fireResistant(false)
		.barWidth(stack => 7)
})
```

### Example with optional settings

Replace `event.create('charge')` with the following expression. Keep the rest of the chain in place.

`event.create('charge').rarity('rare')`

- `.rarity('rare')` Uses the rare item name color.

## What it does

The damaged stack reported a bar width of seven.
