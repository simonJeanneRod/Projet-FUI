import System from "./System.js";
import Requete from "./requete.js";
import Grid from "./grid.js";
import ElementGraphiques from "./elementgraphiques.js";
import Text from "./texte.js";
import Requetevoix from "./requetevoix.js"

window.onload = () => {

    const canvas = document.createElement("canvas");
    canvas.width = window.innerWidth * 0.7;
    canvas.height = canvas.width / 4 * 3;
    canvas.style.display = "block";

    document.body.style.overflow = "hidden";
    document.body.style.display = "grid";
    document.body.style.height = "100vh";
    document.body.style.placeItems = "center";

    document.body.appendChild(canvas);

    const ctx = canvas.getContext("2d");

    window.addEventListener("resize", () => {
        canvas.width = window.innerWidth * 0.7;
        canvas.height = canvas.width / 4 * 3;
    });

    const system = new System(ctx, canvas);
    const grid = new Grid(ctx, canvas);
    const requetevoix = new Requetevoix(system);
    const elementGraphiques = new ElementGraphiques(system, canvas, ctx);
    const text = new Text(system, canvas, ctx);
    const requete = new Requete(system, elementGraphiques, text);
    function boucle() {

        requetevoix.reconnaitvoix(); // méthode qui reconnait la voix
        ctx.clearRect(0, 0, canvas.width, canvas.height); // effacer
        system.draw();   // méthode qui dessine  la photo
        grid.Grid();         // méthode qui trace les lignes
        elementGraphiques.drawTrainee(); // méthode qui trace les copies qui s'effacent
        elementGraphiques.drawRect();   // méthode qui trace le rectangle
        elementGraphiques.drawCible(); // méthode qui trace la cible
        text.drawText(); // méthode qui trace le texte
        requestAnimationFrame(boucle);
    }

    boucle();  // premier appel pour démarrer
};