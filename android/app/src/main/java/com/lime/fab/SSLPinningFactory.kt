package com.lime.fab

import android.util.Log
import com.facebook.react.modules.network.OkHttpClientFactory
import com.facebook.react.modules.network.OkHttpClientProvider
import okhttp3.CertificatePinner
import okhttp3.OkHttpClient

/* extract sha 256:
echo | openssl s_client -connect cgw.uat.lime.com.eg:443 -servername cgw.uat.lime.com.eg 2>/dev/null | openssl x509 -pubkey -noout | openssl pkey -pubin -outform DER | openssl dgst -sha256 -binary | base64

NOTE: If Adjust SDK encounters SSL/TLS connection issues, Adjust traffic may need to bypass SSL pinning.
The Adjust SDK uses domains like app.adjust.com, app.adjust.world, and others for tracking.
If attribution or event tracking fails due to SSL pinning, consider adding an exception
for Adjust domains in the certificate pinner configuration or using a separate OkHttpClient
for Adjust SDK communication.
*/
class SSLPinningFactory : OkHttpClientFactory {
    override fun createNewNetworkModuleClient(): OkHttpClient {
        val secOn = BuildConfig.SEC_ON.toBoolean()
        val clientBuilder: OkHttpClient.Builder = OkHttpClientProvider.createClientBuilder()

        if (secOn && isValidHost(hostname) && isValidPin(sha)) {
            val certificatePinner: CertificatePinner = CertificatePinner.Builder()
                .add(hostname, sha)
                .build()
            Log.i("SSLPinning", "Enabled SSL pinning for host=$hostname")
            return clientBuilder.certificatePinner(certificatePinner).build()
        } else {
            if (secOn) {
                Log.w(
                    "SSLPinning",
                    "SEC_ON=true but HOSTNAME/SHA invalid. host='$hostname', sha='$sha'. Falling back to default client."
                )
            } else {
                Log.i("SSLPinning", "SEC_ON=false, skipping SSL pinning.")
            }
            return clientBuilder.build()
        }
    }

    companion object {
        private val hostname = (if (BuildConfig.SEC_ON.toBoolean()) BuildConfig.HOSTNAME else "").trim()
        private val sha = (if (BuildConfig.SEC_ON.toBoolean()) BuildConfig.SHA else "").trim()

        // Host must be a bare domain like example.com or a single wildcard like *.example.com
        private fun isValidHost(h: String): Boolean {
            if (h.isEmpty()) return false
            if (h.startsWith("http://") || h.startsWith("https://")) return false // no scheme
            val allowedWildcard = h.startsWith("*.") && h.indexOf("*", 1) == -1
            val plain = !h.contains("*")
            val hasDot = h.contains(".")
            return (allowedWildcard || plain) && hasDot
        }

        // Pin must be "sha256/<base64>" or "sha1/<base64>"
        private fun isValidPin(p: String): Boolean {
            if (p.isEmpty()) return false
            return Regex("^(sha256|sha1)/[A-Za-z0-9+/=]+$").matches(p)
        }
    }
}
