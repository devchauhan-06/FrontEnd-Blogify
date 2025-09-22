// import axios from 'axios';

// const DEMO_MODE = true; // Toggle demo mode

// const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// // Create axios instance
// const api = axios.create({
//   baseURL: API_URL,
//   headers: {
//     'Content-Type': 'application/json',
//   },
// });

// // Add token to requests
// api.interceptors.request.use(
//   (config) => {
//     const token = localStorage.getItem('token');
//     if (token) {
//       config.headers.Authorization = `Bearer ${token}`;
//     }
//     return config;
//   },
//   (error) => Promise.reject(error)
// );

// // Handle token expiration
// api.interceptors.response.use(
//   (response) => response,
//   (error) => {
//     if (error.response?.status === 401) {
//       localStorage.removeItem('token');
//       localStorage.removeItem('user');
//       window.location.href = '/login';
//     }
//     return Promise.reject(error);
//   }
// );

// // -------------------- DEMO MOCKS --------------------
// const delay = (ms) => new Promise((res) => setTimeout(res, ms));

// // Demo in-memory data (schema aligned to provided backend models)
// let demoUsers = [
//   {
//     id: 'u1',
//     userId: 1,
//     username: 'demo',
//     email: 'demo@blogify.com',
//     firstName: 'Demo',
//     lastName: 'User',
//     fullName: 'Demo User',
//     bio: 'I am a demo user',
//     avatar: '',
//     isAdmin: false,
//   },
// ];

// let demoBlogs = [
//   {
//     blogId: 2,
//     title: 'Introduction to MongoDB',
//     content: 'MongoDB is a popular NoSQL database that stores data in flexible, JSON-like documents. This blog introduces its key features, such as flexible schema design, indexing, and aggregation capabilities.',
//     categories: ['Database', 'NoSQL'],
//     tags: ['MongoDB', 'NoSQL', 'Database', 'Tutorial'],
//     createdBy: 1,
//     media: ['https://example.com/mongo-intro.png'],
//     createdAt: '2025-09-12T12:00:00.000Z',
//     upVotes: 25,
//     downVotes: 2,
//     viewCount: 100,
//   },
//   {
//     blogId: 3,
//     title: 'Introduction to AWS',
//     content: 'AWS stands for Amazon Web Services, which is a cloud based platform developed by Amazon. It consists of many services including storing data in S3 buckets, using VMs using EC2, and many more.',
//     categories: ['Cloud', 'Amazon'],
//     tags: ['AWS', 'Cloud Computing', 'EC2', 'S3'],
//     createdBy: 1,
//     media: ['https://example.com/aws-intro.png'],
//     createdAt: '2025-09-12T12:00:00.000Z',
//     upVotes: 35,
//     downVotes: 1,
//     viewCount: 150,
//   },
// ];

// let demoCategories = ['Database', 'NoSQL', 'Cloud', 'Amazon'];
// let demoTags = ['MongoDB', 'NoSQL', 'Database', 'Tutorial', 'AWS', 'Cloud Computing', 'EC2', 'S3'];

// function nextBlogId() {
//   return (demoBlogs.reduce((m, b) => Math.max(m, b.blogId), 0) || 0) + 1;
// }

// // DEMO auth API
// const demoAuthAPI = {
//   async signup(userData) {
//     await delay(400);
//     const email = userData.email?.toLowerCase() || '';
//     if (!email.includes('demo')) {
//       return Promise.reject({ response: { data: { message: 'Use a demo email (e.g., demo@blogify.com)' } } });
//     }
//     const exists = demoUsers.find((u) => u.email === email);
//     if (exists) {
//       return { data: { token: 'demo-token', user: exists } };
//     }
//     const newUser = {
//       id: `u${demoUsers.length + 1}`,
//       userId: demoUsers.length + 1,
//       username: userData.username || email.split('@')[0],
//       email,
//       firstName: userData.firstName || 'Demo',
//       lastName: userData.lastName || 'User',
//       fullName: `${userData.firstName || 'Demo'} ${userData.lastName || 'User'}`.trim(),
//       bio: '',
//       avatar: '',
//       isAdmin: false,
//     };
//     demoUsers.push(newUser);
//     return { data: { token: 'demo-token', user: newUser } };
//   },
//   async login(credentials) {
//     await delay(300);
//     const email = credentials.email?.toLowerCase() || '';
//     if (!email.includes('demo')) {
//       return Promise.reject({ response: { data: { message: 'Use a demo email (e.g., demo@blogify.com)' } } });
//     }
//     let user = demoUsers.find((u) => u.email === email);
//     if (!user) {
//       // Auto-provision user on first login in demo mode
//       user = {
//         id: `u${demoUsers.length + 1}`,
//         userId: demoUsers.length + 1,
//         username: email.split('@')[0],
//         email,
//         firstName: 'Demo',
//         lastName: 'User',
//         fullName: 'Demo User',
//         bio: '',
//         avatar: '',
//         isAdmin: false,
//       };
//       demoUsers.push(user);
//     }
//     return { data: { token: 'demo-token', user } };
//   },
//   async getMe() {
//     await delay(200);
//     const stored = localStorage.getItem('user');
//     return { data: { user: stored ? JSON.parse(stored) : demoUsers[0] } };
//   },
// };

// // DEMO blog API
// const demoBlogAPI = {
//   async createPost(postData) {
//     await delay(300);
//     const blogId = nextBlogId();
//     const newPost = {
//       blogId,
//       title: postData.title,
//       content: postData.content,
//       categories: postData.categories || [],
//       tags: postData.tags || [],
//       createdBy: postData.createdBy || 1,
//       media: postData.media || [],
//       createdAt: new Date().toISOString(),
//       upVotes: 0,
//       downVotes: 0,
//       viewCount: 0,
//     };
//     demoBlogs.push(newPost);
//     return { data: { message: 'Post created successfully' } };
//   },
//   async updatePost(postId, postData) {
//     await delay(300);
//     const idx = demoBlogs.findIndex((b) => String(b.blogId) === String(postId));
//     if (idx === -1) return Promise.reject({ response: { data: { message: 'Post not found' } } });
//     demoBlogs[idx] = { ...demoBlogs[idx], ...postData };
//     return { data: { message: 'Post updated successfully' } };
//   },
//   async deletePost(postId) {
//     await delay(200);
//     demoBlogs = demoBlogs.filter((b) => String(b.blogId) !== String(postId));
//     return { data: { message: 'Post deleted successfully' } };
//   },
//   async getAllCategories() {
//     await delay(200);
//     return { data: { 'categories:': demoCategories } };
//   },
//   async createCategory(c_name) {
//     await delay(200);
//     if (!demoCategories.includes(c_name)) demoCategories.push(c_name);
//     return { data: { message: 'Category created successfully' } };
//   },
//   async getAllTags() {
//     await delay(200);
//     return { data: { 'tags:': demoTags } };
//   },
//   async createTag(t_name) {
//     await delay(200);
//     if (!demoTags.includes(t_name)) demoTags.push(t_name);
//     return { data: { message: 'Tag created successfully' } };
//   },
//   async searchPosts(searchType, value, sortBy) {
//     await delay(200);
//     let results = demoBlogs.slice();
//     if (value) {
//       const v = value.toLowerCase();
//       if (searchType?.toLowerCase() === 'category') {
//         results = results.filter((p) => (p.categories || []).some((c) => c.toLowerCase() === v));
//       } else if (searchType?.toLowerCase() === 'tags') {
//         results = results.filter((p) => (p.tags || []).some((t) => t.toLowerCase() === v));
//       }
//     }
//     if (sortBy) {
//       const s = sortBy.toLowerCase();
//       if (s.includes('date')) results.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
//       if (s.includes('popularity')) results.sort((a, b) => (b.viewCount + b.upVotes) - (a.viewCount + a.upVotes));
//     }
//     return { data: { searchedPost: results } };
//   },
//   async addComment(blogId, userId, content) {
//     await delay(150);
//     // No-op for demo; UI appends locally
//     return { data: { message: 'Comment added successfully!' } };
//   },
//   async approveComment() { await delay(100); return { data: { message: 'Comment has been approved' } }; },
//   async deleteComment() { await delay(100); return { data: { message: 'Comment has been deleted' } }; },
//   async voteComment() { await delay(100); return { data: { message: 'Comment Successfully Voted!' } }; },
//   async reportComment() { await delay(100); return { data: { message: 'Comment successfully reported!' } }; },
//   async replyComment() { await delay(100); return { data: { message: 'Comment successfully replied!' } }; },
//   async getLifetimeAnalytics(userId) {
//     await delay(200);
//     const userPosts = demoBlogs.filter((b) => String(b.createdBy) === String(userId));
//     const stats = {
//       upVotes: userPosts.reduce((s, p) => s + (p.upVotes || 0), 0),
//       downVotes: userPosts.reduce((s, p) => s + (p.downVotes || 0), 0),
//       viewCount: userPosts.reduce((s, p) => s + (p.viewCount || 0), 0),
//       blogs: userPosts.length,
//       blogIds: userPosts.map((p) => p.blogId),
//       commentCount: 0,
//     };
//     return { data: stats };
//   },
//   async getMonthlyAnalytics(userId) {
//     await delay(200);
//     // Simplified monthly aggregation for demo
//     return { data: [] };
//   },
//   async customizeBlog() { await delay(150); return { data: { message: 'Design Successfully Added' } }; },
// };

// // -------------------- EXPORTS --------------------
// export const authAPI = DEMO_MODE
//   ? demoAuthAPI
//   : {
//       signup: (userData) => api.post('/auth/register', userData),
//       login: (credentials) => api.post('/auth/login', credentials),
//       getMe: () => api.get('/auth/me'),
//     };

// export const blogAPI = DEMO_MODE ? demoBlogAPI : {
//   // Posts
//   createPost: (postData) => api.put('/posts', postData),
//   updatePost: (postId, postData) => api.put(`/posts/${postId}`, postData),
//   deletePost: (postId) => api.delete(`/posts/${postId}`),
  
//   // Categories
//   getAllCategories: () => api.get('/categories'),
//   createCategory: (c_name) => api.post('/categories', { c_name }),
  
//   // Tags
//   getAllTags: () => api.get('/tags'),
//   createTag: (t_name) => api.post('/tags', { t_name }),
  
//   // Search
//   searchPosts: (searchType, value, sortBy) => 
//     api.get(`/explore/${searchType}/${value}`, { params: { sortBy } }),
  
//   // Comments
//   addComment: (blogId, userId, content) => 
//     api.post(`/addComment/${blogId}`, { userId, content }),
//   approveComment: (commentId, approverId) => 
//     api.put(`/comments/approve/${commentId}/${approverId}`),
//   deleteComment: (commentId, deleterId) => 
//     api.delete(`/comments/delete/${commentId}/${deleterId}`),
//   voteComment: (commentId, userId, voteType) => 
//     api.post(`/voteComment/${commentId}`, { userId, voteType }),
//   reportComment: (commentId, userId, reason) => 
//     api.post(`/reportComment/${commentId}`, { userId, reason }),
//   replyComment: (commentId, userId, content) => 
//     api.post(`/replyComment/${commentId}`, { userId, content }),
  
//   // Analytics
//   getLifetimeAnalytics: (userId) => 
//     api.get(`/user/${userId}/analytics/lifetime`),
//   getMonthlyAnalytics: (userId) => 
//     api.get(`/user/${userId}/analytics/monthly`),
  
//   // Customization
//   customizeBlog: (blogId, designSettings) => 
//     api.post(`/customizeBlog/${blogId}`, designSettings),
// };

// export default api;


import axios from 'axios';

// -------------------- POSTS API (NEW) --------------------
const DEMO_MODE = true; // Toggle demo mode

// Demo in-memory posts for postsAPI
const delay = (ms) => new Promise((res) => setTimeout(res, ms));

let demoPosts = [
  {
    _id: 'p1',
    title: 'Demo Post 1',
    slug: 'demo-post-1',
    excerpt: 'This is a demo post to showcase the posts API...',
    featuredImage: 'https://via.placeholder.com/400x200',
    tags: ['Demo', 'Post'],
    author: {
      _id: 'u1',
      firstName: 'Demo',
      lastName: 'User',
      fullName: 'Demo User',
      avatar: '',
    },
    views: 120,
    likeCount: 15,
    publishedAt: '2025-09-20T10:00:00.000Z',
  },
  {
    _id: 'p2',
    title: 'Demo Post 2',
    slug: 'demo-post-2',
    excerpt: 'Another demo post for testing pagination and search...',
    featuredImage: 'https://via.placeholder.com/400x200',
    tags: ['Test', 'Post'],
    author: {
      _id: 'u1',
      firstName: 'Demo',
      lastName: 'User',
      fullName: 'Demo User',
      avatar: '',
    },
    views: 80,
    likeCount: 8,
    publishedAt: '2025-09-19T15:30:00.000Z',
  },
];

const demoPostsAPI = {
  async getPosts({ page = 1, limit = 9, search = '' }) {
    await delay(200);
    let filtered = demoPosts;
    if (search) {
      const q = search.toLowerCase();
      filtered = filtered.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.excerpt.toLowerCase().includes(q) ||
          p.tags.some((t) => t.toLowerCase().includes(q))
      );
    }
    const total = filtered.length;
    const pages = Math.ceil(total / limit);
    const start = (page - 1) * limit;
    const end = start + limit;
    const posts = filtered.slice(start, end);
    return {
      data: {
        posts,
        pagination: {
          current: page,
          pages,
          total,
        },
      },
    };
  },
};

// -------------------- ORIGINAL CODE STARTS HERE --------------------
const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// Create axios instance
const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Handle token expiration
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// -------------------- DEMO MOCKS --------------------
let demoUsers = [
  {
    id: 'u1',
    userId: 1,
    username: 'demo',
    email: 'demo@blogify.com',
    firstName: 'Demo',
    lastName: 'User',
    fullName: 'Demo User',
    bio: 'I am a demo user',
    avatar: '',
    isAdmin: false,
  },
];

let demoBlogs = [
  {
    blogId: 2,
    title: 'Introduction to MongoDB',
    content: 'MongoDB is a popular NoSQL database that stores data in flexible, JSON-like documents. This blog introduces its key features, such as flexible schema design, indexing, and aggregation capabilities.',
    categories: ['Database', 'NoSQL'],
    tags: ['MongoDB', 'NoSQL', 'Database', 'Tutorial'],
    createdBy: 1,
    media: ['https://example.com/mongo-intro.png'],
    createdAt: '2025-09-12T12:00:00.000Z',
    upVotes: 25,
    downVotes: 2,
    viewCount: 100,
  },
  {
    blogId: 3,
    title: 'Introduction to AWS',
    content: 'AWS stands for Amazon Web Services, which is a cloud based platform developed by Amazon. It consists of many services including storing data in S3 buckets, using VMs using EC2, and many more.',
    categories: ['Cloud', 'Amazon'],
    tags: ['AWS', 'Cloud Computing', 'EC2', 'S3'],
    createdBy: 1,
    media: ['https://example.com/aws-intro.png'],
    createdAt: '2025-09-12T12:00:00.000Z',
    upVotes: 35,
    downVotes: 1,
    viewCount: 150,
  },
];

let demoCategories = ['Database', 'NoSQL', 'Cloud', 'Amazon'];
let demoTags = ['MongoDB', 'NoSQL', 'Database', 'Tutorial', 'AWS', 'Cloud Computing', 'EC2', 'S3'];

function nextBlogId() {
  return (demoBlogs.reduce((m, b) => Math.max(m, b.blogId), 0) || 0) + 1;
}

// DEMO auth API
const demoAuthAPI = {
  async signup(userData) {
    await delay(400);
    const email = userData.email?.toLowerCase() || '';
    if (!email.includes('demo')) {
      return Promise.reject({ response: { data: { message: 'Use a demo email (e.g., demo@blogify.com)' } } });
    }
    const exists = demoUsers.find((u) => u.email === email);
    if (exists) {
      return { data: { token: 'demo-token', user: exists } };
    }
    const newUser = {
      id: `u${demoUsers.length + 1}`,
      userId: demoUsers.length + 1,
      username: userData.username || email.split('@')[0],
      email,
      firstName: userData.firstName || 'Demo',
      lastName: userData.lastName || 'User',
      fullName: `${userData.firstName || 'Demo'} ${userData.lastName || 'User'}`.trim(),
      bio: '',
      avatar: '',
      isAdmin: false,
    };
    demoUsers.push(newUser);
    return { data: { token: 'demo-token', user: newUser } };
  },
  async login(credentials) {
    await delay(300);
    const email = credentials.email?.toLowerCase() || '';
    if (!email.includes('demo')) {
      return Promise.reject({ response: { data: { message: 'Use a demo email (e.g., demo@blogify.com)' } } });
    }
    let user = demoUsers.find((u) => u.email === email);
    if (!user) {
      // Auto-provision user on first login in demo mode
      user = {
        id: `u${demoUsers.length + 1}`,
        userId: demoUsers.length + 1,
        username: email.split('@')[0],
        email,
        firstName: 'Demo',
        lastName: 'User',
        fullName: 'Demo User',
        bio: '',
        avatar: '',
        isAdmin: false,
      };
      demoUsers.push(user);
    }
    return { data: { token: 'demo-token', user } };
  },
  async getMe() {
    await delay(200);
    const stored = localStorage.getItem('user');
    return { data: { user: stored ? JSON.parse(stored) : demoUsers[0] } };
  },
};

// DEMO blog API
const demoBlogAPI = {
  async createPost(postData) { await delay(300); return { data: { message: 'Post created successfully' } }; },
  async updatePost(postId, postData) { await delay(300); return { data: { message: 'Post updated successfully' } }; },
  async deletePost(postId) { await delay(200); return { data: { message: 'Post deleted successfully' } }; },
  async getAllCategories() { await delay(200); return { data: { 'categories:': demoCategories } }; },
  async createCategory(c_name) { await delay(200); return { data: { message: 'Category created successfully' } }; },
  async getAllTags() { await delay(200); return { data: { 'tags:': demoTags } }; },
  async createTag(t_name) { await delay(200); return { data: { message: 'Tag created successfully' } }; },
  async searchPosts() { await delay(200); return { data: { searchedPost: demoBlogs } }; },
  async addComment() { await delay(150); return { data: { message: 'Comment added successfully!' } }; },
  async approveComment() { await delay(100); return { data: { message: 'Comment has been approved' } }; },
  async deleteComment() { await delay(100); return { data: { message: 'Comment has been deleted' } }; },
  async voteComment() { await delay(100); return { data: { message: 'Comment Successfully Voted!' } }; },
  async reportComment() { await delay(100); return { data: { message: 'Comment successfully reported!' } }; },
  async replyComment() { await delay(100); return { data: { message: 'Comment successfully replied!' } }; },
  async getLifetimeAnalytics() { await delay(200); return { data: {} }; },
  async getMonthlyAnalytics() { await delay(200); return { data: [] }; },
  async customizeBlog() { await delay(150); return { data: { message: 'Design Successfully Added' } }; },
};

// -------------------- EXPORTS --------------------
export const authAPI = DEMO_MODE
  ? demoAuthAPI
  : {
      signup: (userData) => api.post('/auth/register', userData),
      login: (credentials) => api.post('/auth/login', credentials),
      getMe: () => api.get('/auth/me'),
    };

export const blogAPI = DEMO_MODE ? demoBlogAPI : {
  createPost: (postData) => api.put('/posts', postData),
  updatePost: (postId, postData) => api.put(`/posts/${postId}`, postData),
  deletePost: (postId) => api.delete(`/posts/${postId}`),
  getAllCategories: () => api.get('/categories'),
  createCategory: (c_name) => api.post('/categories', { c_name }),
  getAllTags: () => api.get('/tags'),
  createTag: (t_name) => api.post('/tags', { t_name }),
  searchPosts: (searchType, value, sortBy) => api.get(`/explore/${searchType}/${value}`, { params: { sortBy } }),
  addComment: (blogId, userId, content) => api.post(`/addComment/${blogId}`, { userId, content }),
  approveComment: (commentId, approverId) => api.put(`/comments/approve/${commentId}/${approverId}`),
  deleteComment: (commentId, deleterId) => api.delete(`/comments/delete/${commentId}/${deleterId}`),
  voteComment: (commentId, userId, voteType) => api.post(`/voteComment/${commentId}`, { userId, voteType }),
  reportComment: (commentId, userId, reason) => api.post(`/reportComment/${commentId}`, { userId, reason }),
  replyComment: (commentId, userId, content) => api.post(`/replyComment/${commentId}`, { userId, content }),
  getLifetimeAnalytics: (userId) => api.get(`/user/${userId}/analytics/lifetime`),
  getMonthlyAnalytics: (userId) => api.get(`/user/${userId}/analytics/monthly`),
  customizeBlog: (blogId, designSettings) => api.post(`/customizeBlog/${blogId}`, designSettings),
};

export const postsAPI = DEMO_MODE ? demoPostsAPI : {
  getPosts: (params) => api.get('/posts', { params }),
};

export default api;
