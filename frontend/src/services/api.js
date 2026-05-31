const API_BASE = 'http://localhost:5000/api';

export const api = {
    uploadVideo: async (file) => {
        const formData = new FormData();
        formData.append('video', file);
        
        // Include user email for isolation
        const userEmail = localStorage.getItem('userEmail');
        if (userEmail) {
            formData.append('email', userEmail);
        }
        
        try {
            const response = await fetch(`${API_BASE}/detect`, {
                method: 'POST',
                body: formData,
            });
            return await response.json();
        } catch (error) {
            console.error("Upload error:", error);
            throw error;
        }
    },
    getHistory: async () => {
        try {
            const userEmail = localStorage.getItem('userEmail');
            const url = userEmail ? `${API_BASE}/history?email=${encodeURIComponent(userEmail)}` : `${API_BASE}/history`;
            
            const response = await fetch(url);
            return await response.json();
        } catch (error) {
            console.error("History fetch error:", error);
            return [];
        }
    },
    deleteEvent: async (id) => {
        console.log(`[*] API CALL: Attempting DELETE for event: ${id}`);
        try {
            const response = await fetch(`${API_BASE}/history/${id}`, {
                method: 'DELETE',
            });
            console.log(`[*] API RESPONSE STATUS: ${response.status}`);
            const data = await response.json();
            if (!response.ok) throw new Error(data.error || "Tactical Purge Failed");
            return data;
        } catch (error) {
            console.error("[!] API ERROR: Tactical purge command rejected:", error);
            throw error;
        }
    },
    baseUrl: API_BASE
};
