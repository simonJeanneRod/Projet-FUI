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

        this.target = { x: canvas.width / 2, y: canvas.height / 2, zoom: 100 };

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

        x = this.clamp(x, -limits.xMax, limits.xMax);
        y = this.clamp(y, -limits.yMax, limits.yMax);

        this.target = { x: x, y: y, zoom: zoom };

    }

    updateZoomAndPosition(x, y, zoom) {



        const limits = this.getLimits(zoom);


        const xstart = this.x;
        const xend = x;
        const yend = y;
        const ystart = this.y; 200
        const start = this.zoom;
        const end = zoom;

        setTimeout(() => {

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

        }, 1000);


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

    // drawRect() {

    //     const rectWidth = this.canvas.width / 7;
    //     const rectHeight = this.canvas.height / 7;

    //     const left = this.canvas.width / 2 + (this.target.x - this.x) * this.zoom - rectWidth / 2;
    //     const top = this.canvas.height / 2 + (this.target.y - this.y) * this.zoom - rectHeight / 2;

    //     console.log(left, top, rectWidth, rectHeight);

    //     this.ctx.strokeStyle = "red";
    //     this.ctx.lineWidth = 3;
    //     this.ctx.strokeRect(left, top, rectWidth, rectHeight);
    // }
}