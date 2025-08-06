import ReactDOM from 'react-dom/client'
import App from './App'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { NotificationProvider } from './hooks/NotificationContext'
import { UserProvider } from './hooks/UserContext'
import { BrowserRouter } from 'react-router-dom'

const queryClient = new QueryClient()

ReactDOM.createRoot(document.getElementById('root')).render(
    <QueryClientProvider client={queryClient}>
      <NotificationProvider>
        <UserProvider> 
          <BrowserRouter>
            <App />
          </BrowserRouter>
        </UserProvider>
      </NotificationProvider>
    </QueryClientProvider>
)