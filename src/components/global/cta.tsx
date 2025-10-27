'use client';
import { cn } from '../../lib/utils';
import { Button } from './button';
import React from 'react';
import appStoreImg from '../../assets/images/logos/navix-appstore.svg';
import googlePlayImg from '../../assets/images/logos/navix-googleplay.svg';

export function CTA() {
  const handleConversionClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();

    if (typeof window !== 'undefined' && window.gtag) {
      window.gtag('event', 'conversion', {
        send_to: 'AW-11105204551/UY64CLDXjesYEMfyr68p',
      });
    }

    const href = e.currentTarget.href;

    setTimeout(() => {
      window.location.href = href;
    }, 100);

    console.log('Conversion click:', href);
  };

  return (
    <section className='w-full my-20 justify-start relative z-20 max-w-7xl mx-auto bg-gradient-to-br from-gray-50 to-white'>
      <GridLineHorizontal className='top-0' offset='200px' />
      <GridLineHorizontal className='bottom-0 top-auto' offset='200px' />
      <GridLineVertical className='left-0' offset='80px' />
      <GridLineVertical className='left-auto right-0' offset='80px' />
      <div className='grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20 max-w-7xl mx-auto py-12 relative overflow-hidden px-8'>
        <div className='flex flex-col items-start justify-center space-y-8'>
          <div className='space-y-4 text-center lg:text-left mx-auto lg:mx-0'>
            <h1 className='text-3xl font-semibold tracking-tight md:text-6xl max-w-5xl font-bold text-navixdarkblue'>
              See Navix in Action.
            </h1>
            <p className='text-base/6 text-gray-600 max-w-3xl relative z-10'>
              Book a personalized demo and discover how our AI tools can
              streamline your workflow and save you hours of documentation.
            </p>
          </div>
          <div className='flex flex-col sm:flex-row gap-4 justify-center sm:justify-start w-full items-center'>
            <div className='flex flex-col sm:flex-row mx-auto lg:mx-0 items-center gap-4 justify-start my-4 relative z-10'>
              <Button
                href='https://calendly.com/d/zyn-7gp-xv6/navixai-demo'
                variant='gradient'
                className='w-40'
                onClick={handleConversionClick}
              >
                Book a Demo
              </Button>
              <Button
                href='https://app.navix.ai/signup'
                variant='primary'
                className='w-40'
                onClick={handleConversionClick}
              >
                Get Started
              </Button>
            </div>
          </div>
        </div>
        <div className='space-y-4'>
          <div className='border border-neutral-200 rounded-3xl p-4 bg-neutral-100 max-w-xs lg:max-w-sm mx-auto'>
            <a href='https://apps.apple.com/app/navix-ai/id6504450512'>
              <img
                src={appStoreImg.src}
                alt='Dashboard Image'
                className='rounded-2xl'
              />
            </a>
          </div>
          <div className='border border-neutral-200 rounded-3xl p-4 bg-neutral-100 max-w-xs lg:max-w-sm mx-auto'>
            <a href='https://play.google.com/store/apps/details?id=com.navixhealth.ai'>
              <img
                src={googlePlayImg.src}
                alt='Dashboard Image'
                className='rounded-2xl'
              />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

const GridLineHorizontal = ({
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
          '--height': '1px',
          '--width': '5px',
          '--fade-stop': '90%',
          '--offset': offset || '200px',
          '--color-dark': 'rgba(255, 255, 255, 0.2)',
          maskComposite: 'exclude',
        } as React.CSSProperties
      }
      className={cn(
        'absolute w-[calc(100%+var(--offset))] h-[var(--height)] left-[calc(var(--offset)/2*-1)]',
        'bg-[linear-gradient(to_right,var(--color),var(--color)_50%,transparent_0,transparent)]',
        '[background-size:var(--width)_var(--height)]',
        '[mask:linear-gradient(to_left,var(--background)_var(--fade-stop),transparent),_linear-gradient(to_right,var(--background)_var(--fade-stop),transparent),_linear-gradient(black,black)]',
        '[mask-composite:exclude]',
        'z-30',
        'dark:bg-[linear-gradient(to_right,var(--color-dark),var(--color-dark)_50%,transparent_0,transparent)]',
        className
      )}
    ></div>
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
          '--offset': offset || '150px',
          '--color-dark': 'rgba(255, 255, 255, 0.2)',
          maskComposite: 'exclude',
        } as React.CSSProperties
      }
      className={cn(
        'absolute h-[calc(100%+var(--offset))] w-[var(--width)] top-[calc(var(--offset)/2*-1)]',
        'bg-[linear-gradient(to_bottom,var(--color),var(--color)_50%,transparent_0,transparent)]',
        '[background-size:var(--width)_var(--height)]',
        '[mask:linear-gradient(to_top,var(--background)_var(--fade-stop),transparent),_linear-gradient(to_bottom,var(--background)_var(--fade-stop),transparent),_linear-gradient(black,black)]',
        '[mask-composite:exclude]',
        'z-30',
        'dark:bg-[linear-gradient(to_bottom,var(--color-dark),var(--color-dark)_50%,transparent_0,transparent)]',
        className
      )}
    ></div>
  );
};
