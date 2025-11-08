// Fal Scanner - Main JavaScript File

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initParticleBackground();
    initAnimations();
    initInteractiveDemo();
    initPerformanceChart();
    initCounters();
});

// Particle Background using p5.js
let particles = [];
let particleCount = 100;

function initParticleBackground() {
    new p5(function(p) {
        p.setup = function() {
            let canvas = p.createCanvas(p.windowWidth, p.windowHeight);
            canvas.parent('particle-container');
            canvas.style('position', 'absolute');
            canvas.style('top', '0');
            canvas.style('left', '0');
            canvas.style('z-index', '1');
            
            // Initialize particles
            for (let i = 0; i < particleCount; i++) {
                particles.push({
                    x: p.random(p.width),
                    y: p.random(p.height),
                    vx: p.random(-0.5, 0.5),
                    vy: p.random(-0.5, 0.5),
                    size: p.random(1, 3),
                    opacity: p.random(0.3, 0.8)
                });
            }
        };

        p.draw = function() {
            p.clear();
            
            // Update and draw particles
            for (let particle of particles) {
                // Update position
                particle.x += particle.vx;
                particle.y += particle.vy;
                
                // Wrap around edges
                if (particle.x < 0) particle.x = p.width;
                if (particle.x > p.width) particle.x = 0;
                if (particle.y < 0) particle.y = p.height;
                if (particle.y > p.height) particle.y = 0;
                
                // Draw particle
                p.fill(0, 212, 170, particle.opacity * 255);
                p.noStroke();
                p.circle(particle.x, particle.y, particle.size);
            }
            
            // Draw connections
            for (let i = 0; i < particles.length; i++) {
                for (let j = i + 1; j < particles.length; j++) {
                    let dist = p.dist(particles[i].x, particles[i].y, particles[j].x, particles[j].y);
                    if (dist < 100) {
                        let alpha = p.map(dist, 0, 100, 0.3, 0);
                        p.stroke(0, 212, 170, alpha * 255);
                        p.strokeWeight(0.5);
                        p.line(particles[i].x, particles[i].y, particles[j].x, particles[j].y);
                    }
                }
            }
        };

        p.windowResized = function() {
            p.resizeCanvas(p.windowWidth, p.windowHeight);
        };
    });
}

// Initialize animations
function initAnimations() {
    // Animate hero elements
    anime({
        targets: '.hero-bg h1',
        translateY: [50, 0],
        opacity: [0, 1],
        duration: 1000,
        delay: 500,
        easing: 'easeOutExpo'
    });

    anime({
        targets: '.hero-bg p',
        translateY: [30, 0],
        opacity: [0, 1],
        duration: 800,
        delay: 800,
        easing: 'easeOutExpo'
    });

    anime({
        targets: '.hero-bg button',
        translateY: [20, 0],
        opacity: [0, 1],
        duration: 600,
        delay: 1200,
        easing: 'easeOutExpo'
    });

    // Animate feature cards
    anime({
        targets: '.card-hover',
        translateY: [30, 0],
        opacity: [0, 1],
        duration: 600,
        delay: anime.stagger(100),
        easing: 'easeOutExpo'
    });

    // Terminal typing animation
    initTerminalAnimation();
}

// Terminal animation
function initTerminalAnimation() {
    const terminal = document.getElementById('terminal-output');
    const lines = terminal.innerHTML.split('<div>');
    terminal.innerHTML = '';
    
    lines.forEach((line, index) => {
        setTimeout(() => {
            const div = document.createElement('div');
            div.innerHTML = line.replace('</div>', '');
            terminal.appendChild(div);
            
            // Add typing effect
            anime({
                targets: div,
                opacity: [0, 1],
                translateX: [-10, 0],
                duration: 300,
                easing: 'easeOutExpo'
            });
        }, index * 500);
    });
}

// Interactive Demo
function initInteractiveDemo() {
    const targetHost = document.getElementById('target-host');
    const portStart = document.getElementById('port-start');
    const portEnd = document.getElementById('port-end');
    const scanMode = document.getElementById('scan-mode');
    const enableEvade = document.getElementById('enable-evade');
    const enableVuln = document.getElementById('enable-vuln');
    const enableProxy = document.getElementById('enable-proxy');
    const startScanBtn = document.getElementById('start-scan');
    const generatedCommand = document.getElementById('generated-command');
    const copyCommandBtn = document.getElementById('copy-command');

    let isScanning = false;

    // Update generated command
    function updateCommand() {
        let command = 'fal';
        command += ` -u ${targetHost.value}`;
        command += ` -p ${portStart.value}-${portEnd.value}`;
        
        if (enableVuln.checked) command += ' --full';
        if (scanMode.value === 'syn') command += ' --stealth';
        if (enableEvade.checked) {
            command += ' --evade';
            command += ' --delay 100';
        }
        if (enableProxy.checked) command += ' --proxy http://127.0.0.1:8080';
        
        command += ' -o result.json';
        
        generatedCommand.textContent = command;
    }

    // Add event listeners
    [targetHost, portStart, portEnd, scanMode, enableEvade, enableVuln, enableProxy].forEach(element => {
        element.addEventListener('input', updateCommand);
        element.addEventListener('change', updateCommand);
    });

    // Copy command functionality
    copyCommandBtn.addEventListener('click', function() {
        navigator.clipboard.writeText(generatedCommand.textContent).then(() => {
            copyCommandBtn.textContent = '已复制!';
            setTimeout(() => {
                copyCommandBtn.textContent = '复制命令';
            }, 2000);
        });
    });

    // Start scan simulation
    startScanBtn.addEventListener('click', function() {
        if (isScanning) return;
        
        isScanning = true;
        startScanBtn.textContent = '扫描中...';
        startScanBtn.disabled = true;
        
        simulateScan();
    });

    function simulateScan() {
        const progressBar = document.getElementById('progress-bar');
        const progressText = document.getElementById('progress-text');
        const scannedPorts = document.getElementById('scanned-ports');
        const totalPorts = document.getElementById('total-ports');
        
        let progress = 0;
        const total = parseInt(portEnd.value) - parseInt(portStart.value) + 1;
        totalPorts.textContent = total;
        
        const interval = setInterval(() => {
            progress += Math.random() * 10;
            if (progress > 100) progress = 100;
            
            progressBar.style.width = progress + '%';
            progressText.textContent = Math.round(progress) + '%';
            scannedPorts.textContent = Math.round(total * progress / 100);
            
            if (progress >= 100) {
                clearInterval(interval);
                isScanning = false;
                startScanBtn.textContent = '开始扫描';
                startScanBtn.disabled = false;
                
                // Update results
                updateScanResults();
            }
        }, 100);
    }

    function updateScanResults() {
        // Simulate random open ports
        const ports = [22, 80, 443, 3306, 3389, 8080];
        const services = ['SSH', 'HTTP', 'HTTPS', 'MySQL', 'RDP', 'Tomcat'];
        
        const openPortsContainer = document.getElementById('open-ports');
        const detectedServicesContainer = document.getElementById('detected-services');
        
        // Clear existing results
        openPortsContainer.innerHTML = '';
        detectedServicesContainer.innerHTML = '';
        
        // Add random results
        const numOpen = Math.floor(Math.random() * 4) + 2;
        const openCount = document.getElementById('open-count');
        const closedCount = document.getElementById('closed-count');
        
        openCount.textContent = numOpen;
        closedCount.textContent = parseInt(totalPorts.textContent) - numOpen;
        
        for (let i = 0; i < numOpen; i++) {
            const port = ports[Math.floor(Math.random() * ports.length)];
            const service = services[Math.floor(Math.random() * services.length)];
            
            // Add port
            const portDiv = document.createElement('div');
            portDiv.className = 'bg-green-500/20 text-green-400 px-2 py-1 rounded text-xs text-center';
            portDiv.textContent = port;
            openPortsContainer.appendChild(portDiv);
            
            // Add service
            const serviceDiv = document.createElement('div');
            serviceDiv.className = 'flex justify-between text-sm';
            serviceDiv.innerHTML = `
                <span class="text-gray-400">Port ${port}</span>
                <span class="text-blue-400">${service}</span>
            `;
            detectedServicesContainer.appendChild(serviceDiv);
        }
    }

    // Initialize command
    updateCommand();
}

// Performance Chart
function initPerformanceChart() {
    const chartDom = document.getElementById('performance-chart');
    const myChart = echarts.init(chartDom);
    
    const option = {
        backgroundColor: 'transparent',
        title: {
            text: '扫描性能对比',
            textStyle: {
                color: '#e0e0e0',
                fontSize: 18
            },
            left: 'center',
            top: 20
        },
        tooltip: {
            trigger: 'axis',
            backgroundColor: 'rgba(0, 0, 0, 0.8)',
            borderColor: '#00d4aa',
            textStyle: {
                color: '#e0e0e0'
            }
        },
        legend: {
            data: ['Fal Scanner', 'Nmap', 'Masscan'],
            textStyle: {
                color: '#e0e0e0'
            },
            top: 60
        },
        grid: {
            left: '3%',
            right: '4%',
            bottom: '3%',
            top: '100px',
            containLabel: true
        },
        xAxis: {
            type: 'category',
            boundaryGap: false,
            data: ['1K', '10K', '100K', '1M', '10M'],
            axisLine: {
                lineStyle: {
                    color: '#374151'
                }
            },
            axisLabel: {
                color: '#9ca3af'
            }
        },
        yAxis: {
            type: 'value',
            name: '端口/秒',
            nameTextStyle: {
                color: '#9ca3af'
            },
            axisLine: {
                lineStyle: {
                    color: '#374151'
                }
            },
            axisLabel: {
                color: '#9ca3af'
            },
            splitLine: {
                lineStyle: {
                    color: '#374151'
                }
            }
        },
        series: [
            {
                name: 'Fal Scanner',
                type: 'line',
                data: [5000, 15000, 50000, 150000, 500000],
                lineStyle: {
                    color: '#00d4aa',
                    width: 3
                },
                itemStyle: {
                    color: '#00d4aa'
                },
                areaStyle: {
                    color: {
                        type: 'linear',
                        x: 0,
                        y: 0,
                        x2: 0,
                        y2: 1,
                        colorStops: [{
                            offset: 0, color: 'rgba(0, 212, 170, 0.3)'
                        }, {
                            offset: 1, color: 'rgba(0, 212, 170, 0.05)'
                        }]
                    }
                }
            },
            {
                name: 'Nmap',
                type: 'line',
                data: [1000, 5000, 20000, 50000, 100000],
                lineStyle: {
                    color: '#ff6b35',
                    width: 2
                },
                itemStyle: {
                    color: '#ff6b35'
                }
            },
            {
                name: 'Masscan',
                type: 'line',
                data: [2000, 8000, 30000, 80000, 200000],
                lineStyle: {
                    color: '#6b7280',
                    width: 2
                },
                itemStyle: {
                    color: '#6b7280'
                }
            }
        ]
    };
    
    myChart.setOption(option);
    
    // Resize chart on window resize
    window.addEventListener('resize', function() {
        myChart.resize();
    });
}

// Counter animations
function initCounters() {
    const counters = [
        { element: 'ports-scanned', target: 65535, suffix: '' },
        { element: 'vulns-detected', target: 1247, suffix: '' },
        { element: 'services-found', target: 892, suffix: '' },
        { element: 'speed-stat', target: 500000, suffix: '' },
        { element: 'accuracy-stat', target: 99.7, suffix: '' },
        { element: 'networks-stat', target: 15, suffix: '' },
        { element: 'users-stat', target: 10000, suffix: '' }
    ];
    
    // Animate counters when they come into view
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = counters.find(c => c.element === entry.target.id);
                if (counter && !entry.target.classList.contains('animated')) {
                    animateCounter(counter);
                    entry.target.classList.add('animated');
                }
            }
        });
    });
    
    counters.forEach(counter => {
        const element = document.getElementById(counter.element);
        if (element) {
            observer.observe(element);
        }
    });
}

function animateCounter(counter) {
    const element = document.getElementById(counter.element);
    const obj = { value: 0 };
    
    anime({
        targets: obj,
        value: counter.target,
        duration: 2000,
        easing: 'easeOutExpo',
        update: function() {
            if (counter.element === 'accuracy-stat') {
                element.textContent = obj.value.toFixed(1);
            } else if (counter.target >= 1000) {
                element.textContent = Math.round(obj.value).toLocaleString();
            } else {
                element.textContent = Math.round(obj.value);
            }
        }
    });
}

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add scroll effect to navigation
window.addEventListener('scroll', function() {
    const nav = document.querySelector('nav');
    if (window.scrollY > 100) {
        nav.classList.add('bg-gray-900/95');
        nav.classList.remove('bg-gray-900/90');
    } else {
        nav.classList.add('bg-gray-900/90');
        nav.classList.remove('bg-gray-900/95');
    }
});

// Add hover effects to cards
document.querySelectorAll('.card-hover').forEach(card => {
    card.addEventListener('mouseenter', function() {
        anime({
            targets: this,
            scale: 1.02,
            duration: 300,
            easing: 'easeOutQuad'
        });
    });
    
    card.addEventListener('mouseleave', function() {
        anime({
            targets: this,
            scale: 1,
            duration: 300,
            easing: 'easeOutQuad'
        });
    });
});

// Terminal cursor animation
setInterval(() => {
    const terminalLines = document.querySelectorAll('#terminal-output > div');
    if (terminalLines.length > 0) {
        const lastLine = terminalLines[terminalLines.length - 1];
        if (!lastLine.querySelector('.cursor')) {
            const cursor = document.createElement('span');
            cursor.className = 'cursor';
            cursor.textContent = '█';
            cursor.style.animation = 'blink 1s infinite';
            lastLine.appendChild(cursor);
        }
    }
}, 100);

// Add CSS for cursor blink
const style = document.createElement('style');
style.textContent = `
    @keyframes blink {
        0%, 50% { opacity: 1; }
        51%, 100% { opacity: 0; }
    }
`;
document.head.appendChild(style);