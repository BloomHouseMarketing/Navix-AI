import { useForm, ValidationError } from '@formspree/react';
import { useState } from 'react';
import { Button } from './button';
import { Logo } from './logo';
import EmailForm from './EmailForm';

export function Footer() {
  const [state, handleSubmit] = useForm('xbjnoldn');
  const [message, setMessage] = useState('');

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault(); // Prevent page reload on submit

    const result = await handleSubmit(e); // This handles the formspree submission

    if (state.succeeded) {
      setMessage('Thanks for joining!');
    } else if (state.errors && Object.keys(state.errors).length > 0) {
      setMessage('Oops! Something went wrong, please try again.');
    }
  };

  return (
    <div className='border-t border-neutral-100 px-8 py-20 bg-white w-full relative overflow-hidden'>
      <div className='max-w-7xl mx-auto text-sm text-neutral-500 flex flex-col lg:flex-row gap-y-12 justify-between md:px-8'>
        <div>
          <div className='sm:flex mb-4'>
            <Logo />
          </div>

          <div className='space-y-2 mt-2'>
            <div className='hidden sm:block ml-2'>&copy; 2024 Navix Health</div>
            <div className='hidden sm:block ml-2 text-xs'>
              <div className='flex space-x-2'>
                <a href='/terms-of-use' className=''>
                  Terms of Use
                </a>
                <a href='/privacy-policy' className=''>
                  Privacy Policy
                </a>
              </div>
            </div>
          </div>
        </div>
        <div className='space-y-8 sm:space-y-4'>
          <p className='text-gray-700 text-center sm:text-left text-2xl'>
            Get latest product updates & industry insights
          </p>
          <EmailForm />
          <div className='space-y-2'>
            <div className='block sm:hidden flex justify-center'>
              &copy; 2024 Navix Health
            </div>
            <div className='block sm:hidden text-xs flex justify-center'>
              <div className='flex space-x-2'>
                <a href='/terms-of-use' className=''>
                  Terms of Use
                </a>
                <a href='/privacy-policy' className=''>
                  Privacy Policy
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
