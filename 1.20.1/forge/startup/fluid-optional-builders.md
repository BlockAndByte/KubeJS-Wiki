---
title: "Check which fluid builders remain"
topic_id: core.startup.fluid-optional-builders
kind: reference
folders:
  - startup_scripts
---

Calling `gaseous().noBlock().noBucket()` left the flowing fluid builder available while `block` and `bucketItem` were null. Reading `isGaseous` directly from the builder returned undefined for both fluids.
