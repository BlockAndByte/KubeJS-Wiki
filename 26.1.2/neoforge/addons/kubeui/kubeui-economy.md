---
title: Check a player’s balance
check_scope: Server command
topic_id: addon.kubeui.economy
kind: guide
addon_id: kubeui
checked_kubejs: 26.1.2-8.0.9
folders:
  - server_scripts
section: Addons
examples:
  - addon.kubeui.economy.example
---

With KubeUI 0.4.0 installed, run `/coins` as a player and check the server log.

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

## Syntax

`ServerEvents.basicCommand(command, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `command` | `'coins'` | The command name without a leading slash. |
| `callback` | `event => { … }` | Runs when someone enters this command. The example requires a player. |

`KubeUIActions.balance(player, currency)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `player` | `event.player` | Player affected by the operation. |
| `currency` | `'example_coins'` | Currency whose balance is requested. |

`KubeUIActions.balance(event.player, 'example_coins')` Read this player's balance for the named currency.

## Example

```javascript
// Register /coins and run this handler for each command.
ServerEvents.basicCommand('coins', event => {
	if (!event.player) return
	// Register a currency for this example.
	KubeUIActions.registerCurrency('example_coins')
	// Read this player's balance for the named currency.
	const amount = KubeUIActions.balance(event.player, 'example_coins')
	console.info('Coins: ' + amount)
})
```

## What it does

For a new account, the server logs `Coins: 0`. Checking the balance leaves it unchanged.

## Check a balance

To check whether a currency is registered, look for its ID in `KubeUIActions.knownCurrencies()`. A new ID was absent before `registerCurrency` and present immediately afterward.

Check the balance before charging a player. With 12 units deposited, an attempt to withdraw more than 12 failed without changing the balance. Withdrawing 5 left 7.

## Further reading

- <span id="shops-and-transfers"></span>[Buy an item from a shop](buy-an-item-from-a-shop.md)
- <span id="buy-from-a-merchant"></span>[Buy from an NPC merchant](buy-from-an-npc-merchant.md)
- <span id="item-exchanges-and-events"></span>[Track item exchange events](track-item-exchange-events.md)
- <span id="transfer-a-balance"></span>[Transfer a balance between players](transfer-a-balance-between-players.md)
