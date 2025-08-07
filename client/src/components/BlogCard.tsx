import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import type { BlogPost } from "@shared/schema";

interface BlogCardProps {
  post: BlogPost;
}

export default function BlogCard({ post }: BlogCardProps) {
  const formatDate = (date: Date | null) => {
    if (!date) return '';
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow" data-testid={`card-blog-${post.id}`}>
      {post.featuredImage && (
        <img 
          src={post.featuredImage} 
          alt={post.title}
          className="w-full h-48 object-cover"
          data-testid={`img-blog-${post.id}`}
        />
      )}
      <CardContent className="p-6">
        <div className="flex items-center space-x-2 mb-3">
          <Badge variant="secondary" data-testid={`badge-category-${post.id}`}>
            {post.category}
          </Badge>
          {post.readTime && (
            <span className="text-gray-500 text-sm" data-testid={`text-readtime-${post.id}`}>
              {post.readTime} min read
            </span>
          )}
        </div>
        <h3 className="text-xl font-bold text-gray-900 mb-3 hover:text-blue-600 transition-colors cursor-pointer">
          <Link href={`/blog/${post.slug}`} data-testid={`link-blog-${post.id}`}>
            {post.title}
          </Link>
        </h3>
        <p className="text-gray-600 mb-4" data-testid={`text-excerpt-${post.id}`}>
          {post.excerpt}
        </p>
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-500" data-testid={`text-date-${post.id}`}>
            {formatDate(post.publishedAt)}
          </span>
          <Link href={`/blog/${post.slug}`}>
            <Button variant="ghost" size="sm" data-testid={`button-readmore-${post.id}`}>
              Read more →
            </Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
