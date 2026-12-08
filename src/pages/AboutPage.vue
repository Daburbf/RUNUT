<script setup>
import BaseButton from '../components/BaseButton.vue'
import SectionHeading from '../components/SectionHeading.vue'
import BaseCard from '../components/BaseCard.vue'
</script>

<template>
  <div>
    <section class="mx-auto max-w-6xl px-4 py-10 sm:px-6 md:py-12 lg:py-16">
      <SectionHeading>Tentang</SectionHeading>
      <h1 class="mt-4 max-w-3xl text-3xl font-black uppercase leading-[0.95] tracking-tighter md:text-5xl lg:text-7xl lg:leading-[0.9]">
        Kenapa ada Runut?
      </h1>
      <div class="mt-6 grid gap-6 md:mt-8 md:grid-cols-2 lg:grid-cols-[7fr_5fr] lg:gap-8">
        <div class="space-y-4 text-sm leading-7 text-black/80 dark:text-white/80 lg:space-y-5 lg:text-[15px] lg:leading-8">
          <p>
            Runut adalah alat bantu untuk memeriksa pola tulisan berbahasa Indonesia.
            Cukup tempel teks, sistem akan menandai bagian yang perlu perhatian beserta saran perbaikannya.
          </p>
          <p>
            Hal yang diperiksa bersifat praktis: pengulangan kata, kalimat yang terlalu panjang,
            kalimat yang saling mirip, frasa generik yang sering muncul pada teks generatif,
            kata tidak baku, serta gaya bahasa yang tidak konsisten.
          </p>
          <p>
            Semua keputusan tetap di tangan pengguna. Setiap saran dapat diterima, ditolak,
            atau disesuaikan secara manual agar tulisan tetap terasa alami dan sesuai karakter penulis.
          </p>
          <BaseCard class="border-l-4 !border-l-[#FF3000] p-4 lg:p-5">
            <p class="text-sm leading-6 lg:leading-7">
              Visi kami sederhana: membantu mahasiswa, pelajar, dan penulis berbahasa Indonesia
              menghasilkan naskah yang rapi, efektif, dan nyaman dibaca sebelum dikumpulkan.
            </p>
          </BaseCard>
        </div>

        <div class="flex flex-col gap-4">
          <div class="border-4 border-black bg-black p-5 text-white dark:border-2 dark:border-white/20 dark:border-t-4 dark:border-t-[#FF3000] dark:bg-[#0A0A0A] md:p-6 lg:p-8">
            <p class="font-mono text-xs uppercase tracking-widest text-[#FF3000]">Prinsip</p>
            <ul class="mt-4 space-y-3 text-sm lg:space-y-4">
              <li class="flex gap-3">
                <span class="font-mono font-black text-[#FF3000]">01</span>
                <p class="leading-6">
                  <b class="uppercase">Anda yang memutuskan.</b><br />
                  <span class="text-white/60">Saran hanya rekomendasi. Terima, tolak, atau sesuaikan sendiri.</span>
                </p>
              </li>
              <li class="flex gap-3">
                <span class="font-mono font-black text-[#FF3000]">02</span>
                <p class="leading-6">
                  <b class="uppercase">Hanya menandai pola.</b><br />
                  <span class="text-white/60">Yang ditandai adalah pola yang terlihat pada teks, bukan penilaian atas penulis.</span>
                </p>
              </li>
              <li class="flex gap-3">
                <span class="font-mono font-black text-[#FF3000]">03</span>
                <p class="leading-6">
                  <b class="uppercase">Responsif.</b><br />
                  <span class="text-white/60">Tampilan menyesuaikan layar ponsel, tablet, dan laptop.</span>
                </p>
              </li>
            </ul>
          </div>

          <div class="swiss-dots border-2 border-black bg-[#F2F2F2] p-5 dark:border-white/20 dark:bg-[#080808] lg:p-6">
            <p class="font-mono text-xs uppercase tracking-widest">Mulai dari sini</p>
            <p class="mt-1 font-black uppercase tracking-tight lg:mt-2">Periksa tulisan sebelum dikumpulkan</p>
            <p class="mt-1 text-sm text-black/60 dark:text-white/60">Tempel teks, tinjau sarannya, dan lihat ringkasan hasilnya.</p>
            <BaseButton to="/analisis" class="mt-4 w-full sm:w-auto">Mulai analisis</BaseButton>
          </div>
        </div>
      </div>
    </section>

    <section class="border-t-4 border-black bg-[#F2F2F2] dark:border-t-2 dark:border-white/20 dark:bg-[#060606]">
      <div class="mx-auto max-w-6xl px-4 py-10 sm:px-6 md:py-12 lg:py-16">
        <SectionHeading>Latar Belakang</SectionHeading>
        <div class="mt-4 grid items-end gap-4 lg:mt-6 lg:grid-cols-[5fr_7fr] lg:gap-8">
          <h2 class="text-3xl font-black uppercase leading-[0.95] tracking-tighter md:text-4xl lg:text-6xl">
            Alasan Web Ini Dibuat
          </h2>
          <p class="text-sm text-black/70 dark:text-white/70 lg:pb-1 lg:text-base">
            Masalah yang sering terjadi di perkuliahan dan cara Runut membantu.
          </p>
        </div>
        <div class="mt-6 grid gap-4 md:grid-cols-2 lg:mt-8">
          <BaseCard class="p-5 md:p-6 lg:p-8">
            <p class="font-mono text-xs uppercase tracking-widest text-[#FF3000]">01 / Kondisi Saat Ini</p>
            <div class="mt-3 space-y-4 text-sm leading-7 text-black/80 dark:text-white/80 lg:mt-4 lg:text-[15px] lg:leading-8">
              <p>
                Penggunaan AI generatif semakin umum untuk menyusun laporan, esai, dan paper. Prosesnya cepat,
                tetapi di lingkungan perkuliahan hal ini menimbulkan persoalan baru.
              </p>
              <p>
                Dosen kini memeriksa indikasi penggunaan AI sebelum menilai isi tulisan. Jika sebuah naskah dinilai
                mirip hasil AI, nilainya dapat turun atau penulis diminta merevisi total.
              </p>
            </div>
          </BaseCard>
          <BaseCard class="p-5 md:p-6 lg:p-8">
            <p class="font-mono text-xs uppercase tracking-widest text-[#FF3000]">02 / Peran Runut</p>
            <div class="mt-3 space-y-4 text-sm leading-7 text-black/80 dark:text-white/80 lg:mt-4 lg:text-[15px] lg:leading-8">
              <p>
                Runut membantu penulis memeriksa naskahnya sendiri sebelum dikumpulkan. Bagian yang terdengar kaku,
                generik, atau menyerupai pola teks AI ditandai lebih awal agar dapat diperbaiki dengan bahasa sendiri.
              </p>
              <p>
                Tujuannya sederhana: gagasan tetap berasal dari penulis, Runut membantu merapikan polanya sehingga
                naskah siap dikumpulkan dengan tenang.
              </p>
            </div>
          </BaseCard>
        </div>
        <div class="mt-5 flex flex-col gap-3 sm:flex-row lg:mt-6">
          <BaseButton to="/analisis" class="w-full sm:w-auto">Periksa tulisan sekarang</BaseButton>
          <BaseButton to="/" variant="secondary" class="w-full sm:w-auto">Kembali ke beranda</BaseButton>
        </div>
      </div>
    </section>
  </div>
</template>
