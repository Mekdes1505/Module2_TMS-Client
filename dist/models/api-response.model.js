"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.renderResponse = renderResponse;
// Render function with exhaustive switch
function renderResponse(response, formatter) {
    switch (response.status) {
        case "loading":
            return "Loading...";
        case "success":
            return `Fetched at ${response.fetchedAt.toString()} → ${formatter(response.data)}`;
        case "error":
            return `Error ${response.statusCode}: ${response.message}`;
        default: {
            const _exhaustiveCheck = response;
            return _exhaustiveCheck;
        }
    }
}
