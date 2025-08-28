// 'use strict';

const navbar = document.querySelector('.navbar');
const navItems = document.querySelectorAll('.nav-item');
const navItemsLinks = document.querySelectorAll('.nav-item a');
const menuIcon = document.querySelector('.menu-icon');

navItems.forEach((navItem) => {
  navItem.addEventListener('click', (e) => {
    e.preventDefault();
    // console.log(e.target.getAttribute('href'), window.location.href.split('/'));

    if (navItem.classList.contains('show')) {
      navItem.classList.remove('show');
    } else {
      navItems.forEach((navItem) => {
        navItem.classList.remove('show');
      });
      navItem.classList.add('show');
    }
  });
});

navItemsLinks.forEach((item) => {
  item.addEventListener('click', (e) => {
    e.preventDefault();
    let currentHref = window.location.href;
    let hrefArr = currentHref.split('/');
    hrefArr[hrefArr.length - 1] = e.target.getAttribute('href');
    const currentLocation = hrefArr.join('/');
    window.location.href = currentLocation;
  });
});
menuIcon.addEventListener('click', () => {
  navbar.classList.toggle('hamburger');
  navbar.classList.remove('sticky');

  if (!navbar.classList.contains('hamburger') && window.scrollY !== 0) {
    navbar.classList.add('sticky');
    menuIcon.classList.add('position');
  } else {
    menuIcon.classList.remove('position');
  }
});

const stickNav = function () {
  if (window.innerWidth <= 800 && navbar.classList.contains('hamburger')) {
    navbar.classList.remove('sticky');
  } else {
    navbar.classList.toggle('sticky', window.scrollY > 0);
  }

  if (window.scrollY > 0) {
    menuIcon.classList.add('position');
  } else {
    menuIcon.classList.remove('position');
  }

  if (navbar.classList.contains('hamburger')) {
    menuIcon.classList.remove('position');
  }
  // if (window.scrollY > 0) {
  //   navbar.classList.add('sticky');
  // } else {
  //   navbar.classList.remove('sticky');
  // }
};
// event listenr
window.addEventListener('scroll', stickNav);

// filter nav links
const filterLinks = document.querySelectorAll('.filter-nav-link');
const projects = document.querySelectorAll('.project');

function currentLink(e) {
  e.preventDefault();
  console.log('object');
  // e.preventDefault();
  const activeLink = document.querySelector('.filter-nav-link.active');
  activeLink.classList.remove('active');
  this.classList.add('active');
  projects.forEach((project) => {
    project.classList.add('hide');
    if (
      this.getAttribute('data-type') === project.getAttribute('data-type') ||
      this.getAttribute('data-type') === 'all'
    ) {
      project.classList.remove('hide');
    }
  });

  console.log(this);
}

filterLinks.forEach((filterLink) => {
  filterLink.addEventListener('click', currentLink);
});

// End of filter nav links

// video container
const videoContainer = document.querySelector('.video-container');
const playPausebtn = document.querySelector('.play-pause i');
const picInbtn = document.querySelector('.pic-in-pic span');
const fullbtn = document.querySelector('.fullscreen i');
const video = document.querySelector('video');
const progressBar = document.querySelector('.progress-bar');

const skipForward = document.querySelector('.skip-forward');
const skipBackward = document.querySelector('.skip-backward');
const currentVolume = document.querySelector('.volume i');
const volumeSlider = document.querySelector('.left input');

const playbackSpeed = document.querySelector('.playback-speed span');

const speedOptions = document.querySelector('.speed-options');
const speedOptionsAll = document.querySelectorAll('.speed-options div');

const videoTimeLine = document.querySelector('.video-timeline');
const currentTiming = document.querySelector('.current-time');
const videoDuration = document.querySelector('.video-duration');
const playBtn = document.querySelector('.play-btn ');
const xBtn = document.querySelector('.x-btn i');
let timer;

const playPause1 = function () {
  console.log(`play pause`);
  if (video.paused) {
    video.play();
  } else {
    video.pause();
  }
};

function playbtn() {
  console.log(`play`);
  playPausebtn.classList.replace('fa-play', 'fa-pause');
}

function pausebtn() {
  console.log(`pause`);

  playPausebtn.classList.replace('fa-pause', 'fa-play');
}

const formatTime = function (time) {
  let seconds = Math.floor(time % 60);
  let minutes = Math.floor(time / 60) % 60;
  let hours = Math.floor(time / 3600);

  seconds = seconds < 10 ? `0${seconds}` : seconds;
  minutes = minutes < 10 ? `0${minutes}` : minutes;
  hours = hours < 10 ? `0${hours}` : hours;

  if (hours == 0) {
    return `${minutes}:${seconds}`;
  }
  return `${hours}:${minutes}:${seconds}`;
};

const moveProgress = function (e) {
  let { currentTime, duration } = e.target;
  let percent = (currentTime / duration) * 100;
  progressBar.style.width = `${percent}%`;

  currentTiming.innerHTML = formatTime(currentTime);
  console.log(currentTime);
};

const reverseTime = function () {
  video.currentTime -= 5;
};

const forwardTime = function () {
  video.currentTime += 5;
};

// volume
function volumeState() {
  if (!currentVolume.classList.contains('fa-volume-high')) {
    video.volume = 0.5;
    currentVolume.classList.replace('fa-volume-xmark', 'fa-volume-high');
  } else {
    video.volume = 0.0;
    currentVolume.classList.replace('fa-volume-high', 'fa-volume-xmark');
  }
  volumeSlider.value = video.volume;
}

const currentVolumeRange = function (e) {
  video.volume = e.target.value * 1;
  if (video.volume === 0) {
    currentVolume.classList.replace('fa-volume-high', 'fa-volume-xmark');
  } else {
    currentVolume.classList.replace('fa-volume-xmark', 'fa-volume-high');
    video.volume = +volumeSlider.value;
  }
};
// End of volume
// speed controls
const controlSpeed = function () {
  speedOptions.classList.toggle('show');
};

function clearOptions(e) {
  if (!speedOptions.classList.contains('show')) return;
  if (
    e.target.tagName !== 'SPAN' ||
    e.target.classList === 'material-symbols-rounded'
  ) {
    speedOptions.classList.toggle('show');
  }
}

// const selectedSpeed = function(){
//   video.plabackRate =
// }

// End of speed controls

// pic mode

const requestPic = function () {
  video.requestPictureInPicture();
};
// pic mode end

// fullScrren
const fullScreen = function () {
  video.requestFullscreen();
};
// fullScrren end

// current timeLine
const currentTime = function (e) {
  let totalWidth = videoTimeLine.clientWidth;
  video.currentTime = (e.offsetX / totalWidth) * video.duration;
};

const draggleBar = function (e) {
  let width = videoTimeLine.clientWidth;
  progressBar.style.width = `${e.offsetX}px`;
  video.currentTime = (e.offsetX / width) * video.duration;
  currentTiming.textContent = formatTime(video.currentTime);
};

const showTimmer = function () {
  videoDuration.textContent = formatTime(video.duration);
};

window.addEventListener('DOMContentLoaded', showTimmer);
// current timeLine end

// hide controls
const controls = function () {
  videoContainer.classList.remove('show-controls');
};

const hideControls = function () {
  if (video.paused) return;
  timer = setTimeout(controls, 3000);
};
hideControls();

const showControls = function () {
  videoContainer.classList.add('show-controls');
  clearTimeout(timer);
  hideControls();
};

// hide controls end

// play and close

playBtn.addEventListener('click', () => {
  videoContainer.classList.add('show-videoPlayer');
});
xBtn.addEventListener('click', () => {
  videoContainer.classList.remove('show-videoPlayer');
  video.pause();
});
// play and close

playPausebtn.addEventListener('click', playPause1);
video.addEventListener('play', playbtn);
video.addEventListener('pause', pausebtn);
video.addEventListener('timeupdate', moveProgress);
skipBackward.addEventListener('click', reverseTime);
skipForward.addEventListener('click', forwardTime);
currentVolume.addEventListener('click', volumeState);
volumeSlider.addEventListener('input', currentVolumeRange);
playbackSpeed.addEventListener('click', controlSpeed);
speedOptionsAll.forEach((option) => {
  option.addEventListener('click', () => {
    console.log(option.dataset.speed);
    video.playbackRate = option.dataset.speed;
    console.log(video.playbackRate);
    speedOptions
      .querySelector('.active-option')
      .classList.remove('active-option');
    option.classList.add('active-option');
    console.log(document.querySelector('.active-option'));
  });
});
picInbtn.addEventListener('click', requestPic);
document.addEventListener('click', clearOptions);
fullbtn.addEventListener('click', fullScreen);
videoTimeLine.addEventListener('click', currentTime);
videoDuration.addEventListener('loadeddata', showTimmer);
videoTimeLine.addEventListener('mousedown', () => {
  videoTimeLine.addEventListener('mousemove', draggleBar);
});
videoContainer.addEventListener('mouseup', () => {
  videoTimeLine.removeEventListener('mousemove', draggleBar);
});
videoTimeLine.addEventListener('mousemove', (e) => {
  const currentPlace = document.querySelector('.progress-area span');
  let offsetX = e.offsetX;
  currentPlace.style.left = `${offsetX}px`;
  let totalWidth = videoTimeLine.clientWidth;
  let time = (e.offsetX / totalWidth) * video.duration;
  currentPlace.innerHTML = formatTime(time);
});
videoContainer.addEventListener('mousemove', showControls);

// end of video container
