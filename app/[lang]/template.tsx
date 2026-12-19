import { ViewTransition } from "react";
import { Motion } from "@/components/motion/Motion";

/**
 * Le gabarit est recréé à chaque changement de page : l'ancienne page
 * s'efface vers le haut, la nouvelle monte en place (voir globals.css).
 * Le moteur d'animation est rendu ici, après la page : ses effets s'exécutent
 * une fois la page hydratée, sans toucher au HTML avant React.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <>
      <ViewTransition enter="page-in" exit="page-out" default="none">
        <div>{children}</div>
      </ViewTransition>
      <Motion />
    </>
  );
}
