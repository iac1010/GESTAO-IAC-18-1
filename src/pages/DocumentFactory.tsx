import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, FileText, Sparkles, Download, Copy, Check, PenTool, ScrollText, FileSignature, Megaphone, Gavel } from 'lucide-react';
import { GoogleGenAI } from "@google/genai";
import { useStore } from '../store';

const docTypes = [
  { id: 'edital', name: 'Edital de Convocação', icon: Gavel, description: 'Convocação para assembleias e reuniões.' },
  { id: 'regimento', name: 'Regimento Interno', icon: ScrollText, description: 'Regras e normas de convivência.' },
  { id: 'notificacao', name: 'Notificação Extrajudicial', icon: Megaphone, description: 'Avisos formais para condôminos.' },
  { id: 'ata', name: 'Ata de Assembleia', icon: FileSignature, description: 'Registro formal de decisões tomadas.' },
  { id: 'comunicado', name: 'Comunicado Geral', icon: FileText, description: 'Avisos rápidos para o mural.' },
];

export default function DocumentFactory() {
  const navigate = useNavigate();
  const { theme } = useStore();
  const [selectedType, setSelectedType] = useState(docTypes[0]);
  const [context, setContext] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedDoc, setGeneratedDoc] = useState('');
  const [copied, setCopied] = useState(false);

  const handleGenerate = async () => {
    if (!context.trim()) return;
    
    setIsGenerating(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });
      
      const prompt = `Você é um assistente jurídico especializado em gestão condominial brasileira. 
      Gere um documento do tipo "${selectedType.name}" baseado no seguinte contexto: "${context}".
      O documento deve ser formal, seguir as normas da ABNT e a legislação brasileira (Código Civil).
      Retorne apenas o texto do documento formatado em Markdown, sem comentários adicionais.`;

      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: prompt,
      });

      setGeneratedDoc(response.text || '');
    } catch (error) {
      console.error("Erro ao gerar documento:", error);
      alert("Erro ao gerar documento. Verifique sua conexão ou chave de API.");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(generatedDoc);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex items-center gap-4 mb-8">
        <button 
          onClick={() => navigate('/')}
          className="p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-zinc-800 transition-colors"
        >
          <ArrowLeft className="w-6 h-6" />
        </button>
        <div>
          <h1 className="text-3xl font-black tracking-tight">Fábrica de Documentos</h1>
          <p className="text-gray-500 dark:text-gray-400">Redação instantânea com precisão jurídica e IA</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Configuração */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white dark:bg-zinc-900 rounded-3xl p-6 border border-gray-100 dark:border-zinc-800 shadow-sm">
            <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
              <PenTool className="w-5 h-5 text-primary" />
              Tipo de Documento
            </h2>
            <div className="space-y-2">
              {docTypes.map((type) => (
                <button
                  key={type.id}
                  onClick={() => setSelectedType(type)}
                  className={`w-full flex items-center gap-3 p-3 rounded-2xl transition-all text-left ${
                    selectedType.id === type.id 
                      ? 'bg-primary text-white shadow-lg shadow-primary/20 scale-[1.02]' 
                      : 'hover:bg-gray-50 dark:hover:bg-zinc-800 text-gray-600 dark:text-gray-400'
                  }`}
                >
                  <type.icon className="w-5 h-5" />
                  <div>
                    <p className="text-sm font-bold">{type.name}</p>
                    <p className="text-[10px] opacity-70">{type.description}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="bg-white dark:bg-zinc-900 rounded-3xl p-6 border border-gray-100 dark:border-zinc-800 shadow-sm">
            <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-primary" />
              Contexto e Detalhes
            </h2>
            <textarea
              value={context}
              onChange={(e) => setContext(e.target.value)}
              placeholder="Ex: Assembleia para eleição de síndico dia 20/10 às 19h no salão de festas..."
              className="w-full h-40 bg-gray-50 dark:bg-zinc-800 border-none rounded-2xl p-4 text-sm focus:ring-2 focus:ring-primary transition-all resize-none"
            />
            <button
              onClick={handleGenerate}
              disabled={isGenerating || !context.trim()}
              className="w-full mt-4 btn-primary disabled:opacity-50 disabled:scale-100"
            >
              {isGenerating ? (
                <>
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Gerando...
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5" />
                  Gerar Documento
                </>
              )}
            </button>
          </div>
        </div>

        {/* Visualização */}
        <div className="lg:col-span-2">
          <div className="bg-white dark:bg-zinc-900 rounded-3xl border border-gray-100 dark:border-zinc-800 shadow-sm overflow-hidden flex flex-col h-[calc(100vh-250px)]">
            <div className="p-4 border-b border-gray-100 dark:border-zinc-800 flex justify-between items-center bg-gray-50/50 dark:bg-zinc-800/50">
              <div className="flex items-center gap-2">
                <FileText className="w-5 h-5 text-primary" />
                <span className="font-bold text-sm">Visualização do Documento</span>
              </div>
              {generatedDoc && (
                <div className="flex gap-2">
                  <button 
                    onClick={handleCopy}
                    className="p-2 hover:bg-gray-200 dark:hover:bg-zinc-700 rounded-xl transition-colors text-gray-600 dark:text-gray-400"
                    title="Copiar Texto"
                  >
                    {copied ? <Check className="w-5 h-5 text-green-500" /> : <Copy className="w-5 h-5" />}
                  </button>
                  <button 
                    className="p-2 hover:bg-gray-200 dark:hover:bg-zinc-700 rounded-xl transition-colors text-gray-600 dark:text-gray-400"
                    title="Baixar PDF"
                  >
                    <Download className="w-5 h-5" />
                  </button>
                </div>
              )}
            </div>
            
            <div className="flex-1 p-8 overflow-y-auto prose dark:prose-invert max-w-none">
              {generatedDoc ? (
                <div className="whitespace-pre-wrap font-serif text-lg leading-relaxed">
                  {generatedDoc}
                </div>
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-gray-400 text-center space-y-4">
                  <div className="p-6 bg-gray-50 dark:bg-zinc-800 rounded-full">
                    <ScrollText className="w-12 h-12 opacity-20" />
                  </div>
                  <div>
                    <p className="font-bold">Nenhum documento gerado</p>
                    <p className="text-sm">Preencha o contexto e clique em "Gerar Documento"</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
