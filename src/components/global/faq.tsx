'use client';
import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { IconChevronDown, IconChevronUp } from '@tabler/icons-react';
import { cn } from '../../lib/utils';

const FAQs = [
  {
    question: 'Is NavixAI HIPAA compliant?',
    answer:
      'NavixAI is fully HIPAA-compliant. Any NavixAI subscriber may be provided a BAA if requested.',
  },
  {
    question: 'Do you retain any of the data that NavixAI is provided?',
    answer:
      'The information provided to NavixAI by a given subscriber is retained for 24 hours and then deleted permanently.',
  },
  {
    question:
      'I am not sure if NavixAI or NavixScribe is right for me. How do I know?',
    answer:
      'You should consider trialing both and see if one or the other will be more useful to your current and/or ideal client documentation workflow. The short explanation is that NavixAI uses AI to turn your own notes made in session into documentation, whereas NavixScribe uses a recording of your entire session with a given client to arrive at the proper end documentation.',
  },
  {
    question:
      'What makes your AI tools any different than the other options available?',
    answer:
      'NavixAI is created for behavioral health clinicians by behavioral health clinicians. Any AI tool is only as good as the care put into the underlying language model and prompt engineering. As one of the earliest entrants to the AI-enabled care space, we have spent extensive amounts of time developing and refining the NavixAI tool set. We are confident in the quality and accuracy of NavixAI, which is why we offer a free trial so that you can test NavixAI risk-free.',
  },
];

export function FAQ() {
  const [open, setOpen] = useState<string | null>(null);
  return (
    <div className='relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-4 py-20 md:px-8 bg-neutral-50'>
      <BackgroundGrids />
      <div className='relative z-20 items-center w-full justify-center px-4 py-20 md:px-8 space-y-8'>
        <div className='space-y-2'>
          <h2 className='py-4 font-bold text-2xl md:text-4xl text-center bg-gradient-to-r from-[#a28292] to-[#c2996c] text-transparent bg-clip-text'>
            Frequently asked questions
          </h2>
          <p className='mx-auto max-w-lg text-center text-base text-neutral-600'>
            We are here to help you with any questions you may have. If you
            don't find what you need, please contact us at{' '}
            <a
              href='support@navixhealth.com'
              className='text-navixgold hover:underline'
            >
              support@navixhealth.com
            </a>
            .
          </p>
        </div>
        <div className='mx-auto w-full max-w-3xl space-y-4'>
          {FAQs.map((faq, index) => (
            <FAQItem
              key={index}
              question={faq.question}
              answer={faq.answer}
              open={open}
              setOpen={setOpen}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

const FAQItem = ({
  question,
  answer,
  setOpen,
  open,
}: {
  question: string;
  answer: string;
  open: string | null;
  setOpen: (open: string | null) => void;
}) => {
  const isOpen = open === question;

  return (
    <div
      className='w-full cursor-pointer rounded-lg bg-white p-4 shadow-input'
      onClick={() => {
        if (isOpen) {
          setOpen(null);
        } else {
          setOpen(question);
        }
      }}
    >
      <div className='flex items-start'>
        <div className='relative mr-4 mt-1 h-6 w-6 flex-shrink-0'>
          <IconChevronUp
            className={cn(
              'absolute inset-0 h-6 w-6 transform text-black transition-all duration-200',
              isOpen && 'rotate-90 scale-0'
            )}
          />
          <IconChevronDown
            className={cn(
              'absolute inset-0 h-6 w-6 rotate-90 scale-0 transform text-black transition-all duration-200',
              isOpen && 'rotate-0 scale-100'
            )}
          />
        </div>
        <div>
          <h3 className='text-lg font-medium text-neutral-700'>{question}</h3>
          <AnimatePresence mode='wait'>
            {isOpen && (
              <motion.div
                initial={{ height: 0 }}
                animate={{ height: 'auto' }}
                exit={{ height: 0 }}
                transition={{ duration: 0.2, ease: 'easeOut' }}
                className='overflow-hidden text-neutral-500'
              >
                {answer.split('').map((line, index) => (
                  <motion.span
                    initial={{ opacity: 0, filter: 'blur(5px)' }}
                    animate={{ opacity: 1, filter: 'blur(0px)' }}
                    exit={{ opacity: 0, filter: 'blur(0px)' }}
                    transition={{
                      duration: 0.2,
                      ease: 'easeOut',
                      delay: index * 0.005,
                    }}
                    key={index}
                  >
                    {line}
                  </motion.span>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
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
