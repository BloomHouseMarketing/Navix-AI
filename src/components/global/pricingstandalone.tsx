'use client';
import { IconCheck, IconPlus, IconX } from '@tabler/icons-react';
import { cn } from '../../lib/utils';
import { Button } from './button';

export enum plan {
  free = 'free',
  entry = 'entry',
  professional = 'professional',
}

export type Plan = {
  id: string;
  name: string;
  price: number | string;
  subText?: string;
  currency: string;
  features: Array<{ name: string; excluded?: boolean }>;
  aiFeatures?: boolean;
  freeTrial?: boolean;
  buttonText?: string;
  additionalFeatures?: string[];
  onClick: (e: React.MouseEvent<HTMLAnchorElement>) => void;
};

export function PricingStandalone() {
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

  const plans: Array<Plan> = [
    {
      id: plan.free,
      name: 'Free',
      price: 0,
      subText: '/month',
      currency: '$',
      freeTrial: true,
      features: [
        { name: 'Professional Plan Trial' },
        { name: '7 Day Period' },
        { name: 'NavixScribe' },
        { name: 'Access to all tools' },
        { name: 'Early access to beta tools' },
      ],
      buttonText: 'Get Free',
      onClick: handleConversionClick,
    },
    {
      id: plan.entry,
      name: 'Entry',
      price: 15,
      subText: '/month',
      currency: '$',
      aiFeatures: true,
      features: [
        { name: 'Note Writer + Note Re-Writer' },
        { name: 'Summarizer' },
        { name: 'Blogs and Articles' },
        { name: 'Diagnostic Codes' },
        { name: 'NavixScribe', excluded: true },
      ],
      buttonText: 'Get Entry',
      onClick: handleConversionClick,
    },
    {
      id: plan.professional,
      name: 'Professional',
      price: 59,
      subText: '/month',
      currency: '$',
      aiFeatures: true,
      features: [
        { name: 'Unlimited Transcription' },
        { name: 'NavixScribe' },
        { name: 'Access to all tools' },
        { name: 'Early access to beta tools' },
      ],
      additionalFeatures: ['Everything in Entry Plan'],
      buttonText: 'Get Professional',
      onClick: handleConversionClick,
    },
  ];

  return (
    <div className='relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-4 py-20 md:px-8 bg-neutral-50'>
      <BackgroundGrids />
      <div className='relative isolate w-full px-4 py-0 sm:py-20 lg:px-4 '>
        <h2 className='py-4 font-bold text-2xl md:text-4xl text-center bg-gradient-to-r from-[#a28292] to-[#c2996c] text-transparent bg-clip-text'>
          Flexible, Simple Pricing for Advanced Tools
        </h2>
        <p className='max-w-xl mx-auto text-base text-center text-neutral-600 mt-4'>
          Our month-to-month pricing is designed to offer flexibility and access
          to Navix's advanced AI tools. No long-term commitment is
          required—upgrade, downgrade, or cancel at any time.
        </p>

        <div
          className={cn(
            'mx-auto grid grid-cols-1 gap-4  mt-20 ',
            'max-w-7xl mx-auto md:grid-cols-2 xl:grid-cols-3'
          )}
        >
          {plans.map((tier, tierIdx) => {
            return <Card plan={tier} key={tier.id} onClick={tier.onClick} />;
          })}
        </div>
      </div>
    </div>
  );
}

const Card = ({
  plan,
  onClick,
}: {
  plan: Plan;
  onClick: (e: React.MouseEvent<HTMLAnchorElement>) => void;
}) => {
  return (
    <div
      className={cn(
        'p-1 sm:p-4 md:p-4 rounded-3xl bg-gray-50 border border-gray-100'
      )}
    >
      <div className='flex flex-col gap-4 h-full justify-start'>
        <div className={cn('p-4 bg-white rounded-2xl shadow-input w-full')}>
          <div className='flex justify-between items-start '>
            <div className='flex gap-2 flex-col'>
              <p className={cn('font-medium text-lg text-black')}>
                {plan.name}
              </p>
            </div>

            {plan.aiFeatures && (
              <div
                className={cn(
                  'font-medium text-xs px-3 py-1 rounded-full relative bg-navixdarkblue text-white'
                )}
              >
                <div className='absolute inset-x-0 bottom-0 w-3/4 mx-auto h-px bg-gradient-to-r from-transparent via-navixgold to-transparent'></div>
                AI-Powered Features
              </div>
            )}
            {plan.freeTrial && (
              <div
                className={cn(
                  'font-medium text-xs px-3 py-1 rounded-full relative bg-navixdarkblue text-white'
                )}
              >
                <div className='absolute inset-x-0 bottom-0 w-3/4 mx-auto h-px bg-gradient-to-r from-transparent via-navixgold to-transparent'></div>
                Free Trial
              </div>
            )}
          </div>
          <div className='mt-8 '>
            <div className='flex items-end'>
              <span className={cn('text-lg font-bold text-neutral-500')}>
                {plan.currency}
              </span>
              <div className='flex items-start gap-2'>
                <span
                  className={cn(
                    'text-3xl md:text-7xl font-bold text-neutral-800'
                  )}
                >
                  {plan?.price}
                </span>
              </div>
              <span
                className={cn(
                  'text-base font-normal text-neutral-500 mb-1 md:mb-2'
                )}
              >
                {plan.subText}
              </span>
            </div>
          </div>
          <Button variant='gradient' className='w-full mt-10' onClick={onClick}>
            {plan.buttonText}
          </Button>
        </div>
        <div className='mt-1 p-4'>
          {plan.features.map((feature, idx) => (
            <Step key={idx} excluded={feature.excluded}>
              {feature.name}
            </Step>
          ))}
        </div>
        {plan.additionalFeatures && plan.additionalFeatures.length > 0 && (
          <Divider />
        )}
        <div className='p-4'>
          {plan.additionalFeatures?.map((feature, idx) => (
            <Step additional key={idx}>
              {feature}
            </Step>
          ))}
        </div>
      </div>
    </div>
  );
};

const Step = ({
  children,
  additional,
  excluded,
}: {
  children: React.ReactNode;
  additional?: boolean;
  excluded?: boolean;
}) => {
  return (
    <div className='flex items-start justify-start gap-2 my-4'>
      <div
        className={cn(
          'h-4 w-4 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5',
          excluded
            ? 'bg-red-700'
            : additional
            ? 'bg-navixgold'
            : 'bg-navixdarkblue'
        )}
      >
        {excluded ? (
          <IconX className='h-3 w-3 [stroke-width:4px] text-white' />
        ) : (
          <IconCheck className='h-3 w-3 [stroke-width:4px] text-white' />
        )}
      </div>
      <div className={cn('font-medium text-black text-sm')}>{children}</div>
    </div>
  );
};

const Divider = () => {
  return (
    <div className='relative'>
      <div className={cn('w-full h-px bg-white')} />
      <div className={cn('w-full h-px bg-neutral-200')} />
      <div
        className={cn(
          'absolute inset-0 h-5 w-5 m-auto rounded-xl bg-white shadow-[0px_-1px_0px_0px_var(--neutral-200)] flex items-center justify-center'
        )}
      >
        <IconPlus className={cn('h-3 w-3 [stroke-width:4px]  text-black')} />
      </div>
    </div>
  );
};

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
