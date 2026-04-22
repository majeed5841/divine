// Divine Tools Hub - Main JavaScript

// Zodiac Signs Data
const zodiacSigns = [
    { name: 'Aries', symbol: '♈', start: '03-21', end: '04-19', element: 'Fire', quality: 'Cardinal', ruler: 'Mars' },
    { name: 'Taurus', symbol: '♉', start: '04-20', end: '05-20', element: 'Earth', quality: 'Fixed', ruler: 'Venus' },
    { name: 'Gemini', symbol: '♊', start: '05-21', end: '06-20', element: 'Air', quality: 'Mutable', ruler: 'Mercury' },
    { name: 'Cancer', symbol: '♋', start: '06-21', end: '07-22', element: 'Water', quality: 'Cardinal', ruler: 'Moon' },
    { name: 'Leo', symbol: '♌', start: '07-23', end: '08-22', element: 'Fire', quality: 'Fixed', ruler: 'Sun' },
    { name: 'Virgo', symbol: '♍', start: '08-23', end: '09-22', element: 'Earth', quality: 'Mutable', ruler: 'Mercury' },
    { name: 'Libra', symbol: '♎', start: '09-23', end: '10-22', element: 'Air', quality: 'Cardinal', ruler: 'Venus' },
    { name: 'Scorpio', symbol: '♏', start: '10-23', end: '11-21', element: 'Water', quality: 'Fixed', ruler: 'Pluto' },
    { name: 'Sagittarius', symbol: '♐', start: '11-22', end: '12-21', element: 'Fire', quality: 'Mutable', ruler: 'Jupiter' },
    { name: 'Capricorn', symbol: '♑', start: '12-22', end: '01-19', element: 'Earth', quality: 'Cardinal', ruler: 'Saturn' },
    { name: 'Aquarius', symbol: '♒', start: '01-20', end: '02-18', element: 'Air', quality: 'Fixed', ruler: 'Uranus' },
    { name: 'Pisces', symbol: '♓', start: '02-19', end: '03-20', element: 'Water', quality: 'Mutable', ruler: 'Neptune' }
];

// Tarot Cards Data
const tarotCards = [
    { name: 'The Fool', number: 0, meaning: 'New beginnings, innocence, spontaneity', reversed: 'Recklessness, risk-taking' },
    { name: 'The Magician', number: 1, meaning: 'Manifestation, resourcefulness, power', reversed: 'Manipulation, poor planning' },
    { name: 'The High Priestess', number: 2, meaning: 'Intuition, sacred knowledge, divine feminine', reversed: 'Secrets, disconnected from intuition' },
    { name: 'The Empress', number: 3, meaning: 'Femininity, beauty, nature, nurturing', reversed: 'Creative block, dependence on others' },
    { name: 'The Emperor', number: 4, meaning: 'Authority, establishment, structure', reversed: 'Domination, excessive control' },
    { name: 'The Hierophant', number: 5, meaning: 'Spiritual wisdom, religious beliefs, conformity', reversed: 'Personal beliefs, freedom' },
    { name: 'The Lovers', number: 6, meaning: 'Love, harmony, relationships, values alignment', reversed: 'Self-love, disharmony, imbalance' },
    { name: 'The Chariot', number: 7, meaning: 'Control, willpower, success, action', reversed: 'Self-discipline, opposition, lack of direction' },
    { name: 'Strength', number: 8, meaning: 'Strength, courage, persuasion, influence', reversed: 'Inner strength, self-doubt, low energy' },
    { name: 'The Hermit', number: 9, meaning: 'Soul-searching, introspection, being alone', reversed: 'Isolation, loneliness, withdrawal' },
    { name: 'Wheel of Fortune', number: 10, meaning: 'Good luck, karma, life cycles, destiny', reversed: 'Bad luck, resistance to change' },
    { name: 'Justice', number: 11, meaning: 'Justice, fairness, truth, cause and effect', reversed: 'Unfairness, lack of accountability' },
    { name: 'The Hanged Man', number: 12, meaning: 'Pause, surrender, letting go, new perspectives', reversed: 'Delays, resistance, stalling' },
    { name: 'Death', number: 13, meaning: 'Endings, change, transformation, transition', reversed: 'Resistance to change, personal transformation' },
    { name: 'Temperance', number: 14, meaning: 'Balance, moderation, patience, purpose', reversed: 'Imbalance, excess, self-healing' },
    { name: 'The Devil', number: 15, meaning: 'Shadow self, attachment, addiction, restriction', reversed: 'Releasing limiting beliefs, exploring dark thoughts' },
    { name: 'The Tower', number: 16, meaning: 'Sudden change, upheaval, chaos, revelation', reversed: 'Personal transformation, fear of change' },
    { name: 'The Star', number: 17, meaning: 'Hope, faith, purpose, renewal, spirituality', reversed: 'Lack of faith, despair, self-trust' },
    { name: 'The Moon', number: 18, meaning: 'Illusion, fear, anxiety, subconscious, intuition', reversed: 'Release of fear, repressed emotion' },
    { name: 'The Sun', number: 19, meaning: 'Positivity, fun, warmth, success, vitality', reversed: 'Inner child, feeling down, overly optimistic' },
    { name: 'Judgement', number: 20, meaning: 'Judgement, rebirth, inner calling, absolution', reversed: 'Self-doubt, inner critic, ignoring the call' },
    { name: 'The World', number: 21, meaning: 'Completion, integration, accomplishment, travel', reversed: 'Seeking personal closure, short-cuts, delays' }
];

// Utility Functions
function getZodiacSign(month, day) {
    const date = `${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    
    for (let sign of zodiacSigns) {
        const [startMonth, startDay] = sign.start.split('-').map(Number);
        const [endMonth, endDay] = sign.end.split('-').map(Number);
        
        const startDate = new Date(2000, startMonth - 1, startDay);
        const endDate = new Date(2000, endMonth - 1, endDay);
        const currentDate = new Date(2000, month - 1, day);
        
        if (sign.start > sign.end) {
            // Signs that span across year end (Capricorn, Aquarius, Pisces)
            if (currentDate >= startDate || currentDate <= endDate) {
                return sign;
            }
        } else {
            if (currentDate >= startDate && currentDate <= endDate) {
                return sign;
            }
        }
    }
    
    return zodiacSigns[0]; // Default to Aries
}

function calculateLifePathNumber(birthDate) {
    const dateStr = birthDate.replace(/-/g, '');
    let sum = 0;
    
    for (let char of dateStr) {
        sum += parseInt(char);
    }
    
    // Reduce to single digit or master number
    while (sum > 9 && sum !== 11 && sum !== 22 && sum !== 33) {
        let newSum = 0;
        while (sum > 0) {
            newSum += sum % 10;
            sum = Math.floor(sum / 10);
        }
        sum = newSum;
    }
    
    return sum;
}

function calculateDestinyNumber(fullName) {
    const letterValues = {
        'a': 1, 'b': 2, 'c': 3, 'd': 4, 'e': 5, 'f': 6, 'g': 7, 'h': 8, 'i': 9,
        'j': 1, 'k': 2, 'l': 3, 'm': 4, 'n': 5, 'o': 6, 'p': 7, 'q': 8, 'r': 9,
        's': 1, 't': 2, 'u': 3, 'v': 4, 'w': 5, 'x': 6, 'y': 7, 'z': 8
    };
    
    const name = fullName.toLowerCase().replace(/[^a-z]/g, '');
    let sum = 0;
    
    for (let char of name) {
        sum += letterValues[char] || 0;
    }
    
    // Reduce to single digit or master number
    while (sum > 9 && sum !== 11 && sum !== 22 && sum !== 33) {
        let newSum = 0;
        while (sum > 0) {
            newSum += sum % 10;
            sum = Math.floor(sum / 10);
        }
        sum = newSum;
    }
    
    return sum;
}

function calculateCompatibility(sign1, sign2) {
    const elements = {
        'Fire': ['Fire', 'Air'],
        'Earth': ['Earth', 'Water'],
        'Air': ['Air', 'Fire'],
        'Water': ['Water', 'Earth']
    };
    
    const s1 = zodiacSigns.find(s => s.name === sign1);
    const s2 = zodiacSigns.find(s => s.name === sign2);
    
    if (!s1 || !s2) return 50;
    
    let score = 50;
    
    // Element compatibility
    if (elements[s1.element].includes(s2.element)) {
        score += 25;
    }
    
    // Same element bonus
    if (s1.element === s2.element) {
        score += 10;
    }
    
    // Quality compatibility
    if (s1.quality === s2.quality) {
        score += 10;
    } else if (
        (s1.quality === 'Cardinal' && s2.quality === 'Fixed') ||
        (s1.quality === 'Fixed' && s2.quality === 'Mutable') ||
        (s1.quality === 'Mutable' && s2.quality === 'Cardinal')
    ) {
        score += 5;
    }
    
    return Math.min(score, 100);
}

function getRandomTarotCard() {
    const index = Math.floor(Math.random() * tarotCards.length);
    const isReversed = Math.random() > 0.5;
    return {
        ...tarotCards[index],
        reversed: isReversed,
        interpretation: isReversed ? tarotCards[index].reversed : tarotCards[index].meaning
    };
}

function getChineseZodiac(year) {
    const animals = [
        'Rat', 'Ox', 'Tiger', 'Rabbit', 'Dragon', 'Snake',
        'Horse', 'Goat', 'Monkey', 'Rooster', 'Dog', 'Pig'
    ];
    
    const index = (year - 4) % 12;
    return animals[index >= 0 ? index : index + 12];
}

function getAngelNumberMeaning(number) {
    const meanings = {
        '111': 'Manifestation and new beginnings',
        '222': 'Balance and harmony in relationships',
        '333': 'Protection and guidance from ascended masters',
        '444': 'Angels are surrounding you with love',
        '555': 'Major life changes are coming',
        '666': 'Focus on love and compassion',
        '777': 'Spiritual awakening and enlightenment',
        '888': 'Financial abundance and success',
        '999': 'Completion of a cycle',
        '1010': 'Spiritual growth and awakening',
        '1212': 'Positive changes and new opportunities'
    };
    
    return meanings[number] || 'A message of encouragement from the universe';
}

// Form Handlers
function handleBirthChartForm(e) {
    e.preventDefault();
    
    const name = document.getElementById('name')?.value || 'Seeker';
    const birthDate = document.getElementById('birthDate')?.value;
    const birthTime = document.getElementById('birthTime')?.value || '12:00';
    const birthPlace = document.getElementById('birthPlace')?.value || 'Unknown';
    
    if (!birthDate) {
        alert('Please enter your birth date');
        return;
    }
    
    const dateObj = new Date(birthDate);
    const sunSign = getZodiacSign(dateObj.getMonth() + 1, dateObj.getDate());
    const lifePath = calculateLifePathNumber(birthDate);
    
    // Generate mock moon and rising signs based on birth time
    const hour = parseInt(birthTime.split(':')[0]);
    const moonSignIndex = (zodiacSigns.indexOf(sunSign) + Math.floor(hour / 2)) % 12;
    const risingSignIndex = (zodiacSigns.indexOf(sunSign) + Math.floor(hour / 3)) % 12;
    
    const resultsHTML = `
        <div class="result-title">🌟 Your Birth Chart Analysis</div>
        
        <div class="result-summary">
            <h3>✨ Summary for ${name}</h3>
            <p>Your cosmic blueprint reveals a powerful combination of energies. With your Sun in ${sunSign.name}, you possess innate qualities of leadership and creativity. Your soul's journey is guided by Life Path Number ${lifePath}, indicating a path of ${getLifePathMeaning(lifePath)}.</p>
        </div>
        
        <div class="key-data">
            <div class="data-item">
                <div class="label">☀️ Sun Sign</div>
                <div class="value">${sunSign.symbol} ${sunSign.name}</div>
            </div>
            <div class="data-item">
                <div class="label">🌙 Moon Sign</div>
                <div class="value">${zodiacSigns[moonSignIndex].symbol} ${zodiacSigns[moonSignIndex].name}</div>
            </div>
            <div class="data-item">
                <div class="label">⬆️ Rising Sign</div>
                <div class="value">${zodiacSigns[risingSignIndex].symbol} ${zodiacSigns[risingSignIndex].name}</div>
            </div>
            <div class="data-item">
                <div class="label">🔢 Life Path</div>
                <div class="value">${lifePath}</div>
            </div>
        </div>
        
        <div class="interpretation">
            <h3>🧠 Your Cosmic Interpretation</h3>
            <p><strong>Sun in ${sunSign.name}:</strong> As a ${sunSign.name}, you are naturally ${getSignTraits(sunSign.name)}. Your ${sunSign.element} element gives you ${getElementDescription(sunSign.element)}, while your ${sunSign.quality} quality means you approach life with ${getQualityDescription(sunSign.quality)}.</p>
            <p><strong>Moon in ${zodiacSigns[moonSignIndex].name}:</strong> Your emotional nature is influenced by ${zodiacSigns[moonSignIndex].name}, making you feel most secure when ${getMoonSignDescription(zodiacSigns[moonSignIndex].name)}.</p>
            <p><strong>Rising in ${zodiacSigns[risingSignIndex].name}:</strong> Others perceive you through the lens of ${zodiacSigns[risingSignIndex].name}, seeing you as someone who ${getRisingSignDescription(zodiacSigns[risingSignIndex].name)}.</p>
        </div>
        
        <div class="insights">
            <h3>❤️ Personalized Insights & Advice</h3>
            <ul>
                <li>Embrace your natural ${sunSign.element} energy to fuel your ambitions</li>
                <li>Your Life Path ${lifePath} suggests focusing on ${getLifePathAdvice(lifePath)}</li>
                <li>The combination of your Sun and Moon signs creates unique opportunities for ${getSunMoonCombination(sunSign.name, zodiacSigns[moonSignIndex].name)}</li>
                <li>This week, pay special attention to matters related to your ${getWeeklyFocus(sunSign.name)} sector</li>
            </ul>
        </div>
        
        <div class="bonus-section">
            <h3>⚡ Bonus Cosmic Insight</h3>
            <p>Your dominant planet is ${getDominantPlanet(sunSign.name)}, bringing extra emphasis to ${getPlanetInfluence(getDominantPlanet(sunSign.name))} in your life. Lucky numbers: ${getLuckyNumbers(lifePath, sunSign.name)}. Lucky color: ${getLuckyColor(sunSign.element)}.</p>
        </div>
        
        <div class="related-tools">
            <h3>You May Also Like</h3>
            <div class="related-grid">
                <a href="love-compatibility.html" class="related-tool">💕 Love Compatibility</a>
                <a href="numerology.html" class="related-tool">🔢 Full Numerology</a>
                <a href="tarot.html" class="related-tool">🎴 Daily Tarot</a>
                <a href="moon-phase.html" class="related-tool">🌙 Moon Phase</a>
            </div>
        </div>
    `;
    
    const resultsSection = document.querySelector('.results-section');
    resultsSection.innerHTML = resultsHTML;
    resultsSection.classList.add('active');
    resultsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// Helper functions for interpretations
function getLifePathMeaning(number) {
    const meanings = {
        1: 'leadership and independence',
        2: 'cooperation and diplomacy',
        3: 'creativity and self-expression',
        4: 'stability and hard work',
        5: 'freedom and adventure',
        6: 'nurturing and responsibility',
        7: 'spiritual growth and analysis',
        8: 'material success and authority',
        9: 'humanitarianism and completion',
        11: 'spiritual illumination and intuition',
        22: 'master building and manifestation',
        33: 'master teaching and healing'
    };
    return meanings[number] || 'personal growth';
}

function getSignTraits(sign) {
    const traits = {
        'Aries': 'bold, energetic, and pioneering',
        'Taurus': 'reliable, patient, and grounded',
        'Gemini': 'curious, adaptable, and communicative',
        'Cancer': 'nurturing, intuitive, and protective',
        'Leo': 'confident, creative, and generous',
        'Virgo': 'analytical, practical, and detail-oriented',
        'Libra': 'diplomatic, charming, and balanced',
        'Scorpio': 'intense, passionate, and transformative',
        'Sagittarius': 'optimistic, adventurous, and philosophical',
        'Capricorn': 'ambitious, disciplined, and responsible',
        'Aquarius': 'innovative, independent, and humanitarian',
        'Pisces': 'compassionate, imaginative, and intuitive'
    };
    return traits[sign] || 'unique and special';
}

function getElementDescription(element) {
    const descriptions = {
        'Fire': 'passion, enthusiasm, and dynamic energy',
        'Earth': 'practicality, stability, and groundedness',
        'Air': 'intellectual curiosity, communication skills, and social grace',
        'Water': 'emotional depth, intuition, and empathy'
    };
    return descriptions[element] || 'special qualities';
}

function getQualityDescription(quality) {
    const descriptions = {
        'Cardinal': 'initiative and leadership',
        'Fixed': 'determination and persistence',
        'Mutable': 'adaptability and flexibility'
    };
    return descriptions[quality] || 'unique approach';
}

function getMoonSignDescription(sign) {
    return `you experience ${sign === 'Cancer' ? 'deep emotional connections' : sign === 'Leo' ? 'creative expression' : 'emotional fulfillment through your natural instincts'}`;
}

function getRisingSignDescription(sign) {
    return `exhibits ${sign === 'Aries' ? 'confidence and initiative' : sign === 'Libra' ? 'charm and diplomacy' : 'the distinctive qualities of this sign'}`;
}

function getSunMoonCombination(sun, moon) {
    return 'personal growth and self-discovery';
}

function getWeeklyFocus(sign) {
    return 'personal';
}

function getDominantPlanet(sign) {
    const planets = {
        'Aries': 'Mars', 'Taurus': 'Venus', 'Gemini': 'Mercury',
        'Cancer': 'Moon', 'Leo': 'Sun', 'Virgo': 'Mercury',
        'Libra': 'Venus', 'Scorpio': 'Pluto', 'Sagittarius': 'Jupiter',
        'Capricorn': 'Saturn', 'Aquarius': 'Uranus', 'Pisces': 'Neptune'
    };
    return planets[sign] || 'Your ruling planet';
}

function getPlanetInfluence(planet) {
    const influences = {
        'Sun': 'identity and self-expression',
        'Moon': 'emotions and intuition',
        'Mercury': 'communication and intellect',
        'Venus': 'love and beauty',
        'Mars': 'action and desire',
        'Jupiter': 'expansion and luck',
        'Saturn': 'discipline and structure',
        'Uranus': 'innovation and change',
        'Neptune': 'dreams and spirituality',
        'Pluto': 'transformation and power'
    };
    return influences[planet] || 'cosmic influence';
}

function getLuckyNumbers(lifePath, sign) {
    const base = lifePath;
    const nums = [base, base + 1, base * 2, base + 7, base + 11].slice(0, 3);
    return nums.join(', ');
}

function getLuckyColor(element) {
    const colors = {
        'Fire': 'Red or Orange',
        'Earth': 'Green or Brown',
        'Air': 'Yellow or Light Blue',
        'Water': 'Blue or Silver'
    };
    return colors[element] || 'Purple';
}

function handleCompatibilityForm(e) {
    e.preventDefault();
    
    const name1 = document.getElementById('name1')?.value || 'Person 1';
    const dob1 = document.getElementById('dob1')?.value;
    const name2 = document.getElementById('name2')?.value || 'Person 2';
    const dob2 = document.getElementById('dob2')?.value;
    
    if (!dob1 || !dob2) {
        alert('Please enter both birth dates');
        return;
    }
    
    const date1 = new Date(dob1);
    const date2 = new Date(dob2);
    
    const sign1 = getZodiacSign(date1.getMonth() + 1, date1.getDate());
    const sign2 = getZodiacSign(date2.getMonth() + 1, date2.getDate());
    
    const compatibility = calculateCompatibility(sign1.name, sign2.name);
    
    const resultsHTML = `
        <div class="result-title">💕 Love Compatibility Analysis</div>
        
        <div class="result-summary">
            <h3>✨ ${name1} & ${name2}</h3>
            <p>Your cosmic connection scores <strong>${compatibility}%</strong>! This ${sign1.name} and ${sign2.name} pairing creates ${getCompatibilityDescription(compatibility)}.</p>
        </div>
        
        <div class="key-data">
            <div class="data-item">
                <div class="label">${name1}'s Sign</div>
                <div class="value">${sign1.symbol} ${sign1.name}</div>
            </div>
            <div class="data-item">
                <div class="label">${name2}'s Sign</div>
                <div class="value">${sign2.symbol} ${sign2.name}</div>
            </div>
            <div class="data-item">
                <div class="label">Element Match</div>
                <div class="value">${sign1.element} + ${sign2.element}</div>
            </div>
            <div class="data-item">
                <div class="label">Compatibility</div>
                <div class="value">${compatibility}%</div>
            </div>
        </div>
        
        <div class="interpretation">
            <h3>🧠 Relationship Dynamics</h3>
            <p><strong>${sign1.name} (${sign1.element}) meets ${sign2.name} (${sign2.element}):</strong> ${getDetailedCompatibility(sign1, sign2)}</p>
            <p><strong>Strengths:</strong> Your relationship thrives on ${getRelationshipStrengths(sign1, sign2)}.</p>
            <p><strong>Challenges:</strong> Be mindful of ${getRelationshipChallenges(sign1, sign2)}.</p>
        </div>
        
        <div class="insights">
            <h3>❤️ Relationship Advice</h3>
            <ul>
                <li>Communication is key: ${getCommunicationTip(sign1, sign2)}</li>
                <li>Romantic compatibility: ${getRomanceTip(sign1, sign2)}</li>
                <li>Long-term potential: ${getLongTermTip(sign1, sign2)}</li>
                <li>Growth opportunity: Focus on ${getGrowthOpportunity(sign1, sign2)}</li>
            </ul>
        </div>
        
        <div class="bonus-section">
            <h3>⚡ Fun Facts About Your Match</h3>
            <p>Celebrity couples with similar pairings include famous ${sign1.name}-${sign2.name} combinations! Your best date activity: ${getDateIdea(sign1, sign2)}. Relationship mantra: "${getRelationshipMantra(sign1, sign2)}"</p>
        </div>
        
        <div class="related-tools">
            <h3>Explore More</h3>
            <div class="related-grid">
                <a href="synastry-chart.html" class="related-tool">📊 Synastry Chart</a>
                <a href="relationship-timeline.html" class="related-tool">⏰ Relationship Timeline</a>
                <a href="tarot-love.html" class="related-tool">🎴 Love Tarot</a>
                <a href="soulmate-finder.html" class="related-tool">🔮 Soulmate Finder</a>
            </div>
        </div>
    `;
    
    const resultsSection = document.querySelector('.results-section');
    resultsSection.innerHTML = resultsHTML;
    resultsSection.classList.add('active');
    resultsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function getCompatibilityDescription(score) {
    if (score >= 90) return 'an exceptional cosmic match';
    if (score >= 75) return 'a highly compatible partnership';
    if (score >= 60) return 'a balanced relationship with great potential';
    if (score >= 45) return 'an interesting dynamic that requires work';
    return 'a challenging but growth-oriented connection';
}

function getDetailedCompatibility(s1, s2) {
    return `This pairing brings together the ${s1.element} energy of ${s1.name} with the ${s2.element} nature of ${s2.name}, creating ${s1.element === s2.element ? 'a harmonious resonance' : 'a dynamic interplay of complementary forces'}.`;
}

function getRelationshipStrengths(s1, s2) {
    return 'mutual understanding, shared values, and complementary energies';
}

function getRelationshipChallenges(s1, s2) {
    return 'different approaches to decision-making and varying emotional needs';
}

function getCommunicationTip(s1, s2) {
    return 'Practice active listening and express your needs clearly';
}

function getRomanceTip(s1, s2) {
    return 'Keep the spark alive through spontaneous gestures and quality time';
}

function getLongTermTip(s1, s2) {
    return 'Build on your shared goals while respecting individual differences';
}

function getGrowthOpportunity(s1, s2) {
    return 'learning from each other\'s unique perspectives';
}

function getDateIdea(s1, s2) {
    return 'a romantic dinner followed by stargazing';
}

function getRelationshipMantra(s1, s2) {
    return 'Together we grow, together we shine';
}

function handleNumerologyForm(e) {
    e.preventDefault();
    
    const fullName = document.getElementById('fullName')?.value || 'Seeker';
    const birthDate = document.getElementById('birthDate')?.value;
    
    if (!birthDate) {
        alert('Please enter your birth date');
        return;
    }
    
    const lifePath = calculateLifePathNumber(birthDate);
    const destiny = calculateDestinyNumber(fullName);
    const soulUrge = calculateDestinyNumber(fullName.split(' ').map(n => n[0]).join(''));
    
    const resultsHTML = `
        <div class="result-title">🔢 Your Numerology Reading</div>
        
        <div class="result-summary">
            <h3>✨ Numerology Profile for ${fullName}</h3>
            <p>Your numbers reveal a fascinating story. With Life Path ${lifePath} and Destiny Number ${destiny}, you are here to ${getNumerologyPurpose(lifePath, destiny)}.</p>
        </div>
        
        <div class="key-data">
            <div class="data-item">
                <div class="label">🎯 Life Path Number</div>
                <div class="value">${lifePath}</div>
            </div>
            <div class="data-item">
                <div class="label">⭐ Destiny Number</div>
                <div class="value">${destiny}</div>
            </div>
            <div class="data-item">
                <div class="label">💖 Soul Urge Number</div>
                <div class="value">${soulUrge}</div>
            </div>
            <div class="data-item">
                <div class="label">🌟 Personality Number</div>
                <div class="value">${calculatePersonalityNumber(fullName)}</div>
            </div>
        </div>
        
        <div class="interpretation">
            <h3>🧠 Understanding Your Numbers</h3>
            <p><strong>Life Path ${lifePath}:</strong> ${getLifePathInterpretation(lifePath)}</p>
            <p><strong>Destiny Number ${destiny}:</strong> ${getDestinyInterpretation(destiny)}</p>
            <p><strong>Soul Urge ${soulUrge}:</strong> ${getSoulUrgeInterpretation(soulUrge)}</p>
        </div>
        
        <div class="insights">
            <h3>❤️ Personal Guidance</h3>
            <ul>
                <li>Career path: You thrive in environments that allow ${getCareerGuidance(lifePath)}</li>
                <li>Relationships: Look for partners who ${getRelationshipGuidance(lifePath)}</li>
                <li>Personal growth: Focus on ${getGrowthGuidance(lifePath)}</li>
                <li>Lucky days: Days that reduce to ${lifePath} are especially favorable</li>
            </ul>
        </div>
        
        <div class="bonus-section">
            <h3>⚡ Numerology Secrets</h3>
            <p>Your power number is ${Math.max(lifePath, destiny)}. When life path and destiny align (both ${lifePath === destiny ? 'matching!' : 'different but complementary'}), it creates ${lifePath === destiny ? 'a focused life purpose' : 'a dynamic range of experiences'}. Gemstone recommendation: ${getGemstone(lifePath)}.</p>
        </div>
        
        <div class="related-tools">
            <h3>Continue Your Journey</h3>
            <div class="related-grid">
                <a href="birth-chart.html" class="related-tool">🌟 Birth Chart</a>
                <a href="name-numerology.html" class="related-tool">📝 Name Analysis</a>
                <a href="angel-number.html" class="related-tool">👼 Angel Numbers</a>
                <a href="daily-horoscope.html" class="related-tool">📅 Daily Horoscope</a>
            </div>
        </div>
    `;
    
    const resultsSection = document.querySelector('.results-section');
    resultsSection.innerHTML = resultsHTML;
    resultsSection.classList.add('active');
    resultsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function calculatePersonalityNumber(name) {
    const consonants = name.toLowerCase().replace(/[aeiou\s]/g, '');
    return calculateDestinyNumber(consonants);
}

function getNumerologyPurpose(lp, dest) {
    return 'fulfill your unique destiny through personal growth and service';
}

function getLifePathInterpretation(num) {
    const interpretations = {
        1: 'You are a natural leader, destined to pioneer new paths and inspire others through your independence and originality.',
        2: 'You are a peacemaker and diplomat, bringing harmony to situations and supporting others through your sensitivity.',
        3: 'You are a creative communicator, here to express yourself artistically and bring joy to the world.',
        4: 'You are a builder, creating solid foundations through hard work, discipline, and practical thinking.',
        5: 'You are an adventurer, seeking freedom and variety while adapting to change with versatility.',
        6: 'You are a nurturer, responsible for caring for others and creating beauty and harmony in your environment.',
        7: 'You are a seeker of truth, drawn to spiritual and intellectual pursuits that uncover deeper meanings.',
        8: 'You are a powerhouse of manifestation, capable of achieving material success and wielding authority wisely.',
        9: 'You are a humanitarian, here to serve the greater good and complete karmic cycles.',
        11: 'As a master number, you are a spiritual messenger with heightened intuition and the ability to inspire others.',
        22: 'As a master builder, you have the potential to turn grand visions into reality that benefits humanity.',
        33: 'As a master teacher, you embody unconditional love and have the gift of healing and uplifting others.'
    };
    return interpretations[num] || 'You have a unique path to discover.';
}

function getDestinyInterpretation(num) {
    return `Your destiny number ${num} indicates talents and abilities you are meant to develop and share with the world.`;
}

function getSoulUrgeInterpretation(num) {
    return `Your soul urge number ${num} reveals your heart\'s deepest desires and what truly motivates you.`;
}

function getCareerGuidance(num) {
    return 'expressing your unique talents and leading initiatives';
}

function getRelationshipGuidance(num) {
    return 'appreciate your independence while supporting your goals';
}

function getGrowthGuidance(num) {
    return 'developing confidence and trusting your instincts';
}

function getGemstone(num) {
    const gems = {
        1: 'Ruby or Garnet', 2: 'Moonstone or Pearl', 3: 'Topaz or Amber',
        4: 'Sapphire or Emerald', 5: 'Aquamarine or Turquoise', 6: 'Rose Quartz',
        7: 'Amethyst', 8: 'Diamond or Black Onyx', 9: 'Opal or Tourmaline'
    };
    return gems[num] || 'Clear Quartz';
}

function handleTarotForm(e) {
    e.preventDefault();
    
    const question = document.getElementById('question')?.value || 'General guidance';
    const card = getRandomTarotCard();
    
    const resultsHTML = `
        <div class="result-title">🎴 Your Tarot Reading</div>
        
        <div class="result-summary">
            <h3>✨ Question: "${question}"</h3>
            <p>The cards have spoken! You drew <strong>${card.name}</strong>${card.reversed ? ' (Reversed)' : ''}, revealing ${card.interpretation.toLowerCase()}.</p>
        </div>
        
        <div class="key-data">
            <div class="data-item">
                <div class="label">🎴 Card Drawn</div>
                <div class="value">${card.name}</div>
            </div>
            <div class="data-item">
                <div class="label">🔢 Number</div>
                <div class="value">${card.number}</div>
            </div>
            <div class="data-item">
                <div class="label">🔄 Position</div>
                <div class="value">${card.reversed ? 'Reversed' : 'Upright'}</div>
            </div>
            <div class="data-item">
                <div class="label">💫 Energy</div>
                <div class="value">${card.reversed ? 'Internal' : 'External'}</div>
            </div>
        </div>
        
        <div class="interpretation">
            <h3>🧠 Card Interpretation</h3>
            <p><strong>${card.name} ${card.reversed ? '(Reversed)' : ''}:</strong> ${getTarotInterpretation(card, question)}</p>
            <p><strong>Upright Meaning:</strong> ${card.meaning}</p>
            <p><strong>Reversed Meaning:</strong> ${card.reversed}</p>
        </div>
        
        <div class="insights">
            <h3>❤️ Guidance for Your Situation</h3>
            <ul>
                <li>What to embrace: ${getTarotAdvice(card, 'embrace')}</li>
                <li>What to release: ${getTarotAdvice(card, 'release')}</li>
                <li>Action step: ${getTarotAdvice(card, 'action')}</li>
                <li>Affirmation: "${getTarotAffirmation(card)}"</li>
            </ul>
        </div>
        
        <div class="bonus-section">
            <h3>⚡ Additional Insight</h3>
            <p>${card.name} resonates with ${getTarotAstrology(card)} energy. Meditate on this card for ${card.reversed ? '5 minutes in the evening' : '5 minutes in the morning'} to deepen your connection with its message.</p>
        </div>
        
        <div class="related-tools">
            <h3>More Divination Tools</h3>
            <div class="related-grid">
                <a href="daily-tarot.html" class="related-tool">☀️ Daily Card</a>
                <a href="tarot-love.html" class="related-tool">💕 Love Spread</a>
                <a href="birth-chart.html" class="related-tool">🌟 Birth Chart</a>
                <a href="angel-number.html" class="related-tool">👼 Angel Numbers</a>
            </div>
        </div>
    `;
    
    const resultsSection = document.querySelector('.results-section');
    resultsSection.innerHTML = resultsHTML;
    resultsSection.classList.add('active');
    resultsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function getTarotInterpretation(card, question) {
    return `Regarding "${question}", ${card.name} suggests that ${card.interpretation.toLowerCase()}. ${card.reversed ? 'The reversed position indicates internal blocks or delayed manifestation.' : 'The upright position shows these energies are actively flowing in your life.'}`;
}

function getTarotAdvice(card, type) {
    const advice = {
        'embrace': 'the lessons this card brings',
        'release': 'fear and limiting beliefs',
        'action': 'take one small step toward your goal today'
    };
    return advice[type];
}

function getTarotAffirmation(card) {
    return `I trust the wisdom of ${card.name} and embrace its guidance`;
}

function getTarotAstrology(card) {
    const associations = {
        0: 'Uranus', 1: 'Mercury', 2: 'Moon', 3: 'Venus', 4: 'Sun',
        5: 'Taurus', 6: 'Gemini', 7: 'Cancer', 8: 'Leo', 9: 'Virgo',
        10: 'Jupiter', 11: 'Libra', 12: 'Scorpio', 13: 'Sagittarius',
        14: 'Capricorn', 15: 'Aquarius', 16: 'Pisces', 17: 'Aquarius',
        18: 'Pisces', 19: 'Sun', 20: 'Fire', 21: 'Saturn'
    };
    return associations[card.number] || 'cosmic';
}

// Initialize forms when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Add form event listeners
    const birthChartForm = document.getElementById('birthChartForm');
    if (birthChartForm) {
        birthChartForm.addEventListener('submit', handleBirthChartForm);
    }
    
    const compatibilityForm = document.getElementById('compatibilityForm');
    if (compatibilityForm) {
        compatibilityForm.addEventListener('submit', handleCompatibilityForm);
    }
    
    const numerologyForm = document.getElementById('numerologyForm');
    if (numerologyForm) {
        numerologyForm.addEventListener('submit', handleNumerologyForm);
    }
    
    const tarotForm = document.getElementById('tarotForm');
    if (tarotForm) {
        tarotForm.addEventListener('submit', handleTarotForm);
    }
    
    // Add smooth scroll for navigation
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });
});
