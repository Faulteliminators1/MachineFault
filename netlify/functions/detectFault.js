const faultsDb = [
    {
        keywords: ["overheat", "hot", "garam", "boiling", "temperature high", "over heating"],
        en: { fault: "Machine is Overheating", solution: "Check cooling system, clear vents, and ensure proper lubrication." },
        hi: { fault: "मशीन गर्म हो रही है", solution: "कूलिंग सिस्टम की जाँच करें, वेंट साफ़ करें और उचित स्नेहन सुनिश्चित करें।" },
        hinglish: { fault: "Machine Overheat ho rahi hai", solution: "Cooling system check karein, vents clear karein, aur lubrication ensure karein." }
    },
    {
        keywords: ["noise", "loud", "awaaz", "vibration", "shaking", "rattling", "awaz"],
        en: { fault: "Mechanical Imbalance or Loose Parts", solution: "Tighten loose bolts, balance the load, and inspect bearings." },
        hi: { fault: "यांत्रिक असंतुलन या ढीले हिस्से", solution: "ढीले बोल्ट कसें, भार को संतुलित करें और बीयरिंग का निरीक्षण करें।" },
        hinglish: { fault: "Mechanical Imbalance ya Loose Parts", solution: "Loose bolts tight karein, load balance karein, aur bearings check karein." }
    },
    {
        keywords: ["smoke", "dhua", "burning smell", "jalne ki mahak", "fire"],
        en: { fault: "Electrical Short or Friction Burn", solution: "IMMEDIATELY turn off the machine. Inspect wiring and belts." },
        hi: { fault: "विद्युत शॉर्ट सर्किट या घर्षण के कारण जलना", solution: "मशीन को तुरंत बंद करें। वायरिंग और बेल्ट का निरीक्षण करें।" },
        hinglish: { fault: "Electrical Short ya Friction Burn", solution: "IMMEDIATELY machine band karein. Wiring aur belts inspect karein." }
    },
    {
        keywords: ["not starting", "won't turn on", "chalu nahi", "dead"],
        en: { fault: "Power Supply Failure", solution: "Check the main power cord, fuses, and circuit breakers." },
        hi: { fault: "बिजली आपूर्ति विफलता", solution: "मुख्य पावर कॉर्ड, फ़्यूज़ और सर्किट ब्रेकर की जाँच करें।" },
        hinglish: { fault: "Power Supply Failure", solution: "Main power cord, fuses, aur circuit breakers check karein." }
    },
    {
        keywords: ["leak", "fluid", "pani", "oil leak", "oil drop", "leakage"],
        en: { fault: "Fluid Seal Rupture", solution: "Identify the fluid, replace damaged seals, and refill to optimal level." },
        hi: { fault: "तरल सील का टूटना", solution: "तरल की पहचान करें, क्षतिग्रस्त मुहरों को बदलें, और इष्टतम स्तर तक भरें।" },
        hinglish: { fault: "Fluid Seal Rupture", solution: "Fluid identify karein, damaged seals replace karein, aur refill karein." }
    },
    {
        keywords: ["slow", "sluggish", "dheere", "delay", "lagging"],
        en: { fault: "Motor Overload or Low Voltage", solution: "Reduce the machine load and check voltage input." },
        hi: { fault: "मोटर अधिभार या कम वोल्टेज", solution: "मशीन का भार कम करें और वोल्टेज इनपुट की जाँच करें।" },
        hinglish: { fault: "Motor Overload ya Low Voltage", solution: "Machine load kam karein aur voltage input check karein." }
    },
    {
        keywords: ["spark", "chingari", "flash", "short circuit"],
        en: { fault: "Electrical Arcing", solution: "Turn off power, check brush contacts, and inspect for frayed wires." },
        hi: { fault: "इलेक्ट्रिकल आर्किंग (चिंगारी)", solution: "पावर बंद करें, ब्रश कॉन्टैक्ट्स की जाँच करें, और टूटे तारों का निरीक्षण करें।" },
        hinglish: { fault: "Electrical Arcing", solution: "Power off karein, brush contacts check karein, aur frayed wires inspect karein." }
    },
    {
        keywords: ["jam", "stuck", "fas gaya", "atak gaya", "blocked"],
        en: { fault: "Mechanical Blockage", solution: "Turn off and manually clear the obstruction from the mechanical path." },
        hi: { fault: "यांत्रिक रुकावट", solution: "बंद करें और मैन्युअल रूप से बाधा को साफ़ करें।" },
        hinglish: { fault: "Mechanical Blockage", solution: "Turn off karein aur manually rukawat ko clear karein." }
    },
    {
        keywords: ["error code", "beeping", "alarm", "beep", "siren"],
        en: { fault: "System Diagnostic Alert", solution: "Refer to the user manual for the specific error code meaning." },
        hi: { fault: "सिस्टम डायग्नोस्टिक अलर्ट", solution: "विशिष्ट त्रुटि कोड अर्थ के लिए उपयोगकर्ता मैनुअल देखें।" },
        hinglish: { fault: "System Diagnostic Alert", solution: "Specific error code meaning ke liye user manual refer karein." }
    },
    {
        keywords: ["smell", "bad odor", "badbu", "stink"],
        en: { fault: "Contamination or Mildew", solution: "Clean the internal components and change filters if applicable." },
        hi: { fault: "संदूषण या फफूंदी", solution: "आंतरिक घटकों को साफ़ करें और यदि लागू हो तो फ़िल्टर बदलें।" },
        hinglish: { fault: "Contamination ya Mildew", solution: "Internal components clean karein aur filters change karein." }
    },
    {
        keywords: ["grinding", "ragad", "scraping"],
        en: { fault: "Gear Wear or Lack of Lubrication", solution: "Inspect gears for wear and apply appropriate industrial lubricant." },
        hi: { fault: "गियर पहनना या स्नेहन की कमी", solution: "पहनने के लिए गियर्स का निरीक्षण करें और औद्योगिक स्नेहक लागू करें।" },
        hinglish: { fault: "Gear Wear ya Lack of Lubrication", solution: "Gears inspect karein aur appropriate industrial lubricant apply karein." }
    },
    {
        keywords: ["pressure drop", "low pressure", "pressure kam"],
        en: { fault: "Pump Failure or Pipe Leak", solution: "Check pressure pump integrity and inspect valves for leaks." },
        hi: { fault: "पंप विफलता या पाइप रिसाव", solution: "दबाव पंप की अखंडता की जाँच करें और वाल्व का निरीक्षण करें।" },
        hinglish: { fault: "Pump Failure ya Pipe Leak", solution: "Pressure pump check karein aur valves inspect karein leaks ke liye." }
    },
    {
        keywords: ["rust", "corrosion", "zang"],
        en: { fault: "Oxidation on Components", solution: "Remove rust using solvents and apply an anti-rust coating." },
        hi: { fault: "घटकों पर ऑक्सीकरण (जंग)", solution: "सॉल्वैंट्स का उपयोग करके जंग हटाएं और एंटी-रस्ट कोटिंग लागू करें।" },
        hinglish: { fault: "Oxidation (Zang)", solution: "Solvents se rust remove karein aur anti-rust coating lagayein." }
    },
    {
        keywords: ["display blank", "screen off", "display nahi"],
        en: { fault: "HMI/Display Module Failure", solution: "Check display connections or replace the HMI screen." },
        hi: { fault: "डिस्प्ले मॉड्यूल की विफलता", solution: "डिस्प्ले कनेक्शन जांचें या एचएमआई स्क्रीन बदलें।" },
        hinglish: { fault: "HMI/Display Module Failure", solution: "Display connections check karein ya HMI screen replace karein." }
    },
    {
        keywords: ["belt slipping", "belt", "loose belt"],
        en: { fault: "Worn or Loose Drive Belt", solution: "Adjust belt tension or replace the belt if it demonstrates cracking." },
        hi: { fault: "पहना या ढीला ड्राइव बेल्ट", solution: "बेल्ट तनाव समायोजित करें या बेल्ट बदलें।" },
        hinglish: { fault: "Worn ya Loose Drive Belt", solution: "Belt tension adjust karein ya belt replace karein." }
    },
    {
        keywords: ["overload trip", "breaker tripped", "trip"],
        en: { fault: "Power Surge or Overcurrent", solution: "Reset breaker. If it trips again, inspect for short circuits or motor faults." },
        hi: { fault: "पावर सर्ज या ओवरकरंट", solution: "ब्रेकर रीसेट करें। यदि यह फिर से ट्रिप होता है, तो शॉर्ट सर्किट की जांच करें।" },
        hinglish: { fault: "Power Surge ya Overcurrent", solution: "Breaker reset karein. Agar wapas trip ho toh short circuit check karein." }
    },
    {
        keywords: ["inconsistent", "fluctuating", "kam zyada"],
        en: { fault: "Sensor Malfunction", solution: "Clean sensor surfaces or recalibrate the control unit." },
        hi: { fault: "सेंसर की खराबी", solution: "सेंसर सतहों को साफ करें या नियंत्रण इकाई को पुनः कैलिब्रेट करें।" },
        hinglish: { fault: "Sensor Malfunction", solution: "Sensor surfaces clean karein ya control unit recalibrate karein." }
    },
    {
        keywords: ["high fuel", "excess fuel", "zyada fuel"],
        en: { fault: "Inefficient Combustion or Leakage", solution: "Check fuel injectors, tuning, and inspect fuel lines." },
        hi: { fault: "अकुशल दहन या रिसाव", solution: "ईंधन इंजेक्टर, ट्यूनिंग की जांच करें और ईंधन लाइनों का निरीक्षण करें।" },
        hinglish: { fault: "Inefficient Combustion ya Leakage", solution: "Fuel injectors aur fuel lines check karein." }
    },
    {
        keywords: ["software crash", "frozen", "hang"],
        en: { fault: "Firmware Error", solution: "Restart the machine. If issue persists, flash/update firmware." },
        hi: { fault: "फर्मवेयर त्रुटि", solution: "मशीन को पुनरारंभ करें। यदि समस्या बनी रहती है, तो फर्मवेयर अपडेट करें।" },
        hinglish: { fault: "Firmware Error", solution: "Machine restart karein. Agar issue exist kare toh firmware update karein." }
    },
    {
        keywords: ["door won't close", "door open", "darwaza"],
        en: { fault: "Safety Interlock Engaged", solution: "Ensure nothing is blocking the door and check safety microswitches." },
        hi: { fault: "सुरक्षा इंटरलॉक लगा हुआ है", solution: "सुनिश्चित करें कि कुछ भी दरवाजा नहीं रोक रहा है और माइक्रोस्विच की जांच करें।" },
        hinglish: { fault: "Safety Interlock Engaged", solution: "Door block toh nahi check karein aur safety microswitches inspect karein." }
    },
    {
        keywords: ["sparks from motor", "motor spark"],
        en: { fault: "Worn Motor Brushes", solution: "Inspect motor commutator and replace carbon brushes." },
        hi: { fault: "पहना हुआ मोटर ब्रश", solution: "मोटर कम्यूटेटर का निरीक्षण करें और कार्बन ब्रश बदलें।" },
        hinglish: { fault: "Worn Motor Brushes", solution: "Motor commutator inspect karein aur carbon brushes replace karein." }
    },
    {
        keywords: ["whining noise", "seeti", "whistle"],
        en: { fault: "Air Leak or Bearing Failure", solution: "Check pneumatic lines for leaks and listen closely to bearings." },
        hi: { fault: "हवा का रिसाव या बेयरिंग विफलता", solution: "हवा के रिसाव के लिए वायवीय लाइनों की जांच करें।" },
        hinglish: { fault: "Air Leak ya Bearing Failure", solution: "Pneumatic lines check karein aur bearings inspect karein." }
    },
    {
        keywords: ["burning rubber", "rubber smell"],
        en: { fault: "Belt Friction or Stalled Pulley", solution: "Check for objects stopping pulleys or replace burning belts." },
        hi: { fault: "बेल्ट घर्षण या रुकी हुई चरखी", solution: "चरखी को रोकने वाली वस्तुओं की जाँच करें या जलती हुई बेल्ट को बदलें।" },
        hinglish: { fault: "Belt Friction ya Stalled Pulley", solution: "Pulleys block karne wali cheezein check karein ya belts replace karein." }
    },
    {
        keywords: ["hissing", "gas leak", "hiss"],
        en: { fault: "Pressurized Gas Escaping", solution: "Evacuate if gas is dangerous, ventilate, and shut off valves." },
        hi: { fault: "दबाव वाली गैस का निकलना", solution: "यदि गैस खतरनाक है तो बाहर निकालें, हवादार करें और वाल्व बंद करें।" },
        hinglish: { fault: "Pressurized Gas Escaping", solution: "Agar gas dangerous hai toh evacuate karein aur valves shut off karein." }
    },
    {
        keywords: ["excessive exhaust", "black smoke", "kaala dhua"],
        en: { fault: "Rich Fuel Mixture or Clogged Filter", solution: "Replace air filters and adjust fuel-to-air ratio setup." },
        hi: { fault: "समृद्ध ईंधन मिश्रण या भरा हुआ फिल्टर", solution: "एयर फिल्टर बदलें और ईंधन-से-हवा अनुपात सेटअप समायोजित करें।" },
        hinglish: { fault: "Rich Fuel Mixture ya Clogged Filter", solution: "Air filters replace karein aur fuel-to-air ratio adjust karein." }
    },
    {
        keywords: ["clicking", "tick", "khat khat"],
        en: { 
            faults: ["Relay Chatter", "Starter Solenoid Issue"], 
            solutions: [
                "Check voltage at relay coils and ensure clean connections.",
                "Replace faulty battery if voltage is low.",
                "Inspect starter motor and solenoid for internal shorts."
            ] 
        },
        hi: { 
            faults: ["रिले चैटर", "स्टार्टर सोलेनोइड समस्या"], 
            solutions: [
                "रिले कॉइल्स पर वोल्टेज की जांच करें और साफ कनेक्शन सुनिश्चित करें।",
                "वोल्टेज कम होने पर दोषपूर्ण बैटरी बदलें।",
                "आंतरिक शॉर्ट्स के लिए स्टार्टर मोटर और सोलेनोइड का निरीक्षण करें।"
            ] 
        },
        hinglish: { 
            faults: ["Relay Chatter", "Starter Solenoid Issue"], 
            solutions: [
                "Relay coils pe voltage check karein aur connections clean rakhein.",
                "Voltage kam ho toh battery replace karein.",
                "Starter motor aur solenoid inspect karein shorts ke liye."
            ] 
        }
    }
];

// Fallback for all items to follow the new schema if needed
faultsDb.forEach(item => {
    if (item.en.fault) {
        // Migration logic for old items
        ['en', 'hi', 'hinglish'].forEach(l => {
            const oldFault = item[l].fault;
            const oldSol = item[l].solution;
            item[l].faults = [oldFault];
            item[l].solutions = oldSol.includes('.') ? oldSol.split('.').filter(s => s.trim() !== "") : [oldSol];
            delete item[l].fault;
            delete item[l].solution;
        });
    }
});

exports.handler = async (event, context) => {
    // Only allow POST
    if (event.httpMethod !== "POST") {
        return { statusCode: 405, body: "Method Not Allowed" };
    }

    try {
        const body = JSON.parse(event.body);
        const symptoms = body.symptoms ? body.symptoms.toLowerCase() : "";
        const lang = body.lang || "en";

        let matchedFaults = [];

        // Find all matching unique records
        for (const record of faultsDb) {
            for (const keyword of record.keywords) {
                if (symptoms.includes(keyword.toLowerCase())) {
                    matchedFaults.push(record[lang]);
                    break;
                }
            }
            if (matchedFaults.length >= 2) break; // Return max 2 faults
        }

        if (matchedFaults.length > 0) {
            return {
                statusCode: 200,
                headers: {
                    'Content-Type': 'application/json',
                    'Access-Control-Allow-Origin': '*'
                },
                body: JSON.stringify({ results: matchedFaults })
            };
        } else {
            // Default response if no match
            const defaultResponses = {
                en: { faults: ["Unknown Fault"], solutions: ["Please check manually or consult a technician.", "Inspect power sources first.", "Look for physical damage."] },
                hi: { faults: ["अज्ञात दोष"], solutions: ["कृपया मैन्युअल रूप से जांचें या तकनीशियन से परामर्श लें।", "पहले शक्ति स्रोतों का निरीक्षण करें।", "शारीरिक क्षति की तलाश करें।"] },
                hinglish: { faults: ["Unknown Fault"], solutions: ["Please manually check karein ya technician se consult karein.", "Pehle power source check karein.", "Koi physical damage dikh raha hai kya check karein."] }
            };

            return {
                statusCode: 200,
                headers: {
                    'Content-Type': 'application/json',
                    'Access-Control-Allow-Origin': '*'
                },
                body: JSON.stringify({ results: [defaultResponses[lang]] })
            };
        }
    } catch (error) {
        return {
            statusCode: 500,
            headers: {
                'Content-Type': 'application/json',
                'Access-Control-Allow-Origin': '*'
            },
            body: JSON.stringify({ error: "Failed to process data" })
        };
    }
};
