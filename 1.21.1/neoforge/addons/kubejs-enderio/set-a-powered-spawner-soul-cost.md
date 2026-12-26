---
title: "Set a Powered Spawner soul cost"
topic_id: addon.kubejs-enderio.set-a-powered-spawner-soul-cost
kind: guide
addon_id: kubejs-enderio
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubejs-enderio.set-a-powered-spawner-soul-cost.example1
---

Requires [KubeJS Ender IO 1.21.1-0.14.0+neoforge](overview.md).

Save this in `kubejs/server_scripts/kubejs-enderio_set-a-powered-spawner-soul-cost.js`. Restart Minecraft.

## Syntax

`event.spawner(entity, power)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `entity` | `'minecraft:pig'` | Entity to use for this operation. |
| `power` | `2500` | Power setting assigned to the spawner. |

`event.spawner(entity, power, mode)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `entity` | `'minecraft:cow'` | Entity to use for this operation. |
| `power` | `3200` | Power setting assigned to the spawner. |
| `mode` | `'copy'` | Selects how the spawner operates. |

`spawner(entity, power)` uses the default mode. `spawner(entity, power, mode)` sets it explicitly.

## Example

```javascript
// Set two Powered Spawner soul entries.
EnderIOEvents.soulData(event => {
	// Supply the pig entity ID and the power value. The default mode is NEW.
	event.spawner('minecraft:pig', 2500)
	// Supply the cow entity ID, power value and explicit COPY mode.
	event.spawner('minecraft:cow', 3200, 'copy')
})
```

## What it does

The loaded soul data held 2500 for pigs in NEW mode and 3200 for cows in COPY mode. This checks the data read by the machine.
