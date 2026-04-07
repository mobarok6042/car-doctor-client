import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import router from './Routes/Routes.jsx'
import ReactDOM from 'react-dom/client'
import './index.css'
import AuthProviders from "../src/Providers/AuthProviders.jsx";

import {
  RouterProvider
} from "react-router-dom";

createRoot(document.getElementById('root')).render(
  <div className="max-w-7xl mx-auto">
    <StrictMode>
      <AuthProviders>
        <RouterProvider router={router} />
      </AuthProviders>
    </StrictMode>
  </div>,
)
