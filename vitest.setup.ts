import { afterEach, expect } from "vitest";
import { cleanup } from "@testing-library/react";
//import matchers from "@testing-library/jest-dom/matchers";
import * as matchers from "@testing-library/jest-dom/matchers";

// додаємо кастомні matchers до expect
expect.extend(matchers);

// очищаємо DOM після кожного тесту
afterEach(() => {
  cleanup();
});
