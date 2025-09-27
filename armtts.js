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
        this.rate = 0.75; // Slower rate for better pronunciation
        this.pitch = 1.0; // Normal pitch for clearer speech
        
        // Enhanced Armenian phonetic mappings for better pronunciation
        this.phoneticMappings = {
            // Armenian letters to more accurate phonetic equivalents
            'ա': 'ah', 'բ': 'b', 'գ': 'g', 'դ': 'd', 'ե': 'eh', 'զ': 'z', 'է': 'eh', 'ը': 'uh', 'թ': 't', 'ժ': 'zh',
            'ի': 'ee', 'լ': 'l', 'խ': 'kh', 'ծ': 'ts', 'կ': 'k', 'հ': 'h', 'ձ': 'dz', 'ղ': 'gh', 'ճ': 'ch', 'մ': 'm',
            'յ': 'y', 'ն': 'n', 'շ': 'sh', 'ո': 'oh', 'չ': 'ch', 'պ': 'p', 'ջ': 'j', 'ռ': 'rr', 'ս': 's', 'վ': 'v',
            'տ': 't', 'ր': 'r', 'ց': 'ts', 'ու': 'oo', 'փ': 'p', 'ք': 'k', 'և': 'yev', 'օ': 'oh', 'ֆ': 'f',
            
            // Capital letters
            'Ա': 'Ah', 'Բ': 'B', 'Գ': 'G', 'Դ': 'D', 'Ե': 'Eh', 'Զ': 'Z', 'Է': 'Eh', 'Ը': 'Uh', 'Թ': 'T', 'Ժ': 'Zh',
            'Ի': 'Ee', 'Լ': 'L', 'Խ': 'Kh', 'Ծ': 'Ts', 'Կ': 'K', 'Հ': 'H', 'Ձ': 'Dz', 'Ղ': 'Gh', 'Ճ': 'Ch', 'Մ': 'M',
            'Յ': 'Y', 'Ն': 'N', 'Շ': 'Sh', 'Ո': 'Oh', 'Չ': 'Ch', 'Պ': 'P', 'Ջ': 'J', 'Ռ': 'Rr', 'Ս': 'S', 'Վ': 'V',
            'Տ': 'T', 'Ր': 'R', 'Ց': 'Ts', 'ՈՒ': 'Oo', 'Փ': 'P', 'Ք': 'K', 'Օ': 'Oh', 'Ֆ': 'F',
            
            // Enhanced phonetic rules for better pronunciation
            'եւ': 'yev', 'ոււ': 'oov', 'իւ': 'eev', 'եա': 'eah', 'եո': 'eoh', 'եի': 'eeh',
            'ուա': 'ooah', 'ուե': 'ooeh', 'ուի': 'ooee', 'ուո': 'oooh',
            'իա': 'eeah', 'իե': 'eeeh', 'իո': 'eeoh', 'իու': 'eeoo',
            'ոա': 'ohah', 'ոե': 'oheh', 'ոի': 'ohee', 'ոու': 'ohoo',
            
            // Common Armenian words and phrases with better phonetic representation
            'մայրաքաղաք': 'mayr-ah-kah-ghahk',
            'երկիր': 'yer-kir',
            'դրոշ': 'drosh',
            'քաղաք': 'kah-ghahk',
            'հայաստան': 'hay-ah-stahn',
            'ռուսաստան': 'roo-sah-stahn',
            'գերմանիա': 'ger-mah-nee-ah',
            'ֆրանսիա': 'frah-nsee-ah',
            'իտալիա': 'ee-tah-lee-ah',
            'իսպանիա': 'ees-pah-nee-ah',
            'մեծ բրիտանիա': 'mets bree-tah-nee-ah',
            'նիդերլանդներ': 'nee-der-lahnd-ner',
            'բելգիա': 'bel-gee-ah',
            'շվեյցարիա': 'shvey-tsah-ree-ah',
            'ավստրիա': 'ahv-stree-ah',
            'շվեդիա': 'shve-dee-ah',
            'նորվեգիա': 'nor-ve-gee-ah',
            'դանիա': 'dah-nee-ah',
            'ֆինլանդիա': 'fin-lahnd-ee-ah',
            'լեհաստան': 'le-hah-stahn',
            'չեխիա': 'che-khee-ah',
            'հունգարիա': 'hoon-gah-ree-ah',
            'ռումինիա': 'roo-mee-nee-ah',
            'բուլղարիա': 'bool-ghah-ree-ah',
            'հունաստան': 'hoo-nah-stahn',
            'թուրքիա': 'toor-kee-ah',
            'ուկրաինա': 'oo-krah-ee-nah',
            'բելառուս': 'be-lah-roos',
            'լիտվա': 'leet-vah',
            'լատվիա': 'laht-vee-ah',
            'էստոնիա': 'eh-stoh-nee-ah',
            'իռլանդիա': 'eer-lahnd-ee-ah',
            'պորտուգալիա': 'por-too-gah-lee-ah',
            'լյուքսեմբուրգ': 'lyook-sem-boor-g',
            'մալթա': 'mahl-tah',
            'կիպրոս': 'kee-pros',
            'սլովակիա': 'slo-vah-kee-ah',
            'սլովենիա': 'slo-ve-nee-ah',
            'խորվաթիա': 'khor-vah-tee-ah',
            'սերբիա': 'ser-bee-ah',
            'բոսնիա և հերցեգովինա': 'bos-nee-ah yev her-tse-go-vee-nah',
            'չեռնոգորիա': 'cher-no-go-ree-ah',
            'ալբանիա': 'ahl-bah-nee-ah',
            'հյուսիսային մակեդոնիա': 'hyoo-see-sah-yin mah-ke-do-nee-ah',
            
            // System messages
            'Ձայնը միացված է': 'Dzayn-uh mee-ats-vats eh',
            'Ձայնը անջատված է': 'Dzayn-uh ahn-jat-vats eh',
            'Ճիշտ է': 'Chisht eh',
            'Սխալ է': 'Skhahl eh'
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
        // Try to find Russian voice first (better for Armenian pronunciation)
        this.preferredVoice = this.voices.find(voice => 
            voice.lang.startsWith('ru') || 
            voice.lang.includes('russian') ||
            voice.name.toLowerCase().includes('russian')
        );
        
        if (this.preferredVoice) {
            console.log('Selected Russian voice:', this.preferredVoice.name, 'for better Armenian pronunciation');
            return;
        }
        
        // If no Russian voice, try Armenian voice
        this.preferredVoice = this.voices.find(voice => 
            voice.lang.startsWith('hy') || 
            voice.lang.includes('armenian') ||
            voice.name.toLowerCase().includes('armenian')
        );
        
        if (this.preferredVoice) {
            console.log('Selected Armenian voice:', this.preferredVoice.name);
            return;
        }
        
        // Priority list of preferred English voices (more natural sounding)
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
        
        // Try to find a preferred English voice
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
        
        // Apply additional phonetic rules for better pronunciation
        phoneticText = this.applyAdvancedPhoneticRules(phoneticText);
        
        return phoneticText;
    }
    
    /**
     * Create more Armenian-sounding pronunciation
     * @param {string} armenianText - Text in Armenian
     * @returns {string} - More Armenian-sounding phonetic text
     */
    convertToArmenianPhonetic(armenianText) {
        // For Russian voice, try to keep more Armenian sounds
        let phoneticText = armenianText;
        
        // Special mappings for Russian voice to sound more Armenian
        const armenianMappings = {
            // Keep Armenian sounds that Russian can pronounce
            'Հայաստան': 'Hayastan',
            'Ռուսաստան': 'Rusastan', 
            'Գերմանիա': 'Germania',
            'Ֆրանսիա': 'Fransia',
            'Իտալիա': 'Italia',
            'Իսպանիա': 'Ispania',
            'Մեծ Բրիտանիա': 'Mets Britania',
            'Նիդերլանդներ': 'Niderlandner',
            'Բելգիա': 'Belgia',
            'Շվեյցարիա': 'Shveitsaria',
            'Ավստրիա': 'Avstria',
            'Շվեդիա': 'Shvedia',
            'Նորվեգիա': 'Norvegia',
            'Դանիա': 'Dania',
            'Ֆինլանդիա': 'Finlandia',
            'Լեհաստան': 'Lehastan',
            'Չեխիա': 'Chekhia',
            'Հունգարիա': 'Hungaria',
            'Ռումինիա': 'Ruminia',
            'Բուլղարիա': 'Bulgaria',
            'Հունաստան': 'Hunastan',
            'Թուրքիա': 'Turkia',
            'Ուկրաինա': 'Ukraina',
            'Բելառուս': 'Belarus',
            'Լիտվա': 'Litva',
            'Լատվիա': 'Latvia',
            'Էստոնիա': 'Estonia',
            'Իռլանդիա': 'Irlandia',
            'Պորտուգալիա': 'Portugalia',
            'Լյուքսեմբուրգ': 'Lyuksemburg',
            'Մալթա': 'Malta',
            'Կիպրոս': 'Kipros',
            'Սլովակիա': 'Slovakia',
            'Սլովենիա': 'Slovenia',
            'Խորվաթիա': 'Khrovatia',
            'Սերբիա': 'Serbia',
            'Բոսնիա և Հերցեգովինա': 'Bosnia yev Hertsegovina',
            'Չեռնոգորիա': 'Chernogoria',
            'Ալբանիա': 'Albania',
            'Հյուսիսային Մակեդոնիա': 'Hyusisayin Makedonia',
            
            // Capitals
            'Երևան': 'Yerevan',
            'Մոսկվա': 'Moskva',
            'Բեռլին': 'Berlin',
            'Փարիզ': 'Pariz',
            'Հռոմ': 'Hrom',
            'Մադրիդ': 'Madrid',
            'Լոնդոն': 'London',
            'Ամստերդամ': 'Amsterdam',
            'Բրյուսել': 'Bryusel',
            'Բեռն': 'Bern',
            'Վիեննա': 'Vienna',
            'Ստոկհոլմ': 'Stockholm',
            'Օսլո': 'Oslo',
            'Կոպենհագեն': 'Kopenhagen',
            'Հելսինկի': 'Helsinki',
            'Վարշավա': 'Varshava',
            'Պրահա': 'Prakha',
            'Բուդապեշտ': 'Budapesht',
            'Բուխարեստ': 'Bukharest',
            'Սոֆիա': 'Sofia',
            'Աթենք': 'Atenk',
            'Անկարա': 'Ankara',
            'Կիև': 'Kiev',
            'Մինսկ': 'Minsk',
            'Վիլնյուս': 'Vilnyus',
            'Ռիգա': 'Riga',
            'Տալլին': 'Tallinn',
            'Դուբլին': 'Dublin',
            'Լիսաբոն': 'Lisabon',
            'Վալետա': 'Valetta',
            'Նիկոսիա': 'Nikosiya',
            'Բրատիսլավա': 'Bratislava',
            'Լյուբլյանա': 'Lyublyana',
            'Զագրեբ': 'Zagreb',
            'Բելգրադ': 'Belgrad',
            'Սարաևո': 'Sarajevo',
            'Պոդգորիցա': 'Podgoritsa',
            'Տիրանա': 'Tirana',
            'Սկոպիե': 'Skopje',
            
            // Common words
            'մայրաքաղաք': 'mayrakaghak',
            'երկիր': 'erkir',
            'դրոշ': 'drosh'
        };
        
        // Apply Armenian mappings
        for (const [armenian, phonetic] of Object.entries(armenianMappings)) {
            const regex = new RegExp(armenian.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi');
            phoneticText = phoneticText.replace(regex, phonetic);
        }
        
        return phoneticText;
    }
    
    /**
     * Apply advanced phonetic rules for better pronunciation
     * @param {string} text - Text to apply rules to
     * @returns {string} - Text with applied rules
     */
    applyAdvancedPhoneticRules(text) {
        let result = text;
        
        // Improve consonant clusters
        result = result.replace(/kh/g, 'k'); // Simplify kh to k for better pronunciation
        result = result.replace(/gh/g, 'g'); // Simplify gh to g
        result = result.replace(/ts/g, 's'); // Simplify ts to s
        result = result.replace(/dz/g, 'z'); // Simplify dz to z
        result = result.replace(/ch/g, 'ch'); // Keep ch as is
        result = result.replace(/sh/g, 'sh'); // Keep sh as is
        result = result.replace(/zh/g, 'zh'); // Keep zh as is
        result = result.replace(/rr/g, 'r'); // Simplify rr to r
        
        // Improve vowel combinations
        result = result.replace(/ah-ah/g, 'ah'); // Remove duplicate ah
        result = result.replace(/ee-ee/g, 'ee'); // Remove duplicate ee
        result = result.replace(/oo-oo/g, 'oo'); // Remove duplicate oo
        result = result.replace(/oh-oh/g, 'oh'); // Remove duplicate oh
        
        // Improve word boundaries
        result = result.replace(/-/g, ' '); // Replace hyphens with spaces
        result = result.replace(/\s+/g, ' '); // Normalize spaces
        result = result.trim(); // Remove leading/trailing spaces
        
        // Capitalize first letter of each word for better pronunciation
        result = result.split(' ').map(word => 
            word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
        ).join(' ');
        
        return result;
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
        
        // Convert Armenian text to phonetic based on voice type
        let phoneticText;
        if (this.preferredVoice && this.preferredVoice.lang.startsWith('ru')) {
            // Use Armenian phonetic for Russian voice
            phoneticText = this.convertToArmenianPhonetic(text);
        } else {
            // Use English phonetic for other voices
            phoneticText = this.convertToPhonetic(text);
        }
        
        return new Promise((resolve, reject) => {
            const utterance = new SpeechSynthesisUtterance(phoneticText);
            
            // Set voice
            if (this.preferredVoice) {
                utterance.voice = this.preferredVoice;
                // Set language based on voice
                if (this.preferredVoice.lang.startsWith('ru')) {
                    utterance.lang = 'ru-RU';
                } else if (this.preferredVoice.lang.startsWith('hy')) {
                    utterance.lang = 'hy-AM';
                } else {
                    utterance.lang = 'en-US';
                }
            } else {
                utterance.lang = 'en-US';
            }
            
            // Set speech parameters
            utterance.volume = options.volume || this.volume;
            utterance.rate = options.rate || this.rate;
            utterance.pitch = options.pitch || this.pitch;
            
            // Event handlers
            utterance.onstart = () => {
                console.log('ArmTTS speaking:', phoneticText);
                console.log('Using voice:', this.preferredVoice ? this.preferredVoice.name : 'default');
                console.log('Voice language:', this.preferredVoice ? this.preferredVoice.lang : 'unknown');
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
