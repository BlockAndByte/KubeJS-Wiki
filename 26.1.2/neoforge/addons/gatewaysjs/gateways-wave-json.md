---
title: Prepare a wave reward from JSON
topic_id: addon.gatewaysjs.gateways-wave-json
kind: guide
addon_id: gatewaysjs
folders:
  - server_scripts
examples:
  - addon.gatewaysjs.gateways-wave-json.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Use this form when you already have a JSON array of item stacks. The method name includes the Java signature so the script selects the string overload.

## Syntax

`wave['addStackListReward(java.lang.String)'](stacks)` selects the JSON string overload. Use [the array form](gateways-stack-list.md) for a list of stacks.

## Example

```javascript
// Prepare a reward for a single wave.
function previewWaveReward() {
	// Add a wave to an unregistered draft.
	const wave = Gateway.customBuilder('kubejs:wave_preview').addWave()

	// Describe the reward as JSON.
	const stacks = '[{"id":"minecraft:diamond_hoe","count":1}]'

	// Select the string overload explicitly.
	const result = wave['addStackListReward(java.lang.String)'](stacks)
	console.info('Wave reward accepted ' + (result === wave))
}

previewWaveReward()
```

## What it does

The server logs `Wave reward accepted true`. Without the signature, the game tried to read the entire JSON string as an item. The explicit signature also works on the gateway builder. This example leaves the wave unregistered.
