<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Pembayaran - KanvasSuara</title>
    <!-- Path disesuaikan menuju file CSS Tailwind Anda -->
    <link href="../dist/output.css" rel="stylesheet">
    <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">
    
    <!-- SweetAlert2 CDN -->
    <script src="https://cdn.jsdelivr.net/npm/sweetalert2@11"></script>
    
    <style>
        /* Desain Kustom SweetAlert2: Transparan, Blur, & Gradasi Halus */
        .swal2-popup-custom {
            background: linear-gradient(135deg, rgba(22, 22, 26, 0.7) 0%, rgba(15, 15, 17, 0.9) 100%) !important;
            backdrop-filter: blur(20px) !important;
            -webkit-backdrop-filter: blur(20px) !important;
            border: 1px solid rgba(228, 63, 90, 0.2) !important; /* Border pink transparan */
            border-radius: 28px !important;
            box-shadow: 0 20px 50px rgba(0, 0, 0, 0.5), 0 0 30px rgba(228, 63, 90, 0.1) !important;
            padding: 2.5rem 1.5rem !important;
        }
        .swal2-title-custom {
            font-family: 'Plus Jakarta Sans', sans-serif !important;
            font-weight: 800 !important;
            font-size: 1.25rem !important;
            letter-spacing: -0.025em !important;
            color: #ffffff !important;
        }
        .swal2-html-custom {
            font-family: 'Plus Jakarta Sans', sans-serif !important;
            font-weight: 500 !important;
            font-size: 0.875rem !important;
            color: #9ca3af !important; /* Gray-400 */
            line-height: 1.6 !important;
        }
        .swal2-confirm-custom {
            font-family: 'Plus Jakarta Sans', sans-serif !important;
            font-weight: 700 !important;
            font-size: 0.75rem !important;
            letter-spacing: 0.05em !important;
            text-transform: uppercase !important;
            padding: 1rem 2rem !important;
            border-radius: 14px !important;
            box-shadow: 0 10px 20px rgba(228, 63, 90, 0.2) !important;
            transition: all 0.2s ease-in-out !important;
        }
        .swal2-confirm-custom:hover {
            transform: translateY(-2px) !important;
            box-shadow: 0 12px 24px rgba(228, 63, 90, 0.35) !important;
        }
    </style>
</head>
<body class="bg-[#0F0F11] text-white font-sans antialiased min-h-screen flex flex-col justify-between">

    <!-- NAVBAR -->
    <nav class="border-b border-gray-900 bg-[#0F0F11]/90 backdrop-blur-md sticky top-0 z-50">
        <div class="flex items-center justify-between h-20 px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
            <div class="flex items-center gap-3">
              <a href="/" class="flex items-center gap-3 group">
                        <img src="/assets/img/logo.png" alt="Logo KanvasSuara"
                            class="object-contain w-8 h-8 transition duration-300 group-hover:scale-105">

                        <span
                            class="text-sm font-bold tracking-widest text-white transition sm:text-lg group-hover:text-gray-200">KANVAS<span
                                class="text-brand-primary">SUARA</span></span>
                    </a>
            </div>
            <a href="./checkout.html" class="text-xs text-gray-400 transition hover:text-white">← Kembali ke Data Pemesan</a>
        </div>
    </nav>

    <!-- MAIN CONTAINER -->
    <main class="w-full max-w-6xl px-4 py-10 mx-auto space-y-8">
        
        <!-- STEP PROGRESS TRACKER -->
        <div class="flex items-center justify-between max-w-xl pb-4 mx-auto text-xs font-bold tracking-wider uppercase text-gray-650">
            <div class="flex items-center gap-2 text-brand-primary">
                <span class="w-6 h-6 rounded-full bg-brand-primary/10 border border-brand-primary flex items-center justify-center text-[10px]">1</span>
                <span>Detail</span>
            </div>
            <div class="flex-grow h-0.5 bg-brand-primary/20 mx-4"></div>
            <div class="flex items-center gap-2 text-brand-primary">
                <span class="w-6 h-6 rounded-full bg-brand-primary/10 border border-brand-primary flex items-center justify-center text-[10px]">2</span>
                <span>Data Pemesan</span>
            </div>
            <div class="flex-grow h-0.5 bg-brand-primary/20 mx-4"></div>
            <div class="flex items-center gap-2 text-white">
                <span class="w-6 h-6 rounded-full bg-brand-primary flex items-center justify-center text-[10px] text-white shadow-lg shadow-brand-primary/20">3</span>
                <span>Pembayaran</span>
            </div>
        </div>

        <div class="grid grid-cols-1 gap-8 lg:grid-cols-3">
            
            <!-- KOLOM KIRI: PILIHAN METODE PEMBAYARAN -->
            <div class="space-y-6 lg:col-span-2">
                
                <!-- METODE 1: QRIS -->
                <div class="bg-[#16161a] border border-gray-900 rounded-3xl p-6 md:p-8 space-y-6">
                    <div class="flex items-center justify-between">
                        <div class="space-y-1">
                            <h2 class="text-lg font-extrabold tracking-tight">Metode E-Wallet / QRIS</h2>
                            <p class="text-xs text-brand-muted">Verifikasi otomatis cepat dalam 1-2 menit setelah pembayaran terdeteksi.</p>
                        </div>
                        <span class="bg-brand-primary/10 text-brand-primary border border-brand-primary/30 text-[9px] px-2.5 py-1 rounded-md font-bold uppercase tracking-wider">Rekomendasi</span>
                    </div>

                    <!-- Kotak QRIS -->
                    <label id="method-qris" onclick="highlightMethod('qris')" class="flex items-center justify-between p-4 bg-[#0F0F11] border-2 border-brand-primary rounded-2xl cursor-pointer transition">
                        <div class="flex items-center gap-4">
                            <div class="flex items-center justify-center w-10 h-10 text-xs font-extrabold text-black bg-white shadow select-none rounded-xl">QRIS</div>
                            <div>
                                <p class="text-xs font-bold text-white">QRIS (GoPay, OVO, Dana, LinkAja)</p>
                                <p class="text-[10px] text-brand-muted mt-0.5">Dukung seluruh aplikasi bank & e-wallet Indonesia</p>
                            </div>
                        </div>
                        <input type="radio" id="radio-qris" name="payment_method" checked class="text-brand-primary focus:ring-0 bg-[#0F0F11] border-gray-750">
                    </label>
                </div>

                <!-- METODE 2: VIRTUAL ACCOUNT -->
                <div class="bg-[#16161a] border border-gray-900 rounded-3xl p-6 md:p-8 space-y-4">
                    <div class="space-y-1">
                        <h2 class="text-lg font-extrabold tracking-tight">Virtual Account / Transfer Bank</h2>
                        <p class="text-xs text-brand-muted">Salin nomor VA dan bayar via mobile banking atau ATM terdekat.</p>
                    </div>

                    <div class="space-y-3">
                        <!-- BCA VA -->
                        <label id="method-bca" onclick="highlightMethod('bca')" class="flex items-center justify-between p-4 bg-[#0F0F11] border border-gray-850 hover:border-brand-primary/50 rounded-2xl cursor-pointer transition">
                            <div class="flex items-center gap-4">
                                <div class="w-10 h-10 bg-[#16161a] rounded-xl border border-gray-850 flex items-center justify-center text-white font-bold text-[10px]">BCA</div>
                                <p class="text-xs font-bold text-white">BCA Virtual Account</p>
                            </div>
                            <input type="radio" id="radio-bca" name="payment_method" class="text-brand-primary focus:ring-0 bg-[#0F0F11] border-gray-750">
                        </label>

                        <!-- Mandiri VA -->
                        <label id="method-mandiri" onclick="highlightMethod('mandiri')" class="flex items-center justify-between p-4 bg-[#0F0F11] border-gray-850 hover:border-brand-primary/50 rounded-2xl cursor-pointer transition">
                            <div class="flex items-center gap-4">
                                <div class="w-10 h-10 bg-[#16161a] rounded-xl border border-gray-850 flex items-center justify-center text-white font-bold text-[10px]">LIVIN</div>
                                <p class="text-xs font-bold text-white">Mandiri Virtual Account</p>
                            </div>
                            <input type="radio" id="radio-mandiri" name="payment_method" class="text-brand-primary focus:ring-0 bg-[#0F0F11] border-gray-750">
                        </label>
                    </div>
                </div>
            </div>

            <!-- KOLOM KANAN: TOTAL INVOICE & TOMBOL SELESAI -->
            <div class="space-y-6">
                <div class="bg-[#16161a] border border-gray-900 rounded-3xl p-6 space-y-6 lg:sticky lg:top-24 shadow-2xl">
                    <h3 class="pb-3 text-xs font-bold tracking-wider text-white uppercase border-b border-gray-900">Total Invoice</h3>

                    <!-- Timer Countdown (Monospace agar angka tidak goyang saat berubah) -->
                    <div class="bg-[#0F0F11] border border-brand-primary/10 p-3.5 rounded-xl text-center space-y-1">
                        <p class="text-[10px] text-brand-muted uppercase tracking-wider font-semibold">Selesaikan Pembayaran Dalam</p>
                        <p id="countdown" class="font-mono text-lg font-black tracking-widest text-brand-primary">14:59</p>
                    </div>

                    <!-- Rincian Biaya -->
                    <div class="space-y-3 text-xs text-gray-350">
                        <div class="flex justify-between">
                            <span>Kode Transaksi</span>
                            <span class="font-mono font-medium tracking-wider text-white">TX-20260716-00891</span>
                        </div>
                        <div class="flex justify-between">
                            <span>Subtotal Tiket (1x)</span>
                            <span class="font-medium text-white">IDR 200.000</span>
                        </div>
                        <div class="flex justify-between">
                            <span>Biaya Layanan Web</span>
                            <span class="font-medium text-white">IDR 2.000</span>
                        </div>
                        <div class="flex items-center justify-between pt-4 text-xs font-extrabold text-white border-t border-gray-900">
                            <span>Total Bayar</span>
                            <span class="text-lg font-extrabold tracking-tight text-brand-primary">IDR 202.000</span>
                        </div>
                    </div>

                    <!-- Tombol Konfirmasi dengan trigger Pop-Up Swal Sukses -->
                    <button type="button" onclick="triggerSuccessAlert()" class="block w-full py-4 text-xs font-bold tracking-widest text-center text-white uppercase transition shadow-lg bg-brand-primary hover:bg-opacity-95 rounded-xl shadow-brand-primary/20">
                        Konfirmasi & Bayar Sekarang →
                    </button>
                </div>
            </div>

        </div>

    </main>

    <!-- FOOTER -->
    <footer class="border-t border-gray-900 bg-[#0F0F11] py-8 text-center text-xs text-brand-muted">
        <p>&copy; 2026 KANVASSUARA Platform. Hak Cipta Dilindungi.</p>
    </footer>

    <!-- INTERACTIVE JAVASCRIPT -->
    <script>
        // Simulasi Hitung Mundur Waktu Bayar (15 Menit)
        let timeInMinutes = 15;
        let time = timeInMinutes * 60;
        const countdownEl = document.getElementById('countdown');

        setInterval(function() {
            let minutes = Math.floor(time / 60);
            let seconds = time % 60;
            seconds = seconds < 10 ? '0' + seconds : seconds;
            minutes = minutes < 10 ? '0' + minutes : minutes;
            countdownEl.textContent = `${minutes}:${seconds}`;
            if(time > 0) {
                time--;
            } else {
                countdownEl.textContent = "EXPIRED";
            }
        }, 1000);

        // Fungsi visual pilihan pembayaran aktif
        function highlightMethod(selected) {
            const listMethods = ['qris', 'bca', 'mandiri'];
            
            listMethods.forEach(method => {
                const element = document.getElementById(`method-${method}`);
                const radio = document.getElementById(`radio-${method}`);
                
                if (method === selected) {
                    element.classList.add('border-brand-primary', 'border-2');
                    element.classList.remove('border-gray-850');
                    radio.checked = true;
                } else {
                    element.classList.remove('border-brand-primary', 'border-2');
                    element.classList.add('border-gray-850');
                    radio.checked = false;
                }
            });
        }

        // SWAL GRADIENT, GLASSMORPHISM, & DIRECT REDIRECT KE ETICKET
        function triggerSuccessAlert() {
            Swal.fire({
                title: 'Pembayaran Berhasil!',
                text: 'E-Ticket Anda sukses diterbitkan dan siap digunakan untuk masuk ke lokasi acara.',
                icon: 'success',
                iconColor: '#E43F5A', 
                showConfirmButton: true,
                confirmButtonText: 'Buka E-Ticket Saya →',
                background: 'rgba(22, 22, 26, 0.7)', /* Background fallback */
                color: '#ffffff',
                backdrop: 'rgba(15, 15, 17, 0.8) blur(12px)', /* Efek blur layar belakang */
                customClass: {
                    popup: 'swal2-popup-custom',
                    title: 'swal2-title-custom',
                    htmlContainer: 'swal2-html-custom',
                    confirmButton: 'swal2-confirm-custom bg-brand-primary text-white border-0'
                },
                buttonsStyling: false /* Nonaktifkan styling bawaan Swal agar css custom kita bekerja */
            }).then((result) => {
                if (result.isConfirmed) {
                    // Berpindah langsung ke eticket.html
                    window.location.href = './eticket.html';
                }
            });
        }
    </script>
</body>
</html>