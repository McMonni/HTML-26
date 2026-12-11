// Load words from the JSON dictionary
export async function loadWords() {
    try {
        const response = await fetch("./data/sanat.json");

        if (!response.ok) {
            throw new Error('Could not load dictionary');
        }

        const words = await response.json();

        console.log('Total words:', Array.isArray(words) ? words.length : Object.keys(words).length);

        return words;

    } catch (error) {
        console.log('Dictionary loading error:', error);
        return null;
    }
}

// Select a random word
export function selectRandomWord(words, filter = "kaikki") {
    if (!words) return "HIRSIPUU";

    let pool = [];

    if (!Array.isArray(words) && typeof words === "object") {
        pool = (filter !== "kaikki" && Array.isArray(words[filter]))
            ? words[filter]
            : Object.values(words).flat();
    } else if (Array.isArray(words)) {
        pool = words;
        if (filter === "helppo") pool = words.filter(w => w.length <= 5);
        if (filter === "keskivaikea") pool = words.filter(w => w.length >= 6 && w.length <= 8);
        if (filter === "vaikea") pool = words.filter(w => w.length >= 9);
        if (pool.length === 0) pool = words;
    }

    const randomIndex = Math.floor(Math.random() * pool.length);
    return pool[randomIndex].trim().toUpperCase();
}