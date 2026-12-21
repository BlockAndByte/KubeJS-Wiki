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

**Folder** [`kubejs/startup_scripts/`](../../startup/index.md)

Define a new barrel material and specify which tool should mine it. Restart Minecraft after saving.

## Syntax

`ExDeorumEvents.registry('barrel', callback)` Choose the sound, strength, map color and required tool on the barrel builder. Disable automatic crafting with `.noRecipe()`.

## Example

```javascript
// Configure an Ex Deorum barrel material.
// Target the barrel registry and use the callback to register entries.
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

The same checks across five material variants returned hardness 3.5 for each. All five required the correct tool and matched the pickaxe tag but not the axe tag.
