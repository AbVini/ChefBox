import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import "@testing-library/jest-dom";
import { MemoryRouter } from "react-router";
import { RegisterForm } from "@/components/register-form";
import { useAuthContext } from "@/context/AuthContext";

// Mock do AuthContext
jest.mock("@/context/AuthContext", () => ({
  useAuthContext: jest.fn(),
}));

// Mock do useNavigate
const mockNavigate = jest.fn();
jest.mock("react-router", () => ({
  ...jest.requireActual("react-router"),
  useNavigate: () => mockNavigate,
}));

// Mock do toast
jest.mock("sonner", () => ({
  toast: {
    success: jest.fn(),
    error: jest.fn(),
  },
}));

describe("RegisterForm", () => {
  const mockRegister = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
    (useAuthContext as jest.Mock).mockReturnValue({
      register: mockRegister,
    });
  });

  test("renderiza o formulário de registro corretamente", () => {
    render(
      <MemoryRouter>
        <RegisterForm />
      </MemoryRouter>
    );

    expect(screen.getByText("Criar conta")).toBeInTheDocument();
    expect(screen.getByText("← Voltar para acesso")).toBeInTheDocument();
    expect(screen.getByLabelText("Nome do Restaurante")).toBeInTheDocument();
    expect(screen.getByLabelText("E-mail")).toBeInTheDocument();
    expect(screen.getByLabelText("Confirmar E-mail")).toBeInTheDocument();
    expect(screen.getByLabelText("Senha")).toBeInTheDocument();
    expect(screen.getByLabelText("Confirmar Senha")).toBeInTheDocument();
    expect(screen.getByLabelText("Sobre")).toBeInTheDocument();
    expect(screen.getByLabelText("Endereço")).toBeInTheDocument();
  });

  test("valida campos obrigatórios", async () => {
    render(
      <MemoryRouter>
        <RegisterForm />
      </MemoryRouter>
    );

    const submitButton = screen.getByRole("button", { name: "Cadastrar" });
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText("Nome do restaurante é obrigatório")).toBeInTheDocument();
      expect(screen.getByText("E-mail é obrigatório")).toBeInTheDocument();
      expect(screen.getByText("Senha deve ter no mínimo 8 caracteres")).toBeInTheDocument();
    });
  });

  test("valida formato de e-mail", async () => {
    render(
      <MemoryRouter>
        <RegisterForm />
      </MemoryRouter>
    );

    const emailInput = screen.getByLabelText("E-mail");
    fireEvent.change(emailInput, { target: { value: "email-invalido" } });

    const submitButton = screen.getByRole("button", { name: "Cadastrar" });
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText("E-mail inválido")).toBeInTheDocument();
    });
  });

  test("valida confirmação de e-mail", async () => {
    render(
      <MemoryRouter>
        <RegisterForm />
      </MemoryRouter>
    );

    const emailInput = screen.getByLabelText("E-mail");
    const confirmEmailInput = screen.getByLabelText("Confirmar E-mail");

    fireEvent.change(emailInput, { target: { value: "test@example.com" } });
    fireEvent.change(confirmEmailInput, { target: { value: "different@example.com" } });

    const submitButton = screen.getByRole("button", { name: "Cadastrar" });
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText("Os e-mails não conferem")).toBeInTheDocument();
    });
  });

  test("valida confirmação de senha", async () => {
    render(
      <MemoryRouter>
        <RegisterForm />
      </MemoryRouter>
    );

    const passwordInput = screen.getByLabelText("Senha");
    const confirmPasswordInput = screen.getByLabelText("Confirmar Senha");

    fireEvent.change(passwordInput, { target: { value: "12345678" } });
    fireEvent.change(confirmPasswordInput, { target: { value: "87654321" } });

    const submitButton = screen.getByRole("button", { name: "Cadastrar" });
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText("As senhas não conferem")).toBeInTheDocument();
    });
  });

  test("submete o formulário com sucesso", async () => {
    mockRegister.mockResolvedValueOnce({});

    render(
      <MemoryRouter>
        <RegisterForm />
      </MemoryRouter>
    );

    const nameInput = screen.getByLabelText("Nome do Restaurante");
    const emailInput = screen.getByLabelText("E-mail");
    const confirmEmailInput = screen.getByLabelText("Confirmar E-mail");
    const passwordInput = screen.getByLabelText("Senha");
    const confirmPasswordInput = screen.getByLabelText("Confirmar Senha");
    const aboutInput = screen.getByLabelText("Sobre");
    const addressInput = screen.getByLabelText("Endereço");

    fireEvent.change(nameInput, { target: { value: "Restaurante Teste" } });
    fireEvent.change(emailInput, { target: { value: "test@example.com" } });
    fireEvent.change(confirmEmailInput, { target: { value: "test@example.com" } });
    fireEvent.change(passwordInput, { target: { value: "12345678" } });
    fireEvent.change(confirmPasswordInput, { target: { value: "12345678" } });
    fireEvent.change(aboutInput, { target: { value: "Sobre o restaurante" } });
    fireEvent.change(addressInput, { target: { value: "Endereço do restaurante" } });

    const submitButton = screen.getByRole("button", { name: "Cadastrar" });
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(mockRegister).toHaveBeenCalledWith({
        name: "Restaurante Teste",
        email: "test@example.com",
        password: "12345678",
        about: "Sobre o restaurante",
        address: "Endereço do restaurante",
      });
    });
  });

  test("mostra estado de loading durante o registro", async () => {
    mockRegister.mockImplementation(() => new Promise(resolve => setTimeout(resolve, 100)));

    render(
      <MemoryRouter>
        <RegisterForm />
      </MemoryRouter>
    );

    const nameInput = screen.getByLabelText("Nome do Restaurante");
    const emailInput = screen.getByLabelText("E-mail");
    const confirmEmailInput = screen.getByLabelText("Confirmar E-mail");
    const passwordInput = screen.getByLabelText("Senha");
    const confirmPasswordInput = screen.getByLabelText("Confirmar Senha");

    fireEvent.change(nameInput, { target: { value: "Restaurante Teste" } });
    fireEvent.change(emailInput, { target: { value: "test@example.com" } });
    fireEvent.change(confirmEmailInput, { target: { value: "test@example.com" } });
    fireEvent.change(passwordInput, { target: { value: "12345678" } });
    fireEvent.change(confirmPasswordInput, { target: { value: "12345678" } });

    const submitButton = screen.getByRole("button", { name: "Cadastrar" });
    fireEvent.click(submitButton);

    expect(submitButton).toBeDisabled();
  });

  test("navega para a página de login ao clicar no link", () => {
    render(
      <MemoryRouter>
        <RegisterForm />
      </MemoryRouter>
    );

    const loginLink = screen.getByText("← Voltar para acesso");
    fireEvent.click(loginLink);

    expect(mockNavigate).toHaveBeenCalledWith("/login");
  });
}); 