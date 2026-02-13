---
title: Layout
description: Utilities for controlling display, flexbox, grid, and overflow.
---

## Display

Utilities for controlling the display behavior of an element.

### Quick reference

| Class | SwiftUI Effect |
|-------|---------------|
| `flex` | Flex container (VStack/HStack) |
| `hidden` | `.hidden()` |
| `visible` | Visible (default) |
| `invisible` | `.opacity(0)` — invisible but takes space |

### Basic example

```swift
VStack { }.sw("flex")      // Flex container
Text("Gone").sw("hidden")  // Hidden
```

## SwiftUI vs web layout behavior

SwiftUI container layout is not identical to CSS layout.

- Parent and child layout are resolved together.
- On stack/grid containers, layout-related classes may impact surrounding container behavior.

For a more neutral wrapper surface (closer to a plain div mental model), prefer `TWViewLayout` and wrapper components like `TWButton` for interactive elements.

```swift
TWViewLayout {
    Text("Item A")
    Text("Item B")
}
.sw("flex-row items-center gap-2 p-4")
```

---

## Flexbox Direction

### Quick reference

| Class | SwiftUI Equivalent |
|-------|-------------------|
| `flex-row` | `HStack` (horizontal) |
| `flex-col` | `VStack` (vertical) |
| `flex-row-reverse` | `HStack` reversed |
| `flex-col-reverse` | `VStack` reversed |

---

## Justify Content

Utilities for controlling how flex items are positioned along the main axis.

### Quick reference

| Class | SwiftUI Alignment |
|-------|------------------|
| `justify-start` | `.leading` / `.top` |
| `justify-center` | `.center` |
| `justify-end` | `.trailing` / `.bottom` |
| `justify-between` | Space between |
| `justify-around` | Space around |
| `justify-evenly` | Space evenly |

---

## Align Items

Utilities for controlling how flex items are positioned along the cross axis.

### Quick reference

| Class | SwiftUI Alignment |
|-------|------------------|
| `items-start` | `.leading` / `.top` |
| `items-center` | `.center` |
| `items-end` | `.trailing` / `.bottom` |
| `items-baseline` | `.firstTextBaseline` |
| `items-stretch` | Default stretch |

---

## Flex Properties

### Quick reference

| Class | SwiftUI Effect |
|-------|---------------|
| `flex-1` | Grow to fill available space |
| `flex-auto` | Grow and shrink as needed |
| `flex-initial` | Shrink but don't grow |
| `flex-none` | Don't grow or shrink |
| `grow` | Allow growing |
| `grow-0` | Prevent growing |
| `shrink` | Allow shrinking |
| `shrink-0` | Prevent shrinking |

---

## Gap

Utilities for controlling the gap between child elements.

### Quick reference

| Class | SwiftUI Modifier |
|-------|-----------------|
| `gap-{n}` | `spacing: n * 4` on VStack/HStack |

### Basic example

```swift
HStack { }.sw("gap-2")    // 8pt gap between items
VStack { }.sw("gap-4")    // 16pt gap
HStack { }.sw("gap-8")    // 32pt gap
```

---

## Grid

### Quick reference

| Class | SwiftUI Effect |
|-------|---------------|
| `grid-cols-{n}` | n-column grid |
| `grid-rows-{n}` | n-row grid |
| `col-span-{n}` | Span n columns |
| `row-span-{n}` | Span n rows |

### Basic example

```swift
LazyVGrid(columns: /*...*/) { }
    .sw("grid-cols-2")        // 2-column grid

LazyVGrid(columns: /*...*/) { }
    .sw("grid-cols-3 gap-4")  // 3-column grid with 16pt gap
```

---

## Z-Index

### Quick reference

| Class | SwiftUI Modifier |
|-------|-----------------|
| `z-0` | `.zIndex(0)` |
| `z-10` | `.zIndex(10)` |
| `z-20` | `.zIndex(20)` |
| `z-30` | `.zIndex(30)` |
| `z-40` | `.zIndex(40)` |
| `z-50` | `.zIndex(50)` |

---

## Overflow

### Quick reference

| Class | SwiftUI Modifier |
|-------|-----------------|
| `overflow-hidden` | `.clipped()` |
| `overflow-visible` | Default (no clipping) |
| `overflow-scroll` | `ScrollView` |
| `overflow-auto` | Automatic scrolling |
