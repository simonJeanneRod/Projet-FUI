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
        this.step = 7
        this.target = { x: 0, y: 0, zoom: 1 };

        this.draw();
    }



    getLimits(zoom) {



        const scale = Math.max(
            this.canvas.width / this.image.naturalWidth,
            this.canvas.height / this.image.naturalHeight
        );

        const width = this.image.naturalWidth * scale * zoom;
        const height = this.image.naturalHeight * scale * zoom;


        const xMax = (width - this.canvas.width) / 2 / zoom;


        const yMax = (height - this.canvas.height) / 2 / zoom;

        return { xMax: xMax, yMax: yMax };
    }


    clamp(value, min, max) {

        return Math.min(Math.max(value, min), max);
    }


    SetTarget(x, y, zoom) {

        const limits = this.getLimits(zoom);

        console.log("X demandé :", x, "| zoom :", zoom, "| limite X :", limits.xMax);


        x = this.clamp(x, -limits.xMax, limits.xMax);
        y = this.clamp(y, -limits.yMax, limits.yMax);

        this.target = { x: x, y: y, zoom: zoom };



        return { x: x, y: y, zoom: zoom };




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
                this.canvas.style.filter = "invert(1)"

                this.zoom = start * Math.pow(end / start, t)
                this.x = xstart + (xend - xstart) * t
                this.y = ystart + (yend - ystart) * t
                console.log(this.x)
                console.log(this.y)
                console.log(this.zoom)
                console.log(this.zoom * 100)
                setTimeout(() => {
                    this.canvas.style.filter = "none";
                }, this.delay / this.step * 4);


            }, i * this.delay);
        }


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
        // this.ctx.globalAlpha = 0.1;
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        this.drawPhoto();
        // this.ctx.globalAlpha = 1.0;

    }


}

