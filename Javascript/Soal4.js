function TampilkanData(event) {
    event.preventDefault();

    let saldo = parseFloat(document.getElementById("saldo").value);
    let bunga = parseFloat(document.getElementById("bunga").value);
    let waktu = parseInt(document.getElementById("waktu").value);

    let hasilHTML = "";
    let saldoBerjalan = saldo;

    for (let bulan = 1; bulan <= waktu; bulan++) {
        saldoBerjalan = saldoBerjalan + (saldoBerjalan * bunga / 100);
        hasilHTML += "<p>Saldo Bulan " + bulan + " = Rp. " + saldoBerjalan.toLocaleString("id-ID") + "</p>";
    }

    document.getElementById("hasil_output").innerHTML = hasilHTML;
}

