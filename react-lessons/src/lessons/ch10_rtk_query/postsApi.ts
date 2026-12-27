import { createApi } from "@reduxjs/toolkit/query/react";
import { fakeServer } from "./fakeServer";
import type { Post } from "./fakeServer";

// In a real app: baseQuery: fetchBaseQuery({ baseUrl: "https://api.example.com" })
export const postsApi = createApi({
  reducerPath: "postsApi",
  baseQuery: fakeServer,
  tagTypes: ["Post"],
  keepUnusedDataFor: 60, // seconds in the cache after the last component is gone
  endpoints: (build) => ({
    getPosts: build.query<Post[], void>({
      query: () => ({ url: "/posts" }),
      providesTags: ["Post"], // "this answer contains posts"
    }),

    // SYNCHRONIZATION with tags: after the change, everything with the tag is loaded again
    addPost: build.mutation<Post, string>({
      query: (title) => ({ url: "/posts", method: "POST", body: { title } }),
      invalidatesTags: (_result, error) => (error ? [] : ["Post"]),
    }),

    // OPTIMISTIC UPDATE: change the cache first, and go back if the server says no
    likePost: build.mutation<Post, number>({
      query: (id) => ({ url: `/posts/${id}/like`, method: "POST" }),
      async onQueryStarted(id, { dispatch, queryFulfilled }) {
        const change = dispatch(
          postsApi.util.updateQueryData("getPosts", undefined, (posts) => {
            const post = posts.find((item) => item.id === id);
            if (post) post.likes++;
          })
        );
        try {
          await queryFulfilled;
        } catch {
          change.undo();
        }
      },
    }),
  }),
});

export const { useGetPostsQuery, useAddPostMutation, useLikePostMutation } = postsApi;
