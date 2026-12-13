export default class ElementGraphiques {
    constructor(system, canvas, ctx) {

        this.system = system
        this.canvas = canvas
        this.ctx = ctx

        this.visible = false


    }

    drawRect() {
        if (this.system.target.x != this.system.x || this.system.target.y != this.system.y || this.system.target.zoom != this.system.zoom) {


            console.log(this.system.x, this.system.y, this.system.zoom)

            const rectWidth = this.canvas.width / 7;
            const rectHeight = this.canvas.height / 7;

            const left = this.canvas.width / 2 + (this.system.target.x - this.system.x) * this.system.zoom - rectWidth / 2;
            const top = this.canvas.height / 2 + (this.system.target.y - this.system.y) * this.system.zoom - rectHeight / 2;

            console.log(left, top, rectWidth, rectHeight)

            this.ctx.strokeStyle = "red";
            this.ctx.lineWidth = 3;
            this.ctx.strokeRect(left, top, rectWidth, rectHeight);
        }

    }

}