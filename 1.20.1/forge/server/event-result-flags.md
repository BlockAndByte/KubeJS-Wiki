---
title: "Read the five event result states"
topic_id: core.server.event-result-flags
kind: guide
folders:
  - server_scripts
examples:
  - core.server.event-result-flags.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/event-result-flags.js`

## Syntax

`type.defaultResult` supplies the result whose flags are compared. Each digit represents one method in the array.

## Example

```javascript
// Read the five event result states.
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

For `EventResult`, only `PASS` reported `pass()` and left `override()` false. `ERROR` and the default, false and true interrupts each set their corresponding flag and reported an override. An explicit exit value survived in `result.value()` for each state. This describes the Java result object. Check the event’s own behavior before relying on cancellation. The result type names are `ERROR`, `PASS`, `INTERRUPT_DEFAULT`, `INTERRUPT_FALSE` and `INTERRUPT_TRUE`.
