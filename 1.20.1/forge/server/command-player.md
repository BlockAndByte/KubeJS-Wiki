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

`kubejs/server_scripts/command-player.js`

With permission to use selectors, run `/testplayers ForgeAudit @a ForgeAudit` using your own player name in both places. With one player online the log showed `selected 1/true/1/true`.

## Syntax

`A.PLAYER` selects one player. `/testplayers` then expects a player selection and game profiles.

## Example

```javascript
// Resolve player arguments.
ServerEvents.commandRegistry(event => {
	// Get command builders.
	const C = event.commands
	// Get player argument types.
	const A = event.arguments
	// Register the player selection command.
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
							'selected ' +
								[
									many.size(),
									many.contains(first),
									profiles.size(),
									profiles.iterator().next().id.equals(first.uuid)
								].join('/')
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
