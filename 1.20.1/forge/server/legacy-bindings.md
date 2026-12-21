---
title: "Recognize obsolete script bindings"
topic_id: core.server.legacy-bindings
kind: guide
folders:
  - server_scripts
examples:
  - core.server.legacy-bindings.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/legacy-bindings.js`

## Syntax

`ServerEvents.loaded(callback)`

Runs when the server finishes loading.

`r.pass()`

## Example

```javascript
// Recognize obsolete script bindings.
ServerEvents.loaded(event => {
	// Load the event result types.
	const Type = Java.loadClass('dev.latvian.mods.kubejs.event.EventResult$Type')
	// Access event groups.
	const G = Java.loadClass('dev.latvian.mods.kubejs.event.EventGroup')
	// Choose the five results.
	const list = [
		Type.PASS,
		Type.ERROR,
		Type.INTERRUPT_DEFAULT,
		Type.INTERRUPT_FALSE,
		Type.INTERRUPT_TRUE
	]
	// Encode each flag as a digit.
	const shape = t => {
		// Inspect the default result.
		const r = t.defaultResult
		return [
			r.pass(),
			r.error(),
			r.interruptDefault(),
			r.interruptFalse(),
			r.interruptTrue(),
			r.override()
		]
			.map(b => (b ? 1 : 0))
			.join('')
	}
	// Find the loaded handler.
	const current = G.getGroups().get('ServerEvents').getHandlers().get('loaded')
	// Build a result carrying a string.
	const hold = t => t.exit('oak').result
	console.info('flags ' + [list.map(shape).join(',')].join('/'))
	console.info(
		'values ' +
			[
				list.every(t => hold(t).value() === 'oak' && hold(t).type() === t),
				list.every(t => t.exit(null).result === t.defaultResult),
				list.every(
					t =>
						hold(t).arch() === t.defaultArchResult &&
						hold(t).archCompound() != null
				)
			].join('/')
	)
	console.info(
		'group ' +
			[
				typeof current,
				current === ServerEvents.loaded,
				typeof current.getHasResult,
				typeof current.hasListeners
			].join('/')
	)
})
```

## What it does

Use event groups such as `ServerEvents.loaded` and load Java classes with `Java.loadClass()`.

## Issues

> A server tick script reported unsupported calls for `onEvent()`, `new onEvent()` and `java()`. Reading or assigning entries on the old `settings` object also failed, whether keyed by name, index or symbol.
