import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import Layout from './components/Layout';
import LoginForm from './components/LoginForm';
import Dashboard from './pages/Dashboard';
import Usuarios from './pages/Usuarios';
import Configuracoes from './pages/Configuracoes';
import Turmas from './pages/Turmas';
import MinhasTurmas from './pages/MinhasTurmas';
import Placeholder from './pages/Placeholder';

// Componente para rotas protegidas
const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (!isAuthenticated()) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

// Componente para rotas públicas
const PublicRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (isAuthenticated()) {
    return <Navigate to="/dashboard" replace />;
  }

  return children;
};

const AppRoutes = () => {
  return (
    <Routes>
      {/* Rota pública */}
      <Route 
        path="/login" 
        element={
          <PublicRoute>
            <LoginForm />
          </PublicRoute>
        } 
      />

      {/* Rotas protegidas */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Layout>
              <Dashboard />
            </Layout>
          </ProtectedRoute>
        }
      />

      {/* Rotas do Admin */}
      <Route
        path="/usuarios"
        element={
          <ProtectedRoute>
            <Layout>
              <Usuarios />
            </Layout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/configuracoes"
        element={
          <ProtectedRoute>
            <Layout>
              <Configuracoes />
            </Layout>
          </ProtectedRoute>
        }
      />

      {/* Rotas do Professor */}
      <Route
        path="/turmas"
        element={
          <ProtectedRoute>
            <Layout>
              <Turmas />
            </Layout>
          </ProtectedRoute>
        }
      />

      {/* Rotas do Aluno */}
      <Route
        path="/minhas-turmas"
        element={
          <ProtectedRoute>
            <Layout>
              <MinhasTurmas />
            </Layout>
          </ProtectedRoute>
        }
      />

      {/* Rotas do Professor - Placeholders */}
      <Route
        path="/materias"
        element={
          <ProtectedRoute>
            <Layout>
              <Placeholder 
                title="Matérias" 
                description="Gerencie suas matérias e conteúdos programáticos"
              />
            </Layout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/provas"
        element={
          <ProtectedRoute>
            <Layout>
              <Placeholder 
                title="Provas" 
                description="Crie e gerencie provas e avaliações"
              />
            </Layout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/questoes"
        element={
          <ProtectedRoute>
            <Layout>
              <Placeholder 
                title="Banco de Questões" 
                description="Gerencie seu banco de questões para provas"
              />
            </Layout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/notas"
        element={
          <ProtectedRoute>
            <Layout>
              <Placeholder 
                title="Notas" 
                description="Lance e gerencie notas dos alunos"
              />
            </Layout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/presencas"
        element={
          <ProtectedRoute>
            <Layout>
              <Placeholder 
                title="Presenças" 
                description="Controle de frequência dos alunos"
              />
            </Layout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/tarefas"
        element={
          <ProtectedRoute>
            <Layout>
              <Placeholder 
                title="Tarefas" 
                description="Crie e gerencie tarefas para os alunos"
              />
            </Layout>
          </ProtectedRoute>
        }
      />

      {/* Rotas do Aluno - Placeholders */}
      <Route
        path="/minhas-notas"
        element={
          <ProtectedRoute>
            <Layout>
              <Placeholder 
                title="Minhas Notas" 
                description="Visualize suas notas e desempenho"
              />
            </Layout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/minhas-tarefas"
        element={
          <ProtectedRoute>
            <Layout>
              <Placeholder 
                title="Minhas Tarefas" 
                description="Visualize e entregue suas tarefas"
              />
            </Layout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/biblioteca"
        element={
          <ProtectedRoute>
            <Layout>
              <Placeholder 
                title="Biblioteca Digital" 
                description="Acesse livros e materiais didáticos"
              />
            </Layout>
          </ProtectedRoute>
        }
      />

      {/* Rotas do Gestor - Placeholders */}
      <Route
        path="/gestao"
        element={
          <ProtectedRoute>
            <Layout>
              <Placeholder 
                title="Gestão Escolar" 
                description="Painel de gestão escolar e relatórios"
              />
            </Layout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/eventos"
        element={
          <ProtectedRoute>
            <Layout>
              <Placeholder 
                title="Eventos" 
                description="Gerencie eventos e atividades escolares"
              />
            </Layout>
          </ProtectedRoute>
        }
      />

      {/* Rota padrão */}
      <Route path="/" element={<Navigate to="/dashboard" replace />} />
      
      {/* Rota para páginas não encontradas */}
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
};

const App = () => {
  return (
    <AuthProvider>
      <Router>
        <AppRoutes />
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 4000,
            style: {
              background: '#363636',
              color: '#fff',
            },
            success: {
              duration: 3000,
              iconTheme: {
                primary: '#10B981',
                secondary: '#fff',
              },
            },
            error: {
              duration: 5000,
              iconTheme: {
                primary: '#EF4444',
                secondary: '#fff',
              },
            },
          }}
        />
      </Router>
    </AuthProvider>
  );
};

export default App;
