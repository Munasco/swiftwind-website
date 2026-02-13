---
title: Shadows & Effects
description: Utilities for controlling box shadow, opacity, blur, and filters.
---

## Box Shadow

Utilities for controlling the box shadow of an element.

### Quick reference

| Class | SwiftUI Modifier |
|-------|-----------------|
| `shadow-sm` | `.shadow(color: .black.opacity(0.05), radius: 1, y: 1)` |
| `shadow` | `.shadow(color: .black.opacity(0.1), radius: 3, y: 1)` |
| `shadow-md` | `.shadow(color: .black.opacity(0.1), radius: 6, y: 4)` |
| `shadow-lg` | `.shadow(color: .black.opacity(0.1), radius: 15, y: 10)` |
| `shadow-xl` | `.shadow(color: .black.opacity(0.1), radius: 25, y: 20)` |
| `shadow-2xl` | `.shadow(color: .black.opacity(0.25), radius: 50, y: 25)` |
| `shadow-inner` | Inner shadow |
| `shadow-none` | No shadow |

### Basic example

Use utilities like `shadow-sm` and `shadow-lg` to apply different shadow sizes:

```swift
VStack { }.sw("p-4 bg-white rounded-lg shadow-sm")
VStack { }.sw("p-4 bg-white rounded-lg shadow-md")
VStack { }.sw("p-4 bg-white rounded-lg shadow-lg")
VStack { }.sw("p-4 bg-white rounded-lg shadow-xl")
```

### Adding a shadow color

```swift
VStack { }.sw("shadow-lg shadow-pink-500 bg-white p-4 rounded-lg")
```

---

## Opacity

Utilities for controlling the opacity of an element.

### Quick reference

| Class | SwiftUI Modifier |
|-------|-----------------|
| `opacity-0` | `.opacity(0)` |
| `opacity-5` | `.opacity(0.05)` |
| `opacity-10` | `.opacity(0.10)` |
| `opacity-25` | `.opacity(0.25)` |
| `opacity-50` | `.opacity(0.50)` |
| `opacity-75` | `.opacity(0.75)` |
| `opacity-100` | `.opacity(1)` |

### Basic example

```swift
Image("photo").sw("opacity-100")   // Fully visible
Image("photo").sw("opacity-75")    // 75%
Image("photo").sw("opacity-50")    // 50%
Image("photo").sw("opacity-25")    // 25%
Image("photo").sw("opacity-0")     // Invisible
```

---

## Blur

Utilities for applying blur to an element.

### Quick reference

| Class | Radius | SwiftUI Modifier |
|-------|--------|-----------------|
| `blur-none` | 0pt | `.blur(radius: 0)` |
| `blur-sm` | 4pt | `.blur(radius: 4)` |
| `blur` | 8pt | `.blur(radius: 8)` |
| `blur-md` | 12pt | `.blur(radius: 12)` |
| `blur-lg` | 16pt | `.blur(radius: 16)` |
| `blur-xl` | 24pt | `.blur(radius: 24)` |
| `blur-2xl` | 40pt | `.blur(radius: 40)` |
| `blur-3xl` | 64pt | `.blur(radius: 64)` |

### Basic example

```swift
Image("photo").sw("blur-sm")    // Slight blur
Image("photo").sw("blur-md")    // Medium blur
Image("photo").sw("blur-xl")    // Heavy blur
```

---

## Drop Shadow

```swift
Image("icon").sw("drop-shadow-sm")
Image("icon").sw("drop-shadow-md")
Image("icon").sw("drop-shadow-lg")
Image("icon").sw("drop-shadow-none")
```

---

## Filters

### Quick reference

| Class | SwiftUI Effect |
|-------|---------------|
| `brightness-{n}` | Adjust brightness (50 = darker, 110 = brighter) |
| `contrast-{n}` | Adjust contrast |
| `grayscale` | Full grayscale |
| `invert` | Color inversion |
| `saturate-{n}` | Adjust saturation |
| `sepia` | Sepia tone |
| `hue-rotate-{n}` | Shift hue by n degrees |

### Basic example

```swift
Image("photo").sw("brightness-110")   // Brighter
Image("photo").sw("contrast-125")     // More contrast
Image("photo").sw("grayscale")        // Black & white
Image("photo").sw("sepia")            // Sepia tone
Image("photo").sw("hue-rotate-90")    // Shift hue 90 degrees
```

---

## Blend Modes

```swift
Image("overlay").sw("mix-blend-multiply")
Image("overlay").sw("mix-blend-screen")
Image("overlay").sw("mix-blend-overlay")
```
