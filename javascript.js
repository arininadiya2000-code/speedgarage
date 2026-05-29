function kirimEmail() {
    const alamatEmail = "arininadiya2000@gmail.com";
    const subjek = "Reservasi Servis Motor";
    const body = "Halo Speed Garage, saya ingin servis motor.";
    
    // Memberikan alert konfirmasi
    if(confirm("Apakah Anda ingin membuka aplikasi email untuk menghubungi kami?")) {
      window.location.href = `mailto:${alamatEmail}?subject=${encodeURIComponent(subjek)}&body=${encodeURIComponent(body)}`;
    }
}