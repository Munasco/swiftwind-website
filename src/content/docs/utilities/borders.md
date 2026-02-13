---
title: Borders & Radius
description: Utilities for controlling border radius, width, color, ring, and outline.
---

## Border Radius

Utilities for controlling the border radius of an element.

### Quick reference

| Class | Value | SwiftUI Modifier |
|-------|-------|-----------------|
| `rounded-none` | 0pt | `.clipShape(Rectangle())` |
| `rounded-sm` | 2pt | `.clipShape(RoundedRectangle(cornerRadius: 2))` |
| `rounded` | 4pt | `.clipShape(RoundedRectangle(cornerRadius: 4))` |
| `rounded-md` | 6pt | `.clipShape(RoundedRectangle(cornerRadius: 6))` |
| `rounded-lg` | 8pt | `.clipShape(RoundedRectangle(cornerRadius: 8))` |
| `rounded-xl` | 12pt | `.clipShape(RoundedRectangle(cornerRadius: 12))` |
| `rounded-2xl` | 16pt | `.clipShape(RoundedRectangle(cornerRadius: 16))` |
| `rounded-3xl` | 24pt | `.clipShape(RoundedRectangle(cornerRadius: 24))` |
| `rounded-full` | 9999pt | `.clipShape(Capsule())` |
| `rounded-[{value}]` | custom | `.clipShape(RoundedRectangle(cornerRadius: value))` |

### Basic example

Use utilities like `rounded-sm` and `rounded-lg` to apply different border radius sizes:

```swift
Text("sm").sw("p-4 bg-pink-100 rounded-sm")
Text("md").sw("p-4 bg-pink-100 rounded-md")
Text("lg").sw("p-4 bg-pink-100 rounded-lg")
Text("xl").sw("p-4 bg-pink-100 rounded-xl")
```

### Rounding sides separately

Use `rounded-t-{size}`, `rounded-b-{size}`, `rounded-l-{size}`, and `rounded-r-{size}` to round only one side:

```swift
VStack { }.sw("rounded-t-lg bg-pink-100 p-4")  // Top corners only
VStack { }.sw("rounded-b-lg bg-pink-100 p-4")  // Bottom corners only
VStack { }.sw("rounded-l-lg bg-pink-100 p-4")  // Left corners only
VStack { }.sw("rounded-r-lg bg-pink-100 p-4")  // Right corners only
```

### Creating pills

Use `rounded-full` to create pill-shaped elements:

```swift
Text("Badge")
    .sw("px-3 py-1 bg-pink-500 text-white text-sm font-medium rounded-full")
```

### Using an arbitrary value

```swift
VStack { }.sw("rounded-[12] bg-pink-100 p-4")     // 12pt radius
VStack { }.sw("rounded-[20px] bg-pink-100 p-4")   // 20pt radius
```

---

## Border Width

Utilities for controlling the border width of an element.

### Quick reference

| Class | Width | SwiftUI Modifier |
|-------|-------|-----------------|
| `border` | 1pt | `.overlay(RoundedRectangle(...).stroke(..., lineWidth: 1))` |
| `border-0` | 0pt | No border |
| `border-2` | 2pt | `.overlay(... lineWidth: 2)` |
| `border-4` | 4pt | `.overlay(... lineWidth: 4)` |
| `border-8` | 8pt | `.overlay(... lineWidth: 8)` |

### Basic example

```swift
VStack { }.sw("border bg-white p-4")       // 1pt border
VStack { }.sw("border-2 bg-white p-4")     // 2pt border
VStack { }.sw("border-4 bg-white p-4")     // 4pt border
```

### Border sides

Use `border-t`, `border-b`, `border-l`, `border-r`, `border-x`, `border-y` to control which sides have a border:

```swift
VStack { }.sw("border-t border-slate-200")    // Top only
VStack { }.sw("border-b border-slate-200")    // Bottom only
VStack { }.sw("border-x border-slate-200")    // Left + right
VStack { }.sw("border-y border-slate-200")    // Top + bottom
```

---

## Border Color

Combine a border width class with a color:

```swift
VStack { }.sw("border border-pink-300")
VStack { }.sw("border-2 border-slate-200")
VStack { }.sw("border border-[#ff0000]")
```

---

## Ring

Utilities for creating outline rings around an element.

### Quick reference

| Class | Width |
|-------|-------|
| `ring` | 3pt ring |
| `ring-0` | No ring |
| `ring-1` | 1pt ring |
| `ring-2` | 2pt ring |
| `ring-4` | 4pt ring |

### Basic example

```swift
Button("Focus").sw("ring-2 ring-pink-500 rounded-lg px-4 py-2")
Button("Thick").sw("ring-4 ring-blue-300 rounded-lg px-4 py-2")
```

---

## Outline

```swift
VStack { }.sw("outline-none")
VStack { }.sw("outline")
VStack { }.sw("outline-2")
VStack { }.sw("outline-dashed")
```
