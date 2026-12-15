export default class ElementGraphiques {
    constructor(system, canvas, ctx) {

        this.system = system
        this.canvas = canvas
        this.ctx = ctx

        this.visible = false

        this.iteration = 10

        this.delay = 2000 / 10

        this.posX = 0
        this.posY = 0

        this.rectWidth = 0
        this.rectHeight = 0


    }



    cacher() {
        this.visible = false
    }

    montrerrect() {
        this.visible = true

        console.log(this.system.x, this.system.y, this.system.zoom)

        const rectWidthstart = this.canvas.width / 1.1;
        const rectHeightstart = this.canvas.height / 1.1;

        const rectWidthend = this.canvas.width / 7;
        const rectHeightend = this.canvas.height / 7;

        const xstart = 0;
        const ystart = 0;

        this.rectWidth = rectWidthstart;
        this.rectHeight = rectHeightstart;
        this.posX = xstart;
        this.posY = ystart;

        const left = this.canvas.width / 2 + (this.system.target.x - this.system.x) * this.system.zoom - rectWidthend / 2;
        const top = this.canvas.height / 2 + (this.system.target.y - this.system.y) * this.system.zoom - rectHeightend / 2;

        for (let i = 1; i < this.iteration + 1; i++) {
            const t = (i / this.iteration)

            setTimeout(() => {

                this.rectWidth = rectWidthstart + (rectWidthend - rectWidthstart) * t
                this.rectHeight = rectHeightstart + (rectHeightend - rectHeightstart) * t

                this.ctx.strokeStyle = this.color;
                this.ctx.lineWidth = this.largeur;


                this.posX = xstart + (left - xstart) * t
                this.posY = ystart + (top - ystart) * t

            }, i * this.delay);
        }

    }


    // montrercurseur() {
    //     this.visible = true

    //     console.log(this.system.x, this.system.y, this.system.zoom)

    //     const rectWidth = this.canvas.width / 7;
    //     const rectHeight = this.canvas.height / 7;


    //     const xstart = this.canvas.width / 2 - rectWidth / 2;
    //     const ystart = this.canvas.height / 2 - rectHeight / 2;

    //     this.posX = xstart;
    //     this.posY = ystart;

    //     const left = this.canvas.width / 2 + (this.system.target.x - this.system.x) * this.system.zoom - rectWidth / 2;
    //     const top = this.canvas.height / 2 + (this.system.target.y - this.system.y) * this.system.zoom - rectHeight / 2;

    //     for (let i = 1; i < this.iteration + 1; i++) {
    //         const t = (i / this.iteration)

    //         setTimeout(() => {
    //             this.posX = xstart + (left - xstart) * t
    //             this.posY = ystart + (top - ystart) * t
    //         }, i * this.delay);
    //     }

    // }

    drawRect() {


        if (this.visible === true) {
            this.ctx.strokeStyle = "rgba(255, 255, 255)";
            this.ctx.lineWidth = 3;

            this.ctx.shadowColor = "#faf8b2";
            this.ctx.shadowBlur = 1;
            this.ctx.shadowBlur = 9;

            this.ctx.strokeRect(this.posX, this.posY, this.rectWidth, this.rectHeight);

        }

        // Recttransfo(x, y, w, h) {


        //     console.log(this.system.x, this.system.y, this.system.zoom)

        //     const rectWidth = this.canvas.width / 7;
        //     const rectHeight = this.canvas.height / 7;

        //     const left = this.canvas.width / 2 + (this.system.target.x - this.system.x) * this.system.zoom - rectWidth / 2;
        //     const top = this.canvas.height / 2 + (this.system.target.y - this.system.y) * this.system.zoom - rectHeight / 2;

        //     this.ctx.strokeStyle = "red";
        //     this.ctx.lineWidth = 3;
        //     this.ctx.strokeRect(left, top, rectWidth, rectHeight);
        // }



    }


}