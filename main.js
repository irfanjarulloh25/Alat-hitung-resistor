const colors = {
    "hitam": { value: 0, multiplier: 1, tolerance: null },
    "coklat": { value: 1, multiplier: 10, tolerance: 1 },
    "merah": { value: 2, multiplier: 100, tolerance: 2 },
    "orange": { value: 3, multiplier: 1000, tolerance: 3 },
    "kuning": { value: 4, multiplier: 10000, tolerance: null },
    "hijau": { value: 5, multiplier: 100000, tolerance: 0.5 },
    "biru": { value: 6, multiplier: 1000000, tolerance: 0.25 },
    "ungu": { value: 7, multiplier: 10000000, tolerance: 0.1 },
    "abu-abu": { value: 8, multiplier: 100000000, tolerance: 0.05 },
    "putih": { value: 9, multiplier: 1000000000, tolerance: null },
    "emas": { value: null, multiplier: 0.1, tolerance: 5 },
    "perak": { value: null, multiplier: 0.01, tolerance: 10 },
    "tak-berwarna": { value: null, multiplier: 0, tolerance: 20 },
    "pink": { value: null, multiplier: 0, tolerance: 0.01 } 
};


function updateResistorColor() {
    const color1 = document.getElementById("color1").value;
    const color2 = document.getElementById("color2").value;
    const color3 = document.getElementById("color3").value;
    const color4 = document.getElementById("color4").value;

    const colors = {
        "hitam": "#000000",
        "coklat": "#964B00",
        "merah": "#FF0000",
        "orange": "#FFA500",
        "kuning": "#FFFF00",
        "hijau": "#008000",
        "biru": "#0000FF",
        "ungu": "#800080",
        "abu-abu": "#808080",
        "putih": "#FFFFFF",
        "emas": "#FFD700",
        "perak": "#C0C0C0",
        "pink": "#FFC0CB"
    };

    document.getElementById("band1").style.backgroundColor = colors[color1];
    document.getElementById("band2").style.backgroundColor = colors[color2];
    document.getElementById("band3").style.backgroundColor = colors[color3];
    document.getElementById("band4").style.backgroundColor = colors[color4];
};

document.getElementById("color1").addEventListener("change", updateResistorColor);
document.getElementById("color2").addEventListener("change", updateResistorColor);
document.getElementById("color3").addEventListener("change", updateResistorColor);
document.getElementById("color4").addEventListener("change", updateResistorColor);

function hitungNilaiResistor() {
    const color1 = document.getElementById("color1").value;
    const color2 = document.getElementById("color2").value;
    const color3 = document.getElementById("color3").value;
    const color4 = document.getElementById("color4").value;

    const nilai = (colors[color1].value * 10 + colors[color2].value) * Math.pow(10, colors[color3].value);
    const tolerance = colors[color4].tolerance;

    const minNilai = nilai - (nilai * tolerance / 100);
    const maxNilai = nilai + (nilai * tolerance / 100);

    let nilaiFormatted = nilai;
    let minNilaiFormatted = minNilai;
    let maxNilaiFormatted = maxNilai;
    let satuan = "ohm";

    // Mengonversi nilai resistor ke satuan yang lebih besar jika perlu
    if (nilai >= 1000) {
        nilaiFormatted = nilai / 1000;
        minNilaiFormatted = minNilai / 1000;
        maxNilaiFormatted = maxNilai / 1000;
        satuan = "kiloohm";
    }
    if (nilai >= 1000000) {
        nilaiFormatted = nilai / 1000000;
        minNilaiFormatted = minNilai / 1000000;
        maxNilaiFormatted = maxNilai / 1000000;
        satuan = "megaohm";
    }



    document.getElementById("resistance").value = nilaiFormatted + " " + satuan;
    document.getElementById("tolerance").value = tolerance + "%";
    document.getElementById("minimum").value = minNilaiFormatted + " " + satuan;
    document.getElementById("maximum").value = maxNilaiFormatted + " " + satuan;

    // const resultElement = document.getElementById("result");
    // resultElement.innerHTML = `Nilai resistor adalah: ${nilaiFormatted} ${satuan} dengan toleransi ${tolerance}%. Rentang nilai: ${minNilaiFormatted} ${satuan} - ${maxNilaiFormatted} ${satuan}`;

};
