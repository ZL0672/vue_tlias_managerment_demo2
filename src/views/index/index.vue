<script setup>
import { ref } from "vue";
import { ElMessage } from "element-plus";

const audioPlayer = ref();
const isPlaying = ref(false);
const musicSource = `${import.meta.env.BASE_URL}audio/二十二(伴奏).mp3`;

const toggleMusic = async () => {
  if (!audioPlayer.value) return;
  if (isPlaying.value) {
    audioPlayer.value.pause();
    isPlaying.value = false;
    return;
  }
  try {
    await audioPlayer.value.play();
    isPlaying.value = true;
  } catch (error) {
    ElMessage.error(`音乐播放失败：${error.message}`);
  }
};
</script>

<template>
  <section class="home-page">
    <div class="home-visual">
      <img
        class="home-image"
        src="../../assets/index.png"
        alt="教学后台功能概览图"
      />
      <span class="overview-badge">功能总览</span>
    </div>
    <div class="music-controls">
      <span>首页背景音乐</span>
      <el-button type="primary" plain @click="toggleMusic">
        <el-icon><VideoPause v-if="isPlaying" /><VideoPlay v-else /></el-icon>
        {{ isPlaying ? "暂停播放" : "播放音乐" }}
      </el-button>
      <audio
        ref="audioPlayer"
        :src="musicSource"
        loop
        preload="none"
        @pause="isPlaying = false"
        @play="isPlaying = true"
      />
    </div>
  </section>
</template>

<style scoped>
.home-page {
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
}

.home-visual {
  position: relative;
}

.home-image {
  display: block;
  width: 100%;
  height: auto;
  object-fit: contain;
}

.overview-badge {
  position: absolute;
  top: 14px;
  right: 14px;
  padding: 7px 12px;
  border-radius: 999px;
  color: #fff;
  background: rgba(33, 119, 154, 0.92);
  font-size: 13px;
  font-weight: 600;
}

.music-controls {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 12px;
  padding: 12px 4px;
  color: #606266;
}

@media (max-width: 520px) {
  .music-controls {
    justify-content: center;
  }
}
</style>
