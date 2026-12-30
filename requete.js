export default class Requete {
    constructor(system, elementGraphiques, texte) {

        this.system = system
        this.elementGraphiques = elementGraphiques
        this.texte = texte

        this.enCours = false   // true pendant une séquence : les nouveaux ordres sont ignorés

        this.initializeModal()
    }

    initializeModal() {

        this.modal = document.createElement("div");
        this.modal.style.display = "flex";
        this.modal.style.position = "fixed";
        this.modal.style.bottom = "0";
        this.modal.style.left = "0";
        this.modal.style.width = "100%";
        this.modal.style.justifyContent = "center";
        this.modal.style.zIndex = "1000";

        this.modal.style.pointerEvents = "none";
        document.body.appendChild(this.modal);


        this.form = document.createElement("form");
        this.form.style.display = "flex";
        this.form.style.alignItems = "center";
        this.form.style.gap = "20px";
        this.form.style.backgroundColor = "white";
        this.form.style.padding = "10px 20px";
        this.form.style.borderRadius = "5px 5px 0 0";
        this.form.style.fontFamily = "Arial";
        this.form.style.pointerEvents = "auto";
        this.modal.appendChild(this.form);


        this.inputX = this.createField("Coordonnée X :");
        this.inputY = this.createField("Coordonnée Y :")
        this.inputZoom = this.createField("Zoom (%) :")
        this.inputZoom.min = "100"



        const button = document.createElement("button");
        button.textContent = "Appliquer";
        this.form.appendChild(button);

        this.updateFields();

        this.form.addEventListener("submit", (event) => this.sendValues(event));
    }

    createField(text) {
        const label = document.createElement("label");
        label.textContent = text + " ";

        const input = document.createElement("input");
        input.type = "number"
        input.step = "any";
        input.required = true;

        label.appendChild(input);
        this.form.appendChild(label)
        return input;
    }


    updateFields() {
        this.inputX.value = this.system.x;
        this.inputY.value = this.system.y;
        this.inputZoom.value = this.system.zoom * 100;
    }


    sendValues(event) {

        event.preventDefault();

        if (this.enCours === true) {
            return
        }

        const x = Number(this.inputX.value);
        const y = Number(this.inputY.value);
        const zoom = Number(this.inputZoom.value) / 100;

        const result = this.lancerSequence(x, y, zoom)

        this.inputX.value = result.pointx;
        this.inputY.value = result.pointy;
        this.inputZoom.value = result.zoom * 100;

    }


    // choisit la bonne séquence (la voix pourra aussi appeler cette méthode)
    lancerSequence(x, y, zoom) {

        if (this.enCours === true) {
            return this.system.target
        }
        this.enCours = true
        this.texte.montrertexte()

        const ancienZoom = this.system.target.zoom
        const result = this.system.SetTarget(x, y, zoom);

        if (result.zoom > ancienZoom) {
            this.sequenceZoom(result)
        } else {
            this.sequenceDezoom(result)
        }

        return result
    }


    // on se rapproche : curseur, rectangle, puis zoom
    sequenceZoom(result) {

        const durees = this.elementGraphiques.durees

        // l'heure de chaque étape = l'étape d'avant + sa durée
        const departCurseur = durees.curseurCentre
        const departRect = departCurseur + durees.curseurTrajet + durees.curseurCible
        const departClignote = departRect + durees.rectTrajet + durees.rectFixe
        const departZoom = departClignote + durees.rectClignote

        this.elementGraphiques.montrercurseur()

        setTimeout(() => {
            this.elementGraphiques.deplacercurseur()
            this.texte.incrementerNombre(durees.curseurTrajet)
        }, departCurseur);

        setTimeout(() => {
            this.elementGraphiques.cachercurseur();
            this.elementGraphiques.montrerrect()
        }, departRect);

        setTimeout(() => {
            this.elementGraphiques.clignoterrect()
        }, departClignote);

        setTimeout(() => {
            this.elementGraphiques.cacherrect()
            this.bougerImage(result)
        }, departZoom);
    }


    // on recule, ou on se déplace sans zoomer : les chiffres, puis l'image
    sequenceDezoom(result) {

        const durees = this.elementGraphiques.durees

        this.texte.incrementerNombre(durees.chiffresDezoom)

        setTimeout(() => {
            this.bougerImage(result)
        }, durees.chiffresDezoom);
    }


    // lance le mouvement de l'image, puis accepte de nouveau les ordres
    bougerImage(result) {
        // SON : l'image commence à bouger

        this.system.updateZoomAndPosition(result.x, result.y, result.zoom);

        setTimeout(() => {
            // SON : la séquence est finie
            this.texte.cachertexte()
            this.enCours = false
        }, this.system.step * this.system.delay + this.elementGraphiques.durees.texteFin);
    }
}