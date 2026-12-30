export default class Grid {
    constructor(ctx, canvas) {
        this.ctx = ctx;
        this.canvas = canvas;

        this.color = "#0b4ce4";
        this.col = 10
        this.raw = 7
        this.largeur = 3

        this.showRect = false;

    }

    Grid() {



        this.ctx.strokeStyle = this.color;
        this.ctx.lineWidth = this.largeur;
        this.ctx.shadowColor = "#0037b3";
        this.ctx.shadowBlur = 5;


        let cellWidth = (this.canvas.width - this.canvas.width / this.col * 0.75) / this.col;
        let cellHeight = (this.canvas.height - this.canvas.height / this.col * 0.75) / this.raw;

        for (let x = 0 - cellWidth / 4 * 3; x <= this.canvas.width; x += cellWidth + 2) {

            this.ctx.beginPath();
            this.ctx.moveTo(x, 0);
            this.ctx.lineTo(x, this.canvas.height);
            this.ctx.stroke();

        }

        for (let y = 0 - cellHeight / 4 * 3; y <= this.canvas.height; y += cellHeight) {
            this.ctx.beginPath();
            this.ctx.moveTo(0, y);
            this.ctx.lineTo(this.canvas.width, y);
            this.ctx.stroke();
        }


    }




}


