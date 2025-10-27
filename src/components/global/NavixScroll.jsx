import { StickyScroll } from '../ui/sticky-scroll-reveal';
import screenshotImg1 from '../../assets/images/screenshots/navix-screenshot-ai.png';
import screenshotImg2 from '../../assets/images/screenshots/navix-screenshot-scribe1.png';
import screenshotImg3 from '../../assets/images/screenshots/navix-screenshot-scribe2.png';

const content = [
  {
    title: 'Two Levels of AI Efficiency Available',
    description: (
      <div className='space-y-8'>
        <div className='space-y-2'>
          <div className='text-lg text-gray-600'>
            <span className='text-lg lg:text-xl font-semibold bg-gradient-to-r from-[#a28292] to-[#c2996c] inline-block text-transparent bg-clip-text'>
              NavixAI:
            </span>{' '}
            Basic AI for Enhanced Efficiency
          </div>
          <p className='text-sm lg:text-base text-gray-600'>
            Use AI to quickly convert freeform notes into standardized or custom
            chart formats, speeding up your documentation process and saving
            time.
          </p>
        </div>
        <div className='space-y-2'>
          <div className='text-lg text-gray-600'>
            <span className='text-lg lg:text-xl font-semibold bg-gradient-to-r from-[#a28292] to-[#c2996c] inline-block text-transparent bg-clip-text'>
              NavixScribe:
            </span>{' '}
            Advanced AI for Comprehensive Solutions
          </div>
          <p className='text-sm lg:text-base text-gray-600'>
            Utilize AI to transcribe recorded sessions and convert them into
            standardized or customized chart formats. Perfect for handling both
            individual and group settings with ease.
          </p>
        </div>
      </div>
    ),
    content: (
      <div className='h-full w-full flex items-center justify-center'>
        <img
          src={screenshotImg2.src}
          className='w-full h-auto object-cover'
          alt='NavixAI Screenshot 1'
        />
      </div>
    ),
  },
  {
    title: 'Flexible Pricing Options with a Free Trial',
    description:
      'Start with a 7-day free trial. Continue for only $14.99/month for basic access or upgrade to $58.99/month for full Navix Scribe capabilities. Cancel at any time without hassle.',
    content: (
      <div className='h-full w-full flex items-center justify-center'>
        <img
          src={screenshotImg3.src}
          className='w-full h-auto object-cover'
          alt='NavixAI Screenshot 2'
        />
      </div>
    ),
  },
  {
    title: 'Secure and Compliant AI Solutions',
    description:
      'Navix ensures ultra-secure, privacy-focused services that are fully HIPAA-compliant. Begin your AI-enhanced workflow with a free trial and enjoy the peace of mind that your data is protected.',
    content: (
      <div className='h-full w-full flex items-center justify-center'>
        <img
          src={screenshotImg1.src}
          className='w-full h-auto object-cover'
          alt='NavixAI Screenshot 3'
        />
      </div>
    ),
  },
];
export function NavixScroll() {
  return (
    <div>
      <StickyScroll content={content} />
    </div>
  );
}

export default NavixScroll;
