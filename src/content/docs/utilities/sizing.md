---
title: Sizing
description: Utilities for controlling the width, height, and aspect ratio of an element.
---

## Width

Utilities for setting the width of an element.

### Quick reference

| Class | SwiftUI Modifier |
|-------|-----------------|
| `w-{n}` | `.frame(width: n * 4)` |
| `w-full` | `.frame(maxWidth: .infinity)` |
| `w-screen` | `.frame(width: UIScreen.main.bounds.width)` |
| `w-auto` | No constraint |
| `w-[{value}]` | `.frame(width: {value})` |

### Basic example

Use `w-{n}` utilities like `w-32` and `w-64` to set an element to a fixed width:

```swift
Text("w-32").sw("w-32 bg-pink-100")   // 128pt wide
Text("w-64").sw("w-64 bg-pink-100")   // 256pt wide
Text("w-full").sw("w-full bg-pink-100") // Full width
```

---

## Height

Utilities for setting the height of an element.

### Quick reference

| Class | SwiftUI Modifier |
|-------|-----------------|
| `h-{n}` | `.frame(height: n * 4)` |
| `h-full` | `.frame(maxHeight: .infinity)` |
| `h-screen` | `.frame(height: UIScreen.main.bounds.height)` |
| `h-auto` | No constraint |
| `h-[{value}]` | `.frame(height: {value})` |

### Basic example

```swift
Color.clear.sw("h-16 bg-pink-100")   // 64pt tall
Color.clear.sw("h-32 bg-pink-100")   // 128pt tall
```

---

## Size (both dimensions)

Use `size-{n}` to set both width and height simultaneously.

### Quick reference

| Class | SwiftUI Modifier |
|-------|-----------------|
| `size-{n}` | `.frame(width: n * 4, height: n * 4)` |
| `size-full` | `.frame(maxWidth: .infinity, maxHeight: .infinity)` |

### Basic example

```swift
Image(systemName: "star.fill")
    .sw("size-8")    // 32×32pt

Circle()
    .sw("fill-pink-500 size-16")  // 64×64pt circle
```

---

## Min & Max

### Quick reference

| Class | SwiftUI Modifier |
|-------|-----------------|
| `min-w-0` | `.frame(minWidth: 0)` |
| `max-w-xs` | `.frame(maxWidth: 320)` |
| `max-w-sm` | `.frame(maxWidth: 384)` |
| `max-w-md` | `.frame(maxWidth: 448)` |
| `max-w-lg` | `.frame(maxWidth: 512)` |
| `max-w-xl` | `.frame(maxWidth: 576)` |
| `max-w-2xl` | `.frame(maxWidth: 672)` |
| `max-w-full` | `.frame(maxWidth: .infinity)` |
| `min-h-screen` | `.frame(minHeight: screenHeight)` |
| `max-h-full` | `.frame(maxHeight: .infinity)` |

### Basic example

```swift
VStack { /* ... */ }
    .sw("max-w-lg")           // Max 512pt wide

ScrollView { /* ... */ }
    .sw("min-h-screen")       // At least full screen height
```

---

## Aspect Ratio

### Quick reference

| Class | SwiftUI Modifier |
|-------|-----------------|
| `aspect-square` | `.aspectRatio(1, contentMode: .fit)` |
| `aspect-video` | `.aspectRatio(16/9, contentMode: .fit)` |
| `aspect-auto` | No aspect ratio constraint |

### Basic example

```swift
Image("photo")
    .sw("aspect-video w-full")    // 16:9 aspect ratio

Image("avatar")
    .sw("aspect-square w-16")     // 64×64pt square
```

---

## Using an arbitrary value

Use bracket notation for exact values outside the scale:

```swift
.sw("w-[300]")        // Exactly 300pt wide
.sw("h-[200px]")      // 200pt tall
.sw("w-[50%]")        // 50% width
```
