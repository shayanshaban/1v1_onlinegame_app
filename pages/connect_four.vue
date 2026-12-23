<template>
  <div class="min-h-screen flex items-center justify-center p-4 bg-[#0D1529]">
    <div class="w-full max-w-lg text-center">

      <!-- Main Card -->
      <div class="bg-[#111D36] rounded-2xl p-8 sm:p-12 shadow-2xl border border-[#914EFF]/20 relative overflow-hidden">

        <!-- Background Glow -->
        <div class="absolute -top-20 -right-20 w-48 h-48 bg-[#6845FF]/20 rounded-full blur-3xl"></div>
        <div class="absolute -bottom-20 -left-20 w-48 h-48 bg-[#20BFFF]/10 rounded-full blur-3xl"></div>

        <!-- Icon -->
        <div class="relative mb-8 flex justify-center">
          <div class="w-24 h-24 rounded-2xl bg-gradient-to-br from-[#6845FF] to-[#914EFF] flex items-center justify-center shadow-lg shadow-[#6845FF]/30">
            <svg
              class="w-12 h-12 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="1.5"
                d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>
        </div>

        <!-- Badge -->
        <div class="relative inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#6845FF]/10 border border-[#914EFF]/30 mb-6">
          <span class="w-2 h-2 bg-[#20BFFF] rounded-full animate-pulse"></span>
          <span class="text-sm font-medium text-[#20BFFF]">
            Something Exciting Is Coming
          </span>
        </div>

        <!-- Heading -->
        <div class="relative">
          <h1 class="text-4xl sm:text-5xl font-extrabold text-[#F5F7FF] mb-4 tracking-tight">
            Coming
            <span class="bg-gradient-to-r from-[#6845FF] to-[#20BFFF] bg-clip-text text-transparent">
              Soon
            </span>
          </h1>

          <p class="text-[#A9B5D0] text-base sm:text-lg leading-relaxed mb-8">
            We're working hard to bring you something amazing.
            Stay tuned and get ready for an exciting experience!
          </p>
        </div>

        <!-- Decorative Line -->
        <div class="relative flex items-center justify-center gap-2 mb-8">
          <div class="h-px w-12 bg-gradient-to-r from-transparent to-[#914EFF]"></div>
          <div class="w-2 h-2 rounded-full bg-[#914EFF]"></div>
          <div class="h-px w-12 bg-gradient-to-l from-transparent to-[#914EFF]"></div>
        </div>

        <!-- Footer Message -->
        <p class="relative text-sm text-[#A9B5D0]">
          Great things take time. Thanks for your patience!
        </p>

        <!-- Back Home -->
        <div class="relative mt-8">
          <NuxtLink
            to="/"
            class="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-gradient-to-r from-[#6845FF] to-[#914EFF] text-white font-semibold hover:from-[#7B52FF] hover:to-[#9D58FF] transition-all duration-200 shadow-lg shadow-[#6845FF]/20"
          >
            <svg
              class="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M15 19l-7-7 7-7"
              />
            </svg>
            Back to Home
          </NuxtLink>
        </div>

      </div>

      <!-- Copyright -->
      <p class="mt-6 text-xs text-[#A9B5D0]/50">
        © {{ new Date().getFullYear() }} All rights reserved.
      </p>

    </div>
  </div>
</template>
