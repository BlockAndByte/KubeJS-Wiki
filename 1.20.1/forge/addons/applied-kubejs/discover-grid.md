---
title: "Find a network after chunk loading"
topic_id: addon.applied-kubejs.discover-grid
kind: reference
addon_id: applied-kubejs
section: Addons
---

Requires [Applied KubeJS v1.0.0](https://modrinth.com/mod/applied-kubejs/version/zQj5KHOz).

## What it does

The test placed an ME drive next to a creative energy cell, unloaded the chunk and loaded it again. `AE2Network.grids()` and `AppliedKJSNetwork.grids()` returned the same nonzero count. The drive position returned data through `gridAt` and `AE2Devices.inspect`. The test network had no crafting CPU.
