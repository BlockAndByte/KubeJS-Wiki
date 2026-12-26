---
title: "Copy the input count to a stack"
topic_id: addon.kubejs-tfc.copy-the-input-count-to-a-stack
kind: guide
addon_id: kubejs-tfc
section: Addons
folders:
  - startup_scripts
examples:
  - addon.kubejs-tfc.copy-the-input-count-to-a-stack.example1
---

Requires [KubeJS TFC 2.1.0](overview.md).

Save this in `kubejs/startup_scripts/kubejs-tfc_copy-the-input-count-to-a-stack.js`. Restart Minecraft.

## Syntax

`amount.applicatorWithInput(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `(output, input, context) => { … }` | Receives the output, original input and context so the result can use input data. |

`applicatorWithInput(callback)` supplies the output, input and crafting context. Return the updated output stack.

## Example

```javascript
// Copy the input quantity to the output stack.
StartupEvents.registry('tfc:item_stack_modifiers', event => {
	// Register a modifier that depends on the input.
	const amount = event.create('kubejs:copy_amount')
	// Receive the output stack, input stack and crafting context.
	amount.applicatorWithInput((output, input, context) => output.withCount(input.count))
	global.inputMod = amount
})
```

## What it does

The test applied the modifier to one stick with three diamonds as input. The result was three sticks. This registers a modifier without adding a recipe.
