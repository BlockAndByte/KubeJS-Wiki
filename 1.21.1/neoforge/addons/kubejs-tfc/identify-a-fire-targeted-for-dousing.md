---
title: "Identify a fire targeted for dousing"
topic_id: addon.kubejs-tfc.identify-a-fire-targeted-for-dousing
kind: guide
addon_id: kubejs-tfc
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubejs-tfc.identify-a-fire-targeted-for-dousing.example1
---

Requires [KubeJS TFC 2.1.0](overview.md).

Save this in `kubejs/server_scripts/kubejs-tfc_identify-a-fire-targeted-for-dousing.js`. Restart Minecraft.

## Syntax

`event.state` is the targeted block state. `event.pos` is its location.

## Example

```javascript
// Report a fire block targeted for dousing.
TFCEvents.douseFire(event => {
	if (event.state.block == Blocks.FIRE) console.info('Dousing fire')
})
```

## What it does

The dousing event reported the original fire block and the position fell inside the event bounds. The block became air after the controlled dousing call.
