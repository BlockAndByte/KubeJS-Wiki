---
title: "Check the tool used to start a fire"
topic_id: addon.kubejs-tfc.check-the-tool-used-to-start-a-fire
kind: guide
addon_id: kubejs-tfc
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubejs-tfc.check-the-tool-used-to-start-a-fire.example1
---

Requires [KubeJS TFC 2.1.0](overview.md).

Save this in `kubejs/server_scripts/kubejs-tfc_check-the-tool-used-to-start-a-fire.js`. Restart Minecraft.

## Syntax

`event.item` is the stack used for ignition. `event.targetedFace` identifies the selected face.

## Example

```javascript
// Log the tool and targeted face when a player starts a fire.
TFCEvents.startFire(event => {
	console.info('Fire tool: ' + event.item.id + ' on ' + event.targetedFace.name())
})
```

## What it does

Using flint and steel on the top of an oak log triggered one event with the face UP.
