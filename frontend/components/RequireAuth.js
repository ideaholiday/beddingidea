import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import { getToken, getUser } from '../lib/auth';

function readCookie(name) {
  if (typeof document === 'undefined') return null;
  const m = document.cookie.match(new RegExp('(?:^|; )' + name.replace(/([.$?*|{}()\[\]\\\/\+^])/g, '\\$1') + '=([^;]*)'));
  return m ? decodeURIComponent(m[1]) : null;
}

export default function RequireAuth({ roles, children }) {
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  
  useEffect(() => {
    // Check for auth cookie (ih_token) and user data
    const token = readCookie('ih_token') || getToken();
    const user = getUser();
    
    if (!token || !user) {
      router.replace('/login');
      return;
    }
    
    if (roles && roles.length > 0 && !roles.includes(user.role)) {
      router.replace('/');
      return;
    }
    
    setIsAuthenticated(true);
  }, [router, roles]);
  
  if (!isAuthenticated) {
    return null; // or a loading spinner
  }
  
  return children;
}


