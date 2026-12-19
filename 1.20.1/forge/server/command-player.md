---
title: "Resolve player arguments"
topic_id: core.server.command-player
kind: guide
folders:
  - server_scripts
examples:
  - core.server.command-player.example1
---

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/command-player.js`

```javascript
// Resolve player arguments.
ServerEvents.commandRegistry(event => {
	const C = event.commands
	const A = event.arguments
	event.register(
		C.literal('testplayers').then(
			// Resolve player arguments.
			C.argument('one', A.PLAYER.create(event)).then(
				// Resolve player arguments.
				C.argument('many', A.PLAYERS.create(event)).then(
					// Resolve player arguments.
					C.argument('profiles', A.GAME_PROFILE.create(event)).executes(ctx => {
						// Resolve player arguments.
						const first = A.PLAYER.getResult(ctx, 'one')
						// Resolve player arguments.
						const many = A.PLAYERS.getResult(ctx, 'many')
						// Resolve player arguments.
						const profiles = A.GAME_PROFILE.getResult(ctx, 'profiles')
						console.info(
							'CORE1201 selected ' +
								[
									many.size(),
									many.contains(first),
									profiles.size(),
									profiles.iterator().next().id.equals(first.uuid)
								].join('/') +
								' END'
						)
						return 1
					})
				)
			)
		)
	)
})
```

## What it does

In a world with one connected player, `PLAYER` returned that player for `@p`. The `PLAYERS` collection for `@a` contained the same player. The game profile collection for `@a` included the matching UUID.
