
// --- START: Original Boot Sequence and UI Logic (Unchanged) ---
        const promptMessage = document.getElementById('prompt-message');
        const codeContainer = document.getElementById('code-container');
        const codeBlock = document.getElementById('code-block');
        const finalSequence = document.getElementById('final-sequence-container');
        const fuiContainer = document.getElementById('fui-container');
        const progressBar = document.getElementById('progress-bar');
        const progressPercent = document.getElementById('progress-percent');
        let hasRunOnce = false; 
        let clockInterval, barsInterval;

        const codeLines = ['Booting Sentinel OS v4.2...','Kernel version: 5.8.0-rc7-sentinel','Initializing system hardware interfaces...',' [OK] CPU: Quantum Core Processor @ 8.2 GHz',' [OK] Memory: 512GB DDR5 ECC RAM',' [OK] Storage: 4x 16TB NVMe Array (RAID 0)',' [OK] Network: 100GbE Fiber Interface',' ','Loading core modules...','   [+] module_security.sys -> Loaded','   [+] module_network.sys -> Loaded','   [+] module_quantum_cpu.sys -> Loaded','   [+] module_io.sys -> Loaded','   [+] module_crypto.sys -> Loaded','All modules loaded successfully.',' ','Starting system services...','   [*] Starting NetworkManager...','   [*] Starting CryptoDaemon...','   [*] Starting Firewall (UFW)...','   [*] Starting SSHD...','System services are now running.',' ','Connecting to global network backbone...','Attempting connection to node [zur-h-15]...','Handshake initiated...','Server public key received.','Encrypting session with AES-4096...',' [SECURE] Connection to [zur-h-15] established.',' ','Authenticating user credentials...','Biometric scan required...','...','Identity confirmed: OPERATOR_7','Access level granted: ROOT_ADMINISTRATOR',' ','Fetching remote data streams...','   [DOWNLOAD] Package: intel_stream_alpha.dat (1.2 GB)','   [DOWNLOAD] Package: geo_data_pacific.dat (4.8 GB)','All data streams synchronized.',' ','Running system diagnostics...','   [TEST] CPU stress test: PASSED','   [TEST] Memory integrity check: PASSED','System health: 100% OPERATIONAL',' ','Decompiling target executable: project_chimera.exe','   [INFO] Analyzing PE header...','   [SUCCESS] Decompilation complete. Output: chimera.asm',' ','Scanning local network for vulnerabilities...','   [SCAN] Host 192.168.1.1 (Gateway): 2 open ports (80, 443)','   [WARN] Host 192.168.1.102 (IoT-Device): Outdated firmware detected!',' ','Establishing final secure tunnel...','Routing traffic through proxies: Tokyo -> Frankfurt -> London','Tunnel is active and encrypted.',' ','Final checks complete.','System is fully operational and secure.','Welcome, Operator_7.','Awaiting your command... ',' ','END_OF_BOOT_SEQUENCE'];
        let lineIndex = 0;

        function typeWriter() {
            if (lineIndex < codeLines.length) {
                codeBlock.innerHTML += codeLines[lineIndex] + '\n';
                codeContainer.scrollTop = codeContainer.scrollHeight;
                lineIndex++;
                setTimeout(typeWriter, 50);
            } else {
                setTimeout(showFinalSequence, 1000);
            }
        }
        function updateClock() { const clock = document.getElementById('fui-clock'); if (clock) clock.textContent = new Date().toTimeString().split(' ')[0]; }
        function animateBars() { document.querySelectorAll('.bar-inner').forEach(bar => { bar.style.width = `${Math.floor(Math.random() * 80) + 10}%`; }); }
        function createKeyboard() { const layout = [["`","1","2","3","4","5","6","7","8","9","0","-","=","Backspace"],["Tab","Q","W","E","R","T","Y","U","I","O","P","[","]","\\"],["CapsLock","A","S","D","F","G","H","J","K","L",";","'","Enter"],["Shift","Z","X","C","V","B","N","M",",",".","/","ShiftR"],["Control","Alt"," ","AltGraph","ControlR"]]; const codeMap = {"`":"Backquote","1":"Digit1","2":"Digit2","3":"Digit3","4":"Digit4","5":"Digit5","6":"Digit6","7":"Digit7","8":"Digit8","9":"Digit9","0":"Digit0","-":"Minus","=":"Equal",Backspace:"Backspace",Tab:"Tab",Q:"KeyQ",W:"KeyW",E:"KeyE",R:"KeyR",T:"KeyT",Y:"KeyY",U:"KeyU",I:"KeyI",O:"KeyO",P:"KeyP","[":"BracketLeft","]":"BracketRight","\\":"Backslash",CapsLock:"CapsLock",A:"KeyA",S:"KeyS",D:"KeyD",F:"KeyF",G:"KeyG",H:"KeyH",J:"KeyJ",K:"KeyK",L:"KeyL",";":"Semicolon","'":"Quote",Enter:"Enter",Shift:"ShiftLeft",Z:"KeyZ",X:"KeyX",C:"KeyC",V:"KeyV",B:"KeyB",N:"KeyN",M:"KeyM",",":"Comma",".":"Period","/":"Slash",ShiftR:"ShiftRight",Control:"ControlLeft",Alt:"AltLeft"," ":"Space",AltGraph:"AltRight",ControlR:"ControlRight"}; const container = document.getElementById('keyboard-layout'); container.innerHTML = ''; layout.forEach(row=>{const r=document.createElement('div');r.className='key-row';row.forEach(key=>{const k=document.createElement('div');k.className='key';k.textContent=key===" "?"":key;k.dataset.key=codeMap[key];if(key.length>1&&key!==" ")k.style.flexGrow='2';if(key===" ")k.style.flexGrow='8';r.appendChild(k);});container.appendChild(r);});}
        function createSphere() { const container = document.getElementById('sphere-rings'); if (!container) return; container.innerHTML = ''; for (let i = 0; i < 10; i++) { const ring = document.createElement('div'); ring.className = 'ring'; ring.style.transform = `rotateY(${i * 18}deg)`; container.appendChild(ring); } }
        function initNetworkMap() { /* ... Original network map code ... */ }
        
        function showFinalSequence() {
            codeContainer.style.opacity = '0';
            setTimeout(() => {
                codeContainer.style.display = 'none';
                document.body.classList.add('loading-active');
                finalSequence.style.display = 'flex';
                startProgressBar();
            }, 500);
        }

        function startProgressBar() {
            let progress = 0;
            const progressInterval = setInterval(() => {
                if (progress >= 100) {
                    clearInterval(progressInterval);
                    progressPercent.textContent = '100%';
                    setTimeout(() => {
                        document.body.classList.remove('loading-active');
                        finalSequence.style.display = 'none';
                        fuiContainer.classList.add('visible');
                        
                        updateClock(); animateBars();
                        if(clockInterval)clearInterval(clockInterval); if(barsInterval)clearInterval(barsInterval);
                        clockInterval = setInterval(updateClock, 1000);
                        barsInterval = setInterval(animateBars, 2000);
                        initNetworkMap();
                        
                        // Call to render initial folders and start new effect
                        renderFolders(); 
                        // قائمة الألوان للفصل بين السطور
const myColors = ['#0a9615','#ffff00',  '#ff003c' ];

setInterval(() => {
    const hackerBox = document.getElementById('hacker-effect-output');
    const line = document.createElement('div');
    
    // اختيار نص عشوائي
    line.textContent = "> " + "ACCESSING_DATA_STREAM_" + Math.floor(Math.random() * 9999);
    
    // --- هنا عملية "فصل" الألوان ---
    const randomColor = myColors[Math.floor(Math.random() * myColors.length)];
    line.style.color = randomColor; // كل سطر يأخذ لوناً مختلفاً
    line.style.textShadow = `0 0 5px ${randomColor}`;
    
    hackerBox.appendChild(line);
    if (hackerBox.childNodes.length > 20) hackerBox.removeChild(hackerBox.firstChild);
}, 1000);

                    }, 500);
                } else {
                    progress++;
                    progressBar.style.width = `${progress}%`;
                    progressPercent.textContent = `${progress}%`;
                }
            }, 50);
        }
        
        function startSequence() {
            if (hasRunOnce) return;
            hasRunOnce = true;
            promptMessage.style.display = 'none';
            codeContainer.style.opacity = '1';
            typeWriter();
        }

        document.addEventListener('DOMContentLoaded', () => { 
            createKeyboard(); 
            createSphere(); 
        });
        window.addEventListener('keydown', (event) => {
            if (event.code === 'Enter' && !hasRunOnce) startSequence();
            const el = document.querySelector(`.key[data-key="${event.code}"]`);
            if (el) el.classList.add('active');
        });
        window.addEventListener('keyup', (event) => {
            const el = document.querySelector(`.key[data-key="${event.code}"]`);
            if (el) el.classList.remove('active');
        });
        window.addEventListener('click', () => { if (!hasRunOnce) startSequence(); });
        // --- END: Original Boot Sequence and UI Logic ---



        // --- START: Interactive File Browser, Popup & Hacker Effect Logic ---
        
        const hackingProjectFiles = {
            "وصفات ذكية.html": `<!DOCTYPE html>
<html lang="ar" dir="rtl">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>وصفات ذكية</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            margin: 0;
            padding: 0;
            color: #333;
            animation: fadeIn 1s ease;
            position: relative;
        }
        @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
        }
        .background {
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background-image: url('m4.jpg');
            background-size: cover;
            background-position: center;
            background-repeat: no-repeat;
            opacity: 1;
            z-index: -1;
        }
        header {
            background-color: rgba(76, 175, 80, 0.7);
            color: white;
            padding: 20px;
            text-align: center;
            box-shadow: 0 2px 10px rgba(0, 0, 0, 0.2);
            position: relative;
        }
        nav a {
            margin: 0 15px;
            color: white;
            text-decoration: none;
            font-size: 18px;
            transition: color 0.3s;
        }
        nav a:hover {
            color: #ffeb3b;
        }
        .intro {
            padding: 40px 20px;
            text-align: center;
            background-color: rgba(233, 245, 233, 0.7);
            border-radius: 10px;
            box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
            margin: 20px auto;
            max-width: 600px;
        }
        #recipe-search {
            padding: 10px;
            width: 80%;
            border: 1px solid #ccc;
            border-radius: 5px;
            margin-top: 20px;
            font-size: 16px;
        }
        .recipes {
            padding: 20px;
        }
        #recipe-list {
            display: flex;
            flex-wrap: wrap;
            justify-content: center;
            background-color: rgba(255, 255, 255, 0.9);
            border-radius: 10px;
            padding: 20px;
            box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
            margin: 20px;
        }
        .recipe-card {
            background: rgba(255, 255, 255, 0.8);
            border-radius: 12px;
            box-shadow: 0 8px 16px rgba(0, 0, 0, 0.2);
            width: 300px;
            margin: 15px;
            padding: 20px;
            text-align: center;
        }
        .search-button {
            margin-top: 15px;
            padding: 12px 25px;
            font-size: 18px;
            font-weight: bold;
            background: linear-gradient(45deg, #4CAF50, #81C784);
            color: white;
            border: none;
            border-radius: 30px;
            cursor: pointer;
            transition: all 0.3s ease;
            box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
            text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.4);
        }
        .search-button:hover {
            background: linear-gradient(45deg, #81C784, #4CAF50);
            box-shadow: 0 6px 20px rgba(0, 0, 0, 0.4);
            transform: scale(1.05);
        }
        .recipe-card h3 {
            margin-top: 0;
            font-size: 1.5em;
            color: #4CAF50;
        }
        footer {
            background-color: rgba(51, 51, 51, 0.7);
            color: white;
            text-align: center;
            padding: 15px;
            margin-top: 20px;
            box-shadow: 0 -2px 10px rgba(0, 0, 0, 0.2);
        }
        #logoutBtn {
            position: absolute;
            top: 20px;
            right: 20px;
            padding: 10px 15px;
            background-color: #f44336;
            color: white;
            border: none;
            border-radius: 5px;
            cursor: pointer;
            transition: background-color 0.3s;
            box-shadow: 0 2px 10px rgba(0, 0, 0, 0.2);
            border: 2px solid black;
        }
        #logoutBtn:hover {
            background-color: red;
        }
        #error-message {
            color: red;
            display: none;
            margin-top: 10px;
        }
    <\/style>
</head>
<body>
    <div class="background" height="100%"></div>
    <header>
        <h1>وصفات الطعام الذكي</h1>
        <nav>
            <a href="الرئيسية.html">الرئيسية</a>
            <a href="وصفات%20ذكية.html">وصفات ذكية</a>
        </nav>
        <button id="logoutBtn" onclick="logout()">تسجيل خروج</button>
    </header>
    <main>
        <section class="intro">
            <h2>أدخل المكونات المتوفرة لديك</h2>
            <input type="text" id="recipe-search" placeholder="أدخل المكونات المتوفرة هنا..." onkeydown="checkEnter(event)">
            <p id="error-message">يرجى إدخال مكونات للبحث.</p>
            <button class="search-button" onclick="filterRecipes()">بحث</button>
            <p>افصل بين المكونات بفاصلة (،)</p>
        </section>
        <section class="recipes">
            <div id="recipe-list" style="display: none;"></div>
        </section>
    </main>
    <script>
        window.onload = function () {
            let isLoggedIn = localStorage.getItem("isLoggedIn") === "true";
            if (!isLoggedIn) {
                alert("يرجى تسجيل الدخول للوصول إلى الوصفات الذكية.");
                window.location.href = "loginBtn.html";
            } else {
                document.getElementById('logoutBtn').style.display = 'block';
            }
        };
        function logout() {
            localStorage.setItem("isLoggedIn", "false");
            window.location.href = "loginBtn.html";
        }
        const apiKey = 'd093b9cd78864a0a8ffb3b5f0db0a15c';
        const apiUrl = 'https://api.spoonacular.com/recipes/findByIngredients';
        function checkEnter(event) {
            if (event.key === 'Enter') {
                filterRecipes();
            }
        }
        async function translateIngredients(ingredients) {
            const translated = [];
            for (const ingredient of ingredients) {
                const trimmedIngredient = ingredient.trim();
                if (trimmedIngredient === 'لحم') {
                    translated.push('beef', 'lamb', 'veal'); 
                } else if (trimmedIngredient === 'دجاج') {
                    translated.push('chicken');
                } else {
                    const url = 'https://translate.googleapis.com/translate_a/single?client=gtx&sl=ar&tl=en&dt=t&q=' + encodeURIComponent(trimmedIngredient);
                    try {
                        const response = await fetch(url);
                        const data = await response.json();
                        if (data && data[0] && data[0][0] && data[0][0][0]) {
                            translated.push(data[0][0][0]);
                        } else {
                            console.warn(\`فشل في ترجمة: \${trimmedIngredient}\`);
                            translated.push(trimmedIngredient); 
                        }
                    } catch (error) {
                        console.error('خطأ في ترجمة Google:', error);
                        translated.push(trimmedIngredient); 
                    }
                }
            }
            return translated;
        }
        async function translateToArabic(text) {
            const url = 'https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=ar&dt=t&q=' + encodeURIComponent(text);
            try {
                const response = await fetch(url);
                const data = await response.json();
                return data[0][0][0]; 
            } catch (error) {
                console.error('خطأ في ترجمة Google:', error);
                return text; 
            }
        }
        async function filterRecipes() {
            document.getElementById('recipe-list').style.display = "flex";
            const searchQuery = document.getElementById('recipe-search').value; 
            const errorMessage = document.getElementById('error-message');
            errorMessage.style.display = 'none'; 
            const userIngredients = searchQuery.split('،').map(item => item.trim()).filter(item => item);
            if (userIngredients.length === 0) {
                errorMessage.style.display = 'block'; 
                return;
            }
            const recipeList = document.getElementById('recipe-list');
            recipeList.innerHTML = ''; 
            try {
                const translatedIngredientsArrays = await translateIngredients(userIngredients);
                const query = translatedIngredientsArrays.join(',');
                const response = await fetch(\`\${apiUrl}?ingredients=\${query}&number=5&ranking=1&ignorePantry=true&apiKey=\${apiKey}\`);
                const data = await response.json();
                if (data.length > 0) {
                    for (const recipe of data) {
                        let containsForbiddenIngredient = false;
                        if (recipe.missedIngredients) {
                            for (const ingredient of recipe.missedIngredients) {
                                const name = ingredient.name.toLowerCase();
                                if (name.includes('pork') || name.includes('lard')) {
                                    containsForbiddenIngredient = true;
                                    break;
                                }
                            }
                        }
                        if (recipe.usedIngredients) {
                            for (const ingredient of recipe.usedIngredients) {
                                const name = ingredient.name.toLowerCase();
                                if (name.includes('pork') || name.includes('lard')) {
                                    containsForbiddenIngredient = true;
                                    break;
                                }
                            }
                        }
                        if (!containsForbiddenIngredient) {
                            const translatedTitle = await translateToArabic(recipe.title);
                            const recipeCard = document.createElement('div');
                            recipeCard.classList.add('recipe-card');
                            recipeCard.innerHTML = \`
                                <h3>\${translatedTitle}</h3>
                                <img src="\${recipe.image}" alt="\${recipe.title}" style="width:100%; height:auto;">
                                <p>المكونات المتوفرة: \${recipe.usedIngredientCount}</p>
                                <p>المكونات غير المتوفرة: \${recipe.missedIngredientCount}</p>
                                   <button class="search-button" onclick="loadRecipe(\${recipe.id})">عرض طريقة التحضير</button>
                            \`;
                            recipeList.appendChild(recipeCard);
                        }
                    }
                } else {
                    recipeList.innerHTML += '<p><h2>لا توجد وصفات تتطلب جميع المكونات المدخلة بالضبط.</h2></p>';
                }
            } catch (error) {
                console.error('حدث خطأ:', error);
                document.getElementById('recipe-list').innerHTML = \`
                    <div class="recipe-card error">
                        <h3>❌ خطأ في النظام</h3>
                        <p>\${error.message}</p>
                    </div>
                \`;
            }
        }
        function loadRecipe(recipeId) {
            window.location.href = \`recipe.html?id=\${recipeId}&apiKey=\${apiKey}\`;
        }
    <\/script>
</body>
</html>`,
            "الرئيسية.html": `<!DOCTYPE html>
<html lang="ar"  dir="rtl">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>الطعام الذكي</title>
    <meta name="description" content="وصفات طعام ذكية ومبتكرة لتجربة طهي فريدة.">  <meta name="keywords" content="وصفات، طعام، طبخ، صحي، ذكي"> <style>
        body {
            font-family: 'Arial', sans-serif;
            margin: 0;
            padding: 0;
            color: #333;
            background-color: #f4f4f9;
            animation: fadeIn 1s ease;
        }
        @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
        }
        header {
            background-color: rgba(76, 175, 80, 0.8);
            color: white;
            padding: 20px;
            text-align: center;
            position: relative;
            overflow: hidden;
            box-shadow: 0 2px 10px rgba(0, 0, 0, 0.2);
        }
        nav a {
            margin: 0 15px;
            color: white;
            text-decoration: none;
            font-size: 18px;
            transition: color 0.3s;
        }
        nav a:hover {
            color: #ffeb3b;
        }
        .hero {
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            height: 60vh;
            background: rgba(0, 0, 0, 0.5);
            color: white;
            text-align: center;
            padding: 20px;
            position: relative;
            overflow: hidden;
        }
        .hero h1 {
            font-size: 48px;
            margin: 0;
            text-shadow: 2px 2px 4px rgba(0,0,0,0.7);
        }
        .hero p {
            font-size: 20px;
            margin-top: 10px;
        }
        .container {
            max-width: 1200px;
            margin: 20px auto;
            padding: 0 20px;
            display: flex;
            flex-wrap: wrap;
            justify-content: center;
        }
        .card {
            background: rgba(255, 255, 255, 0.8);
            border-radius: 12px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.2);
            overflow: hidden;
            margin: 20px;
            padding: 20px;
            transition: transform 0.3s, box-shadow 0.3s;
            width: 300px;
            text-align: center;
        }
        .card img {
            width: 100%;
            height: 180px;
            object-fit: cover;
        }
        .card:hover {
            transform: translateY(-5px);
            box-shadow: 0 8px 20px rgba(0,0,0,0.2);
        }
        footer {
            background-color: rgba(51, 51, 51, 0.8);
            color: white;
            text-align: center;
            padding: 15px;
            margin-top: 20px;
            border: 2px solid black;
            position: relative;
            box-shadow: 0 -2px 10px rgba(0, 0, 0, 0.2);
        }
        #topBtn {
            display: none;
            position: fixed;
            bottom: 20px;
            right: 20px;
            padding: 10px 20px;
            background-color: #4CAF50;
            color: white;
            border: none;
            border-radius: 5px;
            cursor: pointer;
            transition: background-color 0.3s;
            box-shadow: 0 2px 10px rgba(0, 0, 0, 0.2);
        }
        #topBtn:hover {
            background-color: #45a049;
        }
        #loginBtn {
            position: absolute;
            top: 20px;
            right: 20px;
            padding: 10px 15px;
            background-color: #4CAF50;
            color: white;
            border: 2px solid black;
            border-radius: 5px;
            cursor: pointer;
            transition: background-color 0.3s;
            box-shadow: 0 2px 10px rgba(0, 0, 0, 0.2);
        }
        #loginBtn.logout {
            background-color: red;
        }
        #loginBtn:hover {
            background-color: #45a049;
        }
        #loginBtn.logout {
            background-color: red;
        }
        #loginBtn:hover {
            background-color: #45a049;
        }
        .bg-container {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            z-index: -1;
            overflow: hidden;
        }
        .bg-slide {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background-size: cover;
            background-position: center;
            transform: translateX(-100%);
            transition: transform 1s ease-in-out;
        }
        .bg-slide.active {
            transform: translateX(0);
        }
        .bg-slide.exit {
            transform: translateX(100%);
        }
        .preload {
            display: none;
        }
        body {
            background-color: #f0f0f0;
            color: #222;
        }
        header {
            background-color: rgba(76, 175, 80, 0.9);
        }
        a {
            color: #0056b3;
        }
        a:hover {
            color: #003380;
        }
        .hero {
            background: rgba(0, 0, 0, 0.7);
        }
        .card {
            background: rgba(255, 255, 255, 0.9);
        }
        footer {
            background-color: rgba(51, 51, 51, 0.9);
        }
    <\/style>
</head>
<body>
    <div class="preload">
        <img src="m.jpg" alt="Background 1">
        <img src="m1.jpg" alt="Background 2">
        <img src="m2.jpg" alt="Background 3">
        <img src="m3.jpg" alt="Background 4">
        <img src="m4.jpg" alt="Background 5">
    </div>
    <div class="bg-container">
        <div class="bg-slide" id="bg1"></div>
        <div class="bg-slide" id="bg2"></div>
    </div>
    <header>
        <nav>
            <a href="الرئيسية.html">الرئيسية</a>
            <a href="وصفات ذكية.html">وصفات ذكية</a>
        </nav>
        <button id="loginBtn" onclick="toggleLogin()">تسجيل الدخول</button>  </header>
    <main>
        <section class="hero">
            <h1>أهلاً بك في عالم الطعام الذكي</h1>
            <p>اكتشف وصفات مبتكرة ولذيذة باستخدام الذكاء الاصطناعي</p>
        </section>
        <section class="container">
            <article class="card">
                <img src="m.jpg" alt="وصفة 1" loading="lazy"> <h2>وصفة مميزة 1</h2>
                <p>وصف مختصر للوصفة ومكوناتها الرئيسية.</p>
            </article>
            <article class="card">
                <img src="m1.jpg" alt="وصفة 2" loading="lazy"> <h2>وصفة مميزة 2</h2>
                <p>وصف مختصر للوصفة ومكوناتها الرئيسية.</p>
            </article>
            <article class="card">
                <img src="m2.jpg" alt="وصفة 3" loading="lazy"> <h2>وصفة مميزة 3</h2>
                <p>وصف مختصر للوصفة ومكوناتها الرئيسية.</p>
            </article>
            <article class="card">
                <img src="m3.jpg" alt="وصفة 4" loading="lazy"> <h2>وصفة مميزة 4</h2>
                <p>وصف مختصر للوصفة ومكوناتها الرئيسية.</p>
            </article>
            <article class="card">
                <img src="m4.jpg" alt="وصفة 5" loading="lazy"> <h2>وصفة مميزة 5</h2>
                <p>وصف مختصر للوصفة ومكوناتها الرئيسية.</p>
            </article>
        </section>
        <button id="topBtn" onclick="scrollToTop()">↑</button>
    </main>
    <footer>
        <p>&copy; 2024 الطعام الذكي. جميع الحقوق محفوظة.</p>
    </footer>
    <script>
        window.onload = function() {
            updateLoginButton();
            preloadImages();
            changeBackground();
        };
        let isLoggedIn = localStorage.getItem("isLoggedIn") === "true";
        function updateLoginButton() {
            const loginButton = document.getElementById("loginBtn");
            loginButton.innerText = isLoggedIn ? "تسجيل خروج" : "تسجيل دخول";
            if (isLoggedIn) {
                loginButton.classList.add("logout");
            } else {
                loginButton.classList.remove("logout");
            }
        }
        function toggleLogin() {
            if (isLoggedIn) {
                localStorage.setItem("isLoggedIn", "false");
            } else {
                window.location.href = "loginBtn.html";
            }
            isLoggedIn = !isLoggedIn;
            updateLoginButton();
        }
        window.onscroll = function() {scrollFunction()};
        function scrollFunction() {
            var topButton = document.getElementById("topBtn");
            if (document.body.scrollTop > 300 || document.documentElement.scrollTop > 300) {
                topButton.style.display = "block";
            } else {
                topButton.style.display = "none";
            }
        }
        function scrollToTop() {
            window.scrollTo({top: 0, behavior: 'smooth'});
        }
        const bgImages = ['m.jpg','m1.jpg','m2.jpg','m3.jpg','m4.jpg'];
        let currentBgIndex = 0;
        const bg1 = document.getElementById('bg1');
        const bg2 = document.getElementById('bg2');
        function changeBackground() {
            const currentBg = currentBgIndex % 2 === 0 ? bg1 : bg2;
            const nextBg = currentBgIndex % 2 === 0 ? bg2 : bg1;
            nextBg.style.backgroundImage = \`url(\${bgImages[currentBgIndex]})\`;
            nextBg.classList.add('active');
            currentBg.classList.add('exit');
            setTimeout(() => {
                currentBg.classList.remove('active', 'exit');
                currentBg.style.backgroundImage = '';
                currentBgIndex = (currentBgIndex + 1) % bgImages.length;
            }, 1000);
        }
        function preloadImages() {
            bgImages.forEach(img => {
                new Image().src = img;
            });
        }
        preloadImages();
        changeBackground();
        setInterval(changeBackground, 5000);
    <\/script>
</body>
</html>`,
            "loginBtn.html": `<!DOCTYPE html>
<html lang="ar"  dir="rtl">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>تسجيل الدخول - الطعام الذكي</title>
    <style>
        body {
            font-family: 'Arial', sans-serif;
            margin: 0;
            padding: 0;
            display: flex;
            justify-content: center;
            align-items: center;
            height: 100vh;
            overflow: hidden;
            position: relative;
        }
        .bg-container {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            z-index: -1;
            overflow: hidden;
        }
        .bg-slide {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background-size: cover;
            background-position: center;
            transform: translateX(-100%);
            transition: transform 1s ease-in-out;
        }
        .bg-slide.active {
            transform: translateX(0);
        }
        .bg-slide.exit {
            transform: translateX(100%);
        }
        .container {
            max-width: 400px;
            background: rgba(255, 255, 255, 0.95);
            padding: 40px;
            border-radius: 15px;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
            text-align: center;
            backdrop-filter: blur(10px);
            animation: bounceIn 0.8s ease;
        }
        @keyframes bounceIn {
            0% { transform: translateY(-50px); opacity: 0; }
            50% { opacity: 0.5; }
            100% { transform: translateY(0); opacity: 1; }
        }
        h2 {
            margin-bottom: 20px;
            color: #4CAF50;
            font-size: 26px;
            font-weight: bold;
            text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.3);
        }
        input[type="text"], input[type="password"], input[type="email"] {
            width: 100%;
            padding: 12px;
            margin: 10px 0;
            border: 1px solid #ccc;
            border-radius: 5px;
            transition: border-color 0.3s, box-shadow 0.3s;
            font-size: 16px;
        }
        input[type="text"]:focus, input[type="password"]:focus, input[type="email"]:focus {
            border-color: #4CAF50;
            outline: none;
            box-shadow: 0 0 5px rgba(76, 175, 80, 0.7);
        }
        button {
            width: 100%;
            padding: 12px;
            background-color: #4CAF50;
            color: white;
            border: none;
            border-radius: 5px;
            cursor: pointer;
            transition: background-color 0.3s, transform 0.3s;
            font-size: 18px;
            font-weight: bold;
        }
        #error-message {
            color: red;
            font-size: 16px;
            font-weight: bold;
            margin-top: 20px;
            display: none;
        }
        .social-login {
            display: flex;
            justify-content: space-between;
            margin-top: 20px;
        }
        .social-button {
            flex: 1;
            margin: 0 5px;
            padding: 10px;
            border-radius: 5px;
            cursor: pointer;
            border: 1px solid #ccc;
            transition: background-color 0.3s, transform 0.3s;
            font-weight: bold;
        }
        .social-button.google {
            background-color: #db4437;
            color: white;
        }
        .social-button.safari {
            background-color: #0078d4;
            color: white;
        }
        .social-button:hover {
            background-color: rgba(0, 0, 0, 0.1);
            transform: scale(1.05);
        }
        .footer {
            margin-top: 20px;
            font-size: 14px;
            color: #666;
            text-align: center;
        }
        body {
            background-color: #f0f0f0;
            color: #222;
        }
        .container {
            background: rgba(255, 255, 255, 0.98);
        }
        input[type="text"], input[type="password"], input[type="email"] {
            border: 1px solid #aaa;
        }
        input[type="text"]:focus, input[type="password"]:focus, input[type="email"]:focus {
            box-shadow: 0 0 5px rgba(76, 175, 80, 0.9);
        }
        button {
            background-color: #388e3c;
        }
        button:hover {
            background-color: #2e7d32;
        }
        .social-button {
            border: 1px solid #888;
        }
        .social-button:hover {
            background-color: rgba(0, 0, 0, 0.2);
        }
        .footer {
            color: #555;
        }
    <\/style>
</head>
<body>
    <div class="bg-container">
        <div class="bg-slide" id="bg1"></div>
        <div class="bg-slide" id="bg2"></div>
    </div>
    <div class="container">
        <h2>تسجيل الدخول</h2>
        <form id="login-form">
            <input type="email" id="email" placeholder="البريد الإلكتروني" required>
            <input type="password" id="password" placeholder="كلمة المرور" required>
            <button type="submit">تسجيل الدخول</button>
            <p class="footer">
                <a href="#">نسيت كلمة المرور؟</a> | <a href="إنشاء حساب.html">إنشاء حساب</a>
            </p>
        </form>
        <div id="error-message"></div>
        <div class="social-login">
            <button class="social-button google" onclick="loginWithGoogle()">Google</button>
            <button class="social-button safari" onclick="loginWithSafari()">Safari</button>
        </div>
    </div>
    <script>
        function showError(message) {
            const errorDiv = document.getElementById('error-message');
            errorDiv.textContent = message;
            errorDiv.style.display = 'block';
        }
        function loginWithGoogle() {
            localStorage.setItem("isLoggedIn", "true");
            window.location.href = "الرئيسية.html";
        }
        function loginWithSafari() {
            localStorage.setItem("isLoggedIn", "true");
            window.location.href = "الرئيسية.html";
        }
        const bgImages = ['m.jpg','m1.jpg','m2.jpg','m3.jpg','m4.jpg'];
        let currentBgIndex = 0;
        const bg1 = document.getElementById('bg1');
        const bg2 = document.getElementById('bg2');
        function changeBackground() {
            const currentBg = currentBgIndex % 2 === 0 ? bg1 : bg2;
            const nextBg = currentBgIndex % 2 === 0 ? bg2 : bg1;
            nextBg.style.backgroundImage = \`url(\${bgImages[currentBgIndex]})\`;
            nextBg.classList.add('active');
            currentBg.classList.add('exit');
            setTimeout(() => {
                currentBg.classList.remove('active', 'exit');
                currentBg.style.backgroundImage = '';
                currentBgIndex = (currentBgIndex + 1) % bgImages.length;
            }, 1000);
        }
        function preloadImages() {
            bgImages.forEach(img => {
                new Image().src = img;
            });
        }
        preloadImages();
        changeBackground();
        setInterval(changeBackground, 5000);
        document.getElementById('login-form').addEventListener('submit', function(event) {
            event.preventDefault();
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            if (email === 'test@example.com' && password === 'password123') {
                localStorage.setItem("isLoggedIn", "true");
                window.location.href = "الرئيسية.html";
            } else {
                showError('البريد الإلكتروني أو كلمة المرور غير صحيحة.');
            }
        });
    <\/script>
</body>
</html>`
        };

        const hackedProjectFiles = {
            "index.html": `<!DOCTYPE html>
<html lang="ar" dir="rtl" class="dark">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>الرئيسية | ميثم أسامة</title>
    <meta name="description" content="ميثم أسامة، مطور ويب متخصص في تحويل أفكارك إلى حلول برمجية مبتكرة وفعالة. استعرض أعمالي وتواصل معي لبدء مشروعك.">
    <meta name="keywords" content="مطور ويب, برمجة, مواقع, تطبيقات, ميثم أسامة, full-stack, front-end, back-end, web developer">
    <meta property="og:title" content="الرئيسية | ميثم أسامة">
    <meta property="og:description" content="من فكرة إلى واقع ملموس، أحول أفكارك إلى حلول برمجية مبتكرة.">
    <script src="https://cdn.tailwindcss.com"><\/script>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800&display=swap" rel="stylesheet">
    <link href="https://fonts.googleapis.com/css2?family=Fira+Code:wght@400;500&display=swap" rel="stylesheet">
    <style>
        :root { 
            --bg-primary: #0a192f; 
            --bg-secondary: #112240; 
            --bg-overlay: rgba(10, 25, 47, 0.35);
            --card-bg-color: rgba(17, 34, 64, 0.75);
            --text-primary: #cbd5e1; 
            --text-secondary: #94a3b8; 
            --border-color: #1e293b; 
            --accent-color: #818cf8; 
            --flow-text-color: #818cf8;
            --screen-text-color: #818cf8;
        }
        html.light { 
            --bg-primary: #f1f5f9; 
            --bg-secondary: #ffffff; 
            --bg-overlay: rgba(241, 245, 249, 0.45);
            --card-bg-color: rgba(255, 255, 255, 0.7);
            --text-primary: #1e293b; 
            --text-secondary: #475569; 
            --border-color: #e2e8f0; 
            --accent-color: #6366f1; 
            --flow-text-color: #000000;
            --screen-text-color: #000000;
        }
        body { 
            font-family: 'Cairo', sans-serif; 
            background-color: var(--bg-primary); 
            color: var(--text-primary); 
            transition: background-color 0.3s ease, color 0.3s ease; 
        }
        #code-canvas {
            position: fixed; top: 0; left: 0; width: 100%; height: 100%; z-index: 1;
        }
        .body-overlay {
            background-color: var(--bg-overlay);
            backdrop-filter: blur(1px);
            -webkit-backdrop-filter: blur(1px);
            transition: background-color 0.3s ease;
            position: relative;
            z-index: 10;
        }
        .hacker-scene {
            position: fixed; top: 50%; left: 50%;
            transform: translate(-50%, -50%);
            width: 95vw; max-width: 1400px; height: 70vh;
            z-index: 5;
            opacity: 1;
            display: flex; justify-content: center; align-items: center;
            perspective: 1200px;
            pointer-events: none;
        }
        .screens-container {
            position: relative; width: 100%; height: 100%;
            transform: rotateX(-14deg); transform-style: preserve-3d;
        }
        .screen {
            position: absolute; top: 0; padding: 15px; border-radius: 12px; overflow: hidden;
            border: 1px solid var(--border-color);
            background: rgba(17, 34, 64, 0.5);
            animation: float 10s ease-in-out infinite;
            transition: all 0.5s ease;
        }
        html.light .screen {
             background: rgba(255, 255, 255, 0.5);
        }
        @keyframes float {
            0%, 100% { transform: translateY(0px) rotateY(var(--y-rot)); }
            50% { transform: translateY(-12px) rotateY(var(--y-rot)); }
        }
        #screen1 { width: 20%; height: 65%; left: -2%; --y-rot: 38deg; transform: rotateY(var(--y-rot)); animation-delay: -1.5s; }
        #screen2 { width: 20%; height: 80%; left: 17%; --y-rot: 18deg; transform: rotateY(var(--y-rot)); animation-delay: -3.5s; }
        #screen3 { width: 32%; height: 95%; left: 34%; z-index: 10; --y-rot: 0deg; transform: translateZ(25px); animation-delay: -2.5s; }
        #screen4 { width: 20%; height: 80%; left: 63%; --y-rot: -18deg; transform: rotateY(var(--y-rot)); animation-delay: -5.5s; }
        #screen5 { width: 20%; height: 65%; left: 82%; --y-rot: -38deg; transform: rotateY(var(--y-rot)); animation-delay: -4.5s; }
        .code-output {
            color: var(--screen-text-color);
            font-family: 'Fira Code', 'Consolas', monospace;
            font-size: 11px; white-space: pre-wrap; word-break: break-all;
            opacity: 0.9;
        }
        .cursor {
            display: inline-block;
            width: 7px;
            height: 14px;
            background-color: var(--accent-color);
            animation: blink 1s step-end infinite;
            vertical-align: bottom;
            box-shadow: 0 0 8px var(--accent-color);
        }
        @keyframes blink { 50% { opacity: 0; } }
        .gradient-text {
            background: linear-gradient(90deg, #a78bfa, var(--accent-color));
            -webkit-background-clip: text;
            background-clip: text;
            color: transparent;
        }       
        .card-bg { 
            background-color: var(--card-bg-color); 
            border: 1px solid var(--border-color); 
            backdrop-filter: blur(8px);
            -webkit-backdrop-filter: blur(8px);
            transition: background-color 0.3s, border-color 0.3s; 
        }
        .header-bg { 
            background-color: var(--card-bg-color); 
            border-bottom: 1px solid var(--border-color); 
            backdrop-filter: blur(8px);
            -webkit-backdrop-filter: blur(8px);
        }
        .section-animate { opacity: 0; transform: translateY(30px); transition: opacity 0.6s ease-out, transform 0.6s ease-out; }
        .section-visible { opacity: 1; transform: translateY(0); }
        .tilt-card { position: relative; transform-style: preserve-3d; transition: transform 0.1s ease-out; will-change: transform; perspective: 1000px; }
        .tilt-card::before { content: ''; position: absolute; top: 0; left: 0; width: 100%; height: 100%; border-radius: 0.5rem; background: radial-gradient(circle at var(--mouse-x) var(--mouse-y), rgba(255, 255, 255, 0.15), rgba(255, 255, 255, 0) 40%); opacity: 0; transition: opacity 0.3s; z-index: 1; pointer-events: none; }
        .tilt-card:hover::before { opacity: 1; }
        .message { padding: 8px 12px; border-radius: 12px; max-width: 80%; word-wrap: break-word; display: flex; flex-direction: column; }
        .message.sent { background-color: var(--accent-color); color: white; align-self: flex-end; border-bottom-right-radius: 2px; }
        .message.received { background-color: #374151; color: var(--text-primary); align-self: flex-start; border-bottom-left-radius: 2px; }
        html.light .message.received { background-color: #e2e8f0; }
        .message .timestamp { font-size: 0.65rem; color: rgba(255, 255, 255, 0.6); margin-top: 4px; text-align: left; }
        .message.received .timestamp { color: var(--text-secondary); }
        .notification-badge { background-color: #ef4444; color: white; border-radius: 50%; width: 20px; height: 20px; font-size: 12px; display: flex; justify-content: center; align-items: center; position: absolute; top: -5px; right: -10px; border: 2px solid var(--bg-primary); }
    <\/style>
</head>
<body>
<canvas id="code-canvas"></canvas>
<div class="hacker-scene" id="hacker-scene">
    <div class="screens-container">
        <div class="screen" id="screen1"><div class="code-output"></div><span class="cursor"></span></div>
        <div class="screen" id="screen2"><div class="code-output"></div><span class="cursor"></span></div>
        <div class="screen" id="screen3"><div class="code-output"></div><span class="cursor"></span></div>
        <div class="screen" id="screen4"><div class="code-output"></div><span class="cursor"></span></div>
        <div class="screen" id="screen5"><div class="code-output"></div><span class="cursor"></span></div>
    </div>
</div>
<div class="body-wrapper">
<div class="body-overlay min-h-screen">
    <header class="header-bg shadow-md sticky top-0 z-50">
        <nav class="container mx-auto px-6 py-4 flex justify-between items-center">
            <div class="flex items-center gap-4">
                <h1 class="text-xl font-bold" data-key="welcomeMessage">مرحباً, <span id="username-display" class="gradient-text"></span></h1>
                <a href="chat.html" id="admin-chat-link" class="relative text-[var(--text-secondary)] hover:text-[var(--accent-color)] transition-colors hidden" title="الانتقال إلى صفحة المحادثات" data-key-aria="adminChatAria">
                    <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"></path><\/svg>
                    <span id="notification-badge" class="notification-badge hidden"></span>
                </a>
            </div>
            <div class="flex items-center gap-4">
                <button id="lang-toggle" class="text-[var(--text-secondary)] hover:text-[var(--accent-color)] transition-colors font-semibold text-lg" data-key-aria="langToggleAria">EN</button>
                <button id="theme-toggle" class="text-[var(--text-secondary)] hover:text-[var(--accent-color)] transition-colors" data-key-aria="themeToggleAria">
                    <svg id="theme-icon-dark" class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"></path><\/svg>
                    <svg id="theme-icon-light" class="w-6 h-6 hidden" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"></path><\/svg>
                </button>
                <div class="relative">
                    <button id="user-menu-button" class="w-10 h-10 rounded-full bg-indigo-500 flex items-center justify-center text-white font-bold text-xl hover:bg-indigo-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"></button>
                    <div id="user-menu" class="hidden absolute left-0 mt-2 w-48 rounded-md shadow-lg py-1 card-bg z-50">
                        <a href="#" id="logout-link" class="block px-4 py-2 text-sm text-[var(--text-secondary)] hover:bg-[var(--accent-color)] hover:text-white transition-colors duration-200" data-key="logoutButton">تسجيل الخروج</a>
                    </div>
                </div>
            </div>
        </nav>
    </header>
    <main class="container mx-auto px-6 py-12 relative z-10">
        <section class="text-center my-16 section-animate">
            <div class="relative z-10">
                <h1 class="text-4xl md:text-6xl font-extrabold mb-4" data-key="heroTitle">أهلاً بك في مساحتي الإبداعية</h1>
                <p class="text-lg md:text-xl max-w-3xl mx-auto text-[var(--text-secondary)]" data-key="heroSubtitle">من فكرة إلى واقع ملموس، أحول أفكارك إلى حلول برمجية مبتكرة وفعالة تلبي احتياجاتك الرقمية.</p>
            </div>
        </section>
        <div class="grid md:grid-cols-2 gap-12 my-20">
            <section class="section-animate tilt-card">
                <h2 class="text-3xl font-bold mb-6 gradient-text" data-key="aboutMeTitle">نبذة عني</h2>
                <div class="card-bg p-8 rounded-lg shadow-xl space-y-4">
                    <p data-key="aboutMeText">اسمي ميثم أسامة، طالب دبلوم في البرمجة وتطوير الويب بالكلية التقنية بالأحساء. شغوف بتحويل الأفكار المعقدة إلى تطبيقات ومواقع ويب سهلة الاستخدام. أمتلك خبرة جيدة في التعامل مع لغات الواجهة الأمامية والخلفية، وأسعى دائماً لتعلم كل ما هو جديد في عالم التقنية.</p>
                </div>
            </section>
            <section class="section-animate tilt-card" style="transition-delay: 150ms;">
                <h2 class="text-3xl font-bold mb-6 gradient-text" data-key="whatIOfferTitle">ماذا أقدم؟</h2>
                <div class="card-bg p-8 rounded-lg shadow-xl space-y-4">
                    <p data-key="whatIOfferText">هذا الموقع هو منصتي الخاصة لعرض مهاراتي واستقبال مشاريعكم. أقدم خدمات برمجة وتطوير متكاملة، بدءاً من المواقع التعريفية البسيطة وصولاً إلى التطبيقات المعقدة. هدفي هو تقديم حلول برمجية عالية الجودة تلبي طموحاتكم.</p>
                </div>
            </section>
        </div>
        <section class="mt-20 text-center section-animate" style="transition-delay: 300ms;">
            <h2 class="text-3xl md:text-4xl font-bold mb-4" data-key="ctaTitle">لديك فكرة مشروع؟</h2>
            <p class="text-lg text-[var(--text-secondary)] mb-8" data-key="ctaSubtitle">لنتحدث عن تفاصيل مشروعك ونرى كيف يمكننا تحويله إلى حقيقة.</p>
            <button id="start-chat-button" class="bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-lg py-4 px-10 rounded-lg transition-transform duration-300 transform hover:scale-105 shadow-lg shadow-indigo-600/40" data-key="ctaButton">
                ابدأ المحادثة الآن
            </button>
            <div id="chat-widget" class="hidden w-full max-w-2xl mx-auto mt-8 rounded-xl shadow-2xl card-bg z-50 flex flex-col text-left">
                <div class="flex justify-between items-center p-4 border-b border-[var(--border-color)]">
                    <h3 class="font-bold" data-key="chatTitle">محادثة فورية</h3>
                    <button id="close-chat-widget" class="text-[var(--text-secondary)] hover:text-white text-2xl">&times;</button>
                </div>
                <div id="chat-widget-messages" class="flex-1 p-4 overflow-y-auto flex flex-col h-80 space-y-4"></div>
                <div class="p-4 border-t border-[var(--border-color)]">
                    <div class="flex items-center">
                        <input type="text" id="chat-widget-input" data-key="chatPlaceholder" placeholder="اكتب رسالتك..." class="flex-1 p-2 rounded-lg border focus:outline-none focus:border-[var(--accent-color)] text-[var(--text-primary)]" style="background-color: var(--card-bg-color);">
                        <button id="chat-widget-send-button" class="mr-3 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2 px-4 rounded-lg" data-key="chatSendButton">إرسال</button>
                    </div>
                </div>
            </div>
        </section>
    </main>
</div>
</div>
<script>
document.addEventListener('DOMContentLoaded', () => {
    const canvas = document.getElementById('code-canvas');
    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let flowingCode = [];
    const codeKeywords = ['function','const','let','var','if','else','for','while','return','import','export','class','public','private','static','void','int','string','bool','true','false','null','await','async','=>','{}','[]','()','//','/*','*/','<div>','</div>','SELECT','FROM','WHERE'];
    class CodeFragment {
        constructor(color) { this.text = codeKeywords[Math.floor(Math.random() * codeKeywords.length)]; this.color = color; this.life = Math.random() * 300 + 250; this.maxLife = this.life; const spawnSide = Math.floor(Math.random() * 4); const speed = Math.random() * 0.2 + 0.1; switch(spawnSide) { case 0: this.x = -50; this.y = Math.random() * canvas.height; this.vx = speed; this.vy = (Math.random() - 0.5) * 0.1; break; case 1: this.x = canvas.width + 50; this.y = Math.random() * canvas.height; this.vx = -speed; this.vy = (Math.random() - 0.5) * 0.1; break; case 2: this.x = Math.random() * canvas.width; this.y = canvas.height + 50; this.vx = (Math.random() - 0.5) * 0.1; this.vy = -speed; break; case 3: this.x = Math.random() * canvas.width; this.y = -50; this.vx = (Math.random() - 0.5) * 0.1; this.vy = speed; break; } }
        draw() { ctx.font = "14px 'Fira Code'"; ctx.fillStyle = this.color; ctx.globalAlpha = (this.life / this.maxLife) * 0.7; ctx.fillText(this.text, this.x, this.y); }
        update() { this.x += this.vx; this.y += this.vy; this.life--; }
    }
    const setupCodeFlow = () => { if (animationFrameId) cancelAnimationFrame(animationFrameId); canvas.width = window.innerWidth; canvas.height = window.innerHeight; flowingCode = []; animate(); };
    const animate = () => { const style = getComputedStyle(document.documentElement); const textColor = style.getPropertyValue('--flow-text-color').trim(); const bgColor = style.getPropertyValue('--bg-primary').trim(); ctx.globalAlpha = 0.1; ctx.fillStyle = bgColor; ctx.fillRect(0, 0, canvas.width, canvas.height); if (Math.random() < 0.8) { flowingCode.push(new CodeFragment(textColor)); } for (let i = flowingCode.length - 1; i >= 0; i--) { if (flowingCode[i].life <= 0) { flowingCode.splice(i, 1); } else { flowingCode[i].update(); flowingCode[i].draw(); } } animationFrameId = requestAnimationFrame(animate); };
    window.addEventListener('resize', setupCodeFlow);
    setupCodeFlow();
    const screens = document.querySelectorAll('.screen');
    const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));
    const codeSnippets = [ \`// Initialize neural network...\\nconst network = new NeuralNetwork([...]);\`, \`async function fetchUserData(userId) {\\n  const res = await fetch(...);\\n  return res.json();\\n}\`, \`def train_model(X_train, y_train):\\n    model = LogisticRegression()\\n    model.fit(X_train, y_train)\\n    return model\` ];
    async function typeCode(screen, code) { const codeOutput = screen.querySelector('.code-output'); const cursor = screen.querySelector('.cursor'); codeOutput.innerHTML += '\\n<span style="opacity: 0.6">&gt; </span>'; screen.scrollTop = screen.scrollHeight; cursor.style.display = 'inline-block'; for (let i = 0; i < code.length; i++) { codeOutput.innerHTML += code[i]; screen.scrollTop = screen.scrollHeight; await sleep(Math.random() * 20 + 5); } cursor.style.display = 'none'; }
    async function runScreenAnimation(screen) { const codeOutput = screen.querySelector('.code-output'); await sleep(Math.random() * 2000); while (true) { if (codeOutput.scrollHeight > screen.clientHeight * 0.75) { await sleep(5000); codeOutput.innerHTML = ''; } const snippet = codeSnippets[Math.floor(Math.random() * codeSnippets.length)]; await typeCode(screen, snippet); await sleep(3000); } }
    screens.forEach(runScreenAnimation);
    const adminUsername = "Maytham";
    let currentUser = null; 
    let originalTitle = document.title;
    let notificationInterval = null;
    const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const translations = {
        ar: { welcomeMessage: "مرحباً", logoutButton: "تسجيل الخروج", heroTitle: "أهلاً بك في مساحتي الإبداعية", heroSubtitle: "من فكرة إلى واقع ملموس، أحول أفكارك إلى حلول برمجية مبتكرة وفعالة تلبي احتياجاتك الرقمية.", aboutMeTitle: "نبذة عني", aboutMeText: "اسمي ميثم أسامة، طالب دبلوم في البرمجة وتطوير الويب بالكلية التقنية بالأحساء. شغوف بتحويل الأفكار المعقدة إلى تطبيقات ومواقع ويب سهلة الاستخدام. أمتلك خبرة جيدة في التعامل مع لغات الواجهة الأمامية والخلفية، وأسعى دائماً لتعلم كل ما هو جديد في عالم التقنية.", whatIOfferTitle: "ماذا أقدم؟", whatIOfferText: "هذا الموقع هو منصتي الخاصة لعرض مهاراتي واستقبال مشاريعكم. أقدم خدمات برمجة وتطوير متكاملة، بدءاً من المواقع التعريفية البسيطة وصولاً إلى التطبيقات المعقدة. هدفي هو تقديم حلول برمجية عالية الجودة تلبي طموحاتكم.", ctaTitle: "لديك فكرة مشروع؟", ctaSubtitle: "لنتحدث عن تفاصيل مشروعك ونرى كيف يمكننا تحويله إلى حقيقة.", ctaButton: "ابدأ المحادثة الآن", chatTitle: "محادثة فورية", chatPlaceholder: "اكتب رسالتك...", chatSendButton: "إرسال", adminChatAria: "الانتقال إلى صفحة المحادثات", langToggleAria: "التبديل إلى اللغة الإنجليزية", themeToggleAria: "تبديل الوضع الفاتح والداكن" },
        en: { welcomeMessage: "Welcome", logoutButton: "Logout", heroTitle: "Welcome to My Creative Space", heroSubtitle: "From an idea to a tangible reality, I transform your thoughts into innovative and effective software solutions that meet your digital needs.", aboutMeTitle: "About Me", aboutMeText: "My name is Maytham Osamah, a diploma student in Web Programming and Development. I'm passionate about turning complex ideas into user-friendly web applications. I have good experience with both front-end and back-end languages and always strive to learn what's new in tech.", whatIOfferTitle: "What I Offer", whatIOfferText: "This website is my platform to showcase my skills and take on your projects. I offer comprehensive programming and development services, from simple informational sites to complex applications. My goal is to deliver high-quality software solutions that meet your ambitions.", ctaTitle: "Have a Project Idea?", ctaSubtitle: "Let's talk about your project details and see how we can bring it to life.", ctaButton: "Start Chat Now", chatTitle: "Live Chat", chatPlaceholder: "Type your message...", chatSendButton: "Send", adminChatAria: "Go to chats page", langToggleAria: "Switch to Arabic language", themeToggleAria: "Toggle light and dark mode" }
    };
    const dom = {
        langToggle: document.getElementById('lang-toggle'), themeToggle: document.getElementById('theme-toggle'), darkIcon: document.getElementById('theme-icon-dark'), lightIcon: document.getElementById('theme-icon-light'), userMenuButton: document.getElementById('user-menu-button'), userMenu: document.getElementById('user-menu'), logoutLink: document.getElementById('logout-link'), usernameDisplay: document.getElementById('username-display'), startChatButton: document.getElementById('start-chat-button'), adminChatLink: document.getElementById('admin-chat-link'), chatWidget: document.getElementById('chat-widget'), closeChatWidget: document.getElementById('close-chat-widget'), chatWidgetInput: document.getElementById('chat-widget-input'), chatWidgetSendButton: document.getElementById('chat-widget-send-button'), chatWidgetMessages: document.getElementById('chat-widget-messages'), notificationBadge: document.getElementById('notification-badge'),
    };
    const formatTimestamp = (timestamp) => { if (!timestamp) return ''; const date = new Date(timestamp); return date.toLocaleTimeString('ar-SA', { hour: '2-digit', minute: '2-digit', hour12: true }); };
    const getChatDatabase = () => JSON.parse(localStorage.getItem('chatDatabase')) || {};
    const saveChatDatabase = (db) => localStorage.setItem('chatDatabase', JSON.stringify(db));
    const setLanguage = (lang) => {
        document.documentElement.lang = lang;
        document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
        dom.langToggle.textContent = lang === 'ar' ? 'EN' : 'ع';
        document.querySelectorAll('[data-key]').forEach(el => {
            const key = el.dataset.key;
            if (translations[lang] && translations[lang][key]) {
                if (key === 'welcomeMessage') {
                    const welcomeText = translations[lang][key];
                    const username = dom.usernameDisplay ? dom.usernameDisplay.textContent : '';
                    el.innerHTML = \`\${welcomeText}, <span id="username-display" class="gradient-text">\${username}</span>\`;
                } else { el.textContent = translations[lang][key]; }
            }
        });
        document.querySelectorAll('[data-key-aria]').forEach(el => {
            const key = el.dataset.keyAria;
            if (translations[lang] && translations[lang][key]) { el.setAttribute('aria-label', translations[lang][key]); }
        });
        if (dom.chatWidgetInput) dom.chatWidgetInput.placeholder = translations[lang].chatPlaceholder;
    };
    const applyTheme = (theme) => { document.documentElement.classList.toggle('light', theme === 'light'); document.documentElement.classList.toggle('dark', theme === 'dark'); dom.darkIcon.classList.toggle('hidden', theme === 'light'); dom.lightIcon.classList.toggle('hidden', theme !== 'light'); };
    function playNotificationSound() { try { const oscillator = audioCtx.createOscillator(); const gainNode = audioCtx.createGain(); oscillator.connect(gainNode); gainNode.connect(audioCtx.destination); gainNode.gain.value = 0.1; oscillator.frequency.value = 800; oscillator.type = 'sine'; oscillator.start(audioCtx.currentTime); oscillator.stop(audioCtx.currentTime + 0.2); } catch(e) { console.error("Could not play sound:", e); } }
    function showTitleNotification() { if (notificationInterval) clearInterval(notificationInterval); let isOriginalTitle = true; notificationInterval = setInterval(() => { document.title = isOriginalTitle ? \`(1) رسالة جديدة!\` : originalTitle; isOriginalTitle = !isOriginalTitle; }, 1200); }
    function clearTitleNotification() { clearInterval(notificationInterval); notificationInterval = null; document.title = originalTitle; }
    const updateAdminNotificationBadge = () => { if (!currentUser || currentUser.username.toLowerCase() !== adminUsername.toLowerCase()) return; const chatDB = getChatDatabase(); let unreadConversationsCount = 0; for (const username in chatDB) { if (chatDB[username].some(msg => msg.senderId !== adminUsername.toLowerCase() && !msg.isReadByAdmin)) { unreadConversationsCount++; } } if (unreadConversationsCount > 0) { dom.notificationBadge.textContent = unreadConversationsCount; dom.notificationBadge.classList.remove('hidden'); } else { dom.notificationBadge.classList.add('hidden'); } };
    const handleUser = (user) => {
        currentUser = user;
        if (user) {
            const isUserAdmin = user.username.toLowerCase() === adminUsername.toLowerCase();
            dom.usernameDisplay.textContent = isUserAdmin ? 'المدير' : user.username;
            dom.userMenuButton.textContent = user.username[0].toUpperCase();
            dom.startChatButton.style.display = isUserAdmin ? 'none' : 'inline-block';
            dom.adminChatLink.style.display = isUserAdmin ? 'block' : 'none';
            dom.userMenuButton.disabled = false;
            if (isUserAdmin) {
                updateAdminNotificationBadge();
            }
        } else {
            dom.usernameDisplay.textContent = 'الضيف'; dom.userMenuButton.textContent = 'ض'; dom.startChatButton.style.display = 'none'; dom.adminChatLink.style.display = 'none'; dom.userMenuButton.disabled = true;
        }
        setLanguage(localStorage.getItem('language') || 'ar');
    };
    const checkUserLogin = () => {
        const userDataString = localStorage.getItem('loggedInUser');
        if (!userDataString) {
            window.location.href = './login.html';
            return;
        }
        handleUser(JSON.parse(userDataString));
    };
    const displayMessages = () => {
        if (!currentUser) return;
        dom.chatWidgetMessages.innerHTML = '';
        const chatDB = getChatDatabase();
        const userMessages = chatDB[currentUser.username.toLowerCase()] || [];
        if (userMessages.length === 0) {
            const welcomeDiv = document.createElement('div');
            welcomeDiv.className = 'message received';
            welcomeDiv.innerHTML = \`<span>مرحباً \${currentUser.username}! كيف يمكنني مساعدتك اليوم؟</span><span class="timestamp">\${formatTimestamp(Date.now())}</span>\`;
            dom.chatWidgetMessages.appendChild(welcomeDiv);
            return;
        }
        userMessages.forEach(msg => {
            const div = document.createElement('div');
            const isSentMessage = msg.senderId === currentUser.username.toLowerCase();
            div.className = \`message \${isSentMessage ? 'sent' : 'received'}\`;
            div.innerHTML = \`<span>\${msg.text}</span><span class="timestamp">\${formatTimestamp(msg.timestamp)}</span>\`;
            dom.chatWidgetMessages.appendChild(div);
        });
        dom.chatWidgetMessages.scrollTop = dom.chatWidgetMessages.scrollHeight;
    };
    const sendMessage = () => {
        const text = dom.chatWidgetInput.value.trim();
        if (!text || !currentUser) return;
        const chatDB = getChatDatabase();
        const userKey = currentUser.username.toLowerCase();
        if (!chatDB[userKey]) { chatDB[userKey] = []; }
        const newMessage = { senderId: userKey, text: text, timestamp: Date.now(), isReadByAdmin: false };
        chatDB[userKey].push(newMessage);
        saveChatDatabase(chatDB);
        dom.chatWidgetInput.value = '';
        dom.chatWidgetInput.focus();
        displayMessages();
    };
    dom.langToggle.addEventListener('click', () => { const newLang = document.documentElement.lang === 'ar' ? 'en' : 'ar'; localStorage.setItem('language', newLang); setLanguage(newLang); });
    dom.themeToggle.addEventListener('click', () => { const newTheme = document.documentElement.classList.contains('light') ? 'dark' : 'light'; localStorage.setItem('theme', newTheme); applyTheme(newTheme); });
    dom.userMenuButton.addEventListener('click', (e) => { e.stopPropagation(); if (!dom.userMenuButton.disabled) { dom.userMenu.classList.toggle('hidden'); } });
    dom.logoutLink.addEventListener('click', (e) => { e.preventDefault(); localStorage.removeItem('loggedInUser'); window.location.href = './login.html'; });
    document.addEventListener('click', () => { if (dom.userMenu && !dom.userMenu.classList.contains('hidden')) { dom.userMenu.classList.add('hidden'); } });
    dom.startChatButton.addEventListener('click', () => { dom.chatWidget.classList.remove('hidden'); displayMessages(); clearTitleNotification(); });
    dom.closeChatWidget.addEventListener('click', () => { dom.chatWidget.classList.add('hidden'); });
    dom.chatWidgetSendButton.addEventListener('click', sendMessage);
    dom.chatWidgetInput.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); sendMessage(); } });
    const tiltCards = document.querySelectorAll('.tilt-card');
    tiltCards.forEach(card => {
        card.addEventListener('mousemove', e => { const rect = card.getBoundingClientRect(); const x = e.clientX - rect.left; const y = e.clientY - rect.top; const { offsetWidth: width, offsetHeight: height } = card; const rotateX = ((height / 2) - y) / 10; const rotateY = (x - (width / 2)) / 10; card.style.transform = \`rotateX(\${rotateX}deg) rotateY(\${rotateY}deg)\`; card.style.setProperty('--mouse-x', \`\${x}px\`); card.style.setProperty('--mouse-y', \`\${y}px\`); });
        card.addEventListener('mouseleave', () => { card.style.transform = 'rotateX(0deg) rotateY(0deg)'; });
    });
    const sections = document.querySelectorAll('.section-animate');
    const observer = new IntersectionObserver(entries => { entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('section-visible'); } }); }, { threshold: 0.2 });
    sections.forEach(section => observer.observe(section));
    window.addEventListener('storage', (event) => {
        if (event.key === 'chatDatabase' && currentUser) {
            if (currentUser.username.toLowerCase() === adminUsername.toLowerCase()) {
                updateAdminNotificationBadge();
            } 
            else {
                const oldDb = JSON.parse(event.oldValue || '{}');
                const newDb = getChatDatabase();
                const userKey = currentUser.username.toLowerCase();
                const oldMessages = oldDb[userKey] || [];
                const newMessages = newDb[userKey] || [];
                if (newMessages.length > oldMessages.length) {
                    const lastMessage = newMessages[newMessages.length - 1];
                    if (lastMessage.senderId === adminUsername.toLowerCase()) {
                        if (dom.chatWidget.classList.contains('hidden')) {
                            playNotificationSound();
                            showTitleNotification();
                        }
                    }
                }
                if (!dom.chatWidget.classList.contains('hidden')) {
                    displayMessages();
                }
            }
        }
    });
    applyTheme(localStorage.getItem('theme') || 'dark');
    checkUserLogin();
});
<\/script>
</body>
</html>`,
            "login.html": `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>تسجيل الدخول | ميثم أسامة</title>
    <script src="https://cdn.tailwindcss.com"><\/script>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700&display=swap" rel="stylesheet">
    <script type="importmap">
        {
            "imports": {
                "three": "https://unpkg.com/three@0.128.0/build/three.module.js",
                "three/addons/": "https://unpkg.com/three@0.128.0/examples/jsm/"
            }
        }
    <\/script>
    <style>
        body { 
            font-family: 'Cairo', sans-serif; 
            background-color: #000000;
            overflow: hidden; 
        }
        #code-rain-canvas {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            z-index: 0;
        }
        .form-container { 
            backdrop-filter: blur(5px); 
            -webkit-backdrop-filter: blur(5px); 
            background-color: rgba(10, 15, 25, 0.6); 
            border: 1px solid rgba(139, 92, 246, 0.2); 
            box-shadow: 0 0 50px rgba(99, 102, 241, 0.1);
        }
        @keyframes fadeIn { 
            from { opacity: 0; transform: translateY(20px); } 
            to { opacity: 1; transform: translateY(0); } 
        }
        .animate-fade-in { 
            animation: fadeIn 0.8s ease-out forwards; 
        }
    <\/style>
</head>
<body class="h-screen">
    <canvas id="code-rain-canvas"></canvas>
    <div class="relative z-10 flex items-center justify-center min-h-screen p-4">
        <div class="w-full max-w-md text-white p-8 rounded-2xl shadow-2xl form-container animate-fade-in">
            <div id="login-view">
                <div class="text-center mb-8">
                    <h1 class="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-indigo-400">مرحباً بعودتك</h1>
                    <p class="text-white/70 mt-2">سجل دخولك لمتابعة مشاريعك</p>
                </div>
                <div class="space-y-6">
                    <div class="relative">
                        <input type="text" id="login-username" class="w-full pl-10 pr-4 py-3 bg-gray-900/50 border-2 border-gray-700 rounded-lg focus:outline-none focus:border-indigo-500 focus:bg-gray-900 transition-colors" placeholder="اسم المستخدم" required>
                        <svg class="w-6 h-6 absolute top-1/2 left-3 transform -translate-y-1/2 text-white/50" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path><\/svg>
                    </div>
                    <div class="relative">
                        <input type="password" id="login-password" class="w-full pl-10 pr-10 py-3 bg-gray-900/50 border-2 border-gray-700 rounded-lg focus:outline-none focus:border-indigo-500 focus:bg-gray-900 transition-colors" placeholder="كلمة المرور" required>
                        <svg class="w-6 h-6 absolute top-1/2 left-3 transform -translate-y-1/2 text-white/50" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path><\/svg>
                        <button type="button" id="toggle-login-password" class="absolute top-1/2 right-3 transform -translate-y-1/2 text-white/50 hover:text-white/80">
                            <svg id="eye-login" class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path><\/svg>
                            <svg id="eye-slash-login" class="w-6 h-6 hidden" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.542-7 1.274-4.057 5.064 7 9.542-7c1.41 0 2.76.347 3.98.958l-1.074 1.074A3.003 3.003 0 0012 12a3 3 0 002.825 2.875l1.05 1.05a4.504 4.504 0 01-.05.05zm2.125-1.125l-1.074-1.074A3.003 3.003 0 0012 12a3 3 0 002.825 2.875l1.05 1.05a4.504 4.504 0 01-.05.05zM21 21l-4.243-4.243m-1.13-1.13L15 15m-3-3l-1.13-1.13M3 3l18 18"></path><\/svg>
                        </button>
                    </div>
                    <button id="login-button" class="w-full bg-indigo-600 font-bold py-3 rounded-lg hover:bg-indigo-700 transition-all duration-300 transform hover:scale-105 shadow-lg shadow-indigo-600/30">تسجيل الدخول</button>
                </div>
                <div class="my-6 flex items-center"><hr class="flex-grow border-gray-700"><span class="mx-4 text-white/60 text-sm">أو</span><hr class="flex-grow border-gray-700"></div>
                <button id="google-login-button" class="w-full flex items-center justify-center gap-3 bg-gray-200 text-gray-800 font-bold py-3 rounded-lg hover:bg-white transition-all duration-300 transform hover:scale-105">
                     <svg class="w-6 h-6" viewBox="0 0 48 48"><path fill="#FFC107" d="M43.611,20.083H42V20H24v8h11.303c-1.649,4.657-6.08,8-11.303,8c-6.627,0-12-5.373-12-12c0-6.627,5.373-12,12-12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C12.955,4,4,12.955,4,24c0,11.045,8.955,20,20,20c11.045,0,20-8.955,20-20C44,22.659,43.862,21.35,43.611,20.083z"></path><path fill="#FF3D00" d="M6.306,14.691l6.571,4.819C14.655,15.108,18.961,12,24,12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C16.318,4,9.656,8.337,6.306,14.691z"></path><path fill="#4CAF50" d="M24,44c5.166,0,9.86-1.977,13.409-5.192l-6.19-5.238C29.211,35.091,26.715,36,24,36c-5.202,0-9.619-3.317-11.283-7.946l-6.522,5.025C9.505,39.556,16.227,44,24,44z"></path><path fill="#1976D2" d="M43.611,20.083H42V20H24v8h11.303c-0.792,2.237-2.231,4.166-4.087,5.571l6.19,5.238C42.021,35.591,44,30.134,44,24C44,22.659,43.862,21.35,43.611,20.083z"></path><\/svg>
                    المتابعة باستخدام جوجل (معطل)
                </button>
                <p class="text-center mt-8 text-sm text-white/70">ليس لديك حساب؟ <a href="#" id="show-signup" class="text-indigo-400 hover:underline font-semibold">أنشئ حساباً جديداً</a></p>
            </div>
            <div id="signup-view" class="hidden">
                <div class="text-center mb-8"><h1 class="text-4xl font-bold">إنشاء حساب</h1><p class="text-white/80 mt-2">لنبدأ رحلتنا معاً!</p></div>
                <div class="space-y-4">
                    <div class="relative">
                        <input type="text" id="signup-username" class="w-full pl-10 pr-4 py-3 bg-gray-900/50 border-2 border-gray-700 rounded-lg focus:outline-none focus:border-indigo-500 focus:bg-gray-900 transition-colors" placeholder="اسم المستخدم" required>
                        <svg class="w-6 h-6 absolute top-1/2 left-3 transform -translate-y-1/2 text-white/50" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path><\/svg>
                    </div>
                    <div class="relative">
                        <input type="email" id="signup-email" class="w-full pl-10 pr-4 py-3 bg-gray-900/50 border-2 border-gray-700 rounded-lg focus:outline-none focus:border-indigo-500 focus:bg-gray-900 transition-colors" placeholder="البريد الإلكتروني" required>
                        <svg class="w-6 h-6 absolute top-1/2 left-3 transform -translate-y-1/2 text-white/50" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path><\/svg>
                    </div>
                    <div class="relative">
                        <input type="password" id="signup-password" class="w-full pl-10 pr-10 py-3 bg-gray-900/50 border-2 border-gray-700 rounded-lg focus:outline-none focus:border-indigo-500 focus:bg-gray-900 transition-colors" placeholder="كلمة المرور" required>
                        <svg class="w-6 h-6 absolute top-1/2 left-3 transform -translate-y-1/2 text-white/50" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path><\/svg>
                        <button type="button" id="toggle-signup-password" class="absolute top-1/2 right-3 transform -translate-y-1/2 text-white/50 hover:text-white/80">
                            <svg id="eye-signup" class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path><\/svg>
                            <svg id="eye-slash-signup" class="w-6 h-6 hidden" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.542-7 1.274-4.057 5.064 7 9.542-7c1.41 0 2.76.347 3.98.958l-1.074 1.074A3.003 3.003 0 0012 12a3 3 0 002.825 2.875l1.05 1.05a4.504 4.504 0 01-.05.05zm2.125-1.125l-1.074-1.074A3.003 3.003 0 0012 12a3 3 0 002.825 2.875l1.05 1.05a4.504 4.504 0 01-.05.05zM21 21l-4.243-4.243m-1.13-1.13L15 15m-3-3l-1.13-1.13M3 3l18 18"></path><\/svg>
                        </button>
                    </div>
                    <div class="relative">
                        <input type="password" id="signup-password-confirm" class="w-full pl-10 pr-10 py-3 bg-gray-900/50 border-2 border-gray-700 rounded-lg focus:outline-none focus:border-indigo-500 focus:bg-gray-900 transition-colors" placeholder=" تاكيد كلمة المرور" required>
                        <svg class="w-6 h-6 absolute top-1/2 left-3 transform -translate-y-1/2 text-white/50" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path><\/svg>
                        <button type="button" id="toggle-signup-password-confirm" class="absolute top-1/2 right-3 transform -translate-y-1/2 text-white/50 hover:text-white/80">
                            <svg id="eye-signup-confirm" class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path><\/svg>
                            <svg id="eye-slash-signup-confirm" class="w-6 h-6 hidden" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.542-7 1.274-4.057 5.064 7 9.542-7c1.41 0 2.76.347 3.98.958l-1.074 1.074A3.003 3.003 0 0012 12a3 3 0 002.825 2.875l1.05 1.05a4.504 4.504 0 01-.05.05zm2.125-1.125l-1.074-1.074A3.003 3.003 0 0012 12a3 3 0 002.825 2.875l1.05 1.05a4.504 4.504 0 01-.05.05zM21 21l-4.243-4.243m-1.13-1.13L15 15m-3-3l-1.13-1.13M3 3l18 18"></path><\/svg>
                        </button>
                    </div>
                    <button id="signup-button" class="w-full bg-purple-600 font-bold py-3 rounded-lg hover:bg-purple-700 transition-all duration-300 transform hover:scale-105 shadow-lg shadow-purple-600/30">إنشاء الحساب</button>
                </div>
                <p class="text-center mt-8 text-sm text-white/70">لديك حساب بالفعل؟ <a href="#" id="show-login" class="text-indigo-400 hover:underline font-semibold">سجل دخولك</a></p>
            </div>
            <p id="error-message" class="text-yellow-300 text-sm mt-6 text-center h-4 font-semibold"></p>
        </div>
    </div>
    <script>
        document.addEventListener('DOMContentLoaded', () => {
            let mockUserDatabase = JSON.parse(localStorage.getItem('userDatabase')) || [ { username: "user", email: "user@example.com", password: "password123" } ];
            const saveUserDatabase = () => localStorage.setItem('userDatabase', JSON.stringify(mockUserDatabase));
            if (!localStorage.getItem('chatDatabase')) {
                localStorage.setItem('chatDatabase', JSON.stringify({}));
            }
            const loginView = document.getElementById('login-view');
            const signupView = document.getElementById('signup-view');
            const showSignupLink = document.getElementById('show-signup');
            const showLoginLink = document.getElementById('show-login');
            const errorMessage = document.getElementById('error-message');
            const loginUsernameInput = document.getElementById('login-username');
            const loginPasswordInput = document.getElementById('login-password');
            const loginButton = document.getElementById('login-button');
            const signupUsernameInput = document.getElementById('signup-username');
            const signupEmailInput = document.getElementById('signup-email');
            const signupPasswordInput = document.getElementById('signup-password');
            const signupPasswordConfirmInput = document.getElementById('signup-password-confirm');
            const signupButton = document.getElementById('signup-button');
            const googleLoginButton = document.getElementById('google-login-button');
            const showError = (msg) => { errorMessage.textContent = msg; setTimeout(() => { errorMessage.textContent = ''; }, 3000); };
            const setupPasswordToggle = (toggleButtonId, passwordInputId) => {
                const toggleButton = document.getElementById(toggleButtonId);
                if (!toggleButton) return;
                const passwordInput = document.getElementById(passwordInputId);
                const eyeIcon = toggleButton.querySelector('svg:not([id*="slash"])');
                const eyeSlashIcon = toggleButton.querySelector('svg[id*="slash"]');
                toggleButton.addEventListener('click', () => {
                    if (passwordInput.type === 'password') {
                        passwordInput.type = 'text';
                        eyeIcon.classList.add('hidden');
                        eyeSlashIcon.classList.remove('hidden');
                    } else {
                        passwordInput.type = 'password';
                        eyeIcon.classList.remove('hidden');
                        eyeSlashIcon.classList.add('hidden');
                    }
                });
            };
            setupPasswordToggle('toggle-login-password', 'login-password');
            setupPasswordToggle('toggle-signup-password', 'signup-password');
            setupPasswordToggle('toggle-signup-password-confirm', 'signup-password-confirm');
            showSignupLink.addEventListener('click', e => { e.preventDefault(); loginView.classList.add('hidden'); signupView.classList.remove('hidden'); errorMessage.textContent = ''; });
            showLoginLink.addEventListener('click', e => { e.preventDefault(); signupView.classList.add('hidden'); loginView.classList.remove('hidden'); errorMessage.textContent = ''; });
            const handleLogin = () => {
                const username = loginUsernameInput.value.trim();
                const password = loginPasswordInput.value;
                if (!username || !password) return showError("الرجاء إدخال اسم المستخدم وكلمة المرور.");
                const isAdmin = username.toLowerCase() === 'maytham' && password === '12345';
                const foundUser = mockUserDatabase.find(user => user.username.toLowerCase() === username.toLowerCase());
                if (isAdmin || (foundUser && foundUser.password === password)) {
                    const loginData = { username: isAdmin ? "Maytham" : foundUser.username };
                    localStorage.setItem('loggedInUser', JSON.stringify(loginData));
                    window.location.href = './index.html';
                } else { showError("اسم المستخدم أو كلمة المرور غير صحيحة."); }
            };
            const handleSignup = () => {
                const username = signupUsernameInput.value.trim();
                const email = signupEmailInput.value.trim();
                const password = signupPasswordInput.value;
                const passwordConfirm = signupPasswordConfirmInput.value;
                if (!username || !email || !password || !passwordConfirm) return showError("الرجاء ملء جميع الحقول.");
                if (password.length < 6) return showError("يجب أن تكون كلمة المرور 6 أحرف على الأقل.");
                if (password !== passwordConfirm) return showError("كلمتا المرور غير متطابقتين.");
                if (username.toLowerCase() === 'maytham') return showError("هذا الاسم محجوز للمدير.");
                if (mockUserDatabase.some(u => u.username.toLowerCase() === username.toLowerCase())) return showError("اسم المستخدم هذا محجوز بالفعل.");
                if (mockUserDatabase.some(u => u.email.toLowerCase() === email.toLowerCase())) return showError("هذا البريد الإلكتروني مسجل بالفعل.");
                const newUser = { username, email, password };
                mockUserDatabase.push(newUser);
                saveUserDatabase();
                const loginData = { username: newUser.username };
                localStorage.setItem('loggedInUser', JSON.stringify(loginData));
                window.location.href = './index.html';
            };
            loginButton.addEventListener('click', handleLogin);
            loginPasswordInput.addEventListener('keydown', e => { if (e.key === 'Enter') handleLogin(); });
            signupButton.addEventListener('click', handleSignup);
            signupPasswordConfirmInput.addEventListener('keydown', e => { if (e.key === 'Enter') handleSignup(); });
            googleLoginButton.addEventListener('click', () => { showError('ميزة تسجيل الدخول بواسطة جوجل معطلة حالياً.'); });
        });
    <\/script>
    <script type="module">
        import * as THREE from 'three';
        import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
        import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
        import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
        document.addEventListener('DOMContentLoaded', () => {
            const canvas = document.getElementById('code-rain-canvas');
            if (!canvas) return;
            const scene = new THREE.Scene();
            const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
            const renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true });
            renderer.setSize(window.innerWidth, window.innerHeight);
            renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
            const renderScene = new RenderPass(scene, camera);
            const bloomPass = new UnrealBloomPass(new THREE.Vector2(window.innerWidth, window.innerHeight), 1.5, 0.4, 0.85);
            bloomPass.threshold = 0;
            bloomPass.strength = 1.2;
            bloomPass.radius = 0.5;
            const composer = new EffectComposer(renderer);
            composer.addPass(renderScene);
            composer.addPass(bloomPass);
            const codeSymbols = ['<>', '{}', '=>', '()', 'const', 'let', '/>', 'var', 'fn', '*', '//'];
            const textures = codeSymbols.map(char => {
                const canvas = document.createElement('canvas');
                const ctx = canvas.getContext('2d');
                canvas.width = 128;
                canvas.height = 128;
                ctx.fillStyle = 'white';
                ctx.font = 'bold 50px monospace';
                ctx.textAlign = 'center';
                ctx.textBaseline = 'middle';
                ctx.fillText(char, 64, 64);
                return new THREE.CanvasTexture(canvas);
            });
            const particlesCount = 1000;
            const particlesGroup = new THREE.Group();
            scene.add(particlesGroup);
            for (let i = 0; i < particlesCount; i++) {
                const texture = textures[Math.floor(Math.random() * textures.length)];
                const material = new THREE.SpriteMaterial({ 
                    map: texture, 
                    color: 0x818cf8,
                    blending: THREE.AdditiveBlending,
                    depthWrite: false,
                    transparent: true,
                    opacity: 0.7
                });
                const sprite = new THREE.Sprite(material);
                sprite.position.set(
                    (Math.random() - 0.5) * 30,
                    (Math.random() - 0.5) * 40,
                    (Math.random() - 0.5) * 30
                );
                sprite.velocity = new THREE.Vector3(0, - (Math.random() * 0.02 + 0.01), 0);
                particlesGroup.add(sprite);
            }
            camera.position.z = 15;
            const mouse = new THREE.Vector2();
            window.addEventListener('mousemove', (event) => {
                mouse.x = event.clientX / window.innerWidth - 0.5;
                mouse.y = event.clientY / window.innerHeight - 0.5;
            });
            const animate = () => {
                particlesGroup.children.forEach(sprite => {
                    sprite.position.add(sprite.velocity);
                    if (sprite.position.y < -20) {
                        sprite.position.y = 20;
                    }
                });
                camera.position.x += (mouse.x * 5 - camera.position.x) * 0.05;
                camera.position.y += (-mouse.y * 5 - camera.position.y) * 0.05;
                camera.lookAt(scene.position);
                composer.render();
                window.requestAnimationFrame(animate);
            };
            animate();
            window.addEventListener('resize', () => {
                camera.aspect = window.innerWidth / window.innerHeight;
                camera.updateProjectionMatrix();
                renderer.setSize(window.innerWidth, window.innerHeight);
                composer.setSize(window.innerWidth, window.innerHeight);
                renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
            });
        });
    <\/script>
</body>
</html>`
        };
        
        const iconGrid = document.getElementById('icon-grid-container');
        const popupViewer = document.getElementById('popup-viewer');
        const popupFilename = document.getElementById('popup-filename');
        const popupCloseBtn = document.getElementById('popup-close-button');
        const popupCodeContent = document.getElementById('popup-code-content');
        const popupIframe = document.getElementById('popup-iframe');
        let currentIframeUrl = null;
        let currentProjectFiles = {};

        const renderFolders = () => {
            iconGrid.innerHTML = `
                <div class="icon-row">
                    <div class="icon clickable" id="hacked-folder">
                        <div class="icon-placeholder folder-icon"></div>
                        <span>Hacked</span>
                    </div>
                    <div class="icon clickable" id="hacking-folder">
                        <div class="icon-placeholder folder-icon"></div>
                        <span>Hacking</span>
                    </div>
                </div>
            `;
            document.getElementById('hacked-folder').addEventListener('click', () => renderDocuments('hacked'));
            document.getElementById('hacking-folder').addEventListener('click', () => renderDocuments('hacking'));
        };

        const renderDocuments = (projectType) => {
            let filesToRender;
            if (projectType === 'hacked') {
                filesToRender = hackedProjectFiles;
                currentProjectFiles = hackedProjectFiles;
            } else {
                filesToRender = hackingProjectFiles;
                currentProjectFiles = hackingProjectFiles;
            }

            let documentIconsHTML = '';
            for (const filename in filesToRender) {
                documentIconsHTML += `
                    <div class="icon clickable" data-filename="${filename}">
                        <div class="icon-placeholder document-icon">
                            <svg viewBox="0 0 24 24"><path fill="currentColor" d="M14,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2M13,3.5L18.5,9H13V3.5M12,19L8,15H10.5V12H13.5V15H16L12,19Z" /></svg>
                        </div>
                        <span>${filename}</span>
                    </div>
                `;
            }

            iconGrid.innerHTML = `
                <div class="icon-row">
                    ${documentIconsHTML}
                </div>
                <a href="#" id="back-button-arrow">↶</a>
            `;
            
            iconGrid.querySelectorAll('.icon').forEach(icon => {
                icon.addEventListener('click', (e) => {
                    const filename = e.currentTarget.dataset.filename;
                    if(filename) openPopup(filename);
                });
            });
            document.getElementById('back-button-arrow').addEventListener('click', (e) => {
                e.preventDefault();
                renderFolders();
            });
        };

        const openPopup = (filename) => {
            const content = currentProjectFiles[filename];
            if (!content) {
                console.error("File content not found for:", filename);
                return;
            }

            const escapedContent = content.replace(/</g, "&lt;").replace(/>/g, "&gt;");
            popupFilename.textContent = `// ${filename}`;
            popupCodeContent.innerHTML = escapedContent;
            
            const blob = new Blob([content], { type: 'text/html' });
            if (currentIframeUrl) URL.revokeObjectURL(currentIframeUrl);
            currentIframeUrl = URL.createObjectURL(blob);
            popupIframe.src = currentIframeUrl;

            popupViewer.classList.remove('hidden');
        };

        const closePopup = () => {
            popupViewer.classList.add('hidden');
            popupIframe.src = 'about:blank';
            if (currentIframeUrl) URL.revokeObjectURL(currentIframeUrl);
            currentIframeUrl = null;
        };

        popupCloseBtn.addEventListener('click', closePopup);

        // مصفوفة الألوان للفصل بين النصوص
const lineColors = ['#0a9615', '#00f2ff', '#ffff00', '#ff003c', '#bd00ff'];

setInterval(() => {
    const line = document.createElement('div');
    
    // اختيار جملة عشوائية
    line.textContent = "> " + hackCommands[Math.floor(Math.random() * hackCommands.length)];
    
    // --- التعديل المطلوب هنا للفصل بين الألوان ---
    const randomColor = lineColors[Math.floor(Math.random() * lineColors.length)];
    line.style.color = randomColor; // كل سطر سيأخذ لوناً منفصلاً
    line.style.textShadow = `0 0 5px ${randomColor}`;
    // ------------------------------------------

    hackerOutput.appendChild(line);
    if (hackerOutput.childNodes.length > 20) hackerOutput.removeChild(hackerOutput.firstChild);
}, 1000);
        const hackerLines = [
            'Running security audit...',
            'Bypassing firewall...',
            '[ACCESS GRANTED]',
            'Decrypting data stream...',
            'Compiling kernel modules...',
            'Searching for vulnerabilities...',
            'Executing payload...',
            'Network traffic analysis...',
            '[CONNECTED TO NODE 7.1.3]',
            'Cleaning logs...'
        ];
        const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));

        async function runHackerEffect() {
            hackerOutput.innerHTML = '';
            while(true) {
                const line = hackerLines[Math.floor(Math.random() * hackerLines.length)];
                hackerOutput.innerHTML += `> `;
                for(let i = 0; i < line.length; i++) {
                    hackerOutput.innerHTML += line[i];
                    await sleep(20 + Math.random() * 30);
                }
                hackerOutput.innerHTML += `\n`;
                hackerOutput.scrollTop = hackerOutput.scrollHeight;
                if(hackerOutput.textContent.split('\n').length > 10) { 
                     hackerOutput.innerHTML = hackerOutput.innerHTML.substring(hackerOutput.innerHTML.indexOf('\n') + 1);
                }
                await sleep(1000 + Math.random() * 2000);
            }
        }
        // --- END: New Logic ---
           // --- START: Terminal and Hacking Sequence Logic ---
        const terminalWindow = document.getElementById('terminal-window');
        const terminalOutput = document.getElementById('terminal-output');
        const hackingOverlay = document.getElementById('hacking-animation-overlay');
        const cameraContainer = document.getElementById('camera-feed-container');

        function handleTerminalInput(e) {
            if (!fuiContainer.classList.contains('visible') || !popupViewer.classList.contains('hidden')) {
                return;
            }
            
            const currentInput = document.getElementById('current-input');
            if (!currentInput) return;

            e.preventDefault();

            const key = e.key;

            if (key === 'Enter') {
                const command = currentInput.textContent.trim().toLowerCase();
                
                const parentP = currentInput.parentElement;
                currentInput.removeAttribute('id');
                if (parentP.querySelector('.cursor')) {
                    parentP.querySelector('.cursor').remove();
                }
                
                if (command === 'hack') {
                    executeHackSequence();
                } else {
                    if (command !== '') {
                        const notFound = document.createElement('p');
                        notFound.textContent = `bash: command not found: ${command}`;
                        terminalOutput.appendChild(notFound);
                    }
                    addNewInputLine();
                }
            } else if (key === 'Backspace') {
                currentInput.textContent = currentInput.textContent.slice(0, -1);
            } else if (key.length === 1 && !e.ctrlKey && !e.metaKey) {
                currentInput.textContent += key;
            }
            terminalWindow.scrollTop = terminalWindow.scrollHeight;
        }

        function addNewInputLine() {
            const newPrompt = document.createElement('p');
            newPrompt.className = 'input-prompt';
            newPrompt.innerHTML = `> <span class="input-line" id="current-input"></span><span class="cursor"></span>`;
            terminalWindow.appendChild(newPrompt);
            const newInp = document.getElementById('current-input');
            if(newInp) newInp.focus();
            terminalWindow.scrollTop = terminalWindow.scrollHeight;
        }

        async function executeHackSequence() {
            hackingOverlay.classList.remove('hidden');
            await sleep(3500);
            hackingOverlay.classList.add('hidden');

            const textContent = terminalWindow.querySelectorAll('#terminal-output, .input-prompt');
            textContent.forEach(el => el.classList.add('hidden'));

            cameraContainer.classList.remove('hidden');

            const cameraFeeds = [
                'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExd2RtcXBubzhodmZ5eDB1emE5aXZsNmxjbDV4eGk3amZuYmVxZ2p6YiZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/26gR1wYpogPiJ3ciQ/giphy.gif', // Escalator
                'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExOGN1Zmh2eG90N2Nwb2h2NmdxYnd5dmllZ3d1NXY4ZnN3MGt1eXFkOSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/l2JJEGaO0EN103S6I/giphy.gif', // Airport
                'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExbXR5NHB6bHg3eWx0ZW52cW5iNjB4MXI0dGR5MXd4N2RseWtzZ3YyeSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/3oKIPoZniJ2sqOwF20/giphy.gif', // Crowd
                'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExeGllOGYwMjlkbTRjaHh4bmV5dmw0ZmY5bHl5dTFzMTM4aTZ1Z2c0NiZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/yoJC2A59GTY7u16v1i/giphy.gif'  // Subway
            ];

            cameraContainer.innerHTML = '';
            for (let i = 0; i < 4; i++) {
                const feedDiv = document.createElement('div');
                feedDiv.className = 'camera-feed';
                feedDiv.style.backgroundImage = `url('${cameraFeeds[i]}')`;
                feedDiv.setAttribute('data-cam-id', `CAM_0${i + 1}`);
                cameraContainer.appendChild(feedDiv);
            }
        }

      // ابحث عن هذا السطر:
window.addEventListener('keydown', (event) => {
    
    // استبدل كل ما بداخل القوسين { } بهذا الكود:
    if (event.code === 'Enter' && !hasRunOnce) startSequence();

    const keyEl = document.querySelector(`.key[data-key="${event.code}"]`);
    if (keyEl) {
        // مصفوفة الألوان
        const neonColors = ['#0d048d', '#ff003c', '#0b6e24', '#727200', '#0c1d7c'];
        const randomColor = neonColors[Math.floor(Math.random() * neonColors.length)];
        
        // تطبيق اللون العشوائي
        keyEl.style.setProperty('--key-color', randomColor);
        keyEl.classList.add('active');

        setTimeout(() => {
            keyEl.classList.remove('active');
        }, 150);
    }
});
        // --- END: Terminal and Hacking Sequence Logic ---