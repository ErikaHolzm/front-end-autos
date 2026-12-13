import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/**
 * Maneja el scroll al navegar:
 * - Link a "/#flota" (desde cualquier página): va al inicio y baja hasta la sección.
 * - Cambio de página sin "#": empieza desde arriba (antes se abría a mitad de camino).
 *
 * Problema que resuelve: al llegar al inicio, la app baja hasta la sección, pero mientras
 * tanto cargan los autos de la flota (más arriba) y la empujan hacia abajo, así que el scroll
 * frenaba a mitad de camino. Por eso, durante unos segundos, se revisa varias veces por segundo
 * si la sección quedó en su lugar y, si se corrió, se la vuelve a acomodar.
 * Si la persona hace scroll por su cuenta, se deja de hacerlo para no pelearle el control.
 */
const ESPERA_MAXIMA_MS = 3000;
const CADA_MS = 150;

export default function ScrollManager() {
  const { pathname, hash, key } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
      return;
    }

    const id = hash.slice(1);
    let ultimaPosicion = null;

    const revisar = () => {
      const seccion = document.getElementById(id);
      if (!seccion) return; // la página todavía se está armando

      const margen = parseFloat(getComputedStyle(seccion).scrollMarginTop) || 0;
      const desfase = seccion.getBoundingClientRect().top - margen;
      const primeraVez = ultimaPosicion === null;
      const quieto = ultimaPosicion === window.scrollY; // no hay un scroll en curso
      const llegoAlFinal = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      ultimaPosicion = window.scrollY;

      const yaEstaEnSuLugar = Math.abs(desfase) <= 2 || (desfase > 0 && llegoAlFinal);
      if (yaEstaEnSuLugar) return;
      if (primeraVez || quieto) seccion.scrollIntoView({ behavior: "smooth", block: "start" });
    };

    const terminar = () => {
      clearInterval(intervalo);
      clearTimeout(limite);
      window.removeEventListener("wheel", terminar);
      window.removeEventListener("touchmove", terminar);
      window.removeEventListener("keydown", terminar);
    };

    const intervalo = setInterval(revisar, CADA_MS);
    const limite = setTimeout(terminar, ESPERA_MAXIMA_MS);
    window.addEventListener("wheel", terminar, { passive: true });
    window.addEventListener("touchmove", terminar, { passive: true });
    window.addEventListener("keydown", terminar);
    revisar();

    return terminar;
    // "key" cambia en cada clic, así volver a tocar el mismo link también baja a la sección
  }, [pathname, hash, key]);

  return null;
}
