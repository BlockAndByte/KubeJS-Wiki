---
title: List matching items from two tool tags
topic_id: core.server.combine-tool-tags
kind: guide
folders:
  - server_scripts
examples:
  - core.server.combine-tool-tags.example
section: Server scripts
related:
  - core.server.ingredient-key
  - core.server.ingredient-and
  - core.server.ingredient-data
  - core.server.ingredient-read
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Right-click tuff with your main hand and check the server log.

## Syntax

`new Any([hoes, picks, hoes])` combines registry predicates. Compare the holders with the raw values to check how duplicate matches are handled.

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
	// Load the tag predicate class.
	const Tag = Java.loadClass('dev.latvian.mods.kubejs.util.registrypredicate.RegistryTagIDPredicate')
	// Load the predicate that accepts any match.
	const Any = Java.loadClass('dev.latvian.mods.kubejs.util.registrypredicate.AnyRegistryPredicate')
	// Read the item registry.
	const registry = Registry.of('minecraft:item').registry()
	// Select hoes by tag ID.
	// Resource name, default to kubejs (true) or minecraft (false).
	const hoes = new Tag['(net.minecraft.resources.Identifier)'](ID.of('minecraft:hoes',false))
	// Select pickaxes by tag ID.
	// Resource name, default to kubejs (true) or minecraft (false).
	const picks = new Tag['(net.minecraft.resources.Identifier)'](ID.of('minecraft:pickaxes',false))
	// Repeat the hoe filter to check duplicates.
	const tools = new Any([hoes,picks,hoes])
	// Create an empty comparison filter.
	const none = new Any([])
	// Pick two tools and one stick for comparison.
	const sample = ['diamond_hoe','diamond_pickaxe','stick'].map(id => Item.of('minecraft:'+id).item)
	// Collect the matching registry references.
	const holders = tools.getHolders(registry)
	// Collect the matching items.
	const values = tools.getValues(registry)
	console.info('RESULT tagunion.count ' + [tools.children().size(),holders.size() === values.size(),holders.size() === hoes.getHolders(registry).size()+picks.getHolders(registry).size(),none.getHolders(registry).empty].join('/'))
	console.info('RESULT tagunion.items ' + sample.map(item => values.contains(item)).join('/'))
	console.info('RESULT tagunion.refs ' + sample.map(item => holders.contains(item.builtInRegistryHolder())).join('/'))
	console.info('RESULT tagunion.tag ' + [hoes.predicate() != null,hoes.test(sample[0].builtInRegistryHolder()),picks.test(sample[0].builtInRegistryHolder())].join('/'))
})
```

## What it does

The three filters list each matching tool once. Both collections include a diamond hoe and a diamond pickaxe and exclude a stick. The empty filter matches nothing. Selecting the Identifier constructor explicitly avoids an ambiguous overload.
