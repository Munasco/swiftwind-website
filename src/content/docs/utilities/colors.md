---
title: Colors
description: Utilities for controlling background, text, and border colors.
---

Swiftwind includes all 22 Tailwind v4 color palettes with shades 50 through 950 — 242 colors total. Colors are computed from the official OKLch source values.

## Background Color

Utilities for controlling the background color of an element.

### Quick reference

| Class | SwiftUI Modifier |
|-------|-----------------|
| `bg-{color}-{shade}` | `.background(color)` |
| `bg-white` | `.background(.white)` |
| `bg-black` | `.background(.black)` |
| `bg-transparent` | `.background(.clear)` |
| `bg-[#{hex}]` | `.background(Color(hex))` |

### Basic example

```swift
VStack { }.sw("bg-pink-500")     // Pink background
VStack { }.sw("bg-slate-100")    // Light gray background
VStack { }.sw("bg-white")        // White background
VStack { }.sw("bg-transparent")  // Transparent
```

### Using an arbitrary value

```swift
VStack { }.sw("bg-[#1da1f2]")   // Custom hex background
```

---

## Text Color

Utilities for controlling the text color. Uses the same `text-{color}-{shade}` pattern.

### Quick reference

| Class | SwiftUI Modifier |
|-------|-----------------|
| `text-{color}-{shade}` | `.foregroundColor(color)` |
| `text-white` | `.foregroundColor(.white)` |
| `text-black` | `.foregroundColor(.black)` |
| `text-[#{hex}]` | `.foregroundColor(Color(hex))` |

### Basic example

```swift
Text("Pink").sw("text-pink-500")
Text("Dark slate").sw("text-slate-900")
Text("White").sw("text-white")
Text("Custom").sw("text-[#ff6b6b]")
```

---

## Border Color

Utilities for controlling the border color. Must be combined with a border width class.

### Basic example

```swift
VStack { }.sw("border border-pink-300")
VStack { }.sw("border-2 border-slate-200")
VStack { }.sw("border border-[#ff0000]")
```

---

## Shadow Color

```swift
VStack { }.sw("shadow-lg shadow-pink-500")
```

---

## Accent Color

Tint color for interactive controls like Toggle and Slider:

```swift
Toggle("Dark mode", isOn: $isDark)
    .sw("accent-pink-500")
```

---

## Available Palettes

All palettes include shades: 50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950.

| Gray scales | Warm colors | Cool colors | Purple & Pink |
|------------|-------------|-------------|---------------|
| `slate` | `red` | `teal` | `violet` |
| `gray` | `orange` | `cyan` | `purple` |
| `zinc` | `amber` | `sky` | `fuchsia` |
| `neutral` | `yellow` | `blue` | `pink` |
| `stone` | `lime` | `indigo` | `rose` |
| | `green` | | |
| | `emerald` | | |

Plus `white`, `black`, and `transparent`.

See the [Color Palettes](/reference/color-palettes/) reference for all 242 hex values.
