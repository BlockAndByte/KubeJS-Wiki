---
title: Create an item tag key
topic_id: core.server.tag-key-item
kind: guide
folders:
  - server_scripts
examples:
  - core.server.tag-key-item.example
section: Server scripts
related:
  - core.server.tag-key-fluid
  - core.server.tag-key-entitytype
  - core.server.guide-collections-tag-event
  - core.server.guide-collections-tag-stick
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`Tags.item(id)` makes a registry-specific tag key. Read its identifier with `location()`. Creating the key alone does not check membership.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Load the Tags Java class.
	const Tags = Java.loadClass('dev.latvian.mods.kubejs.util.Tags')
	console.info('tag-key-item ' + Tags.item('minecraft:planks').location())
})
```

## What it does

Creates a tag key and reads its location. The log shows `minecraft:planks`. This checks the key independently of tag membership.
