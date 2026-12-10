
export default class Requete {
    constructor(system) {

        this.system = system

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
        // Plus de min / max sur X et Y : c'est System qui bloque les valeurs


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

    // Utilisée seulement au démarrage
    updateFields() {
        this.inputX.value = this.system.x;
        this.inputY.value = this.system.y;
        this.inputZoom.value = this.system.zoom * 100;
    }

    sendValues(event) {

        event.preventDefault();

        const x = Number(this.inputX.value);
        const y = Number(this.inputY.value);
        const zoom = Number(this.inputZoom.value) / 100;

        // [8] Envoie les valeurs à System ET garde ce qu'il renvoie
        const result = this.system.updateZoomAndPosition(x, y, zoom);

        // [9] Affiche les valeurs corrigées dans les champs
        //     (attention : le champ zoom est en %, result.zoom est un facteur)
        this.inputX.value = result.x;
        this.inputY.value = result.y;
        this.inputZoom.value = result.zoom * 100;
    }
}