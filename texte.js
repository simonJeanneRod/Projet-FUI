export default class Texte {
    constructor(system, canvas, ctx) {

        this.system = system
        this.canvas = canvas
        this.ctx = ctx

        // ---------- RÉGLAGES À MODIFIER À LA MAIN ----------

        this.iteration = 40        // nombre de changements pendant le défilement

        // tout est en proportion du canvas : 0.10 = 10 %
        this.taille = 0.066        // taille du texte (par rapport à la largeur)
        this.etirement = 1.2       // 1 = lettres normales, 1.2 = 20 % plus hautes
        this.positionZM = 0.10     // début de "ZM 0000" (0 = bord gauche, 1 = bord droit)
        this.positionNS = 0.405    // début de "NS 0000"
        this.positionEW = 0.71     // début de "EW 0000"
        this.distanceBas = 0.12    // distance avec le bas (par rapport à la hauteur)

        // ---------- VALEURS QUI CHANGENT TOUTES SEULES ----------

        this.nombrex = 0
        this.nombrey = 0
        this.nombrezoom = 0

        this.visible = true        // true = visible avant le premier ordre, false = caché

        // au départ on regarde le centre de la photo : il faut attendre qu'elle soit chargée
        this.system.image.addEventListener("load", () => {
            this.nombrex = this.system.image.naturalWidth / 2
            this.nombrey = this.system.image.naturalHeight / 2
        })

        // la police se charge une seule fois
        const fonte = new FontFace("FUIBR", "url(./bladerunner_fui-Regular.woff2)");
        fonte.load().then((f) => document.fonts.add(f));

    }

    montrertexte() {
        this.visible = true
    }

    cachertexte() {
        this.visible = false
    }

    // à lancer UNE SEULE fois par ordre, pas dans la boucle
    // les nombres vont de leur valeur actuelle à la cible : ils peuvent monter ou descendre
    incrementerNombre(duree) {
        // SON : les chiffres commencent à défiler

        const ciblezoom = this.system.target.zoom * 100

        // compté depuis le coin en haut à gauche de la photo : toujours positif
        const ciblex = this.system.target.pointx + this.system.image.naturalWidth / 2
        const cibley = this.system.target.pointy + this.system.image.naturalHeight / 2

        const departzoom = this.nombrezoom
        const departx = this.nombrex
        const departy = this.nombrey

        const delay = duree / this.iteration

        for (let i = 1; i < this.iteration + 1; i++) {
            const t = (i / this.iteration)

            setTimeout(() => {
                // SON : les chiffres changent

                this.nombrezoom = departzoom + (ciblezoom - departzoom) * t
                this.nombrex = departx + (ciblex - departx) * t
                this.nombrey = departy + (cibley - departy) * t
            }, i * delay);
        }
    }

    // 7 devient "0007"
    quatreChiffres(nombre) {
        return String(Math.round(nombre)).padStart(4, "0")
    }

    drawText() {
        if (this.visible) {

            const zm = this.quatreChiffres(this.nombrezoom)
            const ns = this.quatreChiffres(this.nombrey)
            const ew = this.quatreChiffres(this.nombrex)

            this.ecrire("ZM " + zm, this.positionZM)
            this.ecrire("NS " + ns, this.positionNS)
            this.ecrire("EW " + ew, this.positionEW)
        }
    }

    // écrit un groupe de lettres à sa place
    ecrire(mots, position) {
        this.ctx.save()

        // on déplace le point de départ, puis on étire en hauteur
        this.ctx.translate(this.canvas.width * position, this.canvas.height * (1 - this.distanceBas))
        this.ctx.scale(1, this.etirement)

        this.ctx.font = this.canvas.width * this.taille + "px FUIBR";
        this.ctx.fillStyle = "white";
        this.ctx.textAlign = "left";
        this.ctx.shadowColor = "#ffffff";
        this.ctx.shadowBlur = 5;
        this.ctx.fillText(mots, 0, 0);   // 0, 0 = le point de départ choisi au-dessus

        this.ctx.restore()
    }

}