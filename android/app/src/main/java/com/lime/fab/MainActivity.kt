package com.lime.fab

import android.content.pm.PackageInfo
import android.content.pm.PackageManager
import android.content.pm.Signature
import android.os.Build
import android.os.Bundle
import android.util.Base64
import android.util.Log
import android.widget.Toast
import com.facebook.react.ReactActivity
import com.facebook.react.ReactActivityDelegate
import com.facebook.react.defaults.DefaultNewArchitectureEntryPoint.fabricEnabled
import com.facebook.react.defaults.DefaultReactActivityDelegate
import expo.modules.ReactActivityDelegateWrapper
import org.devio.rn.splashscreen.SplashScreen
import java.security.MessageDigest
import java.security.NoSuchAlgorithmException
import com.lime.fab.BuildConfig

class MainActivity : ReactActivity() {
    /**
     * Returns the name of the main component registered from JavaScript. This is
     * used to schedule
     * rendering of the component.
     */
    override fun getMainComponentName(): String? {
        return "FabMisr"
    }

    override fun onCreate(savedInstanceState: Bundle?) {
        SplashScreen.show(this, R.id.lottie)
        SplashScreen.setAnimationFinished(true)
        super.onCreate(savedInstanceState)
        if (BuildConfig.DISABLE_ALL_SECURITY.toBoolean() == false && !BuildConfig.APP_SIGNATURE.equals("")) {
            verifyAppSignature()
        }
    }

    private fun verifyAppSignature() {
        try {
            val packageInfo: PackageInfo
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.P) {
                packageInfo = packageManager.getPackageInfo(
                    packageName,
                    PackageManager.GET_SIGNING_CERTIFICATES
                )
                val signatures = packageInfo.signingInfo?.apkContentsSigners
                if (signatures != null) {
                    validateSignature(signatures)
                }
            } else {
                packageInfo =
                    packageManager.getPackageInfo(packageName, PackageManager.GET_SIGNATURES)
                val signatures = packageInfo.signatures
                if (signatures != null) {
                    validateSignature(signatures)
                }
            }
        } catch (e: Exception) {
            Log.e(TAG, "Signature verification failed", e)
            Toast.makeText(this, "Signature verification failed", Toast.LENGTH_LONG).show()
            finish()
        }
    }

    @Throws(NoSuchAlgorithmException::class)
    private fun validateSignature(signatures: Array<Signature>) {
        val md = MessageDigest.getInstance("SHA")
        for (signature in signatures) {
            md.update(signature.toByteArray())
            val currentSignature = Base64.encodeToString(md.digest(), Base64.NO_WRAP)

            //Log.d(TAG, "Signature hash: " + currentSignature);
            if (currentSignature != BuildConfig.APP_SIGNATURE.trim()) {
                //Log.e(TAG, "Invalid app signature!");
                Toast.makeText(this, "Invalid app signature", Toast.LENGTH_LONG).show()
                finish()
            }
        }
    }

    /**
     * Returns the instance of the [ReactActivityDelegate]. Here we use a util
     * class [ ] which allows you to easily enable Fabric and
     * Concurrent React
     * (aka React 18) with two boolean flags.
     */
    override fun createReactActivityDelegate(): ReactActivityDelegate {
        return ReactActivityDelegateWrapper(
            this, BuildConfig.IS_NEW_ARCHITECTURE_ENABLED,
            DefaultReactActivityDelegate(
                this,
                mainComponentName!!,  // If you opted-in for the New Architecture, we enable the Fabric Renderer.
                fabricEnabled
            )
        )
    }

    companion object {
        private const val TAG = "AppIntegrity"
    }
}
