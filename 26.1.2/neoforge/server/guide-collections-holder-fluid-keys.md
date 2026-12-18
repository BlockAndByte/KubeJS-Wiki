---
title: Read tag keys for water
topic_id: core.server.guide-collections-holder-fluid-keys
kind: guide
folders:
  - server_scripts
examples:
  - core.server.guide-collections-holder-fluid-keys.example
section: Server scripts
related:
  - core.server.guide-collections-holder-block-keys
  - core.server.guide-collections-holder-item-keys
  - core.server.tag-stream-byblock
  - core.server.tag-stream-byblockstate
---

**Folder** [`kubejs/server_scripts/`](index.md)

Start the server or reopen the world and read the server log.

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Store the fluid result in obj.
	const obj = Fluid.water(500).fluid
	console.info('Read tag keys for water = ' + (obj.tagKeys.size() > 0))
})
```

## What it does

The returned list contains at least one tag key. The exact size depends on the pack.
