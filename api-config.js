(function initApiConfig() {
    // API host: the Cloudflare Worker "sam-api" on its api.topphi.com custom domain.
    // API 主机：部署在 api.topphi.com 自定义域名上的 Cloudflare Worker "sam-api"。
    const base = 'https://api.topphi.com';
    window.SAM_API_CONFIG = Object.freeze({
        base,
        apiBase: `${base}/api`,
        chatUrl: `${base}/chat`,
        pingUrl: `${base}/ping`
    });
})();
