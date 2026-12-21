---
title: Commit a water extraction
topic_id: core.startup.block-hook-tank-tx-extract
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-hook-tank-tx-extract.example
section: Startup scripts
related:
  - core.startup.block-hook-energy-insufficient
  - core.startup.block-hook-storage-mutable
  - core.startup.block-hook-tank-tx-insert
  - core.startup.block-hook-energy-tx-extract
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

In a test world, place a fresh block in an empty space with `/setblock ~ ~ ~1 kubejs:block_hook_tank_tx_extract`. Right-click it while holding stone and check the server log. Each click resets the example value, so use a disposable block.

## Syntax

`extract(index, resource, amount, transaction)` returns the amount accepted inside the transaction. Call `commit()` before closing to keep the change.

`StartupEvents.registry(registry, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `registry` | `'block'` | Selects the registry to work with. |
| `callback` | `event => { … }` | Registers entries in the selected registry at startup. |

`tx.commit()`

## Example

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Register kubejs:block_hook_tank_tx_extract with the settings below.
	event
		.create('kubejs:block_hook_tank_tx_extract')
		// ID, accessible sides, capacity, fluid filter.
		.blockEntity(info => info.fluidTank('tank', ['north'], 1000, 'minecraft:water'))
		.rightClick(ctx => {
			// Get the block entity used by this example.
			const be = ctx.block.entity
			// Look up tank in be.fluidWrappers.
			const tank = be.fluidWrappers.get('tank')
			// Load the Transaction Java class.
			const Transaction = Java.loadClass(
				'net.neoforged.neoforge.transfer.transaction.Transaction'
			)
			// Fluid ID, amount in mB.
			tank.fluid = Fluid.of('minecraft:water', 250)
			// Open a root transaction for the transfer below.
			const tx = Transaction.openRoot()
			// Declare moved for use below.
			let moved
			try {
				// Slot, resource, amount, transaction.
				moved = tank.extract(0, tank.getResource(0), 150, tx)
				tx.commit()
			} finally {
				tx.close()
			}
			// Store the amount as long result in result.
			const result = String(moved + ' / ' + tank.getAmountAsLong(0))
			// Key, value.
			be.data.putString('last_check', result)
			console.info(result)
		})
})
```

## What it does

Starts with 250 mB of water and requests an extraction of 150. The tank accepts the entire transfer. Committing applies the change. The log shows `150 / 100` for the amount offered by the transaction and the final stored amount.
