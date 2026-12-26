---
title: Spawn a bee from an upright oak log
topic_id: addon.productivebeesjs.productivebees-oak
kind: guide
addon_id: productivebeesjs
folders:
  - server_scripts
examples:
  - addon.productivebeesjs.productivebees-oak.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

This example uses the log axis, game mode and tool to decide when to spawn a bee.

## Syntax

`event.add(id, block, bee).blockProperty(property, value).count(ingredient).chance(chance).angry(enabled).ignoreCreative(enabled).requireNoSilkTouch(enabled)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:orchard_bee'` | Identifies the entry. |
| `block` | `'minecraft:oak_log'` | Block to use. |
| `bee` | `'productivebees:gems/diamond'` | Bee that performs the block conversion. |
| `property` | `'axis'` | Block state property to test before applying the rule. |
| `value` | `'y'` | Value that the named block property must match. |
| `ingredient` | `1` | Restricts the count to matching stacks. |
| `chance` | `1` | Probability of the outcome. |
| `angry.enabled` | `false` | Controls whether the bee becomes angry. |
| `ignoreCreative.enabled` | `true` | Controls whether the rule ignores creative players. |
| `requireNoSilkTouch.enabled` | `true` | Requires the tool to lack Silk Touch when enabled. |

`event.add(id, block, bee)` identifies the rule, source block and bee. `.blockProperty('axis', 'y')` limits it to upright logs.

## Example

```javascript
// Spawn one calm diamond bee from an upright oak log.
ProductiveBeesEvents.registerBlockBreakSpawns(event => {
	// Skip creative players and tools with Silk Touch.
	// Rule ID, block, bee ID.
	event.add('kubejs:orchard_bee', 'minecraft:oak_log', 'productivebees:gems/diamond')
		// Property name, expected value.
		.blockProperty('axis', 'y')
		.count(1)
		.chance(1)
		.angry(false)
		.ignoreCreative(true)
		.requireNoSilkTouch(true)
})
```

## What it does

In a simulated block break, upright oak spawned one diamond bee. Sideways oak, birch, creative mode and a Silk Touch axe each produced none.
