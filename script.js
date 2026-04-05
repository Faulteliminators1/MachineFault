const dict = {
    en: {
        title: "🤖 Smart Machine Fault Detection",
        description: "Describe the symptoms of your machine to get possible faults and solutions.",
        placeholder: "E.g., The machine is making a loud noise and overheating...",
        detectBtn: "Detect Fault 🔍",
        faultLabel: "⚠️ Possible Fault:",
        solutionLabel: "💡 Suggested Solution:",
        emptyInput: "Please enter some symptoms first.",
        errorFault: "Connection Error",
        errorSolution: "Could not connect to the server. Please check your internet connection.",
        chipsLabel: "Common Symptoms:",
        micWait: "Listening...",
        micError: "Speech recognition not supported or permission denied."
    },
    hi: {
        title: "🤖 स्मार्ट मशीन दोष का पता लगाना",
        description: "संभावित दोषों और समाधानों को प्राप्त करने के लिए अपनी मशीन के लक्षणों का वर्णन करें।",
        placeholder: "उदाहरण: मशीन जोर से आवाज कर रही है और गर्म हो रही है...",
        detectBtn: "दोष का पता लगाएं 🔍",
        faultLabel: "⚠️ संभावित दोष:",
        solutionLabel: "💡 सुझाया गया समाधान:",
        emptyInput: "कृपया पहले कुछ लक्षण दर्ज करें।",
        errorFault: "कनेक्शन त्रुटि",
        errorSolution: "सर्वर से कनेक्ट नहीं हो सका। कृपया अपने इंटरनेट कनेक्शन की जाँच करें।",
        chipsLabel: "सामान्य लक्षण:",
        micWait: "सुन रहा हूँ...",
        micError: "भाषण पहचान समर्थित नहीं है या अनुमति अस्वीकार कर दी गई है।"
    },
    hinglish: {
        title: "🤖 Smart Machine Fault Detection",
        description: "Apni machine ke symptoms describe karein fault aur solution janne ke liye.",
        placeholder: "E.g., Machine bohot awaaz kar rahi hai aur garam ho rahi hai...",
        detectBtn: "Fault Detect Karein 🔍",
        faultLabel: "⚠️ Possible Fault:",
        solutionLabel: "💡 Suggested Solution:",
        emptyInput: "Please pehle kuch symptoms enter karein.",
        errorFault: "Connection Error",
        errorSolution: "Server se connect nahi ho saka. Please apna internet connection check karein.",
        chipsLabel: "Common Symptoms:",
        micWait: "Sun raha hoon...",
        micError: "Speech recognition mobile/browser support nahi karta ya permission issue hai."
    }
};

const dom = {
    title: document.getElementById('title'),
    description: document.getElementById('description'),
    symptomsInput: document.getElementById('symptoms-input'),
    btnText: document.getElementById('btn-text'),
    faultLabel: document.getElementById('fault-label'),
    solutionLabel: document.getElementById('solution-label'),
    langSelect: document.getElementById('language-select'),
    themeToggle: document.getElementById('theme-toggle'),
    detectBtn: document.getElementById('detect-btn'),
    spinner: document.getElementById('loading-spinner'),
    resultContainer: document.getElementById('result-container'),
    chipsLabel: document.getElementById('chips-label'),
    chips: document.querySelectorAll('.chip'),
    micBtn: document.getElementById('mic-btn')
};

// Theme Toggle
dom.themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    
    if (document.body.classList.contains('dark-mode')) {
        dom.themeToggle.textContent = '☀️';
        dom.themeToggle.title = 'Switch to Light Mode';
    } else {
        dom.themeToggle.textContent = '🌙';
        dom.themeToggle.title = 'Switch to Dark Mode';
    }
});

// Translation handling
dom.langSelect.addEventListener('change', (e) => {
    const lang = e.target.value;
    dom.title.textContent = dict[lang].title;
    dom.description.textContent = dict[lang].description;
    dom.symptomsInput.placeholder = dict[lang].placeholder;
    dom.detectBtn.title = dict[lang].detectBtn;
    dom.btnText.textContent = dict[lang].detectBtn;
    dom.chipsLabel.textContent = dict[lang].chipsLabel;
    
    // Clear results on language change to avoid confusing labels
    dom.resultContainer.innerHTML = "";
    dom.resultContainer.classList.add('hidden');
});

// Chip Click Logic
dom.chips.forEach(chip => {
    chip.addEventListener('click', () => {
        const val = chip.getAttribute('data-val');
        if (dom.symptomsInput.value.includes(val)) return;
        
        const currentVal = dom.symptomsInput.value.trim();
        if (currentVal === "") {
            dom.symptomsInput.value = val;
        } else {
            dom.symptomsInput.value = currentVal + ", " + val;
        }
        dom.symptomsInput.focus();
    });
});

// Voice / Microphone Logic
const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
if (SpeechRecognition) {
    const recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false;

    dom.micBtn.addEventListener('click', () => {
        const langCode = dom.langSelect.value === 'hi' ? 'hi-IN' : 'en-US';
        recognition.lang = langCode;
        
        if (dom.micBtn.classList.contains('active')) {
            recognition.stop();
        } else {
            recognition.start();
        }
    });

    recognition.onstart = () => {
        dom.micBtn.classList.add('active');
        dom.symptomsInput.placeholder = dict[dom.langSelect.value].micWait;
    };

    recognition.onend = () => {
        dom.micBtn.classList.remove('active');
        dom.symptomsInput.placeholder = dict[dom.langSelect.value].placeholder;
    };

    recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        const currentVal = dom.symptomsInput.value.trim();
        if (currentVal === "") {
            dom.symptomsInput.value = transcript;
        } else {
            dom.symptomsInput.value = currentVal + ". " + transcript;
        }
    };

    recognition.onerror = () => {
        dom.micBtn.classList.remove('active');
    };
} else {
    dom.micBtn.addEventListener('click', () => {
        alert(dict[dom.langSelect.value].micError);
    });
}

// Detect Fault Logic
dom.detectBtn.addEventListener('click', async () => {
    const text = dom.symptomsInput.value.trim();
    const lang = dom.langSelect.value;
    
    if (!text) {
        alert(dict[lang].emptyInput);
        return;
    }

    // Show loading spinner and disable button
    dom.btnText.classList.add('hidden');
    dom.spinner.classList.remove('hidden');
    dom.detectBtn.disabled = true;
    dom.resultContainer.classList.add('hidden');
    dom.resultContainer.innerHTML = "";

    try {
        const response = await fetch('/.netlify/functions/detectFault', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ symptoms: text, lang: lang })
        });

        const data = await response.json();
        
        setTimeout(() => {
            if (data.results && data.results.length > 0) {
                data.results.forEach((item, index) => {
                    const resultCard = document.createElement('div');
                    resultCard.className = 'result-group';
                    resultCard.style.animationDelay = `${index * 0.1}s`;

                    const faultHtml = `
                        <div class="result-box fault">
                            <h3>⚠️ ${dict[lang].faultLabel}</h3>
                            <p>${item.faults.join(" / ")}</p>
                        </div>
                    `;

                    const solutionsHtml = item.solutions.map(sol => `
                        <div class="result-box solution">
                            <h3>💡 ${dict[lang].solutionLabel}</h3>
                            <p>${sol}</p>
                        </div>
                    `).join("");

                    resultCard.innerHTML = faultHtml + solutionsHtml;
                    dom.resultContainer.appendChild(resultCard);
                });
            }
            
            dom.resultContainer.classList.remove('hidden');
            dom.btnText.classList.remove('hidden');
            dom.spinner.classList.add('hidden');
            dom.detectBtn.disabled = false;
        }, 500);

    } catch (error) {
        console.error("Error detecting fault:", error);
        
        setTimeout(() => {
            dom.resultContainer.innerHTML = `
                <div class="result-box fault">
                    <h3>❌ ${dict[lang].errorFault}</h3>
                    <p>${dict[lang].errorSolution}</p>
                </div>
            `;
            dom.resultContainer.classList.remove('hidden');
            dom.btnText.classList.remove('hidden');
            dom.spinner.classList.add('hidden');
            dom.detectBtn.disabled = false;
        }, 500);
    }
});
