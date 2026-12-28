<<<<<<< HEAD
=======
import { waitUntil } from 'async-wait-until';
>>>>>>> 135863a89f267e140fb7ab2d416c3c0bb8efa12d
import App from './App.vue';
import './global.css';

$(async () => {
  await waitGlobalInitialized('Mvu');
<<<<<<< HEAD
=======
  await waitUntil(() => _.has(getVariables({ type: 'message' }), 'stat_data'));
>>>>>>> 135863a89f267e140fb7ab2d416c3c0bb8efa12d
  createApp(App).use(createPinia()).mount('#app');
});
