<<<<<<< HEAD
=======
import { waitUntil } from 'async-wait-until';
>>>>>>> ff8b18154b005eb6d0376a11ef6c9c1cbcc6440b
import App from './App.vue';
import './global.css';

$(async () => {
  await waitGlobalInitialized('Mvu');
<<<<<<< HEAD
=======
  await waitUntil(() => _.has(getVariables({ type: 'message' }), 'stat_data'));
>>>>>>> ff8b18154b005eb6d0376a11ef6c9c1cbcc6440b
  createApp(App).use(createPinia()).mount('#app');
});
