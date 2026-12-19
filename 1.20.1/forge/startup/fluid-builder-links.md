---
title: "Find the related fluid builders"
topic_id: core.startup.fluid-builder-links
kind: reference
folders:
  - startup_scripts
---

The syrup builder exposed `flowingFluid`, `block` and `bucketItem` for flowing syrup, the syrup block and the syrup bucket. The flowing and bucket builders both referenced the original builder. Repeated access to `createAttributes()` returned the stored attributes.
