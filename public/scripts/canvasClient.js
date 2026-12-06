class CanvasClient {
    constructor(baseUrl) {
        this.baseUrl = baseUrl;
    }

    async getBoard(id) {
        const response = await fetch(`${this.baseUrl}/canvas/${id}`);
        if (!response.ok) {
            throw new Error(`Failed to fetch board: ${response.status}`);
        }
        return response.text();
    }

    updateBoard(id, board) {

    }

    async createBoard(board) {
        const response = await fetch(`${this.baseUrl}/canvas`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(board)
        });
        if (!response.ok) {
            throw new Error(`Failed to create board: ${response.status}`);
        }
        return response.text();
    }
}