import { ChangeEvent, FormEvent, useEffect, useState } from 'react';
import { CheckCircle2, ImagePlus, Link2, Trash2 } from 'lucide-react';
import { CATEGORIES, DESTINATION_COUNTRIES } from '../data/demoData';

export interface CustomImportSubmission {
  clientName: string;
  phone: string;
  destinationCountry: string;
  productUrl: string;
  productName: string;
  category: string;
  quantity: number;
  notes: string;
}

interface CustomImportSectionProps {
  prefillTerm: string;
  onSubmitImportRequest: (data: CustomImportSubmission) => string;
  onTrackGeneratedOrder: (code: string) => void;
}

interface FormErrors {
  clientName?: string;
  phone?: string;
  destinationCountry?: string;
  productUrl?: string;
  productName?: string;
  quantity?: string;
}

export function CustomImportSection({
  prefillTerm,
  onSubmitImportRequest,
  onTrackGeneratedOrder,
}: CustomImportSectionProps) {
  const [clientName, setClientName] = useState('');
  const [phone, setPhone] = useState('');
  const [destinationCountry, setDestinationCountry] = useState('Angola');
  const [productUrl, setProductUrl] = useState('');
  const [productName, setProductName] = useState('');
  const [category, setCategory] = useState(CATEGORIES[0].name);
  const [quantity, setQuantity] = useState(1);
  const [notes, setNotes] = useState('');
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const [photoName, setPhotoName] = useState<string>('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedCode, setSubmittedCode] = useState<string | null>(null);

  useEffect(() => {
    if (prefillTerm.trim()) {
      setProductName(prefillTerm.trim());
    }
  }, [prefillTerm]);

  const handlePhotoChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setPhotoName(file.name);
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setPhotoPreview(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (clientName.trim().length < 2) {
      nextErrors.clientName = 'Indique o seu nome completo.';
    }
    const cleanDigits = phone.replace(/[^\d+]/g, '');
    if (cleanDigits.length < 7) {
      nextErrors.phone = 'Indique um número de telefone válido.';
    }
    if (!destinationCountry) {
      nextErrors.destinationCountry = 'Seleccione o país de destino.';
    }
    try {
      const parsed = new URL(productUrl.trim());
      if (!['http:', 'https:'].includes(parsed.protocol)) {
        nextErrors.productUrl = 'O link deve começar por http:// ou https://.';
      }
    } catch {
      nextErrors.productUrl = 'Introduza um link válido da loja nos Estados Unidos.';
    }
    if (productName.trim().length < 2) {
      nextErrors.productName = 'Indique o nome ou descrição do produto.';
    }
    if (quantity < 1 || !Number.isFinite(quantity)) {
      nextErrors.quantity = 'A quantidade mínima é 1 unidade.';
    }
    return nextErrors;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    const generatedCode = onSubmitImportRequest({
      clientName: clientName.trim(),
      phone: phone.trim(),
      destinationCountry,
      productUrl: productUrl.trim(),
      productName: productName.trim(),
      category,
      quantity,
      notes: notes.trim(),
    });

    setSubmittedCode(generatedCode);
  };

  const resetForm = () => {
    setSubmittedCode(null);
    setClientName('');
    setPhone('');
    setProductUrl('');
    setProductName('');
    setQuantity(1);
    setNotes('');
    setPhotoPreview(null);
    setPhotoName('');
    setErrors({});
  };

  return (
    <section id="importar" className="py-16 lg:py-22 bg-[#F4F6F9] border-y border-[#14243A]/8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Narrative Column */}
          <div className="lg:col-span-5">
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-[#14243A] tracking-tight text-balance">
              Tem outro produto em mente?
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#14243A]/75 leading-relaxed">
              Encontre o produto numa loja dos Estados Unidos, envie-nos o link e deixe a MK ajudar
              a organizar a sua compra.
            </p>

            <ul className="mt-6 space-y-2.5 text-sm text-[#14243A]/75">
              <li className="flex items-center gap-2.5">
                <Link2 className="w-4 h-4 text-[#1769AA] shrink-0" />
                <span>Qualquer loja oficial nos Estados Unidos</span>
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#E83E83] shrink-0" />
                <span>Gera um código de referência demonstrativo na hora</span>
              </li>
            </ul>
          </div>

          {/* Right Form Column */}
          <div className="lg:col-span-7">
            {submittedCode ? (
              <div className="bg-[#F4F6F9] rounded-2xl border border-[#1769AA]/25 p-8 sm:p-10">
                <div className="flex items-center gap-3 text-[#1769AA]">
                  <CheckCircle2 className="w-7 h-7 shrink-0" />
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-[#14243A]">
                    Pedido de importação registado (Demo)
                  </h3>
                </div>
                <p className="mt-3 text-sm sm:text-base text-[#14243A]/75 leading-relaxed">
                  A sua solicitação personalizada foi registada nesta demonstração. Utilize o código
                  abaixo para acompanhar os estados ou visualizar o pedido no painel administrativo.
                </p>

                <div className="mt-6 bg-white rounded-xl p-5 border border-[#14243A]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <span className="text-xs text-[#14243A]/55 block">
                      Código de referência demonstrativo
                    </span>
                    <span className="font-mono text-xl font-bold text-[#14243A] tabular-nums">
                      {submittedCode}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2.5">
                    <button
                      type="button"
                      onClick={() => onTrackGeneratedOrder(submittedCode)}
                      className="px-4 py-2.5 text-xs sm:text-sm font-semibold text-white bg-[#1769AA] hover:bg-[#14243A] rounded-lg transition-colors cursor-pointer"
                    >
                      Acompanhar código
                    </button>
                    <button
                      type="button"
                      onClick={resetForm}
                      className="px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#14243A] bg-[#F4F6F9] hover:bg-[#14243A]/10 rounded-lg transition-colors cursor-pointer"
                    >
                      Novo pedido
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="bg-white rounded-2xl border border-[#14243A]/10 p-6 sm:p-8 space-y-5 shadow-2xs"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="import-name"
                      className="block text-xs font-semibold text-[#14243A] mb-1.5"
                    >
                      Nome completo *
                    </label>
                    <input
                      id="import-name"
                      type="text"
                      value={clientName}
                      onChange={(e) => setClientName(e.target.value)}
                      placeholder="Ex.: Mariana Lopes"
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#14243A]/15 rounded-lg focus:outline-none focus:border-[#1769AA]"
                    />
                    {errors.clientName && (
                      <p className="mt-1 text-xs text-[#E83E83] font-medium">{errors.clientName}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="import-phone"
                      className="block text-xs font-semibold text-[#14243A] mb-1.5"
                    >
                      Número de telefone *
                    </label>
                    <input
                      id="import-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="Ex.: +244 900 000 000"
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#14243A]/15 rounded-lg focus:outline-none focus:border-[#1769AA]"
                    />
                    {errors.phone && (
                      <p className="mt-1 text-xs text-[#E83E83] font-medium">{errors.phone}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="import-country"
                      className="block text-xs font-semibold text-[#14243A] mb-1.5"
                    >
                      País de destino *
                    </label>
                    <select
                      id="import-country"
                      value={destinationCountry}
                      onChange={(e) => setDestinationCountry(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#14243A]/15 rounded-lg focus:outline-none focus:border-[#1769AA]"
                    >
                      {DESTINATION_COUNTRIES.map((country) => (
                        <option key={country} value={country}>
                          {country}
                        </option>
                      ))}
                    </select>
                    {errors.destinationCountry && (
                      <p className="mt-1 text-xs text-[#E83E83] font-medium">
                        {errors.destinationCountry}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="import-category"
                      className="block text-xs font-semibold text-[#14243A] mb-1.5"
                    >
                      Categoria
                    </label>
                    <select
                      id="import-category"
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#14243A]/15 rounded-lg focus:outline-none focus:border-[#1769AA]"
                    >
                      {CATEGORIES.map((cat) => (
                        <option key={cat.id} value={cat.name}>
                          {cat.name}
                        </option>
                      ))}
                      <option value="Outra categoria">Outra categoria</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="import-url"
                    className="block text-xs font-semibold text-[#14243A] mb-1.5"
                  >
                    Link do produto nos Estados Unidos *
                  </label>
                  <input
                    id="import-url"
                    type="url"
                    value={productUrl}
                    onChange={(e) => setProductUrl(e.target.value)}
                    placeholder="https://www.loja-americana.com/produto"
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#14243A]/15 rounded-lg focus:outline-none focus:border-[#1769AA]"
                  />
                  {errors.productUrl && (
                    <p className="mt-1 text-xs text-[#E83E83] font-medium">{errors.productUrl}</p>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                  <div className="sm:col-span-3">
                    <label
                      htmlFor="import-product-name"
                      className="block text-xs font-semibold text-[#14243A] mb-1.5"
                    >
                      Nome ou descrição do produto *
                    </label>
                    <input
                      id="import-product-name"
                      type="text"
                      value={productName}
                      onChange={(e) => setProductName(e.target.value)}
                      placeholder="Ex.: Creme facial hidratante 50ml, versão original"
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#14243A]/15 rounded-lg focus:outline-none focus:border-[#1769AA]"
                    />
                    {errors.productName && (
                      <p className="mt-1 text-xs text-[#E83E83] font-medium">
                        {errors.productName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="import-qty"
                      className="block text-xs font-semibold text-[#14243A] mb-1.5"
                    >
                      Quantidade *
                    </label>
                    <input
                      id="import-qty"
                      type="number"
                      min={1}
                      max={99}
                      value={quantity}
                      onChange={(e) => setQuantity(Math.max(1, Number(e.target.value) || 1))}
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#14243A]/15 rounded-lg tabular-nums focus:outline-none focus:border-[#1769AA]"
                    />
                    {errors.quantity && (
                      <p className="mt-1 text-xs text-[#E83E83] font-medium">{errors.quantity}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="import-notes"
                    className="block text-xs font-semibold text-[#14243A] mb-1.5"
                  >
                    Observações (cor, tamanho, variante)
                  </label>
                  <textarea
                    id="import-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Indique detalhes úteis para identificarmos o artigo exactamente como pretende."
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#14243A]/15 rounded-lg focus:outline-none focus:border-[#1769AA]"
                  />
                </div>

                {/* Photo Upload */}
                <div>
                  <span className="block text-xs font-semibold text-[#14243A] mb-1.5">
                    Anexar fotografia (opcional)
                  </span>
                  {photoPreview ? (
                    <div className="flex items-center justify-between gap-4 bg-white p-3 rounded-lg border border-[#14243A]/15">
                      <div className="flex items-center gap-3 min-w-0">
                        <img
                          src={photoPreview}
                          alt="Pré-visualização do produto anexado"
                          className="w-12 h-12 rounded-md object-cover shrink-0 border border-[#14243A]/10"
                        />
                        <span className="text-xs text-[#14243A] truncate">{photoName}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setPhotoPreview(null);
                          setPhotoName('');
                        }}
                        aria-label="Remover fotografia anexada"
                        className="p-2 text-[#14243A]/60 hover:text-[#E83E83] cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ) : (
                    <label className="flex items-center justify-center gap-2.5 px-4 py-3 bg-white border border-dashed border-[#14243A]/25 rounded-lg text-xs sm:text-sm text-[#14243A]/70 hover:border-[#1769AA] hover:text-[#1769AA] transition-colors cursor-pointer">
                      <ImagePlus className="w-4 h-4 shrink-0" />
                      <span>Seleccionar imagem ou captura de ecrã do produto</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handlePhotoChange}
                        className="sr-only"
                      />
                    </label>
                  )}
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 px-6 text-sm font-semibold text-white bg-[#14243A] hover:bg-[#E83E83] rounded-lg transition-colors cursor-pointer"
                >
                  Enviar pedido de importação
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
