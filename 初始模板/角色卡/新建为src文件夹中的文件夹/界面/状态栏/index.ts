<<<<<<< HEAD
=======
import { waitUntil } from 'async-wait-until';
>>>>>>> 1fc398d400a93cfc86730cdf39734003d3570947
import App from './App.vue';
import './global.css';

$(async () => {
  await waitGlobalInitialized('Mvu');
<<<<<<< HEAD
=======
  await waitUntil(() => _.has(getVariables({ type: 'message' }), 'stat_data'));
>>>>>>> 1fc398d400a93cfc86730cdf39734003d3570947
  createApp(App).use(createPinia()).mount('#app');
});
