---
title: Create a fluid tag key
topic_id: core.server.tag-key-fluid
kind: guide
folders:
  - server_scripts
examples:
  - core.server.tag-key-fluid.example
section: Server scripts
related:
  - core.server.tag-key-biome
  - core.server.tag-key-block
  - core.server.tag-key-entitytype
  - core.server.tag-key-item
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`Tags.fluid(id)` makes a registry-specific tag key. Read its identifier with `location()`. Creating the key alone does not check membership.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Load the Tags Java class.
	const Tags = Java.loadClass('dev.latvian.mods.kubejs.util.Tags')
	console.info('tag-key-fluid ' + Tags.fluid('minecraft:water').location())
})
```

## What it does

Creates a tag key and reads its location. The log shows `minecraft:water`. This checks the key independently of tag membership.
