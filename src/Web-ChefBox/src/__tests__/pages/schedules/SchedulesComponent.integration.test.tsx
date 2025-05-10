import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import "@testing-library/jest-dom";
import { MemoryRouter } from "react-router";
import { SchedulesComponent } from "@/pages/schedules";
import { useAuthContext } from "@/context/AuthContext";
import { useChefSchedule } from "@/hooks/useChefSchedule";
import { toast } from "sonner";
import { rest } from "msw";
import { setupServer } from "msw/node";

const server = setupServer(
  rest.put("/api/chefs/:chefId/schedule", (req, res, ctx) => {
    const { chefId } = req.params;
    const schedule = req.body;

    if (chefId === "test-chef-id") {
      return res(
        ctx.status(200),
        ctx.json({
          message: "Horários atualizados com sucesso",
          schedule,
        }),
      );
    }

    return res(
      ctx.status(400),
      ctx.json({
        message: "Erro ao atualizar horários",
      }),
    );
  }),
);

beforeAll(() => server.listen());
afterEach(() => server.resetHandlers());
afterAll(() => server.close());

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

describe("SchedulesComponent Integration", () => {
  const mockUser = {
    id: "test-chef-id",
    nome: "Test Chef",
    email: "test@example.com",
    about: "",
    address: "",
  };

  const mockUpdateSchedule = jest.fn();
  const mockUseChefSchedule = {
    updateSchedule: mockUpdateSchedule,
    isLoading: false,
  };

  beforeEach(() => {
    jest.clearAllMocks();
    (useAuthContext as jest.Mock).mockReturnValue({ user: mockUser });
    (useChefSchedule as jest.Mock).mockReturnValue(mockUseChefSchedule);
  });

  test("successfully updates schedule through API", async () => {
    mockUpdateSchedule.mockResolvedValueOnce({
      message: "Horários atualizados com sucesso",
    });

    render(
      <MemoryRouter>
        <SchedulesComponent />
      </MemoryRouter>,
    );

    const mondayFromInput = screen.getAllByPlaceholderText("HH:mm")[0];
    const mondayToInput = screen.getAllByPlaceholderText("HH:mm")[1];

    fireEvent.change(mondayFromInput, { target: { value: "09:00" } });
    fireEvent.change(mondayToInput, { target: { value: "17:00" } });

    const submitButton = screen.getByRole("button", {
      name: "Salvar horários",
    });
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(mockUpdateSchedule).toHaveBeenCalledWith(
        expect.objectContaining({
          monday: { from: "09:00", to: "17:00" },
        }),
        true,
      );
      expect(toast.success).toHaveBeenCalledWith(
        "Horários salvos com sucesso!",
        expect.any(Object),
      );
    });
  });

  test("handles API error when updating schedule", async () => {
    const errorMessage = "Erro interno do servidor";
    mockUpdateSchedule.mockRejectedValueOnce(new Error(errorMessage));

    render(
      <MemoryRouter>
        <SchedulesComponent />
      </MemoryRouter>,
    );

    const mondayFromInput = screen.getAllByPlaceholderText("HH:mm")[0];
    const mondayToInput = screen.getAllByPlaceholderText("HH:mm")[1];

    fireEvent.change(mondayFromInput, { target: { value: "09:00" } });
    fireEvent.change(mondayToInput, { target: { value: "17:00" } });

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

  test("validates schedule times before submission", async () => {
    render(
      <MemoryRouter>
        <SchedulesComponent />
      </MemoryRouter>,
    );

    const submitButton = screen.getByRole("button", {
      name: "Salvar horários",
    });
    expect(submitButton).toBeDisabled();

    const mondayFromInput = screen.getAllByPlaceholderText("HH:mm")[0];
    const mondayToInput = screen.getAllByPlaceholderText("HH:mm")[1];

    fireEvent.change(mondayFromInput, { target: { value: "09:00" } });
    expect(submitButton).toBeDisabled();

    fireEvent.change(mondayToInput, { target: { value: "17:00" } });
    expect(submitButton).not.toBeDisabled();

    fireEvent.change(mondayFromInput, { target: { value: "" } });
    expect(submitButton).toBeDisabled();

    expect(mockUpdateSchedule).not.toHaveBeenCalled();
  });

  test("handles network error during schedule update", async () => {
    const networkError = new Error("Failed to connect");
    mockUpdateSchedule.mockRejectedValueOnce(networkError);

    render(
      <MemoryRouter>
        <SchedulesComponent />
      </MemoryRouter>,
    );

    const mondayFromInput = screen.getAllByPlaceholderText("HH:mm")[0];
    const mondayToInput = screen.getAllByPlaceholderText("HH:mm")[1];

    fireEvent.change(mondayFromInput, { target: { value: "09:00" } });
    fireEvent.change(mondayToInput, { target: { value: "17:00" } });

    const submitButton = screen.getByRole("button", {
      name: "Salvar horários",
    });
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(mockUpdateSchedule).toHaveBeenCalled();
      expect(toast.error).toHaveBeenCalledWith(
        "Erro ao salvar",
        expect.objectContaining({
          description: networkError.message,
        }),
      );
    });
  });
});
