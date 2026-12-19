
import { createRoot } from 'react-dom/client'
import './App.css'
import AppRoutes from './routes/AppRoutes.jsx'
import {Provider} from 'react-redux'
import { store } from './app/store/store.jsx'
import {
  QueryClient,
  QueryClientProvider,
} from '@tanstack/react-query'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import { CartPersistence } from './features/cart/ui/components/CartPersistence.jsx'

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000,
      gcTime: 10 * 60 * 1000,
      refetchOnWindowFocus: false
    }
  }
})

createRoot(document.getElementById('root')).render(
  <QueryClientProvider client={queryClient}>
     <Provider store={store}>
     <CartPersistence/>
        <AppRoutes/>
        <ToastContainer
  position="bottom-right"
  autoClose={2000}
  theme="dark"
  toastStyle={{
    background: '#1B1715',
    color: '#FFFFFF',
    border: '1px solid #91A9BC',
    borderRadius: '12px',
    minHeight: '45px',
    padding: '8px 12px',
    fontSize: '13px'
  }}
/>
      </Provider> 
  </QueryClientProvider>
  
)
