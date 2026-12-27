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

Prepare a completion reward for a gateway without registering the draft. Create the stacks inside `ServerEvents.loaded`. On Minecraft 26.1.2 a top-level `Item.of` call here fails with `Components not bound yet`.

## Syntax

`ServerEvents.loaded(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Waits until the server has finished loading. |

`Gateway.customBuilder(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:reward_preview'` | Names the draft gateway. |

`Item.of(item, count)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `item` | `'minecraft:apple'` | Selects the item for the second stack. |
| `count` | `2` | Creates two apples. The hoe uses the one-argument form for one item. |

`draft.addStackListReward(items)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `items` | `items` | Groups the diamond hoe and two apples into one reward. |

## Example

```javascript
// Wait until the server has loaded the item components.
ServerEvents.loaded(event => {
	// Keep this draft separate from registered gateways.
	const draft = Gateway.customBuilder('kubejs:reward_preview')
	// Include a diamond hoe and two apples in one reward.
	const items = [Item.of('minecraft:diamond_hoe'), Item.of('minecraft:apple', 2)]
	// Check whether the reward builder returns the original draft.
	console.info('Completion reward accepted ' + (draft.addStackListReward(items) === draft))
})
```

## What it does

The server logged `Completion reward accepted true`. The method returned the same draft, so you can continue configuring it. The example leaves the draft unregistered.
