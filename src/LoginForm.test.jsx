import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import LoginForm from "./LoginForm";

// smoke test para asegurar que Jest detecta al menos un test
test("smoke", () => {
  expect(true).toBe(true);
});

describe("LoginForm", () => {
  test("botón deshabilitado al iniciar", () => {
    render(<LoginForm onLogin={jest.fn()} />);
    expect(screen.getByRole("button", { name: /iniciar sesión/i })).toBeDisabled();
  });

  test("se habilita solo cuando los 3 campos están completos", () => {
    render(<LoginForm onLogin={jest.fn()} />);
    const btn = screen.getByRole("button", { name: /iniciar sesión/i });

    fireEvent.change(screen.getByLabelText(/código de cliente/i), { target: { value: "123" } });
    fireEvent.change(screen.getByLabelText(/usuario/i), { target: { value: "juan" } });
    expect(btn).toBeDisabled();

    fireEvent.change(screen.getByLabelText(/contraseña/i), { target: { value: "abc123" } });
    expect(btn).toBeEnabled();
  });

  test('click llama a onLogin con los valores correctos', () => {
    const mockLogin = jest.fn();
    render(<LoginForm onLogin={mockLogin} />);

    fireEvent.change(screen.getByLabelText(/código de cliente/i), { target: { value: "999" } });
    fireEvent.change(screen.getByLabelText(/usuario/i), { target: { value: "maria" } });
    fireEvent.change(screen.getByLabelText(/contraseña/i), { target: { value: "123456" } });

    fireEvent.click(screen.getByRole("button", { name: /iniciar sesión/i }));

    expect(mockLogin).toHaveBeenCalledWith({
      codigoCliente: "999",
      usuario: "maria",
      password: "123456",
    });
  });
});


