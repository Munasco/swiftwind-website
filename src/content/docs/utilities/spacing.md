---
title: Padding & Margin
description: Utilities for controlling an element's padding and margin.
---

## Padding

Utilities for controlling the padding of an element.

### Quick reference

| Class | SwiftUI Modifier |
|-------|-----------------|
| `p-{n}` | `.padding(n * 4)` |
| `px-{n}` | `.padding(.horizontal, n * 4)` |
| `py-{n}` | `.padding(.vertical, n * 4)` |
| `pt-{n}` | `.padding(.top, n * 4)` |
| `pr-{n}` | `.padding(.trailing, n * 4)` |
| `pb-{n}` | `.padding(.bottom, n * 4)` |
| `pl-{n}` | `.padding(.leading, n * 4)` |
| `ps-{n}` | `.padding(.leading, n * 4)` |
| `pe-{n}` | `.padding(.trailing, n * 4)` |
| `p-px` | `.padding(1)` |
| `p-[{value}]` | `.padding({value})` |

### Basic example

Use `p-{n}` utilities like `p-4` and `p-8` to control the padding on all sides of an element:

```swift
Text("p-4").sw("p-4 bg-pink-100")   // 16pt all sides
Text("p-8").sw("p-8 bg-pink-100")   // 32pt all sides
```

### Adding padding to one side

Use `pt-{n}`, `pr-{n}`, `pb-{n}`, and `pl-{n}` to control padding on a single side:

```swift
Text("pt-6").sw("pt-6 bg-pink-100")   // top 24pt
Text("pr-4").sw("pr-4 bg-pink-100")   // right 16pt
Text("pb-8").sw("pb-8 bg-pink-100")   // bottom 32pt
Text("pl-2").sw("pl-2 bg-pink-100")   // left 8pt
```

### Adding horizontal padding

Use `px-{n}` to control horizontal padding:

```swift
Text("px-8").sw("px-8 bg-pink-100")   // 32pt left + right
```

### Adding vertical padding

Use `py-{n}` to control vertical padding:

```swift
Text("py-4").sw("py-4 bg-pink-100")   // 16pt top + bottom
```

### Using logical properties

Use `ps-{n}` and `pe-{n}` to set start/end padding that respects layout direction:

```swift
Text("ps-4").sw("ps-4 bg-pink-100")   // leading 16pt
Text("pe-8").sw("pe-8 bg-pink-100")   // trailing 32pt
```

### CSS-like override behavior

Unlike raw SwiftUI where `.padding()` calls stack, Swiftwind uses last-wins-per-side — matching CSS:

```swift
.sw("p-8 pt-2")       // 32pt everywhere, except top is 8pt
.sw("p-2 px-6")       // 8pt top/bottom, 24pt left/right
.sw("px-4 py-2 p-8")  // 32pt all (p-8 overrides since it comes last)
```

### Using an arbitrary value

Use `p-[{value}]` to set padding to a custom value:

```swift
.sw("p-[20px]")       // 20pt padding
.sw("px-[1.5rem]")    // 24pt horizontal padding
```

---

## Margin

Utilities for controlling the margin of an element.

### Quick reference

| Class | SwiftUI Modifier |
|-------|-----------------|
| `m-{n}` | `.padding(n * 4)` (outer) |
| `mx-{n}` | `.padding(.horizontal, n * 4)` (outer) |
| `my-{n}` | `.padding(.vertical, n * 4)` (outer) |
| `mt-{n}` | `.padding(.top, n * 4)` (outer) |
| `mr-{n}` | `.padding(.trailing, n * 4)` (outer) |
| `mb-{n}` | `.padding(.bottom, n * 4)` (outer) |
| `ml-{n}` | `.padding(.leading, n * 4)` (outer) |
| `-m-{n}` | negative margin |

### Basic example

```swift
Text("m-4").sw("m-4")          // 16pt margin all sides
Text("mx-4 my-2").sw("mx-4 my-2")
```

### Negative margin

Use `-m-{n}` for negative margins:

```swift
.sw("-m-4")     // -16pt margin
.sw("-mt-2")    // -8pt top margin
.sw("-mx-8")    // -32pt horizontal margin
```
