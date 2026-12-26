---
title: "Assign a custom rarity"
topic_id: addon.custom-rarity.assign
kind: guide
addon_id: custom-rarity
section: Addons
folders:
  - startup_scripts
examples:
  - addon.custom-rarity.assign.example1
---

Requires [RarityJS 1.1.7](https://www.curseforge.com/minecraft/mc-mods/custom-rarity/files/9017112).

`kubejs/startup_scripts/custom-rarity_assign.js`

Install ApocalypseLib 1.2.0 for this example.

## Syntax

`event.addRarity(name, color)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `name` | `'HARVEST'` | Name used to identify the entry. |
| `color` | `'gold'` | Colour used for rendering. |

`event.setRarity(itemId, name)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `itemId` | `'minecraft:diamond_hoe'` | Item whose rarity will change. |
| `name` | `'HARVEST'` | Name used to identify the entry. |

`event.addRarity(name, color)` defines the rarity. `event.setRarity(itemId, name)` assigns it to the selected item.

## Example

```javascript
// Register a rarity and apply it to a single item.
RarityJSEvents.register(event => {
	// Name the rarity and set its text color.
	event.addRarity('HARVEST', 'gold')
	// Select the diamond hoe and assign the new rarity.
	event.setRarity('minecraft:diamond_hoe', 'HARVEST')
})
```

## What it does

A diamond hoe reports HARVEST as its rarity. An iron hoe stays COMMON.
