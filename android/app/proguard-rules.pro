# Add project specific ProGuard rules here.
# By default, the flags in this file are appended to flags specified
# in /usr/local/Cellar/android-sdk/24.3.3/tools/proguard/proguard-android.txt
# You can edit the include path and order by changing the proguardFiles
# directive in build.gradle.
#
# For more details, see
#   http://developer.android.com/guide/developing/tools/proguard.html

# Keep React Native core classes
-keep class com.facebook.react.** { *; }
-dontwarn com.facebook.react.**

# Keep classes used by React Native modules and libraries
-keep class com.facebook.soloader.** { *; }
-dontwarn com.facebook.soloader.**

# Keep required classes for AndroidX
-keep class androidx.** { *; }
-dontwarn androidx.**

# Keep classes for React Native Navigation
-keep class com.reactnativenavigation.** { *; }
-dontwarn com.reactnativenavigation.**

# Keep custom model classes used with Gson serialization
-keepclassmembers class * {
    @com.google.gson.annotations.SerializedName <fields>;
}

# Keep TurboModules for React Native
-keep class com.facebook.react.turbomodule.** { *; }

# Keep classes for Reanimated library
-keep class com.swmansion.reanimated.** { *; }

# Keep classes for Smart Cropper Library
-keep class me.pqpo.smartcropperlib.** { *; }


-keep class com.lime.fab.BuildConfig { *; }
-keep class com.lime.fab.MainActivity { *; }
-keep class com.lime.fab.MainApplication { *; }


# Keep classes for VidVocR SDK and VidLiveness SDK
-keep class me.vidv.vidvocrsdk.** { *; }
-keep class me.vidv.vidvlivenesssdk.** { *; }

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

# Allow obfuscation for all other dependencies
-dontwarn **


-keep class retrofit2.** { *; }
-keep class okhttp3.** { *; }
-keep class okio.** { *; }
-keep class rx.** { *; }
-keep class io.reactivex.** { *; }
-keepattributes Signature
-keepattributes Exceptions
-dontwarn retrofit2.**
-dontwarn okio.**
-dontwarn okhttp3.**
-dontwarn rx.**
-dontwarn io.reactivex.**