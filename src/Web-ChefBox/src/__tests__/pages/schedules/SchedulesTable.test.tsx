import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import { SchedulesTable } from "@/pages/schedules/schedules-table";
import { daysOfWeek } from "@/pages/schedules/types/schedule";

describe("SchedulesTable", () => {
  const mockData = daysOfWeek.reduce(
    (acc, day) => {
      acc[day] = { from: "", to: "" };
      return acc;
    },
    {} as Record<string, { from: string; to: string }>,
  );

  const mockOnChange = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test("renders all days of the week", () => {
    render(<SchedulesTable data={mockData} onChange={mockOnChange} />);

    expect(screen.getByText("Segunda-feira")).toBeInTheDocument();
    expect(screen.getByText("Terça-feira")).toBeInTheDocument();
    expect(screen.getByText("Quarta-feira")).toBeInTheDocument();
    expect(screen.getByText("Quinta-feira")).toBeInTheDocument();
    expect(screen.getByText("Sexta-feira")).toBeInTheDocument();
    expect(screen.getByText("Sábado")).toBeInTheDocument();
    expect(screen.getByText("Domingo")).toBeInTheDocument();
  });

  test("renders time inputs for each day", () => {
    render(<SchedulesTable data={mockData} onChange={mockOnChange} />);

    const timeInputs = screen.getAllByPlaceholderText("HH:mm");
    expect(timeInputs).toHaveLength(daysOfWeek.length * 2); // 2 inputs per day (from and to)
  });

  test("handles time input changes correctly", () => {
    render(<SchedulesTable data={mockData} onChange={mockOnChange} />);

    const mondayFromInput = screen.getAllByPlaceholderText("HH:mm")[0];
    fireEvent.change(mondayFromInput, { target: { value: "09:00" } });

    expect(mockOnChange).toHaveBeenCalledWith("monday", "from", "09:00");
  });

  test("formats time input correctly", () => {
    render(<SchedulesTable data={mockData} onChange={mockOnChange} />);

    const mondayFromInput = screen.getAllByPlaceholderText("HH:mm")[0];

    // Test adding hours
    fireEvent.change(mondayFromInput, { target: { value: "09" } });
    expect(mockOnChange).toHaveBeenCalledWith("monday", "from", "09");

    // Test adding minutes
    fireEvent.change(mondayFromInput, { target: { value: "0915" } });
    expect(mockOnChange).toHaveBeenCalledWith("monday", "from", "09:15");

    // Test invalid hours
    fireEvent.change(mondayFromInput, { target: { value: "25" } });
    expect(mockOnChange).toHaveBeenCalledWith("monday", "from", "23:");

    // Test invalid minutes
    fireEvent.change(mondayFromInput, { target: { value: "0960" } });
    expect(mockOnChange).toHaveBeenCalledWith("monday", "from", "09:59");
  });

  test("displays existing schedule data", () => {
    const dataWithSchedule = {
      ...mockData,
      monday: { from: "09:00", to: "17:00" },
    };

    render(<SchedulesTable data={dataWithSchedule} onChange={mockOnChange} />);

    const mondayFromInput = screen.getAllByPlaceholderText("HH:mm")[0];
    const mondayToInput = screen.getAllByPlaceholderText("HH:mm")[1];

    expect(mondayFromInput).toHaveValue("09:00");
    expect(mondayToInput).toHaveValue("17:00");
  });
});
