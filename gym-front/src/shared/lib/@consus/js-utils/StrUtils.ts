export const StrUtils = {
    stringArrayToText: (phrases: string[]) => {
        phrases = [...phrases];
        let lastPhrase;
        if(phrases.length > 1) {
            lastPhrase = phrases.pop()
        }
        let text = phrases.join(', ')
        if(lastPhrase) {
            text += ` y ${lastPhrase}`
        }
        return text;
    }
}
