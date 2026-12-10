export default class System {
    constructor(ctx, canvas) {
        this.ctx = ctx;
        this.canvas = canvas;

        this.image = document.createElement("img");
        this.image.src = "./_DSC0187-2.jpg";

        this.zoom = 1;
        this.x = 0;
        this.y = 0;

        this.delay = 300
        this.step = 10


        this.draw();
    }

    // ===== NOUVEAU : jusqu'où peut-on se déplacer pour un zoom donné ? =====
    getLimits(zoom) {

        // Même "scale" que dans drawPhoto
        const scale = Math.max(
            this.canvas.width / this.image.naturalWidth,
            this.canvas.height / this.image.naturalHeight
        );

        // [1] Taille de l'image affichée avec CE zoom
        //     (regarde drawPhoto, mais utilise le paramètre zoom, pas this.zoom)
        const width = this.image.naturalWidth * scale * zoom;
        const height = this.image.naturalHeight * scale * zoom;

        // [2] Limite en x
        //     On part de : left = (canvas.width - width) / 2 - x * zoom
        //     Bord gauche : l'image ne doit pas laisser de vide → left <= 0
        //     Isole x dans cette inégalité : tu obtiens  x >= -xMax
        const xMax = (width - this.canvas.width) / 2 / zoom;

        // [3] Même raisonnement en y, avec height et canvas.height
        const yMax = (height - this.canvas.height) / 2 / zoom;

        return { xMax: xMax, yMax: yMax };
    }

    // ===== NOUVEAU : force value à rester entre min et max =====
    clamp(value, min, max) {
        // [4] Trop petit → on prend min ; trop grand → on prend max
        return Math.min(Math.max(value, min), max);
    }

    updateZoomAndPosition(x, y, zoom) {

        // [5] Récupère les limites pour le zoom DEMANDÉ (le paramètre)
        const limits = this.getLimits(zoom);

        // [6] Bloque x et y (les limites sont symétriques autour de 0)
        x = this.clamp(x, -limits.xMax, limits.xMax);
        y = this.clamp(y, -limits.yMax, limits.yMax);

        const xstart = this.x;
        const xend = x;
        const ystart = this.y;
        const yend = y;
        const start = this.zoom;
        const end = zoom;

        for (let i = 1; i < this.step + 1; i++) {
            let t = (i / this.step)

            setTimeout(() => {

                this.zoom = start * Math.pow(end / start, t)
                this.x = xstart + (xend - xstart) * t
                this.y = ystart + (yend - ystart) * t
                console.log(this.x)
                console.log(this.y)
                console.log(this.zoom)
                console.log(this.zoom * 100)

            }, i * this.delay);
        }

        // [7] Renvoie à Requete les valeurs corrigées
        return { x: x, y: y, zoom: zoom };
    }

    drawPhoto() {

        const scale = Math.max(
            this.canvas.width / this.image.naturalWidth,
            this.canvas.height / this.image.naturalHeight
        );

        const width = this.image.naturalWidth * scale * this.zoom;
        const height = this.image.naturalHeight * scale * this.zoom;


        const left = (this.canvas.width - width) / 2 - this.x * this.zoom;
        const top = (this.canvas.height - height) / 2 - this.y * this.zoom;

        this.ctx.drawImage(this.image, left, top, width, height);
    }

    draw() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        this.drawPhoto();

    }
}