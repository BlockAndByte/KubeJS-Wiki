---
title: Pause Alumentum research completion
topic_id: addon.kubejs-thaumaturge.thaumaturge-hold-alumentum
kind: guide
addon_id: kubejs-thaumaturge
folders:
  - server_scripts
examples:
  - addon.kubejs-thaumaturge.thaumaturge-hold-alumentum.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Use this example to prevent completion of Alumentum until a player carries a diamond hoe in their main hand.

## Syntax

`events.RESEARCH_COMPLETED(callback)`

Runs when `events.RESEARCH_COMPLETED` fires.

`event.research()`

## Example

```javascript
// Select the completion event from KubeJS Thaumaturge.
const events = Java.loadClass('com.leclowndu93150.kubejs_thaumaturge.event.ThaumaturgeEvents')
// Check the held item when Alumentum would complete.
events.RESEARCH_COMPLETED(event => {
	if (String(event.research()) !== 'thaumaturge:alumentum') return
	if (event.player().mainHandItem.id !== 'minecraft:diamond_hoe') {
		// Leave the research unfinished.
		event.cancel()
	}
})
```

## What it does

For two test players prepared at stage zero, an unchecked advance left the empty-handed player at stage zero and completed the entry at stage two for the player holding a diamond hoe. The handler does not consume the hoe.
