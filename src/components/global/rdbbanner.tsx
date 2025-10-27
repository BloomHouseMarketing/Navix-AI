import { useState, useEffect } from 'react';

export function Banner() {
  const [isBannerVisible, setIsBannerVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsBannerVisible(true);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  const handleBannerClose = () => {
    setIsBannerVisible(false);
  };

  return (
    <div className='w-full relative overflow-hidden z-[80]'>
      {isBannerVisible && (
        <div
          className={`
            fixed top-0 left-0 right-0 z-50
            bg-gradient-to-r from-[#a28292] to-[#c2996c]
            flex items-center justify-between
            px-4 sm:px-6 py-1.5 sm:py-1
            transform transition-transform duration-1000
            ${
              isBannerVisible
                ? 'translate-y-0'
                : '-translate-y-[69px] sm:-translate-y-[98px]'
            }
          `}
        >
          <p
            className={`
              text-white text-sm sm:text-base/6 font-light
              m-0
              ${window.innerWidth <= 450 ? 'my-3' : ''}
            `}
          >
            <a
              href='https://app.navix.ai/signup'
              target='_blank'
              rel='noopener noreferrer'
              className='block text-white no-underline hover:text-white/90'
            >
              A current NavixAI user has recommended our suite of AI tools to
              you. You can trial them for free &rarr;
            </a>
          </p>
          <button
            onClick={handleBannerClose}
            className='text-white text-lg font-light px-6 py-2 rounded-full hover:opacity-75 transition-opacity duration-300'
            aria-label='Close Banner'
          >
            &times;
          </button>
        </div>
      )}
    </div>
  );
}
