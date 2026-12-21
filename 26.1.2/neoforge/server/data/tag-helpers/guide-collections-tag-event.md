---
title: Get the event that owns a tag wrapper
topic_id: core.server.guide-collections-tag-event
kind: guide
folders:
  - server_scripts
examples:
  - core.server.guide-collections-tag-event.example
section: Server scripts
related:
  - core.server.tag-key-entitytype
  - core.server.tag-key-item
  - core.server.guide-collections-tag-stick
  - core.server.guide-collections-tag-id
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Read the result in the server log.

## Syntax

`tag.event()` returns the event that supplied this wrapper.

`ServerEvents.tags(registry, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `registry` | `'item'` | Selects the registry to work with. |
| `callback` | `event => { … }` | Runs when tags for this registry are loaded. |

`tag.event()`

## Example

```javascript
// Apply these tag changes when tags load or reload.
// Registry, tag callback.
ServerEvents.tags('item', event => {
	// Look up minecraft:planks in event.
	const tag = event.get('minecraft:planks')
	console.info('Get the event that owns a tag wrapper = ' + (tag.event() == event))
})
```

## What it does

The wrapper points back to the same item tag event.
