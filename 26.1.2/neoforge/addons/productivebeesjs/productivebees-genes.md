---
title: Read the purity of a bee gene
topic_id: addon.productivebeesjs.productivebees-genes
kind: guide
addon_id: productivebeesjs
folders:
  - server_scripts
examples:
  - addon.productivebeesjs.productivebees-genes.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Create a gene item and inspect its stored purity without spawning a bee.

Create the stack inside `ServerEvents.loaded`. At the top level, the stack can fail to load with `Components not bound yet` on Minecraft 26.1.2.

## Syntax

`ServerEvents.loaded(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs after the server has loaded the item components. |

`ProductiveBees.typeGene(type, purity)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `type` | `'diamond'` | Bee type represented by the gene. |
| `purity` | `75` | Sets the gene purity as a percentage. |

`ProductiveBees.readItemGenes(stack)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `stack` | `diamondGene` | Reads the genes on the newly created stack. |

## Example

```javascript
// Wait until the server has loaded the item components.
ServerEvents.loaded(event => {
	// Make a diamond bee type gene with 75 percent purity.
	// Bee ID, purity.
	const diamondGene = ProductiveBees.typeGene('diamond', 75)

	// Read the first gene from the stack.
	const geneData = ProductiveBees.readItemGenes(diamondGene).get(0)
	console.info('Diamond gene purity ' + geneData.get('purity'))
})
```

## What it does

The server logs a purity of 75. The stack stays in the script and does not enter the player inventory.

## Gene purity

Omit the second argument to use the default purity of 100. Inputs of -1 and 0 both returned 1. Inputs of 1, 25, 75 and 100 kept their values. An input of 101 returned 100. A honey treat created with 70 retained that value.
