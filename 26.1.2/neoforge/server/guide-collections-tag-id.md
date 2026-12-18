---
title: Read a tag wrapper’s identifier
topic_id: core.server.guide-collections-tag-id
kind: guide
folders:
  - server_scripts
examples:
  - core.server.guide-collections-tag-id.example
section: Server scripts
related:
  - core.server.guide-collections-tag-event
  - core.server.guide-collections-tag-stick
  - core.server.guide-collections-holder-block-keys
  - core.server.guide-collections-holder-item-keys
---

**Folder** [`kubejs/server_scripts/`](index.md)

Start the server or reopen the world and read the server log.

```javascript
// Apply these tag changes when tags load or reload.
// Registry, tag callback.
ServerEvents.tags('item', event => {
	// Look up minecraft:planks in event.
	const tag = event.get('minecraft:planks')
	console.info('Read a tag wrappers identifier = ' + tag.id().toString())
})
```

## What it does

The item tag wrapper reports `minecraft:planks`.
