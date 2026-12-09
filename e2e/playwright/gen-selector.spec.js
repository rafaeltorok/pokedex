// Playwright dependencies
import { test, describe, expect, beforeEach } from "@playwright/test";

// Helper functions
import assertSelectedGeneration from "./helpers/assertSelectedGeneration";

// Tests
describe("Generation selector", () => {
  beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("should display Kanto Pokémon by default", async ({ page }) => {
    const genSelector = page.getByRole("combobox", {
      name: /generation selector/i,
    });

    // Assert the selector is displaying the correct generation and location
    await expect(genSelector.locator("option:checked")).toHaveText(
      "Gen I - Kanto",
    );

    // Assert the starters from the respective generation are present
    await expect(page.getByRole("link", { name: /bulbasaur/i })).toBeVisible();
    await expect(page.getByRole("link", { name: /charmander/i })).toBeVisible();
    await expect(page.getByRole("link", { name: /squirtle/i })).toBeVisible();
  });

  test("Pokémon from other generations should not be displayed", async ({
    page,
  }) => {
    const genSelector = page.getByRole("combobox", {
      name: /generation selector/i,
    });

    // Assert the selector is displaying the correct generation and location
    await expect(genSelector.locator("option:checked")).toHaveText(
      "Gen I - Kanto",
    );

    // Assert the starters from other generations are not present
    await expect(
      page.getByRole("link", { name: /chikorita/i }),
    ).not.toBeVisible();
    await expect(
      page.getByRole("link", { name: /cyndaquil/i }),
    ).not.toBeVisible();
    await expect(
      page.getByRole("link", { name: /totodile/i }),
    ).not.toBeVisible();

    await expect(
      page.getByRole("link", { name: /treecko/i }),
    ).not.toBeVisible();
    await expect(
      page.getByRole("link", { name: /torchic/i }),
    ).not.toBeVisible();
    await expect(page.getByRole("link", { name: /mudkip/i })).not.toBeVisible();
  });

  test("selecting Johto should display the Generation II Pokémon", async ({
    page,
  }) => {
    await assertSelectedGeneration(page, "Gen II - Johto", ["chikorita", "cyndaquil", "totodile"]);
  });

  test("selecting Hoenn should display the Generation III Pokémon", async ({
    page,
  }) => {
    await assertSelectedGeneration(page, "Gen III - Hoenn", ["treecko", "torchic", "mudkip"]);
  });

  test("selecting Sinnoh should display the Generation IV Pokémon", async ({
    page,
  }) => {
    await assertSelectedGeneration(page, "Gen IV - Sinnoh", ["turtwig", "chimchar", "piplup"]);
  });

  test("selecting Unova should display the Generation V Pokémon", async ({
    page,
  }) => {
    await assertSelectedGeneration(page, "Gen V - Unova", ["snivy", "tepig", "oshawott"]);
  });

  test("selecting Kalos should display the Generation VI Pokémon", async ({
    page,
  }) => {
    await assertSelectedGeneration(page, "Gen VI - Kalos", ["chespin", "fennekin", "froakie"]);
  });

  test("selecting Alola should display the Generation VII Pokémon", async ({
    page,
  }) => {
    await assertSelectedGeneration(page, "Gen VII - Alola", ["rowlet", "litten", "popplio"]);
  });

  test("selecting Galar should display the Generation VIII Pokémon", async ({
    page,
  }) => {
    await assertSelectedGeneration(page, "Gen VIII - Galar", ["grookey", "scorbunny", "sobble"]);
  });

  test("selecting Paldea should display the Generation IX Pokémon", async ({
    page,
  }) => {
    await assertSelectedGeneration(page, "Gen IX - Paldea", ["sprigatito", "fuecoco", "quaxly"]);
  });

  test("choosing a generation and then selecting another should correctly update the list", async ({
    page,
  }) => {
    const genSelector = page.getByRole("combobox", {
      name: /generation selector/i,
    });

    // Select another generation apart from the default one
    await genSelector.selectOption("Gen III - Hoenn");

    // Assert the starters are being correctly displayed
    await expect(page.getByRole("link", { name: /treecko/i })).toBeVisible();
    await expect(page.getByRole("link", { name: /torchic/i })).toBeVisible();
    await expect(page.getByRole("link", { name: /mudkip/i })).toBeVisible();

    // Select the default generation again
    await genSelector.selectOption("Gen I - Kanto");

    // Assert the starters are being correctly displayed
    await expect(page.getByRole("link", { name: /bulbasaur/i })).toBeVisible();
    await expect(page.getByRole("link", { name: /charmander/i })).toBeVisible();
    await expect(page.getByRole("link", { name: /squirtle/i })).toBeVisible();
  });
});
