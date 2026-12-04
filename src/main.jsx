import { createRoot } from 'react-dom/client'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap-icons/font/bootstrap-icons.css'
import '@fontsource/playfair-display/500.css'
import '@fontsource/playfair-display/600.css'
import '@fontsource/playfair-display/500-italic.css'
import '@fontsource-variable/manrope'
import './styles.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(<App />)
