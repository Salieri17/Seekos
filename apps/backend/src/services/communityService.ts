import { MediaComment, MediaPost, MediaPreviewMetadata, MediaSourceType, MediaStarRating } from "@seekos/shared";
import { UserScopedRepo } from "../repositories/userScopedRepo";
import { stores } from "../storage/memoryStore";
import { generateId } from "../utils/id";

const repo = new UserScopedRepo<MediaPost>(stores.community, "media");

const ALLOWED_HOSTS = new Set([
  "www.instagram.com",
  "instagram.com",
  "www.youtube.com",
  "youtube.com",
  "youtu.be",
  "www.astrobin.com",
  "astrobin.com"
]);

export function listPosts(userId: string) {
  return repo.list(userId);
}

export function getPost(userId: string, id: string) {
  return repo.get(userId, id);
}

export function createPost(userId: string, data: Omit<MediaPost, "id" | "userId">) {
  return repo.create(userId, data);
}

export function updatePost(userId: string, id: string, data: Partial<Omit<MediaPost, "id" | "userId">>) {
  return repo.update(userId, id, data);
}

export function deletePost(userId: string, id: string) {
  return repo.remove(userId, id);
}

function isDisallowedHost(hostname: string) {
  if (hostname === "localhost" || hostname.endsWith(".local")) {
    return true;
  }
  if (hostname.startsWith("127.")) {
    return true;
  }
  return false;
}

export function detectSourceType(url: URL): MediaSourceType {
  const host = url.hostname.toLowerCase();
  if (host.includes("instagram.com")) {
    return "instagram";
  }
  if (host.includes("youtube.com") || host === "youtu.be") {
    return "youtube";
  }
  if (host.includes("astrobin.com")) {
    return "astrobin";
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

export function buildPreviewMetadata(sourceType: MediaSourceType, url: URL): MediaPreviewMetadata {
  if (sourceType === "youtube") {
    const id = extractYouTubeId(url);
    if (id) {
      return {
        title: "YouTube video",
        thumbnailUrl: `https://img.youtube.com/vi/${id}/hqdefault.jpg`
      };
    }
  }

  if (sourceType === "instagram") {
    return {
      title: "Instagram post"
    };
  }

  if (sourceType === "astrobin") {
    return {
      title: "AstroBin image"
    };
  }

  return {};
}

export function validateMediaUrl(rawUrl: string) {
  let url: URL;
  try {
    url = new URL(rawUrl);
  } catch (error) {
    return { ok: false, error: "invalid_url" };
  }

  if (url.protocol !== "https:" && url.protocol !== "http:") {
    return { ok: false, error: "unsupported_protocol" };
  }

  if (isDisallowedHost(url.hostname.toLowerCase())) {
    return { ok: false, error: "disallowed_host" };
  }

  const sourceType = detectSourceType(url);
  if (sourceType !== "generic" && !ALLOWED_HOSTS.has(url.hostname.toLowerCase())) {
    return { ok: false, error: "unsupported_domain" };
  }

  const previewMetadata = buildPreviewMetadata(sourceType, url);
  const embedUrl = sourceType === "instagram" ? `${url.origin}${url.pathname}embed` : null;
  return { ok: true, sourceType, previewMetadata, embedUrl };
}

export function registerMediaPost(
  userId: string,
  sourceUrl: string,
  caption?: string,
  overrides?: Partial<Pick<MediaPost, "previewMetadata" | "sourceType">>
) {
  const validation = validateMediaUrl(sourceUrl);
  if (!validation.ok) {
    throw new Error(validation.error);
  }

  const post: Omit<MediaPost, "id" | "userId"> = {
    sourceUrl,
    sourceType: overrides?.sourceType ?? validation.sourceType,
    previewMetadata: overrides?.previewMetadata ?? validation.previewMetadata,
    caption,
    createdAt: new Date().toISOString(),
    comments: [],
    starRatings: []
  };

  return createPost(userId, post);
}

export function addComment(userId: string, postId: string, text: string) {
  const post = getPost(userId, postId);
  if (!post) {
    return null;
  }
  const comment: MediaComment = {
    id: generateId("comment"),
    userId,
    text,
    createdAt: new Date().toISOString()
  };
  post.comments = [...post.comments, comment];
  updatePost(userId, postId, { comments: post.comments });
  return comment;
}

export function addStarRating(userId: string, postId: string, stars: number) {
  const post = getPost(userId, postId);
  if (!post) {
    return null;
  }
  const rating: MediaStarRating = {
    id: generateId("rating"),
    userId,
    stars,
    createdAt: new Date().toISOString()
  };
  post.starRatings = [...post.starRatings, rating];
  updatePost(userId, postId, { starRatings: post.starRatings });
  return rating;
}
