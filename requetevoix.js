export default class Requetevoix {
    constructor(system) {
        this.system = system

        this.creerElements()
        this.reconnaitvoix()
    }

    creerElements() {

        this.button = document.createElement("button")
        this.button.textContent = "Start dictation"
        this.button.style.position = "fixed"
        this.button.style.top = "10px"
        this.button.style.left = "10px"
        document.body.appendChild(this.button)

        this.interimLine = document.createElement("p")
        this.interimLine.style.position = "fixed"
        this.interimLine.style.top = "40px"
        this.interimLine.style.left = "10px"
        this.interimLine.style.fontFamily = "Arial"
        document.body.appendChild(this.interimLine)

        this.textarea = document.createElement("textarea")
        this.textarea.style.position = "fixed"
        this.textarea.style.top = "80px"
        this.textarea.style.left = "10px"
        document.body.appendChild(this.textarea)
    }

    reconnaitvoix() {
        const SpeechRecognition =
            window.SpeechRecognition || window.webkitSpeechRecognition

        if (!SpeechRecognition) {
            this.button.disabled = true
            this.button.textContent = 'Speech recognition is unavailable in this browser'
        } else {
            const recognition = new SpeechRecognition()
            recognition.lang = 'en-US'
            recognition.continuous = true
            recognition.interimResults = true
            let listening = false

            recognition.onresult = (event) => {
                let interim = ''
                for (let i = event.resultIndex; i < event.results.length; i++) {
                    const result = event.results[i]
                    if (result.isFinal) {
                        const phrase = result[0].transcript.toLowerCase()
                        this.textarea.value += phrase + ' '

                        // contient "zoom"
                        if (phrase.toLowerCase().includes("zoom")) {
                            this.zoomPlus()
                        }
                    } else {
                        interim += result[0].transcript
                    }
                }
                this.interimLine.textContent = interim
            }

            recognition.onerror = (event) => {
                this.interimLine.textContent = `Error: ${event.error}`
            }

            recognition.onend = () => {
                listening = false
                this.button.textContent = 'Start dictation'
            }

            this.button.onclick = () => {
                if (listening) {
                    recognition.stop()
                } else {
                    recognition.start()
                    listening = true
                    this.button.textContent = 'Stop'
                }
            }
        }
    }

    zoomPlus() {
        const zoom = this.system.target.zoom + 5

        const result = this.system.SetTarget(this.system.target.x, this.system.target.y, zoom)
        this.system.updateZoomAndPosition(result.x, result.y, result.zoom)
    }
}