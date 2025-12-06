"use client";

import { useState, useEffect } from "react";
import { Moon, Sun, ChevronRight, Plus, Minus, X } from "lucide-react";

export default function Home() {
  const [theme, setTheme] = useState<"light" | "dark">("dark");
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);
  const [isAbrirModalOpen, setIsAbrirModalOpen] = useState(false);
  const [isCadastrarModalOpen, setIsCadastrarModalOpen] = useState(false);
  const [isSuporteModalOpen, setIsSuporteModalOpen] = useState(false);

  const isDark = theme === "dark";

  useEffect(() => {
    try {
      const stored = localStorage.getItem("theme");
      if (stored === "light" || stored === "dark") {
        setTheme(stored);
      }
    } catch {}
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem("theme", theme);
    } catch {}
  }, [theme]);

  useEffect(() => {
    const open = isAbrirModalOpen || isCadastrarModalOpen || isSuporteModalOpen;
    document.body.style.overflow = open ? "hidden" : "unset";
  }, [isAbrirModalOpen, isCadastrarModalOpen, isSuporteModalOpen]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  const toggleFaq = (index: number) => {
    setOpenFaqIndex((prev) => (prev === index ? null : index));
  };

  const openAbrirModal = () => setIsAbrirModalOpen(true);
  const closeAbrirModal = () => setIsAbrirModalOpen(false);

  const openCadastrarModal = () => setIsCadastrarModalOpen(true);
  const closeCadastrarModal = () => setIsCadastrarModalOpen(false);

  const openSuporteModal = () => setIsSuporteModalOpen(true);
  const closeSuporteModal = () => setIsSuporteModalOpen(false);

  type PillProps = {
    selected: boolean;
    onClick: () => void;
    children: React.ReactNode;
  };

  const PillButton = ({ selected, onClick, children }: PillProps) => (
    <button
      onClick={onClick}
      className={
        "px-4 py-2.5 rounded-full text-sm font-medium transition-all duration-200 border " +
        (selected
          ? isDark
            ? "bg-white text-black border-white shadow"
            : "bg-black text-white border-black shadow"
          : isDark
          ? "bg-white/5 text-white border-white/20 hover:bg-white/10"
          : "bg-black/5 text-black border-black/10 hover:bg-black/10")
      }
    >
      {children}
    </button>
  );

  const faqItems = [
    {
      question: "Por que não cobram pelo serviço?",
      answer:
        "Estamos em fase beta testando nossa automação com IA. Em troca do seu uso e feedback, isentamos 100% dos honorários de abertura da Empresa. Você paga apenas as taxas oficiais do governo.",
    },
    {
      question: "Quanto custa a taxa do estado?",
      answer:
        "Varia conforme o estado escolhido (Ex: Flórida ~$125, Wyoming ~$100). O valor exato é informado no WhatsApp antes de confirmarmos o pedido. Não cobramos taxa sobre essa informação.",
    },
    {
      question: "Quais documentos eu preciso?",
      answer:
        "Apenas uma cópia válida do seu passaporte (ou ID americano) e um endereço dentro do estado escolhido para registro. Se não tiver endereço, oferecemos serviço de escritório virtual.",
    },
    {
      question: "Quem é a TaxID.ai?",
      answer:
        "Somos uma iniciativa da Support.Services (Grupo WeAre), especializados em serviços fiscais nos EUA. Unimos expertise humana com tecnologia para reduzir custos.",
    },
  ];

  return (
    <div className={isDark ? "min-h-screen bg-[#050505] text-white" : "min-h-screen bg-white text-[#09090B]"}>
      {/* Header */}
      <header className={`sticky top-0 z-40 backdrop-blur-md border-b ${isDark ? "bg-[#050505]/80 border-white/10" : "bg-white/80 border-[#E4E4E7]"}`}>
        <div className="max-w-[900px] mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className="text-xl font-bold">TaxID.ai</span>
            <span className="text-sm text-gray-500">by Support.Services</span>
          </div>
          <button onClick={toggleTheme} className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800">
            {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* Hero */}
      <section className="max-w-[900px] mx-auto px-4 sm:px-6 py-10 sm:py-14 text-center space-y-6">
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold">
          Abra Empresa nos EUA com o TaxID.AI
        </h1>
        <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
          Otimize Seu Tempo e Abra uma Empresa na America - Sem honorários profissionais, apenas com as taxas obrigatórias do Estado.
        </p>
        <div className="inline-flex items-center px-4 py-2 rounded-full bg-blue-100 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 text-sm font-medium">
          ✨ Serviço automatizado com IA · Beta
        </div>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button onClick={openAbrirModal} className="inline-flex items-center px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors">
            Abrir Nova Empresa
            <ChevronRight className="w-4 h-4 ml-2" />
          </button>
          <button onClick={openCadastrarModal} className="inline-flex items-center px-6 py-3 border border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-lg font-medium transition-colors">
            Cadastrar empresa existente
          </button>
        </div>
        <div className="space-y-2">
          <p className="text-sm text-gray-500 dark:text-gray-400">🔒 Processo 100% Online e Seguro</p>
          <p className="text-sm text-gray-500 dark:text-gray-400">⭐⭐⭐⭐⭐ 4.9</p>
        </div>
      </section>

      {/* Seção Como funciona / O que está incluso */}
      <section className="max-w-[900px] mx-auto px-4 sm:px-6 py-10 sm:py-14">
        <div className="grid gap-8 md:grid-cols-2">
          <div className="space-y-6">
            <h2 className="text-2xl font-bold">Como funciona</h2>
            <div className="space-y-4">
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">1</div>
                <div>
                  <h3 className="font-semibold">Preencha o Formulário</h3>
                  <p className="text-gray-600 dark:text-gray-300">Forneça seus dados e estipule como será a empresa.</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">2</div>
                <div>
                  <h3 className="font-semibold">O Agente IA cuida da burocracia</h3>
                  <p className="text-gray-600 dark:text-gray-300">Após o pagamento da taxa estadual selecionada, nosso Agente IA prepara os documentos e aplica seu EIN.</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">3</div>
                <div>
                  <h3 className="font-semibold">Empresa Aberta</h3>
                  <p className="text-gray-600 dark:text-gray-300">Você receberá os documentos e já estará pronto para começar a faturar.</p>
                </div>
              </div>
            </div>
          </div>
          <div className="space-y-6">
            <h2 className="text-2xl font-bold">O que está incluso (Grátis)</h2>
            <div className="space-y-4">
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-6 h-6 bg-green-600 text-white rounded-full flex items-center justify-center">✓</div>
                <div>
                  <h3 className="font-semibold">Isenção de Honorários</h3>
                  <p className="text-gray-600 dark:text-gray-300">Programa Beta (Economize até $1.500)</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-6 h-6 bg-green-600 text-white rounded-full flex items-center justify-center">✓</div>
                <div>
                  <h3 className="font-semibold">Registro Estadual</h3>
                  <p className="text-gray-600 dark:text-gray-300">LLC ou CORP no estado escolhido</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-6 h-6 bg-green-600 text-white rounded-full flex items-center justify-center">✓</div>
                <div>
                  <h3 className="font-semibold">Número Federal (EIN)</h3>
                  <p className="text-gray-600 dark:text-gray-300">Equivalente ao CNPJ americano</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-6 h-6 bg-green-600 text-white rounded-full flex items-center justify-center">✓</div>
                <div>
                  <h3 className="font-semibold">Banking Partners</h3>
                  <p className="text-gray-600 dark:text-gray-300">Acesso a banco digital Americano</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-[900px] mx-auto px-4 sm:px-6 py-10 sm:py-14">
        <div className="text-center space-y-4">
          <h2 className="text-2xl font-bold">
            Perguntas <span className={isDark ? "text-[#3B82F6]" : "text-[#2563EB]"}>Frequentes</span>
          </h2>
          <p className="text-gray-600 dark:text-gray-300">
            Precisa de Ajuda? Fale com o nosso Suporte{" "}
            <button onClick={openSuporteModal} className="text-blue-600 hover:underline">
              clicando aqui
            </button>
          </p>
        </div>
        <div className="mt-8 space-y-4">
          {faqItems.map((item, index) => (
            <div key={index} className="border border-gray-200 dark:border-gray-700 rounded-lg">
              <button
                onClick={() => toggleFaq(index)}
                className="w-full flex items-center justify-between p-4 text-left hover:bg-gray-50 dark:hover:bg-gray-800"
              >
                <span className="font-medium">{item.question}</span>
                {openFaqIndex === index ? <Minus className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
              </button>
              {openFaqIndex === index && (
                <div className="p-4 pt-0 text-gray-600 dark:text-gray-300">
                  {item.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* CTA final */}
      <section className="max-w-[900px] mx-auto px-4 sm:px-6 py-10 sm:py-14">
        <div className="text-center space-y-6 p-8 rounded-2xl bg-blue-50 dark:bg-blue-900/10 border border-blue-200 dark:border-blue-800">
          <h2 className="text-2xl font-bold">
            Vamos começar seu <span className={isDark ? "text-[#3B82F6]" : "text-[#2563EB]"}>Novo Negócio Global</span>?
          </h2>
          <p className="text-gray-600 dark:text-gray-300">Processo seguro, rápido e sem custos de serviço.</p>
          <button onClick={openAbrirModal} className="inline-flex items-center px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors">
            Abrir Nova Empresa
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-200 dark:border-gray-700">
        <div className="max-w-[900px] mx-auto px-4 sm:px-6 py-8 space-y-6">
          <p className="text-sm text-gray-500 dark:text-gray-400 text-center max-w-4xl mx-auto">
            Disclaimer: O programa beta TaxID.ai oferece isenção de honorários profissionais apenas para o processo de abertura de empresa e obtenção de EIN. Taxas oficiais estaduais/federais e serviços de terceiros (como banking) ou adicionais (escritório virtual, contabilidade) não estão inclusos na gratuidade. Serviço prestado pela equipe Support.Services (WeAre Inc).
          </p>
          <div className="text-center text-sm text-gray-500 dark:text-gray-400">
            Inc.Solutions · MyTaxes.Online · RegisterAgent.co · IRS.Tax · TaxID.io · TaxID.ai · Audit.Care
          </div>
          <div className="text-center text-sm text-gray-500 dark:text-gray-400">
            © WeAre Inc. All rights reserved.
          </div>
        </div>
      </footer>

      {/* Modais */}
      {isAbrirModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={closeAbrirModal}></div>
          <div className={`relative w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-2xl shadow-2xl p-6 sm:p-8 ${isDark ? "bg-[#1C1C1E]" : "bg-white"}`}>
            <button onClick={closeAbrirModal} className="absolute top-4 right-4 p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full">
              <X className="w-5 h-5" />
            </button>
            <h3 className="text-xl font-bold mb-4">Abrir Empresa</h3>
            <p className="text-gray-600 dark:text-gray-300">O formulário completo será implementado depois.</p>
          </div>
        </div>
      )}

      {isCadastrarModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={closeCadastrarModal}></div>
          <div className={`relative w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-2xl shadow-2xl p-6 sm:p-8 ${isDark ? "bg-[#1C1C1E]" : "bg-white"}`}>
            <button onClick={closeCadastrarModal} className="absolute top-4 right-4 p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full">
              <X className="w-5 h-5" />
            </button>
            <h3 className="text-xl font-bold mb-4">Cadastrar Empresa</h3>
            <p className="text-gray-600 dark:text-gray-300">O formulário completo será implementado depois.</p>
          </div>
        </div>
      )}

      {isSuporteModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={closeSuporteModal}></div>
          <div className={`relative w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-2xl shadow-2xl p-6 sm:p-8 ${isDark ? "bg-[#1C1C1E]" : "bg-white"}`}>
            <button onClick={closeSuporteModal} className="absolute top-4 right-4 p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full">
              <X className="w-5 h-5" />
            </button>
            <h3 className="text-xl font-bold mb-4">Iniciar Suporte</h3>
            <p className="text-gray-600 dark:text-gray-300">O formulário completo será implementado depois.</p>
          </div>
        </div>
      )}
    </div>
  );
}