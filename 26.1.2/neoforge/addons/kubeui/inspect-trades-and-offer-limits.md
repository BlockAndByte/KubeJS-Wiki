---
title: Inspect trades and offer limits
topic_id: addon.kubeui.inspect-trades-and-offer-limits
kind: reference
addon_id: kubeui
checked_kubejs: 26.1.2-8.0.9
folders:
  - server_scripts
section: Addons
---

`KubeUIActions.describeTrades(entity, viewer)` returns a message when the entity has no trade pool. Check the entity’s pool before treating the result as a list of offers.

A single-use offer priced at two emeralds rejected one emerald and stopped matching after one recorded trade. The trade ID appeared in the player’s history.
