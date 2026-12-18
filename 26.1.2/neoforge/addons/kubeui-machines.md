---
title: Use machines, trades and loot
topic_id: addon.kubeui.machines
kind: reference
addon_id: kubeui
checked_kubejs: 26.1.2-8.0.9
folders:
  - server_scripts
section: Addons
---

Checked with KubeUI 0.4.0 and KubeJS 26.1.2-8.0.9.

## Trades, loot and machines

A single-use offer priced at two emeralds rejected one emerald and stopped matching after one recorded trade. The trade ID appeared in the player’s history.

A loot table with a single entry for three sticks returned three sticks. An unknown table returned an empty stack. Party members could share experience while loot sharing stayed off.

A saw configured for two ticks at 3 energy per tick produced nothing without power. Charging it with 6 energy let it convert one oak log into four planks on the second processing tick.

## Display a boss bar and vote on loot

In an integrated world, a boss bar started at 8 out of 10. Updating it changed the client value to 4. Hiding the bar removed the entry. Hiding an area indicator changed its visibility to false and retained the previous radius.

In a two-participant vote, the connected player chose need and a simulated player chose greed. The connected player received both sticks. A separate home check moved the player three blocks and returned them to the saved position.
