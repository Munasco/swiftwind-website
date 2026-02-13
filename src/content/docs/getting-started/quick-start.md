---
title: Quick Start
description: Build your first Swiftwind view.
---

## 1. Import the library

```swift
import SwiftUI
import TailwindSwiftUI
```

## 2. Use `.sw()` on any View

```swift
struct ContentView: View {
    var body: some View {
        Text("Welcome")
            .sw("text-3xl font-bold text-slate-900")
    }
}
```

## 3. Compose a layout

```swift
struct Dashboard: View {
    var body: some View {
        VStack(alignment: .leading, spacing: 0) {
            HStack {
                Text("Dashboard")
                    .sw("text-2xl font-bold text-slate-900")
                Spacer()
                Text("Profile")
                    .sw("px-4 py-2 bg-pink-600 text-white rounded-md font-semibold")
            }
            .sw("p-6 border-b border-slate-200")

            VStack(spacing: 16) {
                ForEach(0..<3, id: \.self) { _ in
                    VStack(alignment: .leading, spacing: 8) {
                        Text("Card Title")
                            .sw("text-lg font-semibold text-slate-900")
                        Text("Card description with some details about this item.")
                            .sw("text-sm text-slate-600 line-clamp-2")
                        HStack(spacing: 8) {
                            Text("Action")
                                .sw("px-3 py-1 bg-pink-100 text-pink-700 rounded text-sm font-medium")
                            Text("Delete")
                                .sw("px-3 py-1 bg-red-100 text-red-700 rounded text-sm font-medium")
                        }
                    }
                    .sw("p-4 bg-white border border-slate-200 rounded-lg shadow-sm")
                }
            }
            .sw("p-6")
        }
        .sw("bg-slate-50")
    }
}
```

## 4. Add compile-time validation (optional)

Use the `#sw()` macro with `.styles()` to catch class name typos at build time:

```swift
Text("Validated")
    .styles(#sw("text-xl font-bold bg-pink-500"))

// Typo → build warning: Unknown Tailwind class 'fontt-bold'
.styles(#sw("fontt-bold text-xl"))
```

## Chaining with native modifiers

`.sw()` returns a View, so you can chain standard SwiftUI modifiers after it:

```swift
Text("Hello")
    .sw("text-xl font-bold text-pink-500")
    .onTapGesture { print("tapped") }
    .accessibilityLabel("Greeting")
```
