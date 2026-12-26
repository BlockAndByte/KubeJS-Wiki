---
title: "Check the reach of a support beam"
topic_id: addon.kubejs-tfc.check-the-reach-of-a-support-beam
kind: guide
addon_id: kubejs-tfc
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubejs-tfc.check-the-reach-of-a-support-beam.example1
---

Requires [KubeJS TFC 2.1.0](overview.md).

Save this in `kubejs/server_scripts/kubejs-tfc_check-the-reach-of-a-support-beam.js`. Restart Minecraft.

## Syntax

`getCheckRange()` reads the maximum support distances. `isSupported(level, position)` checks a particular location.

## Example

```javascript
// Read the maximum reach of the loaded support definitions.
ServerEvents.loaded(event => {
	// Look up the support search range.
	const range = TFC.data.support.getCheckRange()
	console.info('Horizontal reach: ' + range.horizontal())
})
```

## What it does

An oak horizontal beam reached four blocks along each horizontal axis and two vertically. The point five blocks away was unsupported. Collapse checks on empty air returned false.
