import { useState } from 'react';
import { useForm } from '@formspree/react';

export default function EmailForm() {
  const [state, handleSubmit] = useForm('xbjnoldn');
  const [formData, setFormData] = useState({ email: '' });
  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  if (state.succeeded) {
    return <p className='text-center text-gray-700'>Thanks for joining!</p>;
  }

  return (
    <div>
      <form
        onSubmit={handleSubmit}
        className='flex flex-col sm:flex-row items-center gap-2'
      >
        <input
          type='email'
          name='email'
          placeholder='Enter your email'
          value={formData.email}
          onChange={handleChange}
          className='w-full sm:w-96 px-4 py-2 border border-gray-200 rounded-full text-gray-700 focus:outline-none focus:ring-0 focus:border-navixgold focus:border-2'
          required
        />
        <button
          type='submit'
          disabled={state.submitting}
          className='px-4 py-2 rounded-full bg-white button bg-white text-black text-sm relative cursor-pointer hover:-translate-y-0.5 transition duration-200 inline-block text-center bg-gradient-to-r from-[#c2996c] to-[#a28292] text-white w-full sm:w-40 py-[11px] text-center'
        >
          Sign Up
        </button>
      </form>

      {state.errors && state.errors.length > 0 && (
        <div className='text-red-500'>
          <p>There were some errors with your submission:</p>
          <ul>
            {state.errors.map((error, index) => (
              <li key={index}>{error.message}</li>
            ))}
          </ul>
        </div>
      )}
      {message && (
        <p className='text-sm mt-2 text-center text-gray-700'>{message}</p>
      )}
    </div>
  );
}
