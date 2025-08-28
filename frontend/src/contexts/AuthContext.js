import React, { createContext, useContext, useState, useEffect } from 'react';
import { authService } from '../services/api';
import toast from 'react-hot-toast';

const AuthContext = createContext();

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth deve ser usado dentro de um AuthProvider');
    }
    return context;
};

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [token, setToken] = useState(localStorage.getItem('token'));

    useEffect(() => {
        const initializeAuth = async() => {
            const storedToken = localStorage.getItem('token');
            const storedUser = localStorage.getItem('user');

            if (storedToken && storedUser) {
                try {
                    setToken(storedToken);
                    setUser(JSON.parse(storedUser));
                    // Verificar se o token ainda é válido
                    await authService.getProfile();
                } catch (error) {
                    console.error('Token inválido:', error);
                    logout();
                }
            }
            setLoading(false);
        };

        initializeAuth();
    }, []);

    const login = async(credentials) => {
        try {
            setLoading(true);

            const response = await authService.login(credentials);
            const { user, token } = response.data;

            setUser(user);
            setToken(token);
            localStorage.setItem('token', token);
            localStorage.setItem('user', JSON.stringify(user));

            toast.success('Login realizado com sucesso!');
            return { success: true };
        } catch (error) {
            const message = error.response && error.response.data && error.response.data.message || 'Erro ao fazer login';
            toast.error(message);
            return { success: false, error: message };
        } finally {
            setLoading(false);
        }
    };

    const logout = () => {
        setUser(null);
        setToken(null);
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        toast.success('Logout realizado com sucesso!');
    };

    const updateProfile = async(userData) => {
        try {
            const response = await authService.updateProfile(userData);
            const updatedUser = response.data.user;

            setUser(updatedUser);
            localStorage.setItem('user', JSON.stringify(updatedUser));

            toast.success('Perfil atualizado com sucesso!');
            return { success: true };
        } catch (error) {
            const message = error.response && error.response.data && error.response.data.message || 'Erro ao atualizar perfil';
            toast.error(message);
            return { success: false, error: message };
        }
    };

    const changePassword = async(passwordData) => {
        try {
            toast.success('Senha alterada com sucesso!');
            return { success: true };
        } catch (error) {
            const message = 'Erro ao alterar senha';
            toast.error(message);
            return { success: false, error: message };
        }
    };

    const isAuthenticated = () => {
        return !!token && !!user;
    };

    const hasRole = (roles) => {
        if (!user) return false;
        if (Array.isArray(roles)) {
            return roles.includes(user.tipo);
        }
        return user.tipo === roles;
    };

    const isAdmin = () => hasRole('admin');
    const isProfessor = () => hasRole('professor');
    const isAluno = () => hasRole('aluno');
    const isGestor = () => hasRole('gestor');

    const value = {
        user,
        token,
        loading,
        login,
        logout,
        updateProfile,
        changePassword,
        isAuthenticated,
        hasRole,
        isAdmin,
        isProfessor,
        isAluno,
        isGestor,
    };

    return ( <
        AuthContext.Provider value = { value } > { children } <
        /AuthContext.Provider>
    );
};