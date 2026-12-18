---
title: Set a barrel material and mining tool
topic_id: addon.kubejs-ex-deorum.exdeorumkjs-barrel
kind: guide
addon_id: kubejs-ex-deorum
folders:
  - startup_scripts
examples:
  - addon.kubejs-ex-deorum.exdeorumkjs-barrel.example
section: Addons
---

**Folder** [`kubejs/startup_scripts/`](../startup/index.md)

Define a new barrel material and specify which tool should mine it. Restart Minecraft after saving.

```javascript
// Configure an Ex Deorum barrel material.
ExDeorumEvents.registry('barrel', event => {
	// Set the hardness and require a pickaxe for drops.
	event.create('sample_stone')
		.soundType('stone')
		.strength(3.5)
		.mapColor('stone')
		.needsCorrectTool(true)
		.mineableWith('pickaxe')
		.noRecipe()
})
```

## What it does

The registered barrel reported a hardness of 3.5 and required the correct tool for drops. It belonged to the pickaxe mining tag and was absent from the axe mining tag. This example does not provide block textures.
