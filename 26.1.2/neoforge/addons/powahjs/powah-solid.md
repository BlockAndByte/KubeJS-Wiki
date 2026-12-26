---
title: Read a solid coolant
topic_id: addon.powahjs.powah-solid
kind: guide
addon_id: powahjs
folders:
  - server_scripts
examples:
  - addon.powahjs.powah-solid.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Inspect the amount and temperature of blue ice.

## Syntax

`Powah.getSolidCoolant(itemId)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `itemId` | `'minecraft:blue_ice'` | Item to look up in the solid coolant registry. |

`ice.amount()`

`ice.temperature()`

`Powah.getSolidCoolant(itemId)` looks up a coolant by item. Read `amount()` and `temperature()` on the result.

## Example

```javascript
// Read reactor coolant data when a player joins.
PlayerEvents.loggedIn(event => {
	// Get the settings for blue ice.
	const ice = Powah.getSolidCoolant('minecraft:blue_ice')
	console.info('Blue ice coolant ' + ice.amount() + '/' + ice.temperature())
})
```

## What it does

Blue ice reported an amount of 568 and a temperature of minus 17 in the tested configuration.
