---
title: "Read altar aura capacity"
topic_id: addon.kubejs-natures-aura.read-altar-aura-capacity
kind: guide
addon_id: kubejs-natures-aura
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubejs-natures-aura.read-altar-aura-capacity.example1
---

Requires [KubeJS Nature’s Aura 1.0.3](overview.md).

Save this in `kubejs/server_scripts/kubejs-natures-aura_read-altar-aura-capacity.js`. Restart Minecraft.

## Syntax

`AuraBlock.getMaxAura(blockEntity)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `blockEntity` | `altar` | Block entity whose maximum aura storage is queried. |

`AuraBlock.getMaxAura(blockEntity)` reads the capacity of a block with an aura container.

## Example

```javascript
// Read the capacity of an altar block entity.
function altarCapacity(altar) {
	return AuraBlock.getMaxAura(altar)
}
```

## What it does

The altar accepted 500 aura and retained 300 after a drain of 200. Simulated storage and drainage left its contents unchanged.
