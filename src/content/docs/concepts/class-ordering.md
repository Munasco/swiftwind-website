---
title: Class Ordering
description: How Swiftwind automatically sorts classes to match CSS behavior.
---

In CSS, the order you write classes doesn't affect the result — specificity and the cascade handle it. In SwiftUI, **modifier order matters**. `.background().padding()` produces a different result from `.padding().background()`.

Swiftwind handles this for you.

## The problem

```swift
// In SwiftUI, these produce DIFFERENT results:
Text("A").padding(16).background(.pink)   // Pink fills the padded area
Text("B").background(.pink).padding(16)   // Pink only behind the text
```

You have to remember the correct modifier sequence every time — typography before sizing, padding before background, background before clip shape, and so on.

## The solution

Swiftwind sorts your classes into the correct SwiftUI modifier order before applying them.

## Ordering reference

| Priority | Category | Example classes | SwiftUI modifier |
|----------|----------|----------------|-----------------|
| 0 | Typography | `text-xl`, `font-bold`, `italic` | `.font()`, `.fontWeight()` |
| 1 | Sizing | `w-32`, `h-16`, `size-8` | `.frame()` |
| 2 | Padding | `p-4`, `px-2`, `py-3` | `.padding()` |
| 3 | Background | `bg-pink-500`, `bg-white` | `.background()` |
| 4 | Clip shape | `rounded-lg`, `rounded-full` | `.clipShape()` |
| 5 | Border & ring | `border`, `border-2`, `ring-2` | `.overlay()` border |
| 6 | Shadow | `shadow-md`, `shadow-lg` | `.shadow()` |
| 7 | Blur & effects | `blur-sm`, `blur-lg` | `.blur()` |

## Examples

### Writing classes in any order

Both of these produce identical views — text styled, then sized, then padded, then background applied, then clipped, then shadow added:

```swift
.sw("shadow-md bg-pink-500 text-white p-4 rounded-lg")
.sw("p-4 bg-pink-500 text-white rounded-lg shadow-md")
```

### Padding before background

The pink background correctly fills the padded area, regardless of class order:

```swift
// Both apply padding first, then background
.sw("bg-pink-500 p-4")
.sw("p-4 bg-pink-500")
```

### Background before clip

The background is applied before the corner radius clips it:

```swift
// Background gets clipped to rounded corners
.sw("bg-white rounded-xl p-6")
```
