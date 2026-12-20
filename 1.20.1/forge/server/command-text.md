---
title: "Choose a string argument"
topic_id: core.server.command-text
kind: guide
folders:
  - server_scripts
examples:
  - core.server.command-text.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/command-text.js`

```javascript
// Choose a string argument.
ServerEvents.commandRegistry(event => {
	const C = event.commands
	const A = event.arguments
	console.info(
		'side ' +
			[
				event.isForSinglePlayer(),
				event.isForMultiPlayer(),
				event.registry === event.context
			].join('/')
	)
	function add(id, types) {
		const keys = types.split(' ')
		function branch(i) {
			// Choose a string argument.
			const arg = C.argument('a' + i, A[keys[i]].create(event))
			if (i + 1 < keys.length) return arg.then(branch(i + 1))
			return arg.executes(ctx => {
				const values = keys.map((k, j) => {
					try {
						// Choose a string argument.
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
						'position ' +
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
							].join('/')
					)
				} else {
					if (id === 'types') values[3] = values[3].getName()
					console.info('' + id + ' ' + values.join('/'))
				}
				return 1
			})
		}
		event.register(C.literal('test' + id).then(branch(0)))
	}
	// Choose a string argument.
	add('basic', 'INTEGER LONG FLOAT DOUBLE BOOLEAN WORD STRING GREEDY_STRING')
	// Choose a string argument.
	add('types', 'RESOURCE_LOCATION TIME UUID COLOR ITEM_SLOT')
	// Choose a string argument.
	add('position', 'BLOCK_POS COLUMN_POS ANGLE SWIZZLE ENTITY_ANCHOR ROTATION')
})
```

## What it does

The `WORD` argument consumed a single word. The `STRING` argument kept red apple together when quoted. The final `GREEDY_STRING` argument took the remaining words fresh fruit.
