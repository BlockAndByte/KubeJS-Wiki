---
title: "Transfer source to and from a jar"
topic_id: addon.arsjs.source-jar
kind: reference
addon_id: arsjs
section: Addons
---

Requires [ArsJS 1.0.0](https://www.curseforge.com/minecraft/mc-mods/arsjs/files/10273729).

## What it does

An Ars Nouveau source jar with 500 units held 700 after adding 200 and 600 after removing 100. At a radius of four blocks, `ArsSource.findAvailable` returned 600. The nearby check accepted a request for 100 and rejected 9,999.

Both `take` forms succeeded. Withdrawing 50 and another 100 with particles disabled left 450 units. Sending 100 back raised the balance to 550.
