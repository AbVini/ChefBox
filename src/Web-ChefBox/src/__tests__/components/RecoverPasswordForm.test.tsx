import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import "@testing-library/jest-dom";
import { MemoryRouter } from "react-router";
import { RecoverPasswordForm } from "@/components/recover-password-form";

// Mock do useNavigate
const mockNavigate = jest.fn();
jest.mock("react-router", () => ({
  ...jest.requireActual("react-router"),
  useNavigate: () => mockNavigate,
}));

describe("RecoverPasswordForm", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test("renderiza o formulário de recuperação de senha corretamente", () => {
    render(
      <MemoryRouter>
        <RecoverPasswordForm />
      </MemoryRouter>
    );

    expect(screen.getByText("Recuperar Senha")).toBeInTheDocument();
    expect(screen.getByText("← Voltar para acesso")).toBeInTheDocument();
    expect(screen.getByLabelText("E-mail")).toBeInTheDocument();
    expect(screen.getByText("Informe seu e-mail cadastrado para receber as instruções de recuperação de senha.")).toBeInTheDocument();
  });

  test("valida campo de e-mail obrigatório", async () => {
    render(
      <MemoryRouter>
        <RecoverPasswordForm />
      </MemoryRouter>
    );

    const submitButton = screen.getByRole("button", { name: "Enviar instruções" });
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText("E-mail é obrigatório")).toBeInTheDocument();
    });
  });

  test("valida formato de e-mail", async () => {
    render(
      <MemoryRouter>
        <RecoverPasswordForm />
      </MemoryRouter>
    );

    const emailInput = screen.getByLabelText("E-mail");
    fireEvent.change(emailInput, { target: { value: "email-invalido" } });

    const submitButton = screen.getByRole("button", { name: "Enviar instruções" });
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText("E-mail inválido")).toBeInTheDocument();
    });
  });

  test("submete o formulário com sucesso e mostra mensagem de confirmação", async () => {
    render(
      <MemoryRouter>
        <RecoverPasswordForm />
      </MemoryRouter>
    );

    const emailInput = screen.getByLabelText("E-mail");
    fireEvent.change(emailInput, { target: { value: "test@example.com" } });

    const submitButton = screen.getByRole("button", { name: "Enviar instruções" });
    fireEvent.click(submitButton);

    // Verifica o estado de loading
    expect(submitButton).toBeDisabled();
    expect(screen.getByText("Enviando...")).toBeInTheDocument();

    // Aguarda a simulação do envio do e-mail
    await waitFor(() => {
      expect(screen.getByText("E-mail Enviado")).toBeInTheDocument();
      expect(screen.getByText("Se o e-mail informado estiver cadastrado em nossa base, você receberá as instruções para redefinir sua senha.")).toBeInTheDocument();
      expect(screen.getByRole("button", { name: "Voltar para o login" })).toBeInTheDocument();
    });
  });

  test("navega para a página de login ao clicar no link de voltar", () => {
    render(
      <MemoryRouter>
        <RecoverPasswordForm />
      </MemoryRouter>
    );

    const backLink = screen.getByText("← Voltar para acesso");
    fireEvent.click(backLink);

    expect(mockNavigate).toHaveBeenCalledWith("/login");
  });

  test("navega para a página de login após envio do e-mail", async () => {
    render(
      <MemoryRouter>
        <RecoverPasswordForm />
      </MemoryRouter>
    );

    const emailInput = screen.getByLabelText("E-mail");
    fireEvent.change(emailInput, { target: { value: "test@example.com" } });

    const submitButton = screen.getByRole("button", { name: "Enviar instruções" });
    fireEvent.click(submitButton);

    // Aguarda a simulação do envio do e-mail
    await waitFor(() => {
      expect(screen.getByText("E-mail Enviado")).toBeInTheDocument();
    });

    // Clica no botão de voltar para o login
    const backToLoginButton = screen.getByRole("button", { name: "Voltar para o login" });
    fireEvent.click(backToLoginButton);

    expect(mockNavigate).toHaveBeenCalledWith("/login");
  });
}); 