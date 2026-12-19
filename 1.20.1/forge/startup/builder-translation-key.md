---
title: "Read an item builder translation key"
topic_id: core.startup.builder-translation-key
kind: reference
folders:
  - startup_scripts
---

The lamp builder returned `item.kubejs.lamp` from `builderTranslationKey`. Setting `translationKey('custom.audit.gem')` changed the gem builder's key. The custom translation resolved to Translated Gem when read directly. The gem item itself kept `item.kubejs.gem` as its description ID and displayed that untranslated key.
