---
title: "Register a family of building blocks"
topic_id: core.startup.building-material
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.building-material.example1
---

Save this in `kubejs/startup_scripts/building-material.js`. Restart Minecraft and open a world.

## Syntax

`Block.registerBuildingMaterial(event, id, options)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `event` | `event` | The block registry event. |
| `id` | `'kubejs:garden'` | The shared prefix for the new block IDs. |
| `options` | `{ baseBlock: false, blocks: { door: false, trapdoor: false, button: false } }` | Omit the base block and disable specific variants. The options argument is optional. |

## Example

```javascript
// Register a family of related blocks.
StartupEvents.registry('block', event => {
	// Pass the block registry event and the shared ID prefix, then set the family options.
	Block.registerBuildingMaterial(event, 'kubejs:garden', {
		baseBlock: false,
		blocks: {
			door: false,
			trapdoor: false,
			button: false
		}
	})
})
```

## What it does

The example registers six blocks. Look for `kubejs:garden_slab`, `kubejs:garden_stairs`, `kubejs:garden_fence`, `kubejs:garden_fence_gate`, `kubejs:garden_wall` and `kubejs:garden_pressure_plate`.

Without the options argument, KubeJS also registers a base block, door, trapdoor and button. The base ID normally ends in `_block`. Set `baseBlockSuffix: false` while keeping the base block enabled to use the prefix itself as the base ID.

Use `blocks` to switch individual variants off.

To set hardness for the whole family, add `properties: b => b.hardness(3.5)` to the options. All ten blocks registered with that hardness.

If you keep the button, try `{ behaviour: 'stone', ticksToStayPressed: 14 }`. The button was still powered after 13 game ticks and off by tick 15. The default button stayed powered through tick 29 and was off by tick 31. The verified option names are `slab`, `stairs`, `fence`, `fenceGate`, `wall`, `pressurePlate`, `button`, `trapdoor` and `door`. `baseBlock` sits outside `blocks`.

The script registers new blocks. It does not supply custom textures.

## Related tasks

- [Modify an existing block](change-block-hardness.md)
