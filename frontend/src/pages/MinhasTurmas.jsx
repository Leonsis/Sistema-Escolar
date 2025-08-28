import React, { useState, useEffect } from 'react';
import { 
  GraduationCap, 
  BookOpen, 
  Users, 
  Calendar,
  Clock,
  MapPin
} from 'lucide-react';

const MinhasTurmas = () => {
  const [turmas, setTurmas] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simular carregamento de dados
    const mockTurmas = [
      { 
        id: 1, 
        nome: '1º Ano A', 
        ano: '2024', 
        periodo: 'Manhã',
        professor: 'João Silva',
        sala: 'Sala 101',
        horario: '07:30 - 12:00',
        materias: [
          { nome: 'Matemática', professor: 'João Silva', nota: 8.5 },
          { nome: 'Português', professor: 'Maria Santos', nota: 9.0 },
          { nome: 'História', professor: 'Carlos Lima', nota: 7.5 },
          { nome: 'Geografia', professor: 'Ana Costa', nota: 8.0 }
        ]
      },
      { 
        id: 2, 
        nome: '2º Ano B', 
        ano: '2024', 
        periodo: 'Tarde',
        professor: 'Maria Santos',
        sala: 'Sala 205',
        horario: '13:30 - 18:00',
        materias: [
          { nome: 'Física', professor: 'Pedro Oliveira', nota: 8.0 },
          { nome: 'Química', professor: 'Lucia Silva', nota: 7.8 },
          { nome: 'Biologia', professor: 'Roberto Santos', nota: 8.2 },
          { nome: 'Inglês', professor: 'Sofia Costa', nota: 9.5 }
        ]
      }
    ];

    setTimeout(() => {
      setTurmas(mockTurmas);
      setLoading(false);
    }, 1000);
  }, []);

  const calcularMediaGeral = (materias) => {
    const soma = materias.reduce((total, materia) => total + materia.nota, 0);
    return (soma / materias.length).toFixed(1);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Minhas Turmas</h1>
        <p className="mt-2 text-gray-600">
          Visualize suas turmas, horários e notas
        </p>
      </div>

      {/* Cards de estatísticas */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="card">
          <div className="card-body">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <GraduationCap className="h-8 w-8 text-blue-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-500">Total de Turmas</p>
                <p className="text-2xl font-semibold text-gray-900">{turmas.length}</p>
              </div>
            </div>
          </div>
        </div>
        
        <div className="card">
          <div className="card-body">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <BookOpen className="h-8 w-8 text-green-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-500">Total de Matérias</p>
                <p className="text-2xl font-semibold text-gray-900">
                  {turmas.reduce((total, turma) => total + turma.materias.length, 0)}
                </p>
              </div>
            </div>
          </div>
        </div>
        
        <div className="card">
          <div className="card-body">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <Users className="h-8 w-8 text-purple-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-500">Média Geral</p>
                <p className="text-2xl font-semibold text-gray-900">
                  {(turmas.reduce((total, turma) => total + parseFloat(calcularMediaGeral(turma.materias)), 0) / turmas.length).toFixed(1)}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Lista de Turmas */}
      <div className="space-y-6">
        {turmas.map((turma) => (
          <div key={turma.id} className="card">
            <div className="card-header">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-medium text-gray-900">{turma.nome}</h3>
                  <p className="text-sm text-gray-500">{turma.ano} - {turma.periodo}</p>
                </div>
                <div className="flex items-center space-x-4 text-sm text-gray-500">
                  <div className="flex items-center">
                    <MapPin className="h-4 w-4 mr-1" />
                    {turma.sala}
                  </div>
                  <div className="flex items-center">
                    <Clock className="h-4 w-4 mr-1" />
                    {turma.horario}
                  </div>
                </div>
              </div>
            </div>
            <div className="card-body">
              <div className="mb-4">
                <p className="text-sm text-gray-600">
                  <strong>Professor Responsável:</strong> {turma.professor}
                </p>
              </div>
              
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Matéria
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Professor
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Nota
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {turma.materias.map((materia, index) => (
                      <tr key={index} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                          {materia.nome}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {materia.professor}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                            materia.nota >= 7 ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                          }`}>
                            {materia.nota}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              
              <div className="mt-4 pt-4 border-t border-gray-200">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium text-gray-700">
                    Média da Turma: {calcularMediaGeral(turma.materias)}
                  </span>
                  <button className="btn btn-secondary text-sm">
                    Ver Detalhes
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MinhasTurmas;
