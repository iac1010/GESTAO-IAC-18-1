import React, { useRef, useState } from 'react';
import { useStore } from '../store';
import { 
  Database, Download, Upload, Trash2, 
  AlertTriangle, CheckCircle2, FileJson,
  ArrowLeft, RefreshCw, Sparkles
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { 
  demoClients, demoProducts, demoChecklistItems, demoTickets, 
  demoQuotes, demoReceipts, demoCosts, demoAppointments,
  demoPayments, demoLegalAgreements, demoConsumptionReadings,
  demoDigitalFolder, demoNotices, demoPackages, demoVisitors,
  demoEnergyData, demoAssemblies, demoCriticalEvents, demoScheduledMaintenances
} from '../demoData';

export default function Backup() {
  const { 
    clients, checklistItems, tickets, quotes, receipts, costs, 
    appointments, products, suppliers, supplyItems, supplyQuotations, 
    payments, legalAgreements, scheduledMaintenances, notifications, 
    consumptionReadings, digitalFolder, assemblies, notices, 
    packages, visitors, criticalEvents, energyData,
    companyLogo, companySignature, companyData, theme, menuOrder,
    restoreData, addNotification
  } = useStore();

  const [isImporting, setIsImporting] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleExport = () => {
    const backupData = {
      clients, checklistItems, tickets, quotes, receipts, costs, 
      appointments, products, suppliers, supplyItems, supplyQuotations, 
      payments, legalAgreements, scheduledMaintenances, notifications, 
      consumptionReadings, digitalFolder, assemblies, notices, 
      packages, visitors, criticalEvents, energyData,
      companyLogo, companySignature, companyData, theme, menuOrder,
      exportDate: new Date().toISOString(),
      version: '1.0.0'
    };

    const blob = new Blob([JSON.stringify(backupData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `backup_iacompanytec_${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    addNotification({
      title: 'Backup Exportado',
      message: 'O arquivo de backup foi gerado e baixado com sucesso.',
      type: 'SUCCESS'
    });
  };

  const handleImport = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setIsImporting(true);
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const content = e.target?.result as string;
        const data = JSON.parse(content);

        if (window.confirm('Atenção: Importar um backup irá substituir TODOS os dados atuais. Deseja continuar?')) {
          restoreData(data);
          addNotification({
            title: 'Backup Restaurado',
            message: 'Todos os dados foram restaurados com sucesso a partir do arquivo.',
            type: 'SUCCESS'
          });
        }
      } catch (error) {
        console.error('Erro ao importar backup:', error);
        alert('Erro ao processar o arquivo de backup. Verifique se o formato é válido.');
      } finally {
        setIsImporting(false);
        if (fileInputRef.current) fileInputRef.current.value = '';
      }
    };
    reader.readAsText(file);
  };

  const handleLoadDemo = () => {
    if (window.confirm('Isso irá substituir seus dados atuais por dados de demonstração. Deseja continuar?')) {
      restoreData({
        clients: demoClients,
        products: demoProducts,
        checklistItems: demoChecklistItems,
        tickets: demoTickets,
        quotes: demoQuotes,
        receipts: demoReceipts,
        costs: demoCosts,
        appointments: demoAppointments,
        payments: demoPayments,
        legalAgreements: demoLegalAgreements,
        consumptionReadings: demoConsumptionReadings,
        digitalFolder: demoDigitalFolder,
        notices: demoNotices,
        packages: demoPackages,
        visitors: demoVisitors,
        energyData: demoEnergyData,
        assemblies: demoAssemblies,
        criticalEvents: demoCriticalEvents,
        scheduledMaintenances: demoScheduledMaintenances
      });
      addNotification({
        title: 'Dados de Demo Carregados',
        message: 'O sistema foi populado com dados de demonstração.',
        type: 'INFO'
      });
    }
  };

  const handleClearAll = () => {
    if (window.confirm('PERIGO: Isso irá apagar ABSOLUTAMENTE TUDO do sistema. Esta ação não pode ser desfeita. Tem certeza absoluta?')) {
      restoreData({
        clients: [],
        checklistItems: [],
        tickets: [],
        quotes: [],
        receipts: [],
        costs: [],
        appointments: [],
        products: [],
        suppliers: [],
        supplyItems: [],
        supplyQuotations: [],
        payments: [],
        legalAgreements: [],
        scheduledMaintenances: [],
        notifications: [],
        consumptionReadings: [],
        digitalFolder: [],
        assemblies: [],
        notices: [],
        packages: [],
        visitors: [],
        criticalEvents: [],
        energyData: []
      });
      addNotification({
        title: 'Sistema Limpo',
        message: 'Todos os dados foram removidos.',
        type: 'WARNING'
      });
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link to="/" className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors">
            <ArrowLeft className="w-6 h-6" />
          </Link>
          <h1 className="text-3xl font-bold flex items-center gap-3">
            <Database className="w-8 h-8 text-primary" />
            Backup & Gestão de Dados
          </h1>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Export Card */}
        <div className="bg-white dark:bg-gray-900 p-8 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-sm space-y-6">
          <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/30 rounded-2xl flex items-center justify-center">
            <Download className="w-8 h-8 text-blue-600 dark:text-blue-400" />
          </div>
          <div>
            <h2 className="text-xl font-bold mb-2">Exportar Backup</h2>
            <p className="text-gray-500 dark:text-gray-400 text-sm">
              Baixe uma cópia completa de todos os seus dados (clientes, OS, financeiro, etc) em um único arquivo JSON.
            </p>
          </div>
          <button
            onClick={handleExport}
            className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold flex items-center justify-center gap-2 transition-all shadow-lg shadow-blue-500/20"
          >
            <FileJson className="w-5 h-5" />
            Gerar Arquivo de Backup
          </button>
        </div>

        {/* Import Card */}
        <div className="bg-white dark:bg-gray-900 p-8 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-sm space-y-6">
          <div className="w-16 h-16 bg-emerald-100 dark:bg-emerald-900/30 rounded-2xl flex items-center justify-center">
            <Upload className="w-8 h-8 text-emerald-600 dark:text-emerald-400" />
          </div>
          <div>
            <h2 className="text-xl font-bold mb-2">Importar Backup</h2>
            <p className="text-gray-500 dark:text-gray-400 text-sm">
              Restaure seus dados a partir de um arquivo de backup previamente exportado. Ideal para mudar de computador.
            </p>
          </div>
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleImport}
            accept=".json"
            className="hidden"
          />
          <button
            onClick={() => fileInputRef.current?.click()}
            disabled={isImporting}
            className="w-full py-4 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-bold flex items-center justify-center gap-2 transition-all shadow-lg shadow-emerald-500/20 disabled:opacity-50"
          >
            {isImporting ? <RefreshCw className="w-5 h-5 animate-spin" /> : <Upload className="w-5 h-5" />}
            Selecionar Arquivo e Restaurar
          </button>
        </div>

        {/* Demo Data Card */}
        <div className="bg-white dark:bg-gray-900 p-8 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-sm space-y-6">
          <div className="w-16 h-16 bg-purple-100 dark:bg-purple-900/30 rounded-2xl flex items-center justify-center">
            <Sparkles className="w-8 h-8 text-purple-600 dark:text-purple-400" />
          </div>
          <div>
            <h2 className="text-xl font-bold mb-2">Dados de Demonstração</h2>
            <p className="text-gray-500 dark:text-gray-400 text-sm">
              Popule o sistema com dados fictícios para testes e apresentações. Útil para conhecer as funcionalidades.
            </p>
          </div>
          <button
            onClick={handleLoadDemo}
            className="w-full py-4 bg-purple-600 hover:bg-purple-700 text-white rounded-xl font-bold flex items-center justify-center gap-2 transition-all shadow-lg shadow-purple-500/20"
          >
            <RefreshCw className="w-5 h-5" />
            Carregar Demo Data
          </button>
        </div>

        {/* Danger Zone Card */}
        <div className="bg-white dark:bg-gray-900 p-8 rounded-2xl border border-red-200 dark:border-red-900/30 shadow-sm space-y-6">
          <div className="w-16 h-16 bg-red-100 dark:bg-red-900/30 rounded-2xl flex items-center justify-center">
            <AlertTriangle className="w-8 h-8 text-red-600 dark:text-red-400" />
          </div>
          <div>
            <h2 className="text-xl font-bold mb-2 text-red-600">Zona de Perigo</h2>
            <p className="text-gray-500 dark:text-gray-400 text-sm">
              Apague todos os dados do sistema para começar do zero. Esta ação é irreversível.
            </p>
          </div>
          <button
            onClick={handleClearAll}
            className="w-full py-4 bg-white dark:bg-gray-900 border-2 border-red-600 text-red-600 hover:bg-red-600 hover:text-white rounded-xl font-bold flex items-center justify-center gap-2 transition-all"
          >
            <Trash2 className="w-5 h-5" />
            Limpar Todo o Sistema
          </button>
        </div>
      </div>

      <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 p-6 rounded-2xl flex gap-4">
        <AlertTriangle className="w-6 h-6 text-amber-600 shrink-0" />
        <div className="text-sm text-amber-800 dark:text-amber-300">
          <p className="font-bold mb-1">Dica de Segurança:</p>
          <p>Recomendamos exportar um backup semanalmente e guardá-lo em um local seguro (como Google Drive ou Dropbox). Isso garante que você nunca perca suas informações caso precise trocar de dispositivo ou limpar o navegador.</p>
        </div>
      </div>
    </div>
  );
}
