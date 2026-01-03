const API_BASE =
    window.location.hostname === "localhost"
        ? "http://localhost:5000"
        : "https://d6105g6t-5000.inc1.devtunnels.ms";

export async function streamAI(fullUrl, setDetails, setIsLoading) {
    setDetails("");
    setIsLoading(true);

    const res = await fetch(fullUrl);
    const reader = res.body.getReader();
    const decoder = new TextDecoder();

    while (true) {
        const { value, done } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value);
        chunk.split("\n").forEach((line) => {
            if (line.startsWith("data: ")) {
                const text = line.replace("data: ", "");
                if (text === "END") {
                    setIsLoading(false);
                    return;
                }
                setDetails((prev) => prev + text);
            }
        });
    }

    setIsLoading(false);
}

export { API_BASE };
