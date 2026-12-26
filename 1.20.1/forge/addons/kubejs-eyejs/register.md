---
title: "Register a structure eye"
topic_id: addon.kubejs-eyejs.register
kind: guide
addon_id: kubejs-eyejs
section: Addons
folders:
  - startup_scripts
examples:
  - addon.kubejs-eyejs.register.example1
---

Requires [EyeJS 1.0.0](https://www.curseforge.com/minecraft/mc-mods/kubejs-eyejs/files/8508438).

`kubejs/startup_scripts/kubejs-eyejs_register.js`

## Syntax

`event.create(id, type).structures(structures).trailColor(trailColor).maxStackSize(count)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'example:stronghold_eye'` | The registry name for the new entry. |
| `type` | `'eyejs:structure_eye'` | Selects the builder type. |
| `structures` | `'minecraft:stronghold'` | Structures included in the selection. |
| `trailColor` | `0x3366CC` | Colour of the trail left by the effect. |
| `count` | `8` | Largest number of items permitted in one stack. |

## Example

```javascript
// Register an eye for locating strongholds.
StartupEvents.registry('item', event => {
	// Give the item its ID and use the EyeJS structure eye builder.
	event.create('example:stronghold_eye', 'eyejs:structure_eye')
		.structures('minecraft:stronghold')
		.trailColor(0x3366CC)
		.maxStackSize(8)
})
```

## What it does

The item is fire resistant and stacks to eight. The script requests strongholds and a blue trail. Target search and trail rendering remain unverified. The Forge metadata reports 1.0.0 for CurseForge file 8508438.
