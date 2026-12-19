---
title: "Read numeric command arguments"
topic_id: core.server.command-number
kind: guide
folders:
  - server_scripts
examples:
  - core.server.command-number.example1
---

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/command-number.js`

```javascript
// Read numeric command arguments.
ServerEvents.commandRegistry(event => {
	const C = event.commands
	const A = event.arguments
	console.info(
		'CORE1201 side ' +
			[
				event.isForSinglePlayer(),
				event.isForMultiPlayer(),
				event.registry === event.context
			].join('/') +
			' END'
	)
	function add(id, types) {
		const keys = types.split(' ')
		function branch(i) {
			// Read numeric command arguments.
			const arg = C.argument('a' + i, A[keys[i]].create(event))
			if (i + 1 < keys.length) return arg.then(branch(i + 1))
			return arg.executes(ctx => {
				const values = keys.map((k, j) => {
					try {
						// Read numeric command arguments.
						return A[k].getResult(ctx, 'a' + j)
					} catch (e) {
						console.info('argument error ' + k + ' ' + e)
						throw e
					}
				})
				if (id === 'position') {
					var pos = values[0]
					var col = values[1]
					console.info('args ' + values.length)
					console.info(
						'CORE1201 position ' +
							[
								pos.x,
								pos.y,
								pos.z,
								col.x(),
								col.z(),
								Number(values[2]),
								values[3].size(),
								values[4].name(),
								values[5] != null
							].join('/') +
							' END'
					)
				} else {
					if (id === 'types') values[3] = values[3].getName()
					console.info('CORE1201 ' + id + ' ' + values.join('/') + ' END')
				}
				return 1
			})
		}
		event.register(C.literal('test' + id).then(branch(0)))
	}
	// Read numeric command arguments.
	add('basic', 'INTEGER LONG FLOAT DOUBLE BOOLEAN WORD STRING GREEDY_STRING')
	// Read numeric command arguments.
	add('types', 'RESOURCE_LOCATION TIME UUID COLOR ITEM_SLOT')
	// Read numeric command arguments.
	add('position', 'BLOCK_POS COLUMN_POS ANGLE SWIZZLE ENTITY_ANCHOR ROTATION')
})
```

## What it does

Use `event.arguments.INTEGER`, `LONG`, `FLOAT` or `DOUBLE` with `create(event)` when building the argument. Use the same wrapper's `getResult` with the command context and argument name to retrieve it. The test retained a negative integer, a positive long and two fractional numbers.
