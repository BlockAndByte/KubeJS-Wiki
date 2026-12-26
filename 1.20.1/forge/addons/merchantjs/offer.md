---
title: "Create a trade offer"
topic_id: addon.merchantjs.offer
kind: guide
addon_id: merchantjs
section: Addons
folders:
  - server_scripts
examples:
  - addon.merchantjs.offer.example1
---

Requires [MerchantJS 1.0.0](https://modrinth.com/mod/merchantjs/version/BMGVgRXu).

`kubejs/server_scripts/merchantjs_offer.js`

## Syntax

`MerchantJSUtils.createMerchantOffer(data)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `data` | `{ buy: Item.of('minecraft:emerald').toNBT(), sell: Item.of('minecraft:diamond_hoe').toNBT(), maxUses: 5 }` | Trade data used to build the merchant offer. |

`MerchantJSUtils.createMerchantOffer(data)` reads the payment from `buy` and the result from `sell`. Supply both as item NBT. `maxUses` limits the number of trades. The script creates the offer without assigning it to a villager.

## Example

```javascript
// Construct an offer and print the item the player would receive.
ServerEvents.loaded(event => {
	// Set the purchase cost, output and maximum number of trades.
	const offer = MerchantJSUtils.createMerchantOffer({
		buy: Item.of('minecraft:emerald').toNBT(),
		sell: Item.of('minecraft:diamond_hoe').toNBT(),
		maxUses: 5
	})
	console.info(offer.result.id)
})
```

## What it does

This creates an offer for a diamond hoe in exchange for one emerald and sets a limit of five uses. The script logs the output item ID without opening a trading screen.
