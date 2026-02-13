---
title: NativeWind Parity
description: Tracking compatibility with NativeWind's Tailwind implementation for React Native.
---

Swiftwind tracks parity with [NativeWind](https://www.nativewind.dev/) — the Tailwind CSS implementation for React Native. This ensures cross-platform teams using both SwiftUI and React Native can share a consistent class vocabulary.

## Supported classes

These work identically in both Swiftwind and NativeWind:

| Category | Classes |
|----------|---------|
| Layout | `flex`, `hidden`, `justify-*`, `items-*`, `content-*`, `gap-*`, `z-*` |
| Spacing | `p-*`, `m-*` and all directional variants |
| Sizing | `w-*`, `h-*`, `min-*`, `max-*`, `size-*`, `basis-*`, `aspect-*` |
| Typography | `text-*`, `font-*`, `leading-*`, `tracking-*`, `line-clamp-*`, `truncate` |
| Colors | `bg-*`, `text-*` (color), gradient stops |
| Borders | `border-*`, `rounded-*`, `ring-*`, `outline-*` |
| Effects | `shadow-*`, `opacity-*` |
| SVG | `fill-*`, `stroke-*` |
| Transforms | `scale-*`, `rotate-*`, `translate-*` |

## Web-only classes (no-op)

These are recognized but produce no visual effect on native:

| Category | Classes |
|----------|---------|
| Overflow | `overflow-auto`, `overflow-scroll`, `overflow-x-auto`, `overflow-y-scroll` |
| Scroll | `overscroll-*`, `scroll-*`, `snap-*` |
| Cursor | `cursor-*`, `select-*`, `resize-*` |

## Tailwind v4 features

| Feature | Status |
|---------|--------|
| `bg-linear-to-*` gradient directions | Supported |
| `from-*`, `via-*`, `to-*` gradient stops | Supported |
| Safe-area padding (`p-safe`, `px-safe`) | Supported |
| `basis-*` flex basis | Supported |
| `ring-offset-*` | Supported |
| OKLch v4 color values | Supported |

## Running parity tests

```bash
cd TailwindSwiftUI
swift test -q
```

## Typed syntax location

NativeWind parity coverage for Swift-style class APIs lives in:

- `TailwindSwiftUI/Sources/TailwindSwiftUI/Core/TypedSyntax/TypedSyntax.swift`
- `TailwindSwiftUI/Sources/TailwindSwiftUI/Core/TypedSyntax/TypedSyntax+Colors.swift`

```swift
Text("Badge")
    .tw(.bg(.oklch(0.16, 23, 23)), .text(.white))
```
