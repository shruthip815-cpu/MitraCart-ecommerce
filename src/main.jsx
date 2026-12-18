
import { createRoot } from 'react-dom/client'
import './App.css'
import AppRoutes from './routes/AppRoutes.jsx'
import {Provider} from 'react-redux'
import { store } from './app/store/store.jsx'
import {
  QueryClient,
  QueryClientProvider,
} from '@tanstack/react-query'
import { CartPersistence } from './features/cart/ui/components/CartPersistence.jsx'

const queryClient=new QueryClient()

createRoot(document.getElementById('root')).render(
  <QueryClientProvider client={queryClient}>
     <Provider store={store}>
     <CartPersistence/>
        <AppRoutes/>
      </Provider> 
  </QueryClientProvider>
  
)
