---
title: Render an equipped item
topic_id: addon.kubejs-curios.render
kind: reference
addon_id: kubejs-curios
checked_kubejs: 26.1.2-8.0.9
folders:
  - client_scripts
section: Addons
---

Checked with KubeJSCurios 2.0.0 and KubeJS 26.1.2-8.0.9.

A client script registered an emerald renderer through `CuriosJSEvents.registerRenderer`. In third-person view, the callback used `submitItem` with a fixed display context to show the emerald above the player. It disappeared after unequipping.
