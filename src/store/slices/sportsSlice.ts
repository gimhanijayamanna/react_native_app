import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { getSports, getLeagues, getLeagueDetails, getTeamsByLeague, getTeamDetails } from '../../api/client';
import { SportsState, Sport, League, Team } from '../../types';

export const fetchSports = createAsyncThunk('sports/fetchSports', async () => {
    return await getSports();
});

export const fetchLeagues = createAsyncThunk('sports/fetchLeagues', async () => {
    const leagues = await getLeagues();
    // Add status badges to leagues for UI
    return leagues.map((league: League, index: number) => ({
        ...league,
        status: index % 3 === 0 ? 'Popular' : index % 3 === 1 ? 'Trending' : 'Active'
    }));
});

export const fetchLeagueDetails = createAsyncThunk(
    'sports/fetchLeagueDetails',
    async (leagueId: string) => {
        return await getLeagueDetails(leagueId);
    }
);

export const fetchTeamsByLeague = createAsyncThunk(
    'sports/fetchTeamsByLeague',
    async (leagueName: string) => {
        return await getTeamsByLeague(leagueName);
    }
);

export const fetchTeamDetails = createAsyncThunk(
    'sports/fetchTeamDetails',
    async (teamId: string) => {
        return await getTeamDetails(teamId);
    }
);

const initialState: SportsState = {
    sports: [],
    leagues: [],
    teams: [],
    selectedSport: null,
    selectedLeague: null,
    selectedTeam: null,
    loading: false,
    error: null,
};

const sportsSlice = createSlice({
    name: 'sports',
    initialState,
    reducers: {
        setSelectedSport: (state, action: PayloadAction<Sport | null>) => {
            state.selectedSport = action.payload;
        },
        setSelectedLeague: (state, action: PayloadAction<League | null>) => {
            state.selectedLeague = action.payload;
        },
        setSelectedTeam: (state, action: PayloadAction<Team | null>) => {
            state.selectedTeam = action.payload;
        },
        clearError: (state) => {
            state.error = null;
        },
    },
    extraReducers: (builder) => {
        builder
            // Fetch sports
            .addCase(fetchSports.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchSports.fulfilled, (state, action: PayloadAction<Sport[]>) => {
                state.loading = false;
                state.sports = action.payload;
            })
            .addCase(fetchSports.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message || 'Failed to fetch sports';
            })
            // Fetch leagues
            .addCase(fetchLeagues.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchLeagues.fulfilled, (state, action: PayloadAction<League[]>) => {
                state.loading = false;
                state.leagues = action.payload;
            })
            .addCase(fetchLeagues.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message || 'Failed to fetch leagues';
            })
            // Fetch league details
            .addCase(fetchLeagueDetails.pending, (state) => {
                state.loading = true;
            })
            .addCase(fetchLeagueDetails.fulfilled, (state, action: PayloadAction<League>) => {
                state.loading = false;
                state.selectedLeague = action.payload;
            })
            .addCase(fetchLeagueDetails.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message || 'Failed to fetch league details';
            })
            // Fetch teams by league
            .addCase(fetchTeamsByLeague.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchTeamsByLeague.fulfilled, (state, action: PayloadAction<Team[]>) => {
                state.loading = false;
                state.teams = action.payload;
            })
            .addCase(fetchTeamsByLeague.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message || 'Failed to fetch teams';
            })
            // Fetch team details
            .addCase(fetchTeamDetails.pending, (state) => {
                state.loading = true;
            })
            .addCase(fetchTeamDetails.fulfilled, (state, action: PayloadAction<Team>) => {
                state.loading = false;
                state.selectedTeam = action.payload;
            })
            .addCase(fetchTeamDetails.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message || 'Failed to fetch team details';
            });
    },
});

export const { setSelectedSport, setSelectedLeague, setSelectedTeam, clearError } = sportsSlice.actions;
export default sportsSlice.reducer;
