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

`kubejs/server_scripts/command-number.js`

One script registers three commands. Use `/testbasic` for numbers and text, `/testtypes` for time and identifiers, and `/testposition` for coordinates. Supply arguments in the order listed in each `add` call.

## Syntax

`A.INTEGER.create(event)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `event` | `event` | Command registration event that supplies the argument context. |

`A.INTEGER.getResult(ctx, name)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `ctx` | `ctx` | Command context containing the parsed result. |
| `name` | `'a' + j` | Name of the argument to read. |

## Example

```javascript
// Read numeric command arguments.
ServerEvents.commandRegistry(event => {
	// Get the command builders.
	const C = event.commands
	// Access argument types.
	const A = event.arguments
	console.info(
		'side ' +
			[
				// Check integrated registration.
				event.isForSinglePlayer(),
				// Check multiplayer registration.
				event.isForMultiPlayer(),
				event.registry === event.context
			].join('/')
	)
	function add(id, types) {
		// Split the ordered argument types.
		const keys = types.split(' ')
		function branch(i) {
			// Read numeric command arguments.
			const arg = C.argument('a' + i, A[keys[i]].create(event))
			if (i + 1 < keys.length) return arg.then(branch(i + 1))
			return arg.executes(ctx => {
				// Resolve each named argument.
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
		// Register the assembled command.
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
