'use client';
import React, { useRef, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  IconBrandAppstore,
  IconBrandLinkedin,
  IconBrandMeta,
  IconBrandGooglePlay,
} from '@tabler/icons-react';
import { cn } from '../../lib/utils';
import { Button } from './button';

export function Contact() {
  const parentRef = useRef<HTMLDivElement>(null);
  const contactFormRef = useRef<HTMLDivElement>(null);
  const [parentHeight, setParentHeight] = useState<number>(800);
  const handleSubmit = (
    e: React.FormEvent<HTMLFormElement> | React.MouseEvent<HTMLButtonElement>
  ) => {
    e.preventDefault();
    const target = e.target as HTMLFormElement;
    console.log(target);
  };

  useEffect(() => {
    const updateHeight = () => {
      if (parentRef.current) {
        setParentHeight(parentRef.current.offsetHeight);
      }
    };

    updateHeight();
    window.addEventListener('resize', updateHeight);

    return () => window.removeEventListener('resize', updateHeight);
  }, []);

  const beamTranslateY = parentHeight + 200;

  const socials = [
    {
      title: 'App Store',
      href: '/',
      icon: (
        <IconBrandAppstore className='h-5 w-5 text-neutral-600 hover:text-black' />
      ),
    },
    {
      title: 'Google Play',
      href: '/',
      icon: (
        <IconBrandGooglePlay className='h-5 w-5 text-neutral-600 hover:text-black' />
      ),
    },
    {
      title: 'LinkedIn',
      href: 'https://www.linkedin.com/company/navixhealth',
      icon: (
        <IconBrandLinkedin className='h-5 w-5 text-neutral-600 hover:text-black' />
      ),
    },
    {
      title: 'Instagram',
      href: 'https://www.instagram.com/navixhealth/',
      icon: (
        <IconBrandMeta className='h-5 w-5 text-neutral-600 hover:text-black' />
      ),
    },
  ];

  return (
    <div
      ref={parentRef}
      className='relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-4 py-20 md:px-8 bg-neutral-50'
    >
      <BackgroundGrids />

      <CollisionMechanism
        beamOptions={{
          initialX: -400,
          translateX: 600,
          translateY: beamTranslateY,
          duration: 7,
          repeatDelay: 3,
        }}
        containerRef={contactFormRef}
        parentRef={parentRef}
      />
      <CollisionMechanism
        beamOptions={{
          initialX: -200,
          translateX: 800,
          translateY: beamTranslateY,
          duration: 6,
          repeatDelay: 3,
        }}
        containerRef={contactFormRef}
        parentRef={parentRef}
      />
      <CollisionMechanism
        beamOptions={{
          initialX: 200,
          translateX: 1200,
          translateY: beamTranslateY,
          duration: 8,
          repeatDelay: 3,
        }}
        containerRef={contactFormRef}
        parentRef={parentRef}
      />
      <CollisionMechanism
        beamOptions={{
          initialX: 400,
          translateX: 1400,
          translateY: beamTranslateY,
          duration: 6,
          repeatDelay: 3,
        }}
        containerRef={contactFormRef}
        parentRef={parentRef}
      />

      <div className='flex relative z-20 items-center w-full justify-center px-4 py-20 md:px-8'>
        <div
          ref={contactFormRef}
          className='mx-auto w-full max-w-xl bg-white border border-[1px] border-gray-200 px-4 md:px-10 py-8 shadow-input rounded-3xl'
        >
          <div>
            <h1 className='py-4 font-bold text-2xl md:text-4xl bg-gradient-to-r from-[#a28292] to-[#c2996c] text-transparent bg-clip-text'>
              Contact Us
            </h1>
            <p className='mt-4 text-base text-neutral-600'>
              We’re here to assist! Reach out with any questions, and our team
              will respond as quickly as possible, ensuring you’re equipped to
              maximize the power of AI in your practice.
            </p>
          </div>

          <div className='py-10'>
            <div>
              <form onSubmit={handleSubmit} className='space-y-4'>
                <label
                  htmlFor='name'
                  className='block text-sm font-medium leading-6 text-neutral-700'
                >
                  Your Name
                </label>

                <div className='mt-2'>
                  <input
                    id='name'
                    type='name'
                    placeholder='Jane Doe'
                    className='block w-full bg-white px-4 rounded-md py-1.5 border border-gray-200 rounded-full text-gray-700 focus:outline-none focus:ring-0 focus:border-navixgold focus:border-2 text-sm placeholder:text-gray-400'
                  />
                </div>

                <label
                  htmlFor='email'
                  className='block text-sm font-medium leading-6 text-neutral-700'
                >
                  Your Email Address
                </label>

                <div className='mt-2'>
                  <input
                    id='email'
                    type='email'
                    placeholder='jane@janedoe.com'
                    className='block w-full bg-white px-4 rounded-md py-1.5 border border-gray-200 rounded-full text-gray-700 focus:outline-none focus:ring-0 focus:border-navixgold focus:border-2 text-sm placeholder:text-gray-400'
                  />
                </div>

                <label
                  htmlFor='company'
                  className='block text-sm font-medium leading-6 text-neutral-700'
                >
                  Your Company
                </label>

                <div className='mt-2'>
                  <input
                    id='company'
                    type='company'
                    placeholder='Company Name'
                    className='block w-full bg-white px-4 rounded-md py-1.5 border border-gray-200 rounded-full text-gray-700 focus:outline-none focus:ring-0 focus:border-navixgold focus:border-2 text-sm placeholder:text-gray-400'
                  />
                </div>

                <label
                  htmlFor='message'
                  className='block text-sm font-medium leading-6 text-neutral-700'
                >
                  Your Message
                </label>

                <div className='mt-2'>
                  <textarea
                    rows={5}
                    id='message'
                    placeholder='Enter your message here'
                    className='block w-full bg-white px-4 rounded-md py-1.5 border border-gray-200 rounded-full text-gray-700 focus:outline-none focus:ring-0 focus:border-navixgold focus:border-2 text-sm placeholder:text-gray-400'
                  />
                </div>

                <div>
                  <Button
                    href='/'
                    variant='gradient'
                    className='w-full text-center'
                  >
                    Submit
                  </Button>
                </div>
              </form>
            </div>
          </div>
          <div className='flex items-center justify-center space-x-4 py-4'>
            {socials.map((social) => (
              <a href={social.href} key={social.title}>
                {social.icon}
              </a>
            ))}
          </div>
        </div>
      </div>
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

        const isCollision =
          beamRect.right >= containerRect.left &&
          beamRect.left <= containerRect.right &&
          beamRect.bottom >= containerRect.top &&
          beamRect.top <= containerRect.bottom;

        if (isCollision) {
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
  }, [cycleCollisionDetected, containerRef, parentRef]);

  useEffect(() => {
    if (collision.detected && collision.coordinates) {
      const resetCollision = setTimeout(() => {
        setCollision({ detected: false, coordinates: null });
        setCycleCollisionDetected(false);
        if (beamRef.current) {
          beamRef.current.style.opacity = '1';
        }
      }, 2000);

      const resetBeam = setTimeout(() => {
        setBeamKey((prevKey) => prevKey + 1);
      }, 2000);

      return () => {
        clearTimeout(resetCollision);
        clearTimeout(resetBeam);
      };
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
          delay: beamOptions.delay || 1,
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
