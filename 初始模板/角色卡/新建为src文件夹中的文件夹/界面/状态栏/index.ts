<<<<<<< HEAD
=======
import { waitUntil } from 'async-wait-until';
>>>>>>> dad016e2cc207bf2c1b828b30b83f1a7d13469fb
import App from './App.vue';
import './global.css';

$(async () => {
  await waitGlobalInitialized('Mvu');
<<<<<<< HEAD
=======
  await waitUntil(() => _.has(getVariables({ type: 'message' }), 'stat_data'));
>>>>>>> dad016e2cc207bf2c1b828b30b83f1a7d13469fb
  createApp(App).use(createPinia()).mount('#app');
});
