---
title: Manage balances, shops and transfers
topic_id: addon.kubeui.economy
kind: reference
addon_id: kubeui
checked_kubejs: 26.1.2-8.0.9
folders:
  - server_scripts
section: Addons
---

Checked with KubeUI 0.4.0 and KubeJS 26.1.2-8.0.9.

## Check a balance

A deposit of 12 gave the test player a balance of 12. An attempted withdrawal above that balance failed and left it unchanged. A withdrawal of 5 then left 7.

## Shops and transfers

A shop with one stick in stock rejected a purchase at zero balance. Buying the stick for 10 reduced a balance of 20 to 10. Selling it back at the default rate returned 5. The shop rejected a second purchase while out of stock and a second sale with no stick.

With a 25% transfer tax, sending 8 from a balance of 10 left 2 and credited the recipient with 6. Sending to yourself or spending more than the remaining balance failed.

## Item exchanges and events

Exchanging two sticks for 4 units fired `transaction` and then `balanceChanged`. Buying one stick for 3 units fired the same pair with a delta of −3 and a balance of 1. Failed exchanges produced no additional events.
