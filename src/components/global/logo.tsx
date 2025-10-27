'use client';
import logo from '../../assets/images/logos/navix-ai.svg';

export const Logo = () => {
  return (
    <a href='/' className='mr-4 px-2 py-1 w-32 sm:w-48 h-auto relative z-10'>
      <img src={logo.src} alt='NavixAI' />
    </a>
  );
};
