---
title: Shapes & SVG
description: Utilities for controlling fill and stroke on SwiftUI Shape types.
---

Swiftwind supports Tailwind's SVG utilities — `fill-*` and `stroke-*` — directly on SwiftUI `Shape` types.

## Fill

Utilities for controlling the fill color of a Shape.

### Quick reference

| Class | SwiftUI Modifier |
|-------|-----------------|
| `fill-{color}-{shade}` | `.fill(color)` |
| `fill-white` | `.fill(.white)` |
| `fill-black` | `.fill(.black)` |
| `fill-none` | No fill (transparent) |
| `fill-[#{hex}]` | `.fill(Color(hex))` |

### Basic example

```swift
Circle()
    .sw("fill-pink-500 size-16")

RoundedRectangle(cornerRadius: 8)
    .sw("fill-blue-500 w-full h-12")

Rectangle()
    .sw("fill-emerald-400 w-32 h-8")
```

---

## Stroke Color

Utilities for controlling the stroke color of a Shape.

### Quick reference

| Class | SwiftUI Modifier |
|-------|-----------------|
| `stroke-{color}-{shade}` | `.stroke(color, lineWidth:)` |
| `stroke-white` | `.stroke(.white, lineWidth:)` |
| `stroke-black` | `.stroke(.black, lineWidth:)` |
| `stroke-none` | No stroke |
| `stroke-[#{hex}]` | `.stroke(Color(hex), lineWidth:)` |

### Basic example

```swift
Circle()
    .sw("stroke-pink-700 stroke-2 size-16")

RoundedRectangle(cornerRadius: 8)
    .sw("stroke-blue-300 stroke-1 w-full h-12")
```

---

## Stroke Width

Utilities for controlling the stroke width.

### Quick reference

| Class | Width |
|-------|-------|
| `stroke-0` | 0pt |
| `stroke-1` | 1pt |
| `stroke-2` | 2pt |
| `stroke-3` | 3pt |
| `stroke-[{value}]` | Custom width |

---

## Combining fill and stroke

Swiftwind handles the SwiftUI limitation where `.fill()` and `.stroke()` can't both be called on the same `Shape`. It automatically composes them using an overlay:

```swift
// Fill + stroke — works correctly
Circle()
    .sw("fill-pink-500 stroke-pink-700 stroke-2 size-16")

RoundedRectangle(cornerRadius: 8)
    .sw("fill-blue-100 stroke-blue-500 stroke-2 w-full h-12")
```

### With standard view modifiers

Fill and stroke classes are extracted for the Shape. Remaining classes (`w-*`, `h-*`, `shadow-*`, etc.) are passed to the standard View pipeline:

```swift
Circle()
    .sw("fill-pink-500 stroke-pink-700 stroke-2 size-16 shadow-lg")
//   ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^ Shape
//                                             ^^^^^^^^^ View modifier
```

---

## Custom Shapes

Works with any type conforming to `Shape`:

```swift
struct StarShape: Shape {
    func path(in rect: CGRect) -> Path {
        // ... star path
    }
}

StarShape()
    .sw("fill-yellow-400 stroke-yellow-600 stroke-2 size-24 shadow-md")
```

```swift
struct BadgeShape: Shape {
    func path(in rect: CGRect) -> Path {
        // ... badge path
    }
}

BadgeShape()
    .sw("fill-emerald-400 stroke-emerald-700 stroke-2 size-16")
```

---

## Arbitrary values

Use bracket notation for custom fill/stroke colors:

```swift
Circle()
    .sw("fill-[#1da1f2] stroke-[#0d8ecf] stroke-2 size-16")
```
