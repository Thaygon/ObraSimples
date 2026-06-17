---
name: react-native-maps web bundling
description: How to use react-native-maps in an Expo project without breaking the web bundle
---

react-native-maps uses native-only internals (`codegenNativeCommands`) that crash the Metro web bundler when imported at top level in any file that Expo Router's `require.context` picks up.

**The rule:** Never import from `react-native-maps` in any file under `app/` or in components that are not platform-specific.

**How to apply:** Create a platform-specific component pair:
- `components/MapComponent.tsx` — the native version, imports react-native-maps freely
- `components/MapComponent.web.tsx` — web fallback, no react-native-maps import at all

In the route file (`app/(tabs)/map.tsx`), only import `@/components/MapComponent`. Metro resolves `.web.tsx` over `.tsx` for web builds automatically.

**Why:** Even `Platform.OS !== "web"` guards don't help — the module is parsed and the import fails before any runtime check runs.

**Additional note:** Pin react-native-maps to 1.18.0 for Expo Go compatibility. Do NOT add it to the plugins array in app.json.
