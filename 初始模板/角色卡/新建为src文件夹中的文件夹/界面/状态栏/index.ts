<<<<<<< HEAD
=======
import { waitUntil } from 'async-wait-until';
>>>>>>> a988a062b7e9a93a77c722da94943cbf298b438b
import App from './App.vue';
import './global.css';

$(async () => {
  await waitGlobalInitialized('Mvu');
<<<<<<< HEAD
=======
  await waitUntil(() => _.has(getVariables({ type: 'message' }), 'stat_data'));
>>>>>>> a988a062b7e9a93a77c722da94943cbf298b438b
  createApp(App).use(createPinia()).mount('#app');
});
