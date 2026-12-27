---
title: Set tool mining speed
topic_id: core.startup.tool-mining
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.tool-mining.example
section: Startup scripts
related:
  - core.startup.tool-drops
  - core.startup.tool-enchantability
  - core.startup.tool-durability
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`StartupEvents.registry(registry, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `registry` | `'item'` | Selects the registry to work with. |
| `callback` | `event => { … }` | Registers entries in the selected registry at startup. |

`event.create(id, type).modifyTier(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:tool_mining'` | Registry name for the new entry. |
| `type` | `'pickaxe'` | Selects the builder type. |
| `callback` | `tier => { … }` | Changes the properties of the selected tier. |

`tier.setSpeed(speed)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `speed` | `7.5` | Mining speed of the tool tier. |

Use `.modifyTier(callback)` on this item builder. The callback calls `tier.setSpeed(7.5)` before registration.

`tier.setSpeed(7.5)` Give the entry its ID first, then select the builder type.

## Example

```javascript
// Target the item registry and use the callback to register entries.
StartupEvents.registry('item', event => {
	// Register kubejs:tool_mining with the settings below.
	// Give the entry its ID first, then select the builder type.
	event.create('kubejs:tool_mining', 'pickaxe').modifyTier(tier => tier.setSpeed(7.5))
})
```

### Example with optional settings

Replace `event.create('kubejs:tool_mining', 'pickaxe')` with the following expression. Keep the rest of the chain in place.

`event.create('kubejs:tool_mining', 'pickaxe').rarity('rare').fireResistant(true).glow(true)`

- `.rarity('rare')` Uses the rare item name color.
- `.fireResistant(true)` Protects the dropped item from fire.
- `.glow(true)` Adds an enchantment glint.

## What it does

The pickaxe reports a destroy speed of 7.5 against vanilla stone.

`speed(value)` also sets the material's mining speed. A separate pickaxe configured with `speed(8.25)` reported a destroy speed of 8.25 against stone and the same attack speed as the default comparison pickaxe.

## Issues

> On KubeJS 26.1.2-8.0.8, setting `speedBaseline(-0.5)` did not change the attack-speed modifiers on either the tested pickaxe or sword. The reported attack speed also matched each unchanged comparison item.
