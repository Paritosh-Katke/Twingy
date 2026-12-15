
const http = require("node:http");

const PORT = 3000;

const server = http.createServer(async (req, res) => {

    // Allow requests from your frontend
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Content-Type", "application/json");

    // Handle wallpaper search
    if (req.url.startsWith("/api/wallpapers")) {

        try {

            const requestURL = new URL(req.url, `http://localhost:${PORT}`);

            const query = requestURL.searchParams.get("q");

            if (!query || !query.trim()) {
                res.writeHead(400);
                res.end(JSON.stringify({
                    error: "Please provide a search query."
                }));
                return;
            }

            const apiURL = new URL("https://wallhaven.cc/api/v1/search");

            apiURL.searchParams.set("q", query);
            apiURL.searchParams.set("categories", "111");
            apiURL.searchParams.set("purity", "100");
            apiURL.searchParams.set("sorting", "random");
            apiURL.searchParams.set("atleast", "1920x1080");
            apiURL.searchParams.set("ratios", "16x9");

            const response = await fetch(apiURL);

            if (!response.ok) {
                throw new Error("Wallhaven API returned an error.");
            }

            const data = await response.json();

            res.writeHead(200);
            res.end(JSON.stringify(data));

        } catch (error) {

            console.error("Wallpaper server error:", error);

            res.writeHead(500);
            res.end(JSON.stringify({
                error: "Unable to fetch wallpapers."
            }));

        }

        return;
    }

    // Unknown route
    res.writeHead(404);
    res.end(JSON.stringify({
        error: "Route not found."
    }));

});

server.listen(PORT, "127.0.0.1", () => {
    console.log(`Wallpaper backend running at http://127.0.0.1:${PORT}`);
});
