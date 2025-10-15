package com.lime.fab

import android.app.Application
import android.content.res.Configuration
import android.util.Log
import com.facebook.react.PackageList
import com.facebook.react.ReactApplication
import com.facebook.react.ReactNativeHost
import com.facebook.react.ReactPackage
import com.facebook.react.defaults.DefaultNewArchitectureEntryPoint.load
import com.facebook.react.defaults.DefaultReactNativeHost
import com.facebook.react.modules.network.OkHttpClientProvider
import com.facebook.soloader.SoLoader
import expo.modules.ApplicationLifecycleDispatcher.onApplicationCreate
import expo.modules.ApplicationLifecycleDispatcher.onConfigurationChanged
import expo.modules.ReactNativeHostWrapper
import com.adjust.sdk.Adjust
import com.adjust.sdk.AdjustConfig
import com.adjust.sdk.LogLevel

class MainApplication : Application(), ReactApplication {
    override val reactNativeHost: ReactNativeHost =
        ReactNativeHostWrapper(this, object : DefaultReactNativeHost(
            this
        ) {
            override fun getUseDeveloperSupport(): Boolean {
                return BuildConfig.DEBUG
            }

            override fun getPackages(): List<ReactPackage> {
                val packages: List<ReactPackage> = PackageList(this).packages
                // Packages that cannot be autolinked yet can be added manually here, for example:
                // packages.add(new MyReactNativePackage());
                return packages
            }

            override fun getJSMainModuleName(): String {
                return ".expo/.virtual-metro-entry"
            }

            override val isNewArchEnabled: Boolean
                get() = BuildConfig.IS_NEW_ARCHITECTURE_ENABLED

            override val isHermesEnabled: Boolean
                get() = BuildConfig.IS_HERMES_ENABLED
        })

    override fun onCreate() {
        super.onCreate()
        SoLoader.init(this,  /* native exopackage */false)
        if (BuildConfig.IS_NEW_ARCHITECTURE_ENABLED) {
            // If you opted-in for the New Architecture, we load the native entry point for this app.
            load()
        }
        
        // NOTE: Adjust SDK initialization moved to React Native layer (adjustService.ts)
        // to avoid double initialization conflicts. Native init was causing events not to track.
        // If you need native-only initialization, uncomment below and remove from adjustService.ts
        // initializeAdjustSDK()
        
        if (BuildConfig.SEC_ON.toBoolean()) {
            try {
                OkHttpClientProvider.setOkHttpClientFactory(SSLPinningFactory())
                Log.i("SSLPinning", "Custom OkHttpClientFactory installed")
            } catch (t: Throwable) {
                Log.e("SSLPinning", "Failed to set custom OkHttpClientFactory, falling back to default", t)
            }
        }

        onApplicationCreate(this)
    }
    
    private fun initializeAdjustSDK() {
        try {
            Log.d("AdjustSDK", "🔵 [NATIVE] Starting Adjust SDK initialization...")
            Log.d("AdjustSDK", "🔵 [NATIVE] Thread: ${Thread.currentThread().name}")
            
            // Read Adjust app token from BuildConfig or use hardcoded value
            // In production, this should come from BuildConfig.ADJUST_APP_TOKEN
            val appToken = "2ehmh1hrvuyo"
            
            // Set environment to production
            val environment = AdjustConfig.ENVIRONMENT_PRODUCTION
            
            Log.d("AdjustSDK", "🔵 [NATIVE] Creating config with token: $appToken")
            
            // Create Adjust configuration
            val config = AdjustConfig(this, appToken, environment)
            
            // Set log level based on build type
            if (BuildConfig.DEBUG) {
                config.setLogLevel(LogLevel.VERBOSE)
                Log.i("AdjustSDK", "🔵 [NATIVE] Initialized with verbose logging for debug build")
            } else {
                config.setLogLevel(LogLevel.WARN)
                Log.i("AdjustSDK", "🔵 [NATIVE] Initialized with warn logging for release build")
            }
            
            Log.d("AdjustSDK", "🔵 [NATIVE] Calling Adjust.initSdk()...")
            
            // Initialize Adjust SDK
            Adjust.initSdk(config)
            
            Log.i("AdjustSDK", "✅ [NATIVE] Adjust SDK initialized successfully with token: $appToken")
            Log.d("AdjustSDK", "🔵 [NATIVE] Adjust initialization completed")
        } catch (e: Exception) {
            Log.e("AdjustSDK", "❌ [NATIVE] Failed to initialize Adjust SDK", e)
        }
    }

    override fun onConfigurationChanged(newConfig: Configuration) {
        super.onConfigurationChanged(newConfig)
        onConfigurationChanged(this, newConfig)
    }
}
