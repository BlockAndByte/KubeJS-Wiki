---
title: KubeCurios
topic_id: addon.kubecurios.overview
kind: addon
addon_id: kubecurios
section: Addons
---

Register a ring, configure its slot and respond to equipment or combat events. The original examples use KubeCurios 1.3.4. Sections marked 1.4.1 cover the newer behavior. If you installed [KubeJSCurios](../kubejs-curios/kubejs-curios.md), use its separate API.

## Dependencies

KubeCurios 1.4.1 was tested with NeoForge 26.1.2.130, KubeJS 8.0.8, Curios 15.0.0+26.1.2 and Better Advanced Tooltips 2601.1.0-build.11.

## Issues

> KubeCurios 1.4.1 requires those exact KubeJS and Curios versions. NeoForge rejected KubeJS 8.0.9 and Curios 15.0.1 before scripts loaded. Keep KubeCurios disabled on that combination.

## Choosing a 1.4.1 feature

- [Find, replace or clear a specific equipped stack](check-whether-a-ring-is-equipped.md).
- [Track hits separately for a ring and a charm](kubecurios-hit.md).
- [Set up death protection and choose which item fires first](kubecurios-damage.md).
- [Select an active skill and change its cooldown](run-an-active-command-with-a-cooldown.md).
- [Show item data on the HUD and in a tooltip](change-how-an-equipped-ring-looks.md).

Use `/kubecurios inspect @p` to see active items, slots, cooldowns and wear time. `/kubecurios validate` checks the whitelist. `/kubecurios fatalorder` lists death protection priorities. Check `/kubecurios diagnostics list` before clearing recorded diagnostics.

## Guides

[Browse all addons](../index.md)

- [Add armor and toughness to a ring](kubecurios-armor.md)
- [Adjust damage while wearing a ring](kubecurios-damage.md)
- <span id="assign-and-validate-the-ring-slot"></span>[Assign and validate the ring slot](assign-and-validate-the-ring-slot.md)
- <span id="change-how-an-equipped-ring-looks"></span>[Change how an equipped ring looks](change-how-an-equipped-ring-looks.md)
- <span id="check-whether-a-ring-is-equipped"></span>[Check whether a ring is equipped](check-whether-a-ring-is-equipped.md)
- [Grant resistance when hurt](kubecurios-resistance.md)
- <span id="handle-equip-and-unequip-callbacks"></span>[Handle equip and unequip callbacks](handle-equip-and-unequip-callbacks.md)
- [Increase outgoing damage](kubecurios-bonus.md)
- <span id="percentage-display"></span>[Percentage display](percentage-display.md)
- [Read a hit from an equipped ring](kubecurios-hit.md)
- <span id="what-it-does"></span>[Register a ring item](register-a-ring-item.md)
- [Run a command from a ring](kubecurios-active.md)
- <span id="run-an-active-command-with-a-cooldown"></span>[Run an active command with a cooldown](run-an-active-command-with-a-cooldown.md)
- <span id="set-and-clear-a-mobs-target"></span>[Set and clear a mob's target](set-and-clear-a-mobs-target.md)
- [Show a beam to a player](kubecurios-beam.md)
