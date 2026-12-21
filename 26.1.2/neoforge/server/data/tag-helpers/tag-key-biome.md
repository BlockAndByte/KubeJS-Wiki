---
title: Create a biome tag key
topic_id: core.server.tag-key-biome
kind: guide
folders:
  - server_scripts
examples:
  - core.server.tag-key-biome.example
section: Server scripts
related:
  - core.server.guide-collections-holder-item-positive
  - core.server.guide-collections-holder-fluid-positive
  - core.server.tag-key-block
  - core.server.tag-key-fluid
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`Tags.biome(id)` makes a registry-specific tag key. Read its identifier with `location()`. Creating the key alone does not check membership.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Load the Tags Java class.
	const Tags = Java.loadClass('dev.latvian.mods.kubejs.util.Tags')
	console.info('tag-key-biome ' + Tags.biome('minecraft:is_overworld').location())
})
```

## What it does

Creates a tag key and reads its location. The log shows `minecraft:is_overworld`. This checks the key independently of tag membership.
