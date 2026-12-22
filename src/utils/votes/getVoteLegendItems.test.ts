import { formatGroupedNumber } from "@/utils/number/formatGroupedNumber";
import { getVoteLegendItems } from "./getVoteLegendItems";

describe("getVoteLegendItems", () => {
  describe("given counts", () => {
    it("returns yes, no, abstain and absent in order with grouped counts", () => {
      expect(
        getVoteLegendItems({ yes: 1241, no: 188, abstain: 12, absent: 19 }),
      ).toEqual([
        {
          id: "yes",
          count: formatGroupedNumber(1241),
          label: "za",
          tone: "positive",
        },
        { id: "no", count: "188", label: "przeciw", tone: "negative" },
        {
          id: "abstain",
          count: "12",
          label: "wstrzymało się",
          tone: "caution",
        },
        {
          id: "absent",
          count: "19",
          label: "nie głosowało",
          tone: "neutral",
        },
      ]);
    });
  });

  describe("given 1 abstain and 1 absent", () => {
    it("uses the singular labels", () => {
      const [, , abstain, absent] = getVoteLegendItems({
        yes: 0,
        no: 0,
        abstain: 1,
        absent: 1,
      });

      expect(abstain.label).toBe("wstrzymał się");
      expect(absent.label).toBe("nie głosował");
    });
  });
});
