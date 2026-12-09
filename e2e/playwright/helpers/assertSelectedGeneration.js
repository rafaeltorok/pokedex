import { expect } from "@playwright/test";

export default async function assertSelectedGeneration(page, name, pokemon) {
  // Open the select element to display the available Pokédex generations
  const genSelector = page.getByRole("combobox", {
    name: /generation selector/i,
  });

  // Wait for the selector to be rendered within the page
  await expect(genSelector).toBeVisible();

  // Select the correct region from the select menu
  await genSelector.selectOption(name);

  // Assert the starters are being correctly displayed
  for (const p of pokemon) {
    await expect(page.getByRole("link", { name: new RegExp(p, "i") })).toBeVisible();
  }
}
