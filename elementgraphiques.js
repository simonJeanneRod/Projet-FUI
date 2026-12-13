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



    }



    cacher() {
        this.visible = false
    }

    montrer() {
        this.visible = true

        console.log(this.system.x, this.system.y, this.system.zoom)

        const rectWidth = this.canvas.width / 7;
        const rectHeight = this.canvas.height / 7;


        const xstart = this.canvas.width / 2 - rectWidth / 2;
        const ystart = this.canvas.height / 2 - rectHeight / 2;

        this.posX = xstart;
        this.posY = ystart;

        const left = this.canvas.width / 2 + (this.system.target.x - this.system.x) * this.system.zoom - rectWidth / 2;
        const top = this.canvas.height / 2 + (this.system.target.y - this.system.y) * this.system.zoom - rectHeight / 2;

        for (let i = 1; i < this.iteration + 1; i++) {
            const t = (i / this.iteration)

            setTimeout(() => {
                this.posX = xstart + (left - xstart) * t
                this.posY = ystart + (top - ystart) * t
            }, i * this.delay);
        }

    }

    drawRect() {
        if (this.visible === true) {
            this.ctx.strokeStyle = "red";
            this.ctx.lineWidth = 3;

            this.ctx.strokeRect(this.posX, this.posY, this.canvas.width / 7, this.canvas.height / 7);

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