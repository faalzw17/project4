   function mulai() {
      let nama = document.getElementById("nama").value.trim();
      if (nama === "") return; // jangan lanjut kalau kosong
      
      let teks = "Selamat datang, " + nama + "!" + "   Ada Kejutan Nih Buat Kamu yang Maniss" + "!!!!";
      

      // Hapus inputBox aja
      document.getElementById("inputBox").remove();

      // Ambil div hasil
      let div = document.getElementById("hasil");

      // Efek ketik
      let i = 0;
      let efek = setInterval(function() {
        div.innerHTML += teks.charAt(i);
        i++;
        if (i === teks.length) {
          clearInterval(efek);
          // Setelah teks selesai ditulis, munculin tombol lanjut
          document.getElementById("lanjutBtn").style.display = "block";
        }
      }, 100);
    }

    // Enter = submit
    document.getElementById("nama").addEventListener("keypress", function(e) {
      if (e.key === "Enter") {
        mulai();
      }
    });

    function lanjut() {
      // Redirect ke halaman lain
      window.location.href = "menu.html"; 
    }
