'use client';
import { cn } from '../../lib/utils';
import { motion } from 'framer-motion';
import navixScreenshot from '../../assets/images/screenshots/navix-screenshot2.png';
import step1Screenshot from '../../assets/images/screenshots/navix-step1.png';
import step2Screenshot from '../../assets/images/screenshots/navix-step2.png';
import step3Screenshot from '../../assets/images/screenshots/navix-step3.png';

export function Features() {
  return (
    <>
      <div
        id='features'
        className='w-full  mx-auto bg-white py-20 px-4 md:px-8'
      >
        <Header>
          <h2 className='font-sans text-bold text-xl text-center md:text-4xl w-fit mx-auto font-bold tracking-tight text-navixdarkblue'>
            Chart Notes Made Easy
          </h2>
        </Header>
        <p className='max-w-lg text-sm text-neutral-600 text-center mx-auto mt-4'>
          Reduce Documentation Time, Improve Patient Care.
        </p>
        <div className='mt-20 grid grid-cols-1 md:grid-cols-5 gap-4 md:auto-rows-[25rem] max-w-7xl mx-auto'>
          <Card className='flex flex-col justify-between md:col-span-2'>
            <CardContent>
              <CardTitle>
                NavixAI: Entry Level AI for Enhanced Efficiency
              </CardTitle>
              <CardDescription>
                Use AI to quickly convert freeform notes into standardized or
                custom chart formats, speeding up your documentation process and
                saving time.
              </CardDescription>
            </CardContent>
            <CardSkeletonBody>
              <div className='w-full h-full p-4 rounded-lg bg-neutral-100 border border-neutral-200 ml-6 mt-2'>
                <img
                  src={navixScreenshot.src}
                  alt='NavixAI Screenshot'
                  width={500}
                  height={500}
                  className='w-full object-cover rounded-lg'
                />
              </div>
            </CardSkeletonBody>
          </Card>

          <Card className='flex flex-col justify-between md:col-span-3'>
            <CardContent className='inline-block md:hidden'>
              <CardTitle>
                NavixScribe: Advanced AI for Comprehensive Solutions
              </CardTitle>
              <CardDescription>
                Utilize AI to transcribe recorded sessions and convert them into
                standardized or customized chart formats. Perfect for handling
                both individual and group settings with ease.
              </CardDescription>
            </CardContent>
            <CardSkeletonBody>
              <SkeletonOne />
            </CardSkeletonBody>
            <CardContent className='hidden md:inline-block'>
              <CardTitle>
                NavixScribe: Advanced AI for Comprehensive Solutions
              </CardTitle>
              <CardDescription>
                Utilize AI to transcribe recorded sessions and convert them into
                standardized or customized chart formats. Perfect for handling
                both individual and group settings with ease.
              </CardDescription>
            </CardContent>
          </Card>
        </div>
      </div>
      <section className='w-full py-20'>
        <div className='max-w-7xl mx-auto px-8'>
          <div className='text-center mb-12'>
            <h2 className='font-sans text-bold text-xl text-center md:text-3xl w-fit mx-auto font-bold tracking-tight text-navixdarkblue mb-2'>
              Custom Templates & Personalized Setup
            </h2>
            <h3 className='text-lg md:text-2xl font-semibold bg-gradient-to-r from-[#a28292] to-[#c2996c] inline-block text-transparent bg-clip-text mb-4'>
              Tailored to Your Unique Workflow
            </h3>
            <p className='text-sm text-neutral-600 max-w-5xl mx-auto'>
              At NavixAI, we understand that every behavioral health clinician
              has unique documentation needs. That's why we offer Custom
              Templates and Personalized Setup to ensure our AI tools seamlessly
              integrate into your existing workflow.
            </p>
          </div>

          <div className='grid grid-cols-1 lg:grid-cols-2 gap-10'>
            <Card className='flex flex-col justify-between md:col-span-3 max-w-[800px] mx-auto'>
              <CardContent>
                <CardTitle>Custom Templates</CardTitle>
                <CardDescription>
                  <ul className='pt-2 space-y-2 text-sm text-neutral-500'>
                    <li>
                      <span className='font-bold'>Upload & Match:</span> Easily
                      upload your existing templates or create new ones directly
                      within NavixAI. Our AI intelligently matches and adapts to
                      your specific formats. This feature allows to mirror your
                      exact EMR templates.
                    </li>
                    <li>
                      <span className='font-bold'>Consistent Output:</span>{' '}
                      Generate progress notes that perfectly align with your
                      custom templates, eliminating the need for repetitive
                      editing and ensuring consistency across all your
                      documentation.
                    </li>
                    <li>
                      <span className='font-bold'>Versatile Formats:</span>{' '}
                      Whether you prefer standardized or bespoke chart formats,
                      our Custom Templates cater to all your documentation
                      styles, enhancing both efficiency and accuracy.
                    </li>
                  </ul>
                </CardDescription>
                <CardTitle className='pt-4'>Personalized Setup</CardTitle>
                <CardDescription>
                  <ul className='pt-2 space-y-2 text-sm text-neutral-500'>
                    <li>
                      <span className='font-bold'>Define Your Voice:</span>{' '}
                      Choose from predefined personas like Therapist, Social
                      Worker, or Psychologist, or create a custom persona that
                      reflects your unique practice style. This ensures that
                      your notes are written in a voice that resonates with your
                      professional identity.
                    </li>
                    <li>
                      <span className='font-bold'>
                        Flexible Pronouns & Styles:
                      </span>{' '}
                      Customize pronouns and note styles (bullet points or
                      narrative) to match your preferences and the specific
                      requirements of your facility.
                    </li>
                    <li>
                      <span className='font-bold'>Advanced Integration:</span>{' '}
                      Seamlessly integrate your existing forms and systems with
                      our intuitive setup process, allowing for a smooth
                      transition and immediate productivity gains.
                    </li>
                  </ul>
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </>
  );
}

const Header = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className='relative w-fit mx-auto p-4 flex items-center justify-center'>
      <motion.div
        initial={{
          width: 0,
          height: 0,
          borderRadius: 0,
        }}
        whileInView={{
          width: '100%',
          height: '100%',
        }}
        style={{
          transformOrigin: 'top-left',
        }}
        transition={{
          duration: 1,
          ease: 'easeInOut',
        }}
        className='absolute inset-0 h-full border border-neutral-200 w-full'
      >
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.1, ease: 'easeInOut' }}
          className='absolute -top-1 -left-1 h-2 w-2 bg-neutral-200'
        />
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.1, ease: 'easeInOut' }}
          className='absolute -top-1 -right-1 h-2 w-2 bg-neutral-200'
        />
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.1, ease: 'easeInOut' }}
          className='absolute -bottom-1 -left-1 h-2 w-2 bg-neutral-200'
        />
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.1, ease: 'easeInOut' }}
          className='absolute -bottom-1 -right-1 h-2 w-2 bg-neutral-200'
        />
      </motion.div>
      {children}
    </div>
  );
};

export const SkeletonOne = () => {
  const Container = ({
    children,
    ...props
  }: { children: React.ReactNode } & React.ComponentProps<
    typeof motion.div
  >) => {
    return (
      <motion.div
        {...props}
        className={cn(
          'w-full h-56 md:h-40 p-2 rounded-lg relative shadow-lg flex items-center bg-gradient-to-b from-white to-white justify-center',
          props.className
        )}
      >
        {children}
      </motion.div>
    );
  };
  return (
    <div className='relative flex items-center justify-center w-full h-full'>
      <svg
        width='128'
        height='69'
        viewBox='0 0 128 69'
        fill='none'
        className='absolute left-1/2 -translate-x-[90%] -top-2 text-neutral-200'
      >
        <path
          d='M1.00002 0.5L1.00001 29.5862C1 36.2136 6.37259 41.5862 13 41.5862H115C121.627 41.5862 127 46.9588 127 53.5862L127 75'
          stroke='currentColor'
          strokeWidth='1'
        />
        <motion.path
          d='M1.00002 0.5L1.00001 29.5862C1 36.2136 6.37259 41.5862 13 41.5862H115C121.627 41.5862 127 46.9588 127 53.5862L127 75'
          stroke='url(#gradient-2)'
          strokeWidth='1'
        />

        <defs>
          <motion.linearGradient
            initial={{
              x1: '0%',
              y1: '0%',
              x2: '0%',
              y2: '0%',
            }}
            animate={{
              x1: '100%',
              y1: '90%',
              x2: '120%',
              y2: '120%',
            }}
            id='gradient-2'
            transition={{
              duration: Math.random() * (7 - 2) + 2,
              ease: 'linear',
              repeat: Infinity,
            }}
          >
            <stop stopColor='#a28292' stopOpacity={`0`} />
            <stop offset='1' stopColor='#c2996c' />
            <stop offset='1' stopColor='#c2996c' stopOpacity='0' />
          </motion.linearGradient>
        </defs>
      </svg>

      <svg
        xmlns='http://www.w3.org/2000/svg'
        width='62'
        height='105'
        viewBox='0 0 62 105'
        fill='none'
        className='absolute left-1/2 -translate-x-0 -bottom-2 text-neutral-200'
      >
        <path
          d='M1.00001 -69L1 57.5C1 64.1274 6.37258 69.5 13 69.5H49C55.6274 69.5 61 74.8726 61 81.5L61 105'
          stroke='currentColor'
          strokeWidth='1'
        />
        <motion.path
          d='M1.00001 -69L1 57.5C1 64.1274 6.37258 69.5 13 69.5H49C55.6274 69.5 61 74.8726 61 81.5L61 105'
          stroke='url(#gradient-1)'
          strokeWidth='1'
        />
        <defs>
          <motion.linearGradient
            initial={{
              x1: '0%',
              y1: '0%',
              x2: '0%',
              y2: '0%',
            }}
            animate={{
              x1: '100%',
              y1: '90%',
              x2: '120%',
              y2: '120%',
            }}
            id='gradient-1'
            transition={{
              duration: Math.random() * (7 - 2) + 2,
              ease: 'linear',
              repeat: Infinity,
            }}
          >
            <stop stopColor='#a28292' stopOpacity={`0`} />
            <stop offset='1' stopColor='#c2996c' />
            <stop offset='1' stopColor='#c2996c' stopOpacity='0' />
          </motion.linearGradient>
        </defs>
      </svg>
      <div className='grid grid-cols-1 md:grid-cols-3 gap-4 max-w-2xl mx-auto w-full relative z-30 [perspective:1000px] [transform-style:preserve-3d] py-16 px-4 sm:py-12 md:py-0'>
        <Container
          initial={{ y: 0 }}
          animate={{ y: [0, -10, 0], rotateX: [0, 10, 0] }}
          transition={{
            duration: 2,
            ease: 'easeInOut',
            repeat: Infinity,
            repeatDelay: 6,
          }}
          className='overflow-hidden px-2 flex-col justify-center font-mono items-start text-neutral-800'
        >
          <img
            src={step1Screenshot.src}
            alt='NavixAI Step 1'
            className='w-full h-auto max-w-md mx-auto'
          />
        </Container>
        <Container
          initial={{ y: 0 }}
          animate={{ y: [0, -10, 0], rotateX: [0, 10, 0] }}
          transition={{
            duration: 2,
            delay: 2,
            ease: 'easeInOut',
            repeat: Infinity,
            repeatDelay: 6,
          }}
        >
          <img
            src={step2Screenshot.src}
            alt='NavixAI Step 2'
            className='w-full h-auto max-w-md mx-auto'
          />
        </Container>
        <Container
          initial={{ y: 0 }}
          animate={{ y: [0, -10, 0], rotateX: [0, 10, 0] }}
          transition={{
            duration: 2,
            delay: 4,
            ease: 'easeInOut',
            repeat: Infinity,
            repeatDelay: 6,
          }}
          className='flex flex-col justify-center items-center'
        >
          <img
            src={step3Screenshot.src}
            alt='NavixAI Step 3'
            className='w-full h-auto max-w-md mx-auto'
          />
        </Container>
      </div>
    </div>
  );
};

const CardSkeletonBody = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <div className={cn('overflow-hidden relative w-full h-full', className)}>
      {children}
    </div>
  );
};

const CardContent = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return <div className={cn('p-6', className)}>{children}</div>;
};

const CardTitle = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <h3
      className={cn(
        'text-lg lg:text-xl font-semibold bg-gradient-to-r from-[#a28292] to-[#c2996c] inline-block text-transparent bg-clip-text',
        className
      )}
    >
      {children}
    </h3>
  );
};
const CardDescription = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <p
      className={cn(
        'font-sans text-sm font-normal tracking-tight mt-2 text-neutral-500',
        className
      )}
    >
      {children}
    </p>
  );
};

const Card = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <motion.div
      whileHover='animate'
      className={cn(
        'group isolate flex flex-col rounded-2xl bg-white shadow-[0_1px_1px_rgba(0,0,0,0.05),0_4px_6px_rgba(34,42,53,0.04),0_24px_68px_rgba(47,48,55,0.05),0_2px_3px_rgba(0,0,0,0.04)] overflow-hidden',
        className
      )}
    >
      {children}
    </motion.div>
  );
};
