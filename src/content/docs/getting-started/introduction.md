---
title: Introduction
description: What is Swiftwind and why use it.
---

Most teams build web first, then build iOS.  
The web already has a Tailwind design language (`bg-zinc-800`, `px-5`, `rounded-xl`, `shadow-2xl`).  
Without Swiftwind, you rewrite that intent by hand in raw SwiftUI every time.

Swiftwind brings the utility-first workflow from [Tailwind CSS](https://tailwindcss.com) to SwiftUI, so you can keep using a syntax your team already knows.

## The problem

You don't just rewrite styles. You also switch to a different syntax and mental model.

The design spec says:

```swift
// Web/Tailwind intent
// "px-5 py-5 bg-zinc-800 rounded-xl shadow-2xl text-white"
```

Raw SwiftUI equivalent is much harder to scan and keep in parity:

```swift
Text("Hello")
    .font(.system(size: 24, weight: .bold))
    .foregroundColor(Color(.sRGB, red: 1.0, green: 1.0, blue: 1.0, opacity: 1.0))
    .padding(.horizontal, 20)
    .padding(.vertical, 20)
    .background(Color(.sRGB, red: 0.11, green: 0.11, blue: 0.12, opacity: 1.0))
    .clipShape(RoundedRectangle(cornerRadius: 12))
    .shadow(color: .black.opacity(0.3), radius: 24, y: 14)
```

And order still matters in raw SwiftUI — `.background().padding()` is not the same as `.padding().background()`.

So the real pain is consistency drift:

- Web and iOS stop matching over time.
- Color decisions get duplicated as raw values instead of reusable theme tokens.
- A palette update (brand refresh, dark mode tuning, accessibility fixes) requires manual rewrites in multiple places.
- Utility conventions drift too: radius names (`rounded-md` vs ad-hoc corner values), spacing scales, and brand naming stop matching across platforms.

## The solution

Swiftwind lets iOS use the same utility vocabulary as the web.

```swift
Text("Hello")
    .sw("text-2xl font-bold text-white px-5 py-5 bg-zinc-800 rounded-xl shadow-2xl")
```

You can also use macro validation for compile-time checks:

```swift
Text("Hello")
    .styles(#sw("text-2xl font-bold text-white px-5 py-5 bg-zinc-800 rounded-xl shadow-2xl"))
```

Theme color tokens are where this really compounds.

```css
/* Web token source of truth */
:root { --color-brand-500: #ec5d30; }
[data-theme="dark"] { --color-brand-500: #ff7a47; }
```

```swift
// iOS keeps using token semantics instead of hardcoded color math
Text("Continue")
    .sw("bg-brand-500 text-white")
```

Change the token once, and web + iOS stay aligned without rewriting every view.

The same applies to utility contracts:

- `rounded-*` means the same shape scale across web and iOS.
- spacing utilities (`px-4`, `gap-3`, etc.) map to the same rhythm.
- brand utilities keep naming consistent (`brand-500`, `brand-700`, etc.).

## What is hard to style without Swiftwind

State-heavy UI is where raw SwiftUI gets noisy fast.

```swift
// Raw SwiftUI
Button("Continue") { signIn() }
    .font(.system(size: 14, weight: .semibold))
    .foregroundColor(isDisabled ? Color(.sRGB, red: 0.45, green: 0.47, blue: 0.52, opacity: 1.0) : .white)
    .padding(.horizontal, 16)
    .padding(.vertical, 10)
    .background(isDisabled ? Color(.sRGB, red: 0.83, green: 0.83, blue: 0.86, opacity: 1.0) : Color(.sRGB, red: 0.09, green: 0.09, blue: 0.12, opacity: 1.0))
    .clipShape(RoundedRectangle(cornerRadius: 8))
    .overlay(
        RoundedRectangle(cornerRadius: 8)
            .stroke(isFocused ? Color(.sRGB, red: 0.96, green: 0.0, blue: 0.46, opacity: 1.0) : .clear, lineWidth: 2)
    )
```

```swift
// Swiftwind
let buttonClasses = isDisabled
    ? "px-4 py-2 rounded-md bg-zinc-300 text-zinc-600"
    : "px-4 py-2 rounded-md bg-zinc-900 text-white"

Button("Continue") { signIn() }
    .sw(buttonClasses + (isFocused ? " ring-2 ring-pink-500" : ""))
```

The value is not only fewer tokens.  
It's one shared styling system, including theme tokens, across web and iOS.

## Features

| Feature | Details |
|---------|---------|
| String syntax | `.sw("p-4 bg-red-500 rounded-lg")` on any View |
| 242 colors | All Tailwind v4 palettes, 22 scales, shades 50–950 |
| Compile-time validation | `#sw()` macro catches typos at build time |
| CSS-like semantics | Padding doesn't stack, order doesn't matter, last value wins per side |
| Shape support | `fill-*` and `stroke-*` work on SwiftUI `Shape` types |
| Every Apple platform | iOS 16+, macOS 13+, watchOS 9+, tvOS 16+ |

## SwiftUI layout caveat

Tailwind utilities here usually behave as expected, but SwiftUI layout is proposal-based, not CSS box layout.

- Container and child sizing influence each other.
- On `VStack`, `HStack`, `ZStack`, and grid containers, layout classes can affect parent/container behavior as well.

If you want a more "plain div" composition surface, use `TWViewLayout` and wrapper components like `TWButton`:

```swift
TWViewLayout {
    Text("Hello")
        .sw("px-3 py-2 rounded-md")
}
.sw("flex-row items-center gap-3 p-4")

TWButton("Save", classes: "px-4 py-2 bg-blue-600 text-white rounded-md") {
    // action
}
```

## How the ordering works

Swiftwind sorts classes into CSS box-model order before applying them as modifiers:

| Priority | Category | Examples |
|----------|----------|---------|
| 0 | Typography | `text-xl`, `font-bold`, `italic` |
| 1 | Sizing | `w-32`, `h-16`, `size-8` |
| 2 | Padding | `p-4`, `px-2`, `py-3` |
| 3 | Background | `bg-pink-500`, `bg-white` |
| 4 | Clip shape | `rounded-lg`, `rounded-full` |
| 5 | Border & ring | `border`, `border-2`, `ring-2` |
| 6 | Shadow | `shadow-md`, `shadow-lg` |
| 7 | Blur & effects | `blur-sm`, `blur-lg` |

These two lines produce identical results:

```swift
.sw("shadow-md bg-pink-500 text-white p-4 rounded-lg")
.sw("p-4 bg-pink-500 text-white rounded-lg shadow-md")
```
