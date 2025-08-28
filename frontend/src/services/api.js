import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response && error.response.status === 401) {
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            window.location.href = '/login';
        }
        return Promise.reject(error);
    }
);

export const authService = {
    login: (credentials) => api.post('/auth/login', credentials),
    register: (userData) => api.post('/auth/register', userData),
    getProfile: () => api.get('/auth/profile'),
    updateProfile: (userData) => api.put('/auth/profile', userData),
    changePassword: (passwordData) => api.put('/auth/change-password', passwordData),
};

export const userService = {
    getUsers: (params) => api.get('/users', { params }),
    getUserById: (id) => api.get(`/users/${id}`),
    createUser: (userData) => api.post('/users', userData),
    updateUser: (id, userData) => api.put(`/users/${id}`, userData),
    toggleUserStatus: (id) => api.patch(`/users/${id}/toggle-status`),
    getUsersByType: (tipo) => api.get(`/users/type/${tipo}`),
    getUserStats: () => api.get('/users/stats'),
};

export const turmaService = {
    getTurmas: (params) => api.get('/turmas', { params }),
    getTurmaById: (id) => api.get(`/turmas/${id}`),
    createTurma: (turmaData) => api.post('/turmas', turmaData),
    updateTurma: (id, turmaData) => api.put(`/turmas/${id}`, turmaData),
    deleteTurma: (id) => api.delete(`/turmas/${id}`),
    getTurmasByProfessor: (professorId) => api.get(`/turmas/professor/${professorId}`),
    getAlunosTurma: (turmaId) => api.get(`/turmas/${turmaId}/alunos`),
    addAlunoTurma: (turmaId, alunoId) => api.post(`/turmas/${turmaId}/alunos`, { alunoId }),
    removeAlunoTurma: (turmaId, alunoId) => api.delete(`/turmas/${turmaId}/alunos/${alunoId}`),
};

export const materiaService = {
    getMaterias: (params) => api.get('/materias', { params }),
    getMateriaById: (id) => api.get(`/materias/${id}`),
    createMateria: (materiaData) => api.post('/materias', materiaData),
    updateMateria: (id, materiaData) => api.put(`/materias/${id}`, materiaData),
    deleteMateria: (id) => api.delete(`/materias/${id}`),
    getMateriasByProfessor: (professorId) => api.get(`/materias/professor/${professorId}`),
    getMateriasByTurma: (turmaId) => api.get(`/materias/turma/${turmaId}`),
};

export const provaService = {
    getProvas: (params) => api.get('/provas', { params }),
    getProvaById: (id) => api.get(`/provas/${id}`),
    createProva: (provaData) => api.post('/provas', provaData),
    updateProva: (id, provaData) => api.put(`/provas/${id}`, provaData),
    deleteProva: (id) => api.delete(`/provas/${id}`),
    getProvasByTurma: (turmaId) => api.get(`/provas/turma/${turmaId}`),
    getProvasByMateria: (materiaId) => api.get(`/provas/materia/${materiaId}`),
    generatePDF: (id) => api.get(`/provas/${id}/pdf`),
};

export const questaoService = {
    getQuestoes: (params) => api.get('/questoes', { params }),
    getQuestaoById: (id) => api.get(`/questoes/${id}`),
    createQuestao: (questaoData) => api.post('/questoes', questaoData),
    updateQuestao: (id, questaoData) => api.put(`/questoes/${id}`, questaoData),
    deleteQuestao: (id) => api.delete(`/questoes/${id}`),
    getQuestoesByProva: (provaId) => api.get(`/questoes/prova/${provaId}`),
    getBancoQuestoes: (params) => api.get('/questoes/banco', { params }),
};

export const notaService = {
    getNotas: (params) => api.get('/notas', { params }),
    getNotaById: (id) => api.get(`/notas/${id}`),
    createNota: (notaData) => api.post('/notas', notaData),
    updateNota: (id, notaData) => api.put(`/notas/${id}`, notaData),
    deleteNota: (id) => api.delete(`/notas/${id}`),
    getNotasByAluno: (alunoId) => api.get(`/notas/aluno/${alunoId}`),
    getNotasByProva: (provaId) => api.get(`/notas/prova/${provaId}`),
    getMediaAluno: (alunoId, materiaId) => api.get(`/notas/media/${alunoId}/${materiaId}`),
};

export const presencaService = {
    getPresencas: (params) => api.get('/presencas', { params }),
    getPresencaById: (id) => api.get(`/presencas/${id}`),
    createPresenca: (presencaData) => api.post('/presencas', presencaData),
    updatePresenca: (id, presencaData) => api.put(`/presencas/${id}`, presencaData),
    deletePresenca: (id) => api.delete(`/presencas/${id}`),
    getPresencasByAluno: (alunoId) => api.get(`/presencas/aluno/${alunoId}`),
    getPresencasByTurma: (turmaId, data) => api.get(`/presencas/turma/${turmaId}`, { params: { data } }),
    getPresencasByMateria: (materiaId, data) => api.get(`/presencas/materia/${materiaId}`, { params: { data } }),
    generateQRCode: (turmaId, materiaId, data) => api.post('/presencas/qr-code', { turmaId, materiaId, data }),
    registerPresence: (qrCodeData) => api.post('/presencas/register', qrCodeData),
};

export const tarefaService = {
    getTarefas: (params) => api.get('/tarefas', { params }),
    getTarefaById: (id) => api.get(`/tarefas/${id}`),
    createTarefa: (tarefaData) => api.post('/tarefas', tarefaData),
    updateTarefa: (id, tarefaData) => api.put(`/tarefas/${id}`, tarefaData),
    deleteTarefa: (id) => api.delete(`/tarefas/${id}`),
    getTarefasByAluno: (alunoId) => api.get(`/tarefas/aluno/${alunoId}`),
    getTarefasByMateria: (materiaId) => api.get(`/tarefas/materia/${materiaId}`),
    submitTarefa: (tarefaId, submissionData) => api.post(`/tarefas/${tarefaId}/submit`, submissionData),
    gradeTarefa: (entregaId, nota) => api.put(`/tarefas/entrega/${entregaId}`, { nota }),
};

export const eventoService = {
    getEventos: (params) => api.get('/eventos', { params }),
    getEventoById: (id) => api.get(`/eventos/${id}`),
    createEvento: (eventoData) => api.post('/eventos', eventoData),
    updateEvento: (id, eventoData) => api.put(`/eventos/${id}`, eventoData),
    deleteEvento: (id) => api.delete(`/eventos/${id}`),
    getEventosByTurma: (turmaId) => api.get(`/eventos/turma/${turmaId}`),
    getEventosByDate: (data) => api.get('/eventos/date', { params: { data } }),
};

export const livroService = {
    getLivros: (params) => api.get('/livros', { params }),
    getLivroById: (id) => api.get(`/livros/${id}`),
    createLivro: (livroData) => api.post('/livros', livroData),
    updateLivro: (id, livroData) => api.put(`/livros/${id}`, livroData),
    deleteLivro: (id) => api.delete(`/livros/${id}`),
    searchLivros: (query) => api.get('/livros/search', { params: { q: query } }),
    emprestarLivro: (livroId, alunoId) => api.post('/livros/emprestar', { livroId, alunoId }),
    devolverLivro: (emprestimoId) => api.post('/livros/devolver', { emprestimoId }),
    getEmprestimos: (params) => api.get('/livros/emprestimos', { params }),
    getEmprestimosByAluno: (alunoId) => api.get(`/livros/emprestimos/aluno/${alunoId}`),
};

export const notificacaoService = {
    getNotificacoes: (params) => api.get('/notificacoes', { params }),
    getNotificacaoById: (id) => api.get(`/notificacoes/${id}`),
    createNotificacao: (notificacaoData) => api.post('/notificacoes', notificacaoData),
    markAsRead: (id) => api.put(`/notificacoes/${id}/read`),
    markAllAsRead: () => api.put('/notificacoes/read-all'),
    deleteNotificacao: (id) => api.delete(`/notificacoes/${id}`),
    getUnreadCount: () => api.get('/notificacoes/unread-count'),
};

export default api;