---
title: "Read an attachment holder index"
topic_id: core.startup.attachment-index
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.attachment-index.example1
---

Save the following script before starting Minecraft. Restart after changing startup scripts.

`kubejs/startup_scripts/attachment-index.js`

## Syntax

`StartupEvents.registry(registry, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `registry` | `'item'` | Selects the registry to work with. |
| `callback` | `event => { … }` | Registers entries in the selected registry at startup. |

`holder.index()`

## Example

```javascript
// The ID selects the registry. The function adds entries to it.
StartupEvents.registry('item', event => {
	// Register a token.
	event.create('registered_token')
	// Load the attachment types.
	const T = Java.loadClass('dev.latvian.mods.kubejs.block.entity.BlockEntityAttachmentType')
	// Load the attachment holder.
	const H = Java.loadClass(
		'dev.latvian.mods.kubejs.block.entity.BlockEntityAttachmentHolder'
	)
	// Make a two-column inventory factory.
	const factory = T.ALL.get().get('inventory').factory().apply({ width: 2, height: 1 })
	// Read an attachment holder index.
	const holder = new H(3, factory)
	console.info(
		'holder ' +
			[holder.index(), String(holder), holder.factory() === factory].join('/')
	)
})
```

## What it does

A `BlockEntityAttachmentHolder` constructed with index 3 and an inventory factory returned 3 from `index()` and the same factory from `factory()`. Its string form was `attachment_3`. This check constructed a holder separately from block placement.
