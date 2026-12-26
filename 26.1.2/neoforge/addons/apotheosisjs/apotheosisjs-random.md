---
title: Create a random gem for a player
topic_id: addon.apotheosisjs.apotheosisjs-random
kind: guide
addon_id: apotheosisjs
folders:
  - server_scripts
examples:
  - addon.apotheosisjs.apotheosisjs-random.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Use a player as the context for generating an Apotheosis gem.

## Syntax

`ApothGem.createRandomGem(player)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `player` | `event.player` | Player affected by the operation. |

Pass the joining player to `ApothGem.createRandomGem(player)` and check the returned stack with `ApothGem.isValidGem`.

## Example

```javascript
// Generate a gem for the current player without changing the inventory.
PlayerEvents.loggedIn(event => {
	// Create a random stack using the player context.
	const gem = ApothGem.createRandomGem(event.player)
	console.info('Random gem valid ' + ApothGem.isValidGem(gem))
})
```

## What it does

The generated stack was a valid gem. Its identity and purity can vary.
