<<<<<<< HEAD
=======
import { waitUntil } from 'async-wait-until';
>>>>>>> e0cca34b2292912ef0238c8c149d8408d776467e
import App from './App.vue';
import './global.css';

$(async () => {
  await waitGlobalInitialized('Mvu');
<<<<<<< HEAD
=======
  await waitUntil(() => _.has(getVariables({ type: 'message' }), 'stat_data'));
>>>>>>> e0cca34b2292912ef0238c8c149d8408d776467e
  createApp(App).use(createPinia()).mount('#app');
});
