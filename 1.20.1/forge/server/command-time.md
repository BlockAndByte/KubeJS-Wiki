---
title: "Read time in a command"
topic_id: core.server.command-time
kind: guide
folders:
  - server_scripts
examples:
  - core.server.command-time.example1
---

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/command-time.js`

```javascript
// Read time in a command.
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
			// Read time in a command.
			const arg = C.argument('a' + i, A[keys[i]].create(event))
			if (i + 1 < keys.length) return arg.then(branch(i + 1))
			return arg.executes(ctx => {
				const values = keys.map((k, j) => {
					try {
						// Read time in a command.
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
	// Read time in a command.
	add('basic', 'INTEGER LONG FLOAT DOUBLE BOOLEAN WORD STRING GREEDY_STRING')
	// Read time in a command.
	add('types', 'RESOURCE_LOCATION TIME UUID COLOR ITEM_SLOT')
	// Read time in a command.
	add('position', 'BLOCK_POS COLUMN_POS ANGLE SWIZZLE ENTITY_ANCHOR ROTATION')
})
```

## What it does

The `TIME` argument converted `3s` into 60 ticks. The same command read `hotbar.3` as slot index three and retained a UUID and a resource location. With a minimum of 10 ticks, the command rejected 9t and accepted 1s as 20 ticks. A registry argument resolved minecraft:apple to the apple item.
