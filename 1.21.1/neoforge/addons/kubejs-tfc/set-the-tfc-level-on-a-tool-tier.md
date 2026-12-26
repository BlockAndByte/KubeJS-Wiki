---
title: "Set the TFC level on a tool tier"
topic_id: addon.kubejs-tfc.set-the-tfc-level-on-a-tool-tier
kind: guide
addon_id: kubejs-tfc
section: Addons
folders:
  - startup_scripts
examples:
  - addon.kubejs-tfc.set-the-tfc-level-on-a-tool-tier.example1
---

Requires [KubeJS TFC 2.1.0](overview.md).

Save this in `kubejs/startup_scripts/kubejs-tfc_set-the-tfc-level-on-a-tool-tier.js`. Restart Minecraft.

## Syntax

`tier.setTfcLevel(level)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `level` | `3` | TerraFirmaCraft tool level assigned to the tier. |

`tier.getTfcLevel()`

`tier.setTfcLevel(level)` sets the tier value. `tier.getTfcLevel()` reads it back.

## Example

```javascript
// Set a TFC level on a new tool tier.
ItemEvents.toolTierRegistry(event => {
	// Supply the tier name and its configuration callback.
	event.add('garden_tools', tier => {
		tier.setTfcLevel(3)
		global.testTier = tier.getTfcLevel()
	})
})

// Register a shovel that uses the new tier.
StartupEvents.registry('item', event => {
	// Supply the shovel ID and builder, then select the tier.
	event.create('kubejs:trial_shovel', 'shovel').tier('garden_tools')
})
```

## What it does

The new tier returned level 3. The shovel also reported TFC level 3.
