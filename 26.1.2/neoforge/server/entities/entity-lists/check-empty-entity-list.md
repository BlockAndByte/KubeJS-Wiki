---
title: Check an empty entity list
topic_id: core.server.check-empty-entity-list
kind: guide
folders:
  - server_scripts
examples:
  - core.server.check-empty-entity-list.example
section: Server scripts
related:
  - core.server.guide-collections-group-append
  - core.server.guide-collections-group-overlap
  - core.server.guide-collections-group-copy
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Right-click tuff with your main hand and check the server log.

## Syntax

`BlockEvents.rightClicked(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:tuff'` | Limits the callback to this target. |
| `callback` | `event => { … }` | Handles a right-click on a block. |

`event.hand.name()`

## Example

```javascript
// Run the example when a player right-clicks tuff.
// Match minecraft:tuff, then run the callback on right-click.
BlockEvents.rightClicked('minecraft:tuff', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Load the KubeJS entity list class.
	const Group = Java.loadClass('dev.latvian.mods.kubejs.player.EntityArrayList')
	// Reserve room for two entities without adding any.
	const group = new Group(2)
	console.info('RESULT groupitems.empty ' + [group.first == null,group.name.string,group.displayName.string].join('/'))
})
```

## What it does

The first entry is null. The list name reads `EntityList` and its display text is a pair of empty brackets. An initial capacity of two leaves the list empty.
