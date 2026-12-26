---
title: "Set a food trait’s decay modifier"
topic_id: addon.kubejs-tfc.set-a-food-trait-s-decay-modifier
kind: guide
addon_id: kubejs-tfc
section: Addons
folders:
  - startup_scripts
examples:
  - addon.kubejs-tfc.set-a-food-trait-s-decay-modifier.example1
---

Requires [KubeJS TFC 2.1.0](overview.md).

Save this in `kubejs/startup_scripts/kubejs-tfc_set-a-food-trait-s-decay-modifier.js`. Restart Minecraft.

## Syntax

`event.create(id).decayModifier(factor).tooltipKey(value).tooltipText(value)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:air_dried'` | Registry name for the new entry. |
| `factor` | `0.5` | Multiplier applied to the original value. |
| `tooltipKey.value` | `'food_trait.kubejs.dry'` | Translation key for the tooltip. |
| `tooltipText.value` | `'Air dried'` | Text displayed in the tooltip. |

`event.create(id).decayModifierSupplier(callback).tooltipText(value)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:lightly_salted'` | Registry name for the new entry. |
| `callback` | `() => { … }` | Supplies the multiplier used when calculating decay. |
| `value` | `'Lightly salted'` | Text displayed in the tooltip. |

`decayModifier(factor)` takes a number. `decayModifierSupplier(callback)` reads the factor from a function.

## Example

```javascript
// Register two food traits with different decay modifiers.
StartupEvents.registry('tfc:food_trait', event => {
	// Give the first trait an explicit translation key.
	event.create('kubejs:air_dried')
		.decayModifier(0.5)
		.tooltipKey('food_trait.kubejs.dry')
		.tooltipText('Air dried')
	// Supply the second modifier through a callback and let TFC choose the key.
	event.create('kubejs:lightly_salted')
		.decayModifierSupplier(() => 0.75)
		.tooltipText('Lightly salted')
})
```

## What it does

The registered traits returned 0.5 and 0.75. The first tooltip used the supplied translation key. The second used `tooltip.food_trait.kubejs.lightly_salted`. Registering a trait does not apply it to food.
