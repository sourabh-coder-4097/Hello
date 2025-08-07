import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Navigation from "@/components/Navigation";
import BlogCard from "@/components/BlogCard";
import { Search, BookOpen, Clock } from "lucide-react";
import type { BlogPost } from "@shared/schema";

export default function Blog() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const { data: blogPosts = [], isLoading } = useQuery<BlogPost[]>({
    queryKey: ['/api/blog/posts'],
  });

  const filteredPosts = blogPosts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         post.excerpt?.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = !selectedCategory || post.category === selectedCategory;
    return matchesSearch && matchesCategory && post.published;
  });

  const categories = [...new Set(blogPosts.map(post => post.category))];

  const featuredPost = blogPosts.find(post => post.published) || null;
  const recentPosts = filteredPosts.slice(featuredPost ? 1 : 0);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navigation />
        <div className="pt-24 pb-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="animate-pulse">
              <div className="h-8 bg-gray-200 rounded w-1/4 mb-4"></div>
              <div className="h-4 bg-gray-200 rounded w-1/2 mb-8"></div>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="bg-white rounded-xl p-6">
                    <div className="h-4 bg-gray-200 rounded mb-4"></div>
                    <div className="h-6 bg-gray-200 rounded mb-2"></div>
                    <div className="h-4 bg-gray-200 rounded"></div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      <div className="pt-24 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center bg-blue-100 text-blue-800 text-sm font-medium px-4 py-2 rounded-full mb-6">
              <BookOpen className="w-4 h-4 mr-2" />
              MicroSaaS Fast Blog
            </div>
            <h1 className="text-4xl font-bold text-gray-900 mb-4" data-testid="text-blog-title">
              Learn, Build, and Launch Faster
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Expert guides, tutorials, and insights to help you build and launch your SaaS faster
            </p>
          </div>

          {/* Search and Filters */}
          <div className="mb-12">
            <div className="flex flex-col md:flex-row gap-4 mb-6">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <Input
                  type="text"
                  placeholder="Search articles..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                  data-testid="input-search"
                />
              </div>
              <div className="flex items-center space-x-2">
                <Button
                  variant={selectedCategory === null ? "default" : "outline"}
                  onClick={() => setSelectedCategory(null)}
                  size="sm"
                  data-testid="button-all-categories"
                >
                  All
                </Button>
                {categories.map((category) => (
                  <Button
                    key={category}
                    variant={selectedCategory === category ? "default" : "outline"}
                    onClick={() => setSelectedCategory(category)}
                    size="sm"
                    data-testid={`button-category-${category.toLowerCase()}`}
                  >
                    {category}
                  </Button>
                ))}
              </div>
            </div>
          </div>

          {/* Featured Post */}
          {featuredPost && !searchQuery && !selectedCategory && (
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Featured Article</h2>
              <Card className="overflow-hidden shadow-xl hover:shadow-2xl transition-shadow">
                <div className="grid lg:grid-cols-2 gap-0">
                  {featuredPost.featuredImage && (
                    <div className="relative h-64 lg:h-auto">
                      <img 
                        src={featuredPost.featuredImage} 
                        alt={featuredPost.title}
                        className="w-full h-full object-cover"
                        data-testid="img-featured-post"
                      />
                    </div>
                  )}
                  <CardContent className="p-8 lg:p-12">
                    <Badge className="mb-4 bg-purple-100 text-purple-800 hover:bg-purple-100">
                      Featured
                    </Badge>
                    <h3 className="text-3xl font-bold text-gray-900 mb-4 hover:text-blue-600 transition-colors">
                      {featuredPost.title}
                    </h3>
                    <p className="text-gray-600 mb-6 text-lg" data-testid="text-featured-excerpt">
                      {featuredPost.excerpt}
                    </p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <Badge variant="secondary">
                          {featuredPost.category}
                        </Badge>
                        {featuredPost.readTime && (
                          <div className="flex items-center text-gray-500">
                            <Clock className="w-4 h-4 mr-1" />
                            <span className="text-sm">{featuredPost.readTime} min read</span>
                          </div>
                        )}
                      </div>
                      <Button 
                        onClick={() => window.location.href = `/blog/${featuredPost.slug}`}
                        className="gradient-primary text-white"
                        data-testid="button-read-featured"
                      >
                        Read Article →
                      </Button>
                    </div>
                  </CardContent>
                </div>
              </Card>
            </div>
          )}

          {/* Blog Posts Grid */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              {searchQuery || selectedCategory ? 'Search Results' : 'Latest Articles'}
              <span className="text-sm font-normal text-gray-500 ml-2">
                ({filteredPosts.length} article{filteredPosts.length !== 1 ? 's' : ''})
              </span>
            </h2>

            {recentPosts.length > 0 ? (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {recentPosts.map((post) => (
                  <BlogCard key={post.id} post={post} />
                ))}
              </div>
            ) : (
              <Card className="text-center py-12">
                <CardContent>
                  <Search className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    {searchQuery || selectedCategory ? 'No articles found' : 'No articles yet'}
                  </h3>
                  <p className="text-gray-600">
                    {searchQuery || selectedCategory 
                      ? 'Try adjusting your search or filter criteria'
                      : 'Check back soon for expert guides and tutorials!'
                    }
                  </p>
                  {(searchQuery || selectedCategory) && (
                    <Button 
                      variant="outline" 
                      onClick={() => {
                        setSearchQuery("");
                        setSelectedCategory(null);
                      }}
                      className="mt-4"
                      data-testid="button-clear-filters"
                    >
                      Clear Filters
                    </Button>
                  )}
                </CardContent>
              </Card>
            )}
          </div>

          {/* Newsletter Signup */}
          <Card className="bg-gradient-to-r from-blue-600 to-purple-600 text-white">
            <CardContent className="text-center py-12">
              <h3 className="text-2xl font-bold mb-4">Stay Updated</h3>
              <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
                Get the latest articles and SaaS building tips delivered to your inbox
              </p>
              <div className="max-w-md mx-auto flex gap-4">
                <Input
                  type="email"
                  placeholder="Enter your email"
                  className="bg-white/10 border-white/20 placeholder-blue-200 text-white"
                  data-testid="input-newsletter-email"
                />
                <Button 
                  className="bg-white text-blue-600 hover:bg-gray-100"
                  data-testid="button-subscribe-newsletter"
                >
                  Subscribe
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
