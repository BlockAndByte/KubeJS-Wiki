---
title: "Remove seed drops from a crop"
topic_id: core.startup.crop-seed-drops
kind: reference
folders:
  - startup_scripts
---

Use `noSeeds()` on a crop builder to leave the seed item out of the harvest. The seed item remains in the item registry.

The test crop dropped no seeds at age 0 or at its maximum age of 2. When mature it still dropped one potato. The comparison crop without `noSeeds()` dropped one seed when mature.
