import { render, screen } from "@testing-library/react";
import { PageTitle } from "./PageTitle";

describe("<PageTitle />", () => {
  describe("given a title", () => {
    it("renders it as the level 1 heading", () => {
      render(<PageTitle title="Posłowie" />);

      expect(
        screen.getByRole("heading", { level: 1, name: "Posłowie" }),
      ).toBeInTheDocument();
    });
  });
});
