(() => {

    const root = document.querySelector("#sinusfunksjon");
    if (!root) return;

    const canvas = root.querySelector("#sfCanvas");
    const ctx = canvas.getContext("2d");

    // Glidere
    const sliderA = root.querySelector("#sfA");
    const sliderP = root.querySelector("#sfP");
    const sliderC = root.querySelector("#sfC");
    const sliderD = root.querySelector("#sfD");

    // Verdier
    const verdiA = root.querySelector("#sfAVerdi");
    const verdiP = root.querySelector("#sfPVerdi");
    const verdiC = root.querySelector("#sfCVerdi");
    const verdiD = root.querySelector("#sfDVerdi");

    const funksjonsuttrykk =
        root.querySelector("#sfFunksjonsuttrykk");


    // Canvas med høy oppløsning

    const scale = 2;

    const W = canvas.width / scale;
    const H = canvas.height / scale;

    ctx.scale(scale, scale);


    // Koordinatsystem

    const xMin = -6;
    const xMax = 16;

    const yMin = -6;
    const yMax = 6;

    const venstre = 30;
    const hoyre = W - 25;
    const topp = 15;
    const bunn = H - 20;

    const xSkala = (hoyre - venstre) / (xMax - xMin);
    const ySkala = (bunn - topp) / (yMax - yMin);


    // Farger

    const grafFarge = "#27805b";
    const akseFarge = "#334155";
    const rutenettFarge = "#e2e8f0";
    const pilFarge = "#111827";
    const likevektsFarge = "#64748b";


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
    // SINUSFUNKSJONEN
    // ----------------------------------------

    function f(x, A, p, c, d) {

        return A * Math.sin(
            2 * Math.PI / p * (x - c)
        ) + d;
    }


    // ----------------------------------------
    // FORMATER TALL
    // ----------------------------------------

    function formatTall(tall) {

        return tall.toLocaleString("nb-NO", {
            maximumFractionDigits: 1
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
    // TEGN RUTENETT
    // ----------------------------------------

    function tegnRutenett() {

        for (let x = xMin; x <= xMax; x++) {

            tegnLinje(
                x, yMin,
                x, yMax,
                rutenettFarge, 0.8
            );
        }

        for (let y = yMin; y <= yMax; y++) {

            tegnLinje(
                xMin, y,
                xMax, y,
                rutenettFarge, 0.8
            );
        }
    }


    // ----------------------------------------
    // PILSPISS
    // ----------------------------------------

    function pilspiss(x, y, vinkel, farge, lengde = 9) {

        ctx.fillStyle = farge;

        ctx.beginPath();

        ctx.moveTo(x, y);

        ctx.lineTo(
            x - lengde * Math.cos(vinkel - Math.PI / 6),
            y - lengde * Math.sin(vinkel - Math.PI / 6)
        );

        ctx.lineTo(
            x - lengde * Math.cos(vinkel + Math.PI / 6),
            y - lengde * Math.sin(vinkel + Math.PI / 6)
        );

        ctx.closePath();
        ctx.fill();
    }


    // ----------------------------------------
    // TEGN AKSER
    // ----------------------------------------

    function tegnAkser() {

        tegnLinje(
            xMin, 0,
            xMax, 0,
            akseFarge, 1.5
        );

        tegnLinje(
            0, yMin,
            0, yMax,
            akseFarge, 1.5
        );

        pilspiss(
            X(xMax), Y(0),
            0, akseFarge
        );

        pilspiss(
            X(0), Y(yMax),
            -Math.PI / 2, akseFarge
        );

        ctx.fillStyle = akseFarge;
        ctx.font = "italic 17px Georgia";

        ctx.textAlign = "left";
        ctx.textBaseline = "alphabetic";

        ctx.fillText(
            "x",
            X(xMax) - 10,
            Y(0) - 12
        );

        ctx.fillText(
            "y",
            X(0) + 12,
            Y(yMax) + 12
        );
    }


    // ----------------------------------------
    // TALL PÅ AKSENE
    // ----------------------------------------

    function tegnTall() {

        ctx.fillStyle = akseFarge;
        ctx.font = "12px Arial";

        // x-aksen

        ctx.textAlign = "center";
        ctx.textBaseline = "top";

        for (let x = xMin; x < xMax; x += 2) {

            if (x === 0) continue;

            ctx.fillText(
                formatTall(x),
                X(x),
                Y(0) + 8
            );
        }


        // y-aksen

        ctx.textAlign = "right";
        ctx.textBaseline = "middle";

        for (let y = yMin; y < yMax; y++) {

            if (y === 0) continue;

            ctx.fillText(
                formatTall(y),
                X(0) - 8,
                Y(y)
            );
        }

        ctx.fillText(
            "0",
            X(0) - 8,
            Y(0) + 12
        );
    }


    // ----------------------------------------
    // TEGN LIKEVEKTSLINJA
    // ----------------------------------------

    function tegnLikevektslinje(d) {

        ctx.save();

        ctx.setLineDash([7, 5]);

        tegnLinje(
            xMin, d,
            xMax, d,
            likevektsFarge, 1.5
        );

        ctx.restore();

        ctx.fillStyle = likevektsFarge;
        ctx.font = "italic 17px Georgia";

        ctx.textAlign = "right";
        ctx.textBaseline = "bottom";

        ctx.fillText(
            "y = " + formatTall(d),
            X(xMax) - 8,
            Y(d) - 6
        );
    }


    // ----------------------------------------
    // TEGN SINUSGRAFEN
    // ----------------------------------------

    function tegnGraf(A, p, c, d) {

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

        ctx.strokeStyle = grafFarge;
        ctx.lineWidth = 3;
        ctx.lineJoin = "round";

        ctx.beginPath();

        const antallPunkter = 1600;

        for (let i = 0; i <= antallPunkter; i++) {

            const x =
                xMin + i / antallPunkter * (xMax - xMin);

            const y = f(x, A, p, c, d);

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
    // TEGN DOBBELTPIL
    // ----------------------------------------

    function dobbeltpil(x1, y1, x2, y2) {

        const px1 = X(x1);
        const py1 = Y(y1);

        const px2 = X(x2);
        const py2 = Y(y2);

        const dx = px2 - px1;
        const dy = py2 - py1;

        const lengde = Math.hypot(dx, dy);

        if (lengde < 1) return;

        const vinkel = Math.atan2(dy, dx);

        const pilLengde = Math.min(9, lengde / 3);

        tegnLinje(
            x1, y1,
            x2, y2,
            pilFarge, 2
        );

        pilspiss(
            px2, py2,
            vinkel,
            pilFarge,
            pilLengde
        );

        pilspiss(
            px1, py1,
            vinkel + Math.PI,
            pilFarge,
            pilLengde
        );
    }


    // ----------------------------------------
    // TEKST VED PILENE
    // ----------------------------------------

    function pilTekst(tekst, x, y, dx, dy) {

        ctx.fillStyle = pilFarge;
        ctx.font = "italic 16px Georgia";

        ctx.textAlign = "center";
        ctx.textBaseline = "middle";

        ctx.fillText(
            tekst,
            X(x) + dx,
            Y(y) + dy
        );
    }


    // ----------------------------------------
    // MARKER AMPLITUDEN A
    // ----------------------------------------

    function tegnAmplitude(A, p, c, d) {

        // Første toppunkt etter x = c

        const xTopp = c + p / 4;

        if (A === 0) return;

        dobbeltpil(
            xTopp, d,
            xTopp, d + A
        );

        pilTekst(
            "A",
            xTopp,
            d + A / 2,
            15, 0
        );
    }


    // ----------------------------------------
    // MARKER PERIODEN p
    // ----------------------------------------

    function tegnPeriode(A, p, c, d) {

        // To påfølgende bunnpunkter

        const x1 = c - p / 4;
        const x2 = x1 + p;

        // Plasser pilen litt under bunnpunktene

        const y = d - A - 0.35;

        dobbeltpil(
            x1, y,
            x2, y
        );

        pilTekst(
            "p",
            (x1 + x2) / 2,
            y,
            0, 14
        );
    }


    // ----------------------------------------
    // MARKER HORISONTAL FORSKYVNING c
    // ----------------------------------------

    function tegnForskyvning(c, d) {

        if (c === 0) return;

        dobbeltpil(
            0, d,
            c, d
        );

        pilTekst(
            "c",
            c / 2,
            d,
            0, -13
        );
    }


    // ----------------------------------------
    // OPPDATER FUNKSJONSUTTRYKKET
    // ----------------------------------------

    function oppdaterUttrykk(A, p, c, d) {

        let forskyvning = "<i>x</i>";

        if (c > 0) {

            forskyvning += " − " + formatTall(c);

        } else if (c < 0) {

            forskyvning += " + " + formatTall(-c);
        }

        let konstantledd = "";

        if (d > 0) {

            konstantledd = " + " + formatTall(d);

        } else if (d < 0) {

            konstantledd = " − " + formatTall(-d);
        }

        funksjonsuttrykk.innerHTML = `

            <span><i>f</i>(<i>x</i>) =</span>

            <span>${formatTall(A)} · sin</span>

            <span class="sf-parentes">(</span>

            <span class="sf-brok">

                <span class="sf-teller">2π</span>

                <span class="sf-nevner">
                    ${formatTall(p)}
                </span>

            </span>

            <span>(${forskyvning})</span>

            <span class="sf-parentes">)</span>

            <span>${konstantledd}</span>
        `;
    }


    // ----------------------------------------
    // TEGN HELE SIMULERINGEN
    // ----------------------------------------

    function draw() {

        const A = Number(sliderA.value);
        const p = Number(sliderP.value);
        const c = Number(sliderC.value);
        const d = Number(sliderD.value);


        // Oppdater verdiene ved gliderne

        verdiA.textContent = formatTall(A);
        verdiP.textContent = formatTall(p);
        verdiC.textContent = formatTall(c);
        verdiD.textContent = formatTall(d);


        // Oppdater funksjonsuttrykket

        oppdaterUttrykk(A, p, c, d);


        // Tøm canvas

        ctx.clearRect(0, 0, W, H);


        // Tegn koordinatsystem og graf

        tegnRutenett();
        tegnAkser();
        tegnTall();

        tegnLikevektslinje(d);
        tegnGraf(A, p, c, d);


        // Tegn markeringene

        tegnAmplitude(A, p, c, d);
        tegnPeriode(A, p, c, d);
        tegnForskyvning(c, d);
    }


    // ----------------------------------------
    // HENDELSER
    // ----------------------------------------

    sliderA.addEventListener("input", draw);
    sliderP.addEventListener("input", draw);
    sliderC.addEventListener("input", draw);
    sliderD.addEventListener("input", draw);

    draw();

})();