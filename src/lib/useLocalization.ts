import { useEffect, useState } from 'react';

// Dictionary mapping for UI elements
const translations = {
    en: {
        nav: {
            home: 'Home',
            heatmap: 'View Heatmap',
            join: 'Join Initiative',
            title: 'CleanMadurai',
            about: 'About Us',
            rewards: 'Rewards',
            signin: 'Sign In',
            signout: 'Sign Out',
            donate: 'Donate'
        },
        hero: {
            tag: 'Join 5,000+ active citizens',
            titleP1: "Let's Keep",
            city: "Madurai",
            titleP2: "Clean & Beautiful",
            desc: "Snap a photo, report an issue, and watch it get resolved. Earn Green Points and climb the ranks as a top guardian of our city.",
            btnReport: "Report an Issue",
            btnHeatmap: "View Heatmap"
        },
        form: {
            title: "File a Report",
            subtitle: "Found something? Let the authorities know immediately.",
            uploadPhoto: "Click to upload Before photo",
            uploadFormat: "PNG, JPG, WEBP formats",
            btnCapture: "Capture Location",
            btnExtracted: "GPS Extracted",
            placeholderText: "Add context or landmarks...",
            btnSubmit: "Submit Report",
            btnSubmitting: "Compressing & Reporting...",
            catGarbage: "Garbage Dump",
            catPothole: "Pothole",
            catStagnant: "Stagnant Water",
            catLight: "Streetlight Outage",
            catAnimal: "Animal Carcass",
            catOther: "Other"
        },
        leaderboard: {
            title: "Top Guardians",
            subtitle: "This week's community heroes",
            viewAll: "View Ward Leaderboards"
        },
        howItWorks: {
            title: "How it works",
            step1Title: "Spot it & Snap it:",
            step1Desc: "Take a clear photo of the issue using our form.",
            step2Title: "Auto-locate:",
            step2Desc: "We automatically tag your GPS coordinates.",
            step3Title: "Earn Points:",
            step3Desc: "Once validated and cleaned, your points balance grows!"
        }
    },
    ta: {
        nav: {
            home: 'முகப்பு',
            heatmap: 'வரைபடம் காண்க',
            join: 'முயற்சியில் இணைக',
            title: 'தூய்மைமதுரை',
            about: 'எங்களை பற்றி',
            rewards: 'பரிசுகள்',
            signin: 'உள்நுழைய',
            signout: 'வெளியேறு',
            donate: 'நன்கொடை'
        },
        hero: {
            tag: '5,000+ குடிமக்களுடன் இணைக',
            titleP1: "மதுரையை",
            city: "தூய்மையாக",
            titleP2: "அழகாக வைப்போம்",
            desc: "புகைப்படம் எடுக்கவும், சிக்கலை தெரிவிக்கவும், அது தீர்க்கப்படுவதைப் பார்க்கவும். குப்பையில்லா நகரத்திற்காக போராடி முதலிடம் பெறுங்கள்.",
            btnReport: "புகார் அளியுங்கள்",
            btnHeatmap: "வரைபடம் காண்க"
        },
        form: {
            title: "புகார் அளிக்கவும்",
            subtitle: "அதிகாரிகளுக்கு உடனடியாக தெரிவிக்கவும்.",
            uploadPhoto: "புகைப்படத்தை பதிவேற்றவும்",
            uploadFormat: "PNG, JPG, WEBP வடிவங்கள்",
            btnCapture: "இடத்தை பதிவுசெய்",
            btnExtracted: "இடம் பதிவானது",
            placeholderText: "கூடுதல் விவரங்களை சேர்க்கவும்...",
            btnSubmit: "சமர்ப்பி",
            btnSubmitting: "பதிவேற்றப்படுகிறது...",
            catGarbage: "குப்பை கிடங்கு",
            catPothole: "பள்ளம்",
            catStagnant: "தேங்கிய நீர்",
            catLight: "தெருவிளக்கு பழுது",
            catAnimal: "விலங்கு சடலம்",
            catOther: "மற்றவை"
        },
        leaderboard: {
            title: "முன்னணி பாதுகாவலர்கள்",
            subtitle: "இந்த வாரத்தின் சிறந்தவர்கள்",
            viewAll: "வார்டு வாரியாக காண்க"
        },
        howItWorks: {
            title: "செயல்படும் விதம்",
            step1Title: "புகைப்படம் எடு:",
            step1Desc: "பிரச்சனையை தெளிவாக புகைப்படம் எடுக்கவும்.",
            step2Title: "இடம் பதிவு:",
            step2Desc: "உள்ள இடம் தானாகவே பதிவுசெய்யப்படும்.",
            step3Title: "புள்ளிகள்:",
            step3Desc: "தீர்க்கப்பட்டதும் உங்கள் புள்ளிகள் அதிகரிக்கும்!"
        }
    }
};

type Language = 'en' | 'ta';

export function useLocalization() {
    const [lang, setLang] = useState<Language>('en');

    useEffect(() => {
        // Basic persistent preference
        const saved = localStorage.getItem('app_lang') as Language;
        if (saved && (saved === 'en' || saved === 'ta')) {
            setLang(saved);
        }
    }, []);

    const toggleLanguage = () => {
        const next = lang === 'en' ? 'ta' : 'en';
        setLang(next);
        localStorage.setItem('app_lang', next);
    };

    const t = translations[lang];

    return { lang, toggleLanguage, t };
}
