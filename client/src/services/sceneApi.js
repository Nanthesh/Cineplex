// Mock Scene+ API
// Since there is no public API, this simulates fetching user loyalty data

export const getSceneUserData = async (userId) => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));

    // Mock response
    return {
        memberId: "8000 1234 5678 9012",
        points: 4500,
        tier: "Gold",
        offers: [
            { id: 1, title: "Earn 2x points on Tuesdays", image: "https://example.com/offer1.jpg" },
            { id: 2, title: "Free popcorn with combo", image: "https://example.com/offer2.jpg" }
        ]
    };
};
