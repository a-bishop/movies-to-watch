function capitalize(s: string) {
	return s.replace(/\b\w/g, (l) => l.toUpperCase());
}

function toSearchString(s: string) {
	return s.trim().replace(/ /g, "+");
}

export { capitalize, toSearchString };
