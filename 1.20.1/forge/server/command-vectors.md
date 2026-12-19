---
title: "Choose centered command coordinates"
topic_id: core.server.command-vectors
kind: guide
folders:
  - server_scripts
examples:
  - core.server.command-vectors.example1
---

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/command-vectors.js`

```javascript
// Choose centered command coordinates.
ServerEvents.commandRegistry(event => {
	const C = event.commands
	const A = event.arguments
	event.register(
		C.literal('probevectors').then(
			// Choose centered command coordinates.
			C.argument('val0', A.VEC3.create(event)).then(
				// Choose centered command coordinates.
				C.argument('val1', A.VEC3_CENTERED.create(event)).then(
					// Choose centered command coordinates.
					C.argument('val2', A.VEC2.create(event)).then(
						// Choose centered command coordinates.
						C.argument('val3', A.VEC2_CENTERED.create(event)).executes(ctx => {
							// Choose centered command coordinates.
							const v0 = A.VEC3.getResult(ctx, 'val0')
							// Choose centered command coordinates.
							const v1 = A.VEC3_CENTERED.getResult(ctx, 'val1')
							// Choose centered command coordinates.
							const v2 = A.VEC2.getResult(ctx, 'val2')
							// Choose centered command coordinates.
							const v3 = A.VEC2_CENTERED.getResult(ctx, 'val3')
							console.info(
								'CORE1201 vectors ' +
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
									].join('/') +
									' END'
							)
							return 1
						})
					)
				)
			)
		)
	)
	event.register(
		C.literal('proberange').then(
			// Choose centered command coordinates.
			C.argument('val0', A.INT_RANGE.create(event)).then(
				// Choose centered command coordinates.
				C.argument('val1', A.FLOAT_RANGE.create(event)).then(
					// Choose centered command coordinates.
					C.argument('val2', A.DIMENSION.create(event)).then(
						// Choose centered command coordinates.
						C.argument('val3', A.BLOCK_POS_LOADED.create(event)).executes(ctx => {
							// Choose centered command coordinates.
							const v0 = A.INT_RANGE.getResult(ctx, 'val0')
							// Choose centered command coordinates.
							const v1 = A.FLOAT_RANGE.getResult(ctx, 'val1')
							// Choose centered command coordinates.
							const v2 = A.DIMENSION.getResult(ctx, 'val2')
							// Choose centered command coordinates.
							const v3 = A.BLOCK_POS_LOADED.getResult(ctx, 'val3')
							console.info(
								'CORE1201 range ' +
									[
										v0.matches(2),
										v0.matches(6),
										v1.matches(1),
										v1.matches(2),
										v2.isOverworld(),
										v3.y
									].join('/') +
									' END'
							)
							return 1
						})
					)
				)
			)
		)
	)
	event.register(
		C.literal('probedata').then(
			// Choose centered command coordinates.
			C.argument('val0', A.NBT_COMPOUND.create(event)).then(
				// Choose centered command coordinates.
				C.argument('val1', A.NBT_TAG.create(event)).then(
					// Choose centered command coordinates.
					C.argument('val2', A.NBT_PATH.create(event)).executes(ctx => {
						// Choose centered command coordinates.
						const v0 = A.NBT_COMPOUND.getResult(ctx, 'val0')
						// Choose centered command coordinates.
						const v1 = A.NBT_TAG.getResult(ctx, 'val1')
						// Choose centered command coordinates.
						const v2 = A.NBT_PATH.getResult(ctx, 'val2')
						console.info(
							'CORE1201 data ' +
								[v0.getInt('rank'), v1.asInt, v2.get(v0).get(0).asInt].join(
									'/'
								) +
								' END'
						)
						return 1
					})
				)
			)
		)
	)
	event.register(
		C.literal('probecomponent').then(
			// Choose centered command coordinates.
			C.argument('label', A.COMPONENT.create(event)).executes(ctx => {
				console.info(
					'CORE1201 component ' +
						// Choose centered command coordinates.
						A.COMPONENT.getResult(ctx, 'label').string +
						' END'
				)
				return 1
			})
		)
	)
	event.register(
		C.literal('probemessage').then(
			// Choose centered command coordinates.
			C.argument('text', A.MESSAGE.create(event)).executes(ctx => {
				console.info(
					// Choose centered command coordinates.
					'CORE1201 message ' + A.MESSAGE.getResult(ctx, 'text').string + ' END'
				)
				return 1
			})
		)
	)
})
```

## What it does

With integer inputs, `VEC3` read 1, 80, 2 and `VEC3_CENTERED` read 1.5, 80, 2.5. The two-dimensional variants read 4, 6 and 4.5, 6.5. Centering changed only horizontal coordinates.
