---
title: "Read the axe in a logging event"
topic_id: addon.kubejs-tfc.read-the-axe-in-a-logging-event
kind: guide
addon_id: kubejs-tfc
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubejs-tfc.read-the-axe-in-a-logging-event.example1
---

Requires [KubeJS TFC 2.1.0](overview.md).

Save this in `kubejs/server_scripts/kubejs-tfc_read-the-axe-in-a-logging-event.js`. Restart Minecraft.

## Syntax

`event.axe` is the stack supplied to the logging event. `event.state` is the block state.

## Example

```javascript
// Report the tool used in a TFC logging event.
TFCEvents.log(event => {
	console.info('Logging tool: ' + event.axe.id)
})
```

## What it does

A test event for an oak log reported an iron axe. The test dispatched the event directly and did not fell a tree.
