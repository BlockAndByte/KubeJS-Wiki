---
title: "Group prospecting results under one block"
topic_id: addon.kubejs-tfc.group-prospecting-results-under-one-block
kind: guide
addon_id: kubejs-tfc
section: Addons
folders:
  - startup_scripts
examples:
  - addon.kubejs-tfc.group-prospecting-results-under-one-block.example1
---

Requires [KubeJS TFC 2.1.0](overview.md).

Save this in `kubejs/startup_scripts/kubejs-tfc_group-prospecting-results-under-one-block.js`. Restart Minecraft.

## Syntax

`event.register(first, second, third)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `first` | `'minecraft:stone'` | Block that represents all members of this prospecting group. |
| `second` | `'minecraft:andesite'` | Block that should resolve to the representative when prospecting. |
| `third` | `'minecraft:diorite'` | Block that should resolve to the representative when prospecting. |

`register(representative, ...blocks)` selects the block that represents each listed block in a prospecting lookup.

## Example

```javascript
// Group two rocks under one prospecting result.
TFCEvents.prospectRepresentatives(event => {
	// Supply the representative block, then the two blocks it represents.
	event.register('minecraft:stone', 'minecraft:andesite', 'minecraft:diorite')
})
```

## What it does

Andesite and diorite both resolved to stone. Dirt still resolved to itself. This changes the lookup without replacing blocks in the world.
