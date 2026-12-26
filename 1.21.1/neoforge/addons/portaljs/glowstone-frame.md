---
title: "Register a glowstone portal frame"
topic_id: addon.portaljs.glowstone-frame
kind: guide
addon_id: portaljs
section: Addons
folders:
  - startup_scripts
examples:
  - addon.portaljs.glowstone-frame.example1
---

Requires [PortalJS 1.21.1-1.2.0](overview.md).

Save this in `kubejs/startup_scripts/portaljs_glowstone-frame.js`. Restart Minecraft.

## Syntax

`event.create().frameBlock(id).lightWithWater().setDestination(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `frameBlock.id` | `'minecraft:glowstone'` | Block that forms the portal frame. |
| `setDestination.id` | `'minecraft:the_nether'` | Identifies the entry. |

`frameBlock(id)` selects the frame material. `lightWithWater()` chooses the ignition source and `setDestination(id)` specifies the dimension.

## Example

```javascript
// Register a glowstone portal to the Nether.
PortalEvents.register(event => {
	// Use water to light the glowstone frame.
	event.create()
		.frameBlock('minecraft:glowstone')
		.lightWithWater()
		.setDestination('minecraft:the_nether')
})
```

## What it does

The portal registry linked glowstone to the Nether and had no frame entry for dirt. This check covered registration only.
