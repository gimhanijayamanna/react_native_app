import axios from 'axios';

const SPORTS_DB_BASE_URL = 'https://www.thesportsdb.com/api/v1/json/3';
const DUMMY_JSON_BASE_URL = 'https://dummyjson.com';

const apiClient = axios.create({
    timeout: 10000,
});

// Sports API
export const getSports = async () => {
    const response = await apiClient.get(`${SPORTS_DB_BASE_URL}/all_sports.php`);
    return response.data.sports || [];
};

export const getLeagues = async () => {
    // Use search endpoint to get leagues with images (strBadge, strLogo)
    const response = await apiClient.get(`${SPORTS_DB_BASE_URL}/search_all_leagues.php?s=Soccer`);
    return response.data.countries || [];
};

export const getLeaguesBySport = async (sport: string) => {
    const response = await apiClient.get(
        `${SPORTS_DB_BASE_URL}/search_all_leagues.php?s=${sport}`
    );
    return response.data.countries || [];
};

export const getLeagueDetails = async (leagueId: string) => {
    const response = await apiClient.get(
        `${SPORTS_DB_BASE_URL}/lookupleague.php?id=${leagueId}`
    );
    return response.data.leagues?.[0] || null;
};

export const getTeamsByLeague = async (leagueName: string) => {
    const response = await apiClient.get(
        `${SPORTS_DB_BASE_URL}/search_all_teams.php?l=${leagueName}`
    );
    return response.data.teams || [];
};

export const searchTeam = async (teamName: string) => {
    const response = await apiClient.get(
        `${SPORTS_DB_BASE_URL}/searchteams.php?t=${teamName}`
    );
    return response.data.teams || [];
};

export const getTeamDetails = async (teamId: string) => {
    const response = await apiClient.get(
        `${SPORTS_DB_BASE_URL}/lookupteam.php?id=${teamId}`
    );
    return response.data.teams?.[0] || null;
};

export const getPlayersByTeam = async (teamId: string) => {
    const response = await apiClient.get(
        `${SPORTS_DB_BASE_URL}/lookup_all_players.php?id=${teamId}`
    );
    return response.data.player || [];
};

// Auth API
export const loginUser = async (username: string, password: string) => {
    try {
        // Try external API first
        const response = await apiClient.post(`${DUMMY_JSON_BASE_URL}/auth/login`, {
            username,
            password,
            expiresInMins: 30,
        });
        return response.data;
    } catch (error) {
        // Check locally registered users
        const AsyncStorage = (await import('@react-native-async-storage/async-storage')).default;
        const registeredUsersJson = await AsyncStorage.getItem('@sportify:registered_users');

        if (registeredUsersJson) {
            const registeredUsers = JSON.parse(registeredUsersJson);
            const user = registeredUsers.find(
                (u: any) => u.email === username && u.password === password
            );

            if (user) {
                // Generate username from first name
                const username = user.firstName.toLowerCase();
                return {
                    id: user.id,
                    username: username,
                    email: user.email,
                    firstName: user.firstName,
                    lastName: user.lastName,
                    token: `local-token-${user.id}`,
                };
            }
        }

        // Fallback for demo purposes
        if (username === 'demo' && password === 'demo123') {
            return {
                id: 1,
                username: 'demo',
                email: 'demo@sportify.com',
                firstName: 'Demo',
                lastName: 'User',
                token: 'demo-token-12345',
            };
        }
        throw new Error('Invalid credentials');
    }
};

export const registerUser = async (data: {
    firstName: string;
    lastName: string;
    email: string;
    password: string;
}) => {
    try {
        const AsyncStorage = (await import('@react-native-async-storage/async-storage')).default;

        // Get existing users
        const registeredUsersJson = await AsyncStorage.getItem('@sportify:registered_users');
        const registeredUsers = registeredUsersJson ? JSON.parse(registeredUsersJson) : [];

        // Check if email already exists
        const existingUser = registeredUsers.find((u: any) => u.email === data.email);
        if (existingUser) {
            throw new Error('Email already registered');
        }

        // Add new user with username as firstName
        const username = data.firstName.toLowerCase();
        const newUser = {
            id: Date.now(),
            username,
            ...data,
        };
        registeredUsers.push(newUser);

        // Save to storage (fast operation)
        await AsyncStorage.setItem('@sportify:registered_users', JSON.stringify(registeredUsers));

        return {
            success: true,
            message: 'Registration successful',
        };
    } catch (error) {
        throw error;
    }
};
