import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { FavouritesState, Sport, Team, League } from '../../types';

const FAVOURITES_STORAGE_KEY = '@sportify:favourites';

export const loadFavourites = createAsyncThunk(
    'favourites/loadFavourites',
    async () => {
        const favouritesJson = await AsyncStorage.getItem(FAVOURITES_STORAGE_KEY);
        if (favouritesJson) {
            return JSON.parse(favouritesJson);
        }
        return [];
    }
);

const saveFavouritesToStorage = async (items: (Sport | Team | League)[]) => {
    await AsyncStorage.setItem(FAVOURITES_STORAGE_KEY, JSON.stringify(items));
};

const initialState: FavouritesState = {
    items: [],
};

const favouriteSlice = createSlice({
    name: 'favourites',
    initialState,
    reducers: {
        addFavourite: (state, action: PayloadAction<Sport | Team | League>) => {
            const exists = state.items.find(
                (item) =>
                    ('idSport' in item && 'idSport' in action.payload && item.idSport === action.payload.idSport) ||
                    ('idTeam' in item && 'idTeam' in action.payload && item.idTeam === action.payload.idTeam) ||
                    ('idLeague' in item && 'idLeague' in action.payload && item.idLeague === action.payload.idLeague)
            );
            if (!exists) {
                state.items.push(action.payload);
                saveFavouritesToStorage(state.items);
            }
        },
        removeFavourite: (state, action: PayloadAction<string>) => {
            state.items = state.items.filter(
                (item) =>
                    ('idSport' in item && item.idSport !== action.payload) &&
                    ('idTeam' in item && item.idTeam !== action.payload) &&
                    ('idLeague' in item && item.idLeague !== action.payload)
            );
            saveFavouritesToStorage(state.items);
        },
        clearFavourites: (state) => {
            state.items = [];
            saveFavouritesToStorage([]);
        },
    },
    extraReducers: (builder) => {
        builder.addCase(
            loadFavourites.fulfilled,
            (state, action: PayloadAction<(Sport | Team | League)[]>) => {
                state.items = action.payload;
            }
        );
    },
});

export const { addFavourite, removeFavourite, clearFavourites } = favouriteSlice.actions;
export default favouriteSlice.reducer;
