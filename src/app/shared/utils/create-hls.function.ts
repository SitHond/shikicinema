import Hls from 'hls.js';

import { environment } from '@app-env/environment';

// hls.js грузит манифесты и сегменты своим XHR в обход HttpClient и интерсепторов,
// поэтому токен для нашего API нужно добавлять отдельно. Сторонним CDN он не отправляется.
export function createHls(): Hls {
    const { apiURIs, proxyToken } = environment.smarthard;

    return new Hls({
        enableWorker: true,
        lowLatencyMode: false,
        xhrSetup: (xhr, url) => {
            if (!proxyToken || !apiURIs.some((apiURI) => url.startsWith(`${apiURI}/`))) return;

            // hls.js открывает запрос сам только после xhrSetup, а заголовки можно ставить лишь после open()
            if (xhr.readyState === XMLHttpRequest.UNSENT) xhr.open('GET', url, true);
            xhr.setRequestHeader('X-Shikicinema-Token', proxyToken);
        },
    });
}
