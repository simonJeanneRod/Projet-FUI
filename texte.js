export default class Texte {
    constructor(system, canvas, ctx) {

        this.system = system
        this.canvas = canvas
        this.ctx = ctx

        this.nombrex = 0
        this.nombrey = 0
        this.nombrezoom = 0

        this.visible = true

    }

    incrementerNombre() {

        let ciblezoom = parseInt(this.system.target.zoom * 50)
        let ciblex = parseInt(this.system.target.x)
        let cibley = parseInt(this.system.target.y)


        if (parseInt(this.nombrex) < ciblex) {
            for (let i = (parseInt(this.nombrex)); i < ciblex; i++) {
                setTimeout(() => {

                    this.nombrex = this.nombrex + 1;
                }, i / parseInt(this.nombrex) * 50);
            }
        }
        if (parseInt(this.nombrey) < cibley) {
            for (let i = (parseInt(this.nombrey)); i < cibley; i++) {
                setTimeout(() => {
                    this.nombrey = this.nombrey + 1;
                }, i / parseInt(this.nombrey) * 300);
            }
        }
        if (parseInt(this.nombrezoom) < ciblezoom) {
            for (let i = (parseInt(this.nombrezoom)); i < ciblezoom; i++) {

                setTimeout(() => {

                    this.nombrezoom = this.nombrezoom + 1;
                }, i / parseInt(this.nombrezoom) * 50);
            }
        }
    }

    drawText() {
        if (this.visible) {

            this.ctx.font = "70px Arial";
            this.ctx.fillStyle = "white";
            this.ctx.textAlign = 'center';
            this.ctx.fillText(" ZM " + this.nombrezoom + " NS " + this.nombrey + " EW " + this.nombrex, this.canvas.width / 2, this.canvas.height - 50);
        }
    }

}