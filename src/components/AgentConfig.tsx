import React, { useState } from 'react';
import { Save, Sparkles, Info, CheckCircle, AlertTriangle } from 'lucide-react';
import { AgentSettings } from '../types';

interface Props {
  settings: AgentSettings;
  onSave: (settings: AgentSettings) => void;
}

export default function AgentConfig({ settings, onSave }: Props) {
  const [localSettings, setLocalSettings] = useState(settings);
  const [isSaved, setIsSaved] = useState(false);

  const handleSave = () => {
    onSave(localSettings);
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Configurações do Agente</h1>
          <p className="text-slate-500">Personalize a personalidade e o conhecimento da sua IA.</p>
        </div>
        <button 
          onClick={handleSave}
          className="bg-emerald-600 text-white px-6 py-2.5 rounded-xl font-bold shadow-lg shadow-emerald-200 flex items-center gap-2 hover:bg-emerald-700 transition-colors"
        >
          {isSaved ? <CheckCircle size={18} /> : <Save size={18} />}
          {isSaved ? 'Salvo!' : 'Salvar Alterações'}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          {/* Main Prompt Section */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-slate-100 flex items-center gap-2">
              <Sparkles className="text-emerald-600" size={20} />
              <h2 className="font-bold text-slate-800">Prompt do Sistema</h2>
            </div>
            <div className="p-6">
              <textarea 
                value={localSettings.systemPrompt}
                onChange={(e) => setLocalSettings({ ...localSettings, systemPrompt: e.target.value })}
                className="w-full h-96 p-4 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all font-mono text-sm leading-relaxed"
                placeholder="Defina as instruções detalhadas para o agente..."
              />
              <div className="mt-4 flex items-center gap-2 text-xs text-slate-400">
                <Info size={14} />
                <span>Este prompt define como a IA se comporta. Use as instruções oficiais para melhores resultados.</span>
              </div>
            </div>
          </div>

          {/* Rules Section */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-slate-100">
              <h2 className="font-bold text-slate-800">Regras de Conduta</h2>
            </div>
            <div className="p-6 space-y-3">
              {localSettings.rules.map((rule, idx) => (
                <div key={idx} className="flex items-center gap-3 bg-slate-50 p-3 rounded-xl border border-slate-100">
                  <div className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center text-xs font-bold">
                    {idx + 1}
                  </div>
                  <input 
                    type="text" 
                    value={rule}
                    onChange={(e) => {
                      const newRules = [...localSettings.rules];
                      newRules[idx] = e.target.value;
                      setLocalSettings({ ...localSettings, rules: newRules });
                    }}
                    className="flex-1 bg-transparent border-none outline-none text-sm text-slate-700"
                  />
                </div>
              ))}
              <button 
                onClick={() => setLocalSettings({ ...localSettings, rules: [...localSettings.rules, ""] })}
                className="text-emerald-600 text-sm font-bold hover:underline pl-2"
              >
                + Adicionar regra
              </button>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          {/* Profile Card */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
            <h3 className="font-bold text-slate-800 mb-6">Perfil do Agente</h3>
            <div className="space-y-4">
              <div>
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1 block">Nome do Agente</label>
                <input 
                  type="text" 
                  value={localSettings.name}
                  onChange={(e) => setLocalSettings({ ...localSettings, name: e.target.value })}
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-emerald-500 text-sm"
                />
              </div>
              <div>
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1 block">Persona</label>
                <textarea 
                  value={localSettings.persona}
                  onChange={(e) => setLocalSettings({ ...localSettings, persona: e.target.value })}
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-emerald-500 text-sm h-24 resize-none"
                />
              </div>
              <div>
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1 block">Tag de Transferência</label>
                <input 
                  type="text" 
                  value={localSettings.transferKeyword}
                  onChange={(e) => setLocalSettings({ ...localSettings, transferKeyword: e.target.value })}
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-emerald-500 text-sm font-mono"
                  placeholder="Ex: [TRANSFERIR]"
                />
              </div>
            </div>
          </div>

          {/* Tips Card */}
          <div className="bg-amber-50 border border-amber-100 rounded-2xl p-6 space-y-4">
            <div className="flex items-center gap-2 text-amber-700">
              <AlertTriangle size={20} />
              <h4 className="font-bold">Dicas de Segurança</h4>
            </div>
            <ul className="text-xs text-amber-800 space-y-2 list-disc pl-4">
              <li>Nunca peça dados sensíveis como senhas ou cartões.</li>
              <li>Evite diagnósticos definitivos via chat.</li>
              <li>Sempre direcione para avaliação presencial em casos complexos.</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
