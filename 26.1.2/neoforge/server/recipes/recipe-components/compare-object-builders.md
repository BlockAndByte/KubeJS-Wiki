---
title: Compare object component constructors
topic_id: core.server.compare-object-builders
kind: guide
folders:
  - server_scripts
examples:
  - core.server.compare-object-builders.example
section: Server scripts
related:
  - core.server.recipe-part-ignored
  - core.server.recipe-part-union
  - core.server.recipe-part-conditional-flag
  - core.server.recipe-part-self
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Right-click tuff with your main hand and check the server log.

## Syntax

Compare `C.builder(a, b)` with `C['builder(java.util.List)'](list)`. Both receive the same two field definitions. Check the decoded values separately from the optional flags.

`BlockEvents.rightClicked(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:tuff'` | Limits the callback to this target. |
| `callback` | `event => { … }` | Handles a right-click on a block. |

`list.add(a)`

## Example

```javascript
// Run the example when a player right-clicks tuff.
// Match minecraft:tuff, then run the callback on right-click.
BlockEvents.rightClicked('minecraft:tuff', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Load the component factory.
	const C = Java.loadClass('dev.latvian.mods.kubejs.recipe.component.RecipeComponent')
	// Load the field definition class.
	const Key = Java.loadClass('dev.latvian.mods.kubejs.recipe.component.CustomObjectRecipeComponent$Key')
	// Use text for both fields.
	const text = Java.loadClass('dev.latvian.mods.kubejs.recipe.component.StringComponent').STRING
	// Define the first field.
	// Name, codec.
	const a = new Key('first',text)
	// Mark the second field optional.
	// Name, codec, optional.
	const b = new Key('second',text,true)
	// Build a list of field definitions.
	const list = new (Java.loadClass('java.util.ArrayList'))()
	list.add(a)
	list.add(b)
	// Select the list overload.
	const fromList = C['builder(java.util.List)'](list)
	// Supply the fields as separate arguments.
	// Field, second field.
	const fromArgs = C.builder(a,b)
	// Use JSON for decoding.
	const ops = Java.loadClass('com.mojang.serialization.JsonOps').INSTANCE
	// Load the JSON parser.
	const parse = Java.loadClass('com.google.gson.JsonParser')
	// Count the decoded entries.
	// Operations, value.
	const check = (schema,json) => schema.codec().parse(ops,parse.parseString(json)).orThrow.size()
	// Try each combination of fields.
	const cases = ['{}','{"first":"wood"}','{"second":"oak"}','{"first":"wood","second":"oak"}']
	// Candidate, input.
	console.info('RESULT objfactory.list ' + cases.map(s => check(fromList,s)).join('/'))
	// Candidate, input.
	console.info('RESULT objfactory.args ' + cases.map(s => check(fromArgs,s)).join('/'))
	console.info('RESULT objfactory.keys ' + [fromList.keys().size(),fromArgs.keys().size(),C.builder().keys().size()].join('/'))
	console.info('RESULT objfactory.flags ' + [a.optional(),b.optional()].join('/'))
})
```

## What it does

Both constructors give the same counts of 0, 1, 1 and 2. Decoding accepts an object without the first field even though its optional flag is false. Check required fields separately before using the result.
