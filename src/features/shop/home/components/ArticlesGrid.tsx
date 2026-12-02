import type { 
  IArticlePublic 
} from '@/features/shop/interfaces/articles.dto'
import { ArticleCard } from '@/features/shop/home/components/ArticleCard';

import '@/features/shop/home/styles/components/articles-grid.css';

interface ArticlesGridProps {
  articles: IArticlePublic[];
}

export const ArticlesGrid = ({ articles }: ArticlesGridProps) => {
  return (
    <div className='articles-grid'>
      {
        articles.map( (article) => (
          <ArticleCard article={ article } key={ article.id }/>
        ))
      }
    </div>
  )
}