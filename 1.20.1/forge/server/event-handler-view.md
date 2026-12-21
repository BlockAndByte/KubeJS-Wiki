---
title: "Inspect a server event function"
topic_id: core.server.event-handler-view
kind: guide
folders:
  - server_scripts
examples:
  - core.server.event-handler-view.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/event-handler-view.js`

## Syntax

`G.getGroups()` gives the event groups. Look up the loaded handler inside the server group.

## Example

```javascript
// Inspect a server event function.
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

The `loaded` entry in `EventGroup.getGroups().get('ServerEvents').getHandlers()` was the same function as `ServerEvents.loaded`. Its Java methods `getHasResult` and `hasListeners` were undefined in the script. Two handlers in the same container ran in insertion order. The container returned a pass result after both finished. In a separate check, an exception handler received the event, the failing listener and its error. Returning null allowed the next listener to run.
