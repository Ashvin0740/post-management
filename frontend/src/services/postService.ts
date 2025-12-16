import api from './api';

export interface CreatePostDto {
  title: string;
  description: string;
  image: string;
}

export interface PostLike {
  Id: number;
  Name: string;
}

export interface Post {
  id: number;
  Title: string;
  Description: string;
  Image: string;
  Likes: {
    TotalLikes: number;
    RecentLikedBy: PostLike[];
  };
  createdAt: string;
  updatedAt: string;
}

export const postService = {
  getAll: async (): Promise<Post[]> => {
    const response = await api.get<Post[]>('/posts');
    return response.data;
  },

  getById: async (id: number): Promise<Post> => {
    const response = await api.get<Post>(`/posts/${id}`);
    return response.data;
  },

  create: async (data: CreatePostDto): Promise<Post> => {
    const response = await api.post<Post>('/posts', data);
    return response.data;
  },

  like: async (id: number): Promise<Post> => {
    const response = await api.post<Post>(`/posts/${id}/like`);
    return response.data;
  },

  unlike: async (id: number): Promise<Post> => {
    const response = await api.delete<Post>(`/posts/${id}/like`);
    return response.data;
  },
};
