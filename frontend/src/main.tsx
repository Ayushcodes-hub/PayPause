import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import AuthGate from './AuthGate'
import { supabase } from './lib/supabase'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AuthGate>
      {(user) => (
        <App
          userEmail={user.email || 'Account'}
          onSignOut={async () => {
            const { error } = await supabase.auth.signOut()
            if (error) throw error
          }}
        />
      )}
    </AuthGate>
  </StrictMode>,
)
