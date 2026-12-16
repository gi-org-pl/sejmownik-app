import { render, screen } from "@testing-library/react";
import { VOTES } from "@/constants/votes";
import type { Vote } from "@/types/votes";
import { VoteIcon } from "./VoteIcon";
import {
  VOTE_ICON_CIRCLE_TEST_ID,
  VOTE_ICON_TEST_ID,
} from "./VoteIcon.constants";
import type { VoteIconSize } from "./VoteIcon.types";

describe("<VoteIcon />", () => {
  describe.each<[Vote, string, string]>([
    ["yes", "vote-icon-check", "fill-gi-green"],
    ["no", "vote-icon-cross", "fill-gi-red"],
    ["abstain", "vote-icon-wave", "fill-gi-navy"],
    ["absent", "vote-icon-minus", "fill-white"],
  ])("given vote %s", (vote, glyphTestId, circleClassName) => {
    it("renders the matching icon", () => {
      render(<VoteIcon vote={vote} />);

      expect(screen.getByTestId(glyphTestId)).toBeInTheDocument();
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

      expect(
        screen.getByTestId(VOTE_ICON_TEST_ID).querySelector("path"),
      ).toBeInTheDocument();
    });
  });

  describe.each<[VoteIconSize, string]>([
    [16, "size-4"],
    [24, "size-6"],
    [32, "size-8"],
  ])("given size %d", (size, sizeClassName) => {
    it("renders that size", () => {
      render(<VoteIcon vote="yes" size={size} />);

      expect(screen.getByTestId(VOTE_ICON_TEST_ID)).toHaveClass(sizeClassName);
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
        "fill-transparent",
        "stroke-gi-gray",
      );
      expect(
        screen.getByTestId(VOTE_ICON_TEST_ID).querySelector("path"),
      ).toBeNull();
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
