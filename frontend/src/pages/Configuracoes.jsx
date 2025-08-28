import React, { useState } from 'react';
import { 
  Settings, 
  Database, 
  Shield, 
  Bell, 
  Palette,
  Save,
  RefreshCw
} from 'lucide-react';
import toast from 'react-hot-toast';

const Configuracoes = () => {
  const [loading, setLoading] = useState(false);
  const [config, setConfig] = useState({
    sistema: {
      nome: 'Sistema Escolar',
      versao: '1.0.0',
      ambiente: 'development'
    },
    notificacoes: {
      email: true,
      push: false,
      sms: false
    },
    tema: {
      modo: 'claro',
      corPrimaria: '#3B82F6'
    },
    seguranca: {
      sessaoDuracao: 24,
      tentativasLogin: 3,
      complexidadeSenha: 'media'
    }
  });

  const handleSave = async () => {
    setLoading(true);
    try {
      // Simular salvamento
      await new Promise(resolve => setTimeout(resolve, 1000));
      toast.success('Configurações salvas com sucesso!');
    } catch (error) {
      toast.error('Erro ao salvar configurações');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    if (window.confirm('Tem certeza que deseja redefinir todas as configurações?')) {
      toast.success('Configurações redefinidas!');
    }
  };

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Configurações do Sistema</h1>
        <p className="mt-2 text-gray-600">
          Gerencie as configurações e preferências do sistema
        </p>
      </div>

      {/* Ações */}
      <div className="flex justify-end mb-6 space-x-3">
        <button
          onClick={handleReset}
          className="btn btn-secondary flex items-center"
        >
          <RefreshCw className="h-4 w-4 mr-2" />
          Redefinir
        </button>
        <button
          onClick={handleSave}
          disabled={loading}
          className="btn btn-primary flex items-center"
        >
          {loading ? (
            <>
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
              Salvando...
            </>
          ) : (
            <>
              <Save className="h-4 w-4 mr-2" />
              Salvar Configurações
            </>
          )}
        </button>
      </div>

      {/* Configurações do Sistema */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Informações do Sistema */}
        <div className="card">
          <div className="card-header">
            <h3 className="text-lg font-medium text-gray-900 flex items-center">
              <Settings className="h-5 w-5 mr-2 text-blue-600" />
              Informações do Sistema
            </h3>
          </div>
          <div className="card-body space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Nome do Sistema
              </label>
              <input
                type="text"
                value={config.sistema.nome}
                onChange={(e) => setConfig({
                  ...config,
                  sistema: { ...config.sistema, nome: e.target.value }
                })}
                className="input"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Versão
              </label>
              <input
                type="text"
                value={config.sistema.versao}
                disabled
                className="input bg-gray-50"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Ambiente
              </label>
              <select
                value={config.sistema.ambiente}
                onChange={(e) => setConfig({
                  ...config,
                  sistema: { ...config.sistema, ambiente: e.target.value }
                })}
                className="input"
              >
                <option value="development">Desenvolvimento</option>
                <option value="staging">Homologação</option>
                <option value="production">Produção</option>
              </select>
            </div>
          </div>
        </div>

        {/* Configurações de Segurança */}
        <div className="card">
          <div className="card-header">
            <h3 className="text-lg font-medium text-gray-900 flex items-center">
              <Shield className="h-5 w-5 mr-2 text-green-600" />
              Segurança
            </h3>
          </div>
          <div className="card-body space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Duração da Sessão (horas)
              </label>
              <input
                type="number"
                min="1"
                max="72"
                value={config.seguranca.sessaoDuracao}
                onChange={(e) => setConfig({
                  ...config,
                  seguranca: { ...config.seguranca, sessaoDuracao: parseInt(e.target.value) }
                })}
                className="input"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Tentativas de Login
              </label>
              <input
                type="number"
                min="1"
                max="10"
                value={config.seguranca.tentativasLogin}
                onChange={(e) => setConfig({
                  ...config,
                  seguranca: { ...config.seguranca, tentativasLogin: parseInt(e.target.value) }
                })}
                className="input"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Complexidade da Senha
              </label>
              <select
                value={config.seguranca.complexidadeSenha}
                onChange={(e) => setConfig({
                  ...config,
                  seguranca: { ...config.seguranca, complexidadeSenha: e.target.value }
                })}
                className="input"
              >
                <option value="baixa">Baixa</option>
                <option value="media">Média</option>
                <option value="alta">Alta</option>
              </select>
            </div>
          </div>
        </div>

        {/* Notificações */}
        <div className="card">
          <div className="card-header">
            <h3 className="text-lg font-medium text-gray-900 flex items-center">
              <Bell className="h-5 w-5 mr-2 text-yellow-600" />
              Notificações
            </h3>
          </div>
          <div className="card-body space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <label className="text-sm font-medium text-gray-700">Notificações por Email</label>
                <p className="text-sm text-gray-500">Receber notificações por email</p>
              </div>
              <input
                type="checkbox"
                checked={config.notificacoes.email}
                onChange={(e) => setConfig({
                  ...config,
                  notificacoes: { ...config.notificacoes, email: e.target.checked }
                })}
                className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
              />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <label className="text-sm font-medium text-gray-700">Notificações Push</label>
                <p className="text-sm text-gray-500">Receber notificações no navegador</p>
              </div>
              <input
                type="checkbox"
                checked={config.notificacoes.push}
                onChange={(e) => setConfig({
                  ...config,
                  notificacoes: { ...config.notificacoes, push: e.target.checked }
                })}
                className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
              />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <label className="text-sm font-medium text-gray-700">Notificações SMS</label>
                <p className="text-sm text-gray-500">Receber notificações por SMS</p>
              </div>
              <input
                type="checkbox"
                checked={config.notificacoes.sms}
                onChange={(e) => setConfig({
                  ...config,
                  notificacoes: { ...config.notificacoes, sms: e.target.checked }
                })}
                className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
              />
            </div>
          </div>
        </div>

        {/* Aparência */}
        <div className="card">
          <div className="card-header">
            <h3 className="text-lg font-medium text-gray-900 flex items-center">
              <Palette className="h-5 w-5 mr-2 text-purple-600" />
              Aparência
            </h3>
          </div>
          <div className="card-body space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Modo de Tema
              </label>
              <select
                value={config.tema.modo}
                onChange={(e) => setConfig({
                  ...config,
                  tema: { ...config.tema, modo: e.target.value }
                })}
                className="input"
              >
                <option value="claro">Claro</option>
                <option value="escuro">Escuro</option>
                <option value="auto">Automático</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Cor Primária
              </label>
              <input
                type="color"
                value={config.tema.corPrimaria}
                onChange={(e) => setConfig({
                  ...config,
                  tema: { ...config.tema, corPrimaria: e.target.value }
                })}
                className="h-10 w-full rounded-lg border border-gray-300"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Configuracoes;
