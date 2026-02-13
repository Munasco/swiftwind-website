---
title: Macro Validation
description: Catch Tailwind class typos at compile time with the #tw() macro.
---

Swiftwind includes a Swift macro that validates your class names at build time. Invalid classes produce compiler warnings before your app runs.

## Quick reference

| API | Use case |
|-----|----------|
| `.sw("...")` | Rapid prototyping, dynamic class strings |
| `.styles(#sw("..."))` | Production code — compile-time safety |

Both produce identical runtime behavior. The macro adds a validation step during compilation.

## Usage

Use `#sw()` with `.styles()` instead of `.sw()`:

```swift
Text("Validated")
    .styles(#sw("text-xl font-bold bg-pink-500"))
```

The macro expands to the same string, but checks every class name against the known Tailwind class list during compilation.

## Catching errors

Typos produce warnings at build time:

```swift
// ⚠️ Warning: Unknown Tailwind class 'fontt-bold'
// ⚠️ Warning: Unknown Tailwind class 'tex-xl'
.styles(#sw("fontt-bold tex-xl"))
```

## What's validated

The macro checks against:

| Type | Examples |
|------|---------|
| Prefixed classes | `p-*`, `m-*`, `bg-*`, `text-*`, `font-*`, `rounded-*`, `shadow-*`, `border-*`, `w-*`, `h-*`, `fill-*`, `stroke-*`, and 60+ more prefixes |
| Exact matches | `flex`, `hidden`, `italic`, `underline`, `truncate`, `sr-only`, and 80+ exact class names |
| Bracket values | Any class with `[...]` is accepted (arbitrary values) |

## Examples

### Valid classes pass silently

```swift
// No warnings — all recognized
.styles(#sw("p-4 bg-pink-500 text-white font-bold rounded-lg shadow-md"))
```

### Typos produce warnings

```swift
// ⚠️ Unknown Tailwind class 'bg-pnk-500'
.styles(#sw("p-4 bg-pnk-500 text-white"))
```

### Arbitrary values always pass

```swift
// No warning — bracket values are always valid
.styles(#sw("p-[13px] bg-[#1da1f2] w-[500]"))
```
