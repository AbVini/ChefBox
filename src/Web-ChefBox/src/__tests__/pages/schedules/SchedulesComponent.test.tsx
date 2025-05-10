import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import "@testing-library/jest-dom";
import { MemoryRouter } from "react-router";
import { SchedulesComponent } from "@/pages/schedules";
import { useAuthContext } from "@/context/AuthContext";
import { useChefSchedule } from "@/hooks/useChefSchedule";
import { toast } from "sonner";

// Mock the hooks and dependencies
jest.mock("@/context/AuthContext", () => ({
  useAuthContext: jest.fn(),
}));

jest.mock("@/hooks/useChefSchedule", () => ({
  useChefSchedule: jest.fn(),
}));

jest.mock("sonner", () => ({
  toast: {
    success: jest.fn(),
    error: jest.fn(),
  },
}));

describe("SchedulesComponent", () => {
  const mockUser = {
    id: "test-chef-id",
    nome: "Test Chef",
    email: "test@example.com",
    about: "",
    address: "",
  };

  const mockUpdateSchedule = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
    (useAuthContext as jest.Mock).mockReturnValue({ user: mockUser });
    (useChefSchedule as jest.Mock).mockReturnValue({
      updateSchedule: mockUpdateSchedule,
      isLoading: false,
    });
  });

  test("renders schedule form correctly", () => {
    render(
      <MemoryRouter>
        <SchedulesComponent />
      </MemoryRouter>,
    );

    expect(
      screen.getByText("Horário de Funcionamento diário"),
    ).toBeInTheDocument();
    expect(screen.getByText("Segunda-feira")).toBeInTheDocument();
    expect(screen.getByText("Domingo")).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Salvar horários" }),
    ).toBeInTheDocument();
  });

  test("handles schedule input changes", () => {
    render(
      <MemoryRouter>
        <SchedulesComponent />
      </MemoryRouter>,
    );

    const mondayFromInput = screen.getAllByPlaceholderText("HH:mm")[0];
    const mondayToInput = screen.getAllByPlaceholderText("HH:mm")[1];

    fireEvent.change(mondayFromInput, { target: { value: "09:00" } });
    fireEvent.change(mondayToInput, { target: { value: "17:00" } });

    expect(mondayFromInput).toHaveValue("09:00");
    expect(mondayToInput).toHaveValue("17:00");
  });

  test("submits schedule successfully", async () => {
    mockUpdateSchedule.mockResolvedValueOnce({});

    render(
      <MemoryRouter>
        <SchedulesComponent />
      </MemoryRouter>,
    );

    // Fill in a schedule
    const mondayFromInput = screen.getAllByPlaceholderText("HH:mm")[0];
    const mondayToInput = screen.getAllByPlaceholderText("HH:mm")[1];

    fireEvent.change(mondayFromInput, { target: { value: "09:00" } });
    fireEvent.change(mondayToInput, { target: { value: "17:00" } });

    // Submit the form
    const submitButton = screen.getByRole("button", {
      name: "Salvar horários",
    });
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(mockUpdateSchedule).toHaveBeenCalled();
      expect(toast.success).toHaveBeenCalledWith(
        "Horários salvos com sucesso!",
        expect.any(Object),
      );
    });
  });

  test("handles submission error", async () => {
    const errorMessage = "Erro ao salvar horários";
    mockUpdateSchedule.mockRejectedValueOnce(new Error(errorMessage));

    render(
      <MemoryRouter>
        <SchedulesComponent />
      </MemoryRouter>,
    );

    // Fill in a schedule
    const mondayFromInput = screen.getAllByPlaceholderText("HH:mm")[0];
    const mondayToInput = screen.getAllByPlaceholderText("HH:mm")[1];

    fireEvent.change(mondayFromInput, { target: { value: "09:00" } });
    fireEvent.change(mondayToInput, { target: { value: "17:00" } });

    // Submit the form
    const submitButton = screen.getByRole("button", {
      name: "Salvar horários",
    });
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(mockUpdateSchedule).toHaveBeenCalled();
      expect(toast.error).toHaveBeenCalledWith(
        "Erro ao salvar",
        expect.objectContaining({
          description: errorMessage,
        }),
      );
    });
  });

  test("disables submit button when no schedule is set", () => {
    render(
      <MemoryRouter>
        <SchedulesComponent />
      </MemoryRouter>,
    );

    const submitButton = screen.getByRole("button", {
      name: "Salvar horários",
    });
    expect(submitButton).toBeDisabled();
  });

  test("shows loading state during submission", async () => {
    (useChefSchedule as jest.Mock).mockReturnValue({
      updateSchedule: mockUpdateSchedule,
      isLoading: true,
    });

    render(
      <MemoryRouter>
        <SchedulesComponent />
      </MemoryRouter>,
    );

    const submitButton = screen.getByRole("button", {
      name: "Salvando horários...",
    });
    expect(submitButton).toBeInTheDocument();
    expect(submitButton).toBeDisabled();
  });
});
