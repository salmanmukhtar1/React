// =====================================
// SERVER STATE WITH RTK QUERY
// =====================================

// WHAT YOU WILL LEARN
// - How a query library loads, caches and shares server data
// - How to keep the cache correct after a change
// - Optimistic updates
//
// WHAT IS IT?
// RTK Query is part of Redux Toolkit. You describe your endpoints, and it creates hooks with cache,
// loading, errors and reload. TanStack Query is another popular library with the same ideas.
// Read postsApi.ts first.
//
// HOW IT WORKS
// useGetPostsQuery() -> in the cache? show it : load it
// Two components ask for the same data -> one request
// A mutation with invalidatesTags: ["Post"] -> all queries with this tag load again
//
// WHY IT MATTERS
// Compare it with the thunk in ch9: no status, no error field, no reducer. For server data this is
// less code and fewer bugs.

import { useState } from "react";
import { configureStore } from "@reduxjs/toolkit";
import { Provider } from "react-redux";
import { serverSettings } from "./fakeServer";
import { postsApi, useAddPostMutation, useGetPostsQuery, useLikePostMutation } from "./postsApi";

function createStore() {
  return configureStore({
    reducer: { [postsApi.reducerPath]: postsApi.reducer },
    middleware: (getDefault) => getDefault().concat(postsApi.middleware),
  });
}

function PostCount() {
  const { data = [] } = useGetPostsQuery(); // the same query, no second request
  return <p>{data.length} posts</p>;
}

function Posts() {
  // isLoading: the first time, no data yet.  isFetching: loading again, the old data is still there.
  const { data: posts, isLoading, isFetching, isError, refetch } = useGetPostsQuery();
  const [likePost, like] = useLikePostMutation();

  if (isLoading) return <p role="status">Loading...</p>;
  if (isError || !posts) return <button onClick={refetch}>Error. Try again</button>;

  return (
    <>
      <ul style={{ opacity: isFetching ? 0.5 : 1 }}>
        {posts.map((post) => (
          <li key={post.id}>
            {post.title}
            <button onClick={() => likePost(post.id)} aria-label={`${post.likes} likes. Like ${post.title}`}>
              ♥ {post.likes}
            </button>
          </li>
        ))}
      </ul>
      {like.isError && <p role="alert">The like was not saved.</p>}
    </>
  );
}

function AddPost() {
  const [addPost, { isLoading }] = useAddPostMutation();
  return (
    <form
      action={async (data) => {
        await addPost(String(data.get("title")));
      }}
    >
      <label>
        New post <input name="title" required />
      </label>
      <button type="submit" disabled={isLoading}>
        {isLoading ? "Saving..." : "Add"}
      </button>
    </form>
  );
}

function RtkQueryLesson() {
  const [store] = useState(createStore);
  const [fail, setFail] = useState(false);

  function changeFail(checked: boolean) {
    setFail(checked);
    serverSettings.failWrites = checked;
  }

  return (
    <Provider store={store}>
      <section className="demo">
        <h2>Posts</h2>
        <label>
          <input type="checkbox" checked={fail} onChange={(event) => changeFail(event.target.checked)} />
          The server refuses changes (then like a post and watch the number)
        </label>
        <PostCount />
        <Posts />
        <AddPost />
      </section>
    </Provider>
  );
}

export default RtkQueryLesson;

// =====================================
// MORE OPTIONS
// =====================================

// pollingInterval: 30000                 load again every 30 seconds
// refetchOnFocus, refetchOnReconnect     needs setupListeners(store.dispatch)
// skip: !userId                          wait until you have the id
// selectFromResult                       render only when a part of the data changes

// =====================================
// WHEN OPTIMISTIC?
// =====================================

// Good: like, checkbox, reorder. It almost always works, and going back does not hurt.
// Not good: payment, delete an account. Wait for the server and show it clearly.

// =====================================
// EXPECTED RESULT
// =====================================

// - A like changes the number at once, before the server answers.
// - If the server refuses, the number goes back and you see "The like was not saved."
// - A new post changes the list AND the number of posts. Nobody wrote code to connect them.

// =====================================
// COMMON MISTAKES AND DEBUGGING
// =====================================

// - Copying the data into useState. Now you have two truths. Use the data from the hook.
// - Forgetting the middleware. Then cache and tags do not work.
// - One createApi for every endpoint. Use one per server, or tags cannot see each other.
// - A full page spinner for isFetching. Use isLoading for that.
// - Debugging: Redux DevTools shows every query with its status and its subscribers.

// =====================================
// EXERCISES
// =====================================

// 1. Turn on "refuses changes" and like a post. Explain what you see.
// 2. Add an endpoint getPost(id) with the tag { type: "Post", id }.
// 3. Replace fakeServer with fetchBaseQuery and the REST API of JavaScript ch45.

// =====================================
// CHECKLIST
// =====================================

// [ ] I can explain cache, tags and invalidation
// [ ] I can write an optimistic update that can go back
// [ ] I know the difference between isLoading and isFetching
