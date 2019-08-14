let lastIdGenerated = -1;

export const generateDomId = () => {
    lastIdGenerated++;
    return `id${lastIdGenerated}`;
};