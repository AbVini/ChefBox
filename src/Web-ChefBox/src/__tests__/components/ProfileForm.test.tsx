import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import "@testing-library/jest-dom";
import { MemoryRouter } from "react-router";
import { ProfileForm } from "@/components/profile-form";
import { useAuthContext } from "@/context/AuthContext";

// Mock do useNavigate
const mockNavigate = jest.fn();
jest.mock("react-router", () => ({
  ...jest.requireActual("react-router"),
  useNavigate: () => mockNavigate,
}));

// Mock do toast
jest.mock("react-hot-toast", () => ({
  toast: {
    success: jest.fn(),
    error: jest.fn(),
  },
}));

// Mock do useAuthContext
jest.mock("@/context/AuthContext", () => ({
  useAuthContext: jest.fn(),
}));

describe("ProfileForm", () => {
  const mockUser = {
    id: "1",
    nome: "Restaurante Teste",
    email: "test@example.com",
    about: "Descrição do restaurante",
    address: "Endereço do restaurante",
  };

  const mockUpdateUser = jest.fn();

  const mockAuthContext = {
    user: mockUser,
    login: jest.fn(),
    register: jest.fn(),
    logout: jest.fn(),
    updateUser: mockUpdateUser,
    isAuth: true,
    jwt: "mock-jwt",
  };

  beforeEach(() => {
    jest.clearAllMocks();
    (useAuthContext as jest.Mock).mockReturnValue(mockAuthContext);
  });

  const renderComponent = () => {
    return render(
      <MemoryRouter>
        <ProfileForm />
      </MemoryRouter>
    );
  };

  test("renderiza o formulário de perfil corretamente", () => {
    renderComponent();

    expect(screen.getByText("Perfil do Restaurante")).toBeInTheDocument();
    expect(screen.getByLabelText("Nome do Restaurante")).toBeInTheDocument();
    expect(screen.getByLabelText("E-mail")).toBeInTheDocument();
    expect(screen.getByLabelText("Sobre")).toBeInTheDocument();
    expect(screen.getByLabelText("Endereço")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Salvar alterações" })).toBeInTheDocument();
  });

  test("preenche os campos com os dados do usuário", () => {
    renderComponent();

    expect(screen.getByLabelText("Nome do Restaurante")).toHaveValue(mockUser.nome);
    expect(screen.getByLabelText("E-mail")).toHaveValue(mockUser.email);
    expect(screen.getByLabelText("Sobre")).toHaveValue(mockUser.about);
    expect(screen.getByLabelText("Endereço")).toHaveValue(mockUser.address);
  });

  test("valida campos obrigatórios", async () => {
    renderComponent();

    // Limpa os campos
    const nameInput = screen.getByLabelText("Nome do Restaurante");
    const emailInput = screen.getByLabelText("E-mail");
    const aboutInput = screen.getByLabelText("Sobre");
    const addressInput = screen.getByLabelText("Endereço");

    fireEvent.change(nameInput, { target: { value: "" } });
    fireEvent.change(emailInput, { target: { value: "" } });
    fireEvent.change(aboutInput, { target: { value: "" } });
    fireEvent.change(addressInput, { target: { value: "" } });

    const submitButton = screen.getByRole("button", { name: "Salvar alterações" });
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText("Nome é obrigatório")).toBeInTheDocument();
      expect(screen.getByText("E-mail é obrigatório")).toBeInTheDocument();
      expect(screen.getByText("Sobre é obrigatório")).toBeInTheDocument();
      expect(screen.getByText("Endereço é obrigatório")).toBeInTheDocument();
    });
  });

  test("valida formato de e-mail", async () => {
    renderComponent();

    const emailInput = screen.getByLabelText("E-mail");
    fireEvent.change(emailInput, { target: { value: "email-invalido" } });

    const submitButton = screen.getByRole("button", { name: "Salvar alterações" });
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText("E-mail inválido")).toBeInTheDocument();
    });
  });

  test("submete o formulário com sucesso", async () => {
    renderComponent();

    const nameInput = screen.getByLabelText("Nome do Restaurante");
    const emailInput = screen.getByLabelText("E-mail");
    const aboutInput = screen.getByLabelText("Sobre");
    const addressInput = screen.getByLabelText("Endereço");

    fireEvent.change(nameInput, { target: { value: "Novo Nome" } });
    fireEvent.change(emailInput, { target: { value: "novo@email.com" } });
    fireEvent.change(aboutInput, { target: { value: "Nova descrição" } });
    fireEvent.change(addressInput, { target: { value: "Novo endereço" } });

    const submitButton = screen.getByRole("button", { name: "Salvar alterações" });
    fireEvent.click(submitButton);

    // Verifica o estado de loading
    expect(submitButton).toBeDisabled();
    expect(screen.getByText("Salvando...")).toBeInTheDocument();

    await waitFor(() => {
      expect(mockUpdateUser).toHaveBeenCalledWith({
        name: "Novo Nome",
        email: "novo@email.com",
        about: "Nova descrição",
        address: "Novo endereço",
      }, mockUser.id);
    });
  });

  test("mostra mensagem de erro quando a atualização falha", async () => {
    const mockError = new Error("Erro ao atualizar perfil");
    mockUpdateUser.mockRejectedValueOnce(mockError);

    renderComponent();

    const submitButton = screen.getByRole("button", { name: "Salvar alterações" });
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(mockUpdateUser).toHaveBeenCalled();
      expect(screen.getByText("Erro ao atualizar perfil")).toBeInTheDocument();
    });
  });
}); 