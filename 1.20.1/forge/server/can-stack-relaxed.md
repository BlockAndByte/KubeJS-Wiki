---
title: "Compare stacks for insertion"
topic_id: core.server.can-stack-relaxed
kind: reference
folders:
  - server_scripts
---

The Java helper classes are in `dev.latvian.mods.kubejs.item`. `canItemStacksStack()` matched identical sticks and rejected a stick with different NBT. It also matched two identical diamond hoes. The relaxed variant `canItemStacksStackRelaxed()` rejected the unstackable hoes and accepted matching sticks.
