---
title: "Create a type variable builder"
topic_id: addon.classjs.type-variable
kind: guide
addon_id: classjs
section: Addons
folders:
  - startup_scripts
examples:
  - addon.classjs.type-variable.example1
---

Requires [ClassJS 0.1-alpha.6](https://modrinth.com/mod/classjs/version/5Ofxu8pt).

`kubejs/startup_scripts/classjs_type-variable.js`

## Syntax

`SignatureUtils.typeVariableBuilder('E')` Create a type variable called E and inspect the returned builder.

## Example

```javascript
// Create a type variable called E and inspect the returned builder.
const typevarResult = SignatureUtils.typeVariableBuilder('E').getClass().getSimpleName()
console.info('typevar ' + typevarResult)
```

## What it does

The letter E names the type variable. The log shows `TypeVarBuilder`, the class of the builder returned by the call.
