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

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/legacy-bindings.js`

```javascript
// Recognize obsolete script bindings.
ServerEvents.loaded(event => {
	const Type = Java.loadClass('dev.latvian.mods.kubejs.event.EventResult$Type')
	const G = Java.loadClass('dev.latvian.mods.kubejs.event.EventGroup')
	const list = [
		Type.PASS,
		Type.ERROR,
		Type.INTERRUPT_DEFAULT,
		Type.INTERRUPT_FALSE,
		Type.INTERRUPT_TRUE
	]
	const shape = t => {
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
	const current = G.getGroups().get('ServerEvents').getHandlers().get('loaded')
	const hold = t => t.exit('oak').result
	console.info('CORE1201 flags ' + [list.map(shape).join(',')].join('/') + ' END')
	console.info(
		'CORE1201 values ' +
			[
				list.every(t => hold(t).value() === 'oak' && hold(t).type() === t),
				list.every(t => t.exit(null).result === t.defaultResult),
				list.every(
					t =>
						hold(t).arch() === t.defaultArchResult &&
						hold(t).archCompound() != null
				)
			].join('/') +
			' END'
	)
	console.info(
		'CORE1201 group ' +
			[
				typeof current,
				current === ServerEvents.loaded,
				typeof current.getHasResult,
				typeof current.hasListeners
			].join('/') +
			' END'
	)
})
```

## What it does

Use event groups such as `ServerEvents.loaded` and load Java classes with `Java.loadClass()`.

## Issues

A server tick script reported unsupported calls for `onEvent()`, `new onEvent()` and `java()`. Reading or assigning entries on the old `settings` object also failed, whether keyed by name, index or symbol.
