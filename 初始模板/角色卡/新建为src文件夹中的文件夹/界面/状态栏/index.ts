<<<<<<< HEAD
=======
import { waitUntil } from 'async-wait-until';
>>>>>>> d15c13b75048ffee032e7915e3bbab5f70489147
import App from './App.vue';
import './global.css';

$(async () => {
  await waitGlobalInitialized('Mvu');
<<<<<<< HEAD
=======
  await waitUntil(() => _.has(getVariables({ type: 'message' }), 'stat_data'));
>>>>>>> d15c13b75048ffee032e7915e3bbab5f70489147
  createApp(App).use(createPinia()).mount('#app');
});
