import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'

import Layout from './Layout.jsx'
import { TodoProvider } from './context/TodoContext.jsx'
import Shared from './Shared.jsx'
import Shared2 from './Shared2.jsx' 

createRoot(document.getElementById('root')).render(
  <TodoProvider>
   <Shared/>
   <Shared2/>
  </TodoProvider>
)
