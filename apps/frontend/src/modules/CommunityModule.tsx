import { FormEvent, useMemo, useState } from "react";

type MediaSourceType = "instagram" | "youtube" | "astrobin" | "generic";

type MediaPreviewMetadata = {
  title?: string;
  thumbnailUrl?: string;
  description?: string;
};

type MediaComment = {
  id: string;
  text: string;
  createdAt: string;
};

type MediaStarRating = {
  id: string;
  stars: number;
  createdAt: string;
};

type MediaPost = {
  id: string;
  sourceType: MediaSourceType;
  sourceUrl: string;
  caption?: string;
  previewMetadata: MediaPreviewMetadata;
  createdAt: string;
  comments: MediaComment[];
  starRatings: MediaStarRating[];
};

const PAGE_SIZE = 4;

function detectSourceType(rawUrl: string): MediaSourceType {
  try {
    const url = new URL(rawUrl);
    const host = url.hostname.toLowerCase();
    if (host.includes("instagram.com")) return "instagram";
    if (host.includes("youtube.com") || host === "youtu.be") return "youtube";
    if (host.includes("astrobin.com")) return "astrobin";
  } catch (error) {
    return "generic";
  }
  return "generic";
}

function extractYouTubeId(url: URL) {
  if (url.hostname === "youtu.be") {
    return url.pathname.replace("/", "").trim() || null;
  }
  const id = url.searchParams.get("v");
  return id && id.length > 0 ? id : null;
}

function buildPreview(sourceType: MediaSourceType, rawUrl: string): MediaPreviewMetadata {
  try {
    const url = new URL(rawUrl);
    if (sourceType === "youtube") {
      const id = extractYouTubeId(url);
      if (id) {
        return {
          title: "YouTube video",
          thumbnailUrl: `https://img.youtube.com/vi/${id}/hqdefault.jpg`
        };
      }
    }
  } catch (error) {
    return {};
  }
  return {};
}

function getEmbedUrl(post: MediaPost) {
  try {
    const url = new URL(post.sourceUrl);
    if (post.sourceType === "instagram") {
      return `${url.origin}${url.pathname}embed`;
    }
    if (post.sourceType === "youtube") {
      const id = extractYouTubeId(url);
      return id ? `https://www.youtube.com/embed/${id}` : null;
    }
  } catch (error) {
    return null;
  }
  return null;
}

function averageStars(ratings: MediaStarRating[]) {
  if (ratings.length === 0) return 0;
  const sum = ratings.reduce((acc, rating) => acc + rating.stars, 0);
  return Math.round((sum / ratings.length) * 10) / 10;
}

export default function CommunityModule() {
  const [posts, setPosts] = useState<MediaPost[]>([
    {
      id: "media_1",
      sourceType: "youtube",
      sourceUrl: "https://www.youtube.com/watch?v=V4o7amcr1mE",
      caption: "Wide field Milky Way tutorial",
      previewMetadata: {
        title: "YouTube video",
        thumbnailUrl: "https://img.youtube.com/vi/V4o7amcr1mE/hqdefault.jpg"
      },
      createdAt: new Date().toISOString(),
      comments: [{ id: "comment_1", text: "Great workflow.", createdAt: new Date().toISOString() }],
      starRatings: [{ id: "rating_1", stars: 5, createdAt: new Date().toISOString() }]
    },
    {
      id: "media_2",
      sourceType: "instagram",
      sourceUrl: "https://www.instagram.com/p/Cx6dU1xqk2t/",
      caption: "Lunar surface study",
      previewMetadata: { title: "Instagram post" },
      createdAt: new Date().toISOString(),
      comments: [],
      starRatings: []
    }
  ]);

  const [formState, setFormState] = useState({ sourceUrl: "", caption: "" });
  const [commentDrafts, setCommentDrafts] = useState<Record<string, string>>({});
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const detectedSource = useMemo(() => detectSourceType(formState.sourceUrl), [formState.sourceUrl]);
  const visiblePosts = posts.slice(0, visibleCount);

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (!formState.sourceUrl.trim()) {
      return;
    }
    const sourceType = detectSourceType(formState.sourceUrl.trim());
    const previewMetadata = buildPreview(sourceType, formState.sourceUrl.trim());
    const newPost: MediaPost = {
      id: `media_${Date.now()}`,
      sourceType,
      sourceUrl: formState.sourceUrl.trim(),
      caption: formState.caption.trim() || undefined,
      previewMetadata,
      createdAt: new Date().toISOString(),
      comments: [],
      starRatings: []
    };
    setPosts((current) => [newPost, ...current]);
    setFormState({ sourceUrl: "", caption: "" });
  }

  function handleAddComment(postId: string) {
    const text = commentDrafts[postId];
    if (!text) return;
    setPosts((current) =>
      current.map((post) => {
        if (post.id !== postId) return post;
        const newComment: MediaComment = {
          id: `comment_${Date.now()}`,
          text,
          createdAt: new Date().toISOString()
        };
        return { ...post, comments: [...post.comments, newComment] };
      })
    );
    setCommentDrafts((current) => ({ ...current, [postId]: "" }));
  }

  function handleAddRating(postId: string, stars: number) {
    setPosts((current) =>
      current.map((post) => {
        if (post.id !== postId) return post;
        const newRating: MediaStarRating = {
          id: `rating_${Date.now()}`,
          stars,
          createdAt: new Date().toISOString()
        };
        return { ...post, starRatings: [...post.starRatings, newRating] };
      })
    );
  }

  return (
    <div className="grid grid--two">
      <section className="panel">
        <h2>Media Submission</h2>
        <form className="form-grid" onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Paste a supported media URL"
            value={formState.sourceUrl}
            onChange={(event) => setFormState({ ...formState, sourceUrl: event.target.value })}
          />
          <input
            type="text"
            placeholder="Caption (optional)"
            value={formState.caption}
            onChange={(event) => setFormState({ ...formState, caption: event.target.value })}
          />
          <div className="media-source">Detected: {detectedSource.toUpperCase()}</div>
          <button className="primary" type="submit">
            Register Media
          </button>
        </form>
        <div className="notice">Only external embeds are supported. No file uploads.</div>
      </section>

      <section className="panel">
        <h2>Community Feed</h2>
        <div className="media-feed">
          {visiblePosts.map((post) => {
            const embedUrl = getEmbedUrl(post);
            const avgStars = averageStars(post.starRatings);
            return (
              <article className="media-card" key={post.id}>
                <div className="media-card__header">
                  <div>
                    <div className="media-card__title">{post.caption || "Astronomy capture"}</div>
                    <div className="media-card__meta">{post.sourceType.toUpperCase()}</div>
                  </div>
                  <div className="media-card__rating">{avgStars > 0 ? `${avgStars} stars` : "Unrated"}</div>
                </div>
                <div className="media-card__embed">
                  {embedUrl ? (
                    <iframe
                      src={embedUrl}
                      title={post.caption || post.sourceUrl}
                      loading="lazy"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    ></iframe>
                  ) : (
                    <div className="media-card__fallback">
                      {post.previewMetadata.thumbnailUrl ? (
                        <img src={post.previewMetadata.thumbnailUrl} alt="Preview" />
                      ) : (
                        <div className="media-card__placeholder">Embed not available</div>
                      )}
                      <a href={post.sourceUrl} target="_blank" rel="noreferrer">
                        Open source
                      </a>
                    </div>
                  )}
                </div>
                <div className="media-card__actions">
                  {[1, 2, 3, 4, 5].map((stars) => (
                    <button type="button" key={stars} onClick={() => handleAddRating(post.id, stars)}>
                      {stars}★
                    </button>
                  ))}
                </div>
                <div className="media-card__comments">
                  <div className="media-card__comment-list">
                    {post.comments.length === 0 ? (
                      <div className="media-card__empty">No comments yet.</div>
                    ) : (
                      post.comments.map((comment) => (
                        <div className="media-card__comment" key={comment.id}>
                          {comment.text}
                        </div>
                      ))
                    )}
                  </div>
                  <div className="media-card__comment-box">
                    <input
                      type="text"
                      placeholder="Add a comment"
                      value={commentDrafts[post.id] || ""}
                      onChange={(event) =>
                        setCommentDrafts((current) => ({ ...current, [post.id]: event.target.value }))
                      }
                    />
                    <button type="button" onClick={() => handleAddComment(post.id)}>
                      Send
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
        {visibleCount < posts.length && (
          <button className="primary" type="button" onClick={() => setVisibleCount(visibleCount + PAGE_SIZE)}>
            Load more
          </button>
        )}
      </section>
    </div>
  );
}
