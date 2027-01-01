import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it, vi } from "vitest";

import { Button } from "@/components/ui/button";

// Tests whether button works when clicked
it("calls onClick when the user clicks it", async () => {
  const user = userEvent.setup();
  const onClick = vi.fn();
  render(<Button onClick={onClick}>Save</Button>);

  await user.click(screen.getByRole("button", { name: "Save" }));

  expect(onClick).toHaveBeenCalledTimes(1);
});
