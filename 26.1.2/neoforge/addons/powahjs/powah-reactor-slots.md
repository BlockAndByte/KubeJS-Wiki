---
title: Restrict reactor catalysts to blocks
topic_id: addon.powahjs.powah-reactor-slots
kind: guide
addon_id: powahjs
folders:
  - server_scripts
examples:
  - addon.powahjs.powah-reactor-slots.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Use this example alone to replace the default catalyst rules for both reactor slots.

## Syntax

`PowahEvents.registerReactorCatalysts(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `PowahEvents.registerReactorCatalysts` fires. |

`event.disableDefaultCarbon()`

`event.disableDefaultRedstone()`

`event.disableDefaultCarbon()` clears the default carbon choices. `event.disableDefaultRedstone()` clears the default redstone choices.

Both `addCarbon` and `addRedstone` take an item ID, the catalyst amount and the temperature bonus in degrees Celsius.

## Example

```javascript
// Restrict reactor catalysts to two blocks.
PowahEvents.registerReactorCatalysts(event => {
	// Turn off the default carbon and redstone rules.
	event.disableDefaultCarbon()
	// Remove the default redstone choices before adding the block.
	event.disableDefaultRedstone()

	// Accept a coal block for carbon and a redstone block for redstone.
	// Item or tag, amount, temperature.
	event.addCarbon('minecraft:coal_block', 9, 180)
	// Item or tag, amount, temperature.
	event.addRedstone('minecraft:redstone_block', 9, 120)
})
```

## What it does

The basic reactor accepted coal blocks only in its carbon slot and redstone blocks only in its redstone slot. It stopped accepting sticks, coal and redstone dust. In JEI, open Reactor Catalysts to check both entries. The redstone block shows an amount of 9 and a temperature bonus of +120 °C. The coal block shows an amount of 9 and a bonus of +180 °C.
