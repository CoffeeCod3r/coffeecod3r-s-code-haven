import { createElement } from "react";
import { createRoot } from "react-dom/client";
import CoffeeSceneCanvas from "../components/CoffeeSceneCanvas";

// Montuje animację 3D w pustym kontenerze (bez hydracji React na starcie strony).
export function mountScene(el: HTMLElement) {
  createRoot(el).render(createElement(CoffeeSceneCanvas));
}
