---
title: "Read the amount in ME storage"
topic_id: addon.applied-kubejs.storage-snapshot
kind: reference
addon_id: applied-kubejs
section: Addons
---

Requires [Applied KubeJS v1.0.0](https://modrinth.com/mod/applied-kubejs/version/zQj5KHOz).

## What it does

A powered drive held a 1k item cell. `AE2Keys.fromString` recognized `item:minecraft:apple` and `fluid:minecraft:water`. The apple key matched the key wrapped from an apple stack. An invalid string returned null.

After inserting eight apples, the test explicitly refreshed the addon’s network snapshot through its Java API. `storageTotalAmount` then read eight and the drive returned all eight. One threshold watch was registered and cleared. Callback delivery remains unverified.
