import DefaultTheme from 'vitepress/theme';
import GameDataExplorer from './GameDataExplorer.vue';
import './custom.css';

export default {
  extends: DefaultTheme,
  enhanceApp({ app }: { app: { component: (name: string, component: unknown) => void } }) {
    app.component('GameDataExplorer', GameDataExplorer);
  }
};

