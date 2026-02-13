---
title: Installation
description: Add Swiftwind to your project via Swift Package Manager.
---

## 1. Add the package dependency

### Package.swift

```swift
dependencies: [
    .package(
        url: "https://github.com/thea11ylabs/tailwind-for-swiftui.git",
        from: "1.0.0"
    )
]
```

Then add `TailwindSwiftUI` to your target:

```swift
.target(
    name: "YourApp",
    dependencies: ["TailwindSwiftUI"]
),
```

### Xcode

**File > Add Package Dependencies** — paste:

```
https://github.com/thea11ylabs/tailwind-for-swiftui
```

Select your version rule and add to your target.

## 2. Import the library

```swift
import SwiftUI
import TailwindSwiftUI
```

## 3. Start using `.sw()`

```swift
Text("Hello, Swiftwind")
    .sw("text-xl font-bold text-pink-500")
```

## Platform requirements

| Platform | Minimum |
|----------|---------|
| iOS | 16.0+ |
| macOS | 13.0+ |
| watchOS | 9.0+ |
| tvOS | 16.0+ |

## What's included

| Product | Description |
|---------|-------------|
| `TailwindSwiftUI` | Core library — `.sw()` modifier, 242 colors, parser, Shape support |
| `TailwindLintPlugin` | Build tool plugin that lints Tailwind classes in your source files |

## Dependencies

Swiftwind depends on [swift-syntax](https://github.com/swiftlang/swift-syntax) (600.0.0+) for the compile-time `#sw()` macro. This is resolved automatically by Swift Package Manager.
