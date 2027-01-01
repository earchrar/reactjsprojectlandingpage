import { createRoot } from 'react-dom/client'
import App from './App.jsx'

// Bootstrap CSS and JS
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.js'

// Fontawesome
import './lib/fontawesome.js'

// redux
import {Provider} from 'react-redux'
import store from './store/store.js';

// Main Css
import './assets/css/style.css'

createRoot(document.getElementById('root')).render(
  <div>
      <Provider store={store}>
          <App />
      </Provider>
  </div>,
)
