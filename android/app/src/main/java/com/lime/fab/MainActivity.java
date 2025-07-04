package com.lime.fab;
import expo.modules.ReactActivityDelegateWrapper;

import com.facebook.react.ReactActivity;
import com.facebook.react.ReactActivityDelegate;
import com.facebook.react.defaults.DefaultNewArchitectureEntryPoint;
import com.facebook.react.defaults.DefaultReactActivityDelegate;

import android.content.pm.PackageInfo;
import android.content.pm.PackageManager;
import android.content.pm.Signature;
import android.os.Build;
import android.os.Bundle;
import android.util.Base64;
import android.util.Log;
import android.widget.Toast;

import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;
import org.devio.rn.splashscreen.SplashScreen;


public class MainActivity extends ReactActivity {

  private static final String TAG = "AppIntegrity";

  /**
   * Returns the name of the main component registered from JavaScript. This is
   * used to schedule
   * rendering of the component.
   */
  @Override
  protected String getMainComponentName() {
    return "FabMisr";
  }

  @Override
  protected void onCreate(Bundle savedInstanceState) {
    SplashScreen.show(this, R.id.lottie); 
    SplashScreen.setAnimationFinished(true);
    super.onCreate(savedInstanceState);
    if (Boolean.parseBoolean(BuildConfig.DISABLE_ALL_SECURITY) == false && !BuildConfig.APP_SIGNATURE.equals("")) {
      verifyAppSignature();
    }
  }

  private void verifyAppSignature() {
    try {
      PackageInfo packageInfo;
      if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.P) {
        packageInfo = getPackageManager().getPackageInfo(getPackageName(), PackageManager.GET_SIGNING_CERTIFICATES);
        Signature[] signatures = packageInfo.signingInfo.getApkContentsSigners();
        validateSignature(signatures);
      } else {
        packageInfo = getPackageManager().getPackageInfo(getPackageName(), PackageManager.GET_SIGNATURES);
        Signature[] signatures = packageInfo.signatures;
        validateSignature(signatures);
      }
    } catch (Exception e) {
      Log.e(TAG, "Signature verification failed", e);
      Toast.makeText(this, "Signature verification failed", Toast.LENGTH_LONG).show();
      finish();
    }
  }

  private void validateSignature(Signature[] signatures) throws NoSuchAlgorithmException {
    MessageDigest md = MessageDigest.getInstance("SHA");
    for (Signature signature : signatures) {
      md.update(signature.toByteArray());
      String currentSignature = Base64.encodeToString(md.digest(), Base64.NO_WRAP);
      //Log.d(TAG, "Signature hash: " + currentSignature);

      if (!currentSignature.equals(BuildConfig.APP_SIGNATURE.trim())) {
        //Log.e(TAG, "Invalid app signature!");
        Toast.makeText(this, "Invalid app signature", Toast.LENGTH_LONG).show();
        Toast.makeText(this, "Expected: " + BuildConfig.APP_SIGNATURE, Toast.LENGTH_LONG).show();
        Toast.makeText(this, "Current: " + currentSignature, Toast.LENGTH_LONG).show();
        finish();
      }
    }
  }

  /**
   * Returns the instance of the {@link ReactActivityDelegate}. Here we use a util
   * class {@link
   * DefaultReactActivityDelegate} which allows you to easily enable Fabric and
   * Concurrent React
   * (aka React 18) with two boolean flags.
   */
  @Override
  protected ReactActivityDelegate createReactActivityDelegate() {
    return new ReactActivityDelegateWrapper(this, BuildConfig.IS_NEW_ARCHITECTURE_ENABLED,
        new DefaultReactActivityDelegate(
            this,
            getMainComponentName(),
            // If you opted-in for the New Architecture, we enable the Fabric Renderer.
            DefaultNewArchitectureEntryPoint.getFabricEnabled()));
  }

}
