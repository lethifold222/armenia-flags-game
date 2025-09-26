/**
 * ArmTTS JavaScript Implementation
 * Simplified version of ArmTTS-Cpp for web browsers
 * 
 * This implementation provides Armenian text-to-speech using:
 * 1. Advanced phonetic transcription
 * 2. Web Speech API with optimized voice selection
 * 3. No external dependencies or API keys required
 */

class ArmTTS {
    constructor() {
        this.isInitialized = false;
        this.voices = [];
        this.preferredVoice = null;
        this.volume = 1.0;
        this.rate = 0.8;
        this.pitch = 0.9;
        
        // Armenian phonetic mappings for better pronunciation
        this.phoneticMappings = {
            // Armenian letters to English phonetic equivalents
            'ա': 'a', 'բ': 'b', 'գ': 'g', 'դ': 'd', 'ե': 'e', 'զ': 'z', 'է': 'e', 'ը': 'e', 'թ': 't', 'ժ': 'zh',
            'ի': 'i', 'լ': 'l', 'խ': 'h', 'ծ': 'ts', 'կ': 'k', 'հ': 'h', 'ձ': 'dz', 'ղ': 'gh', 'ճ': 'ch', 'մ': 'm',
            'յ': 'y', 'ն': 'n', 'շ': 'sh', 'ո': 'o', 'չ': 'ch', 'պ': 'p', 'ջ': 'j', 'ռ': 'r', 'ս': 's', 'վ': 'v',
            'տ': 't', 'ր': 'r', 'ց': 'ts', 'ու': 'u', 'փ': 'p', 'ք': 'k', 'և': 'ev', 'օ': 'o', 'ֆ': 'f',
            
            // Capital letters
            'Ա': 'A', 'Բ': 'B', 'Գ': 'G', 'Դ': 'D', 'Ե': 'E', 'Զ': 'Z', 'Է': 'E', 'Ը': 'E', 'Թ': 'T', 'Ժ': 'Zh',
            'Ի': 'I', 'Լ': 'L', 'Խ': 'H', 'Ծ': 'Ts', 'Կ': 'K', 'Հ': 'H', 'Ձ': 'Dz', 'Ղ': 'Gh', 'Ճ': 'Ch', 'Մ': 'M',
            'Յ': 'Y', 'Ն': 'N', 'Շ': 'Sh', 'Ո': 'O', 'Չ': 'Ch', 'Պ': 'P', 'Ջ': 'J', 'Ռ': 'R', 'Ս': 'S', 'Վ': 'V',
            'Տ': 'T', 'Ր': 'R', 'Ց': 'Ts', 'ՈՒ': 'U', 'Փ': 'P', 'Ք': 'K', 'Օ': 'O', 'Ֆ': 'F',
            
            // Common Armenian words and phrases
            'մայրաքաղաք': 'capital',
            'երկիր': 'country',
            'դրոշ': 'flag',
            'քաղաք': 'city',
            'մայրաքաղաք': 'capital',
            'հայաստան': 'armenia',
            'ռուսաստան': 'russia',
            'գերմանիա': 'germany',
            'ֆրանսիա': 'france',
            'իտալիա': 'italy',
            'իսպանիա': 'spain',
            'մեծ բրիտանիա': 'united kingdom',
            'նիդերլանդներ': 'netherlands',
            'բելգիա': 'belgium',
            'շվեյցարիա': 'switzerland',
            'ավստրիա': 'austria',
            'շվեդիա': 'sweden',
            'նորվեգիա': 'norway',
            'դանիա': 'denmark',
            'ֆինլանդիա': 'finland',
            'լեհաստան': 'poland',
            'չեխիա': 'czech republic',
            'հունգարիա': 'hungary',
            'ռումինիա': 'romania',
            'բուլղարիա': 'bulgaria',
            'հունաստան': 'greece',
            'թուրքիա': 'turkey',
            'ուկրաինա': 'ukraine',
            'բելառուս': 'belarus',
            'լիտվա': 'lithuania',
            'լատվիա': 'latvia',
            'էստոնիա': 'estonia',
            'իռլանդիա': 'ireland',
            'պորտուգալիա': 'portugal',
            'լյուքսեմբուրգ': 'luxembourg',
            'մալթա': 'malta',
            'կիպրոս': 'cyprus',
            'սլովակիա': 'slovakia',
            'սլովենիա': 'slovenia',
            'խորվաթիա': 'croatia',
            'սերբիա': 'serbia',
            'բոսնիա և հերցեգովինա': 'bosnia and herzegovina',
            'չեռնոգորիա': 'montenegro',
            'ալբանիա': 'albania',
            'հյուսիսային մակեդոնիա': 'north macedonia',
            
            // Capitals
            'երևան': 'yerevan',
            'մոսկվա': 'moscow',
            'բեռլին': 'berlin',
            'փարիզ': 'paris',
            'հռոմ': 'rome',
            'մադրիդ': 'madrid',
            'լոնդոն': 'london',
            'ամստերդամ': 'amsterdam',
            'բրյուսել': 'brussels',
            'բեռն': 'bern',
            'վիեննա': 'vienna',
            'ստոկհոլմ': 'stockholm',
            'օսլո': 'oslo',
            'կոպենհագեն': 'copenhagen',
            'հելսինկի': 'helsinki',
            'վարշավա': 'warsaw',
            'պրահա': 'prague',
            'բուդապեշտ': 'budapest',
            'բուխարեստ': 'bucharest',
            'սոֆիա': 'sofia',
            'աթենք': 'athens',
            'անկարա': 'ankara',
            'կիև': 'kyiv',
            'մինսկ': 'minsk',
            'վիլնյուս': 'vilnius',
            'ռիգա': 'riga',
            'տալլին': 'tallinn',
            'դուբլին': 'dublin',
            'լիսաբոն': 'lisbon',
            'վալետա': 'valletta',
            'նիկոսիա': 'nicosia',
            'բրատիսլավա': 'bratislava',
            'լյուբլյանա': 'ljubljana',
            'զագրեբ': 'zagreb',
            'բելգրադ': 'belgrade',
            'սարաևո': 'sarajevo',
            'պոդգորիցա': 'podgorica',
            'տիրանա': 'tirana',
            'սկոպիե': 'skopje'
        };
        
        this.initialize();
    }
    
    async initialize() {
        if (!('speechSynthesis' in window)) {
            console.error('Speech synthesis not supported in this browser');
            return false;
        }
        
        // Load voices
        await this.loadVoices();
        
        // Select best voice
        this.selectBestVoice();
        
        this.isInitialized = true;
        console.log('ArmTTS initialized successfully');
        return true;
    }
    
    async loadVoices() {
        return new Promise((resolve) => {
            if (speechSynthesis.getVoices().length > 0) {
                this.voices = speechSynthesis.getVoices();
                resolve();
            } else {
                speechSynthesis.onvoiceschanged = () => {
                    this.voices = speechSynthesis.getVoices();
                    resolve();
                };
            }
        });
    }
    
    selectBestVoice() {
        // Priority list of preferred voices (more natural sounding)
        const preferredVoices = [
            'Google UK English Female',
            'Google UK English Male', 
            'Google US English Female',
            'Google US English Male',
            'Microsoft Zira Desktop',
            'Microsoft David Desktop',
            'Samantha',
            'Karen',
            'Anna',
            'Alex',
            'Victoria',
            'Daniel',
            'Moira',
            'Tessa',
            'Veena',
            'Rishi',
            'Amélie',
            'Thomas',
            'Carmit',
            'Lekha',
            'Mariska',
            'Monica',
            'Nora',
            'Paulina',
            'Satu',
            'Sin-ji',
            'Ting-Ting',
            'Yuri'
        ];
        
        // First try to find a preferred voice
        for (const preferredName of preferredVoices) {
            this.preferredVoice = this.voices.find(voice => 
                voice.name === preferredName && 
                voice.lang.startsWith('en')
            );
            if (this.preferredVoice) break;
        }
        
        // If no preferred voice found, try to find any female voice
        if (!this.preferredVoice) {
            this.preferredVoice = this.voices.find(voice => 
                voice.lang.startsWith('en') &&
                (voice.name.toLowerCase().includes('female') || 
                 voice.name.toLowerCase().includes('woman') ||
                 voice.name.toLowerCase().includes('girl'))
            );
        }
        
        // If still no voice, try any voice for English
        if (!this.preferredVoice) {
            this.preferredVoice = this.voices.find(voice => voice.lang.startsWith('en'));
        }
        
        // If still no voice, use the first available voice
        if (!this.preferredVoice && this.voices.length > 0) {
            this.preferredVoice = this.voices[0];
        }
        
        if (this.preferredVoice) {
            console.log('Selected voice:', this.preferredVoice.name, 'for language:', this.preferredVoice.lang);
        }
    }
    
    /**
     * Convert Armenian text to phonetic English for better pronunciation
     * @param {string} armenianText - Text in Armenian
     * @returns {string} - Phonetic English text
     */
    convertToPhonetic(armenianText) {
        let phoneticText = armenianText;
        
        // Replace common phrases first (longer matches first)
        const sortedMappings = Object.entries(this.phoneticMappings)
            .sort((a, b) => b[0].length - a[0].length);
        
        for (const [armenian, phonetic] of sortedMappings) {
            const regex = new RegExp(armenian.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi');
            phoneticText = phoneticText.replace(regex, phonetic);
        }
        
        return phoneticText;
    }
    
    /**
     * Speak Armenian text using optimized voice selection
     * @param {string} text - Text to speak
     * @param {Object} options - Speech options
     * @returns {Promise} - Promise that resolves when speech starts
     */
    async speak(text, options = {}) {
        if (!this.isInitialized) {
            console.error('ArmTTS not initialized');
            return;
        }
        
        // Stop any current speech
        speechSynthesis.cancel();
        
        // Convert Armenian text to phonetic English
        const phoneticText = this.convertToPhonetic(text);
        
        return new Promise((resolve, reject) => {
            const utterance = new SpeechSynthesisUtterance(phoneticText);
            
            // Set voice
            if (this.preferredVoice) {
                utterance.voice = this.preferredVoice;
            }
            
            // Set speech parameters
            utterance.lang = 'en-US';
            utterance.volume = options.volume || this.volume;
            utterance.rate = options.rate || this.rate;
            utterance.pitch = options.pitch || this.pitch;
            
            // Event handlers
            utterance.onstart = () => {
                console.log('ArmTTS speaking:', phoneticText);
                resolve();
            };
            
            utterance.onerror = (event) => {
                console.error('ArmTTS error:', event.error);
                reject(event.error);
            };
            
            utterance.onend = () => {
                console.log('ArmTTS finished speaking');
            };
            
            // Speak
            speechSynthesis.speak(utterance);
        });
    }
    
    /**
     * Set speech parameters
     * @param {Object} params - Speech parameters
     */
    setParameters(params) {
        if (params.volume !== undefined) this.volume = Math.max(0, Math.min(1, params.volume));
        if (params.rate !== undefined) this.rate = Math.max(0.1, Math.min(10, params.rate));
        if (params.pitch !== undefined) this.pitch = Math.max(0, Math.min(2, params.pitch));
    }
    
    /**
     * Stop current speech
     */
    stop() {
        speechSynthesis.cancel();
    }
    
    /**
     * Check if speech is currently playing
     * @returns {boolean} - True if speaking
     */
    isSpeaking() {
        return speechSynthesis.speaking;
    }
    
    /**
     * Get available voices
     * @returns {Array} - Array of available voices
     */
    getVoices() {
        return this.voices;
    }
    
    /**
     * Get current voice
     * @returns {Object|null} - Current voice object
     */
    getCurrentVoice() {
        return this.preferredVoice;
    }
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = ArmTTS;
} else if (typeof window !== 'undefined') {
    window.ArmTTS = ArmTTS;
}
