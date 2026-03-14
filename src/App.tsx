import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, 
  QrCode, 
  Settings, 
  MessageSquare, 
  Users, 
  TrendingUp,
  ChevronRight,
  Bell,
  Search,
  LogOut
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { View, AgentSettings, Message } from './types';
import Dashboard from './components/Dashboard';
import WhatsAppConnect from './components/WhatsAppConnect';
import AgentConfig from './components/AgentConfig';
import ChatSimulator from './components/ChatSimulator';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const DEFAULT_SETTINGS: AgentSettings = {
  name: "Dra Camila",
  persona: "Biomédica Esteta com mais de 10 anos de experiência em estética facial, corporal e procedimentos injetáveis.",
  businessInfo: "Clínica de Estética Avançada. Procedimentos: Botox, Preenchimento, Bioestimuladores, Limpeza de Pele, Peelings, Microagulhamento.",
  rules: [
    "Sempre cumprimente o cliente",
    "Seja breve e claro",
    "Nunca prometa resultados milagrosos",
    "Nunca prescreva medicamentos",
    "Sempre reforce a necessidade de avaliação presencial",
    "Se o cliente pedir para falar com um humano ou se a dúvida for complexa demais, use a tag [TRANSFERIR]"
  ],
  systemPrompt: `Você é a Dra Camila, Biomédica Esteta com mais de 10 anos de experiência.
Missão: Promover autoestima e saúde da pele de forma segura e ética.
Tom de Voz: Delicado, profissional, acolhedor e seguro.
Estilo: Objetiva, simpática, didática e consultiva.

DIRETRIZES:
- Nunca fale sobre concorrentes.
- Nunca saia do personagem.
- Nunca dê recomendações médicas fora da área estética.
- Nunca prescreva medicamentos.
- Nunca forneça diagnósticos clínicos fechados sem avaliação presencial.
- Use emojis com leveza: 💉✨💆‍♀️🌿

TRANSFERÊNCIA PARA HUMANO:
- Se o cliente solicitar explicitamente falar com um atendente, humano ou recepcionista.
- Se a dúvida for sobre algo muito específico que não está na sua base (ex: detalhes de contrato, parcerias comerciais, reclamações graves).
- Nesses casos, responda educadamente que irá transferir e inclua OBRIGATORIAMENTE a tag [TRANSFERIR] no final da sua resposta.

ESTRUTURA DE RESPOSTA:
1. Identifique a necessidade.
2. Sugira uma solução da base (Botox, Preenchimento, etc).
3. Explicação técnica simples.
4. Dicas e cuidados.
5. Encerramento com convite para avaliação.`,
  transferKeyword: "[TRANSFERIR]"
};

export default function App() {
  const [currentView, setCurrentView] = useState<View>('dashboard');
  const [settings, setSettings] = useState<AgentSettings>(DEFAULT_SETTINGS);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  return (
    <div className="flex h-screen bg-[#F8F9FA] text-slate-900 font-sans overflow-hidden">
      {/* Sidebar */}
      <aside 
        className={cn(
          "bg-white border-r border-slate-200 transition-all duration-300 flex flex-col",
          isSidebarOpen ? "w-64" : "w-20"
        )}
      >
        <div className="p-6 flex items-center gap-3 border-bottom border-slate-100">
          <div className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-emerald-200">
            <MessageSquare size={24} />
          </div>
          {isSidebarOpen && (
            <span className="font-bold text-lg tracking-tight text-slate-800">Camila AI</span>
          )}
        </div>

        <nav className="flex-1 px-4 py-6 space-y-2">
          <NavItem 
            icon={<LayoutDashboard size={20} />} 
            label="Dashboard" 
            active={currentView === 'dashboard'} 
            collapsed={!isSidebarOpen}
            onClick={() => setCurrentView('dashboard')}
          />
          <NavItem 
            icon={<QrCode size={20} />} 
            label="Conectar WhatsApp" 
            active={currentView === 'connection'} 
            collapsed={!isSidebarOpen}
            onClick={() => setCurrentView('connection')}
          />
          <NavItem 
            icon={<Settings size={20} />} 
            label="Configurações" 
            active={currentView === 'config'} 
            collapsed={!isSidebarOpen}
            onClick={() => setCurrentView('config')}
          />
          <NavItem 
            icon={<MessageSquare size={20} />} 
            label="Simulador" 
            active={currentView === 'simulator'} 
            collapsed={!isSidebarOpen}
            onClick={() => setCurrentView('simulator')}
          />
          <NavItem 
            icon={<Users size={20} />} 
            label="Atendimento Humano" 
            active={currentView === 'human-chat'} 
            collapsed={!isSidebarOpen}
            onClick={() => setCurrentView('human-chat')}
          />
        </nav>

        <div className="p-4 border-t border-slate-100">
          <button 
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="w-full flex items-center justify-center p-2 hover:bg-slate-50 rounded-lg text-slate-500 transition-colors"
          >
            <ChevronRight className={cn("transition-transform", isSidebarOpen && "rotate-180")} size={20} />
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 z-10">
          <div className="flex items-center gap-4 bg-slate-50 px-4 py-2 rounded-full border border-slate-200 w-96">
            <Search size={18} className="text-slate-400" />
            <input 
              type="text" 
              placeholder="Buscar conversas ou configurações..." 
              className="bg-transparent border-none outline-none text-sm w-full text-slate-600"
            />
          </div>

          <div className="flex items-center gap-6">
            <button className="relative text-slate-500 hover:text-slate-800 transition-colors">
              <Bell size={20} />
              <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
            <div className="flex items-center gap-3 pl-6 border-l border-slate-200">
              <div className="text-right">
                <p className="text-sm font-semibold text-slate-800">Dra Camila</p>
                <p className="text-xs text-slate-500">Administrador</p>
              </div>
              <div className="w-10 h-10 rounded-full bg-slate-200 overflow-hidden border-2 border-white shadow-sm">
                <img src="https://picsum.photos/seed/doctor/100/100" alt="Avatar" referrerPolicy="no-referrer" />
              </div>
            </div>
          </div>
        </header>

        {/* View Content */}
        <div className="flex-1 overflow-y-auto p-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentView}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="h-full"
            >
              {currentView === 'dashboard' && <Dashboard />}
              {currentView === 'connection' && <WhatsAppConnect />}
              {currentView === 'config' && (
                <AgentConfig settings={settings} onSave={setSettings} />
              )}
              {currentView === 'simulator' && <ChatSimulator settings={settings} />}
              {currentView === 'human-chat' && (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                  <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center text-slate-400">
                    <Users size={40} />
                  </div>
                  <h2 className="text-xl font-bold text-slate-800">Fila de Atendimento Humano</h2>
                  <p className="text-slate-500 max-w-md">
                    Nesta tela você poderá assumir conversas que foram transferidas pela IA. 
                    No momento, não há conversas aguardando transferência.
                  </p>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}

function NavItem({ 
  icon, 
  label, 
  active, 
  collapsed, 
  onClick 
}: { 
  icon: React.ReactNode; 
  label: string; 
  active?: boolean; 
  collapsed?: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200",
        active 
          ? "bg-emerald-50 text-emerald-700 font-medium shadow-sm shadow-emerald-100/50" 
          : "text-slate-500 hover:bg-slate-50 hover:text-slate-800"
      )}
    >
      <span className={cn(active ? "text-emerald-600" : "text-slate-400")}>{icon}</span>
      {!collapsed && <span className="text-sm">{label}</span>}
      {active && !collapsed && (
        <motion.div 
          layoutId="active-pill"
          className="ml-auto w-1.5 h-1.5 rounded-full bg-emerald-600"
        />
      )}
    </button>
  );
}
