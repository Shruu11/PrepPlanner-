import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import "./style.scss"

import { RouterProvider } from "react-router-dom"
// import { router } from "./routes/router"
// import { router } from "./router"   // your router file
import { AuthProvider } from "./features/auth/services/auth.context"

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>   {/* ✅ wrap context */}
      <RouterProvider router={router} />  {/* ✅ use router */}
    </AuthProvider>
  </StrictMode>,
)