---
title: Create a block tag key
topic_id: core.server.tag-key-block
kind: guide
folders:
  - server_scripts
examples:
  - core.server.tag-key-block.example
section: Server scripts
related:
  - core.server.guide-collections-holder-fluid-positive
  - core.server.tag-key-biome
  - core.server.tag-key-fluid
  - core.server.tag-key-entitytype
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`Tags.block(id)` makes a registry-specific tag key. Read its identifier with `location()`. Creating the key alone does not check membership.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Load the Tags Java class.
	const Tags = Java.loadClass('dev.latvian.mods.kubejs.util.Tags')
	console.info('tag-key-block ' + Tags.block('minecraft:logs').location())
})
```

## What it does

Creates a tag key and reads its location. The log shows `minecraft:logs`. This checks the key independently of tag membership.
