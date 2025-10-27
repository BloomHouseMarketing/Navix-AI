'use client';
import React, { useRef, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { cn } from '../../lib/utils';
import Balancer from 'react-wrap-balancer';
import { Button } from './button';
import navixScreenshot from '../../assets/images/screenshots/navix-screenshot.png';
import { Modal } from './Modal';

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const parentRef = useRef<HTMLDivElement>(null);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState('');
  const [submissionStatus, setSubmissionStatus] = useState<
    'idle' | 'success' | 'error'
  >('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleConversionClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();

    if (typeof window !== 'undefined' && window.gtag) {
      window.gtag('event', 'conversion', {
        send_to: 'AW-11105204551/UY64CLDXjesYEMfyr68p',
      });
    }

    setTimeout(() => {
      window.location.href = 'https://app.navix.ai/signup';
    }, 100);
  };

  const handleRecommendClick = () => {
    setIsModalOpen(true);
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const phoneRegex = /^\d{10}$/;
    if (!phoneRegex.test(phoneNumber)) {
      setErrorMessage('Please enter a valid 10-digit phone number.');
      setSubmissionStatus('error');
      return;
    }

    try {
      const response = await fetch(
        'https://vanguard-express-server-75d0ccc1a700.herokuapp.com/api/recommend',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ phoneNumber }),
        }
      );

      if (response.ok) {
        setSubmissionStatus('success');
        setPhoneNumber('');
      } else {
        const data = await response.json();
        setErrorMessage(data.message || 'An error occurred. Please try again.');
        setSubmissionStatus('error');
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      setErrorMessage('An error occurred. Please try again.');
      setSubmissionStatus('error');
    }
  };

  const handleModalClose = () => {
    setIsModalOpen(false);
    setSubmissionStatus('idle');
    setErrorMessage('');
    setPhoneNumber('');
  };

  return (
    <div
      ref={parentRef}
      className='relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-4 py-20 md:px-8 md:py-40 bg-neutral-50'
    >
      <BackgroundGrids />
      <CollisionMechanism
        beamOptions={{
          initialX: -400,
          translateX: 600,
          duration: 7,
          repeatDelay: 3,
        }}
        containerRef={containerRef}
        parentRef={parentRef}
      />
      <CollisionMechanism
        beamOptions={{
          initialX: -200,
          translateX: 800,
          duration: 4,
          repeatDelay: 3,
        }}
        containerRef={containerRef}
        parentRef={parentRef}
      />
      <CollisionMechanism
        beamOptions={{
          initialX: 200,
          translateX: 1200,
          duration: 5,
          repeatDelay: 3,
        }}
        containerRef={containerRef}
        parentRef={parentRef}
      />
      <CollisionMechanism
        containerRef={containerRef}
        parentRef={parentRef}
        beamOptions={{
          initialX: 400,
          translateX: 1400,
          duration: 6,
          repeatDelay: 3,
        }}
      />

      <div className='text-balance relative z-20 mx-auto mb-4 mt-4 max-w-4xl text-center text-3xl font-semibold tracking-tight text-navixdarkblue md:text-6xl'>
        <Balancer>
          <motion.h1>
            {'AI Tools to Complete Your Progress Notes in Seconds, Not Hours'
              .split(' ')
              .map((word, index) => (
                <motion.span
                  initial={{
                    filter: 'blur(10px)',
                    opacity: 0,
                    y: 10,
                  }}
                  animate={{
                    filter: 'blur(0px)',
                    opacity: 1,
                    y: 0,
                  }}
                  transition={{
                    duration: 0.4,
                    delay: index * 0.05,
                  }}
                  className='inline-block'
                  key={index}
                >
                  {word}&nbsp;
                </motion.span>
              ))}
          </motion.h1>
        </Balancer>
      </div>
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2, delay: 0.5 }}
        className='relative z-20 mx-auto mt-4 max-w-lg px-4 text-center text-base/6 text-gray-600'
      >
        Our{' '}
        <span className='bg-gradient-to-r from-[#a28292] to-[#c2996c] inline-block text-transparent bg-clip-text'>
          industry-leading AI Tools
        </span>{' '}
        are specifically designed for behavioral health clinicians to
        drastically reduce your documentation time.
      </motion.p>
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2, delay: 0.7 }}
        className='mb-2 mt-8 flex w-full flex-col items-center justify-center gap-4 px-8 sm:flex-row md:mb-2'
      >
        <Button
          href='https://app.navix.ai/signup'
          variant='primary'
          className='w-full sm:w-40 text-center'
          onClick={handleConversionClick}
        >
          Get Started
        </Button>

        <Button
          href='https://app.navix.ai/login'
          variant='primary'
          className='w-full sm:w-40'
        >
          Log in
        </Button>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2, delay: 0.7 }}
        className='mb-10 mt-2 flex w-full flex-col items-center justify-center gap-4 px-8 sm:flex-row md:mb-20'
      >
        <Button
          onClick={handleRecommendClick}
          variant='gradient'
          className='w-full sm:w-80'
        >
          Recommend NavixAI to a Colleague
        </Button>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.9, ease: 'easeOut' }}
        ref={containerRef}
        className='relative mx-auto max-w-7xl rounded-[32px] border border-neutral-200/50 bg-neutral-100 p-2 backdrop-blur-lg md:p-4'
      >
        <div className='rounded-[24px] border border-neutral-200 bg-white p-2'>
          <img
            src={navixScreenshot.src}
            alt='NavixAI Screenshot'
            width={1920}
            height={1080}
            className='rounded-[20px]'
          />
        </div>
      </motion.div>

      <Modal isOpen={isModalOpen} onClose={handleModalClose}>
        <h2 className='text-xl font-semibold mb-4 text-navixdarkblue text-center'>
          Recommend NavixAI to a Colleague
        </h2>
        <form onSubmit={handleFormSubmit} className='flex flex-col space-y-4'>
          <label htmlFor='phoneNumber' className='sr-only'>
            Colleague's Phone Number
          </label>
          <input
            type='text'
            id='phoneNumber'
            name='phoneNumber'
            placeholder='Enter your colleague’s phone number'
            value={phoneNumber}
            onChange={(e) => setPhoneNumber(e.target.value)}
            className='px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-0 focus:border-navixgold focus:border-2'
            required
          />
          <button
            type='submit'
            className='w-full px-4 py-2 rounded-full bg-white button bg-white text-black text-sm relative cursor-pointer hover:-translate-y-0.5 transition duration-200 inline-block text-center shadow-[0_0_24px_rgba(34,_42,_53,_0.06),_0_1px_1px_rgba(0,_0,_0,_0.05),_0_0_0_1px_rgba(34,_42,_53,_0.04),_0_0_4px_rgba(34,_42,_53,_0.08),_0_16px_68px_rgba(47,_48,_55,_0.05),_0_1px_0_rgba(255,_255,_255,_0.1)_inset]'
          >
            Submit
          </button>
          {submissionStatus === 'success' && (
            <p className='text-gray-600 text-center text-pretty'>
              Thank you! We've sent a recommendation to your colleague.
            </p>
          )}
          {submissionStatus === 'error' && (
            <p className='text-red-600 text-center'>
              {errorMessage ||
                'An error occurred. Please try again or contact us.'}
            </p>
          )}
        </form>
      </Modal>
    </div>
  );
}

const BackgroundGrids = () => {
  return (
    <div className='pointer-events-none absolute inset-0 z-0 grid h-full w-full -rotate-45 transform select-none grid-cols-2 gap-10 md:grid-cols-4'>
      <div className='relative h-full w-full'>
        <GridLineVertical className='left-0' />
        <GridLineVertical className='left-auto right-0' />
      </div>
      <div className='relative h-full w-full'>
        <GridLineVertical className='left-0' />
        <GridLineVertical className='left-auto right-0' />
      </div>
      <div className='relative h-full w-full bg-gradient-to-b from-transparent via-neutral-100 to-transparent'>
        <GridLineVertical className='left-0' />
        <GridLineVertical className='left-auto right-0' />
      </div>
      <div className='relative h-full w-full'>
        <GridLineVertical className='left-0' />
        <GridLineVertical className='left-auto right-0' />
      </div>
    </div>
  );
};

const CollisionMechanism = React.forwardRef<
  HTMLDivElement,
  {
    containerRef: React.RefObject<HTMLDivElement>;
    parentRef: React.RefObject<HTMLDivElement>;
    beamOptions?: {
      initialX?: number;
      translateX?: number;
      initialY?: number;
      translateY?: number;
      rotate?: number;
      className?: string;
      duration?: number;
      delay?: number;
      repeatDelay?: number;
    };
  }
>(({ parentRef, containerRef, beamOptions = {} }, ref) => {
  const beamRef = useRef<HTMLDivElement>(null);
  const [collision, setCollision] = useState<{
    detected: boolean;
    coordinates: { x: number; y: number } | null;
  }>({
    detected: false,
    coordinates: null,
  });
  const [beamKey, setBeamKey] = useState(0);
  const [cycleCollisionDetected, setCycleCollisionDetected] = useState(false);

  useEffect(() => {
    const checkCollision = () => {
      if (
        beamRef.current &&
        containerRef.current &&
        parentRef.current &&
        !cycleCollisionDetected
      ) {
        const beamRect = beamRef.current.getBoundingClientRect();
        const containerRect = containerRef.current.getBoundingClientRect();
        const parentRect = parentRef.current.getBoundingClientRect();

        if (beamRect.bottom >= containerRect.top) {
          const relativeX =
            beamRect.left - parentRect.left + beamRect.width / 2;
          const relativeY = beamRect.bottom - parentRect.top;

          setCollision({
            detected: true,
            coordinates: {
              x: relativeX,
              y: relativeY,
            },
          });
          setCycleCollisionDetected(true);
          if (beamRef.current) {
            beamRef.current.style.opacity = '0';
          }
        }
      }
    };

    const animationInterval = setInterval(checkCollision, 50);

    return () => clearInterval(animationInterval);
  }, [cycleCollisionDetected, containerRef]);

  useEffect(() => {
    if (collision.detected && collision.coordinates) {
      setTimeout(() => {
        setCollision({ detected: false, coordinates: null });
        setCycleCollisionDetected(false);
        // Set beam opacity to 0
        if (beamRef.current) {
          beamRef.current.style.opacity = '1';
        }
      }, 2000);

      // Reset the beam animation after a delay
      setTimeout(() => {
        setBeamKey((prevKey) => prevKey + 1);
      }, 2000);
    }
  }, [collision]);

  return (
    <>
      <motion.div
        key={beamKey}
        ref={beamRef}
        animate='animate'
        initial={{
          translateY: beamOptions.initialY || '-200px',
          translateX: beamOptions.initialX || '0px',
          rotate: beamOptions.rotate || -45,
        }}
        variants={{
          animate: {
            translateY: beamOptions.translateY || '800px',
            translateX: beamOptions.translateX || '700px',
            rotate: beamOptions.rotate || -45,
          },
        }}
        transition={{
          duration: beamOptions.duration || 8,
          repeat: Infinity,
          repeatType: 'loop',
          ease: 'linear',
          delay: beamOptions.delay || 0,
          repeatDelay: beamOptions.repeatDelay || 0,
        }}
        className={cn(
          'absolute left-96 top-20 m-auto h-14 w-px rounded-full bg-gradient-to-t from-[#c2996c] via-[#a28292] to-transparent',
          beamOptions.className
        )}
      />
      <AnimatePresence>
        {collision.detected && collision.coordinates && (
          <Explosion
            key={`${collision.coordinates.x}-${collision.coordinates.y}`}
            className=''
            style={{
              left: `${collision.coordinates.x + 20}px`,
              top: `${collision.coordinates.y}px`,
              transform: 'translate(-50%, -50%)',
            }}
          />
        )}
      </AnimatePresence>
    </>
  );
});

CollisionMechanism.displayName = 'CollisionMechanism';

const Explosion = ({ ...props }: React.HTMLProps<HTMLDivElement>) => {
  const spans = Array.from({ length: 20 }, (_, index) => ({
    id: index,
    initialX: 0,
    initialY: 0,
    directionX: Math.floor(Math.random() * 80 - 40),
    directionY: Math.floor(Math.random() * -50 - 10),
  }));

  return (
    <div {...props} className={cn('absolute z-50 h-2 w-2', props.className)}>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 1, 0] }}
        exit={{ opacity: 0 }}
        transition={{ duration: 1, ease: 'easeOut' }}
        className='absolute -inset-x-10 top-0 m-auto h-[4px] w-10 rounded-full bg-gradient-to-r from-transparent via-[#c2996c] to-transparent blur-sm'
      ></motion.div>
      {spans.map((span) => (
        <motion.span
          key={span.id}
          initial={{ x: span.initialX, y: span.initialY, opacity: 1 }}
          animate={{
            x: span.directionX,
            y: span.directionY,
            opacity: 0,
          }}
          transition={{ duration: Math.random() * 1.5 + 0.5, ease: 'easeOut' }}
          className='absolute h-1 w-1 rounded-full bg-gradient-to-b from-[#c2996c] to-[#a28292]'
        />
      ))}
    </div>
  );
};

const GridLineVertical = ({
  className,
  offset,
}: {
  className?: string;
  offset?: string;
}) => {
  return (
    <div
      style={
        {
          '--background': '#ffffff',
          '--color': 'rgba(0, 0, 0, 0.2)',
          '--height': '5px',
          '--width': '1px',
          '--fade-stop': '90%',
          '--offset': offset || '150px', //-100px if you want to keep the line inside
          '--color-dark': 'rgba(255, 255, 255, 0.3)',
          maskComposite: 'exclude',
        } as React.CSSProperties
      }
      className={cn(
        'absolute top-[calc(var(--offset)/2*-1)] h-[calc(100%+var(--offset))] w-[var(--width)]',
        'bg-[linear-gradient(to_bottom,var(--color),var(--color)_50%,transparent_0,transparent)]',
        '[background-size:var(--width)_var(--height)]',
        '[mask:linear-gradient(to_top,var(--background)_var(--fade-stop),transparent),_linear-gradient(to_bottom,var(--background)_var(--fade-stop),transparent),_linear-gradient(black,black)]',
        '[mask-composite:exclude]',
        'z-30',
        className
      )}
    ></div>
  );
};
