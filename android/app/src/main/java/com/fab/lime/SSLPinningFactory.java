package com.fab.lime;

import com.facebook.react.modules.network.OkHttpClientFactory;
import com.facebook.react.modules.network.OkHttpClientProvider;
import okhttp3.CertificatePinner;
import okhttp3.OkHttpClient;

public class SSLPinningFactory implements OkHttpClientFactory {
    private static final String hostname = Boolean.parseBoolean(BuildConfig.SEC_ON) ? BuildConfig.HOSTNAME : "";
    private static final String sha = Boolean.parseBoolean(BuildConfig.SEC_ON) ? BuildConfig.SHA : "";

    public OkHttpClient createNewNetworkModuleClient() {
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
