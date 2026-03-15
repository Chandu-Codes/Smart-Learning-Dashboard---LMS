import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || '';

const api = axios.create({
    baseURL: `${API_URL}/api`,
    headers: {
        'Content-Type': 'application/json',
    },
});

// JWT interceptor
api.interceptors.request.use((config) => {
    const user = JSON.parse(localStorage.getItem('user') || 'null');
    if (user?.token) {
        config.headers.Authorization = `Bearer ${user.token}`;
    }
    return config;
});

api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            localStorage.removeItem('user');
            window.location.href = '/login';
        }
        return Promise.reject(error);
    }
);

export const progress = {
    getCourseProgress: (courseId) => api.get(`/progress/${courseId}`),
    markLessonComplete: (courseId, lessonId) => api.post(`/progress/${courseId}/lesson/${lessonId}`),
    getDashboardStats: () => api.get('/progress/dashboard/stats'),
    getDashboardHistory: () => api.get('/progress/dashboard/history'),
};

export const courses = {
    getRecommendations: () => api.get('/courses/recommendations'),
};

export const auth = {
    updateRole: (role) => api.put('/auth/role', { role }),
};

export const quizzes = {
    getCourseQuizzes: (courseId) => api.get(`/quizzes/course/${courseId}`),
    getQuiz: (quizId) => api.get(`/quizzes/${quizId}`),
    submitQuiz: (quizId, answers) => api.post(`/quizzes/${quizId}/submit`, { answers }),
    createQuiz: (quizData) => api.post('/quizzes', quizData), // Admin only
    deleteQuiz: (quizId) => api.delete(`/quizzes/${quizId}`), // Admin only
};

export const reviews = {
    getCourseReviews: (courseId) => api.get(`/courses/${courseId}/reviews`),
    addReview: (courseId, reviewData) => api.post(`/courses/${courseId}/reviews`, reviewData)
};

export const notifications = {
    getUserNotifications: () => api.get('/notifications'),
    markAsRead: (id) => api.put(`/notifications/${id}/read`)
};

export default api;
