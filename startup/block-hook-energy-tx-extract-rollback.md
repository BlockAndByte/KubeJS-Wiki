---
layout: wiki
title: "Roll back an energy extraction"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script. In a test world, place a fresh block in an empty space with `/setblock ~ ~ ~1 kubejs:block_hook_energy_tx_extract_rollback`. Right-click it while holding stone and check the server log. Each click resets the example value, so use a disposable block.

```javascript
// Register the content below during startup.
StartupEvents.registry('block', event => {
	// Register kubejs:block_hook_energy_tx_extract_rollback with the settings below.
	event
		.create('kubejs:block_hook_energy_tx_extract_rollback')
		.blockEntity(info => info.energyStorage('battery', ['east'], 1000, 100, 80, 0))
		.rightClick(ctx => {
			// Get the block entity used by this example.
			const be = ctx.getBlock().getEntity()
			// Look up battery in be.energyWrappers.
			const battery = be.energyWrappers.get('battery')
			// Load the Transaction Java class.
			const Transaction = Java.loadClass(
				'net.neoforged.neoforge.transfer.transaction.Transaction'
			)
			battery.setEnergyStored(250)
			// Open a root transaction for the transfer below.
			const tx = Transaction.openRoot()
			// Declare moved for use below.
			let moved
			try {
				moved = battery.extract(150, tx)
			} finally {
				tx.close()
			}
			// Store the energy stored result in result.
			const result = String(moved + ' / ' + battery.getEnergyStored())
			be.data.putString('last_check', result)
			console.info(result)
		})
})
```

## What it does

Starts with 250 energy units and requests an extraction of 150. The configured extraction limit caps this transfer at 80. Closing without committing rolls it back. The log shows `80 / 250` for the amount offered by the transaction and the final stored amount.
