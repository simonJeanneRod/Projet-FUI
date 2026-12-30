export default class ElementGraphiques {
    constructor(system, canvas, ctx) {

        this.system = system
        this.canvas = canvas
        this.ctx = ctx

        // ---------- RÉGLAGES À MODIFIER À LA MAIN ----------

        // durées de la séquence, en millisecondes (utilisées aussi par requete.js)
        this.durees = {
            curseurCentre: 2000,   // le curseur attend au centre
            curseurTrajet: 2000,   // le curseur va vers la cible (les chiffres défilent)
            curseurCible: 2000,    // le curseur attend sur la cible
            rectTrajet: 2000,      // le rectangle se resserre
            rectFixe: 1000,        // le rectangle attend
            rectClignote: 1000,    // le rectangle clignote
            chiffresDezoom: 2000,  // dézoom : les chiffres défilent avant que l'image recule
            texteFin: 200          // le texte reste encore un peu après le dernier à-coup du zoom
        }

        this.iteration = 10             // nombre d'à-coups du curseur et du rectangle

        this.nombreCopies = 2           // copies visibles derrière la forme
        this.opaciteCopie = 0.7         // opacité d'une copie quand elle apparaît (0 à 1)

        this.nombreClignotements = 5
        this.couleur = "white"
        this.couleurClignote = "yellow"

        // ---------- VALEURS QUI CHANGENT TOUTES SEULES ----------

        this.visiblerect = false
        this.visiblecible = false

        this.posX = 0
        this.posY = 0

        this.rectWidth = 0
        this.rectHeight = 0
        this.couleurRect = this.couleur

        this.trainee = []               // la liste des copies

    }


    cacherrect() {
        this.visiblerect = false
    }

    cachercurseur() {
        this.visiblecible = false
    }


    // ---------- CURSEUR ----------

    // le curseur apparaît, fixe, au centre
    montrercurseur() {
        // SON : le curseur apparaît

        this.posX = this.canvas.width / 2;
        this.posY = this.canvas.height / 2;
        this.visiblecible = true
    }

    // le curseur va du centre vers la cible, par à-coups
    deplacercurseur() {
        // SON : le curseur commence à bouger

        const xstart = this.canvas.width / 2
        const ystart = this.canvas.height / 2;

        // clamp : la croix ne sort jamais de l'écran
        const scale = this.system.getScale();
        const left = this.system.clamp(this.canvas.width / 2 + (this.system.target.pointx - this.system.x) * scale * this.system.zoom, 0, this.canvas.width);
        const top = this.system.clamp(this.canvas.height / 2 + (this.system.target.pointy - this.system.y) * scale * this.system.zoom, 0, this.canvas.height);

        const delay = this.durees.curseurTrajet / this.iteration

        for (let i = 1; i < this.iteration + 1; i++) {
            const t = (i / this.iteration)

            setTimeout(() => {
                // SON : un à-coup du curseur

                this.ajouterCopie("curseur", delay)   // on garde l'ancienne position
                this.posX = xstart + (left - xstart) * t
                this.posY = ystart + (top - ystart) * t
            }, i * delay);

        }

    }


    // ---------- RECTANGLE ----------

    // le rectangle part des bords de l'écran et se resserre sur la future vue
    montrerrect() {
        // SON : le rectangle apparaît

        const rectWidthstart = this.canvas.width;
        const rectHeightstart = this.canvas.height;

        // le cadre exact de ce qu'on verra après le zoom
        const rectWidthend = this.canvas.width * this.system.zoom / this.system.target.zoom;
        const rectHeightend = this.canvas.height * this.system.zoom / this.system.target.zoom;

        const xstart = 0;
        const ystart = 0;

        this.rectWidth = rectWidthstart;
        this.rectHeight = rectHeightstart;
        this.posX = xstart;
        this.posY = ystart;
        this.couleurRect = this.couleur
        this.visiblerect = true

        const scale = this.system.getScale();
        const left = this.canvas.width / 2 + (this.system.target.x - this.system.x) * scale * this.system.zoom - rectWidthend / 2;
        const top = this.canvas.height / 2 + (this.system.target.y - this.system.y) * scale * this.system.zoom - rectHeightend / 2;

        const delay = this.durees.rectTrajet / this.iteration

        for (let i = 1; i < this.iteration + 1; i++) {
            const t = (i / this.iteration)

            setTimeout(() => {
                // SON : un à-coup du rectangle

                this.ajouterCopie("rectangle", delay)   // on garde l'ancienne position

                this.rectWidth = rectWidthstart + (rectWidthend - rectWidthstart) * t
                this.rectHeight = rectHeightstart + (rectHeightend - rectHeightstart) * t

                this.posX = xstart + (left - xstart) * t
                this.posY = ystart + (top - ystart) * t

            }, i * delay);
        }

    }

    // jaune, blanc, jaune, blanc...
    clignoterrect() {
        // SON : le clignotement commence

        const changements = this.nombreClignotements * 2   // un clignotement = jaune puis blanc
        const delay = this.durees.rectClignote / changements

        for (let i = 0; i < changements; i++) {

            setTimeout(() => {

                if (i % 2 === 0) {
                    // SON : un clignotement
                    this.couleurRect = this.couleurClignote
                } else {
                    this.couleurRect = this.couleur
                }

            }, i * delay);
        }
    }


    // ---------- TRAÎNÉE ----------

    // range la position actuelle dans la liste, juste avant un à-coup
    ajouterCopie(forme, delay) {
        this.trainee.push({
            forme: forme,
            x: this.posX,
            y: this.posY,
            largeur: this.rectWidth,
            hauteur: this.rectHeight,
            naissance: performance.now(),        // l'heure de création
            duree: this.nombreCopies * delay     // le temps avant de disparaître
        })
    }

    // à chaque image : plus une copie est vieille, plus elle est transparente
    drawTrainee() {
        const maintenant = performance.now()

        // on enlève de la liste les copies arrivées à 0
        this.trainee = this.trainee.filter((copie) => maintenant - copie.naissance < copie.duree)

        for (const copie of this.trainee) {
            const age = (maintenant - copie.naissance) / copie.duree   // 0 = neuve, 1 = finie
            const opacite = this.opaciteCopie * (1 - age)

            if (copie.forme === "curseur") {
                this.tracerCible(copie.x, copie.y, opacite)
            } else {
                this.tracerRect(copie.x, copie.y, copie.largeur, copie.hauteur, this.couleur, opacite)
            }
        }
    }


    // ---------- DESSIN (appelé à chaque image) ----------

    drawRect() {
        if (this.visiblerect === true) {
            this.tracerRect(this.posX, this.posY, this.rectWidth, this.rectHeight, this.couleurRect, 1)
        }
    }

    drawCible() {
        if (this.visiblecible === true) {
            this.tracerCible(this.posX, this.posY, 1)
        }
    }

    tracerRect(x, y, largeur, hauteur, couleur, opacite) {
        this.ctx.save()      // save / restore : l'ombre et l'opacité ne touchent pas le reste
        this.reglerTrait(couleur, opacite)
        this.ctx.strokeRect(x, y, largeur, hauteur);
        this.ctx.restore()
    }

    tracerCible(x, y, opacite) {
        this.ctx.save()
        this.reglerTrait(this.couleur, opacite)

        // 1. trait du haut
        this.ctx.beginPath();
        this.ctx.moveTo(x, 0);
        this.ctx.lineTo(x, y - this.canvas.height / 40);
        this.ctx.stroke();

        // 2. trait du bas
        this.ctx.beginPath();
        this.ctx.moveTo(x, this.canvas.height);
        this.ctx.lineTo(x, y + this.canvas.height / 40);
        this.ctx.stroke();

        // 3. trait de gauche
        this.ctx.beginPath();
        this.ctx.moveTo(0, y);
        this.ctx.lineTo(x - this.canvas.height / 40, y);
        this.ctx.stroke();

        // 4. trait de droite
        this.ctx.beginPath();
        this.ctx.moveTo(this.canvas.width, y);
        this.ctx.lineTo(x + this.canvas.height / 40, y);
        this.ctx.stroke();

        this.ctx.restore()
    }

    reglerTrait(couleur, opacite) {
        this.ctx.globalAlpha = opacite
        this.ctx.strokeStyle = couleur
        this.ctx.lineWidth = 4;
        this.ctx.shadowColor = couleur
        this.ctx.shadowBlur = 9;
    }

}