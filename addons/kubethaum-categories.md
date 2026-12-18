---
layout: wiki
title: "Read a research category"
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../server/index.md)

Use the research handler directly when both Thaumaturge integrations are present.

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
