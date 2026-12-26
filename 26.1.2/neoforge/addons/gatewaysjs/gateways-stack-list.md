---
title: Prepare a list of gateway rewards
topic_id: addon.gatewaysjs.gateways-stack-list
kind: guide
addon_id: gatewaysjs
folders:
  - server_scripts
examples:
  - addon.gatewaysjs.gateways-stack-list.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Use an item array to prepare a reward for completing a gateway. This example only builds a draft.

## Syntax

`draft.addStackListReward(items)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `items` | `items` | Item stacks granted together. |

`draft.addStackListReward(items)` Check whether the reward builder returns the original draft.

## Example

```javascript
// Prepare the completion reward when server scripts load.
function previewGateReward() {
	// Keep this draft separate from registered gateways.
	const draft = Gateway.customBuilder('kubejs:reward_preview')

	// Include a diamond hoe and two apples in one reward.
	// Item, count.
	const items = [Item.of('minecraft:diamond_hoe'), Item.of('minecraft:apple', 2)]

	// Check whether the reward builder returns the original draft.
	console.info('Completion reward accepted ' + (draft.addStackListReward(items) === draft))
}

previewGateReward()
```

## What it does

The server logs `Completion reward accepted true`. An item array works directly. A JSON string passed to this same call can trigger an item lookup error. The draft never opens a gateway or gives the player items.

In a separate check, a reward wrapper returned the original reward object. This check did not open a gateway.
