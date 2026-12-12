/**
 * Ações dos formulários. Rodam no navegador: o site é estático (GitHub Pages),
 * sem servidor para Server Actions. Ainda não há envio real de e-mail.
 */

export type FormActionState = {
  status: "idle" | "success" | "error";
  message: string;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function subscribeToNewsletter(
  _prevState: FormActionState,
  formData: FormData
): Promise<FormActionState> {
  const email = String(formData.get("email") ?? "").trim();

  if (!EMAIL_RE.test(email)) {
    return { status: "error", message: "Digite um e-mail válido." };
  }

  // Sem provedor de e-mail integrado ainda — validação e confirmação local por enquanto.
  return {
    status: "success",
    message: "Cadastro recebido! Você vai ouvir de nós em breve.",
  };
}

export async function submitContactForm(
  _prevState: FormActionState,
  formData: FormData
): Promise<FormActionState> {
  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();

  if (!name || !EMAIL_RE.test(email) || message.length < 10) {
    return {
      status: "error",
      message: "Preencha nome, um e-mail válido e uma mensagem com pelo menos 10 caracteres.",
    };
  }

  return {
    status: "success",
    message: "Mensagem recebida! Respondemos por e-mail em até 2 dias úteis.",
  };
}

export async function submitWholesaleForm(
  _prevState: FormActionState,
  formData: FormData
): Promise<FormActionState> {
  const businessName = String(formData.get("businessName") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const volume = String(formData.get("volume") ?? "").trim();

  if (!businessName || !EMAIL_RE.test(email) || !volume) {
    return {
      status: "error",
      message: "Preencha nome da loja/sebo, um e-mail válido e o volume estimado de compra.",
    };
  }

  return {
    status: "success",
    message: "Recebemos seu pedido de condições de atacado! Nosso time comercial entra em contato em breve.",
  };
}
