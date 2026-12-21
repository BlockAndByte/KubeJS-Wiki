---
title: Read tag keys for an oak log
topic_id: core.server.guide-collections-holder-block-keys
kind: guide
folders:
  - server_scripts
examples:
  - core.server.guide-collections-holder-block-keys.example
section: Server scripts
related:
  - core.server.guide-collections-tag-stick
  - core.server.guide-collections-tag-id
  - core.server.guide-collections-holder-item-keys
  - core.server.guide-collections-holder-fluid-keys
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Read the result in the server log.

## Syntax

`obj.tagKeys.size()` counts the tag keys on the block. The example checks only whether the count is positive.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Look up the oak log block.
	const obj = Block.getBlock('minecraft:oak_log')
	console.info('Read tag keys for an oak log = ' + (obj.tagKeys.size() > 0))
})
```

## What it does

The returned list contains at least one tag key. The exact size depends on the pack.
