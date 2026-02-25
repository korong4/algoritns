    let container = document.getElementById("array");
    const botaoStart = document.getElementById("start");
    const botaoReset = document.getElementById("reset");
    let input_sort = document.getElementById("selecao");
    movimento = false;
    let input = document.getElementById("valor");
    let n;

    botaoStart.addEventListener("click", () => {
        if (movimento) return;

        let escolha = input_sort.value;
        movimento = true;
        if (escolha == "Bsort"){
            Bsort();
        }
        else if (escolha == "Coutingsort"){
            Counsort();
        }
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

    async function Counsort() {
        let maxNum = 0;
        for (let i=0;i<v.length;i++){
            if (v[i] > maxNum) maxNum = v[i];
        }
        arr = Array(maxNum+1).fill(0);
        for (let i=0;i<v.length;i++){
            drawArray(i,i);
            await sleep(50);
            arr[v[i]]++;
        }

        newArray = Array();

        for (let i=0;i<arr.length;i++){
            while (arr[i] > 0 ){
                newArray.push(i);
                arr[i]--;
            }
        }

        for (let i=0;i<newArray.length;i++){
            v[i] = newArray[i];
            drawArray(i,-1);
            await sleep(50);
        }
        movimento = false;
    }







