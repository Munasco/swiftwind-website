---
title: Transforms
description: Utilities for controlling scale, rotation, translation, and skew.
---

## Scale

Utilities for scaling an element.

### Quick reference

| Class | SwiftUI Modifier |
|-------|-----------------|
| `scale-50` | `.scaleEffect(0.5)` |
| `scale-75` | `.scaleEffect(0.75)` |
| `scale-90` | `.scaleEffect(0.9)` |
| `scale-95` | `.scaleEffect(0.95)` |
| `scale-100` | `.scaleEffect(1.0)` |
| `scale-105` | `.scaleEffect(1.05)` |
| `scale-110` | `.scaleEffect(1.1)` |
| `scale-125` | `.scaleEffect(1.25)` |
| `scale-150` | `.scaleEffect(1.5)` |

### Basic example

```swift
Image("icon").sw("scale-75")     // 75% size
Image("icon").sw("scale-100")    // Normal size
Image("icon").sw("scale-125")    // 125% size
```

### Axis-specific scaling

Use `scale-x-{n}` and `scale-y-{n}` to scale on a single axis:

```swift
Image("icon").sw("scale-x-50")    // Squish horizontally
Image("icon").sw("scale-y-150")   // Stretch vertically
```

---

## Rotate

Utilities for rotating an element.

### Quick reference

| Class | SwiftUI Modifier |
|-------|-----------------|
| `rotate-0` | `.rotationEffect(.degrees(0))` |
| `rotate-1` | `.rotationEffect(.degrees(1))` |
| `rotate-2` | `.rotationEffect(.degrees(2))` |
| `rotate-3` | `.rotationEffect(.degrees(3))` |
| `rotate-6` | `.rotationEffect(.degrees(6))` |
| `rotate-12` | `.rotationEffect(.degrees(12))` |
| `rotate-45` | `.rotationEffect(.degrees(45))` |
| `rotate-90` | `.rotationEffect(.degrees(90))` |
| `rotate-180` | `.rotationEffect(.degrees(180))` |
| `-rotate-{n}` | Counter-clockwise rotation |

### Basic example

```swift
Image("icon").sw("rotate-12")     // Slight tilt
Image("icon").sw("rotate-45")     // 45-degree rotation
Image("icon").sw("rotate-90")     // Quarter turn
Image("icon").sw("-rotate-12")    // Tilt other direction
```

---

## Translate

Utilities for moving an element.

### Quick reference

| Class | SwiftUI Modifier |
|-------|-----------------|
| `translate-x-{n}` | `.offset(x: n * 4)` |
| `translate-y-{n}` | `.offset(y: n * 4)` |
| `-translate-x-{n}` | `.offset(x: -(n * 4))` |
| `-translate-y-{n}` | `.offset(y: -(n * 4))` |

### Basic example

```swift
Text("Moved").sw("translate-x-4")     // Move right 16pt
Text("Moved").sw("translate-y-4")     // Move down 16pt
Text("Moved").sw("-translate-x-2")    // Move left 8pt
Text("Moved").sw("-translate-y-2")    // Move up 8pt
```

---

## Skew

Utilities for skewing an element.

### Quick reference

| Class | SwiftUI Effect |
|-------|---------------|
| `skew-x-{n}` | Horizontal skew by n degrees |
| `skew-y-{n}` | Vertical skew by n degrees |
| `-skew-x-{n}` | Negative horizontal skew |
| `-skew-y-{n}` | Negative vertical skew |

### Basic example

```swift
Text("Skewed").sw("skew-x-3")      // Slight horizontal skew
Text("Skewed").sw("skew-y-6")      // Vertical skew
Text("Skewed").sw("-skew-x-12")    // Negative skew
```
