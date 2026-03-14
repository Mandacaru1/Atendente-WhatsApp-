import React, { useState } from 'react';
import { QrCode, RefreshCw, CheckCircle2, AlertCircle, Smartphone } from 'lucide-react';
import { motion } from 'motion/react';

export default function WhatsAppConnect() {
  const [status, setStatus] = useState<'idle' | 'scanning' | 'connected'>('idle');

  const handleConnect = () => {
    setStatus('scanning');
    setTimeout(() => setStatus('connected'), 3000);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold text-slate-800">Conectar seu WhatsApp</h1>
        <p className="text-slate-500">Escaneie o QR Code abaixo para ativar seu atendente virtual.</p>
      </div>

      <div className="bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden grid grid-cols-1 md:grid-cols-2">
        <div className="p-12 flex flex-col items-center justify-center bg-slate-50 border-r border-slate-100">
          {status === 'idle' && (
            <div className="relative group cursor-pointer" onClick={handleConnect}>
              <div className="w-64 h-64 bg-white p-4 rounded-2xl shadow-inner border border-slate-200 flex items-center justify-center">
                <QrCode size={200} className="text-slate-800 opacity-80 group-hover:opacity-100 transition-opacity" />
              </div>
              <div className="absolute inset-0 flex items-center justify-center bg-white/60 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl">
                <button className="bg-emerald-600 text-white px-6 py-3 rounded-xl font-bold shadow-lg shadow-emerald-200 flex items-center gap-2">
                  <RefreshCw size={18} />
                  Gerar QR Code
                </button>
              </div>
            </div>
          )}

          {status === 'scanning' && (
            <div className="flex flex-col items-center gap-6">
              <div className="w-64 h-64 bg-white p-4 rounded-2xl shadow-inner border border-slate-200 flex items-center justify-center relative overflow-hidden">
                <QrCode size={200} className="text-slate-200" />
                <motion.div 
                  className="absolute top-0 left-0 w-full h-1 bg-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.5)]"
                  animate={{ top: ['0%', '100%', '0%'] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                />
              </div>
              <p className="text-emerald-600 font-bold animate-pulse">Aguardando leitura...</p>
            </div>
          )}

          {status === 'connected' && (
            <motion.div 
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="flex flex-col items-center gap-4 text-center"
            >
              <div className="w-24 h-24 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mb-2">
                <CheckCircle2 size={48} />
              </div>
              <h3 className="text-xl font-bold text-slate-800">WhatsApp Conectado!</h3>
              <p className="text-slate-500 text-sm max-w-[200px]">
                Seu atendente já está pronto para responder seus clientes.
              </p>
              <button 
                onClick={() => setStatus('idle')}
                className="mt-4 text-sm text-red-500 font-medium hover:underline"
              >
                Desconectar dispositivo
              </button>
            </motion.div>
          )}
        </div>

        <div className="p-12 space-y-8">
          <h3 className="text-xl font-bold text-slate-800">Instruções</h3>
          
          <div className="space-y-6">
            <Step number={1} text="Abra o WhatsApp no seu celular" />
            <Step number={2} text="Toque em Mais opções ou Configurações e selecione Aparelhos conectados" />
            <Step number={3} text="Toque em Conectar um aparelho" />
            <Step number={4} text="Aponte seu celular para esta tela para capturar o código" />
          </div>

          <div className="bg-amber-50 border border-amber-100 p-4 rounded-2xl flex gap-3">
            <AlertCircle className="text-amber-600 shrink-0" size={20} />
            <p className="text-xs text-amber-800 leading-relaxed">
              Mantenha seu celular conectado à internet para garantir que o atendente responda em tempo real.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Step({ number, text }: { number: number, text: string }) {
  return (
    <div className="flex gap-4">
      <div className="w-8 h-8 rounded-full bg-slate-100 text-slate-500 flex items-center justify-center font-bold text-sm shrink-0">
        {number}
      </div>
      <p className="text-slate-600 text-sm leading-relaxed">{text}</p>
    </div>
  );
}
