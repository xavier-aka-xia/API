import { nextTick, watch } from 'vue';
import { useRoute } from 'vitepress';
import DefaultTheme from 'vitepress/theme';
import mediumZoom from 'medium-zoom';
import ResponsiveImg from './ResponsiveImg.vue';
import './global.css';
import './medium-zoom.css';

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('ResponsiveImg', ResponsiveImg);
  },
  setup() {
    const route = useRoute();
    watch(
      () => route.path,
      () => nextTick(() => {
        // 只在浏览器环境中执行，避免SSR访问window报错
        if (typeof window !== 'undefined') {
          mediumZoom('.vp-doc img', { 
            background: 'var(--vp-c-bg)' 
          })
        }
      }),
      { immediate: true }
    )
  }
};


  