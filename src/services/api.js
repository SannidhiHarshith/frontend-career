import axios from 'axios';

// Mock base URL for future Spring Boot integration
const API_BASE_URL = '/api';

// Create an axios instance
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

/* 
 * Mocking the API calls using localStorage for the initial frontend build.
 * Once the Spring Boot backend is ready, these functions will be updated 
 * to make actual HTTP requests using the apiClient above.
 */

export const apiService = {
  // --- AUTHENTICATION ---
  login: async (credentials) => {
    // return apiClient.post('/auth/login', credentials);
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const users = JSON.parse(localStorage.getItem('users')) || [];
        const user = users.find(u => u.email === credentials.email && u.password === credentials.password);
        if (user) {
          resolve({ data: { user } });
        } else {
          reject({ response: { data: { message: 'Invalid credentials' } } });
        }
      }, 500);
    });
  },

  register: async (userData) => {
    // return apiClient.post('/auth/register', userData);
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const users = JSON.parse(localStorage.getItem('users')) || [];
        if (users.find(u => u.email === userData.email)) {
          reject({ response: { data: { message: 'Email already exists' } } });
        } else {
          const newUser = { ...userData, id: Date.now() };
          users.push(newUser);
          localStorage.setItem('users', JSON.stringify(users));
          resolve({ data: { user: newUser } });
        }
      }, 500);
    });
  },

  // --- USER PROFILE ---
  savePersonalInfo: async (userId, info) => {
    // return apiClient.post(`/users/${userId}/personal-info`, info);
    return new Promise((resolve) => {
      setTimeout(() => {
        const users = JSON.parse(localStorage.getItem('users')) || [];
        const userIndex = users.findIndex(u => u.id === userId);
        if (userIndex !== -1) {
          users[userIndex] = { ...users[userIndex], personalInfo: info };
          localStorage.setItem('users', JSON.stringify(users));
          resolve({ data: { user: users[userIndex] } });
        }
      }, 500);
    });
  },

  requestProfileEdit: async (userId, editData) => {
    // return apiClient.post(`/users/${userId}/edit-request`, editData);
    return new Promise((resolve) => {
      setTimeout(() => {
        const requests = JSON.parse(localStorage.getItem('editRequests')) || [];
        const newRequest = {
          id: Date.now(),
          userId,
          status: 'PENDING',
          requestedChanges: editData,
          date: new Date().toISOString()
        };
        requests.push(newRequest);
        localStorage.setItem('editRequests', JSON.stringify(requests));
        resolve({ data: newRequest });
      }, 500);
    });
  },

  getEditRequests: async () => {
    // return apiClient.get('/admin/edit-requests');
    return new Promise((resolve) => {
      setTimeout(() => {
        const requests = JSON.parse(localStorage.getItem('editRequests')) || [];
        const users = JSON.parse(localStorage.getItem('users')) || [];
        
        // Populate user data
        const enrichedRequests = requests.filter(r => r.status === 'PENDING').map(r => ({
          ...r,
          user: users.find(u => u.id === r.userId)
        }));
        resolve({ data: enrichedRequests });
      }, 500);
    });
  },

  approveEditRequest: async (requestId) => {
    // return apiClient.put(`/admin/edit-requests/${requestId}/approve`);
    return new Promise((resolve) => {
      setTimeout(() => {
        const requests = JSON.parse(localStorage.getItem('editRequests')) || [];
        const reqIndex = requests.findIndex(r => r.id === requestId);
        
        if (reqIndex !== -1) {
          requests[reqIndex].status = 'APPROVED';
          const userId = requests[reqIndex].userId;
          const changes = requests[reqIndex].requestedChanges;
          
          const users = JSON.parse(localStorage.getItem('users')) || [];
          const userIndex = users.findIndex(u => u.id === userId);
          if (userIndex !== -1) {
            users[userIndex] = { ...users[userIndex], ...changes };
            localStorage.setItem('users', JSON.stringify(users));
          }
          localStorage.setItem('editRequests', JSON.stringify(requests));
          resolve({ data: { message: 'Approved' } });
        }
      }, 500);
    });
  },

  // --- ASSESSMENTS ---
  getAssessments: async () => {
    // return apiClient.get('/assessments');
    return new Promise((resolve) => {
      setTimeout(() => {
        const assessments = JSON.parse(localStorage.getItem('assessments')) || [
          {
            id: 1,
            title: 'Java Basics Assessment',
            description: 'Determine your knowledge of foundational Java concepts.',
            requiredSkill: 'Java',
            questions: [
              { id: 101, type: 'mcq', text: 'Which of the following is not a Java feature?', options: ['Dynamic', 'Architecture Neutral', 'Use of pointers', 'Object-oriented'], answer: 'Use of pointers' },
              { id: 102, type: 'mcq', text: 'What is the return type of the hashCode() method in the Object class?', options: ['Object', 'int', 'long', 'void'], answer: 'int' },
              { id: 103, type: 'fill', text: 'Java was developed by ___ Microsystems.', answer: 'Sun' },
              { id: 104, type: 'fill', text: 'In Java, the keyword used to inherit a class is ___.', answer: 'extends' },
              { id: 105, type: 'mcq', text: 'Which exception is thrown when divide by zero occurs?', options: ['NullPointerException', 'ArithmeticException', 'NumberFormatException', 'ArrayIndexOutOfBoundsException'], answer: 'ArithmeticException' },
            ]
          }
        ];
        // Ensure default is saved
        if (!localStorage.getItem('assessments')) {
          localStorage.setItem('assessments', JSON.stringify(assessments));
        }
        resolve({ data: assessments });
      }, 500);
    });
  },
  
  createAssessment: async (assessmentData) => {
    // return apiClient.post('/admin/assessments', assessmentData);
    return new Promise((resolve) => {
      setTimeout(() => {
        const assessments = JSON.parse(localStorage.getItem('assessments')) || [];
        const newAssesment = { ...assessmentData, id: Date.now() };
        assessments.push(newAssesment);
        localStorage.setItem('assessments', JSON.stringify(assessments));
        resolve({ data: newAssesment });
      }, 500);
    });
  },

  getAssessmentById: async (id) => {
    // return apiClient.get(`/assessments/${id}`);
    return new Promise((resolve) => {
      setTimeout(() => {
        const assessments = JSON.parse(localStorage.getItem('assessments')) || [];
        const assessment = assessments.find(a => a.id === parseInt(id));
        resolve({ data: assessment });
      }, 500);
    });
  },

  submitAssessmentResult: async (userId, resultData) => {
    // return apiClient.post(`/users/${userId}/results`, resultData);
    return new Promise((resolve) => {
      setTimeout(() => {
        const results = JSON.parse(localStorage.getItem('results')) || [];
        const newResult = { ...resultData, id: Date.now(), userId, date: new Date().toISOString() };
        results.push(newResult);
        localStorage.setItem('results', JSON.stringify(results));
        resolve({ data: newResult });
      }, 500);
    });
  },

  getUserResults: async (userId) => {
    // return apiClient.get(`/users/${userId}/results`);
    return new Promise((resolve) => {
      setTimeout(() => {
        const results = JSON.parse(localStorage.getItem('results')) || [];
        const userResults = results.filter(r => r.userId === userId).sort((a,b) => new Date(b.date) - new Date(a.date));
        resolve({ data: userResults });
      }, 500);
    });
  }
};
