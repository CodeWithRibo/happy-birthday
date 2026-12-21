<script setup>
import { computed, onBeforeUnmount, onMounted, reactive, ref } from 'vue'
import gsap from 'gsap'
import { ArrowRight, Camera, ChevronLeft, ChevronRight, Sparkles, X } from 'lucide-vue-next'

const props = defineProps({
  collage: {
    type: Object,
    required: true,
  },
  recipient: {
    type: Object,
    required: true,
  },
})

const emit = defineEmits(['continue'])

const rootRef = ref(null)
const cardRefs = ref([])
const failedImages = reactive({})
const activeIndex = ref(null)

let ctx = null

const activePhoto = computed(() => {
  if (activeIndex.value === null) return null
  return props.collage.photos[activeIndex.value] ?? null
})

function openLightbox(index) {
  activeIndex.value = index
}

function closeLightbox() {
  activeIndex.value = null
}

function prevPhoto() {
  if (activeIndex.value === null) return
  const total = props.collage.photos.length
  activeIndex.value = (activeIndex.value - 1 + total) % total
}

function nextPhoto() {
  if (activeIndex.value === null) return
  const total = props.collage.photos.length
  activeIndex.value = (activeIndex.value + 1) % total
}

function handleKeydown(event) {
  if (activeIndex.value === null) return
  if (event.key === 'Escape') closeLightbox()
  else if (event.key === 'ArrowLeft') prevPhoto()
  else if (event.key === 'ArrowRight') nextPhoto()
}

onMounted(() => {
  window.addEventListener('keydown', handleKeydown)

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (prefersReduced || !rootRef.value) return

  ctx = gsap.context(() => {
    gsap.fromTo(
      rootRef.value,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' }
    )

    if (cardRefs.value.length) {
      gsap.fromTo(
        cardRefs.value,
        { opacity: 0, y: 28, scale: 0.92 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.65,
          stagger: 0.08,
          ease: 'back.out(1.35)',
          delay: 0.12,
        }
      )
    }
  }, rootRef.value)
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', handleKeydown)
  ctx?.revert()
})
</script>

<template>
  <section
    ref="rootRef"
    class="relative z-20 mx-auto flex w-full max-w-5xl flex-col items-center px-4 py-12 text-center"
    aria-label="Scrapbook Photo Collage"
  >
    <!-- Header -->
    <div
      class="mb-2 inline-flex items-center gap-1.5 rounded-full bg-pink-100/80 px-3.5 py-1 text-[11px] font-semibold tracking-widest text-pink-600 uppercase"
    >
      <Camera class="h-3.5 w-3.5" aria-hidden="true" />
      <span>Scrapbook • Chapter {{ recipient.age }}</span>
    </div>

    <h2 class="font-serif text-3xl font-bold tracking-tight text-[#4A1C32] sm:text-4xl">
      {{ collage.title }}
    </h2>

    <p class="mt-2 max-w-lg text-sm font-medium leading-relaxed text-[#7A3E5B] sm:text-base">
      {{ collage.subtitle }}
    </p>

    <!-- Polaroid Scrapbook Grid -->
    <div
      class="mt-10 grid w-full grid-cols-2 gap-6 sm:grid-cols-3 sm:gap-8"
      role="list"
      aria-label="Birthday photo memories"
    >
      <div
        v-for="(photo, index) in collage.photos"
        :key="photo.id"
        :ref="(el) => (cardRefs[index] = el)"
        :class="photo.span"
        role="listitem"
        class="flex items-center justify-center"
      >
        <button
          type="button"
          @click="openLightbox(index)"
          :aria-label="`Open photo: ${photo.caption}`"
          class="polaroid-card group relative w-full max-w-[260px] cursor-pointer rounded-2xl bg-white/95 p-2.5 pb-4 text-left shadow-xl shadow-pink-300/30 ring-1 ring-white/90 focus:outline-none focus-visible:ring-2 focus-visible:ring-pink-500 sm:p-3 sm:pb-5"
          :style="{ '--tilt': photo.rotate }"
        >
          <!-- Washi Tape Strip -->
          <div
            class="pointer-events-none absolute -top-2.5 left-1/2 z-10 h-5 w-16 -translate-x-1/2 rounded-xs opacity-85 shadow-xs backdrop-blur-xs"
            :style="{
              backgroundColor: photo.tapeColor,
              transform: `rotate(${index % 2 === 0 ? -3 : 3}deg)`,
            }"
            aria-hidden="true"
          />

          <!-- Photo Container -->
          <div
            class="relative aspect-[4/4.2] w-full overflow-hidden rounded-xl bg-gradient-to-br from-[#FFE4EC] via-[#FFF0F5] to-[#FADADD]"
          >
            <img
              v-if="photo.src && !failedImages[photo.id]"
              :src="photo.src"
              :alt="photo.caption"
              loading="lazy"
              class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              @error="failedImages[photo.id] = true"
            />

            <!-- Graceful Fallback Keepsake Placeholder -->
            <div
              v-else
              class="flex h-full w-full flex-col items-center justify-center p-3 text-center"
            >
              <div
                class="mb-2 flex h-12 w-12 items-center justify-center rounded-full border border-white bg-white/80 shadow-xs"
              >
                <Sparkles class="h-5 w-5 text-pink-400" aria-hidden="true" />
              </div>
              <span class="font-serif text-lg font-semibold italic text-rose-gold-gradient">
                #{{ photo.id }}
              </span>
              <span class="mt-0.5 text-[10px] font-medium tracking-widest text-[#7A3E5B]/70 uppercase">
                Add photo
              </span>
            </div>
          </div>

          <!-- Handwritten Caption -->
          <p class="mt-2.5 truncate px-1 text-center font-script text-xl text-[#4A1C32] sm:text-2xl">
            {{ photo.caption }}
          </p>
        </button>
      </div>
    </div>

    <!-- Continue Button -->
    <div class="mt-12">
      <button
        type="button"
        @click="emit('continue')"
        class="btn-rose-ghost inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold focus:outline-none focus-visible:ring-2 focus-visible:ring-pink-400"
      >
        <span>{{ collage.continueLabel || 'Read final note' }}</span>
        <ArrowRight class="h-4 w-4" aria-hidden="true" />
      </button>
    </div>

    <!-- Lightbox Modal -->
    <Teleport to="body">
      <Transition name="scene-fade">
        <div
          v-if="activePhoto"
          class="fixed inset-0 z-50 flex items-center justify-center bg-[#4A1C32]/55 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          :aria-label="activePhoto.caption"
          @click.self="closeLightbox"
        >
          <div
            class="glass-card relative w-full max-w-md rounded-3xl bg-white/95 p-4 pb-6 shadow-2xl"
          >
            <button
              type="button"
              @click="closeLightbox"
              aria-label="Close photo preview"
              class="absolute -top-3 -right-3 z-10 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white text-[#4A1C32] shadow-md ring-1 ring-pink-200 transition hover:bg-pink-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-pink-500"
            >
              <X class="h-4 w-4" />
            </button>

            <div
              class="relative aspect-[4/4.2] w-full overflow-hidden rounded-2xl bg-gradient-to-br from-[#FFE4EC] via-[#FFF0F5] to-[#FADADD]"
            >
              <img
                v-if="activePhoto.src && !failedImages[activePhoto.id]"
                :src="activePhoto.src"
                :alt="activePhoto.caption"
                class="h-full w-full object-cover"
                @error="failedImages[activePhoto.id] = true"
              />
              <div
                v-else
                class="flex h-full w-full flex-col items-center justify-center p-6 text-center"
              >
                <div
                  class="mb-3 flex h-16 w-16 items-center justify-center rounded-full border border-white bg-white/85 shadow-sm"
                >
                  <Sparkles class="h-7 w-7 text-pink-400" aria-hidden="true" />
                </div>
                <p class="font-serif text-2xl font-bold italic text-rose-gold-gradient">
                  Moment #{{ activePhoto.id }}
                </p>
                <p class="mt-2 text-xs text-[#7A3E5B]/80">
                  Drop your photo at <code class="rounded bg-white/70 px-1.5 py-0.5">{{ activePhoto.src }}</code>
                </p>
              </div>
            </div>

            <div class="mt-4 flex items-center justify-between gap-2 px-1">
              <button
                type="button"
                @click="prevPhoto"
                aria-label="Previous photo"
                class="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-pink-200 bg-white text-[#4A1C32] transition hover:bg-pink-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-pink-500"
              >
                <ChevronLeft class="h-4 w-4" />
              </button>

              <p class="truncate text-center font-script text-2xl text-[#4A1C32] sm:text-3xl">
                {{ activePhoto.caption }}
              </p>

              <button
                type="button"
                @click="nextPhoto"
                aria-label="Next photo"
                class="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-pink-200 bg-white text-[#4A1C32] transition hover:bg-pink-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-pink-500"
              >
                <ChevronRight class="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </Transition>
    </Teleport>
  </section>
</template>

<style scoped>
.polaroid-card {
  transform: rotate(var(--tilt, 0deg));
  transition:
    transform 0.4s cubic-bezier(0.22, 1, 0.36, 1),
    box-shadow 0.4s cubic-bezier(0.22, 1, 0.36, 1);
}

.polaroid-card:hover {
  transform: rotate(0deg) translateY(-6px) scale(1.04);
  z-index: 15;
  box-shadow:
    0 22px 40px -12px rgba(236, 72, 153, 0.28),
    0 8px 18px -6px rgba(226, 163, 150, 0.3);
}

@media (prefers-reduced-motion: reduce) {
  .polaroid-card {
    transition-duration: 0.01ms !important;
  }
}
</style>
