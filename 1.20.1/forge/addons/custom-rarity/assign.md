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

## What it does

Requires ApocalypseLib 1.2.0. A diamond hoe reports HARVEST as its rarity. An iron hoe stays COMMON.

```javascript
// Register a rarity and apply it to a single item.
RarityJSEvents.register(event => {
	// Name the rarity and set its text color.
	event.addRarity('HARVEST', 'gold')
	// Select the diamond hoe and assign the new rarity.
	event.setRarity('minecraft:diamond_hoe', 'HARVEST')
})
```
