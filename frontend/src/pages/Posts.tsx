import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { postService, CreatePostDto } from '../services/postService';
import { useAppSelector } from '../store/hooks';
import PostModal from '../components/PostModal';

const Posts: React.FC = () => {
  const { isAuthenticated, user } = useAppSelector((state) => state.auth);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const queryClient = useQueryClient();

  const {
    data: posts,
    isLoading,
    error,
  } = useQuery({
    queryKey: ['posts'],
    queryFn: postService.getAll,
  });

  const likeMutation = useMutation({
    mutationFn: postService.like,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['posts'] });
    },
  });

  const unlikeMutation = useMutation({
    mutationFn: postService.unlike,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['posts'] });
    },
  });

  const handleLike = (postId: number, isLiked: boolean) => {
    if (isLiked) {
      unlikeMutation.mutate(postId);
    } else {
      likeMutation.mutate(postId);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.headerTitle}>Posts</h1>
        {isAuthenticated && (
          <button
            onClick={() => setIsModalOpen(true)}
            style={styles.addButton}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = '#059669';
              e.currentTarget.style.transform = 'translateY(-2px)';
              e.currentTarget.style.boxShadow =
                '0 10px 15px -3px rgba(16, 185, 129, 0.4), 0 4px 6px -2px rgba(16, 185, 129, 0.3)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = '#10b981';
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow =
                '0 4px 6px -1px rgba(16, 185, 129, 0.3), 0 2px 4px -1px rgba(16, 185, 129, 0.2)';
            }}
          >
            ✨ Create Post
          </button>
        )}
      </div>

      {isLoading && (
        <div style={styles.loading}>
          <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>⏳</div>
          Loading posts...
        </div>
      )}
      {error && (
        <div style={styles.error}>
          <div style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>⚠️</div>
          Error loading posts. Please try again.
        </div>
      )}

      {posts && posts.length === 0 && !isLoading && (
        <div style={styles.emptyState}>
          <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📝</div>
          <div
            style={{
              fontSize: '1.5rem',
              fontWeight: '600',
              marginBottom: '0.5rem',
              color: '#374151',
            }}
          >
            No posts yet
          </div>
          <div
            style={{
              fontSize: '1rem',
              color: '#6b7280',
              marginBottom: '1.5rem',
            }}
          >
            {isAuthenticated
              ? 'Be the first to share something!'
              : 'Login to create your first post'}
          </div>
          {isAuthenticated && (
            <button
              onClick={() => setIsModalOpen(true)}
              style={styles.emptyStateButton}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#059669';
                e.currentTarget.style.transform = 'translateY(-2px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = '#10b981';
                e.currentTarget.style.transform = 'translateY(0)';
              }}
            >
              Create Your First Post
            </button>
          )}
        </div>
      )}

      {posts && posts.length > 0 && (
        <div style={styles.postsGrid}>
          {posts.map((post) => {
            const isLiked = user
              ? post.Likes.RecentLikedBy.some((like) => like.Id === user.id)
              : false;
            return (
              <div
                key={post.id}
                style={styles.postCard}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-4px)';
                  e.currentTarget.style.boxShadow =
                    '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow =
                    '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)';
                }}
              >
                <div
                  style={styles.imageContainer}
                  onMouseEnter={(e) => {
                    const img = e.currentTarget.querySelector('img');
                    if (img) {
                      img.style.transform = 'scale(1.1)';
                    }
                  }}
                  onMouseLeave={(e) => {
                    const img = e.currentTarget.querySelector('img');
                    if (img) {
                      img.style.transform = 'scale(1)';
                    }
                  }}
                >
                  <img
                    src={post.Image}
                    alt={post.Title}
                    style={styles.postImage}
                    onError={(e) => {
                      e.currentTarget.src =
                        'https://via.placeholder.com/400x250?text=No+Image';
                    }}
                  />
                </div>
                <div style={styles.postContent}>
                  <h3 style={styles.postTitle}>{post.Title}</h3>
                  <p style={styles.postDescription}>{post.Description}</p>
                  <div style={styles.postFooter}>
                    <div style={styles.likesInfo}>
                      <button
                        onClick={() => handleLike(post.id, isLiked)}
                        disabled={
                          !isAuthenticated ||
                          likeMutation.isPending ||
                          unlikeMutation.isPending
                        }
                        style={isLiked ? styles.likedButton : styles.likeButton}
                        onMouseEnter={(e) => {
                          if (!e.currentTarget.disabled) {
                            e.currentTarget.style.transform = 'scale(1.05)';
                            if (isLiked) {
                              e.currentTarget.style.backgroundColor = '#fecaca';
                            } else {
                              e.currentTarget.style.backgroundColor = '#f3f4f6';
                            }
                          }
                        }}
                        onMouseLeave={(e) => {
                          if (!e.currentTarget.disabled) {
                            e.currentTarget.style.transform = 'scale(1)';
                            if (isLiked) {
                              e.currentTarget.style.backgroundColor = '#fee2e2';
                            } else {
                              e.currentTarget.style.backgroundColor = '#f9fafb';
                            }
                          }
                        }}
                      >
                        {isLiked ? '❤️' : '🤍'} {isLiked ? 'Liked' : 'Like'} (
                        {post.Likes.TotalLikes})
                      </button>
                      {post.Likes.RecentLikedBy.length > 0 && (
                        <div style={styles.recentLikes}>
                          <span style={styles.recentLikesLabel}>
                            💖 Recent likes:
                          </span>{' '}
                          {post.Likes.RecentLikedBy.map((like, idx) => (
                            <span key={like.Id} style={styles.likeName}>
                              {like.Name}
                              {idx < post.Likes.RecentLikedBy.length - 1 &&
                                ', '}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {isModalOpen && (
        <PostModal
          onClose={() => setIsModalOpen(false)}
          onSuccess={() => {
            queryClient.invalidateQueries({ queryKey: ['posts'] });
            setIsModalOpen(false);
          }}
        />
      )}
    </div>
  );
};

const styles: { [key: string]: React.CSSProperties } = {
  container: {
    padding: '2.5rem',
    maxWidth: '1400px',
    margin: '0 auto',
    minHeight: 'calc(100vh - 200px)',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '2.5rem',
    paddingBottom: '1.5rem',
    borderBottom: '2px solid #e9ecef',
  },
  headerTitle: {
    fontSize: '2.25rem',
    fontWeight: '700',
    color: '#212529',
    margin: 0,
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',
  },
  addButton: {
    padding: '0.875rem 2rem',
    backgroundColor: '#10b981',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    fontSize: '1rem',
    fontWeight: '600',
    boxShadow:
      '0 4px 6px -1px rgba(16, 185, 129, 0.3), 0 2px 4px -1px rgba(16, 185, 129, 0.2)',
    transition: 'all 0.2s ease-in-out',
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
  },
  loading: {
    textAlign: 'center',
    padding: '4rem 2rem',
    fontSize: '1.125rem',
    color: '#6b7280',
    backgroundColor: 'white',
    borderRadius: '12px',
    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
  },
  error: {
    textAlign: 'center',
    padding: '2rem',
    color: '#dc2626',
    backgroundColor: '#fef2f2',
    borderRadius: '12px',
    border: '1px solid #fecaca',
    fontSize: '1rem',
    fontWeight: '500',
  },
  emptyState: {
    textAlign: 'center',
    padding: '4rem 2rem',
    backgroundColor: 'white',
    borderRadius: '12px',
    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
  },
  emptyStateButton: {
    padding: '0.875rem 2rem',
    backgroundColor: '#10b981',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    fontSize: '1rem',
    fontWeight: '600',
    boxShadow:
      '0 4px 6px -1px rgba(16, 185, 129, 0.3), 0 2px 4px -1px rgba(16, 185, 129, 0.2)',
    transition: 'all 0.2s ease-in-out',
  },
  postsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
    gap: '2rem',
  },
  postCard: {
    backgroundColor: 'white',
    borderRadius: '12px',
    boxShadow:
      '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
    overflow: 'hidden',
    border: '1px solid #e5e7eb',
    transition: 'all 0.3s ease-in-out',
    display: 'flex',
    flexDirection: 'column',
  },
  imageContainer: {
    width: '100%',
    height: '220px',
    overflow: 'hidden',
    backgroundColor: '#f3f4f6',
    position: 'relative',
  },
  postImage: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    transition: 'transform 0.4s ease-in-out',
  },
  postContent: {
    padding: '1.75rem',
    display: 'flex',
    flexDirection: 'column',
    flex: 1,
  },
  postTitle: {
    marginTop: 0,
    marginBottom: '0.75rem',
    color: '#111827',
    fontSize: '1.5rem',
    fontWeight: '600',
    lineHeight: '1.3',
  },
  postDescription: {
    color: '#6b7280',
    marginBottom: '1.25rem',
    lineHeight: '1.6',
    fontSize: '0.95rem',
    flex: 1,
  },
  postFooter: {
    borderTop: '1px solid #f3f4f6',
    paddingTop: '1.25rem',
    marginTop: 'auto',
  },
  likesInfo: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.75rem',
  },
  likeButton: {
    padding: '0.75rem 1.25rem',
    backgroundColor: '#f9fafb',
    border: '2px solid #e5e7eb',
    borderRadius: '8px',
    cursor: 'pointer',
    fontSize: '0.95rem',
    fontWeight: '500',
    color: '#374151',
    transition: 'all 0.2s ease-in-out',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '0.5rem',
  },
  likedButton: {
    padding: '0.75rem 1.25rem',
    backgroundColor: '#fee2e2',
    border: '2px solid #fecaca',
    borderRadius: '8px',
    cursor: 'pointer',
    fontSize: '0.95rem',
    fontWeight: '500',
    color: '#991b1b',
    transition: 'all 0.2s ease-in-out',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '0.5rem',
  },
  recentLikes: {
    fontSize: '0.875rem',
    color: '#6b7280',
    lineHeight: '1.5',
  },
  recentLikesLabel: {
    fontWeight: '500',
    color: '#374151',
  },
  likeName: {
    fontWeight: '500',
    color: '#10b981',
  },
};

export default Posts;
