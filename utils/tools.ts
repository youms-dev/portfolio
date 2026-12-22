export function formatString(entry: string) {
    return (entry
        .toLowerCase()
        .trim()
        .split(" ")
        .map(item => item.charAt(0).toUpperCase() + item.slice(1))
        .join(" ")
    )
}

export function greet() {
    const hours = new Date().getHours();

    if (hours > 0 && hours < 12) {
        return "Bien le bonjour";
    }
    else if (hours >= 12 && hours < 16) {
        return "Bon après-midi";
    }
    else {
        return "Bonsoir";
    }
}