import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import { fireEvent, render, screen } from "@testing-library/react";
import { SupportSlider } from "./SupportSlider";
import type {
  SupportSliderProps,
  SupportSliderTone,
} from "./SupportSlider.types";

const LABEL = "Partia A";

const Logo = () => <span data-testid="logo">A</span>;

const renderSlider = (props: Partial<SupportSliderProps> = {}) => {
  const onChange = vi.fn();
  const baseProps: SupportSliderProps = {
    label: LABEL,
    value: 31,
    onChange,
    ...props,
  };
  const view = render(
    <I18nProvider i18n={i18n}>
      <SupportSlider {...baseProps} />
    </I18nProvider>,
  );

  return {
    onChange,
    ...view,
    rerenderWith: (next: Partial<SupportSliderProps>) =>
      view.rerender(
        <I18nProvider i18n={i18n}>
          <SupportSlider {...baseProps} {...next} />
        </I18nProvider>,
      ),
  };
};

const getSlider = () => screen.getByRole("slider");

describe("<SupportSlider />", () => {
  describe("given a label, a logo and a value", () => {
    it("renders the logo, the label and the formatted value", () => {
      renderSlider({ logo: <Logo /> });

      expect(screen.getByTestId("logo")).toBeInTheDocument();
      expect(screen.getByText(LABEL)).toBeInTheDocument();
      expect(screen.getByText("31%")).toBeInTheDocument();
    });

    it("names the slider with the label", () => {
      renderSlider();

      expect(screen.getByRole("slider", { name: LABEL })).toBeInTheDocument();
    });

    it("exposes min, max and the value as text in words", () => {
      renderSlider();

      expect(getSlider()).toHaveAttribute("min", "0");
      expect(getSlider()).toHaveAttribute("max", "100");
      expect(getSlider()).toHaveAttribute("step", "0.1");
      expect(getSlider()).toHaveValue("31");
      expect(getSlider()).toHaveAttribute("aria-valuetext", "31 procent");
    });

    it("hides the logo from assistive technology", () => {
      renderSlider({ logo: <Logo /> });

      expect(screen.getByTestId("logo").parentElement).toHaveAttribute(
        "aria-hidden",
        "true",
      );
    });

    it("draws the handle and the fill at the value", () => {
      renderSlider();

      expect(screen.getByTestId("support-slider-handle")).toHaveStyle({
        left: "calc((100% - 20px) * 0.31)",
      });
      expect(screen.getByTestId("support-slider-fill")).toHaveStyle({
        width: "calc((100% - 20px) * 0.31 + 10px)",
      });
    });
  });

  describe("given a tone", () => {
    it.each([
      ["teal", "bg-gi-primary", "border-gi-primary"],
      ["azure", "bg-gi-blue", "border-gi-blue"],
      ["sky", "bg-sky-500", "border-sky-500"],
      ["grey", "bg-gi-gray", "border-gi-gray"],
      ["orange", "bg-gi-orange", "border-gi-orange"],
      ["red", "bg-gi-red", "border-gi-red"],
    ] as [
      SupportSliderTone,
      string,
      string,
    ][])("renders the %s tone", (tone, fillClass, handleClass) => {
      renderSlider({ tone });

      expect(screen.getByTestId("support-slider-fill")).toHaveClass(fillClass);
      expect(screen.getByTestId("support-slider-handle")).toHaveClass(
        handleClass,
      );
    });

    it("uses the teal tone by default", () => {
      renderSlider();

      expect(screen.getByTestId("support-slider-fill")).toHaveClass(
        "bg-gi-primary",
      );
    });
  });

  describe("given no logo", () => {
    it("renders the label without a logo", () => {
      renderSlider();

      expect(screen.queryByTestId("logo")).not.toBeInTheDocument();
      expect(screen.getByText(LABEL)).toBeInTheDocument();
    });
  });

  describe("given a key press", () => {
    it.each([
      ["ArrowRight", 31.1],
      ["ArrowUp", 31.1],
      ["ArrowLeft", 30.9],
      ["ArrowDown", 30.9],
    ])("%s moves the value by one step", (key, expected) => {
      const { onChange } = renderSlider();

      fireEvent.keyDown(getSlider(), { key });

      expect(onChange).toHaveBeenCalledWith(expected);
    });

    it.each([
      ["PageUp", 41],
      ["PageDown", 21],
    ])("%s moves the value by a larger step", (key, expected) => {
      const { onChange } = renderSlider();

      fireEvent.keyDown(getSlider(), { key });

      expect(onChange).toHaveBeenCalledWith(expected);
    });

    it("moves to min on Home and to max on End", () => {
      const { onChange } = renderSlider();

      fireEvent.keyDown(getSlider(), { key: "Home" });
      fireEvent.keyDown(getSlider(), { key: "End" });

      expect(onChange).toHaveBeenNthCalledWith(1, 0);
      expect(onChange).toHaveBeenNthCalledWith(2, 100);
    });

    it("follows a custom step", () => {
      const { onChange } = renderSlider({ step: 5 });

      fireEvent.keyDown(getSlider(), { key: "ArrowRight" });

      expect(onChange).toHaveBeenCalledWith(35);
    });

    it("does not call onChange when the value is already at the edge", () => {
      const { onChange } = renderSlider({ value: 100 });

      fireEvent.keyDown(getSlider(), { key: "ArrowRight" });
      fireEvent.keyDown(getSlider(), { key: "End" });

      expect(onChange).not.toHaveBeenCalled();
    });

    it("ignores other keys", () => {
      const { onChange } = renderSlider();

      fireEvent.keyDown(getSlider(), { key: "a" });

      expect(onChange).not.toHaveBeenCalled();
    });
  });

  describe("given a pointer change", () => {
    it("calls onChange with the value snapped to the step", () => {
      const { onChange } = renderSlider();

      fireEvent.change(getSlider(), { target: { value: "31.04" } });

      expect(onChange).toHaveBeenCalledWith(31);
    });

    it("keeps the value within the scale", () => {
      const { onChange } = renderSlider();

      fireEvent.change(getSlider(), { target: { value: "150" } });

      expect(onChange).toHaveBeenCalledWith(100);
    });

    it("snaps to a custom step", () => {
      const { onChange } = renderSlider({ step: 5 });

      fireEvent.change(getSlider(), { target: { value: "42" } });

      expect(onChange).toHaveBeenCalledWith(40);
    });
  });

  describe("given a new value prop", () => {
    it("moves the handle and the shown value", () => {
      const { rerenderWith } = renderSlider();

      rerenderWith({ value: 50 });

      expect(screen.getByText("50%")).toBeInTheDocument();
      expect(getSlider()).toHaveValue("50");
      expect(screen.getByTestId("support-slider-handle")).toHaveStyle({
        left: "calc((100% - 20px) * 0.5)",
      });
    });
  });

  describe("given a decimal value", () => {
    it("shows it with a comma and at most one decimal", () => {
      renderSlider({ value: 4.9 });

      expect(screen.getByText("4,9%")).toBeInTheDocument();
      expect(getSlider()).toHaveAttribute("aria-valuetext", "4,9 procent");
    });

    it("rounds a longer decimal to one place", () => {
      renderSlider({ value: 4.94 });

      expect(screen.getByText("4,9%")).toBeInTheDocument();
    });
  });

  describe("given a value outside the scale", () => {
    it("clamps the drawing and shows the given value", () => {
      renderSlider({ value: 140 });

      expect(screen.getByText("140%")).toBeInTheDocument();
      expect(screen.getByTestId("support-slider-handle")).toHaveStyle({
        left: "calc((100% - 20px) * 1)",
      });
      expect(getSlider()).toHaveValue("100");
    });

    it("clamps a value below min the same way", () => {
      renderSlider({ value: -5 });

      expect(screen.getByText("-5%")).toBeInTheDocument();
      expect(screen.getByTestId("support-slider-handle")).toHaveStyle({
        left: "calc((100% - 20px) * 0)",
      });
    });
  });

  describe("given a null value", () => {
    it('shows "brak danych", no handle and an inoperable slider', () => {
      renderSlider({ value: null });

      expect(screen.getByText("brak danych")).toBeInTheDocument();
      expect(screen.queryByText("0%")).not.toBeInTheDocument();
      expect(
        screen.queryByTestId("support-slider-handle"),
      ).not.toBeInTheDocument();
      expect(getSlider()).toBeDisabled();
    });

    it("treats a value that is not finite as no data", () => {
      renderSlider({ value: Number.NaN });

      expect(screen.getByText("brak danych")).toBeInTheDocument();
      expect(
        screen.queryByTestId("support-slider-handle"),
      ).not.toBeInTheDocument();
    });
  });

  describe("given an invalid scale or step", () => {
    it("falls back to 0-100 and warns when max is not above min", () => {
      const warn = vi.spyOn(console, "warn").mockImplementation(() => {});

      renderSlider({ min: 20, max: 10 });

      expect(getSlider()).toHaveAttribute("min", "0");
      expect(getSlider()).toHaveAttribute("max", "100");
      expect(warn).toHaveBeenCalled();
      warn.mockRestore();
    });

    it("uses the default step and warns when step is not above 0", () => {
      const warn = vi.spyOn(console, "warn").mockImplementation(() => {});

      renderSlider({ step: 0 });

      expect(getSlider()).toHaveAttribute("step", "0.1");
      expect(warn).toHaveBeenCalled();
      warn.mockRestore();
    });
  });

  describe("given no label", () => {
    it("renders nothing and warns", () => {
      const warn = vi.spyOn(console, "warn").mockImplementation(() => {});

      const { container } = renderSlider({ label: "  " });

      expect(container).toBeEmptyDOMElement();
      expect(warn).toHaveBeenCalled();
      warn.mockRestore();
    });
  });

  describe("given a long label", () => {
    const longLabel = "Bardzo długa nazwa komitetu wyborczego "
      .repeat(5)
      .trim();

    it("keeps the full label in the DOM and the value visible", () => {
      renderSlider({ label: longLabel });

      expect(screen.getByText(longLabel)).toHaveClass("wrap-break-word");
      expect(screen.getByText("31%")).toHaveClass("shrink-0");
    });
  });

  describe("given several sliders", () => {
    it("names each slider by its own label", () => {
      render(
        <I18nProvider i18n={i18n}>
          <SupportSlider label="Partia A" value={31} onChange={() => {}} />
          <SupportSlider label="Partia B" value={20} onChange={() => {}} />
        </I18nProvider>,
      );

      expect(screen.getByRole("slider", { name: "Partia A" })).toHaveValue(
        "31",
      );
      expect(screen.getByRole("slider", { name: "Partia B" })).toHaveValue(
        "20",
      );
    });
  });
});
