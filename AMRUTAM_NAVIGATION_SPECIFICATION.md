# AMRUTAM NAVIGATION SPECIFICATION

> **Purpose:** Technical, 100% navigation-exclusive reverse-engineering and reusable blueprint of the navigation architecture in `AmrutamApp`.  
> **Target Use:** To replicate the exact same navigation feel, transitions, bottom tab behavior, back handling, and flicker-free visual continuity in another React Native application (e.g., *Mughal Taste / Restaurant Management*).

---

## 1. NAVIGATION ARCHITECTURE

### 1.1 Package Dependencies & Versions
From `package.json`:
* `@react-navigation/native`: `^7.3.6` (Core routing engine, NavigationContainer, Navigation state)
* `@react-navigation/native-stack`: `^7.17.8` (Native OS UI-thread stack transitions via native views)
* `@react-navigation/bottom-tabs`: `^7.18.6` (Bottom tab navigation with persistent tabs)
* `react-native-screens`: `^4.25.2` (Native view primitives: `UIViewController` on iOS, `Fragment` / `FragmentContainerView` on Android)
* `react-native-safe-area-context`: `^5.8.0` (Native inset handling for notch, navigation bars, status bars)
* `react-native-gesture-handler`: `^3.0.2` (Root touch management and native gesture recognition)
* `react-native-reanimated`: `^4.5.1` & `react-native-worklets-core`: `^1.6.3` (UI-thread animation runtime)
* `lucide-react-native`: `^1.23.0` & `react-native-svg`: `^15.15.5` (Vector icon rendering inside tab bars and headers)

---

### 1.2 Root Provider Hierarchy
File: [`app/AppProviders.tsx`](file:///d:/React-Native/AmrutamApp/app/AppProviders.tsx)

```tsx
<GestureHandlerRootView style={{ flex: 1 }}>
  <SafeAreaProvider>
    <ThemeProvider>
      <QueryClientProvider client={queryClient}>
        <NavigationContainer>
          <RootNavigator />
        </NavigationContainer>
      </QueryClientProvider>
    </ThemeProvider>
  </SafeAreaProvider>
</GestureHandlerRootView>
```

**Architectural Rules:**
1. `GestureHandlerRootView` wraps the entire app root to ensure native gesture recognizers (swipes, taps) are intercepted before navigation gestures.
2. `SafeAreaProvider` is placed above `NavigationContainer` so that tab bars and native stack headers receive correct window metrics before rendering initial screens.
3. `NavigationContainer` is placed inside the top-level providers, ensuring theme and cache states are initialized before routing begins.

---

### 1.3 Complete Navigation Hierarchy Tree

```text
NavigationContainer
│
└── RootNavigator (Native Stack | initialRouteName="Splash" | headerShown=false)
    │
    ├── Splash (SplashScreen) [Entry / Routing Evaluator]
    │
    ├── Auth (AuthNavigator | Native Stack | headerShown=false)
    │   ├── SignIn (SignInScreen | initialRoute)
    │   └── SignUp (SignUpScreen)
    │
    └── Main (MainTabNavigator | Bottom Tabs | headerShown=false)
        │
        ├── HomeTab (HomeStack | Native Stack | headerShown=false)
        │   └── HomeDashboard (HomeDashboardScreen)
        │
        ├── ConsultationTab (ConsultationStack | Native Stack | headerShown=true)
        │   ├── DoctorList (DoctorListScreen | title="Consultation")
        │   ├── DoctorDetails (DoctorDetailsScreen | title="Doctor Details")
        │   ├── AvailableSlots (AvailableSlotsScreen | title="Available Slots")
        │   ├── BookingConfirmation (BookingConfirmationScreen | title="Confirm Booking")
        │   ├── BookingSuccess (BookingSuccessScreen | title="Booking Confirmed" | headerBackVisible=false)
        │   ├── BookingDetails (BookingDetailsScreen | title="Booking Details")
        │   ├── MyAppointments (MyAppointmentsScreen | title="My Appointments")
        │   └── VideoConsultation (VideoConsultationScreen | headerShown=false)
        │
        ├── ShopTab (ShopStack | Native Stack | headerShown=true)
        │   ├── ProductList (ProductListScreen | title="Shop")
        │   ├── ProductDetails (ProductDetailsScreen | title="Product Details")
        │   ├── Cart (CartScreen | title="Your Cart")
        │   ├── Checkout (CheckoutScreen | title="Secure Checkout")
        │   └── ThankYou (ThankYouScreen | headerShown=false)
        │
        ├── HealthRecordsTab (HealthRecordsStack | Native Stack | headerShown=true | headerTitleAlign="center")
        │   └── RecordsList (HealthRecordsListScreen | title="Health Records")
        │
        └── ProfileTab (ProfileStack | Native Stack | headerShown=false)
            ├── Profile (ProfileScreen | initialRoute)
            ├── MyOrders (MyOrdersScreen)
            ├── MedicalProfile (MedicalProfileScreen)
            ├── SavedVaidyas (SavedVaidyasScreen)
            ├── PaymentMethods (PaymentMethodsScreen)
            ├── PrivacySecurity (PrivacySecurityScreen)
            ├── HelpCenter (HelpCenterScreen)
            └── AboutAmrutam (AboutAmrutamScreen)
```

---

## 2. SCREEN & ROUTE INVENTORY

| Screen Name | Route Name | Parent Navigator | Type | How Reached | How Left | Mounting / State Preservation |
|---|---|---|---|---|---|---|
| **Splash** | `Splash` | `RootNavigator` | Native Stack Screen | App cold start | `navigation.replace('Main')` or `navigation.replace('Auth')` | Unmounted completely on replace |
| **SignIn** | `SignIn` | `AuthNavigator` | Native Stack Screen | Splash redirect or `SignUp` footer | `navigation.reset({ index: 0, routes: [{ name: 'Main' }] })` or push `SignUp` | Unmounted on reset |
| **SignUp** | `SignUp` | `AuthNavigator` | Native Stack Screen | `SignIn` "Sign up" button | `navigation.navigate('SignIn')` or back button | Unmounted on pop |
| **HomeDashboard** | `HomeDashboard` | `HomeStack` (in `HomeTab`) | Tab Root Screen | Tab tap or cross-tab navigate | Cross-tab push to `ShopTab` / `ConsultationTab` / `ProfileTab` | **Permanently mounted once opened; state & scroll preserved** |
| **DoctorList** | `DoctorList` | `ConsultationStack` (in `ConsultationTab`) | Tab Root Screen | Tab tap | Push `DoctorDetails` | **Mounted once opened; state & scroll preserved** |
| **DoctorDetails** | `DoctorDetails` | `ConsultationStack` | Native Stack Screen | Tap doctor card on `DoctorList` | `navigation.goBack()` or push `AvailableSlots` / `BookingSuccess` | Unmounted on pop; state preserved while in sub-stack |
| **AvailableSlots** | `AvailableSlots` | `ConsultationStack` | Native Stack Screen | Push from `DoctorDetails` | `navigation.goBack()` or push `BookingConfirmation` | Unmounted on pop |
| **BookingConfirmation** | `BookingConfirmation` | `ConsultationStack` | Native Stack Screen | Push from `AvailableSlots` | `navigation.goBack()` or push `BookingSuccess` | Unmounted on pop |
| **BookingSuccess** | `BookingSuccess` | `ConsultationStack` | Native Stack Screen (No Back) | Push on booking confirmation | `navigation.navigate('HomeTab')` | Unmounted when leaving stack |
| **BookingDetails** | `BookingDetails` | `ConsultationStack` | Native Stack Screen | Push from `MyAppointments` | `navigation.goBack()` | Unmounted on pop |
| **MyAppointments** | `MyAppointments` | `ConsultationStack` | Native Stack Screen | Push from Consultation menu | `navigation.goBack()` or push `BookingDetails` | Unmounted on pop |
| **VideoConsultation** | `VideoConsultation` | `ConsultationStack` | Native Stack Screen (Full-Screen) | Push from `HomeDashboard` or `MyAppointments` | `handleEndCall`: `goBack()` or `navigate('HomeTab')` | Unmounted on pop/end |
| **ProductList** | `ProductList` | `ShopStack` (in `ShopTab`) | Tab Root Screen | Tab tap or `HomeDashboard` "View All" | Push `ProductDetails` or `Cart` | **Mounted once opened; state & scroll preserved** |
| **ProductDetails** | `ProductDetails` | `ShopStack` | Native Stack Screen | Push from `ProductList` or `HomeDashboard` | `navigation.goBack()` or push `Cart` | Unmounted on pop |
| **Cart** | `Cart` | `ShopStack` | Native Stack Screen | Push from `ProductDetails` or Shop Header | `navigation.goBack()` or push `Checkout` | Unmounted on pop; cart store data preserved globally |
| **Checkout** | `Checkout` | `ShopStack` | Native Stack Screen | Push from `Cart` | `navigation.goBack()` or `navigation.replace('ThankYou')` | Unmounted on replace |
| **ThankYou** | `ThankYou` | `ShopStack` | Native Stack Screen (No Header) | `navigation.replace` from `Checkout` | `navigate('ProductList')` or `navigate('Profile')` | Unmounted when navigating away |
| **HealthRecordsList** | `RecordsList` | `HealthRecordsStack` (in `HealthRecordsTab`) | Tab Root Screen | Tab tap | Tab switch | **Mounted once opened; state preserved** |
| **Profile** | `Profile` | `ProfileStack` (in `ProfileTab`) | Tab Root Screen | Tab tap or `HomeDashboard` avatar | Push sub-screens or Logout (`reset` to `Auth`) | **Mounted once opened; state preserved** |
| **Profile Sub-Screens** (`MyOrders`, `MedicalProfile`, `SavedVaidyas`, etc.) | Various | `ProfileStack` | Native Stack Screens | Push from `Profile` menu list | Custom back arrow (`navigation.goBack()`) or Android hardware back | Unmounted on pop |

---

## 3. NAVIGATION TRANSITIONS & TIMING

### 3.1 Transition Analysis Matrix

| Transition | From Screen | To Screen | Type | Native OS Execution | Direction | Duration & Easing | Gesture Support |
|---|---|---|---|---|---|---|---|
| **Cold Start / Boot** | OS Window | `Splash` | Native Launch | Native UI | Centered | Instant / OS Window Init | None |
| **Splash -> Auth** | `Splash` | `SignIn` | `navigation.replace` | Native Stack (UI Thread) | Crossfade / Swap | OS Native Immediate | None |
| **Splash -> Main** | `Splash` | `HomeDashboard` | `navigation.replace` | Native Stack (UI Thread) | Crossfade / Swap | OS Native Immediate | None |
| **Auth Forward** | `SignIn` | `SignUp` | `navigation.navigate` | Native Stack (UI Thread) | iOS: Right-to-Left slide<br>Android: Slide-up / fade | OS Default (~350ms iOS, ~300ms Android) | iOS Left Edge Swipe, Android Back |
| **Auth Return** | `SignUp` | `SignIn` | `navigation.goBack` | Native Stack (UI Thread) | iOS: Left-to-Right pop<br>Android: Reverse fade-slide | OS Default | iOS Left Edge Swipe, Android Back |
| **Login -> Main** | `SignIn` | `Main` | `navigation.reset` | Native Stack (UI Thread) | Instant Stack Swap | 0ms / Immediate | None (Auth stack wiped) |
| **Logout -> Auth** | `Profile` | `Auth` | `navigation.reset` | Native Stack (UI Thread) | Instant Stack Swap | 0ms / Immediate | None (Main stack wiped) |
| **Tab Switching** | Any Tab | Any Tab | Tab Swap | BottomTabs (UI Thread) | Instant In-Place Swap | 0ms (Screens remain alive in background) | Tab Bar Tap |
| **Cross-Tab Deep Push** | `HomeDashboard` | `ProductDetails` (in `ShopTab`) | Nested `navigate` | Native Stack (UI Thread) | Right-to-Left (iOS)<br>Elevation-slide (Android) | OS Default | iOS Left Edge Swipe, Android Back |
| **Cross-Tab Full-Screen** | `HomeDashboard` | `VideoConsultation` | Nested `navigate` | Native Stack (UI Thread) | Right-to-Left (iOS)<br>Elevation-slide (Android) | OS Default | iOS Left Edge Swipe, Android Back |
| **Stack Push** | `ProductList` | `ProductDetails` | `navigation.navigate` | Native Stack (UI Thread) | Right-to-Left (iOS)<br>Elevation-slide (Android) | OS Default | iOS Left Edge Swipe, Android Back |
| **Stack Push** | `DoctorList` | `DoctorDetails` | `navigation.navigate` | Native Stack (UI Thread) | Right-to-Left (iOS)<br>Elevation-slide (Android) | OS Default | iOS Left Edge Swipe, Android Back |
| **Stack Replace** | `Checkout` | `ThankYou` | `navigation.replace` | Native Stack (UI Thread) | Forward Replace | OS Native Immediate | None (Checkout removed) |

> **Note on Exact Timing:**  
> Because `createNativeStackNavigator` relies on `react-native-screens`, transition curves, duration, spring tension, and friction are NOT executed via JS timers or JavaScript thread requestAnimationFrame loops. They are delegated directly to platform native transition controllers (`UINavigationControllerTransitionCoordinator` on iOS and `FragmentTransaction` on Android).

---

## 4. STACK NAVIGATION BEHAVIOR

### 4.1 Stack Operations Strategy
1. **Push (`navigation.navigate` / `navigation.push`)**:
   - Pushes a new screen instance on top of the current stack.
   - The previous screen remains mounted in the background view hierarchy.
2. **Pop (`navigation.goBack`)**:
   - Destroys and unmounts the active top screen.
   - Instantly reveals the underlying screen with its previous scroll position and state untouched.
3. **Replace (`navigation.replace`)**:
   - Used specifically in `SplashScreen` (`replace('Main')` or `replace('Auth')`) and `CheckoutScreen` (`replace('ThankYou')`).
   - Replaces the current route key without increasing stack depth. This prevents users from returning to intermediate/completed screens.
4. **Reset (`navigation.reset`)**:
   - Used for authentication boundary crossings:
     - Login: `navigation.reset({ index: 0, routes: [{ name: 'Main' }] })`
     - Logout: `navigation.reset({ index: 0, routes: [{ name: 'Auth' }] })`
   - Wipes the entire navigation history, preventing memory leaks and back-button security loopholes.

---

## 5. BOTTOM TAB NAVIGATION

### 5.1 Architecture & Behavior
* **Navigator:** `@react-navigation/bottom-tabs` (`createBottomTabNavigator`).
* **Nested Stacks:** Every tab hosts its own `createNativeStackNavigator`.
* **Mounting Strategy:**
  - `lazy: true` (default): Tabs are not mounted at initial boot until first selected.
  - `unmountOnBlur: false` (default): Once a tab is loaded, it is **never unmounted** when switching between tabs.
* **Scroll & State Preservation:**
  - Scroll positions in `ScrollView` and `FlashList` are preserved 100% across tab changes.
  - Form inputs, search filters, and local component states are preserved without re-running initialization effects.
* **Icon Animation & Tinting:**
  - Lucide vector icons (`Home`, `Stethoscope`, `ShoppingBag`, `ClipboardList`, `User`) receive dynamic `color` and `size` directly from React Navigation's `tabBarIcon` callback.
  - Active/inactive color switching is instantaneous without lag.

---

## 6. BACK NAVIGATION & HARDWARE HANDLING

### 6.1 Android Hardware Back Button
* Managed natively by `react-native-screens` integration with Android's `OnBackPressedCallback`.
* **Inside a nested stack (e.g. `ProductDetails` -> `Cart` -> `Checkout`):**  
  Pressing the hardware back button pops the top screen of the active stack.
* **At root of a Tab (e.g. `HomeDashboard`, `DoctorList`):**  
  Hardware back defaults to switching to the initial tab or exiting the application cleanly.
* **On Success Screens (`BookingSuccess`):**  
  `headerBackVisible: false` disables the back arrow and disables native back gestures.

### 6.2 iOS Swipe-Back Gesture
* Full interactive native swipe-back from the left screen edge is enabled by default across all `createNativeStackNavigator` screens.
* Interactive gestures can be canceled mid-swipe without visual tearing or state corruption.

### 6.3 Custom Header Back Buttons
* Screens with custom header overlays (e.g., `ProductDetailsScreen`, `VideoConsultationScreen`) use:
  ```tsx
  if (navigation.canGoBack()) {
    navigation.goBack();
  } else {
    navigation.navigate('HomeTab');
  }
  ```

---

## 7. GESTURES & ROOT RECOGNIZERS

* **Root Container:** `GestureHandlerRootView` (`react-native-gesture-handler`) wraps the top of the provider tree.
* **Native Edge Gestures:** Handled natively by iOS `UIScreenEdgePanGestureRecognizer` via `react-native-screens`.
* **Paging Gestures:** Horizontal carousels (e.g. `ProductDetailsScreen`) use native `ScrollView` with `pagingEnabled={true}` and `scrollEventThrottle={16}`.

---

## 8. PERFORMANCE & SMOOTHNESS OPTIMIZATIONS

1. **100% UI-Thread Native Stack Transitions:**  
   Unlike JavaScript-based stack navigators (`@react-navigation/stack`) which animate React Native Views across the JS-native bridge, `@react-navigation/native-stack` uses real native navigation primitives (`UIViewController` / `Fragment`). Even if heavy JavaScript execution is occurring, the transition maintains 60/120 FPS.
2. **Decoupled Data Layer Caching:**  
   Screen data is cached using `@tanstack/react-query`. When returning to a previously visited tab or stack screen, cached data is shown instantly without triggering layout shifts or loading spinners.
3. **Synchronous MMKV State Checks:**  
   Auth state in `authStore.ts` uses `react-native-mmkv`. On startup, reading `useAuthStore.getState().isLoggedIn` executes synchronously in C++ memory without `AsyncStorage` promise latency.
4. **List Virtualization:**  
   `DoctorListScreen` utilizes `@shopify/flash-list` with `estimatedItemSize={250}` to prevent scroll stutter during rapid navigation.

---

## 9. SPLASH & AUTHENTICATION NAVIGATION FLOW

```text
[App Launch]
    │
    ▼
[SplashScreen Mounts]
    │
    ├── 1. Animated.timing(fadeAnim, { duration: 1500, useNativeDriver: true }) starts immediately.
    ├── 2. Branded full-bleed image background displays without white gaps.
    ├── 3. 1000ms delay timer ensures bundle warm-up.
    │
    ▼
[Check Auth State (Synchronous MMKV)]
    │
    ├── isLoggedIn === true  ──► navigation.replace('Main')  ──► [HomeDashboard Loads]
    └── isLoggedIn === false ──► navigation.replace('Auth')  ──► [SignInScreen Loads]
```

**Anti-Flash Features:**
- `useNativeDriver: true` prevents frame drops during the logo fade-in.
- `navigation.replace` replaces the Splash route entirely, so Splash is cleanly destroyed and cannot be returned to.

---

## 10. SCREEN FLASH & FLICKER PREVENTION

1. **Provider Alignment:**
   - Background colors are unified across `ThemeProvider` (`#effdf0`), `SafeAreaView`, and root `View` containers.
2. **Avoiding Conditional Navigator Swapping:**
   - The app does **NOT** conditionally render `<Stack.Navigator>` branches based on React state (which causes complete unmounting and re-mounting flashes of the entire navigation tree).
   - Instead, it keeps static screens in `RootNavigator` (`Splash`, `Auth`, `Main`) and executes imperative atomic transitions (`replace` / `reset`).
3. **No Unmount On Blur:**
   - Bottom tabs maintain their native view hierarchy in memory (`unmountOnBlur: false`), eliminating blank rendering cycles when switching tabs.
4. **Full-Screen Loader Backgrounds:**
   - Loading states (`<Loader fullScreen />`) always inherit `colors.background` so transition backgrounds never flash white or black.

---

## 11. EXACT IMPLEMENTATION CODE REFERENCES

### 11.1 Root Providers Architecture
* **File:** [`app/AppProviders.tsx`](file:///d:/React-Native/AmrutamApp/app/AppProviders.tsx)
* **Code:**
```tsx
import React, { ReactNode } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ThemeProvider } from '../shared/theme/ThemeProvider';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { StyleSheet } from 'react-native';

const queryClient = new QueryClient();

export const AppProviders = ({ children }: { children: ReactNode }) => {
  return (
    <GestureHandlerRootView style={styles.container}>
      <SafeAreaProvider>
        <ThemeProvider>
          <QueryClientProvider client={queryClient}>
            <NavigationContainer>
              {children}
            </NavigationContainer>
          </QueryClientProvider>
        </ThemeProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
});
```

---

### 11.2 Root Navigator
* **File:** [`navigation/RootNavigator.tsx`](file:///d:/React-Native/AmrutamApp/navigation/RootNavigator.tsx)
* **Code:**
```tsx
import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { AuthNavigator } from './AuthNavigator';
import { MainTabNavigator } from './MainTabNavigator';
import { SplashScreen } from '../modules/splash/presentation/screens/SplashScreen';
import { RootStackParamList } from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();

export const RootNavigator = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }} initialRouteName="Splash">
      <Stack.Screen name="Splash" component={SplashScreen} />
      <Stack.Screen name="Auth" component={AuthNavigator} />
      <Stack.Screen name="Main" component={MainTabNavigator} />
    </Stack.Navigator>
  );
};
```

---

### 11.3 Main Tab Navigator with Nested Stacks
* **File:** [`navigation/MainTabNavigator.tsx`](file:///d:/React-Native/AmrutamApp/navigation/MainTabNavigator.tsx)
* **Code:**
```tsx
import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Home, Stethoscope, ShoppingBag, ClipboardList, User } from 'lucide-react-native';
import { ConsultationStack } from './stacks/ConsultationStack';
import { ShopStack } from './stacks/ShopStack';
import { HealthRecordsStack } from './stacks/HealthRecordsStack';
import { HomeStack } from './stacks/HomeStack';
import { ProfileStack } from './stacks/ProfileStack';

const Tab = createBottomTabNavigator();

export const MainTabNavigator = () => (
  <Tab.Navigator 
    screenOptions={({ route }) => ({ 
      headerShown: false,
      tabBarIcon: ({ color, size }) => {
        if (route.name === 'HomeTab') {
          return <Home size={size} color={color} />;
        } else if (route.name === 'ConsultationTab') {
          return <Stethoscope size={size} color={color} />;
        } else if (route.name === 'ShopTab') {
          return <ShoppingBag size={size} color={color} />;
        } else if (route.name === 'HealthRecordsTab') {
          return <ClipboardList size={size} color={color} />;
        } else if (route.name === 'ProfileTab') {
          return <User size={size} color={color} />;
        }
        return null;
      },
    })}
  >
    <Tab.Screen name="HomeTab" component={HomeStack} options={{ title: 'Home' }} />
    <Tab.Screen name="ConsultationTab" component={ConsultationStack} options={{ title: 'Consult' }} />
    <Tab.Screen name="ShopTab" component={ShopStack} options={{ title: 'Shop' }} />
    <Tab.Screen name="HealthRecordsTab" component={HealthRecordsStack} options={{ title: 'Records' }} />
    <Tab.Screen name="ProfileTab" component={ProfileStack} options={{ title: 'Profile' }} />
  </Tab.Navigator>
);
```

---

### 11.4 Stack Navigator with Custom Screen Options
* **File:** [`navigation/stacks/ShopStack.tsx`](file:///d:/React-Native/AmrutamApp/navigation/stacks/ShopStack.tsx)
* **Code:**
```tsx
import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { ShopStackParamList } from '../types';
import { ProductListScreen } from '../../modules/shop/presentation/screens/ProductListScreen';
import { ProductDetailsScreen } from '../../modules/shop/presentation/screens/ProductDetailsScreen';
import { CartScreen } from '../../modules/shop/presentation/screens/CartScreen';
import { CheckoutScreen } from '../../modules/shop/presentation/screens/CheckoutScreen';
import { ThankYouScreen } from '../../modules/shop/presentation/screens/ThankYouScreen';

const Stack = createNativeStackNavigator<ShopStackParamList>();

export const ShopStack = () => (
  <Stack.Navigator screenOptions={{ headerShown: true }}>
    <Stack.Screen name="ProductList" component={ProductListScreen} options={{ title: 'Shop' }} />
    <Stack.Screen name="ProductDetails" component={ProductDetailsScreen} options={{ title: 'Product Details' }} />
    <Stack.Screen name="Cart" component={CartScreen} options={{ title: 'Your Cart' }} />
    <Stack.Screen name="Checkout" component={CheckoutScreen} options={{ title: 'Secure Checkout' }} />
    <Stack.Screen name="ThankYou" component={ThankYouScreen} options={{ headerShown: false }} />
  </Stack.Navigator>
);
```

---

### 11.5 Splash Screen Transition & Routing
* **File:** [`modules/splash/presentation/screens/SplashScreen.tsx`](file:///d:/React-Native/AmrutamApp/modules/splash/presentation/screens/SplashScreen.tsx)
* **Code:**
```tsx
useEffect(() => {
  Animated.timing(fadeAnim, {
    toValue: 1,
    duration: 1500,
    useNativeDriver: true,
  }).start(() => {
    setTimeout(() => {
      const isLoggedIn = useAuthStore.getState().isLoggedIn;
      if (isLoggedIn) {
        navigation.replace('Main');
      } else {
        navigation.replace('Auth');
      }
    }, 1000);
  });
}, [fadeAnim, navigation]);
```

---

### 11.6 Auth Navigation Reset
* **File:** [`modules/auth/presentation/screens/SignInScreen.tsx`](file:///d:/React-Native/AmrutamApp/modules/auth/presentation/screens/SignInScreen.tsx)
* **Code:**
```tsx
const handleSignIn = async () => {
  setIsLoading(true);
  try {
    login('mock-jwt-token-123');
    navigation.reset({ index: 0, routes: [{ name: 'Main' as any }] });
  } finally {
    setIsLoading(false);
  }
};
```

---

## 12. AMRUTAM NAVIGATION REPLICATION SPECIFICATION
*(Reusable blueprint for Project B / Mughal Taste / Biryani App)*

### Step 1: Install Navigation Dependencies
```bash
npm install @react-navigation/native @react-navigation/native-stack @react-navigation/bottom-tabs react-native-screens react-native-safe-area-context react-native-gesture-handler react-native-reanimated lucide-react-native react-native-svg
```

### Step 2: Establish Provider Hierarchy in `App.tsx`
```tsx
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { RootNavigator } from './navigation/RootNavigator';

export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <NavigationContainer>
          <RootNavigator />
        </NavigationContainer>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
```

### Step 3: Define Type-Safe Parameter Lists (`navigation/types.ts`)
```tsx
export type RootStackParamList = {
  Splash: undefined;
  Auth: undefined;
  Main: undefined;
};

export type MainTabParamList = {
  HomeTab: undefined;
  MenuTab: undefined;
  OrdersTab: undefined;
  ProfileTab: undefined;
};

export type MenuStackParamList = {
  MenuList: undefined;
  DishDetails: { dishId: string };
  Cart: undefined;
  Checkout: undefined;
  OrderConfirmation: { orderId: string };
};
```

### Step 4: Construct the Replicated Hierarchy
1. **RootNavigator:** `createNativeStackNavigator` with `headerShown: false`, containing `Splash`, `Auth`, `Main`.
2. **AuthNavigator:** `createNativeStackNavigator` with `headerShown: false`, containing `Login`, `Register`.
3. **MainTabNavigator:** `createBottomTabNavigator` with `headerShown: false`, nesting dedicated `createNativeStackNavigator` stacks for each feature tab (e.g. `HomeStack`, `MenuStack`, `OrdersStack`, `ProfileStack`).
4. **Sub-Stacks:** Use `createNativeStackNavigator` for all feature stacks. Set `screenOptions={{ headerShown: true }}` for list/detail flows and `headerShown: false` on customized or full-screen routes.

### Step 5: Enforce Smooth Navigation Rules
1. **Never swap root navigators conditionally using React state.** Always use static screen declarations in `RootNavigator` and trigger transitions using `navigation.replace` or `navigation.reset`.
2. **Preserve Tab Memory:** Do NOT add `unmountOnBlur: true` to bottom tabs. Allow screens to remain mounted in the native view hierarchy.
3. **Auth Reset:** Always wipe auth history upon login/logout with `navigation.reset({ index: 0, routes: [{ name: 'Main' }] })`.
4. **Checkout Replace:** Always replace checkout confirmation routes with `navigation.replace('OrderConfirmation', { orderId })` to prevent back-navigation into completed transactions.
5. **Cross-Tab Deep Linking:** Jump across tab stacks using nested route parameters:
   ```tsx
   navigation.navigate('MenuTab', {
     screen: 'DishDetails',
     params: { dishId: 'dish-101' },
   });
   ```

---
*End of Specification. Document generated strictly from AmrutamApp source code inspection.*
