import { render, screen } from "@testing-library/react";
import { VOTES } from "@/constants/votes";
import type { Vote } from "@/types/votes";
import { VoteIcon } from "./VoteIcon";
import {
  VOTE_ICON_BY_VOTE,
  VOTE_ICON_CIRCLE_TEST_ID,
  VOTE_ICON_TEST_ID,
} from "./VoteIcon.constants";
import type { VoteIconSize } from "./VoteIcon.types";

const GLYPH_TEST_IDS = VOTES.flatMap(
  (vote) => VOTE_ICON_BY_VOTE[vote].glyph?.testId ?? [],
);

describe("<VoteIcon />", () => {
  describe.each<[Vote, string, string, string]>([
    ["yes", "vote-icon-check", "vote-check", "bg-gi-green"],
    ["no", "vote-icon-cross", "vote-cross", "bg-gi-red"],
    ["abstain", "vote-icon-wave", "vote-abstain", "bg-gi-navy"],
    ["absent", "vote-icon-minus", "vote-absent", "bg-white"],
  ])("given vote %s", (vote, glyphTestId, vectorName, circleClassName) => {
    it("renders the matching icon", () => {
      render(<VoteIcon vote={vote} />);

      expect(screen.getByTestId(glyphTestId)).toHaveStyle({
        maskImage: expect.stringContaining(vectorName),
      });
    });

    it("fills the circle with the vote colour", () => {
      render(<VoteIcon vote={vote} />);

      expect(screen.getByTestId(VOTE_ICON_CIRCLE_TEST_ID)).toHaveClass(
        circleClassName,
      );
    });
  });

  describe("given every known vote", () => {
    it.each(VOTES)("draws a glyph for %s", (vote) => {
      render(<VoteIcon vote={vote} />);

      const renderedGlyphs = GLYPH_TEST_IDS.filter((testId) =>
        screen.queryByTestId(testId),
      );

      expect(renderedGlyphs).toHaveLength(1);
    });
  });

  describe.each<[VoteIconSize, string, string]>([
    [16, "size-4", "mask-size-[8px_7px]"],
    [24, "size-6", "mask-size-[12px_10px]"],
    [32, "size-8", "mask-size-[16px_13px]"],
  ])("given size %d", (size, sizeClassName, glyphMaskClassName) => {
    it("renders that size", () => {
      render(<VoteIcon vote="yes" size={size} />);

      expect(screen.getByTestId(VOTE_ICON_TEST_ID)).toHaveClass(sizeClassName);
    });

    it("scales the glyph to that size", () => {
      render(<VoteIcon vote="yes" size={size} />);

      expect(screen.getByTestId("vote-icon-check")).toHaveClass(
        glyphMaskClassName,
      );
    });
  });

  describe("given no size", () => {
    it("renders the 24 px size", () => {
      render(<VoteIcon vote="yes" />);

      expect(screen.getByTestId(VOTE_ICON_TEST_ID)).toHaveClass("size-6");
    });
  });

  describe("given null vote", () => {
    it("renders the empty circle", () => {
      render(<VoteIcon vote={null} />);

      expect(screen.getByTestId(VOTE_ICON_CIRCLE_TEST_ID)).toHaveClass(
        "border",
        "border-gi-gray",
        "bg-transparent",
      );
      for (const testId of GLYPH_TEST_IDS) {
        expect(screen.queryByTestId(testId)).not.toBeInTheDocument();
      }
    });
  });

  describe("given a label", () => {
    it("is an image with that name", () => {
      render(<VoteIcon vote="no" label="Przeciw" />);

      const icon = screen.getByRole("img", { name: "Przeciw" });

      expect(icon).not.toHaveAttribute("aria-hidden");
    });
  });

  describe("given no label", () => {
    it("is hidden from assistive tech", () => {
      render(<VoteIcon vote="no" />);

      expect(screen.getByTestId(VOTE_ICON_TEST_ID)).toHaveAttribute(
        "aria-hidden",
        "true",
      );
      expect(screen.queryByRole("img")).not.toBeInTheDocument();
    });
  });

  describe("given an empty label", () => {
    it("is hidden from assistive tech instead of an unnamed image", () => {
      render(<VoteIcon vote="no" label="" />);

      expect(screen.getByTestId(VOTE_ICON_TEST_ID)).toHaveAttribute(
        "aria-hidden",
        "true",
      );
      expect(screen.queryByRole("img")).not.toBeInTheDocument();
    });
  });
});
