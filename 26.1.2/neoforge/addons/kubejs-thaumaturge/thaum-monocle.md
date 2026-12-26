---
title: Register a golem accessory
topic_id: addon.kubejs-thaumaturge.thaum-monocle
kind: guide
addon_id: kubejs-thaumaturge
folders:
  - startup_scripts
examples:
  - addon.kubejs-thaumaturge.thaum-monocle.example
section: Addons
---

**Folder** [`kubejs/startup_scripts/`](../../startup/index.md)

Restart Minecraft after adding this script. It registers a monocle in the eyes group.

## Syntax

`event.create(id, type).displayName(text).group(group).health(health).armor(armor).rangeFactor(rangeFactor).speedFactor(speedFactor).regenFactor(regenFactor).killCredit(enabled).noRender()`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:brass_monocle'` | The registry name for the new entry. |
| `type` | `'thaumaturge:golem_accessory'` | Selects the builder type. |
| `text` | `'Brass Monocle'` | Name shown in game for the registered entry. |
| `group` | `'thaumaturge:eyes'` | Identifies the accessory group that accepts the monocle. |
| `health` | `9` | Health bonus supplied by the accessory. |
| `armor` | `4` | Armor points provided by the item. |
| `rangeFactor` | `1.5` | Multiplier applied to the wearer’s range. |
| `speedFactor` | `1.25` | Movement speed multiplier while on the block. |
| `regenFactor` | `2` | Multiplier applied to the wearer’s regeneration. |
| `enabled` | `true` | Controls whether the wearer receives credit for kills. |

## Example

```javascript
// Register a golem accessory when the game starts.
// Target the minecraft:item registry and use the callback to register entries.
StartupEvents.registry('minecraft:item', event => {
	// Create a monocle that adds health, armor and range.
	// Give the entry its ID first, then select the builder type.
	event.create('kubejs:brass_monocle', 'thaumaturge:golem_accessory')
		.displayName('Brass Monocle')
		.group('thaumaturge:eyes')
		.health(9)
		.armor(4)
		.rangeFactor(1.5)
		.speedFactor(1.25)
		.regenFactor(2)
		.killCredit(true)
		.noRender()
})
```

## What it does

The item stacks to one. Its accessory data adds nine health and four armor, sets range to 1.5 times normal, speed to 1.25 and regeneration to twice normal, and enables kill credit. The item and its accessory mapping use the same identifier. Supply your own item texture for a finished pack.
