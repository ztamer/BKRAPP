package com.lime.fab;

import com.facebook.react.modules.network.OkHttpClientFactory;
import com.facebook.react.modules.network.OkHttpClientProvider;
import okhttp3.CertificatePinner;
import okhttp3.OkHttpClient;
 import android.util.Log;

/* extract sha 256:
echo | openssl s_client -connect cgw.uat.lime.com.eg:443 -servername cgw.uat.lime.com.eg 2>/dev/null | openssl x509 -pubkey -noout | openssl pkey -pubin -outform DER | openssl dgst -sha256 -binary | base64
*/

public class SSLPinningFactory implements OkHttpClientFactory {
    private static final String hostname = Boolean.parseBoolean(BuildConfig.SEC_ON) ? BuildConfig.HOSTNAME : "";
    private static final String sha = Boolean.parseBoolean(BuildConfig.SEC_ON) ? BuildConfig.SHA : "";

    public OkHttpClient createNewNetworkModuleClient() {
      // Log.d("SSLPinning", "HOSTNAME: " + hostname);
      // Log.d("SSLPinning", "SHA: " + sha);
      // Log.d("SSLPinning", "ssssss: " + BuildConfig.SEC_ON);
      if(Boolean.parseBoolean(BuildConfig.SEC_ON)) {
        CertificatePinner certificatePinner = new CertificatePinner.Builder()
          .add(hostname, sha)
          .build();

        OkHttpClient.Builder clientBuilder = OkHttpClientProvider.createClientBuilder();
        return clientBuilder.certificatePinner(certificatePinner).build();
      } else {
          OkHttpClient.Builder clientBuilder = OkHttpClientProvider.createClientBuilder();
          return clientBuilder.build();
      }
    }
}
