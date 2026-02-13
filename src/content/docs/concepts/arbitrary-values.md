---
title: Arbitrary Values
description: Using bracket notation for custom values outside the default scale.
---

When the default Tailwind scale doesn't have the exact value you need, use bracket notation to set any value directly.

```swift
.sw("p-[20px] w-[300] bg-[#1da1f2] text-[22px] rounded-[12]")
```

## Quick reference

| Category | Syntax | Example |
|----------|--------|---------|
| Spacing | `p-[{value}]` | `p-[20px]` → 20pt padding |
| Sizing | `w-[{value}]` | `w-[300]` → 300pt width |
| Colors | `bg-[#{hex}]` | `bg-[#1da1f2]` → custom background |
| Border radius | `rounded-[{value}]` | `rounded-[12]` → 12pt radius |
| Font size | `text-[{value}]` | `text-[22px]` → 22pt font |

## Examples

### Spacing and sizing

Use bracket notation with any spacing or sizing utility:

```swift
.sw("p-[20px]")       // 20pt padding
.sw("p-[1.5rem]")     // 24pt padding (1.5 × 16)
.sw("w-[300]")        // 300pt width
.sw("h-[200px]")      // 200pt height
.sw("m-[13px]")       // 13pt margin
```

### Colors

Use 6-digit hex colors in brackets with any color utility:

```swift
.sw("bg-[#1da1f2]")   // Twitter blue background
.sw("text-[#ff6b6b]") // Custom red text
.sw("border-[#333333]") // Dark border
.sw("fill-[#00ff88]") // Custom fill on Shapes
```

### Border radius

```swift
.sw("rounded-[12]")   // 12pt corner radius
.sw("rounded-[20px]") // 20pt corner radius
```

### Font size

```swift
.sw("text-[22px]")    // 22pt font size
.sw("text-[13px]")    // 13pt font size
```

## Unit conversion

| Unit | Conversion | Example |
|------|-----------|---------|
| `px` | 1:1 to points | `p-[20px]` → 20pt |
| `pt` | 1:1 to points | `p-[20pt]` → 20pt |
| `rem` | × 16 | `p-[1.5rem]` → 24pt |
| (none) | Raw number as points | `w-[300]` → 300pt |

## Macro validation

Arbitrary values are always accepted by the `#sw()` macro — any class containing `[...]` brackets is treated as valid:

```swift
// No build warning — bracket values are always allowed
.styles(#sw("p-[13px] bg-[#1da1f2] w-[500]"))
```
