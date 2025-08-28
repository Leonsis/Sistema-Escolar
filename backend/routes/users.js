const express = require('express');
const { body } = require('express-validator');
const userController = require('../controllers/userController');
const { authenticateToken, authorizeAdmin } = require('../middlewares/auth');

// Validações
const registerValidation = [
    body('nome').isLength({ min: 2 }).withMessage('Nome deve ter pelo menos 2 caracteres'),
    body('email').isEmail().withMessage('Email inválido'),
    body('senha').isLength({ min: 6 }).withMessage('Senha deve ter pelo menos 6 caracteres'),
    body('tipo').isIn(['admin', 'professor', 'aluno', 'gestor']).withMessage('Tipo de usuário inválido')
];

const router = express.Router();

// Validações
const updateUserValidation = [
    body('nome').optional().isLength({ min: 2 }).withMessage('Nome deve ter pelo menos 2 caracteres'),
    body('email').optional().isEmail().withMessage('Email inválido'),
    body('tipo').optional().isIn(['admin', 'professor', 'aluno', 'gestor']).withMessage('Tipo de usuário inválido'),
    body('ativo').optional().isBoolean().withMessage('Status deve ser true ou false')
];

// Todas as rotas requerem autenticação
router.use(authenticateToken);

// Rotas para admin
router.get('/', authorizeAdmin, userController.getUsers);
router.post('/', authorizeAdmin, registerValidation, userController.createUser);
router.get('/stats', authorizeAdmin, userController.getUserStats);
router.get('/type/:tipo', authorizeAdmin, userController.getUsersByType);
router.get('/:id', authorizeAdmin, userController.getUserById);
router.put('/:id', authorizeAdmin, updateUserValidation, userController.updateUser);
router.patch('/:id/toggle-status', authorizeAdmin, userController.toggleUserStatus);

module.exports = router;