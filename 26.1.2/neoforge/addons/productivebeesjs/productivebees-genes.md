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

## Syntax

`ProductiveBees.typeGene(type, weight)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `type` | `'diamond'` | Bee type represented by the gene. |
| `weight` | `75` | Relative weight when choosing among entries. |

`ProductiveBees.typeGene('diamond', 75)` Bee ID, purity.

## Example

```javascript
// Make a diamond bee type gene with 75 percent purity.
// Bee ID, purity.
const diamondGene = ProductiveBees.typeGene('diamond', 75)

// Read the first gene from the stack.
const geneData = ProductiveBees.readItemGenes(diamondGene).get(0)
console.info('Diamond gene purity ' + geneData.get('purity'))
```

## What it does

The server logs a purity of 75. The stack stays in the script and does not enter the player inventory.

## Gene purity

A diamond type gene defaulted to purity 100. An explicit value of 25 was preserved. An input of negative one produced purity one. A honey treat created with 70 retained that value.
