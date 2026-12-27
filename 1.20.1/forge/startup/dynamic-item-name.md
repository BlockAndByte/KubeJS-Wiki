---
title: "Name an item based on damage"
topic_id: core.startup.dynamic-item-name
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.dynamic-item-name.example1
---

Save this in `kubejs/startup_scripts/dynamic-item-name.js`. Restart the server.

## Syntax

`event.create(id).maxDamage(durability).glow(enabled).fireResistant(enabled).name(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'charge'` | Registry name for the new entry. |
| `durability` | `12` | Maximum damage the item can take before it breaks. |
| `glow.enabled` | `true` | Controls whether the item displays a glint. |
| `fireResistant.enabled` | `false` | Controls whether the item resists fire damage. |
| `callback` | `stack => { … }` | Calculates the name shown for the current stack. |

`.name(callback)` receives the current stack and returns the display component.

## Example

```javascript
// Choose the item registry and provide its callback.
StartupEvents.registry('item', event => {
	// Make a glowing item with twelve durability.
	event.create('charge').maxDamage(12).glow(true).fireResistant(false)
		.name(stack => Text.of(stack.damaged ? 'Used' : 'Full'))
})
```

### Example with optional settings

Replace `event.create('charge')` with the following expression. Keep the rest of the chain in place.

`event.create('charge').rarity('rare')`

- `.rarity('rare')` Uses the rare item name color.

## What it does

The item name changed from Full to Used after three damage points.
