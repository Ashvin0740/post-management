import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
  userService,
  CreateUserDto,
  UpdateUserDto,
} from '../services/userService';
import UserModal from '../components/UserModal';

const Users: React.FC = () => {
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [limit] = useState(10);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<{
    id: number;
    data: UpdateUserDto;
  } | null>(null);
  const queryClient = useQueryClient();

  const { data, isLoading, error } = useQuery({
    queryKey: ['users', search, page, limit],
    queryFn: () => userService.getAll({ search, page, limit }),
  });

  const deleteMutation = useMutation({
    mutationFn: userService.delete,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['users'] });
    },
  });

  const handleEdit = (
    id: number,
    currentData: { email: string; name: string }
  ) => {
    setEditingUser({ id, data: currentData });
    setIsModalOpen(true);
  };

  const handleClose = () => {
    setIsModalOpen(false);
    setEditingUser(null);
  };

  const handleDelete = (id: number) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      deleteMutation.mutate(id);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.headerTitle}>Users Management</h1>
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
          + Add User
        </button>
      </div>

      <div style={styles.searchContainer}>
        <input
          type="text"
          placeholder="🔍 Search users..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
          style={styles.searchInput}
          onFocus={(e) => {
            e.currentTarget.style.borderColor = '#10b981';
            e.currentTarget.style.boxShadow =
              '0 0 0 3px rgba(16, 185, 129, 0.1)';
          }}
          onBlur={(e) => {
            e.currentTarget.style.borderColor = '#e5e7eb';
            e.currentTarget.style.boxShadow = '0 1px 3px 0 rgba(0, 0, 0, 0.1)';
          }}
        />
      </div>

      {isLoading && (
        <div style={styles.loading}>
          <div style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>⏳</div>
          Loading users...
        </div>
      )}
      {error && (
        <div style={styles.error}>
          <div style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>⚠️</div>
          Error loading users. Please try again.
        </div>
      )}

      {data && (
        <>
          <div style={styles.tableWrapper}>
            <table style={styles.table}>
              <thead style={styles.tableHeader}>
                <tr>
                  <th style={styles.tableHeaderCell}>ID</th>
                  <th style={styles.tableHeaderCell}>Name</th>
                  <th style={styles.tableHeaderCell}>Email</th>
                  <th style={styles.tableHeaderCell}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {data.data.length === 0 ? (
                  <tr>
                    <td
                      colSpan={4}
                      style={{
                        padding: '3rem',
                        textAlign: 'center',
                        color: '#6b7280',
                      }}
                    >
                      <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>
                        👥
                      </div>
                      <div style={{ fontSize: '1.125rem', fontWeight: '500' }}>
                        No users found
                      </div>
                      <div
                        style={{ fontSize: '0.875rem', marginTop: '0.5rem' }}
                      >
                        {search
                          ? 'Try adjusting your search query'
                          : 'Get started by adding your first user'}
                      </div>
                    </td>
                  </tr>
                ) : (
                  data.data.map((user, index) => (
                    <tr
                      key={user.id}
                      style={{
                        ...styles.tableRow,
                        backgroundColor: index % 2 === 0 ? 'white' : '#f9fafb',
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.backgroundColor = '#f3f4f6';
                        e.currentTarget.style.boxShadow =
                          'inset 0 0 0 1px #e5e7eb';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.backgroundColor =
                          index % 2 === 0 ? 'white' : '#f9fafb';
                        e.currentTarget.style.boxShadow = 'none';
                      }}
                    >
                      <td
                        style={{ ...styles.tableCell, ...styles.tableCellId }}
                      >
                        {user.id}
                      </td>
                      <td
                        style={{ ...styles.tableCell, ...styles.tableCellName }}
                      >
                        {user.name}
                      </td>
                      <td
                        style={{
                          ...styles.tableCell,
                          ...styles.tableCellEmail,
                        }}
                      >
                        {user.email}
                      </td>
                      <td
                        style={{
                          ...styles.tableCell,
                          ...styles.tableCellActions,
                        }}
                      >
                        <button
                          onClick={() =>
                            handleEdit(user.id, {
                              email: user.email,
                              name: user.name,
                            })
                          }
                          style={styles.editButton}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.backgroundColor = '#2563eb';
                            e.currentTarget.style.transform =
                              'translateY(-1px)';
                            e.currentTarget.style.boxShadow =
                              '0 4px 6px -1px rgba(59, 130, 246, 0.4)';
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.backgroundColor = '#3b82f6';
                            e.currentTarget.style.transform = 'translateY(0)';
                            e.currentTarget.style.boxShadow =
                              '0 1px 2px 0 rgba(59, 130, 246, 0.3)';
                          }}
                        >
                          ✏️ Edit
                        </button>
                        <button
                          onClick={() => handleDelete(user.id)}
                          style={styles.deleteButton}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.backgroundColor = '#dc2626';
                            e.currentTarget.style.transform =
                              'translateY(-1px)';
                            e.currentTarget.style.boxShadow =
                              '0 4px 6px -1px rgba(239, 68, 68, 0.4)';
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.backgroundColor = '#ef4444';
                            e.currentTarget.style.transform = 'translateY(0)';
                            e.currentTarget.style.boxShadow =
                              '0 1px 2px 0 rgba(239, 68, 68, 0.3)';
                          }}
                        >
                          🗑️ Delete
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          <div style={styles.pagination}>
            <button
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1}
              style={page === 1 ? styles.pageButtonDisabled : styles.pageButton}
              onMouseEnter={(e) => {
                if (page !== 1) {
                  e.currentTarget.style.backgroundColor = '#f3f4f6';
                  e.currentTarget.style.borderColor = '#10b981';
                  e.currentTarget.style.color = '#10b981';
                  e.currentTarget.style.transform = 'translateY(-1px)';
                }
              }}
              onMouseLeave={(e) => {
                if (page !== 1) {
                  e.currentTarget.style.backgroundColor = 'white';
                  e.currentTarget.style.borderColor = '#e5e7eb';
                  e.currentTarget.style.color = '#374151';
                  e.currentTarget.style.transform = 'translateY(0)';
                }
              }}
            >
              ← Previous
            </button>
            <span style={styles.pageInfo}>
              Page {page} of {data.totalPages} (Total: {data.total})
            </span>
            <button
              onClick={() => setPage((p) => p + 1)}
              disabled={page >= data.totalPages}
              style={
                page >= data.totalPages
                  ? styles.pageButtonDisabled
                  : styles.pageButton
              }
              onMouseEnter={(e) => {
                if (page < data.totalPages) {
                  e.currentTarget.style.backgroundColor = '#f3f4f6';
                  e.currentTarget.style.borderColor = '#10b981';
                  e.currentTarget.style.color = '#10b981';
                  e.currentTarget.style.transform = 'translateY(-1px)';
                }
              }}
              onMouseLeave={(e) => {
                if (page < data.totalPages) {
                  e.currentTarget.style.backgroundColor = 'white';
                  e.currentTarget.style.borderColor = '#e5e7eb';
                  e.currentTarget.style.color = '#374151';
                  e.currentTarget.style.transform = 'translateY(0)';
                }
              }}
            >
              Next →
            </button>
          </div>
        </>
      )}

      {isModalOpen && (
        <UserModal
          user={editingUser}
          onClose={handleClose}
          onSuccess={() => {
            queryClient.invalidateQueries({ queryKey: ['users'] });
            handleClose();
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
  searchContainer: {
    marginBottom: '2rem',
    position: 'relative',
  },
  searchInput: {
    width: '100%',
    padding: '1rem 1rem 1rem 3rem',
    border: '2px solid #e5e7eb',
    borderRadius: '10px',
    fontSize: '1rem',
    maxWidth: '450px',
    backgroundColor: 'white',
    transition: 'all 0.2s ease-in-out',
    boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)',
  },
  tableWrapper: {
    backgroundColor: 'white',
    borderRadius: '12px',
    boxShadow:
      '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
    overflow: 'hidden',
    border: '1px solid #e5e7eb',
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
    backgroundColor: 'white',
  },
  tableHeader: {
    backgroundColor: '#f8f9fa',
    borderBottom: '2px solid #e9ecef',
  },
  tableHeaderCell: {
    padding: '1.25rem 1.5rem',
    textAlign: 'left',
    fontWeight: '600',
    fontSize: '0.875rem',
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
    color: '#6b7280',
    borderBottom: '2px solid #e9ecef',
  },
  tableRow: {
    borderBottom: '1px solid #f3f4f6',
    transition: 'all 0.15s ease-in-out',
    cursor: 'default',
  },
  tableCell: {
    padding: '1.25rem 1.5rem',
    color: '#374151',
    fontSize: '0.95rem',
  },
  tableCellId: {
    fontWeight: '600',
    color: '#6b7280',
  },
  tableCellName: {
    fontWeight: '500',
    color: '#111827',
  },
  tableCellEmail: {
    color: '#6b7280',
  },
  tableCellActions: {
    display: 'flex',
    gap: '0.75rem',
    alignItems: 'center',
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
  editButton: {
    padding: '0.625rem 1.25rem',
    backgroundColor: '#3b82f6',
    color: 'white',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '0.875rem',
    fontWeight: '500',
    transition: 'all 0.2s ease-in-out',
    boxShadow: '0 1px 2px 0 rgba(59, 130, 246, 0.3)',
  },
  deleteButton: {
    padding: '0.625rem 1.25rem',
    backgroundColor: '#ef4444',
    color: 'white',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '0.875rem',
    fontWeight: '500',
    transition: 'all 0.2s ease-in-out',
    boxShadow: '0 1px 2px 0 rgba(239, 68, 68, 0.3)',
  },
  pagination: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    gap: '1.5rem',
    marginTop: '2.5rem',
    padding: '1.5rem',
    backgroundColor: 'white',
    borderRadius: '12px',
    boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)',
  },
  pageButton: {
    padding: '0.75rem 1.5rem',
    border: '2px solid #e5e7eb',
    borderRadius: '8px',
    cursor: 'pointer',
    backgroundColor: 'white',
    color: '#374151',
    fontSize: '0.95rem',
    fontWeight: '500',
    transition: 'all 0.2s ease-in-out',
    minWidth: '100px',
  },
  pageButtonDisabled: {
    padding: '0.75rem 1.5rem',
    border: '2px solid #e5e7eb',
    borderRadius: '8px',
    cursor: 'not-allowed',
    backgroundColor: '#f9fafb',
    color: '#9ca3af',
    fontSize: '0.95rem',
    fontWeight: '500',
    minWidth: '100px',
    opacity: 0.6,
  },
  pageInfo: {
    color: '#6b7280',
    fontSize: '0.95rem',
    fontWeight: '500',
    padding: '0.5rem 1rem',
    backgroundColor: '#f3f4f6',
    borderRadius: '8px',
  },
};

export default Users;
