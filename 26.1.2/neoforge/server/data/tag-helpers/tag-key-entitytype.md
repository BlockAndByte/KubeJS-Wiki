---
title: Create a mob type tag key
topic_id: core.server.tag-key-entitytype
kind: guide
folders:
  - server_scripts
examples:
  - core.server.tag-key-entitytype.example
section: Server scripts
related:
  - core.server.tag-key-block
  - core.server.tag-key-fluid
  - core.server.tag-key-item
  - core.server.guide-collections-tag-event
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`Tags.entityType(id)` makes a registry-specific tag key. Read its identifier with `location()`. Creating the key alone does not check membership.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Load the Tags Java class.
	const Tags = Java.loadClass('dev.latvian.mods.kubejs.util.Tags')
	console.info('tag-key-entitytype ' + Tags.entityType('minecraft:undead').location())
})
```

## What it does

Creates a tag key and reads its location. The log shows `minecraft:undead`. This checks the key independently of tag membership.
