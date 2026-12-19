---
title: Track item exchange events
topic_id: addon.kubeui.track-item-exchange-events
kind: reference
addon_id: kubeui
checked_kubejs: 26.1.2-8.0.9
folders:
  - server_scripts
section: Addons
---

Exchanging two sticks for 4 units fired `transaction` and then `balanceChanged`. Buying one stick for 3 units fired the same pair with a delta of −3 and a balance of 1. Failed exchanges produced no additional events.
