import { render, screen } from "@testing-library/react";
import { SectionHeader } from "./SectionHeader";

describe("<SectionHeader />", () => {
  describe("given a title", () => {
    it("renders it as the level 1 heading", () => {
      render(<SectionHeader title="Posłowie" />);

      expect(
        screen.getByRole("heading", { level: 1, name: "Posłowie" }),
      ).toBeInTheDocument();
    });
  });
});
