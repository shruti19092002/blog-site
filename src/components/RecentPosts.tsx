import { Link } from "react-router-dom";

interface RecentPost {
  title: string;
  date: string;
  image: string;
  slug: string;
}

interface RecentPostsProps {
  posts: RecentPost[];
}

export const RecentPosts = ({ posts }: RecentPostsProps) => {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <aside className="bg-card rounded-lg border border-border p-6 sticky top-6">
      <h2 className="text-xl font-bold mb-6 text-text-primary">Recent Posts</h2>
      
      <div className="space-y-4">
        {posts.map((post, index) => (
          <article 
            key={post.slug}
            className="flex gap-3 pb-4 border-b border-border last:border-b-0 last:pb-0 group"
          >
            <div className="w-16 h-16 flex-shrink-0">
              <img 
                src={post.image} 
                alt={post.title}
                className="w-full h-full object-cover rounded-md group-hover:opacity-80 transition-opacity"
              />
            </div>
            
            <div className="flex-1 min-w-0">
              <h3 className="text-sm font-medium text-text-primary leading-snug mb-1 line-clamp-2">
                <Link 
                  to={`/article/${post.slug}`} 
                  className="news-link hover:underline"
                >
                  {post.title}
                </Link>
              </h3>
              <p className="text-xs text-text-muted">
                {formatDate(post.date)}
              </p>
            </div>
          </article>
        ))}
      </div>
    </aside>
  );
};