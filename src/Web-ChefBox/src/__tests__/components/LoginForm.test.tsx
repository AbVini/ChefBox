import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import "@testing-library/jest-dom";
import { MemoryRouter } from "react-router";
import { LoginForm } from "@/components/login-form";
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

describe("LoginForm", () => {
  const mockLogin = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
    (useAuthContext as jest.Mock).mockReturnValue({
      login: mockLogin,
    });
  });

  test("renderiza o formulário de login corretamente", () => {
    render(
      <MemoryRouter>
        <LoginForm />
      </MemoryRouter>
    );

    expect(screen.getByText("Acessar")).toBeInTheDocument();
    expect(screen.getByText("Cadastrar meu restaurante →")).toBeInTheDocument();
    expect(screen.getByText("Esqueci minha senha!")).toBeInTheDocument();
    expect(screen.getByLabelText("E-mail")).toBeInTheDocument();
    expect(screen.getByLabelText("Senha")).toBeInTheDocument();
  });

  test("valida campos obrigatórios", async () => {
    render(
      <MemoryRouter>
        <LoginForm />
      </MemoryRouter>
    );

    const submitButton = screen.getByRole("button", { name: "Acessar" });
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText("E-mail é obrigatório")).toBeInTheDocument();
      expect(screen.getByText("Senha deve ter no mínimo 8 caracteres")).toBeInTheDocument();
    });
  });

  test("valida formato de e-mail", async () => {
    render(
      <MemoryRouter>
        <LoginForm />
      </MemoryRouter>
    );

    const emailInput = screen.getByLabelText("E-mail");
    fireEvent.change(emailInput, { target: { value: "email-invalido" } });

    const submitButton = screen.getByRole("button", { name: "Acessar" });
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText("E-mail inválido")).toBeInTheDocument();
    });
  });

  test("submete o formulário com sucesso", async () => {
    mockLogin.mockResolvedValueOnce({});

    render(
      <MemoryRouter>
        <LoginForm />
      </MemoryRouter>
    );

    const emailInput = screen.getByLabelText("E-mail");
    const passwordInput = screen.getByLabelText("Senha");

    fireEvent.change(emailInput, { target: { value: "test@example.com" } });
    fireEvent.change(passwordInput, { target: { value: "12345678" } });

    const submitButton = screen.getByRole("button", { name: "Acessar" });
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(mockLogin).toHaveBeenCalledWith({
        email: "test@example.com",
        password: "12345678",
      });
    });
  });

  test("mostra estado de loading durante o login", async () => {
    mockLogin.mockImplementation(() => new Promise(resolve => setTimeout(resolve, 100)));

    render(
      <MemoryRouter>
        <LoginForm />
      </MemoryRouter>
    );

    const emailInput = screen.getByLabelText("E-mail");
    const passwordInput = screen.getByLabelText("Senha");

    fireEvent.change(emailInput, { target: { value: "test@example.com" } });
    fireEvent.change(passwordInput, { target: { value: "12345678" } });

    const submitButton = screen.getByRole("button", { name: "Acessar" });
    fireEvent.click(submitButton);

    expect(submitButton).toBeDisabled();
  });

  test("navega para a página de registro ao clicar no link", () => {
    render(
      <MemoryRouter>
        <LoginForm />
      </MemoryRouter>
    );

    const registerLink = screen.getByText("Cadastrar meu restaurante →");
    fireEvent.click(registerLink);

    expect(mockNavigate).toHaveBeenCalledWith("/register");
  });

  test("navega para a página de recuperação de senha ao clicar no link", () => {
    render(
      <MemoryRouter>
        <LoginForm />
      </MemoryRouter>
    );

    const recoverPasswordLink = screen.getByText("Esqueci minha senha!");
    fireEvent.click(recoverPasswordLink);

    expect(mockNavigate).toHaveBeenCalledWith("/recover-password");
  });
}); 