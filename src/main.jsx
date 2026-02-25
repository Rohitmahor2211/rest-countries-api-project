import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import "@mantine/core/styles.css";
import { BrowserRouter } from 'react-router-dom'
import Country_Context from './ContextApi/Country_Context.jsx'
import { MantineProvider } from '@mantine/core';
import './index.css'
import Region_context from './ContextApi/Region_context.jsx';

createRoot(document.getElementById('root')).render(
  <Region_context>
    <Country_Context>
      <BrowserRouter>
        <MantineProvider>
          <App />
        </MantineProvider>
      </BrowserRouter>
    </Country_Context>
  </Region_context>
)
