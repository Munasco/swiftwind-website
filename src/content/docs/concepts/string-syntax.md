---
title: String Syntax
description: How the .sw() string-based modifier works.
---

The core API is a single View modifier that takes a space-separated string of Tailwind class names and applies the corresponding SwiftUI modifiers.

```swift
.sw("p-4 bg-pink-500 rounded-lg shadow-md text-white")
```

## Basic usage

`.sw()` works on **any** SwiftUI View:

```swift
Text("Label")
    .sw("text-xl font-bold text-slate-900")

Image(systemName: "star.fill")
    .sw("w-8 h-8")

VStack { /* ... */ }
    .sw("p-6 bg-white rounded-xl shadow-lg")

Button("Tap") { }
    .sw("px-4 py-2 bg-pink-600 text-white rounded-md")
```

## Multiple classes

Separate classes with spaces. Order doesn't matter — Swiftwind sorts them into the correct SwiftUI modifier order automatically:

```swift
// All three produce the same result
.sw("p-4 bg-pink-500 rounded-lg shadow-md")
.sw("shadow-md bg-pink-500 p-4 rounded-lg")
.sw("rounded-lg shadow-md p-4 bg-pink-500")
```

## CSS-like override behavior

Unlike raw SwiftUI where `.padding()` calls stack, Swiftwind matches CSS behavior — last value wins per side:

```swift
// 32pt everywhere, except top is 8pt
.sw("p-8 pt-2")

// 8pt top/bottom, 24pt left/right
.sw("p-2 px-6")

// p-8 overrides everything since it comes last
.sw("px-4 py-2 p-8")
```

## Chaining with native modifiers

`.sw()` returns a View, so you can chain standard SwiftUI modifiers after it:

```swift
Text("Hello")
    .sw("text-xl font-bold text-pink-500")
    .onTapGesture { print("tapped") }
    .accessibilityLabel("Greeting")
```

## Shape support

`.sw()` also works on `Shape` types with `fill-*` and `stroke-*` utilities:

```swift
Circle()
    .sw("fill-pink-500 stroke-pink-700 stroke-2 size-16 shadow-lg")
```

See [Shapes & SVG](/utilities/shapes/) for details.
