import { PostCard } from "@/components/cards/post-card";
import type { Post } from "@/types/content";

interface PostGridProps {
  posts: Post[];
  level?: 2 | 3;
}

export function PostGrid({ posts, level }: PostGridProps) {
  return (
    <div className="row cs-blog-items">
      {posts.map((post) => (
        <div key={post.slug} className="col-lg-4 col-sm-6">
          <PostCard post={post} level={level} />
        </div>
      ))}
    </div>
  );
}
