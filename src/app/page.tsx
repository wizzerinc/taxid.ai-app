"use client";

import { useState } from "react";
import { Moon, Sun, ArrowRight, Zap, CheckCircle2, ChevronDown, Star, X, AlertTriangle } from "lucide-react";

export default function Home() {
  const [isDark, setIsDark] = useState(true);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);

  // Step 1 states
  const [timing, setTiming] = useState("");
  const [category, setCategory] = useState("");
  const [categoryOther, setCategoryOther] = useState("");
  const [residence, setResidence] = useState("");
  const [residenceOther, setResidenceOther] = useState("");

  // Step 2 states
  const [structure, setStructure] = useState("");
  const [state, setState] = useState("");
  const [stateOther, setStateOther] = useState("");
  const [wantsComment, setWantsComment] = useState("");
  const [comment, setComment] = useState("");

  // Register Modal states
  const [isRegisterModalOpen, setIsRegisterModalOpen] = useState(false);
  const [registerStep, setRegisterStep] = useState(1);

  // Register Step 1 states
  const [clientStatus, setClientStatus] = useState("");
  const [registerResidence, setRegisterResidence] = useState("");
  const [registerResidenceOther, setRegisterResidenceOther] = useState("");

  // Register Step 2 states
  const [companyName, setCompanyName] = useState("");
  const [companyState, setCompanyState] = useState("");
  const [companyStateOther, setCompanyStateOther] = useState("");
  const [companyType, setCompanyType] = useState("");

  // Register Step 3 states
  const [registerReason, setRegisterReason] = useState("");
  const [registerReasonOther, setRegisterReasonOther] = useState("");
  const [registerWantsComment, setRegisterWantsComment] = useState("");
  const [registerComment, setRegisterComment] = useState("");

  // Support Modal states
  const [isSupportModalOpen, setIsSupportModalOpen] = useState(false);
  const [supportIsClient, setSupportIsClient] = useState("");
  const [supportResidence, setSupportResidence] = useState("");
  const [supportResidenceOther, setSupportResidenceOther] = useState("");
  const [supportSubject, setSupportSubject] = useState("");
  const [supportWantsComment, setSupportWantsComment] = useState("");
  const [supportComment, setSupportComment] = useState("");

  const toggleTheme = () => setIsDark(!isDark);

  const openModal = () => {
    setIsModalOpen(true);
    document.body.style.overflow = "hidden";
  };

  const closeModal = () => {
    setIsModalOpen(false);
    document.body.style.overflow = "auto";
  };

  const openRegisterModal = () => {
    setIsRegisterModalOpen(true);
    document.body.style.overflow = "hidden";
  };

  const closeRegisterModal = () => {
    setIsRegisterModalOpen(false);
    document.body.style.overflow = "auto";
  };

  const openSupportModal = () => {
    setIsSupportModalOpen(true);
    document.body.style.overflow = "hidden";
  };

  const closeSupportModal = () => {
    setIsSupportModalOpen(false);
    document.body.style.overflow = "auto";
  };

  const openSupportFromRegister = () => {
    closeRegisterModal();
    openSupportModal();
  };

  const openAbrirEmpresaFromSupport = () => {
    closeSupportModal();
    openModal();
  };

  const resetModal = () => {
    setCurrentStep(1);
    setTiming("");
    setCategory("");
    setCategoryOther("");
    setResidence("");
    setResidenceOther("");
    setStructure("");
    setState("");
    setStateOther("");
    setWantsComment("");
    setComment("");
  };

  const resetRegisterModal = () => {
    setRegisterStep(1);
    setClientStatus("");
    setRegisterResidence("");
    setRegisterResidenceOther("");
    setCompanyName("");
    setCompanyState("");
    setCompanyStateOther("");
    setCompanyType("");
    setRegisterReason("");
    setRegisterReasonOther("");
    setRegisterWantsComment("");
    setRegisterComment("");
  };

  const resetSupportModal = () => {
    setSupportIsClient("");
    setSupportResidence("");
    setSupportResidenceOther("");
    setSupportSubject("");
    setSupportWantsComment("");
    setSupportComment("");
  };

  // Step 1 validation
  const isStep1Valid = () => {
    if (!timing) return false;
    if (!category) return false;
    if (category === "Outro" && !categoryOther.trim()) return false;
    if (!residence) return false;
    if (residence === "Outro" && !residenceOther.trim()) return false;
    return true;
  };

  // Step 2 validation
  const isStep2Valid = () => {
    if (!structure) return false;
    if (!state) return false;
    if (state === "Outro" && !stateOther.trim()) return false;
    if (!wantsComment) return false;
    if (wantsComment === "Sim" && !comment.trim()) return false;
    return true;
  };

  // Register Step 1 validation
  const isRegisterStep1Valid = () => {
    if (!clientStatus) return false;
    if (clientStatus === "Sou cliente e minha empresa já está cadastrada com vocês") return false;
    if (!registerResidence) return false;
    if (registerResidence === "Outro" && !registerResidenceOther.trim()) return false;
    return true;
  };

  // Register Step 2 validation
  const isRegisterStep2Valid = () => {
    if (!companyName.trim()) return false;
    if (!companyState) return false;
    if (companyState === "Outro" && !companyStateOther.trim()) return false;
    if (!companyType) return false;
    return true;
  };

  // Register Step 3 validation
  const isRegisterStep3Valid = () => {
    if (!registerReason) return false;
    if (registerReason === "Outro" && !registerReasonOther.trim()) return false;
    if (!registerWantsComment) return false;
    if (registerWantsComment === "Sim" && !registerComment.trim()) return false;
    return true;
  };

  // Support Modal validation
  const isSupportValid = () => {
    if (!supportIsClient) return false;
    if (supportIsClient === "Não") {
      if (!supportResidence) return false;
      if (supportResidence === "Outro" && !supportResidenceOther.trim()) return false;
    }
    if (!supportSubject) return false;
    if (supportSubject === "Abrir empresa") return false;
    if (!supportWantsComment) return false;
    if (supportWantsComment === "Sim" && !supportComment.trim()) return false;
    return true;
  };

  // WhatsApp Message Builders
  const buildAbrirEmpresaMessage = () => {
    const FASE = timing;
    const CATEGORIA = category === "Outro" ? `Outro: ${categoryOther}` : category;
    const RESIDENCIA = residence === "Outro" ? `Outro: ${residenceOther}` : residence;
    const ESTRUTURA = structure;
    const ESTADO = state === "Outro" ? `Outro: ${stateOther}` : state;
    const COMENTARIO = wantsComment === "Sim" ? comment : "Não";

    const message = `Fluxo: Abrir empresa | Fase: ${FASE} | Categoria: ${CATEGORIA} | Residência: ${RESIDENCIA} | Estrutura: ${ESTRUTURA} | Estado: ${ESTADO} | Comentário: ${COMENTARIO} | Ref.44478`;
    
    return `https://wa.me/14159039613?text=${encodeURIComponent(message)}`;
  };

  const buildCadastrarEmpresaMessage = () => {
    const STATUS = clientStatus === "Não sou cliente e quero cadastrar uma empresa que já possuo" 
      ? "Não sou cliente" 
      : "Sou cliente";
    const RESIDENCIA = registerResidence === "Outro" ? `Outro: ${registerResidenceOther}` : registerResidence;
    const EMPRESA = companyName;
    const REGISTRO = companyState === "Outro" ? `Outro: ${companyStateOther}` : companyState;
    const FORMATO = companyType;
    const MOTIVO = registerReason === "Outro" ? `Outro: ${registerReasonOther}` : registerReason;
    const COMENTARIO = registerWantsComment === "Sim" ? registerComment : "Não";

    const message = `Fluxo: Cadastrar Empresa | Status: ${STATUS} | Residência: ${RESIDENCIA} | Empresa: ${EMPRESA} | Registro: ${REGISTRO} | Formato: ${FORMATO} | Motivo: ${MOTIVO} | Comentário: ${COMENTARIO} | Ref.46379`;
    
    return `https://wa.me/14159039613?text=${encodeURIComponent(message)}`;
  };

  const buildSuporteMessage = () => {
    const CLIENTE = supportIsClient;
    const RESIDENCIA = supportIsClient === "Sim" 
      ? "Cliente Já Cadastrado" 
      : (supportResidence === "Outro" ? `Outro: ${supportResidenceOther}` : supportResidence);
    const ASSUNTO = supportSubject;
    const COMENTARIO = supportWantsComment === "Sim" ? supportComment : "Não";

    const message = `Solicitação: Suporte | Cliente: ${CLIENTE} | Residência: ${RESIDENCIA} | Assunto: ${ASSUNTO} | Comentário: ${COMENTARIO} | Ref.32145`;
    
    return `https://wa.me/14159039613?text=${encodeURIComponent(message)}`;
  };

  const handleAbrirEmpresaWhatsApp = () => {
    if (isStep2Valid()) {
      const url = buildAbrirEmpresaMessage();
      window.open(url, '_blank');
    }
  };

  const handleCadastrarEmpresaWhatsApp = () => {
    if (isRegisterStep3Valid()) {
      const url = buildCadastrarEmpresaMessage();
      window.open(url, '_blank');
    }
  };

  const handleSuporteWhatsApp = () => {
    if (isSupportValid()) {
      const url = buildSuporteMessage();
      window.open(url, '_blank');
    }
  };

  const goToStep2 = () => {
    setCurrentStep(2);
    const modalContent = document.getElementById("modal-content");
    if (modalContent) {
      modalContent.scrollTop = 0;
    }
  };

  const goToStep1 = () => {
    setCurrentStep(1);
    const modalContent = document.getElementById("modal-content");
    if (modalContent) {
      modalContent.scrollTop = 0;
    }
  };

  const goToRegisterStep2 = () => {
    setRegisterStep(2);
    const modalContent = document.getElementById("register-modal-content");
    if (modalContent) {
      modalContent.scrollTop = 0;
    }
  };

  const goToRegisterStep1 = () => {
    setRegisterStep(1);
    const modalContent = document.getElementById("register-modal-content");
    if (modalContent) {
      modalContent.scrollTop = 0;
    }
  };

  const goToRegisterStep3 = () => {
    setRegisterStep(3);
    const modalContent = document.getElementById("register-modal-content");
    if (modalContent) {
      modalContent.scrollTop = 0;
    }
  };

  const faqItems = [
    {
      question: "Por que não cobram pelo serviço?",
      answer: "Estamos em fase beta testando nossa automação com IA. Em troca do seu uso e feedback, isentamos 100% dos honorários de abertura da Empresa. E você paga apenas as taxas oficiais do governo."
    },
    {
      question: "Quanto custa a taxa do estado?",
      answer: "Varia conforme o estado escolhido (Ex: Flórida, Delaware, Wyoming... Etc). Mas não se preocupe, o valor exato é informado no WhatsApp antes de confirmarmos o pedido. E não cobramos taxa sobre essa informação."
    },
    {
      question: "Quais documentos eu preciso?",
      answer: "Apenas uma cópia válida do seu passaporte (ou ID americano) e um endereço dentro do estado escolhido para registro (se não tiver endereço, oferecemos o serviço de escritório virtual à parte), saiba mais com nosso agente AI no WhatsApp."
    },
    {
      question: "Quem é a TaxID.ai?",
      answer: "Somos uma iniciativa da Support.Services (Grupo WeAre), especializados em serviços fiscais nos EUA. Unimos expertise humana com tecnologia para reduzir custos."
    }
  ];

  const steps = [
    {
      number: "1",
      title: "Preencha o Formulário",
      description: "Forneça seus dados e estipule como será a empresa."
    },
    {
      number: "2",
      title: "O Agente IA cuida da burocracia",
      description: "Após o pagamento da taxa estadual selecionada, nosso Agente IA, prepara os documentos e também aplica seu EIN."
    },
    {
      number: "3",
      title: "Empresa Aberta",
      description: "Você receberá os documentos e já estará pronto para começar a faturar."
    }
  ];

  const included = [
    {
      title: "Isenção de Honorários",
      subtitle: "Programa Beta (Economize até $1.500)"
    },
    {
      title: "Registro Estadual",
      subtitle: "LLC ou CORP no estado escolhido"
    },
    {
      title: "Número Federal (EIN)",
      subtitle: "Equivalente ao CNPJ americano"
    },
    {
      title: "Banking Partners",
      subtitle: "Acesso a banco digital Americano"
    },
    {
      title: "Resale Certificate",
      subtitle: "Registro do Resale Certificate (Se aplicável)"
    }
  ];

  const brands = [
    "Inc.Solutions",
    "MyTaxes.Online",
    "RegisterAgent.co",
    "IRS.Tax",
    "TaxID.io",
    "TaxID.ai",
    "Audit.Care"
  ];

  return (
    <div className={`min-h-screen transition-colors duration-300 ${
      isDark 
        ? "bg-[#050505] text-white" 
        : "bg-white text-[#09090B]"
    }`}>
      {/* Background Glow Effect */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className={`absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] rounded-full blur-[120px] opacity-20 ${
          isDark ? "bg-cyan-500" : "bg-blue-400"
        }`} />
        <div className={`absolute top-1/3 right-0 w-[600px] h-[600px] rounded-full blur-[100px] opacity-10 ${
          isDark ? "bg-blue-500" : "bg-cyan-400"
        }`} />
      </div>

      {/* Header */}
      <header className={`sticky top-0 z-50 backdrop-blur-lg border-b transition-colors ${
        isDark 
          ? "bg-[#050505]/80 border-white/10" 
          : "bg-white/80 border-gray-200"
      }`}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <div className="flex flex-col">
            <span className="text-2xl sm:text-3xl font-bold">TaxID.ai</span>
            <span className="text-xs sm:text-sm">
              by <span className={isDark ? "text-gray-400" : "text-gray-600"}>Support</span>
              <span className="text-[#00BCDB]">.</span>
              <span className="text-[#00BCDB]">Services</span>
            </span>
          </div>
          
          <button
            onClick={toggleTheme}
            className={`p-2 rounded-lg transition-colors ${
              isDark 
                ? "hover:bg-white/10" 
                : "hover:bg-gray-100"
            }`}
            aria-label="Toggle theme"
          >
            {isDark ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative max-w-4xl mx-auto px-4 sm:px-6 py-16 sm:py-24 text-center">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6 leading-tight text-center mx-auto md:whitespace-nowrap">
          <span className={`bg-gradient-to-br bg-clip-text text-transparent ${
            isDark 
              ? "from-[#FFFFFF] to-[#A1A1AA]" 
              : "from-[#111827] to-[#4B5563]"
          }`}>
            Abra Empresa nos EUA com o TaxID.AI
          </span>
        </h1>
        
        <p className={`text-lg sm:text-xl mb-6 max-w-3xl mx-auto ${
          isDark ? "text-gray-300" : "text-gray-600"
        }`}>
          Otimize Seu Tempo e Abra uma Empresa na America - Sem honorários profissionais, apenas com as taxas obrigatórias do Estado.
        </p>

        <div className={`inline-flex items-center gap-2 px-4 py-2 border rounded-full text-sm mb-8 ${
          isDark 
            ? "bg-emerald-500/10 border-emerald-400/30 text-emerald-300" 
            : "bg-emerald-50 border-emerald-200 text-emerald-700"
        }`}>
          <span>✨</span>
          <span>Serviço automatizado com IA · Beta</span>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <button 
            onClick={openModal}
            className={`px-8 py-4 rounded-xl font-semibold flex items-center justify-center gap-2 transition-all hover:scale-105 ${
              isDark 
                ? "bg-white text-black hover:bg-gray-100" 
                : "bg-black text-white hover:bg-gray-900"
            }`}
          >
            Abrir Nova Empresa
            <ArrowRight className="w-5 h-5" />
          </button>
          
          <button 
            onClick={openRegisterModal}
            className={`px-8 py-4 rounded-xl font-semibold transition-all hover:scale-105 ${
            isDark 
              ? "bg-white/5 border border-white/10 hover:bg-white/10" 
              : "bg-gray-50 border border-gray-200 hover:bg-gray-100"
          }`}>
            Cadastrar empresa existente
          </button>
        </div>

        <div className={`pt-1 flex flex-col items-center gap-1 text-sm ${
          isDark ? "text-gray-400" : "text-slate-600"
        }`}>
          <p className="text-center">🔒 Processo 100% Online e Seguro</p>
          <p className="text-center">⭐⭐⭐⭐⭐ 4.9</p>
        </div>
      </section>

      {/* How It Works + What's Included */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          {/* How It Works */}
          <div>
            <div className="flex items-center gap-3 mb-8">
              <Zap className="w-6 h-6 text-[#00BCDB]" />
              <h2 className="text-2xl sm:text-3xl font-bold">Como funciona</h2>
            </div>
            
            <div className="space-y-4">
              {steps.map((step) => (
                <div
                  key={step.number}
                  className={`p-6 rounded-2xl border transition-colors ${
                    isDark 
                      ? "bg-white/5 border-white/10" 
                      : "bg-gray-50 border-gray-200"
                  }`}
                >
                  <div className="flex gap-4">
                    <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                      isDark 
                        ? "bg-[#00BCDB]/20 text-[#00BCDB]" 
                        : "bg-[#00BCDB]/10 text-[#00BCDB]"
                    }`}>
                      {step.number}
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg mb-2">{step.title}</h3>
                      <p className={isDark ? "text-gray-400" : "text-gray-600"}>
                        {step.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* What's Included */}
          <div>
            <div className="flex items-center gap-3 mb-8">
              <CheckCircle2 className="w-6 h-6 text-[#00BCDB]" />
              <h2 className="text-2xl sm:text-3xl font-bold">
                O que está incluso <span className="text-[#00BCDB]">(Grátis)</span>
              </h2>
            </div>
            
            <div className="space-y-3">
              {included.map((item, index) => (
                <div
                  key={index}
                  className={`p-5 rounded-xl border transition-colors ${
                    isDark 
                      ? "bg-white/5 border-white/10" 
                      : "bg-gray-50 border-gray-200"
                  }`}
                >
                  <div className="flex gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#00BCDB] flex-shrink-0 mt-0.5" />
                    <div>
                      <h3 className="font-semibold mb-1">{item.title}</h3>
                      <p className={`text-sm ${isDark ? "text-gray-400" : "text-gray-600"}`}>
                        {item.subtitle}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="max-w-3xl mx-auto px-4 sm:px-6 py-16">
        <h2 className="text-3xl sm:text-4xl font-bold text-center mb-4">
          Perguntas{" "}
          <span className="bg-gradient-to-r from-blue-500 to-[#00BCDB] bg-clip-text text-transparent">
            Frequentes
          </span>
        </h2>
        
        <p className={`text-center mb-8 ${isDark ? "text-gray-400" : "text-gray-600"}`}>
          Precisa de Ajuda? Fale com o nosso Suporte{" "}
          <button onClick={openSupportModal} className="text-[#00BCDB] hover:underline font-semibold">
            clicando aqui
          </button>
        </p>

        <div className="space-y-3">
          {faqItems.map((item, index) => (
            <div
              key={index}
              className={`rounded-xl border overflow-hidden transition-colors ${
                isDark 
                  ? "bg-white/5 border-white/10" 
                  : "bg-gray-50 border-gray-200"
              }`}
            >
              <button
                onClick={() => setOpenFaq(openFaq === index ? null : index)}
                className="w-full px-6 py-5 flex items-center justify-between text-left hover:opacity-80 transition-opacity"
              >
                <span className="font-semibold pr-4">{item.question}</span>
                <ChevronDown
                  className={`w-5 h-5 flex-shrink-0 transition-transform ${
                    openFaq === index ? "rotate-180" : ""
                  }`}
                />
              </button>
              
              {openFaq === index && (
                <div className={`px-6 pb-5 ${isDark ? "text-gray-400" : "text-gray-600"}`}>
                  {item.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 py-16">
        <div className={`relative rounded-3xl p-8 sm:p-12 text-center overflow-hidden ${
          isDark 
            ? "bg-gradient-to-br from-blue-500/10 to-cyan-500/10 border border-white/10" 
            : "bg-gradient-to-br from-blue-50 to-cyan-50 border border-gray-200"
        }`}>
          <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 to-cyan-500/5 blur-3xl" />
          
          <div className="relative z-10">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Vamos começar seu{" "}
              <span className="bg-gradient-to-r from-blue-500 to-[#00BCDB] bg-clip-text text-transparent">
                Novo Negócio Global
              </span>
              ?
            </h2>
            
            <p className={`text-lg mb-8 ${isDark ? "text-gray-300" : "text-gray-600"}`}>
              Processo seguro, rápido e sem custos de serviço.
            </p>

            <button 
              onClick={openModal}
              className={`px-8 py-4 rounded-xl font-semibold transition-all hover:scale-105 ${
                isDark 
                  ? "bg-white text-black hover:bg-gray-100" 
                  : "bg-black text-white hover:bg-gray-900"
              }`}
            >
              Abrir Nova Empresa
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className={`border-t mt-16 ${
        isDark ? "border-white/10" : "border-gray-200"
      }`}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
          <p className={`text-sm mb-8 leading-relaxed ${
            isDark ? "text-gray-400" : "text-gray-600"
          }`}>
            <strong>Disclaimer:</strong> O programa beta TaxID.ai oferece isenção de honorários profissionais apenas para o processo de abertura de empresa e obtenção de EIN. Taxas oficiais estaduais/federais e serviços de terceiros (como banking) ou adicionais (escritório virtual, contabilidade) não estão inclusos na gratuidade. Serviço prestado pela equipe Support.Services (WeAre Inc).
          </p>

          <div className="flex flex-wrap gap-4 justify-center mb-8 text-sm">
            {brands.map((brand, index) => (
              <span
                key={index}
                className={isDark ? "text-gray-500" : "text-gray-400"}
              >
                {brand}
              </span>
            ))}
          </div>

          <div className={`text-center text-sm ${
            isDark ? "text-gray-500" : "text-gray-400"
          }`}>
            © WeAre Inc. All rights reserved.
          </div>
        </div>
      </footer>

      {/* Modal - Abrir Empresa */}
      {isModalOpen && (
        <div 
          className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center"
          onClick={closeModal}
        >
          {/* Overlay */}
          <div className={`absolute inset-0 backdrop-blur-sm ${
            isDark ? "bg-black/70" : "bg-black/50"
          }`} />
          
          {/* Modal Content */}
          <div 
            id="modal-content"
            onClick={(e) => e.stopPropagation()}
            className={`relative w-full sm:max-w-2xl sm:mx-4 max-h-[90vh] overflow-y-auto rounded-t-3xl sm:rounded-3xl shadow-2xl ${
              isDark 
                ? "bg-[#151517] text-white" 
                : "bg-white text-[#09090B]"
            } animate-in slide-in-from-bottom sm:slide-in-from-bottom-0 duration-300`}
          >
            {/* Handle bar for mobile */}
            <div className="sm:hidden flex justify-center pt-3 pb-2">
              <div className={`w-12 h-1 rounded-full ${
                isDark ? "bg-white/20" : "bg-gray-300"
              }`} />
            </div>

            {/* Header */}
            <div className={`sticky top-0 z-10 px-6 py-5 border-b backdrop-blur-lg ${
              isDark 
                ? "bg-[#151517]/95 border-white/10" 
                : "bg-white/95 border-gray-200"
            }`}>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-bold">Abrir Empresa</h2>
                <button
                  onClick={closeModal}
                  className={`p-2 rounded-lg transition-colors ${
                    isDark ? "hover:bg-white/10" : "hover:bg-gray-100"
                  }`}
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Progress Bar */}
              <div className="flex gap-2">
                <div className={`flex-1 h-2 rounded-full transition-colors ${
                  currentStep >= 1 
                    ? "bg-[#00BCDB]" 
                    : isDark ? "bg-white/10" : "bg-gray-200"
                }`} />
                <div className={`flex-1 h-2 rounded-full transition-colors ${
                  currentStep >= 2 
                    ? "bg-[#00BCDB]" 
                    : isDark ? "bg-white/10" : "bg-gray-200"
                }`} />
              </div>
            </div>

            {/* Step 1 */}
            {currentStep === 1 && (
              <div className="p-6 space-y-6">
                <h3 className={`text-lg font-semibold ${
                  isDark ? "text-gray-300" : "text-gray-700"
                }`}>
                  Detalhes do Projeto
                </h3>

                {/* Timing */}
                <div className="space-y-3">
                  <label className="block font-medium">
                    Quando gostaria de abrir sua empresa?
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {["O mais rápido possível (até 30 dias)", "Dentro de 60 dias", "Daqui a 3 meses ou mais"].map((option) => (
                      <button
                        key={option}
                        onClick={() => setTiming(option)}
                        className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                          timing === option
                            ? "bg-[#00BCDB] text-white"
                            : isDark
                            ? "bg-white/5 hover:bg-white/10 border border-white/10"
                            : "bg-gray-50 hover:bg-gray-100 border border-gray-200"
                        }`}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Category */}
                <div className="space-y-3">
                  <label className="block font-medium">
                    Qual a categoria do negócio?
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {["Serviços", "Produto Físico", "Produto Digital", "Imobiliário", "Investimento Financeiro", "Outro"].map((option) => (
                      <button
                        key={option}
                        onClick={() => {
                          setCategory(option);
                          if (option !== "Outro") {
                            setCategoryOther("");
                          }
                        }}
                        className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                          category === option
                            ? "bg-[#00BCDB] text-white"
                            : isDark
                            ? "bg-white/5 hover:bg-white/10 border border-white/10"
                            : "bg-gray-50 hover:bg-gray-100 border border-gray-200"
                        }`}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                  {category === "Outro" && (
                    <input
                      type="text"
                      value={categoryOther}
                      onChange={(e) => setCategoryOther(e.target.value)}
                      placeholder="Descreva a Categoria..."
                      className={`w-full px-4 py-3 rounded-xl border transition-colors ${
                        isDark
                          ? "bg-[#101012] border-white/10 focus:border-[#00BCDB] focus:outline-none"
                          : "bg-[#FAFAFA] border-gray-200 focus:border-[#00BCDB] focus:outline-none"
                      }`}
                    />
                  )}
                </div>

                {/* Residence */}
                <div className="space-y-3">
                  <label className="block font-medium">
                    Onde você reside hoje?
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {["Brasil", "EUA", "América Latina", "Europa", "Outro"].map((option) => (
                      <button
                        key={option}
                        onClick={() => {
                          setResidence(option);
                          if (option !== "Outro") {
                            setResidenceOther("");
                          }
                        }}
                        className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                          residence === option
                            ? "bg-[#00BCDB] text-white"
                            : isDark
                            ? "bg-white/5 hover:bg-white/10 border border-white/10"
                            : "bg-gray-50 hover:bg-gray-100 border border-gray-200"
                        }`}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                  {residence === "Outro" && (
                    <input
                      type="text"
                      value={residenceOther}
                      onChange={(e) => setResidenceOther(e.target.value)}
                      placeholder="Qual País?"
                      className={`w-full px-4 py-3 rounded-xl border transition-colors ${
                        isDark
                          ? "bg-[#101012] border-white/10 focus:border-[#00BCDB] focus:outline-none"
                          : "bg-[#FAFAFA] border-gray-200 focus:border-[#00BCDB] focus:outline-none"
                      }`}
                    />
                  )}
                </div>

                {/* Continue Button */}
                <button
                  onClick={goToStep2}
                  disabled={!isStep1Valid()}
                  className={`w-full px-6 py-4 rounded-xl font-semibold transition-all ${
                    isStep1Valid()
                      ? isDark
                        ? "bg-white text-black hover:bg-gray-100"
                        : "bg-black text-white hover:bg-gray-900"
                      : isDark
                      ? "bg-white/10 text-white/40 cursor-not-allowed"
                      : "bg-gray-200 text-gray-400 cursor-not-allowed"
                  }`}
                >
                  Continuar
                </button>
              </div>
            )}

            {/* Step 2 */}
            {currentStep === 2 && (
              <div className="p-6 space-y-6">
                <h3 className={`text-lg font-semibold ${
                  isDark ? "text-gray-300" : "text-gray-700"
                }`}>
                  Estrutura e Local
                </h3>

                {/* Structure */}
                <div className="space-y-3">
                  <label className="block font-medium">
                    Preferência de estrutura?
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {["LLC", "C-CORP", "Ainda não sei"].map((option) => (
                      <button
                        key={option}
                        onClick={() => setStructure(option)}
                        className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                          structure === option
                            ? "bg-[#00BCDB] text-white"
                            : isDark
                            ? "bg-white/5 hover:bg-white/10 border border-white/10"
                            : "bg-gray-50 hover:bg-gray-100 border border-gray-200"
                        }`}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                </div>

                {/* State */}
                <div className="space-y-3">
                  <label className="block font-medium">
                    Estado de preferência?
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {["Flórida", "Wyoming", "Delaware", "Califórnia", "Ainda não sei", "Outro"].map((option) => (
                      <button
                        key={option}
                        onClick={() => {
                          setState(option);
                          if (option !== "Outro") {
                            setStateOther("");
                          }
                        }}
                        className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                          state === option
                            ? "bg-[#00BCDB] text-white"
                            : isDark
                            ? "bg-white/5 hover:bg-white/10 border border-white/10"
                            : "bg-gray-50 hover:bg-gray-100 border border-gray-200"
                        }`}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                  {state === "Outro" && (
                    <input
                      type="text"
                      value={stateOther}
                      onChange={(e) => setStateOther(e.target.value)}
                      placeholder="Qual Estado?"
                      className={`w-full px-4 py-3 rounded-xl border transition-colors ${
                        isDark
                          ? "bg-[#101012] border-white/10 focus:border-[#00BCDB] focus:outline-none"
                          : "bg-[#FAFAFA] border-gray-200 focus:border-[#00BCDB] focus:outline-none"
                      }`}
                    />
                  )}
                </div>

                {/* Comment */}
                <div className="space-y-3">
                  <label className="block font-medium">
                    Deseja adicionar algum comentário inicial?
                  </label>
                  <div className="flex gap-2">
                    {["Sim", "Não"].map((option) => (
                      <button
                        key={option}
                        onClick={() => {
                          setWantsComment(option);
                          if (option === "Não") {
                            setComment("");
                          }
                        }}
                        className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                          wantsComment === option
                            ? "bg-[#00BCDB] text-white"
                            : isDark
                            ? "bg-white/5 hover:bg-white/10 border border-white/10"
                            : "bg-gray-50 hover:bg-gray-100 border border-gray-200"
                        }`}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                  {wantsComment === "Sim" && (
                    <textarea
                      value={comment}
                      onChange={(e) => setComment(e.target.value)}
                      placeholder="Escreva seu comentário aqui..."
                      rows={6}
                      className={`w-full px-4 py-3 rounded-xl border transition-colors resize-none ${
                        isDark
                          ? "bg-[#101012] border-white/10 focus:border-[#00BCDB] focus:outline-none"
                          : "bg-[#FAFAFA] border-gray-200 focus:border-[#00BCDB] focus:outline-none"
                      }`}
                    />
                  )}
                </div>

                {/* Buttons */}
                <div className="flex flex-col sm:flex-row gap-3">
                  <button
                    onClick={goToStep1}
                    className={`flex-1 px-6 py-4 rounded-xl font-semibold transition-all ${
                      isDark
                        ? "bg-white/5 hover:bg-white/10 border border-white/10"
                        : "bg-gray-50 hover:bg-gray-100 border border-gray-200"
                    }`}
                  >
                    Voltar
                  </button>
                  <button
                    onClick={handleAbrirEmpresaWhatsApp}
                    disabled={!isStep2Valid()}
                    className={`flex-1 px-6 py-4 rounded-xl font-semibold transition-all ${
                      isStep2Valid()
                        ? isDark
                          ? "bg-white text-black hover:bg-gray-100"
                          : "bg-black text-white hover:bg-gray-900"
                        : isDark
                        ? "bg-white/10 text-white/40 cursor-not-allowed"
                        : "bg-gray-200 text-gray-400 cursor-not-allowed"
                    }`}
                  >
                    Ir para o WhatsApp →
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Modal - Cadastrar Empresa */}
      {isRegisterModalOpen && (
        <div 
          className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center"
          onClick={closeRegisterModal}
        >
          {/* Overlay */}
          <div className={`absolute inset-0 backdrop-blur-sm ${
            isDark ? "bg-black/70" : "bg-black/50"
          }`} />
          
          {/* Modal Content */}
          <div 
            id="register-modal-content"
            onClick={(e) => e.stopPropagation()}
            className={`relative w-full sm:max-w-2xl sm:mx-4 max-h-[90vh] overflow-y-auto rounded-t-3xl sm:rounded-3xl shadow-2xl ${
              isDark 
                ? "bg-[#151517] text-white" 
                : "bg-white text-[#09090B]"
            } animate-in slide-in-from-bottom sm:slide-in-from-bottom-0 duration-300`}
          >
            {/* Handle bar for mobile */}
            <div className="sm:hidden flex justify-center pt-3 pb-2">
              <div className={`w-12 h-1 rounded-full ${
                isDark ? "bg-white/20" : "bg-gray-300"
              }`} />
            </div>

            {/* Header */}
            <div className={`sticky top-0 z-10 px-6 py-5 border-b backdrop-blur-lg ${
              isDark 
                ? "bg-[#151517]/95 border-white/10" 
                : "bg-white/95 border-gray-200"
            }`}>
              <div className="flex items-center justify-between mb-2">
                <div>
                  <h2 className="text-2xl font-bold">Cadastrar Empresa</h2>
                  <p className={`text-sm mt-1 ${isDark ? "text-gray-400" : "text-gray-600"}`}>
                    Cadastro de empresa já existente no seu nome
                  </p>
                </div>
                <button
                  onClick={closeRegisterModal}
                  className={`p-2 rounded-lg transition-colors ${
                    isDark ? "hover:bg-white/10" : "hover:bg-gray-100"
                  }`}
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Progress Bar */}
              <div className="flex gap-2 mt-4">
                <div className={`flex-1 h-2 rounded-full transition-colors ${
                  registerStep >= 1 
                    ? "bg-[#00BCDB]" 
                    : isDark ? "bg-white/10" : "bg-gray-200"
                }`} />
                <div className={`flex-1 h-2 rounded-full transition-colors ${
                  registerStep >= 2 
                    ? "bg-[#00BCDB]" 
                    : isDark ? "bg-white/10" : "bg-gray-200"
                }`} />
                <div className={`flex-1 h-2 rounded-full transition-colors ${
                  registerStep >= 3 
                    ? "bg-[#00BCDB]" 
                    : isDark ? "bg-white/10" : "bg-gray-200"
                }`} />
              </div>
            </div>

            {/* Step 1 - Status e Localização */}
            {registerStep === 1 && (
              <div className="p-6 space-y-6">
                <h3 className={`text-lg font-semibold ${
                  isDark ? "text-gray-300" : "text-gray-700"
                }`}>
                  Passo 1 de 3: Status e Localização
                </h3>

                {/* Client Status */}
                <div className="space-y-3">
                  <label className="block font-medium">
                    Você já é nosso cliente?
                  </label>
                  <div className="flex flex-col gap-2">
                    {[
                      "Não sou cliente e quero cadastrar uma empresa que já possuo",
                      "Sou cliente e quero cadastrar uma nova empresa",
                      "Sou cliente e minha empresa já está cadastrada com vocês"
                    ].map((option) => (
                      <button
                        key={option}
                        onClick={() => setClientStatus(option)}
                        className={`px-4 py-3 rounded-xl text-sm font-medium transition-all text-left ${
                          clientStatus === option
                            ? "bg-[#00BCDB] text-white"
                            : isDark
                            ? "bg-white/5 hover:bg-white/10 border border-white/10"
                            : "bg-gray-50 hover:bg-gray-100 border border-gray-200"
                        }`}
                      >
                        {option}
                      </button>
                    ))}
                  </div>

                  {/* Warning Box */}
                  {clientStatus === "Sou cliente e minha empresa já está cadastrada com vocês" && (
                    <div className={`p-4 rounded-xl border flex gap-3 ${
                      isDark 
                        ? "bg-yellow-500/10 border-yellow-500/30" 
                        : "bg-yellow-50 border-yellow-200"
                    }`}>
                      <AlertTriangle className={`w-5 h-5 flex-shrink-0 mt-0.5 ${
                        isDark ? "text-yellow-400" : "text-yellow-600"
                      }`} />
                      <div className="text-sm">
                        <p className={isDark ? "text-yellow-200" : "text-yellow-800"}>
                          Este formulário é somente para empresas que ainda NÃO estão no nosso sistema. 
                          Se sua empresa já está cadastrada,{" "}
                          <button onClick={openSupportFromRegister} className="font-semibold underline hover:no-underline">
                            clique aqui para iniciar o suporte
                          </button>
                          .
                        </p>
                      </div>
                    </div>
                  )}
                </div>

                {/* Residence - Only show if NOT "Sou cliente e minha empresa já está cadastrada" */}
                {clientStatus !== "Sou cliente e minha empresa já está cadastrada com vocês" && (
                  <div className="space-y-3">
                    <label className="block font-medium">
                      Onde você reside hoje?
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {["Brasil", "EUA", "América Latina", "Europa", "Outro"].map((option) => (
                        <button
                          key={option}
                          onClick={() => {
                            setRegisterResidence(option);
                            if (option !== "Outro") {
                              setRegisterResidenceOther("");
                            }
                          }}
                          className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                            registerResidence === option
                              ? "bg-[#00BCDB] text-white"
                              : isDark
                              ? "bg-white/5 hover:bg-white/10 border border-white/10"
                              : "bg-gray-50 hover:bg-gray-100 border border-gray-200"
                          }`}
                        >
                          {option}
                        </button>
                      ))}
                    </div>
                    {registerResidence === "Outro" && (
                      <input
                        type="text"
                        value={registerResidenceOther}
                        onChange={(e) => setRegisterResidenceOther(e.target.value)}
                        placeholder="Qual país?"
                        className={`w-full px-4 py-3 rounded-xl border transition-colors ${
                          isDark
                            ? "bg-[#101012] border-white/10 focus:border-[#00BCDB] focus:outline-none"
                            : "bg-[#FAFAFA] border-gray-200 focus:border-[#00BCDB] focus:outline-none"
                        }`}
                      />
                    )}
                  </div>
                )}

                {/* Continue Button */}
                <button
                  onClick={goToRegisterStep2}
                  disabled={!isRegisterStep1Valid()}
                  className={`w-full px-6 py-4 rounded-xl font-semibold transition-all ${
                    isRegisterStep1Valid()
                      ? isDark
                        ? "bg-white text-black hover:bg-gray-100"
                        : "bg-black text-white hover:bg-gray-900"
                      : isDark
                      ? "bg-white/10 text-white/40 cursor-not-allowed"
                      : "bg-gray-200 text-gray-400 cursor-not-allowed"
                  }`}
                >
                  Continuar
                </button>
              </div>
            )}

            {/* Step 2 - Detalhes da Empresa */}
            {registerStep === 2 && (
              <div className="p-6 space-y-6">
                <h3 className={`text-lg font-semibold ${
                  isDark ? "text-gray-300" : "text-gray-700"
                }`}>
                  Passo 2 de 3: Detalhes da Empresa
                </h3>

                {/* Company Name */}
                <div className="space-y-3">
                  <label className="block font-medium">
                    Nome da sua empresa por completo como no registro
                  </label>
                  <input
                    type="text"
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    placeholder="Nome Legal (LLC/Corp)"
                    className={`w-full px-4 py-3 rounded-xl border transition-colors ${
                      isDark
                        ? "bg-[#101012] border-white/10 focus:border-[#00BCDB] focus:outline-none"
                        : "bg-[#FAFAFA] border-gray-200 focus:border-[#00BCDB] focus:outline-none"
                    }`}
                  />
                </div>

                {/* Company State */}
                <div className="space-y-3">
                  <label className="block font-medium">
                    Onde sua empresa está registrada?
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {["Flórida", "Wyoming", "Delaware", "Califórnia", "Não sei informar", "Outro"].map((option) => (
                      <button
                        key={option}
                        onClick={() => {
                          setCompanyState(option);
                          if (option !== "Outro") {
                            setCompanyStateOther("");
                          }
                        }}
                        className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                          companyState === option
                            ? "bg-[#00BCDB] text-white"
                            : isDark
                            ? "bg-white/5 hover:bg-white/10 border border-white/10"
                            : "bg-gray-50 hover:bg-gray-100 border border-gray-200"
                        }`}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                  {companyState === "Outro" && (
                    <input
                      type="text"
                      value={companyStateOther}
                      onChange={(e) => setCompanyStateOther(e.target.value)}
                      placeholder="Qual estado?"
                      className={`w-full px-4 py-3 rounded-xl border transition-colors ${
                        isDark
                          ? "bg-[#101012] border-white/10 focus:border-[#00BCDB] focus:outline-none"
                          : "bg-[#FAFAFA] border-gray-200 focus:border-[#00BCDB] focus:outline-none"
                      }`}
                    />
                  )}
                </div>

                {/* Company Type */}
                <div className="space-y-3">
                  <label className="block font-medium">
                    Qual é o formato fiscal da empresa?
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {["LLC", "C-CORP", "S-CORP", "Não sei informar"].map((option) => (
                      <button
                        key={option}
                        onClick={() => setCompanyType(option)}
                        className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                          companyType === option
                            ? "bg-[#00BCDB] text-white"
                            : isDark
                            ? "bg-white/5 hover:bg-white/10 border border-white/10"
                            : "bg-gray-50 hover:bg-gray-100 border border-gray-200"
                        }`}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Buttons */}
                <div className="flex flex-col sm:flex-row gap-3">
                  <button
                    onClick={goToRegisterStep1}
                    className={`flex-1 px-6 py-4 rounded-xl font-semibold transition-all ${
                      isDark
                        ? "bg-white/5 hover:bg-white/10 border border-white/10"
                        : "bg-gray-50 hover:bg-gray-100 border border-gray-200"
                    }`}
                  >
                    Voltar
                  </button>
                  <button
                    onClick={goToRegisterStep3}
                    disabled={!isRegisterStep2Valid()}
                    className={`flex-1 px-6 py-4 rounded-xl font-semibold transition-all ${
                      isRegisterStep2Valid()
                        ? isDark
                          ? "bg-white text-black hover:bg-gray-100"
                          : "bg-black text-white hover:bg-gray-900"
                        : isDark
                        ? "bg-white/10 text-white/40 cursor-not-allowed"
                        : "bg-gray-200 text-gray-400 cursor-not-allowed"
                    }`}
                  >
                    Continuar
                  </button>
                </div>
              </div>
            )}

            {/* Step 3 - Finalização */}
            {registerStep === 3 && (
              <div className="p-6 space-y-6">
                <h3 className={`text-lg font-semibold ${
                  isDark ? "text-gray-300" : "text-gray-700"
                }`}>
                  Passo 3 de 3: Finalização
                </h3>

                {/* Reason */}
                <div className="space-y-3">
                  <label className="block font-medium">
                    Qual o principal motivo do cadastro?
                  </label>
                  <div className="flex flex-col gap-2">
                    {[
                      "Contratar serviços",
                      "Fechar/encerrar empresa",
                      "Revisão de caso por reunião",
                      "Organizar pendências / regularizar",
                      "Outro"
                    ].map((option) => (
                      <button
                        key={option}
                        onClick={() => {
                          setRegisterReason(option);
                          if (option !== "Outro") {
                            setRegisterReasonOther("");
                          }
                        }}
                        className={`px-4 py-3 rounded-xl text-sm font-medium transition-all text-left ${
                          registerReason === option
                            ? "bg-[#00BCDB] text-white"
                            : isDark
                            ? "bg-white/5 hover:bg-white/10 border border-white/10"
                            : "bg-gray-50 hover:bg-gray-100 border border-gray-200"
                        }`}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                  {registerReason === "Outro" && (
                    <input
                      type="text"
                      value={registerReasonOther}
                      onChange={(e) => setRegisterReasonOther(e.target.value)}
                      placeholder="Qual motivo?"
                      className={`w-full px-4 py-3 rounded-xl border transition-colors ${
                        isDark
                          ? "bg-[#101012] border-white/10 focus:border-[#00BCDB] focus:outline-none"
                          : "bg-[#FAFAFA] border-gray-200 focus:border-[#00BCDB] focus:outline-none"
                      }`}
                    />
                  )}
                </div>

                {/* Comment */}
                <div className="space-y-3">
                  <label className="block font-medium">
                    Deseja adicionar algum comentário inicial?
                  </label>
                  <div className="flex gap-2">
                    {["Sim", "Não"].map((option) => (
                      <button
                        key={option}
                        onClick={() => {
                          setRegisterWantsComment(option);
                          if (option === "Não") {
                            setRegisterComment("");
                          }
                        }}
                        className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                          registerWantsComment === option
                            ? "bg-[#00BCDB] text-white"
                            : isDark
                            ? "bg-white/5 hover:bg-white/10 border border-white/10"
                            : "bg-gray-50 hover:bg-gray-100 border border-gray-200"
                        }`}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                  {registerWantsComment === "Sim" && (
                    <textarea
                      value={registerComment}
                      onChange={(e) => setRegisterComment(e.target.value)}
                      placeholder="Escreva seu comentário..."
                      rows={5}
                      className={`w-full px-4 py-3 rounded-xl border transition-colors resize-none ${
                        isDark
                          ? "bg-[#101012] border-white/10 focus:border-[#00BCDB] focus:outline-none"
                          : "bg-[#FAFAFA] border-gray-200 focus:border-[#00BCDB] focus:outline-none"
                      }`}
                    />
                  )}
                </div>

                {/* Buttons */}
                <div className="flex flex-col sm:flex-row gap-3">
                  <button
                    onClick={() => setRegisterStep(2)}
                    className={`flex-1 px-6 py-4 rounded-xl font-semibold transition-all ${
                      isDark
                        ? "bg-white/5 hover:bg-white/10 border border-white/10"
                        : "bg-gray-50 hover:bg-gray-100 border border-gray-200"
                    }`}
                  >
                    Voltar
                  </button>
                  <button
                    onClick={handleCadastrarEmpresaWhatsApp}
                    disabled={!isRegisterStep3Valid()}
                    className={`flex-1 px-6 py-4 rounded-xl font-semibold transition-all ${
                      isRegisterStep3Valid()
                        ? isDark
                          ? "bg-white text-black hover:bg-gray-100"
                          : "bg-black text-white hover:bg-gray-900"
                        : isDark
                        ? "bg-white/10 text-white/40 cursor-not-allowed"
                        : "bg-gray-200 text-gray-400 cursor-not-allowed"
                    }`}
                  >
                    Ir para o WhatsApp →
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Modal - Iniciar Suporte */}
      {isSupportModalOpen && (
        <div 
          className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center"
          onClick={closeSupportModal}
        >
          {/* Overlay */}
          <div className={`absolute inset-0 backdrop-blur-sm ${
            isDark ? "bg-black/70" : "bg-black/50"
          }`} />
          
          {/* Modal Content */}
          <div 
            id="support-modal-content"
            onClick={(e) => e.stopPropagation()}
            className={`relative w-full sm:max-w-2xl sm:mx-4 max-h-[90vh] overflow-y-auto rounded-t-3xl sm:rounded-3xl shadow-2xl ${
              isDark 
                ? "bg-[#151517] text-white" 
                : "bg-white text-[#09090B]"
            } animate-in slide-in-from-bottom sm:slide-in-from-bottom-0 duration-300`}
          >
            {/* Handle bar for mobile */}
            <div className="sm:hidden flex justify-center pt-3 pb-2">
              <div className={`w-12 h-1 rounded-full ${
                isDark ? "bg-white/20" : "bg-gray-300"
              }`} />
            </div>

            {/* Header */}
            <div className={`sticky top-0 z-10 px-6 py-5 border-b backdrop-blur-lg ${
              isDark 
                ? "bg-[#151517]/95 border-white/10" 
                : "bg-white/95 border-gray-200"
            }`}>
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold">Iniciar Suporte</h2>
                  <p className={`text-sm mt-1 ${isDark ? "text-gray-400" : "text-gray-600"}`}>
                    Preencha para falar com o suporte.
                  </p>
                </div>
                <button
                  onClick={closeSupportModal}
                  className={`p-2 rounded-lg transition-colors ${
                    isDark ? "hover:bg-white/10" : "hover:bg-gray-100"
                  }`}
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Content */}
            <div className="p-6 space-y-6">
              {/* Question 1 - Client Status */}
              <div className="space-y-3">
                <label className="block font-medium">
                  Você já é nosso cliente?
                </label>
                <div className="flex gap-2">
                  {["Sim", "Não"].map((option) => (
                    <button
                      key={option}
                      onClick={() => {
                        setSupportIsClient(option);
                        if (option === "Sim") {
                          setSupportResidence("");
                          setSupportResidenceOther("");
                        }
                      }}
                      className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                        supportIsClient === option
                          ? "bg-[#00BCDB] text-white"
                          : isDark
                          ? "bg-white/5 hover:bg-white/10 border border-white/10"
                          : "bg-gray-50 hover:bg-gray-100 border border-gray-200"
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>

              {/* Question 2 - Residence (only if NOT client) */}
              {supportIsClient === "Não" && (
                <div className="space-y-3">
                  <label className="block font-medium">
                    Onde você reside hoje?
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {["Brasil", "EUA", "América Latina", "Europa", "Outro"].map((option) => (
                      <button
                        key={option}
                        onClick={() => {
                          setSupportResidence(option);
                          if (option !== "Outro") {
                            setSupportResidenceOther("");
                          }
                        }}
                        className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                          supportResidence === option
                            ? "bg-[#00BCDB] text-white"
                            : isDark
                            ? "bg-white/5 hover:bg-white/10 border border-white/10"
                            : "bg-gray-50 hover:bg-gray-100 border border-gray-200"
                        }`}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                  {supportResidence === "Outro" && (
                    <input
                      type="text"
                      value={supportResidenceOther}
                      onChange={(e) => setSupportResidenceOther(e.target.value)}
                      placeholder="Qual país?"
                      className={`w-full px-4 py-3 rounded-xl border transition-colors ${
                        isDark
                          ? "bg-[#101012] border-white/10 focus:border-[#00BCDB] focus:outline-none"
                          : "bg-[#FAFAFA] border-gray-200 focus:border-[#00BCDB] focus:outline-none"
                      }`}
                    />
                  )}
                </div>
              )}

              {/* Question 3 - Subject */}
              <div className="space-y-3">
                <label className="block font-medium">
                  Sobre o que gostaria de falar?
                </label>
                <div className="flex flex-wrap gap-2">
                  {["Abrir empresa", "Aplicar para ITIN", "Reunião Personalizada", "Declaração de Renda"].map((option) => (
                    <button
                      key={option}
                      onClick={() => setSupportSubject(option)}
                      className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                        supportSubject === option
                          ? "bg-[#00BCDB] text-white"
                          : isDark
                          ? "bg-white/5 hover:bg-white/10 border border-white/10"
                          : "bg-gray-50 hover:bg-gray-100 border border-gray-200"
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>

                {/* Warning for "Abrir empresa" */}
                {supportSubject === "Abrir empresa" && (
                  <div className={`p-4 rounded-xl border flex gap-3 ${
                    isDark 
                      ? "bg-blue-500/10 border-blue-500/30" 
                      : "bg-blue-50 border-blue-200"
                  }`}>
                    <AlertTriangle className={`w-5 h-5 flex-shrink-0 mt-0.5 ${
                      isDark ? "text-blue-400" : "text-blue-600"
                    }`} />
                    <div className="text-sm">
                      <p className={isDark ? "text-blue-200" : "text-blue-800"}>
                        Para abrir uma nova empresa, utilize o nosso formulário específico.{" "}
                        <button onClick={openAbrirEmpresaFromSupport} className="font-semibold underline hover:no-underline">
                          Clique aqui para ir para Abrir Empresa
                        </button>
                        .
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* Question 4 - Comment (only if subject is NOT "Abrir empresa") */}
              {supportSubject !== "Abrir empresa" && (
                <div className="space-y-3">
                  <label className="block font-medium">
                    Deseja adicionar algum comentário?
                  </label>
                  <div className="flex gap-2">
                    {["Sim", "Não"].map((option) => (
                      <button
                        key={option}
                        onClick={() => {
                          setSupportWantsComment(option);
                          if (option === "Não") {
                            setSupportComment("");
                          }
                        }}
                        className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                          supportWantsComment === option
                            ? "bg-[#00BCDB] text-white"
                            : isDark
                            ? "bg-white/5 hover:bg-white/10 border border-white/10"
                            : "bg-gray-50 hover:bg-gray-100 border border-gray-200"
                        }`}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                  {supportWantsComment === "Sim" && (
                    <textarea
                      value={supportComment}
                      onChange={(e) => setSupportComment(e.target.value)}
                      placeholder="Escreva aqui..."
                      rows={5}
                      className={`w-full px-4 py-3 rounded-xl border transition-colors resize-none ${
                        isDark
                          ? "bg-[#101012] border-white/10 focus:border-[#00BCDB] focus:outline-none"
                          : "bg-[#FAFAFA] border-gray-200 focus:border-[#00BCDB] focus:outline-none"
                      }`}
                    />
                  )}
                </div>
              )}

              {/* WhatsApp Button (only visible if subject is NOT "Abrir empresa") */}
              {supportSubject !== "Abrir empresa" && (
                <button
                  onClick={handleSuporteWhatsApp}
                  disabled={!isSupportValid()}
                  className={`w-full px-6 py-4 rounded-xl font-semibold transition-all ${
                    isSupportValid()
                      ? isDark
                        ? "bg-white text-black hover:bg-gray-100"
                        : "bg-black text-white hover:bg-gray-900"
                      : isDark
                      ? "bg-white/10 text-white/40 cursor-not-allowed"
                      : "bg-gray-200 text-gray-400 cursor-not-allowed"
                  }`}
                >
                  Ir para o WhatsApp →
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
