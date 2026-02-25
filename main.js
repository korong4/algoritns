    let container = document.getElementById("array");
    const botaoStart = document.getElementById("start");
    const botaoReset = document.getElementById("reset");
    movimento = false;
    let input = document.getElementById("valor");
    let n;

    botaoStart.addEventListener("click", () => {
        if (movimento) return;

        movimento = true;
        Bsort();
    });

    botaoReset.addEventListener("click", () => {
        if (movimento) return;

        n = parseInt(input.value);
        v = Array(n);

        setArray();
        drawArray(-1,-1);
    });


    function sleep(ms){
        return new Promise(resolve => setTimeout(resolve,ms));
    }

    function setArray(){
        container.innerHTML = "";
        for (let i=0;i<n;i++){
        v[i] = Math.floor(Math.random() * 400) + 1;
        }
    }
    function drawArray(i1,i2){
        container.innerHTML = "";

        for (let i=0;i<n;i++){
            let barra = document.createElement("div");
            if (i1 == i || i2 == i){
                barra.style.backgroundColor = "green";
            }
            barra.classList.add("barra");
            barra.style.height = v[i] + "px";
            container.appendChild(barra);
        }
    }

    async function Bsort(){
        for (let i=0;i<n-1;i++){
            for (let j=0;j<n-i-1;j++){
                if (v[j] > v[j+1]){
                    let temp = v[j];
                    v[j] = v[j+1];
                    v[j+1] = temp;
                }
                drawArray(j,j+1);
                await sleep(50);
            }
        }
        movimento = false;
    }






