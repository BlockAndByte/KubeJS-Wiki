---
title: Compare Oritech particle impacts
topic_id: addon.kubejs-oritech.compare-impacts
kind: reference
addon_id: kubejs-oritech
folders:
  - server_scripts
section: Addons
---

Choose the result you want when a particle hits a block. Each linked example uses a different block so you can see which handler ran.

| Block and call | Momentum cost | Keeps item | Keeps particle |
| --- | --- | --- | --- |
| [Andesite · `passThrough()`](oritech-impact-andesite.md) | 0 | Yes | Yes |
| [Diorite · `handle(1)`](oritech-impact-diorite.md) | 1 | Yes | Yes |
| [Obsidian · `handle(1, true, false)`](oritech-impact-obsidian.md) | 1 | No | Yes |
| [Stone · `absorb()`](oritech-impact-stone.md) | — | Yes | No |
| [Granite · `absorb(true)`](oritech-impact-granite.md) | — | No | No |
| [Cobblestone · `runDefaultImpact()`](oritech-impact-cobblestone.md) | 2 at speed 1 | Yes | — |

A dash means this comparison makes no claim about that value. The default impact can also affect the block.
