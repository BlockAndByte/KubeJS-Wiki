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

**Folder** [`kubejs/server_scripts/`](../../index.md)

Read the result in the server log.

## Syntax

`obj.tagKeys.size()` counts the tag keys on the fluid. The example checks only whether the count is positive.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Get the fluid type from a water stack.
	const obj = Fluid.water(500).fluid
	console.info('Read tag keys for water = ' + (obj.tagKeys.size() > 0))
})
```

## What it does

The returned list contains at least one tag key. The exact size depends on the pack.
