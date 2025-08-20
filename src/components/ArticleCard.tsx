import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

interface ArticleCardProps {
  title: string;
  excerpt: string;
  date: string;
  image: string;
  slug: string;
  featured?: boolean;
}

export const ArticleCard = ({ 
  title, 
  excerpt, 
  date, 
  image, 
  slug, 
  featured = false 
}: ArticleCardProps) => {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  if (featured) {
    return (
      <article className="news-card p-6 mb-8 fade-in">
        <div className="flex flex-col lg:flex-row gap-6">
          <div className="lg:w-2/5">
            <img 
              src={image} 
              alt={title}
              className="w-full h-64 lg:h-48 object-cover rounded-lg"
            />
          </div>
          <div className="lg:w-3/5 flex flex-col justify-between">
            <div>
              <h1 className="text-headline mb-3 text-text-primary">
                <Link to={`/article/${slug}`} className="news-link">
                  {title}
                </Link>
              </h1>
              <p className="text-article-meta mb-3">{formatDate(date)}</p>
              <p className="text-article-excerpt mb-4 line-clamp-3">
                {excerpt}
              </p>
            </div>
            <Button 
              asChild 
              className="self-start bg-news-primary hover:bg-news-primary/90 text-news-primary-foreground"
            >
              <Link to={`/article/${slug}`}>
                Read more
              </Link>
            </Button>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="news-card p-6 mb-6 fade-in-delayed">
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="sm:w-2/5">
          <img 
            src={image} 
            alt={title}
            className="w-full h-48 sm:h-32 object-cover rounded-lg"
          />
        </div>
        <div className="sm:w-3/5 flex flex-col justify-between">
          <div>
            <h2 className="text-article-title mb-2 text-text-primary">
              <Link to={`/article/${slug}`} className="news-link">
                {title}
              </Link>
            </h2>
            <p className="text-article-meta mb-2">{formatDate(date)}</p>
            <p className="text-article-excerpt mb-3 line-clamp-2">
              {excerpt}
            </p>
          </div>
          <Button 
            asChild 
            size="sm"
            className="self-start bg-news-primary hover:bg-news-primary/90 text-news-primary-foreground"
          >
            <Link to={`/article/${slug}`}>
              Read more
            </Link>
          </Button>
        </div>
      </div>
    </article>
  );
};