import { useState } from 'react';
import { Check, Copy, MessageCircle, X } from 'lucide-react';

const CONTEXTUAL_TOPICS = [
  {
    id: 'importar',
    label: 'Solicitar uma importação',
    message:
      'Olá equipa MK IMPORT, gostaria de solicitar uma importação personalizada a partir de uma loja nos Estados Unidos.',
  },
  {
    id: 'orcamento',
    label: 'Consultar um orçamento',
    message:
      'Olá equipa MK IMPORT, pretendo consultar um orçamento para produtos seleccionados no catálogo dos Estados Unidos.',
  },
  {
    id: 'encomenda',
    label: 'Obter informações sobre uma encomenda',
    message:
      'Olá equipa MK IMPORT, gostaria de obter informações actualizadas sobre o estado da minha encomenda.',
  },
];

interface WhatsAppWidgetProps {
  externalOpen?: boolean;
  onExternalClose?: () => void;
}

export function WhatsAppWidget({ externalOpen = false, onExternalClose }: WhatsAppWidgetProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedTopicId, setSelectedTopicId] = useState(CONTEXTUAL_TOPICS[0].id);
  const [copied, setCopied] = useState(false);

  const openState = isOpen || externalOpen;
  const activeTopic =
    CONTEXTUAL_TOPICS.find((t) => t.id === selectedTopicId) ?? CONTEXTUAL_TOPICS[0];

  const handleClose = () => {
    setIsOpen(false);
    onExternalClose?.();
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(activeTopic.message);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="fixed bottom-5 right-5 z-40">
      {openState && (
        <div className="mb-3 w-80 sm:w-96 bg-white rounded-2xl shadow-2xl border border-[#14243A]/15 overflow-hidden">
          <div className="bg-[#14243A] text-white px-5 py-4 flex items-center justify-between">
            <div>
              <h3 className="font-display text-sm font-bold">Contacto WhatsApp (Demo)</h3>
              <p className="text-[11px] text-white/75 mt-0.5">
                O número oficial será adicionado posteriormente
              </p>
            </div>
            <button
              type="button"
              onClick={handleClose}
              aria-label="Fechar painel WhatsApp"
              className="p-1.5 text-white/75 hover:text-white rounded-lg cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="p-5 space-y-4">
            <div className="space-y-2">
              <span className="text-xs font-semibold text-[#14243A]/65 block">
                Escolha o assunto da mensagem:
              </span>
              {CONTEXTUAL_TOPICS.map((topic) => (
                <button
                  key={topic.id}
                  type="button"
                  onClick={() => {
                    setSelectedTopicId(topic.id);
                    setCopied(false);
                  }}
                  className={`w-full text-left px-3.5 py-2.5 text-xs sm:text-sm font-medium rounded-lg border transition-colors cursor-pointer ${
                    selectedTopicId === topic.id
                      ? 'bg-[#F4F6F9] border-[#1769AA] text-[#14243A]'
                      : 'bg-white border-[#14243A]/10 text-[#14243A]/75 hover:border-[#14243A]/25'
                  }`}
                >
                  {topic.label}
                </button>
              ))}
            </div>

            <div className="bg-[#F4F6F9] rounded-xl p-3.5 border border-[#14243A]/10">
              <span className="text-[11px] font-semibold text-[#14243A]/55 block mb-1">
                Pré-visualização da mensagem contextual
              </span>
              <p className="text-xs text-[#14243A]/85 leading-relaxed">{activeTopic.message}</p>
            </div>

            <button
              type="button"
              onClick={handleCopy}
              className="w-full py-2.5 px-4 text-xs sm:text-sm font-semibold text-white bg-[#1769AA] hover:bg-[#14243A] rounded-lg transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>Mensagem copiada</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  <span>Copiar mensagem demonstrativa</span>
                </>
              )}
            </button>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => {
          if (openState) {
            handleClose();
          } else {
            setIsOpen(true);
          }
        }}
        aria-label="Abrir opções de contacto WhatsApp"
        className="w-13 h-13 rounded-full bg-[#14243A] hover:bg-[#E83E83] text-white shadow-lg flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E83E83]"
      >
        <MessageCircle className="w-6 h-6" />
      </button>
    </div>
  );
}
