# Adjust SDK Integration Documentation

**FabMisr React Native App - Adjust SDK v5.4.3**

**Last Updated:** October 2025  
**Integration Status:** ✅ Complete and Production Ready

---

## Table of Contents

1. [Overview](#overview)
2. [Integration Architecture](#integration-architecture)
3. [Configuration](#configuration)
4. [Implementation Summary](#implementation-summary)
5. [File Structure](#file-structure)
6. [Testing Instructions](#testing-instructions)
7. [Usage Examples](#usage-examples)
8. [Debugging](#debugging)
9. [Troubleshooting](#troubleshooting)
10. [Adjust Dashboard](#adjust-dashboard)
11. [Next Steps](#next-steps)
12. [Best Practices](#best-practices)
13. [Future Enhancements](#future-enhancements)

---

## Overview

### What is Adjust?

Adjust is a mobile attribution and analytics platform that helps track:

- **App Installs**: Where users are downloading your app from
- **Campaign Performance**: Which marketing campaigns drive the most installs
- **User Attribution**: Connecting users to their acquisition source
- **Deep Linking**: Direct users to specific app content via campaign URLs

### What Was Implemented

This integration provides complete Adjust SDK functionality including:

✅ **Native SDK Initialization** (Android & iOS)  
✅ **Event Tracking** (Download & Install events)  
✅ **Attribution Callbacks** (Track customer sources)  
✅ **Deep Linking Support** (Campaign URL handling)  
✅ **Deferred Deep Links** (Pre-install campaign tracking)  
✅ **Data Persistence** (MMKV encrypted storage)  
✅ **App Tracking Transparency** (iOS 14+ ATT compliance)  
✅ **ProGuard Configuration** (Android code obfuscation support)  
✅ **SSL Pinning Compatible** (Works with existing security)

### Key Benefits

- **Marketing ROI**: Measure which campaigns deliver the best users
- **User Acquisition**: Understand where your users come from
- **Campaign Optimization**: Data-driven decisions for ad spend
- **Deep Link Campaigns**: Drive users to specific app features
- **Fraud Prevention**: Adjust's built-in fraud detection

---

## Integration Architecture

### High-Level Flow Diagram

```mermaid
flowchart TD
    Start[App Launch] --> NativeInit{Platform?}

    NativeInit -->|Android| AndroidInit[MainApplication.kt<br/>Native SDK Initialization]
    NativeInit -->|iOS| iOSInit[AppDelegate.mm<br/>Native SDK Initialization]

    AndroidInit --> AppTsx[App.tsx<br/>configureAdjust Function]
    iOSInit --> AppTsx

    AppTsx --> ServiceInit[adjustService.ts<br/>initializeAdjust]

    ServiceInit --> SDKConfig[Create SDK Configuration<br/>Environment: Production<br/>App Token: 2ehmh1hrvuyo]

    SDKConfig --> SetCallbacks[Register Callbacks]

    SetCallbacks --> AttrCallback[Attribution Callback<br/>handleAttributionCallback]
    SetCallbacks --> DeepCallback[Deferred Deeplink Callback<br/>handleDeferredDeeplink]

    AttrCallback --> ProcessAttr[Extract Attribution Data<br/>network, campaign, adgroup, etc.]
    ProcessAttr --> StoreAttr[Persist to MMKV Storage<br/>Encrypted & Cached]

    DeepCallback --> ProcessDeep[Process Deep Link URL<br/>Extract Campaign Parameters]
    ProcessDeep --> StoreDeep[Store Deep Link Data<br/>Encrypted & Cached]

    ServiceInit --> TrackInstall[Track Install Event<br/>Token: 4z63f9<br/>Auto-deduplication]

    ServiceInit -->|iOS Only| ATT[Request ATT Permission<br/>App Tracking Transparency]

    StoreAttr --> AppAccess[Application Access]
    StoreDeep --> AppAccess

    AppAccess --> GetAttr[getAttributionData API]
    AppAccess --> GetDeep[getDeepLinkData API]
    AppAccess --> CustomEvents[Track Custom Events]

    GetAttr --> Analytics[Analytics & Business Logic]
    GetDeep --> Navigation[Deep Link Navigation]
    CustomEvents --> Metrics[Campaign Metrics]

    Analytics --> Dashboard[Adjust Dashboard<br/>Real-time Reporting]
    Metrics --> Dashboard
```

### Data Flow

1. **App Launch** → Native SDK initialized on both platforms
2. **React Native Init** → Service layer initializes SDK with callbacks
3. **Attribution** → Callback fires when attribution data is available
4. **Deep Links** → Deferred links processed for pre-install campaigns
5. **Storage** → All data encrypted and persisted via MMKV
6. **Access** → Application retrieves data via service APIs
7. **Dashboard** → Data syncs to Adjust for reporting

---

## Configuration

### Environment Tokens

Configured in [`env.json`](env.json):

```json
{
  "ADJUST_APP_TOKEN": "2ehmh1hrvuyo",
  "ADJUST_DOWNLOAD_TOKEN": "yvqi4f",
  "ADJUST_INSTALL_TOKEN": "4z63f9"
}
```

**Token Purposes:**

- **App Token**: Main SDK identifier for your app
- **Download Token**: Tracks app download events
- **Install Token**: Tracks app installation + first open events

### Environment Modes

The app supports multiple environments (dev, staging, UAT, production). Adjust
tokens are configured in:

- [`env.dev.json`](env.dev.json)
- [`env.stg.json`](env.stg.json)
- [`env.uat.json`](env.uat.json)
- [`env.prod.json`](env.prod.json)
- [`env.qa.json`](env.qa.json)

**Current Configuration**: Production environment
(`AdjustConfig.EnvironmentProduction`)

### URL Scheme Configuration

**iOS** - Configured in [`ios/FabMisr/Info.plist`](ios/FabMisr/Info.plist):

```xml
<key>CFBundleURLTypes</key>
<array>
    <dict>
        <key>CFBundleURLSchemes</key>
        <array>
            <string>mob</string>
        </array>
    </dict>
</array>
```

**Android** - URL scheme handling is automatic via React Native Linking API

**Deep Link Format**:
`mob://path?campaign=summer&network=facebook&adgroup=new_users`

---

## Implementation Summary

### ✅ Completed Features

| #   | Feature                       | Location                                                                                | Status                      |
| --- | ----------------------------- | --------------------------------------------------------------------------------------- | --------------------------- |
| 1   | **Adjust SDK Installation**   | [`package.json`](package.json:81)                                                       | ✅ v5.4.3                   |
| 2   | **Environment Configuration** | [`env.json`](env.json:2-4)                                                              | ✅ Tokens configured        |
| 3   | **Android Native Init**       | [`MainApplication.kt`](android/app/src/main/java/com/lime/fab/MainApplication.kt:71-99) | ✅ Production ready         |
| 4   | **iOS Native Init**           | [`AppDelegate.mm`](ios/FabMisr/AppDelegate.mm:46-51)                                    | ✅ Production ready         |
| 5   | **React Native Service**      | [`adjustService.ts`](src/services/adjustService.ts)                                     | ✅ 705 lines, comprehensive |
| 6   | **Event Tracking**            | [`adjustService.ts`](src/services/adjustService.ts:530-616)                             | ✅ Download & Install       |
| 7   | **Attribution Callbacks**     | [`adjustService.ts`](src/services/adjustService.ts:118-155)                             | ✅ With MMKV storage        |
| 8   | **Deep Linking**              | [`adjustService.ts`](src/services/adjustService.ts:195-296)                             | ✅ Full processing          |
| 9   | **ProGuard Rules**            | [`proguard-rules.pro`](android/app/proguard-rules.pro:50-62)                            | ✅ Configured               |
| 10  | **ATT Permission**            | [`adjustService.ts`](src/services/adjustService.ts:372-403)                             | ✅ iOS 14+ compliant        |

### Integration Points

**Application Initialization** ([`src/App.tsx`](src/App.tsx:67-70)):

```typescript
const configureAdjust = () => {
  // Initialize Adjust SDK for analytics and attribution tracking
  initializeAdjust();
};

useEffect(() => {
  configureIstana();
  configureOneSignal();
  configureAdjust(); // ← Adjust initialized on app launch

  const subscribe = defaultDeeplinkHandle(url => url);
  return () => {
    subscribe.remove();
  };
}, []);
```

---

## File Structure

### Core Files

#### 1. [`src/services/adjustService.ts`](src/services/adjustService.ts)

**Purpose**: Main service layer for Adjust SDK integration  
**Lines**: 705  
**Exports**: 11 functions + types

**Key Functions:**

```typescript
// Initialize SDK
export const initializeAdjust = (): void

// Event Tracking
export const trackDownloadEvent = (): void
export const trackInstallEvent = (): void

// Data Access
export const getAttributionData = (): AdjustAttributionData | null
export const getDeepLinkData = (): AdjustDeepLinkData | null

// Deep Link Processing
export const processAdjustDeeplink = (url: string): AdjustDeepLinkData | null

// Utilities
export const clearAttributionData = (): void
export const clearDeepLinkData = (): void
export const isAdjustInitialized = (): boolean
export const getAdjustTokens = () => {...}
```

**Data Models:**

```typescript
export interface AdjustAttributionData {
  trackerToken: string; // Campaign tracker ID
  trackerName: string; // Human-readable tracker name
  network: string; // Ad network (Facebook, Google, etc.)
  campaign: string; // Campaign name
  adgroup: string; // Ad group within campaign
  creative: string; // Specific ad creative
  clickLabel: string; // Custom parameters
  adid: string; // Adjust device ID
  costType: string; // Cost model (CPI, CPC, etc.)
  costAmount: number; // Install cost
  costCurrency: string; // Currency code
}

export interface AdjustDeepLinkData {
  url: string; // Full deep link URL
  scheme: string; // URL scheme (mob, https, etc.)
  path: string; // URL path
  parameters: Record<string, string>; // All query parameters
  campaign?: string; // Campaign name
  adgroup?: string; // Ad group
  creative?: string; // Creative variation
  network?: string; // Ad network
  timestamp: number; // Processing timestamp
}
```

**Storage Implementation:**

- **Technology**: MMKV (fast, encrypted key-value storage)
- **Encryption Key**: `'adjust-secure-key-2025'`
- **Storage Keys**:
  - `adjust_attribution_data` - Attribution information
  - `adjust_deeplink_data` - Deep link campaign data

#### 2. [`android/app/src/main/java/com/lime/fab/MainApplication.kt`](android/app/src/main/java/com/lime/fab/MainApplication.kt)

**Purpose**: Android native SDK initialization  
**Lines**: 71-99

**Implementation:**

```kotlin
private fun initializeAdjustSDK() {
    try {
        val appToken = "2ehmh1hrvuyo"
        val environment = AdjustConfig.ENVIRONMENT_PRODUCTION

        val config = AdjustConfig(this, appToken, environment)

        // Debug vs Release logging
        if (BuildConfig.DEBUG) {
            config.setLogLevel(LogLevel.VERBOSE)
        } else {
            config.setLogLevel(LogLevel.WARN)
        }

        Adjust.onCreate(config)
        Log.i("AdjustSDK", "Adjust SDK initialized successfully")
    } catch (e: Exception) {
        Log.e("AdjustSDK", "Failed to initialize Adjust SDK", e)
    }
}
```

**Imports Required:**

```kotlin
import com.adjust.sdk.Adjust
import com.adjust.sdk.AdjustConfig
import com.adjust.sdk.LogLevel
```

#### 3. [`ios/FabMisr/AppDelegate.mm`](ios/FabMisr/AppDelegate.mm)

**Purpose**: iOS native SDK initialization  
**Lines**: 46-51

**Implementation:**

```objective-c
// Initialize Adjust SDK
NSString *yourAppToken = @"2ehmh1hrvuyo";
NSString *environment = ADJEnvironmentProduction;
ADJConfig *adjustConfig = [ADJConfig configWithAppToken:yourAppToken environment:environment];
[adjustConfig setLogLevel:ADJLogLevelVerbose];
[Adjust appDidLaunch:adjustConfig];
```

**Import Required:**

```objective-c
#import <Adjust/Adjust.h>
```

#### 4. [`android/app/proguard-rules.pro`](android/app/proguard-rules.pro)

**Purpose**: Prevent code obfuscation of Adjust SDK classes  
**Lines**: 50-62

**ProGuard Rules:**

```proguard
# Adjust SDK ProGuard rules
-keep public class com.adjust.sdk.** { *; }
-keep class com.google.android.gms.common.ConnectionResult {
    int SUCCESS;
}
-keep class com.google.android.gms.ads.identifier.AdvertisingIdClient {
    com.google.android.gms.ads.identifier.AdvertisingIdClient$Info getAdvertisingIdInfo(android.content.Context);
}
-keep class com.google.android.gms.ads.identifier.AdvertisingIdClient$Info {
    java.lang.String getId();
    boolean isLimitAdTrackingEnabled();
}
-keep public class com.android.installreferrer.** { *; }
```

**Why This Matters**: ProGuard obfuscates code in release builds. These rules
ensure Adjust SDK classes remain intact for proper functionality.

#### 5. [`ios/FabMisr/Info.plist`](ios/FabMisr/Info.plist)

**Purpose**: iOS URL scheme and ATT configuration  
**Key Configurations:**

**URL Scheme** (Lines 23-31):

```xml
<key>CFBundleURLTypes</key>
<array>
    <dict>
        <key>CFBundleURLSchemes</key>
        <array>
            <string>mob</string>
        </array>
    </dict>
</array>
```

**App Tracking Transparency** (Lines 86-87):

```xml
<key>NSUserTrackingUsageDescription</key>
<string>We use tracking to measure the performance of our app and provide you with a better experience. Your privacy is important to us.</string>
```

---

## Testing Instructions

### Prerequisites

- **Android**: Android device or emulator with ADB access
- **iOS**: Physical iOS device or simulator with Xcode
- **Adjust Dashboard**: Access to view real-time data
- **Test Campaign**: Create test campaigns in Adjust dashboard

### 1. Testing Install Tracking

#### Android Testing

**Method 1: ADB Logcat**

```bash
# Clear previous logs
adb logcat -c

# Monitor Adjust logs in real-time
adb logcat | grep -i "Adjust"

# Alternative: Filter for specific tags
adb logcat AdjustSDK:V *:S
```

**Expected Output:**

```
I/AdjustSDK: Adjust SDK initialized successfully with token: 2ehm****
I/AdjustSDK: Install event tracked successfully (Token: 4z63f9)
```

**Method 2: Android Studio Logcat**

1. Open Android Studio
2. Run app on device/emulator
3. Open Logcat panel
4. Filter by "Adjust" or "AdjustSDK"
5. Look for initialization and event tracking logs

**Method 3: Fresh Install Test**

```bash
# Uninstall app completely
adb uninstall com.lime.fab

# Reinstall and launch
adb install path/to/app-release.apk
adb shell am start -n com.lime.fab/.MainActivity

# Monitor logs
adb logcat | grep -i "Adjust"
```

#### iOS Testing

**Method 1: Xcode Console**

1. Open project in Xcode
2. Build and run on device/simulator
3. Open Debug Console (⇧⌘C)
4. Filter logs by "Adjust"

**Expected Output:**

```
Adjust: Attribution callback received
Adjust: Attribution Data Received: {network: "Organic", campaign: "", ...}
Adjust: Install event tracked successfully (Token: 4z63f9)
```

**Method 2: Device Console Logs**

```bash
# Stream device logs via Terminal
xcrun simctl spawn booted log stream --predicate 'processImagePath contains "FabMisr"' --level debug

# Filter for Adjust logs
xcrun simctl spawn booted log stream --predicate 'processImagePath contains "FabMisr"' | grep Adjust
```

**Method 3: Fresh Install Test**

1. Delete app from device completely
2. Clean build folder (⇧⌘K)
3. Build and run (⌘R)
4. Watch console for install event tracking

#### Verify in Service Code

Add temporary debug logging in
[`adjustService.ts`](src/services/adjustService.ts):

```typescript
export const initializeAdjust = (): void => {
  // ... existing code ...

  // Add debug log
  console.log('🔵 Adjust SDK Initialized', {
    appToken: env.ADJUST_APP_TOKEN,
    installToken: env.ADJUST_INSTALL_TOKEN,
    isInitialized: true,
  });
};
```

### 2. Testing Attribution Callbacks

Attribution callbacks fire when Adjust determines the install source. This may
take a few seconds to several minutes.

#### Test Scenarios

**Scenario 1: Organic Install** (No campaign)

- Install app directly from store
- No attribution parameters
- Network will show as "Organic"

**Scenario 2: Campaign Install** (With campaign link)

- Click Adjust campaign link
- Install app
- Attribution should show campaign details

#### Testing Code

Add test function to retrieve attribution data:

```typescript
// In your component or test file
import { getAttributionData } from '@/services/adjustService';

const testAttribution = () => {
  // Wait a few seconds after app launch
  setTimeout(() => {
    const attribution = getAttributionData();
    console.log('📊 Attribution Data:', attribution);

    if (attribution) {
      console.log('Network:', attribution.network);
      console.log('Campaign:', attribution.campaign);
      console.log('Tracker:', attribution.trackerName);
      console.log('Adjust ID:', attribution.adid);
    } else {
      console.log('⚠️ Attribution not yet available');
    }
  }, 5000); // Wait 5 seconds
};
```

#### Expected Log Output

**Organic Install:**

```javascript
{
  trackerToken: "",
  trackerName: "",
  network: "Organic",
  campaign: "",
  adgroup: "",
  creative: "",
  clickLabel: "",
  adid: "abc123def456...",
  costType: "",
  costAmount: 0,
  costCurrency: ""
}
```

**Campaign Install:**

```javascript
{
  trackerToken: "abc123",
  trackerName: "Summer Campaign 2025",
  network: "Facebook Ads",
  campaign: "summer_sale",
  adgroup: "new_users",
  creative: "video_ad_1",
  clickLabel: "promo_code_50off",
  adid: "abc123def456...",
  costType: "cpi",
  costAmount: 2.50,
  costCurrency: "USD"
}
```

### 3. Testing Deep Linking

#### Create Test Deep Links

**Format**: `mob://[path]?[parameters]`

**Example URLs:**

```
# Basic campaign link
mob://welcome?campaign=summer_sale&network=facebook

# Full campaign parameters
mob://home?campaign=spring_promo&adgroup=returning_users&creative=banner_1&network=instagram

# With custom parameters
mob://offers?campaign=black_friday&discount=50&source=email

# HTTPS universal links (if configured)
https://fabmisr.onelink.me/abc?campaign=google_ads&network=google
```

#### Android Testing

**Method 1: ADB Command**

```bash
# Test basic deep link
adb shell am start -W -a android.intent.action.VIEW -d "mob://welcome?campaign=test_campaign&network=facebook" com.lime.fab

# Test with multiple parameters
adb shell am start -W -a android.intent.action.VIEW -d "mob://home?campaign=summer&adgroup=new_users&creative=video_1" com.lime.fab
```

**Method 2: Terminal Deep Link**

```bash
# On device terminal (if rooted)
am start -W -a android.intent.action.VIEW -d "mob://offers?campaign=flash_sale"
```

**Method 3: Test QR Code**

1. Generate QR code with deep link URL
2. Scan with device camera
3. App should launch with parameters

#### iOS Testing

**Method 1: Simulator (Desktop)**

```bash
# Open simulator deep link
xcrun simctl openurl booted "mob://welcome?campaign=test&network=facebook"

# Test multiple scenarios
xcrun simctl openurl booted "mob://home?campaign=spring&adgroup=vip_users"
```

**Method 2: Physical Device (Safari)**

1. Open Safari on iPhone
2. Type deep link in address bar: `mob://welcome?campaign=test`
3. Tap Go - app should launch

**Method 3: Notes App**

1. Open Notes app
2. Type deep link URL
3. Tap URL - app launches

**Method 4: Messages App**

1. Send deep link to yourself via Messages
2. Tap link - app launches

#### Verify Deep Link Processing

Add logging to track deep link handling:

```typescript
import {
  getDeepLinkData,
  processAdjustDeeplink,
} from '@/services/adjustService';

// Test deep link processing
const testDeepLink = (url: string) => {
  console.log('🔗 Testing Deep Link:', url);

  const deeplinkData = processAdjustDeeplink(url);

  if (deeplinkData) {
    console.log('✅ Deep Link Processed:', {
      campaign: deeplinkData.campaign,
      network: deeplinkData.network,
      adgroup: deeplinkData.adgroup,
      parameters: deeplinkData.parameters,
    });
  }
};

// Retrieve stored deep link data
const storedDeepLink = getDeepLinkData();
console.log('💾 Stored Deep Link Data:', storedDeepLink);
```

#### Expected Output

```javascript
{
  url: "mob://welcome?campaign=summer&network=facebook&adgroup=new_users",
  scheme: "mob",
  path: "/welcome",
  parameters: {
    campaign: "summer",
    network: "facebook",
    adgroup: "new_users"
  },
  campaign: "summer",
  network: "facebook",
  adgroup: "new_users",
  creative: undefined,
  timestamp: 1697234567890
}
```

### 4. Testing Deferred Deep Links

**What are Deferred Deep Links?** Deep links clicked BEFORE app installation.
After installing and opening, Adjust resolves the original campaign.

**Test Flow:**

1. User clicks campaign link (app not installed)
2. Redirected to App Store/Play Store
3. User installs app
4. User opens app for first time
5. Adjust SDK processes deferred deep link
6. Callback receives original campaign URL

**Testing Steps:**

1. **Uninstall app completely**

   ```bash
   # Android
   adb uninstall com.lime.fab

   # iOS - Delete from device
   ```

2. **Create test campaign link in Adjust Dashboard**

   - Campaign Name: "Test Deferred Link"
   - Destination: App Store/Play Store
   - Deep Link: `mob://welcome?campaign=deferred_test`

3. **Click link on device** (before installing)

4. **Install app from store**

5. **Open app and monitor logs**

**Expected Logs:**

```
Adjust: Deferred deep link received: mob://welcome?campaign=deferred_test
Adjust: Deep link parsed successfully
Adjust: Deferred deep link data stored
```

### 5. iOS App Tracking Transparency (ATT) Testing

**Test Flow:**

1. **Clean Install**

   - Delete app completely
   - Rebuild and run

2. **Monitor ATT Prompt**

   - Prompt should appear on first launch
   - Options: "Ask App Not to Track" or "Allow"

3. **Check Logs:**
   ```
   Adjust: ATT authorization status: 0 (Not Determined)
   Adjust: ATT authorization status: 3 (Authorized)
   ```

**ATT Status Codes:**

- `0` - Not Determined (user hasn't decided)
- `1` - Restricted (device-level restriction)
- `2` - Denied (user declined)
- `3` - Authorized (user approved)

**Test Code:**

```typescript
// Check ATT status
import { Adjust } from 'react-native-adjust';

const checkATTStatus = () => {
  Adjust.requestAppTrackingAuthorization(status => {
    console.log('ATT Status:', {
      status: status,
      meaning: status === 3 ? 'Authorized' : 'Not Authorized',
    });
  });
};
```

### 6. Android ProGuard Testing

ProGuard obfuscates code in release builds. Verify Adjust SDK remains
functional.

**Build Release APK:**

```bash
cd android
./gradlew assembleRelease
```

**Install and Test:**

```bash
# Install release APK
adb install app/build/outputs/apk/release/app-release.apk

# Monitor logs
adb logcat | grep -i "Adjust"
```

**Verify:**

- ✅ SDK initializes without errors
- ✅ Events are tracked
- ✅ Attribution callbacks work
- ✅ No ClassNotFoundException errors

**Common ProGuard Issues:**

- Missing ProGuard rules → SDK classes not found
- Over-aggressive obfuscation → Attribution fails
- Google Play Services conflict → ADID not available

---

## Usage Examples

### 1. Accessing Attribution Data

**Basic Usage:**

```typescript
import { getAttributionData } from '@/services/adjustService';

const MyComponent = () => {
  const checkUserSource = () => {
    const attribution = getAttributionData();

    if (attribution) {
      console.log('User came from:', attribution.network);
      console.log('Campaign:', attribution.campaign);

      // Business logic based on source
      if (attribution.network === 'Facebook Ads') {
        // Show Facebook-specific onboarding
      }
    } else {
      console.log('Attribution not yet available');
    }
  };

  return <Button onPress={checkUserSource}>Check User Source</Button>;
};
```

**Advanced: User Segmentation**

```typescript
import { getAttributionData } from '@/services/adjustService';

const AnalyticsService = {
  getUserSegment: () => {
    const attribution = getAttributionData();

    if (!attribution) return 'unknown';

    // Segment by network
    if (attribution.network === 'Organic') {
      return 'organic_user';
    }

    // Segment by campaign
    if (attribution.campaign?.includes('premium')) {
      return 'premium_campaign_user';
    }

    // Segment by cost (high-value users)
    if (attribution.costAmount > 5.0) {
      return 'high_value_user';
    }

    return 'standard_paid_user';
  },

  trackUserAction: (action: string) => {
    const segment = AnalyticsService.getUserSegment();
    console.log(`User [${segment}] performed action: ${action}`);

    // Send to analytics platform
    // analyticsSDK.track(action, { segment });
  },
};
```

**React Hook Example:**

```typescript
import { useState, useEffect } from 'react';
import {
  getAttributionData,
  AdjustAttributionData,
} from '@/services/adjustService';

export const useAdjustAttribution = () => {
  const [attribution, setAttribution] = useState<AdjustAttributionData | null>(
    null,
  );
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check immediately
    const data = getAttributionData();
    setAttribution(data);

    // If not available, check again after delay
    if (!data) {
      const timer = setTimeout(() => {
        const retryData = getAttributionData();
        setAttribution(retryData);
        setLoading(false);
      }, 5000);

      return () => clearTimeout(timer);
    } else {
      setLoading(false);
    }
  }, []);

  return { attribution, loading };
};

// Usage in component
const WelcomeScreen = () => {
  const { attribution, loading } = useAdjustAttribution();

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <View>
      <Text>Welcome!</Text>
      {attribution && (
        <Text>Thanks for coming from {attribution.network}!</Text>
      )}
    </View>
  );
};
```

### 2. Processing Deep Links

**Extract Campaign Parameters:**

```typescript
import { processAdjustDeeplink } from '@/services/adjustService';
import { Linking } from 'react-native';

const handleDeepLink = async (url: string) => {
  console.log('Received deep link:', url);

  // Process with Adjust to extract campaign data
  const adjustData = processAdjustDeeplink(url);

  if (adjustData) {
    console.log('Campaign:', adjustData.campaign);
    console.log('Network:', adjustData.network);
    console.log('All parameters:', adjustData.parameters);

    // Navigate based on path
    if (adjustData.path === '/welcome') {
      // Show welcome screen with campaign context
      navigation.navigate('Welcome', {
        campaign: adjustData.campaign,
        source: adjustData.network,
      });
    } else if (adjustData.path === '/offers') {
      // Show offers screen
      const discount = adjustData.parameters.discount;
      navigation.navigate('Offers', { discount });
    }
  }

  // Continue with your existing deep link logic
  // handleOAuthDeeplink(url);
  // handleLogoutDeeplink(url);
};

// Register deep link listener
useEffect(() => {
  const subscription = Linking.addEventListener('url', event => {
    handleDeepLink(event.url);
  });

  // Handle initial URL (app opened via deep link)
  Linking.getInitialURL().then(url => {
    if (url) {
      handleDeepLink(url);
    }
  });

  return () => subscription.remove();
}, []);
```

**Retrieve Stored Deep Link:**

```typescript
import { getDeepLinkData } from '@/services/adjustService';

const HomeScreen = () => {
  useEffect(() => {
    // Check if user came via deep link
    const deepLinkData = getDeepLinkData();

    if (deepLinkData) {
      const timeSinceClick = Date.now() - deepLinkData.timestamp;
      const hoursSinceClick = timeSinceClick / (1000 * 60 * 60);

      if (hoursSinceClick < 24) {
        // Deep link clicked within last 24 hours
        showPersonalizedContent(deepLinkData.campaign);
      }
    }
  }, []);
};
```

### 3. Tracking Custom Events

While download and install events are tracked automatically, you can track
additional events:

**Create Custom Event Token in Adjust Dashboard:**

1. Go to Adjust Dashboard → Apps → Event Tokens
2. Create new event (e.g., "Purchase", "Registration")
3. Get event token (e.g., `abc123`)

**Implementation:**

```typescript
import { Adjust, AdjustEvent } from 'react-native-adjust';

// Track simple event
export const trackUserRegistration = () => {
  const eventToken = 'abc123'; // Your event token from dashboard
  const adjustEvent = new AdjustEvent(eventToken);
  Adjust.trackEvent(adjustEvent);

  console.log('Registration event tracked');
};

// Track event with revenue
export const trackPurchase = (
  amount: number,
  currency: string,
  productId: string,
) => {
  const eventToken = 'xyz789'; // Purchase event token
  const adjustEvent = new AdjustEvent(eventToken);

  adjustEvent.setRevenue(amount, currency);
  adjustEvent.addCallbackParameter('product_id', productId);
  adjustEvent.addCallbackParameter('purchase_date', new Date().toISOString());

  Adjust.trackEvent(adjustEvent);

  console.log(`Purchase tracked: ${amount} ${currency}`);
};

// Track event with custom parameters
export const trackLoanApplication = (loanType: string, amount: number) => {
  const eventToken = 'loan123';
  const adjustEvent = new AdjustEvent(eventToken);

  adjustEvent.addCallbackParameter('loan_type', loanType);
  adjustEvent.addCallbackParameter('loan_amount', amount.toString());
  adjustEvent.addCallbackParameter('timestamp', Date.now().toString());

  Adjust.trackEvent(adjustEvent);

  console.log(`Loan application tracked: ${loanType}`);
};
```

**Usage in Components:**

```typescript
import { trackUserRegistration, trackPurchase } from '@/services/adjustService';

const RegistrationScreen = () => {
  const handleRegistration = async () => {
    // Your registration logic
    await registerUser(formData);

    // Track registration event
    trackUserRegistration();

    navigation.navigate('Home');
  };

  return <Button onPress={handleRegistration}>Complete Registration</Button>;
};

const CheckoutScreen = () => {
  const handlePurchase = async () => {
    // Process payment
    await processPayment(cart);

    // Track purchase
    trackPurchase(cart.total, 'USD', cart.items[0].id);

    showSuccessMessage();
  };
};
```

### 4. Session Tracking

Sessions are tracked automatically by Adjust SDK. You can monitor session data:

```typescript
import { Adjust } from 'react-native-adjust';

// Check if SDK is enabled
const isAdjustEnabled = Adjust.isEnabled();
console.log('Adjust enabled:', isAdjustEnabled);

// Get Adjust device ID
Adjust.getAdid(adid => {
  console.log('Adjust Device ID:', adid);
});

// Get IDFA (iOS) or ADID (Android)
Adjust.getIdfa(idfa => {
  console.log('Advertising ID:', idfa);
});
```

---

## Debugging

### Enable Verbose Logging

**Development Mode** (Automatically enabled):

In [`adjustService.ts`](src/services/adjustService.ts:328-333):

```typescript
if (__DEV__) {
  adjustConfig.setLogLevel(AdjustConfig.LogLevelVerbose);
  LoggerService.log('Adjust SDK: Verbose logging enabled');
}
```

**Force Verbose Logging:**

```typescript
// Temporarily force verbose logging
adjustConfig.setLogLevel(AdjustConfig.LogLevelVerbose);
```

### Common Log Patterns

**Successful Initialization:**

```
Adjust SDK initialized successfully with token: 2ehm****
Adjust: Attribution callback received
Adjust: Attribution data stored successfully
```

**Attribution Received:**

```
Adjust: Attribution Data Received: {
  network: "Facebook Ads",
  campaign: "summer_sale",
  trackerName: "Summer Campaign 2025",
  adid: "abc123def456"
}
```

**Deep Link Processing:**

```
Adjust: Processing deep link URL: mob://welcome?campaign=test
Adjust: Deep link parsed successfully: {
  scheme: "mob",
  path: "/welcome",
  campaign: "test",
  parameterCount: 1
}
```

**Install Event:**

```
Adjust: Install event tracked successfully (Token: 4z63f9)
```

**ATT Status:**

```
Adjust: ATT authorization status: 3
Adjust: ATT permission authorized
```

### Debug Helper Functions

Add these to [`adjustService.ts`](src/services/adjustService.ts) for testing:

```typescript
/**
 * Debug helper - print all Adjust data
 */
export const debugAdjustData = () => {
  console.log('=== ADJUST DEBUG INFO ===');

  const tokens = getAdjustTokens();
  console.log('Tokens:', tokens);

  const initialized = isAdjustInitialized();
  console.log('Initialized:', initialized);

  const attribution = getAttributionData();
  console.log('Attribution:', attribution);

  const deeplink = getDeepLinkData();
  console.log('Deep Link:', deeplink);

  console.log('========================');
};

/**
 * Debug helper - test deep link parsing
 */
export const testDeepLinkParsing = (url: string) => {
  console.log('Testing URL:', url);
  const result = processAdjustDeeplink(url);
  console.log('Parsed Result:', JSON.stringify(result, null, 2));
};
```

**Usage:**

```typescript
import { debugAdjustData, testDeepLinkParsing } from '@/services/adjustService';

// In your component or test
debugAdjustData();

testDeepLinkParsing('mob://welcome?campaign=test&network=facebook');
```

### React Native Debugger

1. Install React Native Debugger
2. Enable Debug Mode in app
3. Open DevTools Console
4. Filter logs: `/Adjust/i`

### Xcode Debug Console

**Filter logs:**

```
# In Xcode filter field
Adjust
```

**Advanced filtering:**

```
# Show only errors
category == "Adjust" && messageType == "error"
```

### Android Studio Logcat

**Filter by tag:**

```
tag:AdjustSDK
```

**Filter by priority:**

```
level:verbose tag:Adjust
```

**Regex filter:**

```
regex:Adjust.*event
```

---

## Troubleshooting

### 1. SSL Pinning Issues

**Problem**: Adjust SDK fails to connect due to SSL pinning in
[`SSLPinningFactory.kt`](android/app/src/main/java/com/lime/fab/SSLPinningFactory.kt)

**Solution**: Adjust SDK should work alongside SSL pinning, but if issues occur:

```kotlin
// In SSLPinningFactory.kt or MainApplication.kt
// Whitelist Adjust domains
val adjustDomains = listOf(
    "app.adjust.com",
    "app.adjust.world"
)

// Add to SSL exception list if needed
```

**Verification:**

```bash
# Test connectivity to Adjust servers
adb shell ping app.adjust.com
```

### 2. Attribution Not Showing Up

**Symptoms:**

- `getAttributionData()` returns `null`
- No attribution callback received
- Logs show initialization but no attribution

**Causes & Solutions:**

**Cause 1: Too Early**

- Attribution may take 5-30 seconds after first launch
- **Solution**: Wait longer, add retry logic

```typescript
const waitForAttribution = () => {
  let attempts = 0;
  const maxAttempts = 10;

  const interval = setInterval(() => {
    attempts++;
    const attribution = getAttributionData();

    if (attribution) {
      console.log('Attribution received!', attribution);
      clearInterval(interval);
    } else if (attempts >= maxAttempts) {
      console.log('Attribution timeout');
      clearInterval(interval);
    }
  }, 3000); // Check every 3 seconds
};
```

**Cause 2: Organic Install**

- No campaign link used
- **Solution**: This is expected for organic installs
- Network will show as "Organic"

**Cause 3: SDK Not Initialized**

```typescript
// Check initialization status
if (!isAdjustInitialized()) {
  console.error('Adjust SDK not initialized!');
  initializeAdjust();
}
```

**Cause 4: Token Mismatch**

- Wrong app token configured
- **Solution**: Verify token in [`env.json`](env.json:2) matches Adjust
  Dashboard

**Cause 5: Network Issues**

- Device offline
- Firewall blocking Adjust servers
- **Solution**: Check network connectivity

### 3. Deep Links Not Working

**Problem**: Deep links don't open the app or campaign parameters aren't
captured

**Android Solutions:**

**Verify URL Scheme Registration:**

```bash
# Check AndroidManifest.xml intent filters
adb shell dumpsys package com.lime.fab | grep -A 20 "intent-filter"
```

**Test with ADB:**

```bash
# Ensure app is installed
adb install -r app-release.apk

# Test deep link
adb shell am start -a android.intent.action.VIEW -d "mob://test?campaign=debug"
```

**Check Logcat:**

```bash
adb logcat | grep -i "deep"
```

**iOS Solutions:**

**Verify Info.plist:**

- Check [`Info.plist`](ios/FabMisr/Info.plist:23-31) has `mob` scheme

**Test in Simulator:**

```bash
xcrun simctl openurl booted "mob://test?campaign=debug"
```

**Check if Handler is Set:**

```typescript
// Verify deep link listener is registered
import { Linking } from 'react-native';

Linking.addEventListener('url', event => {
  console.log('Deep link received:', event.url);
});
```

**Common Issues:**

1. **URL Encoding**

   - Problem: Special characters in parameters
   - Solution: Encode URLs properly

   ```typescript
   const campaign = encodeURIComponent('summer sale 50%');
   const url = `mob://offers?campaign=${campaign}`;
   ```

2. **Path Parsing**
   - Problem: Path not extracted correctly
   - Solution: Check URL parsing logic
   ```typescript
   const deeplinkData = processAdjustDeeplink(url);
   console.log('Path:', deeplinkData?.path);
   ```

### 4. ProGuard Obfuscation Issues

**Problem**: Release build crashes or Adjust doesn't work

**Symptoms:**

```
ClassNotFoundException: com.adjust.sdk.Adjust
NoSuchMethodError: Adjust.onCreate
```

**Solution:**

1. **Verify ProGuard Rules:**

   - Check [`proguard-rules.pro`](android/app/proguard-rules.pro:50-62)
   - Ensure Adjust rules are present

2. **Build and Test:**

   ```bash
   cd android
   ./gradlew assembleRelease
   adb install app/build/outputs/apk/release/app-release.apk
   ```

3. **Check Mapping File:**

   ```bash
   # View obfuscation mapping
   cat android/app/build/outputs/mapping/release/mapping.txt | grep Adjust
   ```

4. **Add Additional Rules if Needed:**
   ```proguard
   # Keep all Adjust SDK classes
   -keep class com.adjust.sdk.** { *; }
   -keepclassmembers class com.adjust.sdk.** { *; }
   ```

### 5. App Tracking Transparency (ATT) Issues

**Problem**: ATT prompt doesn't appear on iOS

**Solutions:**

**Check Info.plist:**

- Verify [`Info.plist`](ios/FabMisr/Info.plist:86-87) has
  `NSUserTrackingUsageDescription`

**Prompt Timing:**

- iOS 14.5+ requires explicit request
- Prompt shows only once per install
- **Solution**: Test on fresh install

**Manual Testing:**

```typescript
import { Adjust } from 'react-native-adjust';

// Request permission manually
Adjust.requestAppTrackingAuthorization(status => {
  console.log('ATT Status:', status);
  // 0 = Not Determined, 1 = Restricted, 2 = Denied, 3 = Authorized
});
```

**Reset ATT for Testing:**

```bash
# iOS Simulator
xcrun simctl privacy booted reset all

# Physical Device: Settings → Privacy → Tracking → Reset Advertising Identifier
```

### 6. Events Not Appearing in Dashboard

**Problem**: Events tracked but not showing in Adjust Dashboard

**Solutions:**

1. **Verify Event Token:**

   ```typescript
   const tokens = getAdjustTokens();
   console.log('Install Token:', tokens.installToken);
   // Should match dashboard: 4z63f9
   ```

2. **Check Dashboard Filter:**

   - Adjust Dashboard → Filter by Date Range
   - Check "Test Devices" section

3. **Wait for Processing:**

   - Events may take 5-10 minutes to appear
   - Real-time data may be delayed

4. **Enable Test Mode:**
   ```typescript
   // Add to development build only
   if (__DEV__) {
     adjustConfig.setDelayStart(5.0); // Wait 5 seconds before sending
   }
   ```

### 7. Multiple Initializations

**Problem**: SDK initialized multiple times causing issues

**Solution**: Check initialization guard in
[`adjustService.ts`](src/services/adjustService.ts:311-315):

```typescript
if (isInitialized) {
  LoggerService.log('Adjust SDK already initialized');
  return;
}
```

**Verify:**

```typescript
import { isAdjustInitialized } from '@/services/adjustService';

if (isAdjustInitialized()) {
  console.log('Already initialized');
}
```

### 8. MMKV Storage Issues

**Problem**: Attribution data not persisting

**Symptoms:**

- `getAttributionData()` returns null after app restart
- Deep link data lost

**Solutions:**

1. **Check MMKV Encryption Key:**

   ```typescript
   // In adjustService.ts
   const storage = new MMKV({
     id: 'adjust-attribution-storage',
     encryptionKey: 'adjust-secure-key-2025', // Verify this is consistent
   });
   ```

2. **Test Storage Directly:**

   ```typescript
   import { MMKV } from 'react-native-mmkv';

   const testStorage = () => {
     const storage = new MMKV({
       id: 'adjust-attribution-storage',
       encryptionKey: 'adjust-secure-key-2025',
     });

     // Test write
     storage.set('test', 'value');

     // Test read
     const value = storage.getString('test');
     console.log('Storage test:', value);
   };
   ```

3. **Clear Storage if Corrupted:**

   ```typescript
   import {
     clearAttributionData,
     clearDeepLinkData,
   } from '@/services/adjustService';

   clearAttributionData();
   clearDeepLinkData();
   ```

---

## Adjust Dashboard

### Accessing the Dashboard

1. **URL**: https://dash.adjust.com/
2. **Login** with your Adjust credentials
3. **Select App**: FabMisr (App Token: `2ehmh1hrvuyo`)

### Key Metrics to Monitor

#### 1. Installs

**Location**: Dashboard → Apps → Overview

**Metrics:**

- Total Installs
- Installs by Source (Organic vs Paid)
- Install Trend (Daily, Weekly, Monthly)
- Cost Per Install (CPI)

#### 2. Attribution

**Location**: Dashboard → Apps → Attribution

**Data Points:**

- Network breakdown (Facebook, Google, Instagram, etc.)
- Campaign performance
- Creative performance
- Click-to-install time
- Conversion rates

#### 3. Events

**Location**: Dashboard → Apps → Events

**Tracked Events:**

- Download Events (Token: `yvqi4f`)
- Install Events (Token: `4z63f9`)
- Custom Events (if configured)

#### 4. Cohorts

**Location**: Dashboard → Apps → Cohorts

**Analysis:**

- User retention by source
- Lifetime value by campaign
- Day 1, Day 7, Day 30 retention
- Revenue per user

### Creating Test Campaigns

1. **Navigate**: Dashboard → Apps → Links
2. **Create New Link**:

   - Name: `Test Campaign Summer 2025`
   - Tracker: `Summer Sale`
   - Deep Link: `mob://welcome?campaign=summer_sale`
   - Destination: App Store / Play Store

3. **Test Link**:
   - Click generated link on device
   - Install app (if needed)
   - Verify attribution in dashboard

### Real-Time Testing

**Location**: Dashboard → Apps → Testing Console

**Features:**

- View real-time events
- Test device registration
- Debug attribution
- Verify event tracking

**Add Test Device:**

```typescript
// Get Adjust device ID
Adjust.getAdid(adid => {
  console.log('Device ID for Dashboard:', adid);
  // Add this ID to dashboard testing console
});
```

### Reports & Analytics

**Location**: Dashboard → Apps → Reports

**Available Reports:**

- Delivery Report (Install sources)
- Events Report (Event breakdown)
- Cohorts Report (Retention & LTV)
- Fraud Prevention Report

**Export Options:**

- CSV export
- API integration
- Scheduled reports

---

## Next Steps

### 1. iOS Pod Installation (macOS Only)

If you're developing on macOS, install CocoaPods dependencies:

```bash
# Navigate to iOS directory
cd ios

# Install dependencies
bundle exec pod install

# Alternative: Use yarn script
cd ..
yarn pod-install
```

**Expected Output:**

```
Analyzing dependencies
Downloading dependencies
Installing Adjust (4.37.0)
Installing AdjustSdk (4.37.0)
Generating Pods project
```

### 2. Build and Run

#### Android

```bash
# Development build
yarn android:dev

# UAT build
yarn android:uat

# Production build
yarn android:prod

# Manual build
cd android
./gradlew assembleRelease
```

#### iOS

```bash
# Development build
yarn ios:dev

# UAT build
yarn ios:uat

# Production build
yarn ios:prod

# Manual build
cd ios
xcodebuild -workspace FabMisr.xcworkspace -scheme FabMisr -configuration Release
```

### 3. Verify Integration

After building, verify the integration:

**Checklist:**

- [ ] App launches successfully
- [ ] Adjust SDK initializes (check logs)
- [ ] Install event is tracked
- [ ] Attribution callback fires (may take 30 seconds)
- [ ] Deep links open app correctly
- [ ] Events appear in Adjust Dashboard (5-10 min delay)
- [ ] ATT prompt shows on iOS (first launch only)
- [ ] ProGuard build works (Android release)

### 4. Monitor Adjust Dashboard

**First 24 Hours:**

- Check install count
- Verify attribution sources
- Monitor event tracking
- Review any errors in testing console

**Ongoing:**

- Weekly campaign performance review
- Monthly cohort analysis
- Quarterly ROI assessment

### 5. Team Training

**Developers:**

- Review [`adjustService.ts`](src/services/adjustService.ts) API
- Understand attribution data structure
- Practice deep link testing

**QA Team:**

- Follow [Testing Instructions](#testing-instructions)
- Create test campaign links
- Document test scenarios

**Marketing Team:**

- Access Adjust Dashboard
- Create campaign links
- Analyze attribution data
- Plan A/B tests

---

## Best Practices

### Campaign URL Structure

**Recommended Format:**

```
mob://[destination]?campaign=[campaign_name]&network=[ad_network]&adgroup=[ad_group]&creative=[creative_id]
```

**Examples:**

**Good:**

```
mob://welcome?campaign=summer_2025&network=facebook&adgroup=new_users&creative=video_v1
mob://offers?campaign=flash_sale&network=instagram&adgroup=returning_users
mob://home?campaign=reengagement&network=email&source=newsletter
```

**Avoid:**

```
mob://welcome?c=test  // Unclear parameter names
mob://home?campaign=Summer Sale 2025!  // Spaces and special characters
mob://offers  // No tracking parameters
```

### Parameter Naming Conventions

| Parameter  | Purpose          | Example Values                    |
| ---------- | ---------------- | --------------------------------- |
| `campaign` | Campaign name    | `summer_2025`, `black_friday`     |
| `network`  | Ad network       | `facebook`, `google`, `instagram` |
| `adgroup`  | Ad group         | `new_users`, `returning_users`    |
| `creative` | Ad creative      | `video_v1`, `banner_a`            |
| `source`   | Traffic source   | `email`, `sms`, `push`            |
| `medium`   | Marketing medium | `cpc`, `display`, `social`        |

### Attribution Data Usage

**Do's:**

- ✅ Use for user segmentation
- ✅ Analyze campaign ROI
- ✅ Personalize onboarding based on source
- ✅ Track high-value user sources

**Don'ts:**

- ❌ Rely on attribution for critical app logic
- ❌ Store sensitive data in deep link parameters
- ❌ Expose attribution data to end users
- ❌ Use for authentication/authorization

### Event Tracking Strategy

**Recommended Events to Track:**

1. **Registration**: User completes sign-up
2. **First Purchase**: User makes first transaction
3. **Loan Application**: User applies for loan
4. **KYC Completion**: User completes verification
5. **Engagement**: User performs key actions

**Event Token Management:**

- Create meaningful event names in dashboard
- Document token-to-event mapping
- Use consistent naming conventions
- Test events before campaign launch

### Deep Link Best Practices

**Security:**

- Validate deep link parameters
- Sanitize user input from URLs
- Don't trust deep link data for auth

**User Experience:**

- Handle invalid deep links gracefully
- Show loading states during processing
- Fallback to home screen if parsing fails
- Test all deep link paths

**Testing:**

- Create QR codes for easy testing
- Document all supported deep link formats
- Test with encoded parameters
- Verify across iOS and Android

### Data Privacy & GDPR

**Compliance:**

- ATT permission on iOS 14+
- Adjust SDK respects user privacy choices
- Attribution data is pseudonymized
- No PII in deep link parameters

**User Control:**

- Honor user's tracking preferences
- Provide opt-out mechanisms
- Clear privacy policy
- Transparent data usage

### Performance Monitoring

**Key Metrics:**

- SDK initialization time
- Attribution callback latency
- Deep link processing speed
- Event tracking success rate

**Optimization:**

- Initialize SDK early in app lifecycle
- Cache attribution data
- Handle callbacks asynchronously
- Monitor dashboard for anomalies

---

## Future Enhancements

### 1. Revenue Tracking

Track in-app purchases and revenue:

```typescript
import { Adjust, AdjustEvent } from 'react-native-adjust';

export const trackRevenue = (
  eventToken: string,
  revenue: number,
  currency: string,
  productId: string,
  transactionId: string,
) => {
  const adjustEvent = new AdjustEvent(eventToken);

  adjustEvent.setRevenue(revenue, currency);
  adjustEvent.setTransactionId(transactionId);
  adjustEvent.addCallbackParameter('product_id', productId);

  Adjust.trackEvent(adjustEvent);
};

// Usage
trackRevenue('abc123', 99.99, 'USD', 'premium_subscription', 'txn_123456');
```

**Benefits:**

- ROI calculation per campaign
- Lifetime value tracking
- Revenue attribution by source

### 2. Advanced Session Tracking

Monitor user engagement patterns:

```typescript
// Track session duration
export const trackSessionMetrics = () => {
  Adjust.trackSessionStart(); // Track session start
  Adjust.trackSessionEnd(); // Track session end
};

// Track app background/foreground
export const setupAppStateTracking = () => {
  AppState.addEventListener('change', nextAppState => {
    if (nextAppState === 'active') {
      Adjust.trackSessionStart();
    } else if (nextAppState === 'background') {
      Adjust.trackSessionEnd();
    }
  });
};
```

### 3. A/B Testing Integration

Link Adjust campaigns with A/B tests:

```typescript
export const getExperimentVariant = (): string => {
  const attribution = getAttributionData();

  if (attribution?.campaign?.includes('variant_a')) {
    return 'A';
  } else if (attribution?.campaign?.includes('variant_b')) {
    return 'B';
  }

  return 'control';
};

// Show different content based on campaign
const variant = getExperimentVariant();
if (variant === 'A') {
  // Show variant A
} else {
  // Show variant B
}
```

### 4. Cross-Platform Attribution

Track users across web and mobile:

```typescript
// Share attribution data with web platform
export const syncAttributionToWeb = async () => {
  const attribution = getAttributionData();

  if (attribution) {
    await fetch('https://api.example.com/attribution', {
      method: 'POST',
      body: JSON.stringify({
        adid: attribution.adid,
        campaign: attribution.campaign,
        network: attribution.network,
      }),
    });
  }
};
```

### 5. Fraud Detection

Leverage Adjust's fraud prevention:

```typescript
// Configure fraud prevention settings
adjustConfig.setFraudPrevention(true);

// Monitor suspicious installs in dashboard
// Set up alerts for fraud detection events
```

### 6. Push Notification Attribution

Track push notification campaigns:

```typescript
// Track push token
export const setPushToken = (token: string) => {
  Adjust.setPushToken(token);
};

// Track push notification opens
export const trackPushOpen = (notificationData: any) => {
  const eventToken = 'push_open_token';
  const adjustEvent = new AdjustEvent(eventToken);

  adjustEvent.addCallbackParameter('campaign_id', notificationData.campaignId);
  adjustEvent.addCallbackParameter('notification_type', notificationData.type);

  Adjust.trackEvent(adjustEvent);
};
```

### 7. Subscription Tracking

Track subscription events:

```typescript
export const trackSubscription = (
  price: number,
  currency: string,
  transactionId: string,
  receipt: string,
) => {
  const eventToken = 'subscription_token';
  const adjustEvent = new AdjustEvent(eventToken);

  adjustEvent.setRevenue(price, currency);
  adjustEvent.setTransactionId(transactionId);
  adjustEvent.setReceipt(receipt);

  Adjust.trackEvent(adjustEvent);
};
```

### 8. Custom Partner Parameters

Send data to third-party partners:

```typescript
export const addPartnerParameters = () => {
  const adjustEvent = new AdjustEvent(eventToken);

  adjustEvent.addPartnerParameter('user_id', userId);
  adjustEvent.addPartnerParameter('segment', userSegment);

  Adjust.trackEvent(adjustEvent);
};
```

### 9. Offline Event Queue

Handle events when offline:

```typescript
// Configure offline event queue
adjustConfig.setEventBufferingEnabled(true);
adjustConfig.setSendInBackground(true);

// Events will be queued and sent when online
```

### 10. Adjust SDK Callbacks

Advanced callback configurations:

```typescript
// Event tracking success/failure callbacks
adjustConfig.setEventTrackingSucceededCallback(event => {
  console.log('Event tracked successfully:', event);
});

adjustConfig.setEventTrackingFailedCallback(event => {
  console.error('Event tracking failed:', event);
});

// Session tracking callbacks
adjustConfig.setSessionTrackingSucceededCallback(session => {
  console.log('Session tracked:', session);
});

adjustConfig.setSessionTrackingFailedCallback(session => {
  console.error('Session tracking failed:', session);
});
```

---

## Support & Resources

### Official Documentation

- **Adjust SDK Docs**: https://help.adjust.com/en/developer/react-native-sdk
- **API Reference**: https://dev.adjust.com/en/sdk/react-native
- **Dashboard Guide**: https://help.adjust.com/en/article/adjust-dashboard

### GitHub Repository

- **react-native-adjust**: https://github.com/adjust/react_native_sdk

### Support Channels

- **Adjust Help Center**: https://help.adjust.com/
- **Email Support**: support@adjust.com
- **Developer Slack**: Request access via dashboard

### Internal Documentation

- **Service Layer**:
  [`src/services/adjustService.ts`](src/services/adjustService.ts)
- **Android Native**:
  [`MainApplication.kt`](android/app/src/main/java/com/lime/fab/MainApplication.kt)
- **iOS Native**: [`AppDelegate.mm`](ios/FabMisr/AppDelegate.mm)
- **Configuration**: [`env.json`](env.json)

---

## Summary

### ✅ What's Been Completed

- Adjust SDK v5.4.3 fully integrated
- Native initialization (Android & iOS)
- Event tracking (Download, Install)
- Attribution callbacks with encrypted storage
- Deep linking with mob:// scheme
- ATT compliance for iOS 14+
- ProGuard configuration for Android
- Comprehensive service layer API
- Production-ready configuration

### 📊 Key Integration Points

| Component     | File                                                                              | Purpose                     |
| ------------- | --------------------------------------------------------------------------------- | --------------------------- |
| Service Layer | [`adjustService.ts`](src/services/adjustService.ts)                               | Main API & business logic   |
| Android Init  | [`MainApplication.kt`](android/app/src/main/java/com/lime/fab/MainApplication.kt) | Native SDK setup            |
| iOS Init      | [`AppDelegate.mm`](ios/FabMisr/AppDelegate.mm)                                    | Native SDK setup            |
| App Init      | [`App.tsx`](src/App.tsx)                                                          | React Native initialization |
| Tokens        | [`env.json`](env.json)                                                            | SDK configuration           |
| ProGuard      | [`proguard-rules.pro`](android/app/proguard-rules.pro)                            | Android obfuscation rules   |
| URL Scheme    | [`Info.plist`](ios/FabMisr/Info.plist)                                            | iOS deep linking            |

### 🎯 Success Metrics

Monitor these KPIs in Adjust Dashboard:

- **Install Count**: Total installs tracked
- **Attribution Rate**: % of installs with known source
- **Campaign ROI**: Revenue per marketing dollar
- **Deep Link CTR**: Click-through rate on campaigns
- **Retention**: Day 1, 7, 30 retention by source

### 🚀 Quick Start

```bash
# Install dependencies (if needed)
yarn install

# iOS: Install pods (macOS only)
yarn pod-install

# Run development builds
yarn android:dev  # Android
yarn ios:dev      # iOS

# Monitor logs
adb logcat | grep Adjust  # Android
# Check Xcode console      # iOS
```

---

**Documentation Version**: 1.0.0  
**Last Updated**: October 2025  
**Maintained By**: FabMisr Development Team  
**Questions?** Review this documentation or contact the development team.
