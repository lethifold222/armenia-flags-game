/**
 * Audio Manager for Armenian TTS
 * Manages pre-recorded audio files for high-quality Armenian speech
 */

class AudioManager {
    constructor() {
        this.audioCache = new Map();
        this.isInitialized = false;
        this.volume = 1.0;
        this.currentAudio = null;
        
        // Base URL for audio files (can be changed to your server)
        this.baseUrl = './audio/';
        
        // Audio file mappings for countries
        this.audioFiles = {
            // Europe
            'Հայաստան': 'armenia.mp3',
            'Ռուսաստան': 'russia.mp3',
            'Գերմանիա': 'germany.mp3',
            'Ֆրանսիա': 'france.mp3',
            'Իտալիա': 'italy.mp3',
            'Իսպանիա': 'spain.mp3',
            'Մեծ Բրիտանիա': 'uk.mp3',
            'Նիդերլանդներ': 'netherlands.mp3',
            'Բելգիա': 'belgium.mp3',
            'Շվեյցարիա': 'switzerland.mp3',
            'Ավստրիա': 'austria.mp3',
            'Շվեդիա': 'sweden.mp3',
            'Նորվեգիա': 'norway.mp3',
            'Դանիա': 'denmark.mp3',
            'Ֆինլանդիա': 'finland.mp3',
            'Լեհաստան': 'poland.mp3',
            'Չեխիա': 'czech.mp3',
            'Հունգարիա': 'hungary.mp3',
            'Ռումինիա': 'romania.mp3',
            'Բուլղարիա': 'bulgaria.mp3',
            'Հունաստան': 'greece.mp3',
            'Թուրքիա': 'turkey.mp3',
            'Ուկրաինա': 'ukraine.mp3',
            'Բելառուս': 'belarus.mp3',
            'Լիտվա': 'lithuania.mp3',
            'Լատվիա': 'latvia.mp3',
            'Էստոնիա': 'estonia.mp3',
            'Իռլանդիա': 'ireland.mp3',
            'Պորտուգալիա': 'portugal.mp3',
            'Լյուքսեմբուրգ': 'luxembourg.mp3',
            'Մալթա': 'malta.mp3',
            'Կիպրոս': 'cyprus.mp3',
            'Սլովակիա': 'slovakia.mp3',
            'Սլովենիա': 'slovenia.mp3',
            'Խորվաթիա': 'croatia.mp3',
            'Սերբիա': 'serbia.mp3',
            'Բոսնիա և Հերցեգովինա': 'bosnia.mp3',
            'Չեռնոգորիա': 'montenegro.mp3',
            'Ալբանիա': 'albania.mp3',
            'Հյուսիսային Մակեդոնիա': 'macedonia.mp3',
            
            // Asia
            'Չինաստան': 'china.mp3',
            'Ճապոնիա': 'japan.mp3',
            'Հնդկաստան': 'india.mp3',
            'Հարավային Կորեա': 'south_korea.mp3',
            'Թաիլանդ': 'thailand.mp3',
            'Սինգապուր': 'singapore.mp3',
            'Ինդոնեզիա': 'indonesia.mp3',
            'Մալայզիա': 'malaysia.mp3',
            'Վիետնամ': 'vietnam.mp3',
            'Ֆիլիպիններ': 'philippines.mp3',
            'Բանգլադեշ': 'bangladesh.mp3',
            'Պակիստան': 'pakistan.mp3',
            'Աֆղանստան': 'afghanistan.mp3',
            'Իրան': 'iran.mp3',
            'Իրաք': 'iraq.mp3',
            'Սաուդյան Արաբիա': 'saudi_arabia.mp3',
            'Իսրայել': 'israel.mp3',
            'Լիբանան': 'lebanon.mp3',
            'Հորդանան': 'jordan.mp3',
            'Սիրիա': 'syria.mp3',
            'Ղազախստան': 'kazakhstan.mp3',
            'Ուզբեկստան': 'uzbekistan.mp3',
            'Ղրղզստան': 'kyrgyzstan.mp3',
            'Տաջիկստան': 'tajikistan.mp3',
            'Տուրկմենստան': 'turkmenistan.mp3',
            'Մոնղոլիա': 'mongolia.mp3',
            'Մյանմա': 'myanmar.mp3',
            'Կամբոջա': 'cambodia.mp3',
            'Լաոս': 'laos.mp3',
            'Բրունեյ': 'brunei.mp3',
            
            // Africa
            'Եգիպտոս': 'egypt.mp3',
            'Հարավային Աֆրիկա': 'south_africa.mp3',
            'Նիգերիա': 'nigeria.mp3',
            'Քենիա': 'kenya.mp3',
            'Մարոկկո': 'morocco.mp3',
            'Ալժիր': 'algeria.mp3',
            'Լիբիա': 'libya.mp3',
            'Թունիս': 'tunisia.mp3',
            'Եթովպիա': 'ethiopia.mp3',
            'Գանա': 'ghana.mp3',
            'Սենեգալ': 'senegal.mp3',
            'Կոտ դ\'Իվուար': 'ivory_coast.mp3',
            'Կամերուն': 'cameroon.mp3',
            'Կոնգո': 'congo.mp3',
            'Ուգանդա': 'uganda.mp3',
            'Տանզանիա': 'tanzania.mp3',
            'Զիմբաբվե': 'zimbabwe.mp3',
            'Բոտսվանա': 'botswana.mp3',
            'Նամիբիա': 'namibia.mp3',
            'Անգոլա': 'angola.mp3',
            'Մոզամբիկ': 'mozambique.mp3',
            'Մադագասկար': 'madagascar.mp3',
            'Մավրիկիոս': 'mauritius.mp3',
            'Սեյշելներ': 'seychelles.mp3',
            
            // Americas
            'ԱՄՆ': 'usa.mp3',
            'Կանադա': 'canada.mp3',
            'Բրազիլիա': 'brazil.mp3',
            'Արգենտինա': 'argentina.mp3',
            'Մեքսիկա': 'mexico.mp3',
            'Չիլի': 'chile.mp3',
            'Պերու': 'peru.mp3',
            'Կոլումբիա': 'colombia.mp3',
            'Վենեսուելա': 'venezuela.mp3',
            'Էկվադոր': 'ecuador.mp3',
            'Բոլիվիա': 'bolivia.mp3',
            'Պարագվայ': 'paraguay.mp3',
            'Ուրուգվայ': 'uruguay.mp3',
            'Գայանա': 'guyana.mp3',
            'Սուրինամ': 'suriname.mp3',
            'Կուբա': 'cuba.mp3',
            'Դոմինիկյան Հանրապետություն': 'dominican_republic.mp3',
            'Հայիթի': 'haiti.mp3',
            'Ճամայկա': 'jamaica.mp3',
            'Բարբադոս': 'barbados.mp3',
            'Տրինիդադ և Տոբագո': 'trinidad_tobago.mp3',
            'Գվատեմալա': 'guatemala.mp3',
            'Հոնդուրաս': 'honduras.mp3',
            'Նիկարագուա': 'nicaragua.mp3',
            'Կոստա Ռիկա': 'costa_rica.mp3',
            'Պանամա': 'panama.mp3',
            'Բելիզ': 'belize.mp3',
            
            // Oceania
            'Ավստրալիա': 'australia.mp3',
            'Նոր Զելանդիա': 'new_zealand.mp3',
            'Ֆիջի': 'fiji.mp3',
            'Պապուա Նոր Գվինեա': 'papua_new_guinea.mp3',
            'Սողոմոնյան Կղզիներ': 'solomon_islands.mp3',
            'Վանուատու': 'vanuatu.mp3',
            'Նոր Կալեդոնիա': 'new_caledonia.mp3',
            'Ֆրանսիական Պոլինեզիա': 'french_polynesia.mp3',
            'Սամոա': 'samoa.mp3',
            'Տոնգա': 'tonga.mp3',
            'Միկրոնեզիա': 'micronesia.mp3',
            'Մարշալյան Կղզիներ': 'marshall_islands.mp3',
            'Պալաու': 'palau.mp3',
            'Կիրիբատի': 'kiribati.mp3',
            'Նաուրու': 'nauru.mp3',
            'Տուվալու': 'tuvalu.mp3',
            
            // System messages
            'Ձայնը միացված է': 'sound_on.mp3',
            'Ձայնը անջատված է': 'sound_off.mp3',
            'Ճիշտ է!': 'correct.mp3',
            'Սխալ է': 'incorrect.mp3'
        };
        
        this.initialize();
    }
    
    async initialize() {
        console.log('AudioManager initializing...');
        this.isInitialized = true;
        console.log('AudioManager initialized successfully');
    }
    
    /**
     * Play audio for given text
     * @param {string} text - Text to play audio for
     * @param {Object} options - Audio options
     * @returns {Promise} - Promise that resolves when audio starts playing
     */
    async playAudio(text, options = {}) {
        if (!this.isInitialized) {
            console.error('AudioManager not initialized');
            return;
        }
        
        // Stop current audio
        this.stop();
        
        // Find audio file for text
        const audioFile = this.audioFiles[text];
        if (!audioFile) {
            console.warn('No audio file found for text:', text);
            return;
        }
        
        const audioUrl = this.baseUrl + audioFile;
        
        return new Promise((resolve, reject) => {
            // Check if audio is already cached
            if (this.audioCache.has(audioUrl)) {
                const audio = this.audioCache.get(audioUrl).cloneNode();
                this.playAudioElement(audio, resolve, reject, options);
                return;
            }
            
            // Load new audio
            const audio = new Audio(audioUrl);
            audio.preload = 'auto';
            
            audio.addEventListener('canplaythrough', () => {
                // Cache the audio
                this.audioCache.set(audioUrl, audio);
                this.playAudioElement(audio, resolve, reject, options);
            });
            
            audio.addEventListener('error', (event) => {
                console.error('Error loading audio:', audioUrl, event);
                reject(new Error(`Failed to load audio: ${audioUrl}`));
            });
            
            // Start loading
            audio.load();
        });
    }
    
    playAudioElement(audio, resolve, reject, options) {
        this.currentAudio = audio;
        audio.volume = options.volume || this.volume;
        
        audio.addEventListener('play', () => {
            console.log('AudioManager playing:', audio.src);
            resolve();
        });
        
        audio.addEventListener('error', (event) => {
            console.error('AudioManager error:', event);
            reject(event);
        });
        
        audio.addEventListener('ended', () => {
            console.log('AudioManager finished playing');
            this.currentAudio = null;
        });
        
        // Play the audio
        audio.play().catch(error => {
            console.error('Error playing audio:', error);
            reject(error);
        });
    }
    
    /**
     * Stop current audio
     */
    stop() {
        if (this.currentAudio) {
            this.currentAudio.pause();
            this.currentAudio.currentTime = 0;
            this.currentAudio = null;
        }
    }
    
    /**
     * Set volume
     * @param {number} volume - Volume level (0-1)
     */
    setVolume(volume) {
        this.volume = Math.max(0, Math.min(1, volume));
        if (this.currentAudio) {
            this.currentAudio.volume = this.volume;
        }
    }
    
    /**
     * Check if audio is currently playing
     * @returns {boolean} - True if playing
     */
    isPlaying() {
        return this.currentAudio && !this.currentAudio.paused;
    }
    
    /**
     * Get available audio files
     * @returns {Object} - Object with text to audio file mappings
     */
    getAvailableAudio() {
        return { ...this.audioFiles };
    }
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = AudioManager;
} else if (typeof window !== 'undefined') {
    window.AudioManager = AudioManager;
}
