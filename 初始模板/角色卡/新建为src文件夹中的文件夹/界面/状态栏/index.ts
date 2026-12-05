<<<<<<< HEAD
=======
import { waitUntil } from 'async-wait-until';
>>>>>>> 1b7b314c0c8f51c5bc72d52b2e50e584f5af1588
import App from './App.vue';
import './global.css';

$(async () => {
  await waitGlobalInitialized('Mvu');
<<<<<<< HEAD
=======
  await waitUntil(() => _.has(getVariables({ type: 'message' }), 'stat_data'));
>>>>>>> 1b7b314c0c8f51c5bc72d52b2e50e584f5af1588
  createApp(App).use(createPinia()).mount('#app');
});
