export function formatString(entry: string) {
    return (entry
        .toLowerCase()
        .trim()
        .split(" ")
        .map(item => item.charAt(0).toUpperCase() + item.slice(1))
        .join(" ")
    )
}