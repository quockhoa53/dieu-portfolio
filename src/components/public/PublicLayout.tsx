import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';


export const PublicLayout: React.FC = () => {
  return (
    <div className="min-h-screen bg-brand-bg flex flex-col relative overflow-x-hidden">
      {/* Background glowing blobs */}
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] rounded-full bg-brand-violet/5 blur-[120px] pointer-events-none z-0" />
      <div className="absolute top-[30%] right-[-10%] w-[600px] h-[600px] rounded-full bg-brand-fuchsia/5 blur-[150px] pointer-events-none z-0" />
      <div className="absolute bottom-[-10%] left-[20%] w-[500px] h-[500px] rounded-full bg-brand-cyan/5 blur-[130px] pointer-events-none z-0" />

      <Navbar />
      
      <main className="flex-1 flex flex-col w-full relative z-10">
        <Outlet />
      </main>

      <Footer />
    </div>
  );
};
export default PublicLayout;
