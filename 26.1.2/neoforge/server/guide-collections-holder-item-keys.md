---
title: Read tag keys for oak planks
topic_id: core.server.guide-collections-holder-item-keys
kind: guide
folders:
  - server_scripts
examples:
  - core.server.guide-collections-holder-item-keys.example
section: Server scripts
related:
  - core.server.guide-collections-tag-id
  - core.server.guide-collections-holder-block-keys
  - core.server.guide-collections-holder-fluid-keys
  - core.server.tag-stream-byblock
---

**Folder** [`kubejs/server_scripts/`](index.md)

Start the server or reopen the world and read the server log.

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the item stack used below.
	const obj = Item.of('minecraft:oak_planks').item
	console.info('Read tag keys for oak planks = ' + (obj.tagKeys.size() > 0))
})
```

## What it does

The returned list contains at least one tag key. The exact size depends on the pack.
