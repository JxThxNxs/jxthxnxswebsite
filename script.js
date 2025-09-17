class Terminal {
    constructor() {
        this.commandInput = document.getElementById('command-input');
        this.output = document.getElementById('output');
        this.commandHistory = [];
        this.historyIndex = -1;
        
        this.commands = {
            'help': this.showHelp.bind(this),
            '-help': this.showHelp.bind(this),
            'sudo nano /about': this.showAbout.bind(this),
            'sudo nano /contact': this.showContact.bind(this),
            'sudo nano /projects': this.showProjects.bind(this),
            'sudo nano /skills': this.showSkills.bind(this),
            'sudo nano /experience': this.showExperience.bind(this),
            'ls': this.listFiles.bind(this),
            'clear': this.clear.bind(this),
            'whoami': this.whoami.bind(this),
            'pwd': this.pwd.bind(this),
            'date': this.date.bind(this),
            'uname': this.uname.bind(this),
            'cat /etc/os-release': this.osRelease.bind(this)
        };
        
        this.init();
    }
    
    init() {
        this.commandInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                this.executeCommand();
            } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                this.navigateHistory(-1);
            } else if (e.key === 'ArrowDown') {
                e.preventDefault();
                this.navigateHistory(1);
            }
        });
        
        // Focus input on click anywhere
        document.addEventListener('click', () => {
            this.commandInput.focus();
        });
        
        // Initial focus
        this.commandInput.focus();
    }
    
    executeCommand() {
        const command = this.commandInput.value.trim();
        if (command) {
            this.addToHistory(command);
            this.addOutput(`jxthxnxs@trackthis:~$ ${command}`, 'command');
            
            if (this.commands[command]) {
                this.commands[command]();
            } else {
                this.addOutput(`bash: ${command}: command not found`, 'error');
                this.addOutput(`Type 'help' to see available commands.`, 'info');
            }
        }
        
        this.commandInput.value = '';
        this.historyIndex = -1;
    }
    
    addToHistory(command) {
        this.commandHistory.unshift(command);
        if (this.commandHistory.length > 50) {
            this.commandHistory.pop();
        }
    }
    
    navigateHistory(direction) {
        if (direction === -1 && this.historyIndex < this.commandHistory.length - 1) {
            this.historyIndex++;
            this.commandInput.value = this.commandHistory[this.historyIndex];
        } else if (direction === 1 && this.historyIndex > -1) {
            this.historyIndex--;
            if (this.historyIndex === -1) {
                this.commandInput.value = '';
            } else {
                this.commandInput.value = this.commandHistory[this.historyIndex];
            }
        }
    }
    
    addOutput(text, className = '') {
        const outputLine = document.createElement('div');
        outputLine.className = `output-line ${className}`;
        outputLine.innerHTML = text;
        this.output.appendChild(outputLine);
        this.scrollToBottom();
    }
    
    scrollToBottom() {
        const terminalContent = document.getElementById('terminal-content');
        terminalContent.scrollTop = terminalContent.scrollHeight;
    }
    
    showHelp() {
        const helpText = `
<div class="section-content">
    <div class="section-title">TrackThisOS Command Reference</div>
    <div class="command-list">
        <div class="command-item">
            <span class="command-syntax">sudo nano /about</span>
            <span class="command-description">- View information about me</span>
        </div>
        <div class="command-item">
            <span class="command-syntax">sudo nano /contact</span>
            <span class="command-description">- Get my contact information</span>
        </div>
        <div class="command-item">
            <span class="command-syntax">sudo nano /projects</span>
            <span class="command-description">- Browse my projects and repositories</span>
        </div>
        <div class="command-item">
            <span class="command-syntax">sudo nano /skills</span>
            <span class="command-description">- View my technical skills</span>
        </div>
        <div class="command-item">
            <span class="command-syntax">sudo nano /experience</span>
            <span class="command-description">- Check my work experience</span>
        </div>
        <div class="command-item">
            <span class="command-syntax">ls</span>
            <span class="command-description">- List available sections</span>
        </div>
        <div class="command-item">
            <span class="command-syntax">clear</span>
            <span class="command-description">- Clear the terminal</span>
        </div>
        <div class="command-item">
            <span class="command-syntax">whoami</span>
            <span class="command-description">- Display current user</span>
        </div>
    </div>
</div>`;
        this.addOutput(helpText);
    }
    
    showAbout() {
        const aboutText = `
<div class="section-content">
    <div class="section-title">About Me</div>
    <p>Hello! I'm a passionate hobby developer who supposedly can't create GUIs...</p>
    <p>Well, here we are in a terminal interface because that's clearly all I know! </p>
    <br>
    <p>I specialize in:</p>
    <p>• C/C++ development</p>
    <p>• AI Training</p>
    <p>• Administrating my home lab</p>
    <p>• Minecraft Plugin development (Java)</p>
    <br>
    <p>Despite what this terminal interface might suggest, I actually enjoy</p>
    <p>creating user-friendly applications and learning new technologies.</p>
    <p>This website is just my way of embracing the stereotype! 🚀</p>
</div>`;
        this.addOutput(aboutText);
    }
    
    showContact() {
        const contactText = `
<div class="section-content">
    <div class="section-title">Contact Information</div>
    <p>🎬 Youtube: <span class="highlight">https://youtube.com/@jxthxnxs?si=MM6OpyItgR-uSh-C</span></p>
    <p>📧 Email: <span class="highlight">jxthxnxs@gmail.com</span></p>
    <p>🐙 GitHub: <span class="highlight">https://github.com/JxThxNxs</span></p>
    <p>💼 LinkedIn: <span class="highlight">Just kidding I'm unemployed'</span></p>
    <p>🌐 Website: <span class="highlight">You're already here!</span></p>
    <p>💻 Coding Discord: <span class="highlight">https://discord.gg/HgDFbz2B9e</span></p>
    <br>
    <p>Feel free to reach out for:</p>
    <p>• Group projects</p>
    <p>• Technical discussions</p>
    <p>• Project inquiries</p>
    <p>• Or just to say hello! 👋</p>
</div>`;
        this.addOutput(contactText);
    }
    
    showProjects() {
        const projectsText = `
<div class="section-content">
    <div class="section-title">My Projects</div>
    <p>Check out my work on GitHub: <span class="highlight">github.com/JxThxNxs</span></p>
    <br>
    <p>Featured Projects:</p>
    <br>
    <p>🌐 <span class="command">FR Browser</span></p>
    <p>   A really really light weight browser coded in C</p>
    <p>   Features: Light weight, Fast, Secure</p>
    <br>
    <p>🚀 <span class="command">TrackThisOS</span></p>
    <p>   Linux distribution based on Debian</p>
    <p>   Features:Really secure and fast</p>
    <br>
    <p>⚡ <span class="command">Almond Benchmark</span></p>
    <p>   High-performance CPU benchmarking tool</p>
    <p>   Features: Multi-core support, Real-time analytics, Distributed computing</p>
    <br>
    <p>Visit my GitHub profile in the contact section to explore the complete repository collection!</p>
</div>`;
        this.addOutput(projectsText);
    }
    
    showSkills() {
        const skillsText = `
<div class="section-content">
    <div class="section-title">Technical Skills</div>
    <p><span class="command">Programming Languages:</span></p>
    <p>• Python, Java, Basic, C, C++, Assembly (I dont know what I was thinking)</p>
    <br>
    <p><span class="command">Backend Technologies:</span></p>
    <p>• Just joking I code from scratch</p>
    <br>
    <p><span class="command">Databases:</span></p>
    <p>• SQL (rest is unnecessary)</p>
    <br>
    <p><span class="command">DevOps & Tools:</span></p>
    <p>• Docker, Linux</p>
    <br>
    <p><span class="command">Frontend (Yes, I can do this too!):</span></p>
    <p>• HTML/CSS, Terminal UIs (obviously) 😉</p>
</div>`;
        this.addOutput(skillsText);
    }
    
    showExperience() {
        const experienceText = `
<div class="section-content">
    <div class="section-title">Work Experience</div>
    <p><span class="command">Senior Backend Developer (in my fantasy)</span> | Company Homelessshelter | 2022 - Present</p>
    <p>• Designed and implemented scalable microservices architecture</p>
    <p>• Optimized database performance resulting in 40% faster queries</p>
    <p>• Led team of 5 unemployees in API development projects</p>
    <br>
    <p><span class="command">Backend Developer</span> | Tech Startup MyLittlePony | 2020 - 2022</p>
    <p>• Built RESTful APIs serving 100k+ daily active users</p>
    <p>• Implemented real-time features using WebSocket connections</p>
    <p>• Collaborated with frontend team (yes, we got along!) 🤝</p>
    <br>
    <p><span class="command">Junior Developer</span> | Software Problems for Solutions Inc | 2019 - 2020</p>
    <p>• Developed backend services for e-commerce platform</p>
    <p>• Learned the art of turning coffee into code ☕</p>
    <p>• Discovered my love for terminal interfaces</p>
    <p><span class="command">Everything here is a placeholder and satire because I hate writing business texts</span> </p>
</div>`;
        this.addOutput(experienceText);
    }
    
    listFiles() {
        const filesText = `
<span class="info">total 6</span>
<span class="success">drwxr-xr-x</span> 2 jxthxnxs jxthxnxs 4096 $(date +"%b %d %H:%M") <span class="highlight">about</span>
<span class="success">drwxr-xr-x</span> 2 jxthxnxs jxthxnxs 4096 $(date +"%b %d %H:%M") <span class="highlight">contact</span>
<span class="success">drwxr-xr-x</span> 2 jxthxnxs jxthxnxs 4096 $(date +"%b %d %H:%M") <span class="highlight">projects</span>
<span class="success">drwxr-xr-x</span> 2 jxthxnxs jxthxnxs 4096 $(date +"%b %d %H:%M") <span class="highlight">skills</span>
<span class="success">drwxr-xr-x</span> 2 jxthxnxs jxthxnxs 4096 $(date +"%b %d %H:%M") <span class="highlight">experience</span>
<span class="success">-rw-r--r--</span> 1 jxthxnxs jxthxnxs 1337 $(date +"%b %d %H:%M") <span class="highlight">README.md</span>`;
        this.addOutput(filesText);
    }
    
    clear() {
        this.output.innerHTML = '';
    }
    
    whoami() {
        this.addOutput('jxthxnxs');
    }
    
    pwd() {
        this.addOutput('/home/jxthxnxs');
    }
    
    date() {
        this.addOutput(new Date().toString());
    }
    
    uname() {
        this.addOutput('TrackThisOS 5.15.0-trackthis-generic #42-Ubuntu SMP Backend x86_64 x86_64 x86_64 GNU/Linux');
    }
    
    osRelease() {
        const osInfo = `NAME="TrackThisOS"
VERSION="2.1.4 LTS (Backend Developer Edition)"
ID=trackthis
ID_LIKE=ubuntu
PRETTY_NAME="TrackThisOS 2.1.4 LTS"
VERSION_ID="2.1.4"
HOME_URL="https://trackthisos.vercel.app/"
SUPPORT_URL="https://github.com/JxThxNxs"
BUG_REPORT_URL="https://github.com/JxThxNxs/issues"`;
        this.addOutput(osInfo);
    }
}

// Initialize terminal when page loads
document.addEventListener('DOMContentLoaded', () => {
    new Terminal();
});
