---
layout: wiki
title: "Read the purity of a bee gene"
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../server/index.md)

Create a gene item and inspect its stored purity without spawning a bee.

```javascript
// Make a diamond bee type gene with 75 percent purity.
const diamondGene = ProductiveBees.typeGene('diamond', 75)

// Read the first gene from the stack.
const geneData = ProductiveBees.readItemGenes(diamondGene).get(0)
console.info('Diamond gene purity ' + geneData.get('purity'))
```

## What it does

The server logs a purity of 75. The stack stays in the script and does not enter the player inventory.
