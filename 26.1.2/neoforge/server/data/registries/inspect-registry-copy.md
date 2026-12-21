---
title: Check if a registry map is a copy
topic_id: core.server.inspect-registry-copy
kind: guide
folders:
  - server_scripts
examples:
  - core.server.inspect-registry-copy.example
section: Server scripts
related:
  - core.server.guide-access-context
  - core.server.reg-tag
  - core.server.guide-access-registry
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Right-click tuff with your main hand and check the server log.

## Syntax

`r.valueMap` gives a copy in these examples. Remove a key from the copy and check the original registry independently.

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
	// Compare a temporary map with its registry after removing one entry.
	const check = (registry, name) => {
		let r = Registry.of('minecraft:'+registry)
		// Resource name, default to kubejs (true) or minecraft (false).
		let id = ID.of('minecraft:'+name,false)
		let original = r.get(id)
		let copy = r.valueMap
		let n = r.keys.size()
		let sizes = n > 0 && n === r.entrySet.size() && n === copy.size() && n === r.values.size()
		let found = copy.remove(id) === original && !copy.containsKey(id)
		let intact = r.contains(id) && r.containsValue(original) && r.valueMap.get(id) === original
		let iter = r.iterator()
		let count = 0
		while (iter.hasNext()) {
			iter.next()
			count++
		}
		return [sizes,found,intact,count === n,r.getValues(null).size()].join('/')
	}
	// Candidate, input.
	console.info('RESULT regview.items ' + check('item','diamond_hoe'))
	// Candidate, input.
	console.info('RESULT regview.art ' + check('painting_variant','fire'))
	// Candidate, input.
	console.info('RESULT regview.song ' + check('jukebox_song','cat'))
})
```

## What it does

Each line reads `true/true/true/true/0`. The collection sizes agree, removing the selected entry changes the copy, and a fresh lookup still finds the original entry. Iteration visits every value. Calling `getValues(null)` returns an empty selection.
