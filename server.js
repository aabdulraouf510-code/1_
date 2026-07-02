const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors());
app.use(express.json());

const dict = { "أ":"A1#", "ب":"B2@", "ت":"T3!", "ث":"TH4*", "ج":"J5+", "ح":"H6-", "خ":"KH7=", "د":"D8/", "ذ":"TH9?", "ر":"R0.", "ز":"Z1:", "س":"S2;", "ش":"SH3'", "ص":"S9$", "ض":"D8&", "ط":"T7%", "ظ":"Z6(", "ع":"A3)", "غ":"G4=", "ف":"F5^", "ق":"Q9~", "ك":"K1|", "ل":"L2[", "م":"M3]", "ن":"N4{", "ه":"H5}", "و":"W6\\", "ي":"Y7\"" };
const rev = Object.fromEntries(Object.entries(dict).map(([k, v]) => [v, k]));

app.post('/api/translate', (req, res) => {
    const { text, mode } = req.body;
    let result = "";

    if (mode === "toArchivry") {
        for (let char of text) result += dict[char] || char;
    } else {
        // فك تشفير ذكي: نبحث عن كل رمز في النص
        result = text;
        for (let [symbol, letter] of Object.entries(rev)) {
            result = result.replace(new RegExp(symbol.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g'), letter);
        }
    }
    res.json({ result: result });
});

app.listen(3000, () => console.log('Server Archivry: Online & Ready'));
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server is running on port ${PORT}`));