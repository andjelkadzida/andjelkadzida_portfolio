/**
 * Loads Google Tag Manager on demand. Nothing is requested from Google until
 * `enable` is called, which only happens after the visitor accepts.
 */
export class Analytics {
  #window;
  #config;
  #loaded = false;

  constructor({ window, config }) {
    this.#window = window;
    this.#config = config;
  }

  enable() {
    if (this.#window.location.hostname !== this.#config.host) return;
    this.#window[this.#disableFlag] = false;
    if (this.#loaded) {
      this.#gtag('consent', 'update', { analytics_storage: 'granted' });
      return;
    }
    this.#loaded = true;
    this.#gtag('consent', 'default', {
      analytics_storage: 'granted',
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
    });
    this.#gtag('js', new Date());
    const { document } = this.#window;
    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtm.js?id=${this.#config.containerId}`;
    document.head.append(script);
  }

  /** Stops an already loaded tag from sending more, and removes its cookies. */
  disable() {
    this.#window[this.#disableFlag] = true;
    if (this.#loaded) this.#gtag('consent', 'update', { analytics_storage: 'denied' });
    this.#deleteCookies();
  }

  get #disableFlag() {
    return `ga-disable-${this.#config.measurementId}`;
  }

  // Google's tag expects the `arguments` object itself, not an array.
  #gtag() {
    this.#window.dataLayer = this.#window.dataLayer ?? [];
    this.#window.dataLayer.push(arguments);
  }

  #deleteCookies() {
    const { document, location } = this.#window;
    const names = document.cookie.split(';').map((entry) => entry.split('=')[0].trim());
    for (const name of names.filter((entry) => /^_ga(_|$)/.test(entry))) {
      document.cookie = `${name}=; Max-Age=0; path=/`;
      document.cookie = `${name}=; Max-Age=0; path=/; domain=${location.hostname}`;
    }
  }
}
