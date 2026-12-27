---
title: Set capacitor values
topic_id: addon.kubejs-enderio.enderio-capacitor
kind: guide
addon_id: kubejs-enderio
folders:
  - startup_scripts
examples:
  - addon.kubejs-enderio.enderio-capacitor.example
section: Addons
---

**Folder** [`kubejs/startup_scripts/`](../../startup/index.md)

Restart Minecraft after saving this item registration.

## Syntax

`event.create(id, type).displayName(text).baseValue(value).modifierValue(modifier, value)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:sample_capacitor'` | Registry name for the new entry. |
| `type` | `'enderio:capacitor'` | Selects the builder type. |
| `text` | `'Example Capacitor'` | Name shown in game for the registered entry. |
| `baseValue.value` | `2` | Starting value before modifiers are applied. |
| `modifier` | `CapacitorModifier.ENERGY_CAPACITY` | Identifies the modifier whose value is set. |
| `modifierValue.value` | `3` | Amount applied by the modifier. |

`modifierValue(modifier, value)` Set the energy capacity modifier separately from the capacitor’s base value.

## Example

```javascript
// Register a custom Ender IO capacitor.
// Target the item registry and use the callback to register entries.
StartupEvents.registry('item', event => {
	// Set the base value and override energy capacity.
	// Give the entry its ID first, then select the builder type.
	event.create('kubejs:sample_capacitor', 'enderio:capacitor')
		.displayName('Example Capacitor')
		.baseValue(2)
		// Modifier, value.
		.modifierValue(CapacitorModifier.ENERGY_CAPACITY, 3)
})
```

## What it does

The item stores a base value of 2 and an energy capacity modifier of 3. These values describe the capacitor. A powered SAG Mill processed four cobblestone with this capacitor. Starting from 50,000 energy, it had 40,400 left at the same checkpoint as the mill using a double-layer capacitor. The basic capacitor mill still had three cobblestone waiting and 47,540 energy left. The test measured processing and energy use. It did not measure the maximum buffer size.
