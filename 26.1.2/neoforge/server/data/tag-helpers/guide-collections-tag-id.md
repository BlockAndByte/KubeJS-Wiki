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

**Folder** [`kubejs/server_scripts/`](../../index.md)

Read the result in the server log.

## Syntax

`tag.id()` returns the identifier for this tag.

`ServerEvents.tags(registry, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `registry` | `'item'` | Selects the registry to work with. |
| `callback` | `event => { … }` | Runs when tags for this registry are loaded. |

`tag.id()`

## Example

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
