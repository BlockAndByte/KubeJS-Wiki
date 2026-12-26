---
title: Register a gateway with Apotheosis invaders
topic_id: addon.gatewaysjs.gateways-patrol
kind: guide
addon_id: gatewaysjs
folders:
  - server_scripts
examples:
  - addon.gatewaysjs.gateways-patrol.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Use GatewaysJS with Apotheosis to define a timed wave of two Bogged invaders.

## Syntax

`wave.addApotheosisInvader(id, count, description)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'apotheosis:overworld/bogged'` | Identifies the entry. |
| `count` | `2` | Number of entries or units. |
| `description` | `'Bogged patrol'` | Description shown to the player. |

`wave.buildWave().addApotheosisAffixReward(addApotheosisAffixReward).register()`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `addApotheosisAffixReward` | `'apotheosis:rare'` | Affix reward to include in the reward list. |

`wave.addApotheosisInvader(id, count, description)` adds the two invaders. The gem is a wave reward. The affix reward added after `buildWave()` belongs to the entire gateway.

## Example

```javascript
// Register once on the first server-side player tick.
let gatewayReady = false

// Create a two-invader gateway if the identifier is free.
PlayerEvents.tick(event => {
	if (gatewayReady) return
	gatewayReady = true
	// Keep the identifier separate from the built-in gateways.
	const id = 'kubejs:bogged_patrol'
	if (Gateway.exists(id)) return
	// Prepare the gateway and a single timed wave.
	const gateway = Gateway.customBuilder(id)
	// Allow 600 ticks for the wave after 40 ticks of setup.
	const wave = gateway.addWave().maxTime(600).setupTime(40)
	// Invader ID, count, description.
	wave.addApotheosisInvader('apotheosis:overworld/bogged', 2, 'Bogged patrol')
	wave.addApotheosisGemReward('perfect')
	// Affix chance, rarity ids.
	wave.addApotheosisAffixModifier(0.25, 'apotheosis:rare')
	wave.buildWave().addApotheosisAffixReward('apotheosis:rare').register()
	console.info('Patrol registered ' + Gateway.exists(id))
})
```

## What it does

The registered gateway has one wave, one wave reward, one modifier and a separate completion reward. This example registers a definition without spawning anything.
