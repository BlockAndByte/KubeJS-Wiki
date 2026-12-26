---
title: "Scale energizing recipe costs"
topic_id: addon.powahjs.powah-all-costs
kind: guide
addon_id: powahjs
folders:
  - server_scripts
examples:
  - addon.powahjs.powah-all-costs.example
section: Addons
---

Choose the form that fits your script. Run the examples separately.

## Scale the cost of every energizing recipe

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Apply one multiplier to energizing recipes. Test this separately from other energy changes.

To change only the niotic crystal cost, use [Scale energizing recipe costs](powah-all-costs.md) instead.

### Syntax

`Powah.scaleEnergizingEnergy(event, multiplier)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `event` | `event` | Provides the current event. |
| `multiplier` | `0.5` | Factor applied to the original energy cost. |

`Powah.scaleEnergizingEnergy(event, multiplier)` takes the recipe event and a factor. Passing 0.5 halves every energizing cost.

### Example

```javascript
// Change the energy cost of all energizing recipes.
ServerEvents.recipes(event => {
	// Multiply each positive cost by one half.
	// Event, multiplier.
	Powah.scaleEnergizingEnergy(event, 0.5)
})
```

### What it does

In Powah 7.0.4-alpha, the recipe costs dropped to 5,000 FE for energized steel, 150,000 FE for niotic crystal and 500,000 FE for spirited crystal.

## Scale the cost of a single energizing recipe

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Use a recipe ID to change one energy cost. Run this example without the global multiplier.

### Syntax

`Powah.scaleEnergizingEnergy(event, filter, multiplier)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `event` | `event` | Provides the current event. |
| `filter` | `{ id: 'powah:energizing/niotic_crystal' }` | Limits which entries the call affects. |
| `multiplier` | `0.5` | Factor applied to the original energy cost. |

`Powah.scaleEnergizingEnergy(event, filter, multiplier)` applies the factor only to matching recipes. The example selects the original niotic crystal ID.

### Example

```javascript
// Reduce the cost of one energizing recipe.
ServerEvents.recipes(event => {
	// Charge half the usual energy for a niotic crystal.
	// Event, recipe filter, multiplier.
	Powah.scaleEnergizingEnergy(event, { id: 'powah:energizing/niotic_crystal' }, 0.5)
})
```

### What it does

Niotic crystal dropped from 300,000 to 150,000 FE. Energized steel stayed at 10,000 FE and spirited crystal stayed at 1,000,000 FE.
