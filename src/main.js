import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import axios from 'axios'

// Bootstrap CSS + JS
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
import 'bootstrap-icons/font/bootstrap-icons.css'

axios.get('http://localhost/final_68712793/api_php/employees.php')

const app = createApp(App)
app.use(router)
app.mount('#app')