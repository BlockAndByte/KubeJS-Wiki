---
title: Define a chance and quantity range
topic_id: addon.productivebeesjs.productivebees-chanced
kind: guide
addon_id: productivebeesjs
folders:
  - server_scripts
examples:
  - addon.productivebeesjs.productivebees-chanced.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Create an output definition and inspect its limits in the server log. This example does not register a recipe.

## Syntax

`ProductiveBees.chancedOutput(stack, min, max, chance)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `stack` | `diamondComb` | Item stack to use. |
| `min` | `1` | Lower bound of the range. |
| `max` | `3` | Upper bound of the range. |
| `chance` | `0.25` | Chance of producing this result, expressed as a fraction. |

`ProductiveBees.chancedOutput(stack, min, max, chance)` supplies the product stack, both count limits and the probability as a fraction.

## Example

```javascript
// Build a possible output for a diamond bee comb.
const diamondComb = ProductiveBees.comb('productivebees:gems/diamond')

// Set a range of one to three combs at a 25% chance.
// Output, min count, max count, chance.
const output = ProductiveBees.chancedOutput(diamondComb, 1, 3, 0.25)

// Print the quantity limits and the chance as a fraction.
console.info('Comb output ' + [output.min(), output.max(), output.chance()].join('/'))
```

## What it does

The definition specifies one to three combs with a 25% chance. The minimum cannot fall below one. The maximum cannot fall below the minimum. The chance stays between zero and one. A comb’s bee type matters for matching. A custom name alone did not restrict matching on a diamond hoe.
