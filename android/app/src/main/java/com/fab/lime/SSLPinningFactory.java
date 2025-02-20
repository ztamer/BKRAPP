package com.fab.lime;

import com.facebook.react.modules.network.OkHttpClientFactory;
import com.facebook.react.modules.network.OkHttpClientProvider;
import okhttp3.CertificatePinner;
import okhttp3.OkHttpClient;

public class SSLPinningFactory implements OkHttpClientFactory {
   private static final String hostname = BuildConfig.HOSTNAME;
   private static final String sha = BuildConfig.SHA;

   public OkHttpClient createNewNetworkModuleClient() {
      CertificatePinner certificatePinner = new CertificatePinner.Builder()
        .add(hostname, sha)
        .build();

      OkHttpClient.Builder clientBuilder = OkHttpClientProvider.createClientBuilder();
      return clientBuilder.certificatePinner(certificatePinner).build();
  }
}
