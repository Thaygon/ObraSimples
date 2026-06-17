# ObraSimples

App mobile que conecta clientes a prestadores de serviços no Brasil/América Latina. Profissionais verificados, geolocalização, feed social, marketplace e chat em tempo real.

## Run & Operate

- `pnpm --filter @workspace/obra-simples run dev` — Expo app (port via $PORT)
- `pnpm --filter @workspace/api-server run dev` — API server (port 5000)

## Stack

- Expo SDK 54, expo-router 6, React Native 0.81.5
- TypeScript 5.9, Inter font via @expo-google-fonts
- AsyncStorage for local persistence (no backend yet)
- react-native-maps@1.18.0 (Expo Go compatible — pinned, do NOT upgrade without testing)
- expo-location, expo-linear-gradient, expo-haptics, expo-blur
- @expo/vector-icons (Feather icons throughout)

## Where things live

- `artifacts/obra-simples/` — the full Expo app
- `artifacts/obra-simples/app/` — expo-router screens
- `artifacts/obra-simples/app/(auth)/` — welcome, login, register, profile-type
- `artifacts/obra-simples/app/(tabs)/` — feed, map, services, marketplace, profile
- `artifacts/obra-simples/app/professional/[id].tsx` — professional detail
- `artifacts/obra-simples/app/chat/[id].tsx` — chat screen
- `artifacts/obra-simples/app/service/request.tsx` — service request form
- `artifacts/obra-simples/app/notifications.tsx`
- `artifacts/obra-simples/constants/colors.ts` — full design token palette (light + dark)
- `artifacts/obra-simples/context/AppContext.tsx` — auth/user state (AsyncStorage)
- `artifacts/obra-simples/data/mockData.ts` — all mock data + types
- `artifacts/obra-simples/components/` — StarRating, ProfessionalCard, PostCard, MarketplaceCard, ServiceRequestCard, MapComponent

## Architecture decisions

- **Platform-specific map**: `components/MapComponent.tsx` (native, react-native-maps) + `components/MapComponent.web.tsx` (visual fallback). react-native-maps cannot be imported top-level in web bundles — always wrap it in platform-specific component files.
- **react-native-maps pinned to 1.18.0**: Only version compatible with Expo Go. Do NOT add to plugins in app.json.
- **No backend on first build**: All data from mockData.ts, auth state in AsyncStorage.
- **Tab layout**: NativeTabs (iOS 26 liquid glass) via `isLiquidGlassAvailable()`, classic Tabs fallback for all other platforms.
- **Web insets**: Always add `Platform.OS === "web" ? 67 : insets.top` for top padding in headers.
- **Colors**: Primary `#1B4FD8` (deep blue), Accent `#F97316` (orange), full dark mode in `constants/colors.ts`.

## Product

- Auth flow: Welcome → Login/Register → Profile type (Client vs Professional)
- Feed: Social posts from professionals, nearby professionals carousel, category filters
- Map: Interactive map (native) / visual markers + list (web) with professional pins
- Services: Request a service, view requests, receive proposals; category grid
- Marketplace: Sell/buy tools and materials, filterable grid
- Profile: User stats, reputation bars (for providers), settings menu

## User preferences

- All UI in Portuguese (Brazilian)
- No emojis in code/UI unless explicitly requested
- Inter font family throughout

## Gotchas

- react-native-maps@1.18.0 breaks web bundling if imported at top level — use platform-specific component files (`*.web.tsx` / `*.tsx`)
- Do NOT add react-native-maps to the plugins array in app.json
- For web: always guard native-only APIs with `Platform.OS !== "web"` or platform files

## Pointers

- See the `pnpm-workspace` skill for workspace structure
- See the `expo` skill for Expo-specific patterns
