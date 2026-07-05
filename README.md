# Amrutam Ayurvedic Super App

A production-ready React Native application featuring Consultation, Shop, and Health Records modules. Built with a focus on scalable architecture, offline-first capabilities, and high performance.

## 🏗 Architectural Decisions

### Clean Architecture
The app follows a strict **Clean Architecture** approach, dividing the codebase into independent modules (Consultation, Shop, Health Records, etc.), each containing its own:
- **Presentation**: UI components, screens, and hooks.
- **Domain**: Business logic, models, and entities.
- **Data**: Data sources, repositories, and API clients.
- **Application**: State management and use cases.

*Why?* This ensures code is highly modular, testable, and allows multiple developers to work on different modules without merge conflicts. It also decouples the UI from the business logic.

## 📂 Folder Structure
```
AmrutamApp/
├── app/                  # App entry point & global providers
├── core/                 # Core network, storage, offline capabilities
├── modules/              # Feature modules (consultation, shop, etc.)
│   ├── shop/
│   │   ├── application/  # Zustand stores (cartStore)
│   │   ├── data/         # API fetchers
│   │   ├── domain/       # Types and models
│   │   └── presentation/ # UI Screens (ProductListScreen)
├── navigation/           # React Navigation setup (Stacks & Tabs)
└── shared/               # Shared UI components and Theme System
```

## ⚡ State Management Choice
I chose **Zustand** over Redux or Context API because:
1. **Boilerplate-free**: Zustand requires minimal setup compared to Redux, making the developer experience much smoother.
2. **Performance**: Zustand avoids the re-render issues inherent in React Context by subscribing components only to the specific slices of state they use.
3. **Persistence**: Integrated seamlessly with `react-native-mmkv` to provide blazingly fast synchronous storage for offline cart states.

## 🚀 Performance Optimizations
To support 5,000 doctors and 20,000 products:
1. **FlashList**: Replaced `FlatList` with `@shopify/flash-list` in `DoctorListScreen`, `ProductListScreen`, and `HealthRecordsListScreen`. FlashList recycles views efficiently, guaranteeing 60 FPS even with massive datasets.
2. **Memoization**: Heavy usage of `useMemo` and `useCallback` to prevent unnecessary re-renders during filtering and search operations.
3. **Infinite Scrolling**: Implemented pagination using `@tanstack/react-query`'s `useInfiniteQuery` to lazy load data.

## 📡 Offline Strategy
The app is designed to be **Offline-First**:
1. **Caching**: `@tanstack/react-query` automatically caches API responses, allowing the app to render previously fetched doctors or products when offline.
2. **Persistent Cart**: The `cartStore` uses Zustand's persist middleware backed by `react-native-mmkv`, ensuring the cart is never lost.
3. **Offline Queue (SyncManager)**: Any write operations (like booking a consultation) while offline are saved to an `offlineQueueStore`. The `SyncManager` listens to `@react-native-community/netinfo` and flushes the queue as soon as internet connectivity is restored.

## ⚖️ Trade-offs Made
- **Zustand vs WatermelonDB**: While WatermelonDB is excellent for complex relational offline data, Zustand + MMKV was chosen for the cart and queue to keep the architecture simpler and faster for key-value structures. WatermelonDB remains configured for future relational needs.
- **Mock APIs**: The app relies heavily on mocked data (e.g., dummyjson) to simulate a backend, meaning some complex search filtering is handled client-side (in memory) for the sake of the assignment, which in a real production app should be offloaded to the server.

## 🔮 Future Improvements
- **Push Notifications**: Integrate FCM to notify users of upcoming consultations.
- **E2E Testing**: Add Detox E2E tests for critical user flows like checkout and booking.
- **Biometrics**: Add FaceID/TouchID for securing Health Records.
