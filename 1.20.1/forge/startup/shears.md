---
title: "Set custom shears durability"
topic_id: core.startup.shears
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.shears.example1
---

Save this in `kubejs/startup_scripts/shears.js`. Restart the server.

## Syntax

`event.create(id, type).maxDamage(uses)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'durable_shears'` | Registry name for the new entry. |
| `type` | `'shears'` | Selects the builder type. |
| `uses` | `238` | Total durability of the tool. |

`.maxDamage(uses)` gives the newly registered shears explicit durability.

## Example

```javascript
// Select the item registry and supply its callback.
StartupEvents.registry('item', event => {
	// Give the item ID and shears type before setting durability.
	event.create('durable_shears', 'shears').maxDamage(238)
})
```

### Example with optional settings

Replace `event.create('durable_shears', 'shears')` with the following expression. Keep the rest of the chain in place.

`event.create('durable_shears', 'shears').rarity('rare').fireResistant().glow(true)`

- `.rarity('rare')` Uses the rare item name color.
- `.fireResistant()` Protects the dropped item from fire.
- `.glow(true)` Adds an enchantment glint.

## What it does

Shears created without a durability setting reported zero maximum damage. Explicitly setting it to 238 gave the second pair 238 durability.
