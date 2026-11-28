import { usePostsStore, type PostsStore } from './postStore';

const selectPosts = (state: PostsStore) => state.posts;
const selectIsLoading = (state: PostsStore) => state.isLoading;
const selectError = (state: PostsStore) => state.error;
const selectFetchPosts = (state: PostsStore) => state.fetchPosts;
const selectCreatePost = (state: PostsStore) => state.createPost;
const selectUpdatePost = (state: PostsStore) => state.updatePost;
const selectDeletePost = (state: PostsStore) => state.deletePost;

export const usePostsList = () => usePostsStore(selectPosts);
export const usePostsLoading = () => usePostsStore(selectIsLoading);
export const usePostsError = () => usePostsStore(selectError);
export const useFetchPosts = () => usePostsStore(selectFetchPosts);
export const useCreatePost = () => usePostsStore(selectCreatePost);
export const useUpdatePost = () => usePostsStore(selectUpdatePost);
export const useDeletePost = () => usePostsStore(selectDeletePost);

export const usePostsActions = () => ({
  fetchPosts: useFetchPosts(),
  createPost: useCreatePost(),
  updatePost: useUpdatePost(),
  deletePost: useDeletePost(),
});
