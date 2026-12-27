---
title: Your first script
topic_id: core.get-started.first-script
kind: getting-started
folders:
  - server_scripts
examples:
  - core.get-started.first-script.example
section: Get started with KubeJS
related:
  - core.get-started.reload
  - core.get-started.script-folders
---

Make the game greet you in chat when you join the world.

Save this script as `kubejs/server_scripts/first-script.js`. Start the server or reopen the world, then join it. If you add the file while already playing, run `/reload` and leave and rejoin the world to trigger the login event.

## Syntax

`PlayerEvents.loggedIn(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `PlayerEvents.loggedIn` fires. |

`event.player.tell(message)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `message` | `'Hello! Welcome to the world.'` | Text to display. |

Receives the login event for the player who joined.

`event.player.tell('Hello! Welcome to the world.')` Send the greeting to the player who joined.

## Example

```javascript
// Greet the player when they join the world.
PlayerEvents.loggedIn(event => {
	// Send the greeting to the player who joined.
	event.player.tell('Hello! Welcome to the world.')
})
```

## What it does

The joining player receives `Hello! Welcome to the world.` in chat. The greeting runs on every login and is sent to that player.

Saving the file or reloading scripts while you stay connected does not itself trigger a new login.

## Try another task

- [Add a shaped recipe](../server/recipes/add-recipes/add-shaped-recipe.md)
- [Give a first-visit reward using persistent data](../scripting/persistent-data.md)
- [Find script errors](logs.md)

For help reading `callback` and `message` in the tables above, see [Reading syntax](../scripting/index.md#reading-syntax).

To identify an item for your next script, [inspect the held stack](inspect-held-item.md).
