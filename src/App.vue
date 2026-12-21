<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { birthdayConfig } from '@/config/birthday'
import AmbientParticles from '@/components/AmbientParticles.vue'
import AudioPlayerPill from '@/components/AudioPlayerPill.vue'
import BalloonLayer from '@/components/BalloonLayer.vue'
import MusicModal from '@/components/MusicModal.vue'
import SceneIntro from '@/components/SceneIntro.vue'
import SceneChatbox from '@/components/SceneChatbox.vue'
import SceneStory from '@/components/SceneStory.vue'
import SceneHero from '@/components/SceneHero.vue'
import SceneWishExtras from '@/components/SceneWishExtras.vue'
import SceneCollage from '@/components/SceneCollage.vue'
import SceneOutro from '@/components/SceneOutro.vue'

const SCENES = ['intro', 'chatbox', 'story', 'hero', 'extras', 'collage', 'outro']

const showModal = ref(true)
const currentScene = ref('intro')
const replayKey = ref(0)

// Audio State
const audioRef = ref(null)
const isPlaying = ref(false)
const isMuted = ref(false)
const hasAudioError = ref(false)
const userWantedAudio = ref(false)

const currentSceneIndex = computed(() => SCENES.indexOf(currentScene.value))
const showBalloons = computed(() =>
  ['hero', 'extras', 'collage', 'outro'].includes(currentScene.value) && !showModal.value
)

function initAudio() {
  if (audioRef.value) return
  const audio = new Audio(birthdayConfig.music.src)
  audio.loop = true
  audio.volume = birthdayConfig.music.volume ?? 0.45
  audio.addEventListener('error', () => {
    hasAudioError.value = true
    isPlaying.value = false
  })
  audioRef.value = audio
}

async function startPlayback() {
  initAudio()
  if (!audioRef.value || hasAudioError.value) return
  try {
    audioRef.value.muted = false
    isMuted.value = false
    await audioRef.value.play()
    isPlaying.value = true
  } catch {
    // Browser blocked autoplay or missing file; degrade gracefully
    isPlaying.value = false
  }
}

async function handleAcceptMusic() {
  userWantedAudio.value = true
  showModal.value = false
  currentScene.value = 'intro'
  await startPlayback()
}

function handleDeclineMusic() {
  userWantedAudio.value = false
  isMuted.value = true
  showModal.value = false
  currentScene.value = 'intro'
}

async function toggleAudio() {
  initAudio()
  if (!audioRef.value || hasAudioError.value) return

  if (!isPlaying.value) {
    userWantedAudio.value = true
    await startPlayback()
    return
  }

  isMuted.value = !isMuted.value
  audioRef.value.muted = isMuted.value
}

function goToScene(name) {
  currentScene.value = name
}

async function handleReplay() {
  replayKey.value += 1
  currentScene.value = 'intro'

  if (audioRef.value && !hasAudioError.value) {
    audioRef.value.currentTime = 0
    if (userWantedAudio.value && !isMuted.value) {
      try {
        await audioRef.value.play()
        isPlaying.value = true
      } catch {
        isPlaying.value = false
      }
    }
  }
}

onMounted(() => {
  initAudio()
})

onBeforeUnmount(() => {
  if (audioRef.value) {
    audioRef.value.pause()
    audioRef.value = null
  }
})
</script>

<template>
  <div class="bg-blush-canvas relative min-h-screen w-full overflow-x-hidden">
    <!-- Ambient Floating Bokeh, Hearts & Sparkles -->
    <AmbientParticles />

    <!-- Floating Balloons during Celebration Scenes -->
    <Transition name="scene-fade">
      <BalloonLayer v-if="showBalloons" />
    </Transition>

    <!-- Top-Left Subtle Chapter Progress Indicator -->
    <div
      v-if="!showModal"
      class="glass-card fixed top-4 left-4 z-40 flex items-center gap-2 rounded-full px-3.5 py-2 sm:top-5 sm:left-5"
      aria-label="Story progress"
    >
      <span class="font-serif text-xs font-semibold italic text-[#4A1C32]">
        {{ birthdayConfig.recipient.milestoneLabel }}
      </span>
      <div class="flex items-center gap-1" aria-hidden="true">
        <span
          v-for="(scene, idx) in SCENES"
          :key="scene"
          class="h-1.5 rounded-full transition-all duration-500"
          :class="
            idx === currentSceneIndex
              ? 'w-4 bg-pink-500'
              : idx < currentSceneIndex
                ? 'w-1.5 bg-pink-300'
                : 'w-1.5 bg-pink-200/70'
          "
        />
      </div>
    </div>

    <!-- Top-Right Persistent Audio Player Pill -->
    <AudioPlayerPill
      v-if="!showModal"
      :is-playing="isPlaying"
      :is-muted="isMuted"
      :track-title="birthdayConfig.music.title"
      :has-audio-error="hasAudioError"
      @toggle-audio="toggleAudio"
    />

    <!-- Preloader & Audio Consent Modal -->
    <MusicModal
      v-if="showModal"
      :config="birthdayConfig.modal"
      :age="birthdayConfig.recipient.age"
      @accept="handleAcceptMusic"
      @decline="handleDeclineMusic"
    />

    <!-- Sequential Storytelling Pipeline -->
    <main
      v-else
      :key="replayKey"
      class="relative z-20 flex min-h-screen w-full items-center justify-center pt-16 pb-10"
    >
      <Transition name="scene-fade" mode="out-in">
        <SceneIntro
          v-if="currentScene === 'intro'"
          :recipient="birthdayConfig.recipient"
          :intro="birthdayConfig.intro"
          @complete="goToScene('chatbox')"
        />

        <SceneChatbox
          v-else-if="currentScene === 'chatbox'"
          :chatbox="birthdayConfig.chatbox"
          @complete="goToScene('story')"
        />

        <SceneStory
          v-else-if="currentScene === 'story'"
          :lines="birthdayConfig.story"
          @complete="goToScene('hero')"
        />

        <SceneHero
          v-else-if="currentScene === 'hero'"
          :hero="birthdayConfig.hero"
          :recipient="birthdayConfig.recipient"
          @continue="goToScene('extras')"
        />

        <SceneWishExtras
          v-else-if="currentScene === 'extras'"
          :extras="birthdayConfig.extras"
          @continue="goToScene('collage')"
        />

        <SceneCollage
          v-else-if="currentScene === 'collage'"
          :collage="birthdayConfig.collage"
          :recipient="birthdayConfig.recipient"
          @continue="goToScene('outro')"
        />

        <SceneOutro
          v-else-if="currentScene === 'outro'"
          :outro="birthdayConfig.outro"
          :recipient="birthdayConfig.recipient"
          :sender="birthdayConfig.sender"
          @replay="handleReplay"
        />
      </Transition>
    </main>
  </div>
</template>
