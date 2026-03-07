import { describe, it, expect } from "vitest";
import {
  getADHDCharacter,
  getAllADHDCharacters,
  ADHD_CHARACTERS,
} from "./adhd-character-data";

describe("ADHD Character Data", () => {
  it("should have 5 ADHD character types", () => {
    const characters = getAllADHDCharacters();
    expect(characters).toHaveLength(5);
  });

  it("should return correct character for ADHD_1", () => {
    const character = getADHDCharacter("1");
    expect(character).toBeDefined();
    expect(character?.name).toBe("過集中クリエイター型");
    expect(character?.color).toBe("#FFD93D");
  });

  it("should return correct character for ADHD_2", () => {
    const character = getADHDCharacter("2");
    expect(character).toBeDefined();
    expect(character?.name).toBe("思考暴走型");
    expect(character?.color).toBe("#A8B5E8");
  });

  it("should return correct character for ADHD_3", () => {
    const character = getADHDCharacter("3");
    expect(character).toBeDefined();
    expect(character?.name).toBe("エネルギー乱高下型");
    expect(character?.color).toBe("#FF8C42");
  });

  it("should return correct character for ADHD_4", () => {
    const character = getADHDCharacter("4");
    expect(character).toBeDefined();
    expect(character?.name).toBe("実行機能欠損型");
    expect(character?.color).toBe("#8B7355");
  });

  it("should return correct character for ADHD_5", () => {
    const character = getADHDCharacter("5");
    expect(character).toBeDefined();
    expect(character?.name).toBe("対人ストレス型");
    expect(character?.color).toBe("#C7CEEA");
  });

  it("should return null for invalid ADHD type", () => {
    const character = getADHDCharacter("99");
    expect(character).toBeNull();
  });

  it("should have imageUrl for all characters", () => {
    const characters = getAllADHDCharacters();
    characters.forEach((character) => {
      expect(character.imageUrl).toBeDefined();
      expect(character.imageUrl).toMatch(/^https:\/\//);
    });
  });

  it("should have valid text colors for all characters", () => {
    const characters = getAllADHDCharacters();
    characters.forEach((character) => {
      expect(character.textColor).toMatch(/^#[0-9a-f]{6}$/i);
    });
  });

  it("should have descriptions for all characters", () => {
    const characters = getAllADHDCharacters();
    characters.forEach((character) => {
      expect(character.description).toBeDefined();
      expect(character.description.length).toBeGreaterThan(0);
    });
  });
});
