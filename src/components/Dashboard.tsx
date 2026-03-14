import React from 'react';
import { 
  Users, 
  MessageSquare, 
  TrendingUp, 
  Clock,
  ArrowUpRight,
  ArrowDownRight,
  Calendar
} from 'lucide-react';
import { motion } from 'motion/react';

export default function Dashboard() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-800">Bem-vinda de volta, Dra Camila</h1>
        <p className="text-slate-500">Aqui está o que aconteceu com seu atendente virtual hoje.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Total de Conversas" 
          value="1,284" 
          change="+12.5%" 
          positive={true} 
          icon={<MessageSquare className="text-blue-600" />}
          color="bg-blue-50"
        />
        <StatCard 
          title="Novos Leads" 
          value="48" 
          change="+5.2%" 
          positive={true} 
          icon={<Users className="text-emerald-600" />}
          color="bg-emerald-50"
        />
        <StatCard 
          title="Taxa de Resposta" 
          value="99.8%" 
          change="-0.1%" 
          positive={false} 
          icon={<Clock className="text-amber-600" />}
          color="bg-amber-50"
        />
        <StatCard 
          title="Agendamentos" 
          value="12" 
          change="+18.3%" 
          positive={true} 
          icon={<Calendar className="text-purple-600" />}
          color="bg-purple-50"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Activity */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-slate-100 flex items-center justify-between">
            <h2 className="font-bold text-slate-800">Atividade Recente</h2>
            <button className="text-sm text-emerald-600 font-medium hover:underline">Ver tudo</button>
          </div>
          <div className="divide-y divide-slate-50">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="p-4 hover:bg-slate-50 transition-colors flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 font-medium">
                  {String.fromCharCode(64 + i)}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-semibold text-slate-800">Paciente {i}</p>
                  <p className="text-xs text-slate-500">Interessada em Botox e Preenchimento</p>
                </div>
                <div className="text-right">
                  <p className="text-xs font-medium text-slate-400">Há {i * 10} min</p>
                  <span className="inline-block px-2 py-0.5 bg-emerald-100 text-emerald-700 text-[10px] font-bold rounded-full uppercase tracking-wider">
                    Respondido
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="space-y-6">
          <div className="bg-emerald-600 rounded-2xl p-6 text-white shadow-lg shadow-emerald-200 relative overflow-hidden">
            <div className="relative z-10">
              <h3 className="font-bold text-lg mb-2">Status do Agente</h3>
              <div className="flex items-center gap-2 mb-4">
                <span className="w-2 h-2 bg-emerald-300 rounded-full animate-pulse"></span>
                <span className="text-emerald-100 text-sm">Online e respondendo</span>
              </div>
              <button className="w-full py-2 bg-white text-emerald-700 rounded-xl font-bold text-sm hover:bg-emerald-50 transition-colors">
                Pausar Atendente
              </button>
            </div>
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-white/10 rounded-full blur-2xl"></div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
            <h3 className="font-bold text-slate-800 mb-4">Dica do Dia</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              "Personalize seu prompt para incluir os horários de pico da sua clínica. Isso ajuda o agente a gerenciar melhor as expectativas de agendamento."
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ title, value, change, positive, icon, color }: any) {
  return (
    <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between mb-4">
        <div className={`w-12 h-12 ${color} rounded-xl flex items-center justify-center`}>
          {icon}
        </div>
        <div className={`flex items-center gap-1 text-xs font-bold ${positive ? 'text-emerald-600' : 'text-red-500'}`}>
          {positive ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
          {change}
        </div>
      </div>
      <p className="text-slate-500 text-sm font-medium">{title}</p>
      <h3 className="text-2xl font-bold text-slate-800 mt-1">{value}</h3>
    </div>
  );
}
