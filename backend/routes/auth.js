const express = require('express');
const { body } = require('express-validator');
const authController = require('../controllers/authController');
const { authenticateToken, authorizeAdmin } = require('../middlewares/auth');

const router = express.Router();

// Validações
const loginValidation = [
    body('email').isEmail().withMessage('Email inválido'),
    body('senha').isLength({ min: 6 }).withMessage('Senha deve ter pelo menos 6 caracteres')
];

const registerValidation = [
    body('nome').isLength({ min: 2 }).withMessage('Nome deve ter pelo menos 2 caracteres'),
    body('email').isEmail().withMessage('Email inválido'),
    body('senha').isLength({ min: 6 }).withMessage('Senha deve ter pelo menos 6 caracteres'),
    body('tipo').isIn(['admin', 'professor', 'aluno', 'gestor']).withMessage('Tipo de usuário inválido')
];

const updateProfileValidation = [
    body('nome').optional().isLength({ min: 2 }).withMessage('Nome deve ter pelo menos 2 caracteres'),
    body('email').optional().isEmail().withMessage('Email inválido')
];

const changePasswordValidation = [
    body('senhaAtual').isLength({ min: 6 }).withMessage('Senha atual deve ter pelo menos 6 caracteres'),
    body('novaSenha').isLength({ min: 6 }).withMessage('Nova senha deve ter pelo menos 6 caracteres')
];

// Rotas públicas
router.post('/login', loginValidation, authController.login);

// Rotas protegidas
router.post('/register', authenticateToken, authorizeAdmin, registerValidation, authController.register);
router.get('/profile', authenticateToken, authController.getProfile);
router.put('/profile', authenticateToken, updateProfileValidation, authController.updateProfile);
router.put('/change-password', authenticateToken, changePasswordValidation, authController.changePassword);

module.exports = router;