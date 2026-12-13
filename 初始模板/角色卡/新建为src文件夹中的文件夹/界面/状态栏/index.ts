<<<<<<< HEAD
=======
import { waitUntil } from 'async-wait-until';
>>>>>>> 874e8644f43c17b3cace24e9ffb112cbc58da4ba
import App from './App.vue';
import './global.css';

$(async () => {
  await waitGlobalInitialized('Mvu');
<<<<<<< HEAD
=======
  await waitUntil(() => _.has(getVariables({ type: 'message' }), 'stat_data'));
>>>>>>> 874e8644f43c17b3cace24e9ffb112cbc58da4ba
  createApp(App).use(createPinia()).mount('#app');
});
