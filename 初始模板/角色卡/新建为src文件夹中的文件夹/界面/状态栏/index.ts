<<<<<<< HEAD
=======
import { waitUntil } from 'async-wait-until';
>>>>>>> e597dbe117d70b26fa3e14543f67f06e28a2e0d2
import App from './App.vue';
import './global.css';

$(async () => {
  await waitGlobalInitialized('Mvu');
<<<<<<< HEAD
=======
  await waitUntil(() => _.has(getVariables({ type: 'message' }), 'stat_data'));
>>>>>>> e597dbe117d70b26fa3e14543f67f06e28a2e0d2
  createApp(App).use(createPinia()).mount('#app');
});
