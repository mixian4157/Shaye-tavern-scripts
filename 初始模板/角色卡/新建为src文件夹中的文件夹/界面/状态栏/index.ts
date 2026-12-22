<<<<<<< HEAD
=======
import { waitUntil } from 'async-wait-until';
>>>>>>> 92a4eeb8c92456f26ed4e78221ed528d5501dd61
import App from './App.vue';
import './global.css';

$(async () => {
  await waitGlobalInitialized('Mvu');
<<<<<<< HEAD
=======
  await waitUntil(() => _.has(getVariables({ type: 'message' }), 'stat_data'));
>>>>>>> 92a4eeb8c92456f26ed4e78221ed528d5501dd61
  createApp(App).use(createPinia()).mount('#app');
});
