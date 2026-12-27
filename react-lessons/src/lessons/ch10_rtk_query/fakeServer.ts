// A small server in memory. It answers after 500ms, and can fail.
export interface Post {
  id: number;
  title: string;
  likes: number;
}

const posts: Post[] = [
  { id: 1, title: "Town wins the final", likes: 10 },
  { id: 2, title: "New coach for City", likes: 4 },
];

export const serverSettings = { failWrites: false, requests: 0 };

export interface FakeRequest {
  url: string;
  method?: "GET" | "POST";
  body?: unknown;
}

export async function fakeServer({ url, method = "GET", body }: FakeRequest): Promise<{ data: unknown } | { error: string }> {
  serverSettings.requests++;
  await new Promise((resolve) => setTimeout(resolve, 500));
  if (method === "POST" && serverSettings.failWrites) return { error: "The server said no" };

  if (url === "/posts" && method === "GET") return { data: structuredClone(posts) };
  if (url === "/posts" && method === "POST") {
    const post = { id: posts.length + 1, title: String((body as { title: string }).title), likes: 0 };
    posts.push(post);
    return { data: structuredClone(post) };
  }

  const like = url.match(/^\/posts\/(\d+)\/like$/);
  const post = posts.find((item) => item.id === Number(like?.[1]));
  if (!post) return { error: "Not found" };
  post.likes++;
  return { data: structuredClone(post) };
}
