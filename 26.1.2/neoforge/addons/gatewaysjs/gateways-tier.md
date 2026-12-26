---
title: Register a tiered gateway
topic_id: addon.gatewaysjs.gateways-tier
kind: guide
addon_id: gatewaysjs
folders:
  - server_scripts
examples:
  - addon.gatewaysjs.gateways-tier.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Use the Apotheosis frontier tier for a single wave.

## Syntax

`Gateway.customBuilder(id).asApotheosisTieredGateway(tier)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `id` | Identifies the entry. |
| `tier` | `'frontier'` | Material tier to use. |

`.asApotheosisTieredGateway(tier)` selects the tier on a custom gateway builder. The example registers one wave and checks for a pearl.

## Example

```javascript
// Run once on the first player tick after the script loads.
let tierChecked = false

// Use the Apotheosis frontier tier for a single wave.
PlayerEvents.tick(event => {
	if (tierChecked) return
	tierChecked = true
	// Choose an unused gateway identifier.
	const id = 'kubejs:frontier_trial'
	if (Gateway.exists(id)) return
	// Select the world tier.
	const builder = Gateway.customBuilder(id).asApotheosisTieredGateway('frontier')
	// Keep the wave reference while adding its entity.
	const wave = builder.addWave()
	// Type, count.
	wave.addEntity('minecraft:pig', 1)
	wave.buildWave().register()
	console.info('Tier pearl ' + !Gateway.createPearlItem(id).empty)
})
```

## What it does

Registration produces a gateway that can supply a pearl. The accepted tiers are haven, frontier, ascent, summit and pinnacle. The script does not open the gateway.
