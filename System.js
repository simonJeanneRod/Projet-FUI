export default class System {
    constructor(ctx, canvas) {
        this.ctx = ctx;
        this.canvas = canvas;

        this.image = document.createElement("img");
        this.image.src = "./test_img_final_fui.png";

        this.zoom = 1;
        this.x = 0;
        this.y = 0;


        this.delay = 300
        this.step = 7

        // l'effet bleu en relief, appliqué seulement à la photo
        this.contraste = "invert(80%) contrast(150%) saturate(200%) hue-rotate(180deg)"   // noir et blanc, puis sépare les clairs et les sombres
        this.forceRelief = 0.01                // 0 = pas de relief, 0.5 = relief maximum
        this.decalage = 0.0001                 // épaisseur du relief
        this.couleurSombre = "rgb(78, 176, 241)"      // ajoutée partout : domine dans les sombres
        this.couleurClaire = "rgb(255, 255, 255)"   // domine dans les clairs
        this.visibleeffet = false            // true pendant un flash

        // x, y : centre de la vue    pointx, pointy : point visé
        this.target = { x: 0, y: 0, zoom: 1, pointx: 0, pointy: 0 };

        this.draw();
    }



    // combien de pixels du canvas pour 1 pixel de la photo, à 100 %
    getScale() {
        return Math.max(
            this.canvas.width / this.image.naturalWidth,
            this.canvas.height / this.image.naturalHeight
        );
    }


    // limites de x et y, en pixels de la photo
    getLimits(zoom) {



        const scale = this.getScale();

        const width = this.image.naturalWidth * scale * zoom;
        const height = this.image.naturalHeight * scale * zoom;


        const xMax = (width - this.canvas.width) / 2 / (scale * zoom);


        const yMax = (height - this.canvas.height) / 2 / (scale * zoom);

        return { xMax: xMax, yMax: yMax };
    }


    clamp(value, min, max) {

        return Math.min(Math.max(value, min), max);
    }


    SetTarget(x, y, zoom) {

        // jamais en dessous de 100 %, sinon on verrait les marges
        zoom = Math.max(zoom, 1);

        // le point visé : il peut aller jusqu'au bord de la photo
        const pointx = this.clamp(x, -this.image.naturalWidth / 2, this.image.naturalWidth / 2);
        const pointy = this.clamp(y, -this.image.naturalHeight / 2, this.image.naturalHeight / 2);

        // le centre de la vue : il s'arrête avant, pour ne pas montrer de vide
        const limits = this.getLimits(zoom);

        console.log("X demandé :", x, "| zoom :", zoom, "| limite X :", limits.xMax);


        x = this.clamp(x, -limits.xMax, limits.xMax);
        y = this.clamp(y, -limits.yMax, limits.yMax);

        this.target = { x: x, y: y, zoom: zoom, pointx: pointx, pointy: pointy };



        return this.target;




    }

    updateZoomAndPosition(x, y, zoom) {


        const xstart = this.x;
        const xend = x;
        const yend = y;
        const ystart = this.y; 200
        const start = this.zoom;
        const end = zoom;



        for (let i = 1; i < this.step + 1; i++) {
            let t = (i / this.step)

            setTimeout(() => {
                // SON : un à-coup du zoom

                this.visibleeffet = true

                this.zoom = start * Math.pow(end / start, t)
                this.x = xstart + (xend - xstart) * t
                this.y = ystart + (yend - ystart) * t
                console.log(this.x)
                console.log(this.y)
                console.log(this.zoom)
                console.log(this.zoom * 100)
                setTimeout(() => {
                    this.visibleeffet = false
                }, this.delay / this.step * 4);


            }, i * this.delay);
        }


        return { x: x, y: y, zoom: zoom };



    }
    drawPhoto() {


        const scale = this.getScale();

        const width = this.image.naturalWidth * scale * this.zoom;
        const height = this.image.naturalHeight * scale * this.zoom;


        const left = (this.canvas.width - width) / 2 - this.x * scale * this.zoom;
        const top = (this.canvas.height - height) / 2 - this.y * scale * this.zoom;

        if (this.visibleeffet === true) {
            this.drawEffet(left, top, width, height)
        } else {
            this.ctx.drawImage(this.image, left, top, width, height);
        }
    }

    // la photo en bleu, avec du relief
    drawEffet(left, top, width, height) {

        const d = this.canvas.width * this.decalage

        // on agrandit un tout petit peu, pour que le décalage ne montre pas de marge
        width = width + 2 * d
        height = height + 2 * d

        this.ctx.save()
        this.ctx.shadowColor = "transparent"   // sinon l'ombre bleue de la grille colore la photo

        // 1. la photo, plus contrastée
        this.ctx.filter = this.contraste
        this.ctx.drawImage(this.image, left - d, top - d, width, height);

        // 2. son négatif par-dessus, transparent et décalé :
        //    les zones unies s'annulent, il reste surtout les contours
        this.ctx.globalAlpha = this.forceRelief
        this.ctx.filter = this.contraste + " invert(100%)"
        this.ctx.drawImage(this.image, left - 2 * d, top - 2 * d, width, height);

        // 3. les couleurs, l'une après l'autre
        this.ctx.globalAlpha = 1
        this.ctx.filter = "none"
        this.melanger("color-burn", "rgb(0, 102, 227)")   // enlève du rouge dans les sombres
        this.melanger("multiply", this.couleurClaire)
        // this.melanger("lighter", this.couleurSombre)

        this.ctx.restore()   // la grille et le texte sont dessinés sans l'effet
    }

    // pose une couleur sur toute l'image avec un mode de fusion
    melanger(mode, couleur) {
        this.ctx.globalCompositeOperation = mode
        this.ctx.fillStyle = couleur
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height)
    }

    draw() {
        // this.ctx.globalAlpha = 0.1;
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        this.drawPhoto();
        // this.ctx.globalAlpha = 1.0;

    }


}