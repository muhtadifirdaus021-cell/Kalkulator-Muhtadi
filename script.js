const display = document.getElementById("display");

function appendValue(value){
    display.value += value;
}

function clearDisplay(){
    display.value = "";
}

function hapus(){
    display.value = display.value.slice(0,-1);
}

function calculate(){

    if(display.value === ""){
        alert("Input tidak boleh kosong!");
        return;
    }

    try{

        // Validasi hanya angka dan operator
        if(!/^[0-9+\-*/%.]+$/.test(display.value)){
            alert("Input hanya boleh angka!");
            return;
        }

        display.value = eval(display.value);

    }catch(error){
        alert("Perhitungan tidak valid!");
    }
}