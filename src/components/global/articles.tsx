'use client';
import { cn } from '../../lib/utils';
import blogImg1 from '../../assets/images/blog-images/navix-blog1.png';
import blogImg2 from '../../assets/images/blog-images/navix-blog2.png';
import blogImg3 from '../../assets/images/blog-images/navix-blog3.png';
import blogImg4 from '../../assets/images/blog-images/navix-blog4.png';
import blogImg5 from '../../assets/images/blog-images/navix-blog5.png';
import blogImg6 from '../../assets/images/blog-images/navix-blog6.png';
import navixSquareLogo from '../../assets/images/logos/navix-square.svg';

export function Articles() {
  return (
    <div className='relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-4 py-20 md:px-8 bg-neutral-50'>
      <BackgroundGrids />
      <div className='relative z-20 items-center w-full justify-center px-4 py-20 md:px-8 space-y-24'>
        <div className='space-y-2'>
          <h2 className='py-4 font-bold text-2xl md:text-4xl text-center bg-gradient-to-r from-[#a28292] to-[#c2996c] text-transparent bg-clip-text'>
            Articles and Insights
          </h2>
          <p className='mx-auto max-w-lg text-center text-base text-neutral-600'>
            Stay ahead with the latest trends, expert tips, and in-depth
            articles on how AI is revolutionizing documentation in behavioral
            health.
          </p>
        </div>
        <div className='flex flex-col items-center justify-between max-w-7xl mx-auto'>
          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 w-full relative z-20'>
            {articles.map((article, index) => (
              <ArticleCard article={article} key={article.title + index} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

const Logo = () => {
  return (
    <a
      href='/'
      className='font-normal flex space-x-2 items-center text-sm mr-4  text-black px-2 py-1  relative z-20'
    >
      <div className='h-5 w-6 bg-black rounded-br-lg rounded-tr-sm rounded-tl-lg rounded-bl-sm' />
      <span className='font-medium text-black'>NavixAI</span>
    </a>
  );
};

export const ArticleCard = ({ article }: { article: Article }) => {
  const truncate = (text: string, length: number) => {
    return text.length > length ? text.slice(0, length) + '...' : text;
  };
  return (
    <a
      className='shadow-derek rounded-3xl border w-full bg-white overflow-hidden  hover:scale-[1.02] transition duration-200'
      href={`/articles/${article.slug}`}
    >
      {article.image ? (
        <img
          src={article.image || ''}
          alt={article.title}
          height='800'
          className='h-52 object-cover object-top w-full'
        />
      ) : (
        <div className='h-52 flex items-center justify-center bg-white'>
          <Logo />
        </div>
      )}
      <div className='p-4 md:p-8 bg-white'>
        <div className='flex space-x-2 items-center  mb-2'>
          <img
            src={article.authorAvatar}
            alt={article.author}
            className='rounded-full h-7 w-7 bg-gray-50 p-1'
          />
          <p className='text-sm font-normal text-neutral-600'>
            {article.author}
          </p>
        </div>
        <p className='text-lg font-bold mb-4 text-neutral-800'>
          {article.title}
        </p>
        <p className='text-left text-sm mt-2 text-neutral-600'>
          {truncate(article.description, 100)}
        </p>
      </div>
    </a>
  );
};

type Article = {
  title: string;
  description: string;
  slug: string;
  image: string;
  author: string;
  authorAvatar: string;
};

const articles: Article[] = [
  {
    title:
      'Artificial Intelligence in Positive Mental Health: A Narrative Review',
    description:
      'Thakkar, Gupta, and De Sousa explore the expansive role of AI in mental health care, highlighting potential benefits, current applications, limitations, and ethical considerations.',
    slug: 'artificial-intelligence-positive-mental-health',
    image: blogImg1.src,
    author: 'NavixAI',
    authorAvatar: navixSquareLogo.src,
  },
  {
    title:
      'Digital Mental Health Challenges and the Horizon Ahead for Solutions',
    description:
      'Balcombe and De Leo discuss challenges in digital mental health implementation, focusing on AI, predictive technologies, and human-computer interaction, and propose solutions for sustainable integration.',
    slug: 'digital-mental-health-challenges',
    image: blogImg2.src,
    author: 'NavixAI',
    authorAvatar: navixSquareLogo.src,
  },
  {
    title:
      'Key Considerations for Incorporating Conversational AI in Psychotherapy',
    description:
      'Miner et al. explore the emerging role of conversational AI in mental health care, examining its impact on access, quality, clinician-patient relationships, and patient self-disclosure.',
    slug: 'conversational-ai-psychotherapy',
    image: blogImg3.src,
    author: 'NavixAI',
    authorAvatar: navixSquareLogo.src,
  },
  {
    title: 'A Multi-Industry Analysis of the Future Use of AI Chatbots',
    description:
      'Kelly, Kaye, and Oviedo-Trespalacios examine user acceptance of AI chatbots in mental health care, online shopping, and online banking, using an extended Technology Acceptance Model.',
    slug: 'multi-industry-ai-chatbots',
    image: blogImg4.src,
    author: 'NavixAI',
    authorAvatar: navixSquareLogo.src,
  },
  {
    title: 'Is AI the Future of Mental Healthcare?',
    description:
      'Minerva and Giubilini explore the potential of AI in mental healthcare, discussing its benefits, challenges, and ethical implications while offering scenarios for AI’s future integration.',
    slug: 'ai-future-mental-healthcare',
    image: blogImg5.src,
    author: 'NavixAI',
    authorAvatar: navixSquareLogo.src,
  },
  {
    title:
      'An AI-based Decision Support System for Predicting Mental Health Disorders',
    description:
      'Tutun et al. develop an AI-based Decision Support System that efficiently diagnoses mental health disorders using a streamlined set of assessment questions and advanced analytics.',
    slug: 'ai-decision-support-mental-health',
    image: blogImg6.src,
    author: 'NavixAI',
    authorAvatar: navixSquareLogo.src,
  },
];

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
