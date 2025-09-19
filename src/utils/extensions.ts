// Date.prototype extension for simple string formatting (used minimally)
declare global {
    interface Date {
        format(pattern?: string): string;
    }
}

Date.prototype.format = function (pattern: string = "default"): string {
    const options: Intl.DateTimeFormatOptions =
        pattern === "short"
            ? { year: "2-digit", month: "short", day: "2-digit" }
            : { year: "numeric", month: "long", day: "2-digit" };

    return new Intl.DateTimeFormat("en-US", options).format(this);
};

export { };
