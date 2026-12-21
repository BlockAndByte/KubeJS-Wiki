---
title: "Read a text component argument"
topic_id: core.server.command-component
kind: guide
folders:
  - server_scripts
examples:
  - core.server.command-component.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/command-component.js`

This script registers five commands. Use `/probevectors` for vectors, `/proberange` for ranges and positions, `/probedata` for NBT, `/probecomponent` for a text component and `/probemessage` for a message.

## Syntax

`A.COMPONENT` decodes a JSON text component. The separate message command accepts free text.

## Example

```javascript
// Read a text component argument.
ServerEvents.commandRegistry(event => {
	// Get the command builders.
	const C = event.commands
	// Get argument parsers.
	const A = event.arguments
	// Compare vector arguments.
	event.register(
		C.literal('probevectors').then(
			// Read a text component argument.
			C.argument('val0', A.VEC3.create(event)).then(
				// Read a text component argument.
				C.argument('val1', A.VEC3_CENTERED.create(event)).then(
					// Read a text component argument.
					C.argument('val2', A.VEC2.create(event)).then(
						// Read a text component argument.
						C.argument('val3', A.VEC2_CENTERED.create(event)).executes(ctx => {
							// Read a text component argument.
							const v0 = A.VEC3.getResult(ctx, 'val0')
							// Read a text component argument.
							const v1 = A.VEC3_CENTERED.getResult(ctx, 'val1')
							// Read a text component argument.
							const v2 = A.VEC2.getResult(ctx, 'val2')
							// Read a text component argument.
							const v3 = A.VEC2_CENTERED.getResult(ctx, 'val3')
							console.info(
								'vectors ' +
									[
										v0.x(),
										v0.y(),
										v0.z(),
										v1.x(),
										v1.y(),
										v1.z(),
										v2.x,
										v2.y,
										v3.x,
										v3.y
									].join('/')
							)
							return 1
						})
					)
				)
			)
		)
	)
	// Parse ranges and positions.
	event.register(
		C.literal('proberange').then(
			// Read a text component argument.
			C.argument('val0', A.INT_RANGE.create(event)).then(
				// Read a text component argument.
				C.argument('val1', A.FLOAT_RANGE.create(event)).then(
					// Read a text component argument.
					C.argument('val2', A.DIMENSION.create(event)).then(
						// Read a text component argument.
						C.argument('val3', A.BLOCK_POS_LOADED.create(event)).executes(ctx => {
							// Read a text component argument.
							const v0 = A.INT_RANGE.getResult(ctx, 'val0')
							// Read a text component argument.
							const v1 = A.FLOAT_RANGE.getResult(ctx, 'val1')
							// Read a text component argument.
							const v2 = A.DIMENSION.getResult(ctx, 'val2')
							// Read a text component argument.
							const v3 = A.BLOCK_POS_LOADED.getResult(ctx, 'val3')
							console.info(
								'range ' +
									[
										v0.matches(2),
										v0.matches(6),
										v1.matches(1),
										v1.matches(2),
										v2.isOverworld(),
										v3.y
									].join('/')
							)
							return 1
						})
					)
				)
			)
		)
	)
	// Read compound, tag and path values.
	event.register(
		C.literal('probedata').then(
			// Read a text component argument.
			C.argument('val0', A.NBT_COMPOUND.create(event)).then(
				// Read a text component argument.
				C.argument('val1', A.NBT_TAG.create(event)).then(
					// Read a text component argument.
					C.argument('val2', A.NBT_PATH.create(event)).executes(ctx => {
						// Read a text component argument.
						const v0 = A.NBT_COMPOUND.getResult(ctx, 'val0')
						// Read a text component argument.
						const v1 = A.NBT_TAG.getResult(ctx, 'val1')
						// Read a text component argument.
						const v2 = A.NBT_PATH.getResult(ctx, 'val2')
						console.info(
							'data ' +
								[v0.getInt('rank'), v1.asInt, v2.get(v0).get(0).asInt].join(
									'/'
								)
						)
						return 1
					})
				)
			)
		)
	)
	// Parse a text component.
	event.register(
		C.literal('probecomponent').then(
			// Read a text component argument.
			C.argument('label', A.COMPONENT.create(event)).executes(ctx => {
				console.info(
					'component ' +
						// Read a text component argument.
						A.COMPONENT.getResult(ctx, 'label').string
				)
				return 1
			})
		)
	)
	// Read a message.
	event.register(
		C.literal('probemessage').then(
			// Read a text component argument.
			C.argument('text', A.MESSAGE.create(event)).executes(ctx => {
				console.info(
					// Read a text component argument.
					'message ' + A.MESSAGE.getResult(ctx, 'text').string
				)
				return 1
			})
		)
	)
})
```

## What it does

The `COMPONENT` argument accepted a JSON text component containing oak. A separate `MESSAGE` argument preserved the two words fresh fruit.
