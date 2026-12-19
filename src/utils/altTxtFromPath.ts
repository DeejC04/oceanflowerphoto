export function altTxtFromPath(path: string) {
    const fileName = path.slice(path.lastIndexOf('/') + 1);
    const dashIndex = fileName.indexOf('-');

    if (dashIndex !== 2) {
        throw new Error(`File name does not have a dash in the expected location. Possibly invalid number of digits? Path: ${path}`);
    }

    const fileNumbers = fileName.slice(0, dashIndex);
    const isDigit = (c: string) => c >= '0' && c <= '9';

    if (!isDigit(fileNumbers[0]) || !isDigit(fileNumbers[1])) {
        throw new Error(`File name numbers are not valid digits. Path: ${path}`);
    }

    const numbersRemoved = fileName.slice(dashIndex + 1, fileName.lastIndexOf('.'));

    if (numbersRemoved === '') {
        throw new Error(`Alt text unable to be generated from path. Filename is empty after processing. (empty description) Path: ${path}`);
    }

    const noDash = numbersRemoved.replaceAll('-', ' ');
    const firstLetterCapitalized = noDash[0].toUpperCase() + noDash.slice(1);

    return firstLetterCapitalized;
}
