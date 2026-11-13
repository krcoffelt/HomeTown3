import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { SplitLines } from "@/components/motion/split-lines";

describe("SplitLines", () => {
  it("keeps a space between lines so search engines read whole words", () => {
    const { container } = render(
      <SplitLines as="h1" lines={["Kansas City", <span key="a">marketing agency</span>, "built for real leads."]} />
    );

    expect(container.querySelector("h1")?.textContent).toBe("Kansas City marketing agency built for real leads.");
  });
});
