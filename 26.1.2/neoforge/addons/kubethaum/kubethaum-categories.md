---
title: Read a research category
topic_id: addon.kubethaum.kubethaum-categories
kind: guide
addon_id: kubethaum
folders:
  - server_scripts
examples:
  - addon.kubethaum.kubethaum-categories.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Use the research handler directly when both Thaumaturge integrations are present.

## Syntax

Call `event.getCategory(id)` in the KubeThaum research callback when the world opens. The example checks for a non-null Alchemy category.

## Example

```javascript
// Select the KubeThaum handler by its Java class.
const onResearch = Java.loadClass('org.bmp.kubethaum.ThaumaturgeEvents').RESEARCH

// Check whether the alchemy category is registered during world startup.
onResearch(event => {
	console.info('Alchemy category present ' + (event.getCategory('thaumaturge:alchemy') != null))
})
```

## What it does

The category exists when the world starts. Reopen the world for this check. A server script reload alone did not deliver this event.

With both Thaumaturge integrations installed, the research handler ran once at world startup. The Alumentum entry and Alchemy category were both available.
