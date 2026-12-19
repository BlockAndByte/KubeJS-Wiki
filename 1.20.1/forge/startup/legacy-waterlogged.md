---
title: "Check waterlogging support"
topic_id: core.startup.legacy-waterlogged
kind: reference
folders:
  - startup_scripts
---

The builder reported true for `canBeWaterlogged()` after adding the waterlogged property. Calling the deprecated `setWaterlogged(false)` afterward left the property in place. The transparent test block returned a shade brightness of 1.
