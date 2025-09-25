function ketik (teks,targetId, speed = 100,callback = null){
    let i = 0;
    let target = 
    document.getElementById(targetId);
    if (!target) {
        console.error("Element with Id '" + targetId + "'no found.");
        return;
    }
    target.innerHTML = "";

    let efek = setInterval(function(){
        if (i <teks.length){
        target.innerHTML += teks.charAt(i);
        i++;
    } else {
        clearInterval(efek);
        if (typeof callback === "function")
            callback ();
    }
    }, speed);
}
window.onload = function( ){
    ketik("hai aku aripal siswa kelas 11","hasil 1",100, function ( ) {
        setTimeout(function ( ){
            ketik("teknik komputer jaringan   ", "hasil 2", 100, function( ){
                setTimeout(function ( ){
                    ketik("Terima Ya Hadiah Dari Akuuu", "hasil 3" , 100);
                })
            }, 2000 );

        }, 2000);
    });
}
  function lanjut() {
      // Redirect ke halaman lain
      window.location.href = "hati.html"; 
    }

