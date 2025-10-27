'use client';
import { format } from 'date-fns';
import type { Article } from '../data/articles';
import '../styles/articles.css';

type ArticleContentProps = {
  article: Article;
};

export function ArticleContent({ article }: ArticleContentProps) {
  return (
    <div className='relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-4 py-20 md:px-8 bg-neutral-50'>
      <div className='mx-auto w-full max-w-3xl px-4 py-20 md:px-8 space-y-12'>
        <img
          src={article.image}
          alt={article.title}
          className='h-60 w-full rounded-3xl object-cover md:h-[30rem]'
        />
        <div className='space-y-4'>
          <h2 className='text-2xl font-bold tracking-tight text-black'>
            {article.title}
          </h2>
          <div className='flex items-center'>
            <img
              src={article.authorAvatar}
              alt={article.author}
              className='h-5 w-5 rounded-full'
            />
            <p className='pl-2 text-sm text-neutral-600'>{article.author}</p>
            <div className='mx-2 h-1 w-1 rounded-full bg-neutral-200' />
            <p className='pl-1 text-sm text-neutral-600'>
              {format(new Date(article.date), 'LLLL d, yyyy')}
            </p>
          </div>
        </div>
        <div
          className='article-prose'
          dangerouslySetInnerHTML={{ __html: article.content }}
        ></div>
      </div>
    </div>
  );
}
