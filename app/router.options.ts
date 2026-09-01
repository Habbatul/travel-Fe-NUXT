import type { RouterConfig } from 'nuxt/schema';

const config: RouterConfig = {
  scrollBehavior(to, from, savedPosition) {
    const nuxtApp = useNuxtApp();

    if (savedPosition) {
      return savedPosition;
    }

    if (to.hash && to.path === from.path) {
      const el = document.querySelector(to.hash);
      if (el) {
        return {
          el: to.hash,
          top: 80,
          behavior: 'smooth',
        };
      }
    }

    return new Promise((resolve) => {
      nuxtApp.hook('page:finish', () => {
        if (to.hash) {
          const el = document.querySelector(to.hash);
          if (el) {
            return resolve({
              el: to.hash,
              top: 80,
              behavior: 'smooth',
            });
          }
        }

        window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
        resolve({ top: 0, left: 0, behavior: 'instant' });
      });
    });
  },
};

export default config;