<script setup>
import { ref, onMounted, provide, onBeforeUnmount } from 'vue';
import { useRouter } from 'vue-router';

// 音乐控制逻辑
const bgMusic = ref(null);
const musicPlaying = ref(false);
const musicVolume = ref(0.5);
const musicProgress = ref(0);

// 视频控制逻辑
const openingVideo = ref(null);
const endingVideo = ref(null);
const endingVideoVisible = ref(false);
const videoPlayed = ref(sessionStorage.getItem('videoPlayed') === 'true');
const isEndingPreloaded = ref(false);

// 初始化音乐状态
const initMusic = () => {
  const savedState = localStorage.getItem('musicState');
  if (savedState) {
    const { progress, volume, playing } = JSON.parse(savedState);
    musicVolume.value = volume;
    if (bgMusic.value) {
      bgMusic.value.volume = volume;
      bgMusic.value.currentTime = progress;
      if (playing) {
        // 自动播放处理
        const playPromise = bgMusic.value.play();
        if (playPromise !== undefined) {
          playPromise.catch(() => {
            // 自动播放被阻止时，显示播放按钮
            musicPlaying.value = false;
          });
        }
      }
    }
  }
};

// 保存音乐状态
const saveMusicState = () => {
  const state = {
    progress: bgMusic.value?.currentTime || 0,
    volume: musicVolume.value,
    playing: musicPlaying.value
  };
  localStorage.setItem('musicState', JSON.stringify(state));
};

// 全局音乐控制方法
provide('musicControls', {
  toggleMusic: () => {
    musicPlaying.value = !musicPlaying.value;
    musicPlaying.value ? bgMusic.value.play() : bgMusic.value.pause();
  },
  setVolume: (vol) => {
    musicVolume.value = vol;
    if (bgMusic.value) bgMusic.value.volume = vol;
  }
});

// 视频切换方法
const switchVideos = () => {
  if (!isEndingPreloaded.value) return;

  // 视频过渡效果
  endingVideo.value.style.opacity = '0';
  endingVideoVisible.value = true;
  void endingVideo.value.offsetHeight;
  endingVideo.value.style.opacity = '1';
  openingVideo.value.style.opacity = '0';

  endingVideo.value.play().catch(console.error);

  setTimeout(() => {
    openingVideo.value.style.display = 'none';
  }, 1000);
};

// 预加载结尾视频
const preloadEndingVideo = () => {
  endingVideo.value.load();
  endingVideo.value.oncanplaythrough = () => {
    isEndingPreloaded.value = true;
  };
};

// 视频结束处理
const onEndingVideoEnded = () => {
  endingVideoVisible.value = false;
  videoPlayed.value = true;
  sessionStorage.setItem('videoPlayed', 'true');
};

// 禁用视频控制
const disableVideoControls = (videoElement) => {
  videoElement.disablePictureInPicture = true;
  videoElement.controls = false;

  videoElement.addEventListener('contextmenu', (e) => {
    e.preventDefault();
    return false;
  });

  videoElement.addEventListener('keydown', (e) => {
    if (e.code === 'Space' || e.code === 'KeyF') {
      e.preventDefault();
    }
  });
};

// 初始化
onMounted(() => {
  // 设置音乐播放器
  bgMusic.value.volume = musicVolume.value;
  bgMusic.value.addEventListener('timeupdate', () => {
    musicProgress.value = bgMusic.value.currentTime;
  });

  // 自动播放处理
  const tryAutoPlay = () => {
    // 尝试自动播放音乐
    const musicPromise = bgMusic.value.play();
    if (musicPromise !== undefined) {
      musicPromise.catch(error => {
        console.log('自动播放被阻止，等待用户交互');
        // 添加点击事件监听
        document.addEventListener('click', () => {
          bgMusic.value.play().then(() => {
            musicPlaying.value = true;
          });
        }, { once: true });
      });
    }
  };

  if (videoPlayed.value) {
    // 非首次访问直接初始化音乐
    initMusic();
    tryAutoPlay();
  } else {
    // 首次访问通过视频播放触发
    const video = openingVideo.value;
    disableVideoControls(video);
    preloadEndingVideo();

    video.play()
      .then(() => {
        // 视频播放成功后尝试播放音乐
        tryAutoPlay();
      })
      .catch(error => {
        console.error('视频播放失败:', error);
      });
  }
});

// 保存状态
window.addEventListener('beforeunload', saveMusicState);
onBeforeUnmount(() => {
  window.removeEventListener('beforeunload', saveMusicState);
});
</script>

<template>
  <div id="app">
    <audio
      ref="bgMusic"
      loop
      :volume="musicVolume"
      src="/src/assets/bgmusic.MP3"
      class="hidden"
      @play="musicPlaying = true"
      @pause="musicPlaying = false"
    ></audio>

    <div class="main_first" v-if="!videoPlayed">
      <div class="video-container">
        <video
          ref="openingVideo"
          autoplay
          muted
          class="main_video main_opening"
          playsinline
          disablePictureInPicture
          controlsList="nodownload nofullscreen noremoteplayback"
          src="@/assets/know/kaitou.mp4"
          @contextmenu.prevent
        ></video>

        <video
          ref="endingVideo"
          muted
          class="main_video main_ending"
          playsinline
          disablePictureInPicture
          controlsList="nodownload nofullscreen noremoteplayback"
          src="@/assets/know/jiewei.mp4"
          :style="{ visibility: endingVideoVisible ? 'visible' : 'hidden' }"
          @ended="onEndingVideoEnded"
          @contextmenu.prevent
        ></video>
      </div>

      <div class="main_start_btn" @click="switchVideos"></div>
    </div>

    <router-view v-if="videoPlayed"></router-view>
  </div>
</template>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html,
body {
  width: 100%;
  height: 100%;
  overflow: hidden;
}

html {
  -webkit-user-select: none;
  -moz-user-select: none;
  -ms-user-select: none;
  user-select: none;
}

#app {
  width: 100%;
  height: 100%;
  overflow: hidden;
}

ul,
li {
  margin: 0;
  padding: 0;
  list-style: none;
}

.main_first {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 9998;
}

.main_video {
  width: 100%;
  height: 100%;
  object-fit: fill;
}

.main_start_btn {
  position: absolute;
  bottom: 3%;
  right: 3.6%;
  width: 12.3%;
  height: 13.2%;
  cursor: pointer;
}

video::-webkit-media-controls {
  display: none !important;
}

video::-webkit-media-controls-enclosure {
  display: none !important;
}

.video-container {
  position: relative;
  width: 100%;
  height: 100%;
}

.main_video {
  position: absolute;
  top: 0;
  left: 0;
  transition: opacity 1s ease-in-out;
}

.main_ending {
  opacity: 0;
  visibility: hidden;
}

.main_ending[style*='visibility: visible'] {
  visibility: visible;
}

.hidden {
  display: none;
}
</style>

<style>
/* 全局样式 */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box; /* 确保元素的内边距和边框不会影响布局 */
}
html,
body {
  width: 100%;
  height: 100%;
  overflow: hidden; /* 防止滚动条 */
}
html {
  -webkit-user-select: none; /* Safari 和 Chrome */
  -moz-user-select: none; /* Firefox */
  -ms-user-select: none; /* IE10+/Edge */
  user-select: none; /* 标准语法 */
}
#app {
  width: 100%;
  height: 100%;
  overflow: hidden;
}
ul,
li {
  margin: 0;
  padding: 0;
  list-style: none;
}
.main_first {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 9998;
}
.main_video {
  width: 100%; /* 宽度填充父容器 */
  height: 100%;
  object-fit: fill;
}
.main_start_btn {
  position: absolute;
  bottom: 3%;
  right: 3.6%;
  width: 12.3%;
  height: 13.2%;
  /* background-color: rgba(0, 0, 0, 0.5); */
  cursor: pointer;
}
/* 新增：隐藏原生控件（适用于部分浏览器） */
video::-webkit-media-controls {
  display: none !important;
}
video::-webkit-media-controls-enclosure {
  display: none !important;
}
/* 新增视频过渡动画 */
.video-container {
  position: relative;
  width: 100%;
  height: 100%;
}

.main_video {
  position: absolute;
  top: 0;
  left: 0;
  transition: opacity 1s ease-in-out;
}

.main_ending {
  opacity: 0;
  visibility: hidden;
}

.main_ending[style*='visibility: visible'] {
  visibility: visible;
}
</style>
