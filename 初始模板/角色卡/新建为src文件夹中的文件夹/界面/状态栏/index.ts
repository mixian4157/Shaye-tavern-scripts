<<<<<<< HEAD
=======
import { waitUntil } from 'async-wait-until';
>>>>>>> 544308b25e237580023b0a95e4421e500023d304
import App from './App.vue';
import './global.css';

$(async () => {
  await waitGlobalInitialized('Mvu');
<<<<<<< HEAD
=======
  await waitUntil(() => _.has(getVariables({ type: 'message' }), 'stat_data'));
>>>>>>> 544308b25e237580023b0a95e4421e500023d304
  createApp(App).use(createPinia()).mount('#app');
});
