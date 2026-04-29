import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import CharacterCounter from "./CharacterCounter";

describe("CharacterCounter", () => {
  it("renders a textarea associated with the provided label", () => {
    render(<CharacterCounter label="Bio" maxLength={100} />);
    const textarea = screen.getByLabelText("Bio");
    expect(textarea).toBeInTheDocument();
    expect(textarea.tagName).toBe("TEXTAREA");
  });

  it("starts with an empty value and a 0/max counter", () => {
    render(<CharacterCounter label="Bio" maxLength={100} />);
    expect(screen.getByLabelText("Bio")).toHaveValue("");
    expect(screen.getByTestId("counter")).toHaveTextContent("0/100");
  });

  it("renders the initialValue when provided", () => {
    render(
      <CharacterCounter label="Bio" maxLength={100} initialValue="hello" />
    );
    expect(screen.getByLabelText("Bio")).toHaveValue("hello");
    expect(screen.getByTestId("counter")).toHaveTextContent("5/100");
  });

  it("updates the counter as the user types", async () => {
    const user = userEvent.setup();
    render(<CharacterCounter label="Bio" maxLength={100} />);
    await user.type(screen.getByLabelText("Bio"), "abcd");
    expect(screen.getByTestId("counter")).toHaveTextContent("4/100");
  });

  it("announces counter updates politely to assistive tech", () => {
    render(<CharacterCounter label="Bio" maxLength={100} />);
    expect(screen.getByTestId("counter")).toHaveAttribute(
      "aria-live",
      "polite"
    );
  });

  it("applies the warning class when remaining is within 10% of the limit", async () => {
    const user = userEvent.setup();
    render(<CharacterCounter label="Bio" maxLength={10} />);
    await user.type(screen.getByLabelText("Bio"), "123456789");
    const counter = screen.getByTestId("counter");
    expect(counter).toHaveTextContent("9/10");
    expect(counter).toHaveClass("counter--warning");
    expect(counter).not.toHaveClass("counter--error");
  });

  it("does not apply the warning class while the user is well under the limit", async () => {
    const user = userEvent.setup();
    render(<CharacterCounter label="Bio" maxLength={100} />);
    await user.type(screen.getByLabelText("Bio"), "hi");
    const counter = screen.getByTestId("counter");
    expect(counter).not.toHaveClass("counter--warning");
    expect(counter).not.toHaveClass("counter--error");
  });

  it("applies the error class when the value exceeds maxLength", async () => {
    const user = userEvent.setup();
    render(<CharacterCounter label="Bio" maxLength={5} />);
    await user.type(screen.getByLabelText("Bio"), "abcdefg");
    const counter = screen.getByTestId("counter");
    expect(counter).toHaveTextContent("7/5");
    expect(counter).toHaveClass("counter--error");
    expect(counter).not.toHaveClass("counter--warning");
  });

  it("allows typing past maxLength (no native maxLength attribute)", () => {
    render(<CharacterCounter label="Bio" maxLength={5} />);
    const textarea = screen.getByLabelText("Bio") as HTMLTextAreaElement;
    expect(textarea).not.toHaveAttribute("maxLength");
  });

  it("disables the Submit button when empty and when over the limit", async () => {
    const user = userEvent.setup();
    render(<CharacterCounter label="Bio" maxLength={3} />);
    const submit = screen.getByRole("button", { name: /submit/i });
    expect(submit).toBeDisabled();
    await user.type(screen.getByLabelText("Bio"), "ok");
    expect(submit).toBeEnabled();
    await user.type(screen.getByLabelText("Bio"), "!!!");
    expect(submit).toBeDisabled();
  });

  it("disables the Clear button when the value is empty", () => {
    render(<CharacterCounter label="Bio" maxLength={10} />);
    expect(screen.getByRole("button", { name: /clear/i })).toBeDisabled();
  });

  it("clears the value and calls onClear when Clear is pressed", async () => {
    const onClear = vi.fn();
    const user = userEvent.setup();
    render(
      <CharacterCounter
        label="Bio"
        maxLength={10}
        initialValue="hello"
        onClear={onClear}
      />
    );
    const textarea = screen.getByLabelText("Bio");
    expect(textarea).toHaveValue("hello");
    await user.click(screen.getByRole("button", { name: /clear/i }));
    expect(textarea).toHaveValue("");
    expect(screen.getByTestId("counter")).toHaveTextContent("0/10");
    expect(onClear).toHaveBeenCalledTimes(1);
  });
});
