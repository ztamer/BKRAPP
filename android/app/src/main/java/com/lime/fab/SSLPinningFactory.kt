package com.lime.fab

import com.facebook.react.modules.network.OkHttpClientFactory
import com.facebook.react.modules.network.OkHttpClientProvider
import okhttp3.CertificatePinner
import okhttp3.OkHttpClient

/* extract sha 256:
echo | openssl s_client -connect cgw.uat.lime.com.eg:443 -servername cgw.uat.lime.com.eg 2>/dev/null | openssl x509 -pubkey -noout | openssl pkey -pubin -outform DER | openssl dgst -sha256 -binary | base64
*/
class SSLPinningFactory : OkHttpClientFactory {
    override fun createNewNetworkModuleClient(): OkHttpClient {
        // Log.d("SSLPinning", "HOSTNAME: " + hostname);
        // Log.d("SSLPinning", "SHA: " + sha);
        // Log.d("SSLPinning", "ssssss: " + BuildConfig.SEC_ON);
        if (BuildConfig.SEC_ON.toBoolean()) {
            val certificatePinner: CertificatePinner = CertificatePinner.Builder()
                .add(hostname, sha)
                .build()

            val clientBuilder: OkHttpClient.Builder = OkHttpClientProvider.createClientBuilder()
            return clientBuilder.certificatePinner(certificatePinner).build()
        } else {
            val clientBuilder: OkHttpClient.Builder = OkHttpClientProvider.createClientBuilder()
            return clientBuilder.build()
        }
    }

    companion object {
        private val hostname = if (BuildConfig.SEC_ON.toBoolean()) BuildConfig.HOSTNAME else ""
        private val sha = if (BuildConfig.SEC_ON.toBoolean()) BuildConfig.SHA else ""
    }
}
