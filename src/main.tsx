import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider } from 'react-router-dom'
import Startup from '@/Startup'
import router from '@/router'
import './index.scss'
import 'virtual:uno.css'
import './utils/rem';
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Startup>
      <RouterProvider router={router} />
    </Startup>
  </StrictMode>
)
