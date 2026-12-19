---
title: "Damage a held item"
topic_id: core.server.damage-held-item
kind: reference
folders:
  - server_scripts
---

On a zombie, `damageHeldItem()` took one durability from a diamond hoe. Calling `damageHeldItem('main_hand', 3)` took three more. Supplying a break callback as the third argument ran it when the tool broke and left the hand empty.
