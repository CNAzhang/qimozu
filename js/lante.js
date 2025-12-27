// script.js
document.addEventListener('DOMContentLoaded', function() {
    // 导航切换功能
    const navLinks = document.querySelectorAll('nav a');
    const sections = document.querySelectorAll('.section');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // 更新活动导航链接
            navLinks.forEach(navLink => navLink.classList.remove('active'));
            this.classList.add('active');
            
            // 显示对应部分
            const targetId = this.getAttribute('href');
            sections.forEach(section => {
                section.classList.remove('active');
                if (section.id === targetId.substring(1)) {
                    section.classList.add('active');
                }
            });
        });
    });
    
    // 登录表单处理
    const loginForm = document.getElementById('login-form');
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const username = document.getElementById('username').value;
        const password = document.getElementById('password').value;
        
        if (username && password) {
            // 模拟登录过程
            const loginBtn = document.querySelector('.login-btn');
            loginBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> 登录中...';
            loginBtn.disabled = true;
            
            setTimeout(() => {
                alert(`登录成功！欢迎回来，${username}！`);
                loginBtn.innerHTML = '登录成功！';
                
                // 2秒后重置按钮
                setTimeout(() => {
                    loginBtn.innerHTML = '登录';
                    loginBtn.disabled = false;
                }, 2000);
            }, 1500);
        } else {
            alert('请输入用户名和密码！');
        }
    });
    
    // 音乐播放器功能
    const playBtn = document.getElementById('play-btn');
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    const volumeBtn = document.getElementById('volume-btn');
    const volumeSlider = document.getElementById('volume-slider');
    const progressBar = document.getElementById('progress-bar');
    const progress = document.getElementById('progress');
    const currentTimeEl = document.getElementById('current-time');
    const totalTimeEl = document.getElementById('total-time');
    const trackTitle = document.getElementById('track-title');
    const trackArtist = document.getElementById('track-artist');
    const playlist = document.getElementById('playlist');
    
    // 模拟音乐数据
    const tracks = [
        {
            title: "瓦洛兰特主题曲",
            artist: "Riot Games音乐团队",
            duration: "3:45",
            src: "#"
        },
        {
            title: "对战主题",
            artist: "Riot Games音乐团队",
            duration: "4:20",
            src: "#"
        },
        {
            title: "角色选择音乐",
            artist: "Riot Games音乐团队",
            duration: "2:50",
            src: "#"
        },
        {
            title: "胜利主题",
            artist: "Riot Games音乐团队",
            duration: "3:15",
            src: "#"
        },
        {
            title: "战斗紧张音乐",
            artist: "Riot Games音乐团队",
            duration: "5:10",
            src: "#"
        }
    ];
    
    let currentTrackIndex = 0;
    let isPlaying = false;
    let audio = new Audio(); // 创建音频对象
    
    // 初始化播放列表
    function initPlaylist() {
        playlist.innerHTML = '';
        
        tracks.forEach((track, index) => {
            const li = document.createElement('li');
            li.innerHTML = `
                <span>${track.title} - ${track.artist}</span>
                <span class="track-duration">${track.duration}</span>
            `;
            
            if (index === currentTrackIndex) {
                li.classList.add('active');
            }
            
            li.addEventListener('click', () => {
                playTrack(index);
            });
            
            playlist.appendChild(li);
        });
    }
    
    // 播放指定曲目
    function playTrack(index) {
        currentTrackIndex = index;
        
        // 更新播放列表高亮
        const playlistItems = playlist.querySelectorAll('li');
        playlistItems.forEach((item, i) => {
            if (i === index) {
                item.classList.add('active');
            } else {
                item.classList.remove('active');
            }
        });
        
        // 更新当前播放信息
        const track = tracks[index];
        trackTitle.textContent = track.title;
        trackArtist.textContent = track.artist;
        totalTimeEl.textContent = track.duration;
        
        // 模拟播放状态
        isPlaying = true;
        playBtn.innerHTML = '<i class="fas fa-pause"></i>';
        
        // 模拟进度条更新
        simulatePlayback();
    }
    
    // 模拟播放进度
    function simulatePlayback() {
        if (!isPlaying) return;
        
        const track = tracks[currentTrackIndex];
        const [minutes, seconds] = track.duration.split(':').map(Number);
        const totalSeconds = minutes * 60 + seconds;
        
        let currentSeconds = 0;
        const interval = setInterval(() => {
            if (!isPlaying) {
                clearInterval(interval);
                return;
            }
            
            currentSeconds++;
            if (currentSeconds > totalSeconds) {
                clearInterval(interval);
                playNextTrack();
                return;
            }
            
            // 更新进度条
            const progressPercent = (currentSeconds / totalSeconds) * 100;
            progress.style.width = `${progressPercent}%`;
            
            // 更新时间显示
            const currentMinutes = Math.floor(currentSeconds / 60);
            const currentSecs = currentSeconds % 60;
            currentTimeEl.textContent = `${currentMinutes}:${currentSecs < 10 ? '0' : ''}${currentSecs}`;
        }, 1000);
    }
    
    // 播放/暂停功能
    playBtn.addEventListener('click', () => {
        if (isPlaying) {
            isPlaying = false;
            playBtn.innerHTML = '<i class="fas fa-play"></i>';
        } else {
            isPlaying = true;
            playBtn.innerHTML = '<i class="fas fa-pause"></i>';
            simulatePlayback();
        }
    });
    
    // 上一曲
    prevBtn.addEventListener('click', () => {
        currentTrackIndex = (currentTrackIndex - 1 + tracks.length) % tracks.length;
        playTrack(currentTrackIndex);
    });
    
    // 下一曲
    nextBtn.addEventListener('click', () => {
        playNextTrack();
    });
    
    function playNextTrack() {
        currentTrackIndex = (currentTrackIndex + 1) % tracks.length;
        playTrack(currentTrackIndex);
    }
    
    // 音量控制
    volumeSlider.addEventListener('input', () => {
        const volume = volumeSlider.value / 100;
        
        if (volume === 0) {
            volumeBtn.innerHTML = '<i class="fas fa-volume-mute"></i>';
        } else if (volume < 0.5) {
            volumeBtn.innerHTML = '<i class="fas fa-volume-down"></i>';
        } else {
            volumeBtn.innerHTML = '<i class="fas fa-volume-up"></i>';
        }
    });
    
    volumeBtn.addEventListener('click', () => {
        if (volumeSlider.value > 0) {
            volumeSlider.value = 0;
            volumeBtn.innerHTML = '<i class="fas fa-volume-mute"></i>';
        } else {
            volumeSlider.value = 70;
            volumeBtn.innerHTML = '<i class="fas fa-volume-up"></i>';
        }
    });
    
    // 进度条点击跳转
    progressBar.addEventListener('click', (e) => {
        const rect = progressBar.getBoundingClientRect();
        const percent = (e.clientX - rect.left) / rect.width;
        progress.style.width = `${percent * 100}%`;
        
        // 更新时间显示（模拟）
        const track = tracks[currentTrackIndex];
        const [minutes, seconds] = track.duration.split(':').map(Number);
        const totalSeconds = minutes * 60 + seconds;
        const currentSeconds = Math.floor(percent * totalSeconds);
        
        const currentMinutes = Math.floor(currentSeconds / 60);
        const currentSecs = currentSeconds % 60;
        currentTimeEl.textContent = `${currentMinutes}:${currentSecs < 10 ? '0' : ''}${currentSecs}`;
    });
    
    // 初始化音乐播放器
    initPlaylist();
    playTrack(0);
    
    // 角色商店功能
    const agentsGrid = document.getElementById('agents-grid');
    const cartItems = document.getElementById('cart-items');
    const cartCount = document.getElementById('cart-count');
    const cartTotalPrice = document.getElementById('cart-total-price');
    const checkoutBtn = document.getElementById('checkout-btn');
    const gameCurrency = document.getElementById('game-currency');
    
    // 模拟角色数据
    const agents = [
        {
            id: 1,
            name: "Jett",
            role: "决斗者",
            description: "敏捷的韩国决斗者，可以使用风的力量快速移动并闪避敌人的攻击。",
            price: 1000,
            image: "https://images.unsplash.com/photo-1618331833071-1c0c6ee3d19e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80"
        },
        {
            id: 2,
            name: "Sova",
            role: "先锋",
            description: "来自俄罗斯的侦察专家，擅长使用弓箭和无人机来获取战场信息。",
            price: 1500,
            image: "https://images.unsplash.com/photo-1593305841991-05c297ba4575?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80"
        },
        {
            id: 3,
            name: "Phoenix",
            role: "决斗者",
            description: "英国明星决斗者，可以操控火焰来治疗自己、阻挡视线或攻击敌人。",
            price: 1000,
            image: "https://images.unsplash.com/photo-1511512578047-dfb367046420?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w-600&q=80"
        },
        {
            id: 4,
            name: "Sage",
            role: "守卫",
            description: "中国的治疗专家，可以治疗队友、复活友军并创造屏障来保护区域。",
            price: 1200,
            image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?ixlib=