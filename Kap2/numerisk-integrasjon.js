(() => {

    const root = document.querySelector("#numerisk-integrasjon");
    if (!root) return;

    const canvas = root.querySelector("#niCanvas");
    const ctx = canvas.getContext("2d");


    // Glider og knapper

    const sliderN = root.querySelector("#niN");
    const verdiN = root.querySelector("#niNVerdi");

    const knapper = root.querySelectorAll(".ni-knapper button");


    // Resultater

    const dxVerdi = root.querySelector("#niDx");
    const sumVerdi = root.querySelector("#niSum");
    const eksaktVerdi = root.querySelector("#niEksakt");
    const avvikVerdi = root.querySelector("#niAvvik");


    // Startmetode

    let metode = "venstre";


    // Canvas med høy oppløsning

    const scale = 2;

    const W = canvas.width / scale;
    const H = canvas.height / scale;

    ctx.scale(scale, scale);


    // Integrasjonsgrenser

    const a = -1;
    const b = 7;


    // Koordinatsystem

    const xMin = -2.5;
    const xMax = 11.2;

    const yMin = -5;
    const yMax = 44;

    const venstre = 20;
    const hoyre = W - 20;

    const topp = 10;
    const bunn = H - 10;

    const xSkala = (hoyre - venstre) / (xMax - xMin);
    const ySkala = (bunn - topp) / (yMax - yMin);


    // Farger

    const grafFarge = "#27805b";
    const akseFarge = "#334155";

    const rektangelFyll = "rgba(39, 128, 91, 0.15)";
    const rektangelKant = "#475569";


    // ----------------------------------------
    // KOORDINATER
    // ----------------------------------------

    function X(x) {

        return venstre + (x - xMin) * xSkala;
    }

    function Y(y) {

        return bunn - (y - yMin) * ySkala;
    }


    // ----------------------------------------
    // FUNKSJONEN
    // ----------------------------------------

    function f(x) {

        return -x * x + 8 * x + 20;
    }


    // ----------------------------------------
    // ANTIDERIVERT
    // ----------------------------------------

    function F(x) {

        return -(x ** 3) / 3 + 4 * x ** 2 + 20 * x;
    }


    const eksaktIntegral = F(b) - F(a);


    // ----------------------------------------
    // FORMATER TALL
    // ----------------------------------------

    function formatTall(tall, desimaler = 3) {

        return tall.toLocaleString("nb-NO", {
            minimumFractionDigits: 0,
            maximumFractionDigits: desimaler
        });
    }


    // ----------------------------------------
    // TEGN LINJE
    // ----------------------------------------

    function tegnLinje(x1, y1, x2, y2, farge, bredde) {

        ctx.strokeStyle = farge;
        ctx.lineWidth = bredde;

        ctx.beginPath();

        ctx.moveTo(X(x1), Y(y1));
        ctx.lineTo(X(x2), Y(y2));

        ctx.stroke();
    }


    // ----------------------------------------
    // TEGN AKSER
    // ----------------------------------------

    function tegnAkser() {

        // x-aksen

        tegnLinje(
            xMin, 0,
            xMax, 0,
            akseFarge, 1.5
        );

        // y-aksen

        tegnLinje(
            0, yMin,
            0, yMax,
            akseFarge, 1.5
        );


        // Pilspiss på x-aksen

        ctx.fillStyle = akseFarge;

        ctx.beginPath();

        ctx.moveTo(X(xMax), Y(0));
        ctx.lineTo(X(xMax) - 9, Y(0) - 4);
        ctx.lineTo(X(xMax) - 9, Y(0) + 4);

        ctx.closePath();
        ctx.fill();


        // Pilspiss på y-aksen

        ctx.beginPath();

        ctx.moveTo(X(0), Y(yMax));
        ctx.lineTo(X(0) - 4, Y(yMax) + 9);
        ctx.lineTo(X(0) + 4, Y(yMax) + 9);

        ctx.closePath();
        ctx.fill();


        // Aksenavn

        ctx.font = "italic 18px Georgia";

        ctx.textAlign = "left";
        ctx.textBaseline = "alphabetic";

        ctx.fillText(
            "x",
            X(xMax) - 15,
            Y(0) - 10
        );

        ctx.fillText(
            "y",
            X(0) + 10,
            Y(yMax) + 15
        );
    }


    // ----------------------------------------
    // TALL PÅ AKSENE
    // ----------------------------------------

    function tegnTall() {

        ctx.fillStyle = akseFarge;
        ctx.font = "13px Arial";


        // x-aksen

        ctx.textAlign = "center";
        ctx.textBaseline = "top";

        for (let x = -2; x <= 11; x++) {

            if (x === 0) continue;

            ctx.fillText(
                x,
                X(x),
                Y(0) + 8
            );

            tegnLinje(
                x, -0.4,
                x, 0.4,
                akseFarge, 1
            );
        }


        // y-aksen

        ctx.textAlign = "right";
        ctx.textBaseline = "middle";

        for (let y = 10; y <= 40; y += 10) {

            ctx.fillText(
                y,
                X(0) - 8,
                Y(y)
            );

            tegnLinje(
                -0.08, y,
                0.08, y,
                akseFarge, 1
            );
        }


        // Origo

        ctx.fillText(
            "0",
            X(0) - 8,
            Y(0) + 12
        );
    }


    // ----------------------------------------
    // TEGN REKTANGLER OG BEREGN SUM
    // ----------------------------------------

    function tegnRektangler(N) {

        const dx = (b - a) / N;

        let sum = 0;

        ctx.fillStyle = rektangelFyll;
        ctx.strokeStyle = rektangelKant;

        ctx.lineWidth = N > 40 ? 0.5 : 1;


        for (let i = 0; i < N; i++) {

            const xVenstre = a + i * dx;
            const xHoyre = a + (i + 1) * dx;

            let xValgt;


            // Velg punktet som bestemmer høyden

            if (metode === "venstre") {

                xValgt = xVenstre;

            } else if (metode === "midt") {

                xValgt = (xVenstre + xHoyre) / 2;

            } else {

                xValgt = xHoyre;
            }


            // Rektangelets høyde

            const hoyde = f(xValgt);


            // Legg til rektangelets areal

            sum += hoyde * dx;


            // Rektangelets plassering på canvas

            const px = X(xVenstre);
            const py = Y(hoyde);

            const breddePx = X(xHoyre) - X(xVenstre);
            const hoydePx = Y(0) - Y(hoyde);


            // Tegn rektangelet

            ctx.fillRect(
                px,
                py,
                breddePx,
                hoydePx
            );

            ctx.strokeRect(
                px,
                py,
                breddePx,
                hoydePx
            );
        }

        return sum;
    }


    // ----------------------------------------
    // TEGN FUNKSJONSGRAFEN
    // ----------------------------------------

    function tegnGraf() {

        ctx.save();


        // Begrens grafen til koordinatsystemet

        ctx.beginPath();

        ctx.rect(
            venstre,
            topp,
            hoyre - venstre,
            bunn - topp
        );

        ctx.clip();


        // Grafens utseende

        ctx.strokeStyle = grafFarge;
        ctx.lineWidth = 3.5;
        ctx.lineJoin = "round";

        ctx.beginPath();


        const antallPunkter = 1200;

        for (let i = 0; i <= antallPunkter; i++) {

            const x =
                xMin + i / antallPunkter * (xMax - xMin);

            const y = f(x);

            if (i === 0) {

                ctx.moveTo(X(x), Y(y));

            } else {

                ctx.lineTo(X(x), Y(y));
            }
        }

        ctx.stroke();

        ctx.restore();
    }


    // ----------------------------------------
    // MARKER PUNKTENE SOM BESTEMMER HØYDEN
    // ----------------------------------------

    function tegnPunkter(N) {

        // Unngå for mange punkter ved store N

        if (N > 25) return;

        const dx = (b - a) / N;

        ctx.fillStyle = grafFarge;

        for (let i = 0; i < N; i++) {

            let x = a + i * dx;

            if (metode === "midt") {

                x += dx / 2;

            } else if (metode === "hoyre") {

                x += dx;
            }

            ctx.beginPath();

            ctx.arc(
                X(x),
                Y(f(x)),
                3.5,
                0,
                2 * Math.PI
            );

            ctx.fill();
        }
    }


    // ----------------------------------------
    // VIS FUNKSJONSUTTRYKK PÅ GRAFEN
    // ----------------------------------------

    function tegnFunksjonsuttrykk() {

        ctx.fillStyle = akseFarge;
        ctx.font = "italic 19px Georgia";

        ctx.textAlign = "center";
        ctx.textBaseline = "middle";

        ctx.fillText(
            "f(x) = −x² + 8x + 20",
            X(5.5),
            Y(41)
        );
    }


    // ----------------------------------------
    // OPPDATER RESULTATENE
    // ----------------------------------------

    function oppdaterResultater(N, sum) {

        const dx = (b - a) / N;

        const avvik = Math.abs(
            sum - eksaktIntegral
        );

        verdiN.textContent = N;

        dxVerdi.textContent = formatTall(dx);

        sumVerdi.textContent = formatTall(sum);

        eksaktVerdi.textContent =
            formatTall(eksaktIntegral);

        avvikVerdi.textContent =
            formatTall(avvik);
    }


    // ----------------------------------------
    // TEGN HELE SIMULERINGEN
    // ----------------------------------------

    function draw() {

        const N = Number(sliderN.value);


        // Tøm canvas

        ctx.clearRect(0, 0, W, H);


        // Tegn rektangler og beregn integralet

        const sum = tegnRektangler(N);


        // Tegn koordinatsystemet

        tegnAkser();
        tegnTall();


        // Tegn funksjonsgrafen

        tegnGraf();


        // Marker punktene som bestemmer høydene

        tegnPunkter(N);


        // Vis funksjonsuttrykket

        tegnFunksjonsuttrykk();


        // Oppdater de numeriske resultatene

        oppdaterResultater(N, sum);
    }


    // ----------------------------------------
    // GLIDER
    // ----------------------------------------

    sliderN.addEventListener("input", draw);


    // ----------------------------------------
    // KNAPPER
    // ----------------------------------------

    knapper.forEach(knapp => {

        knapp.addEventListener("click", () => {

            metode = knapp.dataset.metode;

            knapper.forEach(k => {

                k.classList.remove("ni-aktiv");
                k.setAttribute("aria-pressed", "false");
            });

            knapp.classList.add("ni-aktiv");
            knapp.setAttribute("aria-pressed", "true");

            draw();
        });
    });


    // Starttilstand

    draw();

})();