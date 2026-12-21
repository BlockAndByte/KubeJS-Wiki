---
title: Commit an energy extraction
topic_id: core.startup.block-hook-energy-tx-extract
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-hook-energy-tx-extract.example
section: Startup scripts
related:
  - core.startup.block-hook-tank-tx-extract
  - core.startup.block-hook-tank-tx-insert
  - core.startup.block-hook-energy-tx-insert
  - core.startup.block-hook-energy-spend
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

In a test world, place a fresh block in an empty space with `/setblock ~ ~ ~1 kubejs:block_hook_energy_tx_extract`. Right-click it while holding stone and check the server log. Each click resets the example value, so use a disposable block.

## Syntax

`extract(amount, transaction)` returns the amount accepted inside the transaction. Call `commit()` before closing to keep the change.

`StartupEvents.registry(registry, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `registry` | `'block'` | Selects the registry to work with. |
| `callback` | `event => { … }` | Registers entries in the selected registry at startup. |

## Example

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Register kubejs:block_hook_energy_tx_extract with the settings below.
	event
		.create('kubejs:block_hook_energy_tx_extract')
		// ID, accessible sides, capacity, max input, max output, automatic output.
		.blockEntity(info => info.energyStorage('battery', ['east'], 1000, 100, 80, 0))
		.rightClick(ctx => {
			// Get the block entity used by this example.
			const be = ctx.block.entity
			// Look up battery in be.energyWrappers.
			const battery = be.energyWrappers.get('battery')
			// Load the Transaction Java class.
			const Transaction = Java.loadClass(
				'net.neoforged.neoforge.transfer.transaction.Transaction'
			)
			battery.energyStored = 250
			// Open a root transaction for the transfer below.
			const tx = Transaction.openRoot()
			// Declare moved for use below.
			let moved
			try {
				// Amount, transaction.
				moved = battery.extract(150, tx)
				tx.commit()
			} finally {
				tx.close()
			}
			// Store the energy stored result in result.
			const result = String(moved + ' / ' + battery.energyStored)
			// Key, value.
			be.data.putString('last_check', result)
			console.info(result)
		})
})
```

## What it does

Starts with 250 energy units and requests an extraction of 150. The configured extraction limit caps this transfer at 80. Committing applies the change. The log shows `80 / 170` for the amount offered by the transaction and the final stored amount.
