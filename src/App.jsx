import React, { useState, useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Routes, Route } from 'react-router-dom'
import Navbar from './Component/Navbar/Navbar'
import Home from './pages/Home/Home.jsx'
import About from './pages/About/About.jsx'
import Todo from './pages/Todo/Todo.jsx'
import Contact from './pages/Contact/Contact.jsx'
import SignIn from './pages/SignIn/SignIn.jsx'
import SignUP from './pages/SignUp/SignUp.jsx'
import { supabase } from './lib/supabase'


    function App() {
  // `undefined` means "auth not checked yet"; `null` means checked and not authenticated
  const [user, setUser] = useState(undefined);

  useEffect(() => {
    let mounted = true;

    const init = async () => {
      const { data } = await supabase.auth.getSession();
      if (!mounted) return;
      setUser(data?.session?.user ?? null);
    };

    init();

    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => {
      mounted = false;
      data?.subscription?.unsubscribe?.();
    };
  }, []);

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    setUser(null);
  };

  return (
    <div className="App">
      <Navbar user={user} onSignOut={handleSignOut} />
      
      <main className="main-content">
        <div className="container">
          <h1 className="page-title">
            {user === undefined ? 'Loading...' : (user ? `Welcome back, ${user.email || user?.user_metadata?.name || ''}` : 'Welcome to TaskFlow')}
          </h1>
          <p className="page-subtitle">
            {user === undefined ? 'Checking authentication status...' : (user ? 'Manage your tasks efficiently with our todo app' : 'Sign in to start managing your tasks')}
          </p>
        </div>
      </main>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/about' element={<About />} />
        <Route path='/todo' element={<Todo user={user} />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/signin' element={<SignIn />} />
        <Route path='/signup' element={<SignUP />} />
      </Routes>
    </div>
  );
}
     
export default App
