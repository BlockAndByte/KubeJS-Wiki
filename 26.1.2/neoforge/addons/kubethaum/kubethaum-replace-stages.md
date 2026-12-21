---
title: Replace the stages of a research entry
topic_id: addon.kubethaum.kubethaum-replace-stages
kind: guide
addon_id: kubethaum
folders:
  - server_scripts
examples:
  - addon.kubethaum.kubethaum-replace-stages.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Use this only when you want to remove all existing stages and their requirements from Alumentum. Save the script before loading the world.

## Syntax

Inside `event.edit(id, callback)`, `entry.clearStages()` removes existing stages. `entry.stage(callback)` adds the new text. To preserve the original pages, [append a note](kubethaum-addendum.md).

## Example

```javascript
// Select the KubeThaum research event.
const research = Java.loadClass('org.bmp.kubethaum.ThaumaturgeEvents').RESEARCH
// Replace the stages in the Alumentum entry.
research(event => {
	// Keep the same entry and title.
	// ID, callback.
	event.edit('thaumaturge:alumentum', entry => {
		// Remove the existing stages before supplying the new text.
		entry.clearStages()
		entry.stage(stage => stage.text('Alumentum uses coal.'))
	})
})
```

## What it does

The book kept the Alumentum title. Its first page displayed “Alumentum uses coal.” and the facing page was blank. To keep the original stages, append a research note instead.
