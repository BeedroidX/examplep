import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';

export const App = () => (
  <div className="bg-background min-h-screen text-foreground">
    <Navbar />
    <Hero />
  </div>
);

export default App;
