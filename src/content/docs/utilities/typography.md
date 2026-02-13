---
title: Typography
description: Utilities for controlling font size, weight, alignment, and text styling.
---

## Font Size

Utilities for controlling the font size of an element.

### Quick reference

| Class | Size | SwiftUI Modifier |
|-------|------|-----------------|
| `text-xs` | 12pt | `.font(.system(size: 12))` |
| `text-sm` | 14pt | `.font(.system(size: 14))` |
| `text-base` | 16pt | `.font(.system(size: 16))` |
| `text-lg` | 18pt | `.font(.system(size: 18))` |
| `text-xl` | 20pt | `.font(.system(size: 20))` |
| `text-2xl` | 24pt | `.font(.system(size: 24))` |
| `text-3xl` | 30pt | `.font(.system(size: 30))` |
| `text-4xl` | 36pt | `.font(.system(size: 36))` |
| `text-5xl` | 48pt | `.font(.system(size: 48))` |
| `text-6xl` | 60pt | `.font(.system(size: 60))` |
| `text-7xl` | 72pt | `.font(.system(size: 72))` |
| `text-8xl` | 96pt | `.font(.system(size: 96))` |
| `text-9xl` | 128pt | `.font(.system(size: 128))` |
| `text-[{value}]` | custom | `.font(.system(size: {value}))` |

### Basic example

Use utilities like `text-sm` and `text-lg` to set the font size:

```swift
Text("The quick brown fox").sw("text-sm")    // 14pt
Text("The quick brown fox").sw("text-base")  // 16pt
Text("The quick brown fox").sw("text-lg")    // 18pt
Text("The quick brown fox").sw("text-xl")    // 20pt
Text("The quick brown fox").sw("text-2xl")   // 24pt
```

### Using an arbitrary value

```swift
Text("Custom size").sw("text-[22px]")    // 22pt
```

---

## Font Weight

Utilities for controlling the font weight of an element.

### Quick reference

| Class | SwiftUI Weight |
|-------|---------------|
| `font-thin` | `.ultraLight` |
| `font-extralight` | `.thin` |
| `font-light` | `.light` |
| `font-normal` | `.regular` |
| `font-medium` | `.medium` |
| `font-semibold` | `.semibold` |
| `font-bold` | `.bold` |
| `font-extrabold` | `.heavy` |
| `font-black` | `.black` |

### Basic example

```swift
Text("Light").sw("font-light")
Text("Normal").sw("font-normal")
Text("Medium").sw("font-medium")
Text("Semibold").sw("font-semibold")
Text("Bold").sw("font-bold")
```

---

## Text Color

Utilities for controlling the text color. See [Colors](/utilities/colors/) for all palettes.

### Quick reference

| Class | SwiftUI Modifier |
|-------|-----------------|
| `text-{color}-{shade}` | `.foregroundColor(color)` |
| `text-white` | `.foregroundColor(.white)` |
| `text-black` | `.foregroundColor(.black)` |
| `text-[#{hex}]` | `.foregroundColor(Color(hex))` |

### Basic example

```swift
Text("Pink text").sw("text-pink-500")
Text("Slate text").sw("text-slate-900")
Text("White text").sw("text-white")
Text("Custom hex").sw("text-[#1da1f2]")
```

---

## Text Alignment

### Quick reference

| Class | SwiftUI Modifier |
|-------|-----------------|
| `text-left` | `.multilineTextAlignment(.leading)` |
| `text-center` | `.multilineTextAlignment(.center)` |
| `text-right` | `.multilineTextAlignment(.trailing)` |

### Basic example

```swift
Text("Left aligned").sw("text-left")
Text("Centered").sw("text-center")
Text("Right aligned").sw("text-right")
```

---

## Text Transform

### Quick reference

| Class | SwiftUI Effect |
|-------|---------------|
| `uppercase` | `text.uppercased()` |
| `lowercase` | `text.lowercased()` |
| `capitalize` | `text.capitalized` |
| `normal-case` | No transform |

---

## Text Decoration

### Quick reference

| Class | SwiftUI Modifier |
|-------|-----------------|
| `underline` | `.underline()` |
| `line-through` | `.strikethrough()` |
| `no-underline` | Remove underline |
| `overline` | `.overline()` |

---

## Font Style

| Class | SwiftUI Modifier |
|-------|-----------------|
| `italic` | `.italic()` |
| `not-italic` | Remove italic |

---

## Line Clamping

Utilities for controlling the number of visible text lines.

### Quick reference

| Class | SwiftUI Modifier |
|-------|-----------------|
| `line-clamp-1` | `.lineLimit(1)` |
| `line-clamp-2` | `.lineLimit(2)` |
| `line-clamp-3` | `.lineLimit(3)` |
| `line-clamp-{n}` | `.lineLimit(n)` |
| `truncate` | `.lineLimit(1).truncationMode(.tail)` |

### Basic example

```swift
Text("A very long paragraph...")
    .sw("line-clamp-2 text-sm text-slate-600")

Text("Single line with ellipsis")
    .sw("truncate")
```

---

## Letter Spacing

### Quick reference

| Class | SwiftUI Modifier |
|-------|-----------------|
| `tracking-tighter` | `.tracking(-0.8)` |
| `tracking-tight` | `.tracking(-0.4)` |
| `tracking-normal` | `.tracking(0)` |
| `tracking-wide` | `.tracking(0.4)` |
| `tracking-wider` | `.tracking(0.8)` |
| `tracking-widest` | `.tracking(1.6)` |

---

## Line Height

### Quick reference

| Class | SwiftUI Modifier |
|-------|-----------------|
| `leading-none` | `.lineSpacing(0)` (1.0×) |
| `leading-tight` | `.lineSpacing` (1.25×) |
| `leading-snug` | `.lineSpacing` (1.375×) |
| `leading-normal` | `.lineSpacing` (1.5×) |
| `leading-relaxed` | `.lineSpacing` (1.625×) |
| `leading-loose` | `.lineSpacing` (2.0×) |
